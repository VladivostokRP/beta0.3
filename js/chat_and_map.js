(function () {
  'use strict';

  function injectChatStyles() {
    if (document.getElementById('vl-chat-styles')) return;
    const style = document.createElement('style');
    style.id = 'vl-chat-styles';
    style.textContent = `
      .vl-chat-wrap {
        position: absolute;
        top: 14px;
        left: 18px;
        width: 470px;
        max-width: calc(100vw - 320px);
        display: flex;
        flex-direction: column;
        gap: 6px;
        pointer-events: auto;
        z-index: 22;
        font-family: 'Roboto', sans-serif;
      }

      .vl-chat-log {
        width: 100%;
        height: 195px;
        overflow-y: auto;
        padding: 8px 10px;
        border-radius: 10px;
        background: rgba(8, 17, 32, 0.18);
        border: 1px solid transparent;
        display: flex;
        flex-direction: column;
        gap: 3px;
        transition: background 0.2s ease, border-color 0.2s ease;
        scrollbar-width: thin;
        scrollbar-color: rgba(77, 168, 255, 0.45) transparent;
      }

      .vl-chat-wrap.active .vl-chat-log {
        background: rgba(8, 18, 34, 0.68);
        border-color: rgba(72, 168, 255, 0.35);
        backdrop-filter: blur(4px);
      }

      .vl-chat-log::-webkit-scrollbar {
        width: 4px;
      }

      .vl-chat-log::-webkit-scrollbar-thumb {
        background: rgba(77, 168, 255, 0.5);
        border-radius: 4px;
      }

      .vl-chat-msg {
        font-size: 13px;
        line-height: 1.32;
        font-weight: 500;
        color: #f0f6ff;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.95), 0 0 4px rgba(0, 0, 0, 0.85);
        word-break: break-word;
      }

      .vl-chat-time {
        color: #7fb8f5;
        font-size: 11px;
        margin-right: 5px;
        font-family: 'Montserrat', sans-serif;
        font-weight: 600;
      }

      /* Панель ввода, открывается по клавише Е или ЛКМ */
      .vl-chat-controls {
        display: none;
        flex-direction: column;
        gap: 6px;
      }

      .vl-chat-wrap.active .vl-chat-controls {
        display: flex;
      }

      .vl-chat-input-row {
        display: flex;
        align-items: center;
        gap: 6px;
        background: rgba(9, 20, 38, 0.88);
        border: 1.5px solid rgba(74, 168, 255, 0.65);
        border-radius: 9px;
        padding: 4px 6px 4px 10px;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.65), 0 0 12px rgba(56, 152, 255, 0.22);
      }

      .vl-chat-mode-badge {
        font-family: 'Montserrat', sans-serif;
        font-size: 10px;
        font-weight: 800;
        color: #7cc4ff;
        background: rgba(45, 136, 255, 0.2);
        border: 1px solid rgba(77, 168, 255, 0.4);
        padding: 3px 7px;
        border-radius: 5px;
        white-space: nowrap;
      }

      .vl-chat-input {
        flex: 1;
        background: transparent;
        border: none;
        outline: none;
        color: #ffffff;
        font-family: 'Roboto', sans-serif;
        font-size: 13px;
        user-select: text;
        -webkit-user-select: text;
      }

      .vl-chat-input::placeholder {
        color: rgba(168, 204, 240, 0.5);
      }

      .vl-chat-icon-btn {
        width: 28px;
        height: 28px;
        border-radius: 6px;
        border: 1px solid rgba(77, 168, 255, 0.35);
        background: rgba(24, 52, 92, 0.65);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background 0.15s ease, border-color 0.15s ease;
      }

      .vl-chat-icon-btn:hover {
        background: rgba(48, 128, 232, 0.45);
        border-color: #7cc4ff;
      }

      /* Кнопки режимов под строкой ввода */
      .vl-chat-channels {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
      }

      .vl-chan-pill {
        font-family: 'Montserrat', sans-serif;
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.3px;
        padding: 4px 9px;
        border-radius: 999px;
        background: rgba(10, 22, 42, 0.85);
        border: 1px solid rgba(72, 168, 255, 0.35);
        color: #b8dcff;
        cursor: pointer;
        transition: all 0.15s ease;
      }

      .vl-chan-pill:hover {
        border-color: #7cc4ff;
        color: #ffffff;
      }

      .vl-chan-pill.selected {
        background: linear-gradient(180deg, #3ba4ff 0%, #1668d8 100%);
        border-color: #9ed4ff;
        color: #ffffff;
        box-shadow: 0 0 10px rgba(56, 160, 255, 0.55);
      }

      /* Подсказки команд при вводе / */
      .vl-cmd-hints {
        display: none;
        flex-wrap: wrap;
        gap: 5px;
        padding: 6px;
        background: rgba(8, 18, 34, 0.92);
        border: 1px solid rgba(72, 168, 255, 0.4);
        border-radius: 8px;
      }

      .vl-cmd-hints.visible {
        display: flex;
      }

      .vl-cmd-hint-item {
        font-family: 'Roboto', sans-serif;
        font-size: 11px;
        padding: 3px 8px;
        border-radius: 5px;
        background: rgba(20, 44, 78, 0.85);
        border: 1px solid rgba(77, 168, 255, 0.45);
        color: #e6f3ff;
        cursor: pointer;
      }

      .vl-cmd-hint-item:hover {
        background: rgba(45, 136, 255, 0.45);
        border-color: #9cd4ff;
      }

      .vl-cmd-name {
        font-weight: 700;
        color: #58b8ff;
      }

      .vl-cmd-args {
        color: #a6c8eb;
        margin-left: 3px;
      }

      /* Окно настроек чата (по шестерёнке) */
      .vl-chat-settings {
        display: none;
        flex-direction: column;
        gap: 8px;
        padding: 10px 12px;
        background: rgba(10, 21, 40, 0.94);
        border: 1px solid rgba(77, 168, 255, 0.5);
        border-radius: 10px;
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.78);
      }

      .vl-chat-settings.open {
        display: flex;
      }

      .vl-set-title {
        font-family: 'Montserrat', sans-serif;
        font-size: 10.5px;
        font-weight: 800;
        color: #7cc4ff;
        text-transform: uppercase;
        letter-spacing: 0.6px;
      }

      .vl-set-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        font-size: 11.5px;
        color: #d8ecff;
      }

      .vl-set-row input[type="range"] {
        width: 120px;
        accent-color: #3898ff;
      }
    `;
    document.head.appendChild(style);
  }
  // 1. Обнуляем карту от придуманных локаций: оставляем только живую координатную сетку и авто-регистрацию
  function patchCleanRadarMap() {
    if (!window.VLHud) return;

    VLHud.landmarks = [];
    VLHud.mapZones = [];

    // Метод для будущих модулей: когда создадим реальную локацию/здание, оно само добавится на карту
    VLHud.registerMapPoint = function (point) {
      if (!point || !point.name) return;
      this.landmarks = this.landmarks.filter((item) => item.id !== point.id);
      this.landmarks.push({
        id: point.id || 'pt_' + Date.now(),
        name: point.name,
        x: Number(point.x) || 0,
        y: Number(point.y) || 0,
        color: point.color || '#4DA8FF',
      });
    };

    VLHud.drawMapGeometry = function (ctx, w, h, centerX, centerY, scale) {
      // Глубокий сине-графитовый фон тактического радара
      ctx.fillStyle = '#091526';
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.translate(w / 2 - centerX * scale, h / 2 - centerY * scale);

      // Координатная сетка (шаг 100 единиц)
      const step = 100 * scale;
      if (step >= 6) {
        const startX = Math.floor((centerX - w / (2 * scale)) / 100) * 100;
        const endX = Math.ceil((centerX + w / (2 * scale)) / 100) * 100;
        const startY = Math.floor((centerY - h / (2 * scale)) / 100) * 100;
        const endY = Math.ceil((centerY + h / (2 * scale)) / 100) * 100;

        ctx.strokeStyle = 'rgba(72, 155, 245, 0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let gx = startX; gx <= endX; gx += 100) {
          ctx.moveTo(gx * scale, startY * scale);
          ctx.lineTo(gx * scale, endY * scale);
        }
        for (let gy = startY; gy <= endY; gy += 100) {
          ctx.moveTo(startX * scale, gy * scale);
          ctx.lineTo(endX * scale, gy * scale);
        }
        ctx.stroke();
      }

      // Центральные оси (X=0, Y=0)
      ctx.strokeStyle = 'rgba(84, 178, 255, 0.32)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-2500 * scale, 0);
      ctx.lineTo(2500 * scale, 0);
      ctx.moveTo(0, -2500 * scale);
      ctx.lineTo(0, 2500 * scale);
      ctx.stroke();

      // Отрисовка только реально добавленных в будущем локаций
      this.landmarks.forEach((lm) => {
        ctx.fillStyle = lm.color;
        ctx.beginPath();
        ctx.arc(lm.x * scale, lm.y * scale, Math.max(3, 5.5 * scale), 0, Math.PI * 2);
        ctx.fill();
        if (scale > 0.2) {
          ctx.font = '700 11px Montserrat, sans-serif';
          ctx.fillStyle = '#D6EBFF';
          ctx.fillText(lm.name, lm.x * scale + 9, lm.y * scale + 4);
        }
      });

      // GPS маршрут и метка пользователя
      const p = VLCore.player;
      if (this.gpsTarget) {
        ctx.strokeStyle = '#38B6FF';
        ctx.lineWidth = Math.max(2, 3.5 * scale);
        ctx.beginPath();
        ctx.moveTo(p.x * scale, p.y * scale);
        ctx.lineTo(this.gpsTarget.x * scale, this.gpsTarget.y * scale);
        ctx.stroke();

        ctx.fillStyle = '#FF3B5C';
        ctx.beginPath();
        ctx.arc(this.gpsTarget.x * scale, this.gpsTarget.y * scale, Math.max(4, 7 * scale), 0, Math.PI * 2);
        ctx.fill();
      }

      // Стрелка игрока
      ctx.save();
      ctx.translate(p.x * scale, p.y * scale);
      const angleMap = { up: 0, right: Math.PI / 2, down: Math.PI, left: -Math.PI / 2 };
      ctx.rotate(angleMap[p.dir] || 0);
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#081426';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -7);
      ctx.lineTo(5.2, 6);
      ctx.lineTo(0, 3);
      ctx.lineTo(-5.2, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    };

    const locText = document.getElementById('vl-minimap-loc-text');
    if (locText && VLCore.player) {
      VLCore.player.locationName = 'Неизведанный сектор';
      locText.textContent = VLCore.player.locationName;
    }
  }

  // 2. Единый реестр команд (все будущие модули смогут добавлять сюда свои команды)
  const VLCommands = {
    list: [],
    register(cmd, args, desc, handler) {
      this.list = this.list.filter((c) => c.cmd !== cmd);
      this.list.push({ cmd, args: args || '', desc: desc || '', handler });
    },
    findMatches(prefix) {
      const q = prefix.toLowerCase();
      return this.list.filter((c) => c.cmd.toLowerCase().startsWith(q));
    },
    execute(rawText, chatApi) {
      const parts = rawText.trim().split(/\s+/);
      const cmdName = parts[0].toLowerCase();
      const args = parts.slice(1);
      const found = this.list.find((c) => c.cmd.toLowerCase() === cmdName);
      if (!found) {
        chatApi.addMessage(`Команда ${cmdName} не найдена. Введите / для списка подсказок.`, '#FF6B81');
        return;
      }
      found.handler(args, chatApi);
    },
  };
  function registerDefaultCommands() {
    VLCommands.register('/time', '[час] [мин]', 'Установить игровое время', (args, chat) => {
      const h = parseInt(args[0], 10);
      const m = parseInt(args[1] || '0', 10);
      if (isNaN(h) || h < 0 || h > 23 || isNaN(m) || m < 0 || m > 59) {
        return chat.addMessage('Использование: /time [0-23] [0-59]', '#7CC4FF');
      }
      const d = new Date(VLTime.timestampMs);
      d.setHours(h, m, 0, 0);
      VLTime.timestampMs = d.getTime();
      VLTime.updateEnvironment();
      chat.addMessage(`Время изменено на ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`, '#58D68D');
    });

    VLCommands.register('/date', '[день] [мес] [год]', 'Установить дату', (args, chat) => {
      const day = parseInt(args[0], 10);
      const mon = parseInt(args[1], 10);
      const yr = parseInt(args[2] || '2027', 10);
      if (isNaN(day) || isNaN(mon) || day < 1 || day > 31 || mon < 1 || mon > 12) {
        return chat.addMessage('Использование: /date [1-31] [1-12] [год]', '#7CC4FF');
      }
      const d = new Date(VLTime.timestampMs);
      d.setFullYear(yr, mon - 1, day);
      VLTime.timestampMs = d.getTime();
      VLTime.updateEnvironment();
      chat.addMessage(`Дата изменена: ${VLTime.getState().dateStr}`, '#58D68D');
    });

    VLCommands.register('/weather', '[ясно|облачно|снег|дождь|туман]', 'Сменить погоду', (args, chat) => {
      const map = { 'ясно': 'clear', 'облачно': 'cloudy', 'снег': 'snow', 'дождь': 'rain', 'туман': 'fog' };
      const key = map[(args[0] || '').toLowerCase()] || args[0];
      if (!['clear', 'cloudy', 'snow', 'rain', 'fog'].includes(key)) {
        return chat.addMessage('Доступно: ясно, облачно, снег, дождь, туман', '#7CC4FF');
      }
      VLTime.weather = key;
      VLTime.recalcTemperature(new Date(VLTime.timestampMs), VLTime.getSeason(new Date(VLTime.timestampMs).getMonth()).id);
      VLTime.updateEnvironment();
      chat.addMessage(`Погода изменена: ${VLTime.getState().weatherName}`, '#58D68D');
    });

    VLCommands.register('/hp', '[0-100]', 'Установить здоровье', (args, chat) => {
      const val = Math.max(0, Math.min(100, parseInt(args[0], 10)));
      if (isNaN(val)) return chat.addMessage('Использование: /hp [0-100]', '#7CC4FF');
      VLCore.player.health = val;
      chat.addMessage(`Здоровье установлено на ${val}`, '#58D68D');
    });

    VLCommands.register('/wanted', '[0-10]', 'Установить уровень розыска', (args, chat) => {
      const val = Math.max(0, Math.min(10, parseInt(args[0], 10)));
      if (isNaN(val)) return chat.addMessage('Использование: /wanted [0-10]', '#7CC4FF');
      VLCore.player.wanted = val;
      chat.addMessage(`Уровень розыска: ${val}/10`, '#FF6B81');
    });

    VLCommands.register('/cash', '[сумма]', 'Выдать наличные', (args, chat) => {
      const val = parseInt(args[0], 10);
      if (isNaN(val)) return chat.addMessage('Использование: /cash [сумма]', '#7CC4FF');
      VLCore.player.cash = Math.max(0, VLCore.player.cash + val);
      chat.addMessage(`Баланс обновлён: ${VLCore.player.cash} ₽`, '#58D68D');
    });

    VLCommands.register('/give', '[ID] [название]', 'Выдать предмет в инвентарь', (args, chat) => {
      const id = parseInt(args[0], 10);
      const name = args.slice(1).join(' ') || `Предмет #${id}`;
      if (isNaN(id)) return chat.addMessage('Использование: /give [ID] [название]', '#7CC4FF');
      const item = VLFactory.createItem({ id, name, category: 'misc' });
      VLCore.player.inventory.push(item);
      chat.addMessage(`Выдан предмет [ID ${id}]: ${name}`, '#58D68D');
    });

    VLCommands.register('/tp', '[x] [y]', 'Телепорт по координатам', (args, chat) => {
      const x = parseFloat(args[0]);
      const y = parseFloat(args[1]);
      if (isNaN(x) || isNaN(y)) return chat.addMessage('Использование: /tp [x] [y]', '#7CC4FF');
      VLCore.player.x = x;
      VLCore.player.y = y;
      chat.addMessage(`Телепортация в точку X: ${x}, Y: ${y}`, '#58D68D');
    });
  }

  const CHAT_CHANNELS = [
    { id: 'rp', label: 'РП', prefix: '' },
    { id: 'nrp', label: 'НРП', prefix: '(( ' },
    { id: 'do', label: 'СОБЫТИЕ', prefix: '/do ' },
    { id: 'me', label: 'ДЕЙСТВИЕ', prefix: '/me ' },
    { id: 'try', label: 'ПОПЫТКА', prefix: '/try ' },
    { id: 'dep', label: 'ДЕПАРТАМЕНТ', prefix: '/d ' },
    { id: 'gov', label: 'ГОСВОЛНА', prefix: '/gov ' },
    { id: 'radio', label: 'РАЦИЯ', prefix: '/r ' },
    { id: 'cmd', label: 'КОМАНДА', prefix: '/' },
  ];
  const VLChat = {
    isOpen: false,
    activeChannel: 'rp',
    history: [],
    historyIdx: -1,
    settings: {
      height: 195,
      fontSize: 13,
      showTime: true,
      autoScroll: true,
    },

    init() {
      injectChatStyles();
      patchCleanRadarMap();
      registerDefaultCommands();

      const hudLayer = document.getElementById('hud-layer');
      if (!hudLayer) return;

      const wrap = document.createElement('div');
      wrap.className = 'vl-chat-wrap';
      wrap.id = 'vl-chat-wrap';
      wrap.innerHTML = `
        <div class="vl-chat-log" id="vl-chat-log"></div>

        <div class="vl-chat-controls" id="vl-chat-controls">
          <div class="vl-chat-input-row">
            <span class="vl-chat-mode-badge" id="vl-chat-badge">РП</span>
            <input type="text" class="vl-chat-input" id="vl-chat-input" placeholder="Введите сообщение или /команду..." autocomplete="off" />
            <button type="button" class="vl-chat-icon-btn" id="vl-chat-gear" title="Настройки чата">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M12 15.5A3.5 3.5 0 1 0 12 8.5a3.5 3.5 0 0 0 0 7Z" stroke="#85C8FF" stroke-width="2"/>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1Z" stroke="#85C8FF" stroke-width="1.7"/>
              </svg>
            </button>
          </div>

          <div class="vl-chat-channels" id="vl-chat-channels"></div>
          <div class="vl-cmd-hints" id="vl-cmd-hints"></div>

          <div class="vl-chat-settings" id="vl-chat-settings">
            <div class="vl-set-title">Настройки чата</div>
            <div class="vl-set-row">
              <span>Высота окна чата</span>
              <input type="range" id="vl-set-height" min="120" max="340" value="195" />
            </div>
            <div class="vl-set-row">
              <span>Размер шрифта</span>
              <input type="range" id="vl-set-font" min="11" max="17" value="13" />
            </div>
            <div class="vl-set-row">
              <span>Показывать время сообщений</span>
              <input type="checkbox" id="vl-set-time" checked />
            </div>
            <div class="vl-set-row">
              <span>Авто-прокрутка вниз</span>
              <input type="checkbox" id="vl-set-scroll" checked />
            </div>
          </div>
        </div>
      `;
      hudLayer.appendChild(wrap);

      this.renderChannelButtons();
      this.bindEvents();

      this.addMessage('Добро пожаловать во Владивосток RP (beta 0.3). Нажмите Е или кликните по чату для ввода.', '#7CC4FF');
    },

    renderChannelButtons() {
      const box = document.getElementById('vl-chat-channels');
      if (!box) return;
      box.innerHTML = '';
      CHAT_CHANNELS.forEach((ch) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vl-chan-pill' + (ch.id === this.activeChannel ? ' selected' : '');
        btn.textContent = ch.label;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.selectChannel(ch.id);
        });
        box.appendChild(btn);
      });
    },

    selectChannel(channelId) {
      this.activeChannel = channelId;
      const ch = CHAT_CHANNELS.find((c) => c.id === channelId) || CHAT_CHANNELS[0];
      document.getElementById('vl-chat-badge').textContent = ch.label;
      this.renderChannelButtons();

      const input = document.getElementById('vl-chat-input');
      if (input) {
        input.focus();
        if (channelId === 'cmd') {
          if (!input.value.startsWith('/')) input.value = '/';
          this.updateCommandHints(input.value);
        } else {
          if (input.value === '/') input.value = '';
          this.updateCommandHints(input.value);
        }
      }
    },

    open() {
      if (this.isOpen) return;
      this.isOpen = true;
      document.getElementById('vl-chat-wrap')?.classList.add('active');
      const input = document.getElementById('vl-chat-input');
      if (input) {
        setTimeout(() => {
          input.focus();
          this.updateCommandHints(input.value);
        }, 10);
      }
    },

    close() {
      if (!this.isOpen) return;
      this.isOpen = false;
      document.getElementById('vl-chat-wrap')?.classList.remove('active');
      document.getElementById('vl-chat-settings')?.classList.remove('open');
      document.getElementById('vl-cmd-hints')?.classList.remove('visible');
      const input = document.getElementById('vl-chat-input');
      if (input) input.blur();
    },

    updateCommandHints(val) {
      const hintsBox = document.getElementById('vl-cmd-hints');
      if (!hintsBox) return;

      const trimmed = val.trim();
      if (!trimmed.startsWith('/')) {
        hintsBox.classList.remove('visible');
        return;
      }

      const token = trimmed.split(/\s+/)[0];
      const matches = VLCommands.findMatches(token);
      if (!matches.length) {
        hintsBox.classList.remove('visible');
        return;
      }

      hintsBox.innerHTML = '';
      matches.forEach((m) => {
        const item = document.createElement('div');
        item.className = 'vl-cmd-hint-item';
        item.innerHTML = `<span class="vl-cmd-name">${m.cmd}</span><span class="vl-cmd-args">${m.args}</span>`;
        item.title = m.desc;
        item.addEventListener('click', (e) => {
          e.stopPropagation();
          const input = document.getElementById('vl-chat-input');
          input.value = m.cmd + ' ';
          input.focus();
          this.updateCommandHints(input.value);
        });
        hintsBox.appendChild(item);
      });
      hintsBox.classList.add('visible');
    },

    submitMessage() {
      const input = document.getElementById('vl-chat-input');
      if (!input) return;
      const raw = input.value.trim();
      if (!raw) {
        this.close();
        return;
      }

      this.history.unshift(raw);
      if (this.history.length > 40) this.history.pop();
      this.historyIdx = -1;

      const pName = VLCore.player?.shortName || 'Денис Вишневский';

      // Любой ввод, начинающийся с / — выполняем как команду
      if (raw.startsWith('/')) {
        if (raw.startsWith('/me ')) {
          this.addMessage(`* ${pName} ${raw.slice(4)}`, '#E09EFF');
        } else if (raw.startsWith('/do ')) {
          this.addMessage(`${raw.slice(4)} (( ${pName} ))`, '#82C8FF');
        } else if (raw.startsWith('/try ')) {
          const ok = Math.random() >= 0.5;
          this.addMessage(`* ${pName} ${raw.slice(5)} | ${ok ? 'Удачно' : 'Неудачно'}`, ok ? '#58D68D' : '#FF6B81');
        } else if (raw.startsWith('/d ')) {
          this.addMessage(`[Департамент] ${pName}: ${raw.slice(3)}`, '#54A8FF');
        } else if (raw.startsWith('/gov ')) {
          this.addMessage(`[Гос. волна] ${pName}: ${raw.slice(5)}`, '#38B6FF');
        } else if (raw.startsWith('/r ')) {
          this.addMessage(`[Рация] ${pName}: ${raw.slice(3)}`, '#70D6FF');
        } else {
          VLCommands.execute(raw, this);
        }
      } else {
        switch (this.activeChannel) {
          case 'nrp':
            this.addMessage(`(( ${pName}: ${raw} ))`, '#A8C4E0');
            break;
          case 'do':
            this.addMessage(`${raw} (( ${pName} ))`, '#82C8FF');
            break;
          case 'me':
            this.addMessage(`* ${pName} ${raw}`, '#E09EFF');
            break;
          case 'try': {
            const ok = Math.random() >= 0.5;
            this.addMessage(`* ${pName} ${raw} | ${ok ? 'Удачно' : 'Неудачно'}`, ok ? '#58D68D' : '#FF6B81');
            break;
          }
          case 'dep':
            this.addMessage(`[Департамент] ${pName}: ${raw}`, '#54A8FF');
            break;
          case 'gov':
            this.addMessage(`[Гос. волна] ${pName}: ${raw}`, '#38B6FF');
            break;
          case 'radio':
            this.addMessage(`[Рация] ${pName}: ${raw}`, '#70D6FF');
            break;
          default:
            this.addMessage(`${pName} говорит: ${raw}`, '#F2F7FF');
            break;
        }
      }

      input.value = '';
      this.close();
    },

    addMessage(text, color) {
      const log = document.getElementById('vl-chat-log');
      if (!log) return;

      const row = document.createElement('div');
      row.className = 'vl-chat-msg';
      row.style.color = color || '#F2F7FF';
      row.style.fontSize = `${this.settings.fontSize}px`;

      const timeStr = VLTime ? VLTime.getState().timeStr : '11:00';
      const timeSpan = this.settings.showTime ? `<span class="vl-chat-time">[${timeStr}]</span>` : '';
      row.innerHTML = `${timeSpan}<span></span>`;
      row.querySelector('span:last-child').textContent = text;

      log.appendChild(row);
      if (this.settings.autoScroll) {
        log.scrollTop = log.scrollHeight;
      }
    },

    bindEvents() {
      const wrap = document.getElementById('vl-chat-wrap');
      const input = document.getElementById('vl-chat-input');
      const gearBtn = document.getElementById('vl-chat-gear');
      const settingsPanel = document.getElementById('vl-chat-settings');

      // ЛКМ по чату — открывает
      wrap.addEventListener('mousedown', (e) => {
        e.stopPropagation();
        if (!this.isOpen) this.open();
      });

      // ЛКМ мимо чата — закрывает
      document.addEventListener('mousedown', (e) => {
        if (this.isOpen && !wrap.contains(e.target)) {
          this.close();
        }
      });

      // Клавиша Е (KeyE) открывает чат, Escape закрывает
      window.addEventListener('keydown', (e) => {
        if (this.isOpen) {
          if (e.code === 'Escape') {
            e.preventDefault();
            this.close();
          }
          return;
        }

        if (window.VLInputGuard && VLInputGuard.isTyping()) return;
        if (e.code === 'KeyE') {
          e.preventDefault();
          this.open();
        }
      });

      input.addEventListener('input', () => {
        this.updateCommandHints(input.value);
      });

      input.addEventListener('keydown', (e) => {
        if (e.code === 'Enter') {
          e.preventDefault();
          this.submitMessage();
        } else if (e.code === 'ArrowUp') {
          e.preventDefault();
          if (this.historyIdx + 1 < this.history.length) {
            this.historyIdx++;
            input.value = this.history[this.historyIdx];
            this.updateCommandHints(input.value);
          }
        } else if (e.code === 'ArrowDown') {
          e.preventDefault();
          if (this.historyIdx > 0) {
            this.historyIdx--;
            input.value = this.history[this.historyIdx];
            this.updateCommandHints(input.value);
          } else {
            this.historyIdx = -1;
            input.value = '';
            this.updateCommandHints('');
          }
        }
      });

      gearBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        settingsPanel.classList.toggle('open');
      });

      document.getElementById('vl-set-height').addEventListener('input', (e) => {
        this.settings.height = Number(e.target.value);
        document.getElementById('vl-chat-log').style.height = `${this.settings.height}px`;
      });

      document.getElementById('vl-set-font').addEventListener('input', (e) => {
        this.settings.fontSize = Number(e.target.value);
        document.querySelectorAll('.vl-chat-msg').forEach((el) => {
          el.style.fontSize = `${this.settings.fontSize}px`;
        });
      });

      document.getElementById('vl-set-time').addEventListener('change', (e) => {
        this.settings.showTime = e.target.checked;
      });

      document.getElementById('vl-set-scroll').addEventListener('change', (e) => {
        this.settings.autoScroll = e.target.checked;
      });
    },
  };

  window.VLCommands = VLCommands;
  window.VLChat = VLChat;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLChat.init());
  } else {
    VLChat.init();
  }
})();
