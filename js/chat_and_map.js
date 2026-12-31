(function () {
  'use strict';

  if (window.VLInputGuard) {
    VLInputGuard.isTyping = function () {
      return false;
    };
  }

  document.addEventListener('focusin', () => {
    const el = document.activeElement;
    if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) {
      if (window.VLInput) {
        VLInput.keys = {};
        VLInput.sprint = false;
      }
    }
  }, true);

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
        overscroll-behavior: contain;
        padding: 8px 10px;
        border-radius: 10px;
        background: rgba(8, 17, 32, 0.22);
        border: 1px solid transparent;
        display: flex;
        flex-direction: column;
        gap: 3px;
        transition: background 0.2s ease, border-color 0.2s ease;
        scrollbar-width: thin;
        scrollbar-color: rgba(77, 168, 255, 0.55) rgba(8, 17, 32, 0.35);
      }

      .vl-chat-log:hover,
      .vl-chat-wrap.active .vl-chat-log {
        background: rgba(8, 18, 34, 0.72);
        border-color: rgba(72, 168, 255, 0.38);
        backdrop-filter: blur(4px);
      }

      .vl-chat-log::-webkit-scrollbar {
        width: 5px;
      }

      .vl-chat-log::-webkit-scrollbar-thumb {
        background: rgba(77, 168, 255, 0.6);
        border-radius: 4px;
      }

      .vl-chat-msg {
        font-size: 13px;
        line-height: 1.32;
        font-weight: 500;
        color: #f0f6ff;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.95), 0 0 4px rgba(0, 0, 0, 0.85);
        word-break: break-word;
        flex-shrink: 0;
      }

      .vl-chat-time {
        color: #7fb8f5;
        font-size: 11px;
        margin-right: 5px;
        font-family: 'Montserrat', sans-serif;
        font-weight: 600;
      }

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
        background: rgba(9, 20, 38, 0.9);
        border: 1.5px solid rgba(74, 168, 255, 0.68);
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

      .vl-binder-overlay {
        position: absolute;
        inset: 0;
        background: rgba(5, 11, 22, 0.82);
        backdrop-filter: blur(5px);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 20px;
        pointer-events: auto;
        z-index: 42;
      }

      .vl-binder-overlay.open {
        display: flex;
      }

      .vl-binder-card {
        width: min(640px, 94vw);
        max-height: 84vh;
        background: #0d1829;
        border: 1.5px solid rgba(74, 168, 255, 0.52);
        border-radius: 14px;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        box-shadow: 0 22px 55px rgba(0, 0, 0, 0.88);
      }

      .vl-binder-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 16px;
        background: linear-gradient(90deg, #102442 0%, #16335e 100%);
        border-bottom: 1px solid rgba(74, 168, 255, 0.35);
      }

      .vl-binder-title {
        font-family: 'Montserrat', sans-serif;
        font-size: 13.5px;
        font-weight: 800;
        color: #eaf5ff;
        letter-spacing: 0.5px;
      }

      .vl-binder-body {
        padding: 12px 16px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        overflow-y: auto;
      }

      .vl-binder-groups-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
      }

      .vl-b-group-tab {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 10px;
        border-radius: 7px;
        background: rgba(18, 38, 68, 0.85);
        border: 1px solid rgba(74, 168, 255, 0.35);
        color: #c2e0ff;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
      }

      .vl-b-group-tab.active {
        background: linear-gradient(180deg, #3ba4ff 0%, #1668d8 100%);
        border-color: #a6d8ff;
        color: #ffffff;
      }

      .vl-b-group-del {
        color: #ff8598;
        font-weight: 900;
        padding-left: 3px;
      }

      .vl-b-row {
        display: flex;
        gap: 6px;
      }

      .vl-b-input {
        flex: 1;
        background: rgba(8, 17, 32, 0.9);
        border: 1px solid rgba(74, 168, 255, 0.45);
        border-radius: 7px;
        padding: 7px 10px;
        color: #ffffff;
        font-size: 12.5px;
        outline: none;
        user-select: text;
        -webkit-user-select: text;
      }

      .vl-b-btn {
        background: rgba(45, 136, 255, 0.28);
        border: 1px solid rgba(77, 168, 255, 0.6);
        color: #eaf5ff;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 700;
        padding: 6px 12px;
        border-radius: 7px;
        cursor: pointer;
        white-space: nowrap;
      }

      .vl-b-btn.primary {
        background: linear-gradient(180deg, #3ba4ff 0%, #1668d8 100%);
        color: #ffffff;
      }

      .vl-b-btn.danger {
        background: rgba(235, 59, 90, 0.24);
        border-color: rgba(235, 59, 90, 0.6);
        color: #ffc2cc;
      }

      .vl-b-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-height: 280px;
        overflow-y: auto;
      }

      .vl-b-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 7px 10px;
        background: rgba(14, 29, 52, 0.85);
        border: 1px solid rgba(74, 168, 255, 0.28);
        border-radius: 8px;
      }

      .vl-b-item-text {
        flex: 1;
        font-size: 12.5px;
        color: #eef6ff;
        word-break: break-word;
      }
    `;
    document.head.appendChild(style);
  }

  function patchCleanRadarMap() {
    if (!window.VLHud) return;
    VLHud.landmarks = [];
    VLHud.mapZones = [];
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
      ctx.fillStyle = '#091526';
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.translate(w / 2 - centerX * scale, h / 2 - centerY * scale);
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
      ctx.strokeStyle = 'rgba(84, 178, 255, 0.32)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-2500 * scale, 0);
      ctx.lineTo(2500 * scale, 0);
      ctx.moveTo(0, -2500 * scale);
      ctx.lineTo(0, 2500 * scale);
      ctx.stroke();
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
  const BINDER_KEY = 'vl_beta03_binder_v1';
  const VLBinder = {
    isOpen: false,
    groups: [],
    activeGroupId: null,
    init() {
      this.load();
      const modalLayer = document.getElementById('modal-layer');
      if (!modalLayer) return;
      const overlay = document.createElement('div');
      overlay.className = 'vl-binder-overlay';
      overlay.id = 'vl-binder-overlay';
      overlay.innerHTML = `
        <div class="vl-binder-card">
          <div class="vl-binder-head">
            <div class="vl-binder-title">Биндер фраз и команд (клавиша И)</div>
            <button type="button" class="vl-b-btn" id="vl-binder-close">Закрыть (ESC)</button>
          </div>
          <div class="vl-binder-body">
            <div class="vl-b-row">
              <input type="text" class="vl-b-input" id="vl-b-new-group" placeholder="Название новой группы (например: МВД, Отыгровки)..." />
              <button type="button" class="vl-b-btn primary" id="vl-b-add-group">+ Группа</button>
            </div>
            <div class="vl-binder-groups-bar" id="vl-b-groups-bar"></div>
            <div class="vl-b-row">
              <input type="text" class="vl-b-input" id="vl-b-new-phrase" placeholder="Введите текст или /команду для выбранной группы..." />
              <button type="button" class="vl-b-btn primary" id="vl-b-add-phrase">Сохранить</button>
            </div>
            <div class="vl-b-list" id="vl-b-phrase-list"></div>
          </div>
        </div>
      `;
      modalLayer.appendChild(overlay);
      overlay.addEventListener('mousedown', (e) => {
        if (e.target === overlay) this.close();
      });
      document.getElementById('vl-binder-close').addEventListener('click', () => this.close());
      document.getElementById('vl-b-add-group').addEventListener('click', () => this.addGroup());
      document.getElementById('vl-b-add-phrase').addEventListener('click', () => this.addPhrase());
      document.getElementById('vl-b-new-group').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.addGroup();
        }
      });
      document.getElementById('vl-b-new-phrase').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.addPhrase();
        }
      });
      this.render();
    },
    load() {
      try {
        const raw = localStorage.getItem(BINDER_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length) {
            this.groups = parsed;
            this.activeGroupId = this.groups[0].id;
            return;
          }
        }
      } catch (e) {}
      this.groups = [{ id: 'grp_default', name: 'Общее', items: [] }];
      this.activeGroupId = 'grp_default';
    },
    save() {
      try {
        localStorage.setItem(BINDER_KEY, JSON.stringify(this.groups));
      } catch (e) {}
    },
    open() {
      this.isOpen = true;
      document.getElementById('vl-binder-overlay')?.classList.add('open');
      this.render();
    },
    close() {
      this.isOpen = false;
      document.getElementById('vl-binder-overlay')?.classList.remove('open');
    },
    addGroup() {
      const inp = document.getElementById('vl-b-new-group');
      const name = (inp?.value || '').trim();
      if (!name) return;
      const id = 'grp_' + Date.now().toString(36);
      this.groups.push({ id, name, items: [] });
      this.activeGroupId = id;
      inp.value = '';
      this.save();
      this.render();
    },
    deleteGroup(id) {
      if (this.groups.length <= 1) return;
      this.groups = this.groups.filter((g) => g.id !== id);
      if (this.activeGroupId === id) {
        this.activeGroupId = this.groups[0].id;
      }
      this.save();
      this.render();
    },
    addPhrase() {
      const inp = document.getElementById('vl-b-new-phrase');
      const text = (inp?.value || '').trim();
      if (!text) return;
      const grp = this.groups.find((g) => g.id === this.activeGroupId);
      if (!grp) return;
      grp.items.push({ id: 'phr_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), text });
      inp.value = '';
      this.save();
      this.render();
    },
    deletePhrase(phraseId) {
      const grp = this.groups.find((g) => g.id === this.activeGroupId);
      if (!grp) return;
      grp.items = grp.items.filter((i) => i.id !== phraseId);
      this.save();
      this.render();
    },
    sendToChatInput(text) {
      this.close();
      if (window.VLChat) {
        VLChat.open();
        const input = document.getElementById('vl-chat-input');
        if (input) {
          input.value = text;
          input.focus();
          input.setSelectionRange(text.length, text.length);
          VLChat.updateCommandHints(text);
        }
      }
    },
    render() {
      const bar = document.getElementById('vl-b-groups-bar');
      const list = document.getElementById('vl-b-phrase-list');
      if (!bar || !list) return;
      bar.innerHTML = '';
      this.groups.forEach((g) => {
        const tab = document.createElement('div');
        tab.className = 'vl-b-group-tab' + (g.id === this.activeGroupId ? ' active' : '');
        const label = document.createElement('span');
        label.textContent = `${g.name} (${g.items.length})`;
        tab.appendChild(label);
        if (this.groups.length > 1) {
          const del = document.createElement('span');
          del.className = 'vl-b-group-del';
          del.textContent = '×';
          del.title = 'Удалить группу';
          del.addEventListener('click', (e) => {
            e.stopPropagation();
            this.deleteGroup(g.id);
          });
          tab.appendChild(del);
        }
        tab.addEventListener('click', () => {
          this.activeGroupId = g.id;
          this.render();
        });
        bar.appendChild(tab);
      });
      list.innerHTML = '';
      const activeGrp = this.groups.find((g) => g.id === this.activeGroupId);
      if (!activeGrp || !activeGrp.items.length) {
        list.innerHTML = '<div style="font-size:12px;color:#8bb4de;padding:8px;">В этой группе пока нет сохранённых фраз.</div>';
        return;
      }
      activeGrp.items.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'vl-b-item';
        const txt = document.createElement('div');
        txt.className = 'vl-b-item-text';
        txt.textContent = item.text;
        const sendBtn = document.createElement('button');
        sendBtn.type = 'button';
        sendBtn.className = 'vl-b-btn primary';
        sendBtn.textContent = 'Отправить';
        sendBtn.addEventListener('click', () => this.sendToChatInput(item.text));
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'vl-b-btn danger';
        delBtn.textContent = 'Удалить';
        delBtn.addEventListener('click', () => this.deletePhrase(item.id));
        row.appendChild(txt);
        row.appendChild(sendBtn);
        row.appendChild(delBtn);
        list.appendChild(row);
      });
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
    { id: 'rp', label: 'РП' },
    { id: 'nrp', label: 'НРП' },
    { id: 'do', label: 'СОБЫТИЕ' },
    { id: 'me', label: 'ДЕЙСТВИЕ' },
    { id: 'try', label: 'ПОПЫТКА' },
    { id: 'dep', label: 'ДЕПАРТАМЕНТ' },
    { id: 'gov', label: 'ГОСВОЛНА' },
    { id: 'radio', label: 'РАЦИЯ' },
    { id: 'cmd', label: 'КОМАНДА' },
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
      VLBinder.init();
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
            <button type="button" class="vl-chat-icon-btn" id="vl-chat-binder-btn" title="Открыть Биндер (И)">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M5 4H19V20H5V4Z" stroke="#85C8FF" stroke-width="1.8" stroke-linejoin="round"/>
                <path d="M9 8H15M9 12H15M9 16H13" stroke="#BCE2FF" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
            </button>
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
      this.addMessage('Добро пожаловать во Владивосток RP (beta 0.3). Чат — Е, Биндер — И.', '#7CC4FF');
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
      if (['radio', 'dep', 'gov'].includes(channelId)) {
        const hasFaction = Boolean(window.VLCore?.player && VLCore.player.factionId);
        if (!hasFaction) {
          this.addMessage('[Система] Не доступно', '#EF4444');
          return;
        }
      }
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
      if (this.history.length > 50) this.history.pop();
      this.historyIdx = -1;

      const p = window.VLCore?.player;
      const pName = p?.shortName || 'Денис Вишневский';
      const hasFaction = Boolean(p && p.factionId);

      if (raw.startsWith('/')) {
        if (raw.startsWith('/me ')) {
          this.addMessage(`* ${pName} ${raw.slice(4)}`, '#E09EFF');
        } else if (raw.startsWith('/do ')) {
          this.addMessage(`${raw.slice(4)} (( ${pName} ))`, '#82C8FF');
        } else if (raw.startsWith('/try ')) {
          const ok = Math.random() >= 0.5;
          this.addMessage(`* ${pName} ${raw.slice(5)} | ${ok ? 'Удачно' : 'Неудачно'}`, ok ? '#58D68D' : '#FF6B81');
        } else if (raw === '/d' || raw.startsWith('/d ')) {
          if (!hasFaction) {
            this.addMessage('[Система] Не доступно', '#EF4444');
          } else {
            const msg = raw.slice(3).trim();
            if (msg) this.addMessage(`[D] [${p.factionName || 'Организация'}] ${p._realShortName || pName}: ${msg}`, '#38BDF8');
          }
        } else if (raw === '/gov' || raw.startsWith('/gov ')) {
          if (!hasFaction) {
            this.addMessage('[Система] Не доступно', '#EF4444');
          } else {
            const msg = raw.slice(5).trim();
            if (msg) this.addMessage(msg, '#1E3A8A');
          }
        } else if (raw === '/r' || raw.startsWith('/r ')) {
          if (!hasFaction) {
            this.addMessage('[Система] Не доступно', '#EF4444');
          } else {
            const msg = raw.slice(3).trim();
            if (msg) {
              const rankTitle = p.factionRankTitle || `Ранг ${p.factionRank || 1}`;
              const dept = p.factionDept || 'Основной отдел';
              this.addMessage(`[R] [${p.factionName || 'Организация'}] ${p._realShortName || pName}, ${rankTitle} (${dept}): ${msg}`, '#4ADE80');
            }
          }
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
            if (!hasFaction) {
              this.addMessage('[Система] Не доступно', '#EF4444');
            } else {
              this.addMessage(`[D] [${p.factionName || 'Организация'}] ${p._realShortName || pName}: ${raw}`, '#38BDF8');
            }
            break;
          case 'gov':
            if (!hasFaction) {
              this.addMessage('[Система] Не доступно', '#EF4444');
            } else {
              this.addMessage(raw, '#1E3A8A');
            }
            break;
          case 'radio':
            if (!hasFaction) {
              this.addMessage('[Система] Не доступно', '#EF4444');
            } else {
              const rankTitle = p.factionRankTitle || `Ранг ${p.factionRank || 1}`;
              const dept = p.factionDept || 'Основной отдел';
              this.addMessage(`[R] [${p.factionName || 'Организация'}] ${p._realShortName || pName}, ${rankTitle} (${dept}): ${raw}`, '#4ADE80');
            }
            break;
          default:
            this.addMessage(`${pName} говорит: ${raw}`, '#F2F7FF');
            if (window.VLNpcVoiceController) {
              VLNpcVoiceController.processPhraseForNpc(raw);
            }
            break;
        }
      }
      input.value = '';
      this.close();
    },
    addMessage(text, color) {
      const log = document.getElementById('vl-chat-log');
      if (!log) return;
      const p = window.VLCore?.player;
      if (p && p.isMasked && typeof text === 'string') {
        const fullName = p._realShortName || p._realName || 'Денис Вишневский';
        const escaped = fullName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if (!text.startsWith('[R]') && !text.startsWith('[D]') && !text.startsWith('[Система]')) {
          text = text.replace(new RegExp(`${escaped}\\s*\\[(\\d+)\\]`, 'g'), 'Гражданин [$1]');
          text = text.replace(new RegExp(escaped, 'g'), `Гражданин [${p.id || 1}]`);
        }
      }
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
      const log = document.getElementById('vl-chat-log');
      const input = document.getElementById('vl-chat-input');
      const gearBtn = document.getElementById('vl-chat-gear');
      const binderBtn = document.getElementById('vl-chat-binder-btn');
      const settingsPanel = document.getElementById('vl-chat-settings');
      log.addEventListener('wheel', (e) => {
        e.stopPropagation();
        log.scrollTop += e.deltaY * 0.65;
      }, { passive: true });
      wrap.addEventListener('mousedown', (e) => {
        e.stopPropagation();
        if (!this.isOpen) this.open();
      });
      document.addEventListener('mousedown', (e) => {
        if (this.isOpen && !wrap.contains(e.target)) {
          this.close();
        }
      });
      window.addEventListener('keydown', (e) => {
        if (VLBinder.isOpen) {
          if (e.code === 'Escape') {
            e.preventDefault();
            VLBinder.close();
          }
          return;
        }
        if (this.isOpen) {
          if (e.code === 'Escape') {
            e.preventDefault();
            this.close();
          }
          return;
        }
        const el = document.activeElement;
        if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) return;
        if (e.code === 'KeyE') {
          e.preventDefault();
          this.open();
        } else if (e.code === 'KeyB') {
          e.preventDefault();
          VLBinder.open();
        }
      });
      input.addEventListener('input', () => {
        this.updateCommandHints(input.value);
      });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.code === 'Enter' || e.code === 'NumpadEnter') {
          e.preventDefault();
          e.stopPropagation();
          this.submitMessage();
        } else if (e.code === 'ArrowUp') {
          e.preventDefault();
          if (this.historyIdx + 1 < this.history.length) {
            this.historyIdx++;
            input.value = this.history[this.historyIdx];
            input.setSelectionRange(input.value.length, input.value.length);
            this.updateCommandHints(input.value);
          }
        } else if (e.code === 'ArrowDown') {
          e.preventDefault();
          if (this.historyIdx > 0) {
            this.historyIdx--;
            input.value = this.history[this.historyIdx];
            input.setSelectionRange(input.value.length, input.value.length);
            this.updateCommandHints(input.value);
          } else {
            this.historyIdx = -1;
            input.value = '';
            this.updateCommandHints('');
          }
        }
      });
      binderBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.close();
        VLBinder.open();
      });
      gearBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        settingsPanel.classList.toggle('open');
      });
      document.getElementById('vl-set-height').addEventListener('input', (e) => {
        this.settings.height = Number(e.target.value);
        log.style.height = `${this.settings.height}px`;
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
  window.VLBinder = VLBinder;
  window.VLChat = VLChat;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLChat.init());
  } else {
    VLChat.init();
  }
})();
