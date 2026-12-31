(function () {
'use strict';

// --- КОНТРОЛЛЕР ГОЛОСА И КОМАНД NPC ---
const VLNpcVoiceController = {
    lastHandledPhrase: '',
    lastHandledTime: 0,

    // Поиск NPC по имени или ближайшего
    findAddressedNpc: function(text) {
        if (!window.VLCharacters || !Array.isArray(VLCharacters.npcs) || VLCharacters.npcs.length === 0) return null;
        
        const p = window.VLCore?.player || { x: 0, y: 0 };
        const normText = text.toLowerCase().replace(/ё/g, 'е').trim();
        
        // 1. Поиск по имени (включая уменьшительно-ласкательные)
        let namedMatch = null;
        let namedBestDist = 600; // Радиус слышимости имени
        
        for (let npc of VLCharacters.npcs) {
            if (npc.isMasked) continue; // Маскированные не откликаются на имя, если это не спец. логика
            
            const dist = Math.hypot((npc.x || 0) - (p.x || 0), (npc.y || 0) - (p.y || 0));
            if (dist > namedBestDist) continue;

            // Получаем все алиасы имени
            const aliases = this.buildEntityCallAliases(npc);
            
            // Проверяем, начинается ли фраза с имени или содержит его
            let hit = false;
            for (let alias of aliases) {
                if (normText.startsWith(alias + ' ') || normText.startsWith(alias + ',') || normText === alias) {
                    hit = true;
                    break;
                }
            }

            if (hit) {
                namedMatch = npc;
                namedBestDist = dist;
            }
        }

        if (namedMatch) return namedMatch;

        // 2. Если имя не указано, ищем ближайшего NPC в радиусе 320px
        let nearest = null;
        let minDist = 320;
        
        // Если есть выделенная цель через радиальное меню, приоритет ей
        if (window.VLRadial && VLRadial.selectedTarget) {
             const dSel = Math.hypot((VLRadial.selectedTarget.x || 0) - (p.x || 0), (VLRadial.selectedTarget.y || 0) - (p.y || 0));
             if (dSel <= 400) return VLRadial.selectedTarget;
        }

        for (let npc of VLCharacters.npcs) {
            const dist = Math.hypot((npc.x || 0) - (p.x || 0), (npc.y || 0) - (p.y || 0));
            if (dist <= minDist) {
                minDist = dist;
                nearest = npc;
            }
        }
        return nearest;
    },

    // Генерация алиасов имени (база + уменьшительные)
    buildEntityCallAliases: function(npc) {
        const aliases = new Set();
        if (!npc._realName) return aliases;
        
        const fullName = npc._realName.toLowerCase().replace(/ё/g, 'е');
        const parts = fullName.split(' ');
        const firstName = parts[0];
        const lastName = parts[1] || '';

        aliases.add(fullName);
        if (firstName) aliases.add(firstName);
        if (lastName) aliases.add(lastName);

        // Добавляем уменьшительные имена из базы NAME_ALIASES (если она есть в глобальной области или здесь)
        // Используем глобальную базу, если она была определена в старом коде, или локальную
        const localAliases = {
            'артём': ['артем', 'тёма', 'тема'],
            'александр': ['саша', 'саня', 'шурик'],
            'дмитрий': ['дима', 'димон'],
            'сергей': ['серёга', 'сережа'],
            'алина': ['алинка', 'аля'],
            'анна': ['аня', 'нюра'],
            'мария': ['маша', 'маня'],
            'екатерина': ['катя', 'катюша'],
            'виктория': ['вика'],
            'ксения': ['ксюша'],
            'дарья': ['даша'],
            'полина': ['поля'],
            'софия': ['соня', 'софа'],
            'валерия': ['лера'],
            'анастасия': ['настя'],
            'елизавета': ['лиза'],
            'вероника': ['ника'],
            'ольга': ['оля'],
            'татьяна': ['таня'],
            'юлия': ['юля'],
            'наталья': ['наташа'],
            'диана': ['диана'],
            'милана': ['мила'],
            'арина': ['арина'],
            'ульяна': ['уля']
        };

        if (firstName && localAliases[firstName]) {
            localAliases[firstName].forEach(a => aliases.add(a));
        }
        
        return aliases;
    },

    // Вычисление направления поворота относительно игрока
    computeRelativeDir: function(npc, player, mode) {
        const dx = (player.x || 0) - (npc.x || 0);
        const dy = (player.y || 0) - (npc.y || 0);
        
        // Базовое направление "лицом к игроку"
        let faceDir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
        
        if (mode === 'face') return faceDir;
        
        const opposite = { down: 'up', up: 'down', left: 'right', right: 'left' };
        // Упрощенная логика лево/право относительно взгляда на игрока
        // Для простоты: left = против часовой от лица, right = по часовой
        // Но так как у нас 2.5D вид сверху/сбоку, просто меняем направление
        if (mode === 'back') return opposite[faceDir];
        if (mode === 'left') {
             if (faceDir === 'up') return 'left';
             if (faceDir === 'down') return 'right';
             if (faceDir === 'left') return 'down';
             if (faceDir === 'right') return 'up';
        }
        if (mode === 'right') {
             if (faceDir === 'up') return 'right';
             if (faceDir === 'down') return 'left';
             if (faceDir === 'left') return 'up';
             if (faceDir === 'right') return 'down';
        }
        return faceDir;
    },

    npcSay: function(npc, text) {
        if (!window.VLChat) return;
        const speaker = npc.isMasked ? `Гражданин [${npc.id}]` : `${npc.name} [${npc.id}]`;
        VLChat.addMessage(`${speaker} говорит: ${text}`, '#F8FAFC');
    },

    // Главная функция обработки фраз
    processPhraseForNpc: function(rawText) {
        const norm = rawText.toLowerCase().replace(/ё/g, 'е').trim();
        if (!norm) return;

        // Анти-спам
        const now = Date.now();
        if (this.lastHandledPhrase === norm && now - this.lastHandledTime < 450) return;
        this.lastHandledPhrase = norm;
        this.lastHandledTime = now;

        const npc = this.findAddressedNpc(rawText);
        if (!npc) return;

        const p = window.VLCore?.player || { x: 0, y: 0 };

        // 1. Движение
        if (/\b(ко мне|подойди|иди сюда)\b/.test(norm)) {
            npc.aiHold = false;
            npc.aiFollow = false;
            npc.aiComeToPlayer = true;
            this.npcSay(npc, 'Иду к вам!');
            return;
        }
        if (/\b(за мной|следуй за мной|иди за мной)\b/.test(norm)) {
            npc.aiHold = false;
            npc.aiComeToPlayer = false;
            npc.aiFollow = true;
            this.npcSay(npc, 'Хорошо, иду за вами.');
            return;
        }
        if (/\b(стой|остановись|постой|замри)\b/.test(norm)) {
            npc.aiHold = true;
            npc.aiFollow = false;
            npc.aiComeToPlayer = false;
            npc.isMoving = false;
            npc.dir = this.computeRelativeDir(npc, p, 'face');
            this.npcSay(npc, 'Стою, слушаю вас.');
            return;
        }
        if (/\b(иди дальше|можешь идти|свободен|свободна|продолжай идти)\b/.test(norm)) {
            npc.aiHold = false;
            npc.aiFollow = false;
            npc.aiComeToPlayer = false;
            npc.aiTimer = 0.2; // Сброс таймера для возобновления патрулирования
            this.npcSay(npc, 'Хорошо, всего доброго!');
            return;
        }

        // 2. Повороты
        if (/\b(повернись|развернись)\b/.test(norm) || /\b(лицом|спиной|влево|вправо)\b/.test(norm)) {
            npc.aiHold = true;
            npc.aiFollow = false;
            npc.isMoving = false;
            
            let mode = 'face';
            if (norm.includes('спин')) mode = 'back';
            else if (norm.includes('лев')) mode = 'left';
            else if (norm.includes('прав')) mode = 'right';
            
            npc.dir = this.computeRelativeDir(npc, p, mode);
            
            let reply = 'Повернулся лицом.';
            if (mode === 'back') reply = 'Повернулся спиной.';
            if (mode === 'left') reply = 'Повернулся влево.';
            if (mode === 'right') reply = 'Повернулся вправо.';
            
            this.npcSay(npc, reply);
            return;
        }

        // 3. Маска
        if (/\b(надень|одень)\s+маск/.test(norm)) {
            npc.aiHold = true;
            if (window.VLMaskSystem) VLMaskSystem.setMask(npc, true);
            if (window.VLChat) VLChat.addMessage(`* Гражданин [${npc.id}] надел маску на лицо.`, '#E09EFF');
            return;
        }
        if (/\b(сними|убери)\s+маск/.test(norm)) {
            npc.aiHold = true;
            if (window.VLMaskSystem) VLMaskSystem.setMask(npc, false);
            if (window.VLChat) VLChat.addMessage(`* ${npc._realName || npc.name} [${npc.id}] снял маску с лица.`, '#E09EFF');
            return;
        }

        // 4. Документы
        if (/\b(покажи|предъяви|дай посмотреть)\b/.test(norm)) {
            npc.aiHold = true;
            npc.aiFollow = false;
            npc.dir = this.computeRelativeDir(npc, p, 'face');
            
            if (norm.includes('паспорт')) {
                this.npcSay(npc, 'Вот мой паспорт, держите.');
                if (window.VLDocuments) VLDocuments.openFor(npc, 'passport');
                return;
            }
            if (norm.includes('мед') || norm.includes('справк')) {
                this.npcSay(npc, 'Вот моя медицинская карта.');
                if (window.VLDocuments) VLDocuments.openFor(npc, 'medcard');
                return;
            }
            if (norm.includes('лиценз') || norm.includes('права')) {
                this.npcSay(npc, 'Вот мои лицензии и водительское удостоверение.');
                if (window.VLDocuments) VLDocuments.openFor(npc, 'licenses');
                return;
            }
            if (norm.includes('трудов')) {
                this.npcSay(npc, 'Вот моя трудовая книжка.');
                if (window.VLDocuments) VLDocuments.openFor(npc, 'worklog');
                return;
            }
            if (norm.includes('удостоверен') || norm.includes('ксив')) {
                if (!npc.factionId) {
                    this.npcSay(npc, 'У меня нет служебного удостоверения, я обычный гражданин.');
                } else {
                    this.npcSay(npc, 'Вот моё служебное удостоверение.');
                    if (window.VLDocuments) VLDocuments.openFor(npc, 'service_id');
                }
                return;
            }
        }

        // 5. Деньги
        const moneyMatch = norm.match(/\bдай\s+денег(?:\s+(\d+))?/);
        if (moneyMatch) {
            npc.aiHold = true;
            npc.aiFollow = false;
            npc.dir = this.computeRelativeDir(npc, p, 'face');
            
            const reqSum = Math.max(10, Number(moneyMatch[1]) || 200);
            
            if ((npc.cash || 0) < reqSum || reqSum > 5000) {
                this.npcSay(npc, 'Извини, у меня с собой столько наличных нет.');
                return;
            }
            
            // Шанс 22% что даст
            if (Math.random() < 0.22) {
                npc.cash -= reqSum;
                if (window.VLCore?.player) VLCore.player.cash = (VLCore.player.cash || 0) + reqSum;
                this.npcSay(npc, `Ладно, держи ${reqSum.toLocaleString('ru-RU')} ₽, выручу тебя.`);
                if (window.VLChat) VLChat.addMessage(`[Система] ${npc.isMasked ? 'Гражданин' : npc.name} передал вам ${reqSum.toLocaleString('ru-RU')} ₽.`, '#34D399');
            } else {
                const refusals = ['Извини, сам на мели до зарплаты.', 'Не могу, самому деньги нужны.', 'Нет лишних наличных, извини.'];
                this.npcSay(npc, refusals[Math.floor(Math.random() * refusals.length)]);
            }
        }
    }
};

// --- СИСТЕМА КОМАНД ---
const VLCommands = window.VLCommands || { list: [] };

// Регистрация команды /ap
VLCommands.register('/ap', '', 'Показать полный список всех команд проекта', (args, chat) => {
    chat.addMessage('=== СПИСОК ВСЕХ КОМАНД ===', '#FACC15');
    if (VLCommands.list && VLCommands.list.length > 0) {
        VLCommands.list.forEach(c => {
            let argStr = c.args ? ` ${c.args}` : '';
            chat.addMessage(`${c.cmd}${argStr} — ${c.desc || 'Описание отсутствует'}`, '#E2E8F0');
        });
    } else {
        chat.addMessage('Список команд пуст.', '#EF4444');
    }
    chat.addMessage('=========================', '#FACC15');
});

// Экспорт контроллера
window.VLNpcVoiceController = VLNpcVoiceController;

})();
