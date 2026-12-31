(function () {
  'use strict';

  function injectTradeStyles() {
    if (document.getElementById('vl-trade-styles')) return;
    const style = document.createElement('style');
    style.id = 'vl-trade-styles';
    style.textContent = `
      .vl-trade-overlay {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at center, rgba(10, 16, 28, 0.86) 0%, rgba(5, 9, 18, 0.95) 100%);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 46;
        pointer-events: auto;
        user-select: none;
        -webkit-user-select: none;
        font-family: 'Montserrat', sans-serif;
        color: #f1f5f9;
      }

      .vl-trade-overlay.open {
        display: flex;
        animation: vlTradeIn 0.18s ease;
      }

      @keyframes vlTradeIn {
        from { opacity: 0; transform: scale(0.985); }
        to { opacity: 1; transform: scale(1); }
      }

      .vl-trade-wrap {
        width: min(1040px, 95vw);
        display: grid;
        grid-template-columns: 1.15fr 1fr;
        gap: 28px;
        align-items: start;
      }

      .vl-trade-left {
        display: flex;
        flex-direction: column;
        gap: 18px;
      }

      .vl-trade-box {
        background: rgba(12, 19, 34, 0.96);
        border: 1.5px solid rgba(74, 168, 255, 0.32);
        border-radius: 14px;
        padding: 14px 16px;
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.78);
      }

      .vl-trade-box-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 10px;
      }

      .vl-trade-box-title {
        font-size: 15.5px;
        font-weight: 900;
        color: #ffffff;
        letter-spacing: 0.2px;
      }

      .vl-trade-status {
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.6px;
        text-transform: uppercase;
        color: #94a3b8;
        padding: 3px 9px;
        border-radius: 6px;
        background: rgba(30, 41, 59, 0.75);
      }

      .vl-trade-status.ready {
        color: #4ade80;
        background: rgba(22, 163, 74, 0.22);
        border: 1px solid rgba(74, 222, 128, 0.45);
      }

      .vl-trade-offer-grid {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        gap: 6px;
      }

      .vl-tr-slot {
        position: relative;
        aspect-ratio: 1 / 1;
        border-radius: 6px;
        background: rgba(24, 33, 50, 0.88);
        border: 1px solid rgba(148, 163, 184, 0.16);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        overflow: hidden;
        transition: border-color 0.12s ease, background 0.12s ease;
      }

      .vl-tr-slot:hover {
        border-color: rgba(124, 196, 255, 0.65);
        background: rgba(32, 46, 72, 0.95);
      }

      .vl-tr-money-slot {
        position: relative;
        aspect-ratio: 1 / 1;
        border-radius: 6px;
        background: rgba(20, 28, 44, 0.94);
        border: 1.5px solid rgba(148, 163, 184, 0.28);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 4px;
        text-align: center;
        cursor: pointer;
        transition: border-color 0.15s ease, background 0.15s ease;
      }

      .vl-tr-money-slot.editable:hover {
        border-color: #38bdf8;
        background: rgba(30, 58, 95, 0.65);
      }

      .vl-tr-money-slot.has-cash {
        border-color: #4ade80;
        background: rgba(20, 83, 45, 0.35);
      }

      .vl-tr-ruble {
        font-size: 16px;
        font-weight: 900;
        color: #cbd5e1;
        line-height: 1;
        margin-bottom: 3px;
      }

      .vl-tr-money-slot.has-cash .vl-tr-ruble {
        color: #4ade80;
      }

      .vl-tr-money-lbl {
        font-family: 'Roboto', sans-serif;
        font-size: 7.5px;
        font-weight: 700;
        line-height: 1.12;
        color: #94a3b8;
      }

      .vl-tr-money-slot.has-cash .vl-tr-money-lbl {
        color: #ecfdf5;
        font-size: 8.5px;
      }

      .vl-trade-actions {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-top: 2px;
      }

      .vl-trade-btn-confirm {
        flex: 1;
        height: 44px;
        border-radius: 8px;
        border: none;
        background: linear-gradient(180deg, #84cc16 0%, #65a30d 100%);
        color: #0f172a;
        font-family: 'Montserrat', sans-serif;
        font-size: 12.5px;
        font-weight: 900;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        box-shadow: 0 6px 20px rgba(101, 163, 13, 0.38);
        transition: filter 0.14s ease, transform 0.1s ease;
      }

      .vl-trade-btn-confirm:hover {
        filter: brightness(1.08);
      }

      .vl-trade-btn-confirm:active {
        transform: scale(0.98);
      }

      .vl-trade-btn-cancel {
        flex: 0.85;
        height: 44px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(24, 32, 48, 0.92);
        color: #e2e8f0;
        font-family: 'Montserrat', sans-serif;
        font-size: 12.5px;
        font-weight: 800;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        transition: background 0.14s ease, border-color 0.14s ease;
      }

      .vl-trade-btn-cancel:hover {
        background: rgba(239, 68, 68, 0.25);
        border-color: rgba(239, 68, 68, 0.65);
        color: #ffffff;
      }

      .vl-trade-inv-panel {
        background: rgba(12, 19, 34, 0.96);
        border: 1.5px solid rgba(74, 168, 255, 0.32);
        border-radius: 14px;
        padding: 14px 16px;
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.78);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .vl-trade-inv-grid {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 6px;
      }

      .vl-trade-pager {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 2px;
      }

      .vl-trade-page-btn {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 1px solid rgba(148, 163, 184, 0.35);
        background: rgba(24, 33, 50, 0.9);
        color: #e2e8f0;
        font-size: 10px;
        font-weight: 900;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .vl-trade-page-btn:hover {
        border-color: #38bdf8;
        color: #ffffff;
      }

      .vl-trade-cash-modal {
        position: fixed;
        inset: 0;
        background: rgba(4, 8, 16, 0.72);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 68;
      }

      .vl-trade-cash-modal.open {
        display: flex;
      }

      .vl-trade-cash-card {
        width: 300px;
        background: rgba(12, 19, 34, 0.98);
        border: 1.5px solid rgba(74, 168, 255, 0.65);
        border-radius: 13px;
        padding: 16px;
        box-shadow: 0 22px 50px rgba(0, 0, 0, 0.9);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
    `;
    document.head.appendChild(style);
  }

  const TRADE_ICONS = {
    hat: `<svg width="30" height="30" viewBox="0 0 32 32" fill="none"><path d="M7 19C7 12.5 11 8 16 8C21 8 25 12.5 25 19H7Z" fill="#94a3b8"/><rect x="6" y="18" width="20" height="4.5" rx="2" fill="#64748b"/></svg>`,
    mask: `<svg width="30" height="30" viewBox="0 0 32 32" fill="none"><path d="M7 12L16 10L25 12V18C25 22 21 24.5 16 25.5C11 24.5 7 22 7 18V12Z" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/></svg>`,
    top: `<svg width="30" height="30" viewBox="0 0 32 32" fill="none"><path d="M10 6L16 8.5L22 6L27 10L24.5 15L22 13.5V26H10V13.5L7.5 15L5 10L10 6Z" fill="#dc2626"/></svg>`,
    legs: `<svg width="30" height="30" viewBox="0 0 32 32" fill="none"><path d="M10 6H22L23.5 26H18L16 15L14 26H8.5L10 6Z" fill="#1e293b" stroke="#64748b" stroke-width="1.2"/></svg>`,
    feet: `<svg width="30" height="30" viewBox="0 0 32 32" fill="none"><path d="M7 14H15L17 19H25C26.5 19 27 20.5 27 22V24H7V14Z" fill="#ea580c"/></svg>`,
    phone: `<svg width="30" height="30" viewBox="0 0 32 32" fill="none"><rect x="10" y="5" width="12" height="22" rx="2.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/></svg>`,
    water: `<svg width="30" height="30" viewBox="0 0 32 32" fill="none"><rect x="12" y="9" width="8" height="17" rx="2.5" fill="#0284c7" stroke="#7dd3fc" stroke-width="1.2"/></svg>`,
    food: `<svg width="30" height="30" viewBox="0 0 32 32" fill="none"><rect x="9" y="7" width="14" height="18" rx="3" fill="#ea580c"/><circle cx="16" cy="16" r="4" fill="#facc15"/></svg>`,
    medkit: `<svg width="30" height="30" viewBox="0 0 32 32" fill="none"><rect x="6" y="9" width="20" height="16" rx="3" fill="#dc2626"/><path d="M16 13V21M12 17H20" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    repair: `<svg width="30" height="30" viewBox="0 0 32 32" fill="none"><rect x="6" y="10" width="20" height="14" rx="2.5" fill="#d97706"/></svg>`,
    key: `<svg width="30" height="30" viewBox="0 0 32 32" fill="none"><circle cx="11.5" cy="14" r="4.5" stroke="#facc15" stroke-width="2.2"/><path d="M15.5 14H25V18" stroke="#facc15" stroke-width="2.2"/></svg>`,
    misc: `<svg width="30" height="30" viewBox="0 0 32 32" fill="none"><path d="M7 11L16 6.5L25 11V21L16 25.5L7 21V11Z" fill="#a16207" stroke="#fde047" stroke-width="1.3"/></svg>`,
  };

  function guessIcon(name) {
    const low = String(name || '').toLowerCase();
    if (low.includes('шапк') || low.includes('фуражк')) return 'hat';
    if (low.includes('маск')) return 'mask';
    if (low.includes('толстовк') || low.includes('куртк')) return 'top';
    if (low.includes('штан') || low.includes('брюк')) return 'legs';
    if (low.includes('ботин') || low.includes('кроссов')) return 'feet';
    if (low.includes('смартфон') || low.includes('телефон')) return 'phone';
    if (low.includes('вод') || low.includes('энергетик')) return 'water';
    if (low.includes('пян-се') || low.includes('еда') || low.includes('бургер')) return 'food';
    if (low.includes('аптечк')) return 'medkit';
    if (low.includes('ремкомплект')) return 'repair';
    if (low.includes('ключ')) return 'key';
    return 'misc';
  }
  const VLTrade = {
    isOpen: false,
    partner: null,
    invPage: 0,

    myOfferSlots: new Array(11).fill(null),
    myMoney: 0,
    myReady: false,

    partnerOfferSlots: new Array(11).fill(null),
    partnerMoney: 0,
    partnerReady: false,

    agreedDeal: null,
    lastNegPhrase: '',
    lastNegTime: 0,

    init() {
      injectTradeStyles();
      this.createDOM();
      this.registerInspectInventoryCommand();
      this.bindEvents();
    },

    createDOM() {
      const modalLayer = document.getElementById('modal-layer');
      if (!modalLayer) return;

      const overlay = document.createElement('div');
      overlay.className = 'vl-trade-overlay';
      overlay.id = 'vl-trade-overlay';
      overlay.innerHTML = `<div class="vl-trade-wrap" id="vl-trade-wrap"></div>`;
      modalLayer.appendChild(overlay);

      const cashModal = document.createElement('div');
      cashModal.className = 'vl-trade-cash-modal';
      cashModal.id = 'vl-trade-cash-modal';
      cashModal.innerHTML = `
        <div class="vl-trade-cash-card">
          <div style="font-size:13px; font-weight:900; color:#fff;">Передача наличных средств</div>
          <div style="font-size:11px; color:#93c5fd;" id="vl-tc-avail">Доступно: 0 ₽</div>
          <input type="number" id="vl-tc-input" min="0" placeholder="Введите сумму ₽" style="background:rgba(8,15,28,0.95); border:1px solid rgba(74,168,255,0.55); border-radius:8px; padding:8px 10px; color:#fff; font-family:'Montserrat',sans-serif; font-size:13px; font-weight:700; outline:none;" />
          <div style="display:flex; gap:8px; margin-top:2px;">
            <button type="button" id="vl-tc-ok" style="flex:1; padding:8px; border-radius:8px; border:none; background:#2563eb; color:#fff; font-family:'Montserrat',sans-serif; font-size:11px; font-weight:800; cursor:pointer;">Установить</button>
            <button type="button" id="vl-tc-cancel" style="flex:1; padding:8px; border-radius:8px; border:1px solid rgba(255,255,255,0.2); background:rgba(30,41,59,0.85); color:#cbd5e1; font-family:'Montserrat',sans-serif; font-size:11px; font-weight:800; cursor:pointer;">Отмена</button>
          </div>
        </div>
      `;
      document.body.appendChild(cashModal);

      document.getElementById('vl-tc-cancel').onclick = () => {
        cashModal.classList.remove('open');
      };
    },

    getPlayerSlotsArray() {
      if (window.VLInventory && Array.isArray(VLInventory.slots)) {
        VLInventory.syncFromPlayer();
        return VLInventory.slots;
      }
      const p = window.VLCore?.player;
      if (!p) return new Array(50).fill(null);
      if (!Array.isArray(p.inventory)) p.inventory = [];
      const arr = new Array(50).fill(null);
      p.inventory.forEach((it, i) => { if (i < 50) arr[i] = it; });
      return arr;
    },

    syncPlayerInventory() {
      if (window.VLInventory) {
        VLInventory.pushBackToPlayer();
        if (VLInventory.isOpen) VLInventory.render();
      }
    },

    openWith(targetNpc, opts = {}) {
      if (!targetNpc) return;
      if (window.VLChat && VLChat.isOpen) VLChat.close();
      if (window.VLInventory && VLInventory.isOpen) VLInventory.close();

      this.partner = targetNpc;
      this.invPage = 0;
      this.myOfferSlots = new Array(11).fill(null);
      this.myMoney = 0;
      this.myReady = false;

      this.partnerOfferSlots = new Array(11).fill(null);
      this.partnerMoney = 0;
      this.partnerReady = false;
      this.agreedDeal = opts.deal || null;

      if (this.agreedDeal) {
        if (this.agreedDeal.type === 'buy_from_npc' && this.agreedDeal.npcItem) {
          this.partnerOfferSlots[0] = { ...this.agreedDeal.npcItem };
        } else if (this.agreedDeal.type === 'sell_to_npc' && this.agreedDeal.price > 0) {
          this.partnerMoney = this.agreedDeal.price;
        }
      }

      this.isOpen = true;
      document.getElementById('vl-trade-overlay')?.classList.add('open');
      this.evaluateNpcReadiness();
      this.render();

      if (opts.openMoneyPrompt) {
        setTimeout(() => this.openMoneyDialog(), 80);
      }
    },

    cancelTrade() {
      if (!this.isOpen) return;
      const slots = this.getPlayerSlotsArray();
      for (let i = 0; i < this.myOfferSlots.length; i++) {
        const item = this.myOfferSlots[i];
        if (!item) continue;
        const emptyIdx = slots.findIndex((s) => s === null);
        if (emptyIdx !== -1) {
          slots[emptyIdx] = item;
        }
      }
      this.myOfferSlots = new Array(11).fill(null);
      this.myMoney = 0;
      this.syncPlayerInventory();

      this.isOpen = false;
      document.getElementById('vl-trade-cash-modal')?.classList.remove('open');
      document.getElementById('vl-trade-overlay')?.classList.remove('open');
      if (window.VLChat) {
        VLChat.addMessage('[Обмен] Вы отказались от обмена.', '#94A3B8');
      }
    },

    evaluateNpcReadiness() {
      const pHasItems = this.myOfferSlots.some(Boolean);
      const pHasMoney = this.myMoney > 0;
      const npcHasItems = this.partnerOfferSlots.some(Boolean);
      const npcHasMoney = this.partnerMoney > 0;

      if (!npcHasItems && !npcHasMoney) {
        this.partnerReady = pHasItems || pHasMoney;
        return;
      }

      if (this.agreedDeal) {
        if (this.agreedDeal.type === 'buy_from_npc') {
          this.partnerReady = this.myMoney >= this.agreedDeal.price;
          return;
        }
        if (this.agreedDeal.type === 'sell_to_npc') {
          const targetLow = String(this.agreedDeal.itemName || '').toLowerCase();
          const hasAgreedItem = this.myOfferSlots.some(
            (it) => it && (!targetLow || it.name.toLowerCase().includes(targetLow))
          );
          this.partnerReady = hasAgreedItem;
          return;
        }
      }

      const npcValue = this.partnerMoney + this.partnerOfferSlots.filter(Boolean).length * 400;
      const playerValue = this.myMoney + this.myOfferSlots.filter(Boolean).length * 400;
      this.partnerReady = playerValue >= npcValue && (pHasItems || pHasMoney);
    },

    moveInvToMyOffer(invIdx) {
      const slots = this.getPlayerSlotsArray();
      const item = slots[invIdx];
      if (!item) return;

      const freeOfferIdx = this.myOfferSlots.findIndex((s) => s === null);
      if (freeOfferIdx === -1) return;

      this.myOfferSlots[freeOfferIdx] = item;
      slots[invIdx] = null;
      this.myReady = false;
      this.syncPlayerInventory();
      this.evaluateNpcReadiness();
      this.render();
    },

    moveMyOfferToInv(offerIdx) {
      const item = this.myOfferSlots[offerIdx];
      if (!item) return;

      const slots = this.getPlayerSlotsArray();
      const freeInvIdx = slots.findIndex((s) => s === null);
      if (freeInvIdx === -1) return;

      slots[freeInvIdx] = item;
      this.myOfferSlots[offerIdx] = null;
      this.myReady = false;
      this.syncPlayerInventory();
      this.evaluateNpcReadiness();
      this.render();
    },

    openMoneyDialog() {
      const p = window.VLCore?.player;
      const avail = Math.max(0, Math.floor(p?.cash || 0));
      const modal = document.getElementById('vl-trade-cash-modal');
      const inp = document.getElementById('vl-tc-input');
      document.getElementById('vl-tc-avail').textContent = `Доступно наличных: ${avail.toLocaleString('ru-RU')} ₽`;
      inp.value = this.myMoney > 0 ? String(this.myMoney) : '';

      document.getElementById('vl-tc-ok').onclick = () => {
        const val = Math.max(0, Math.min(avail, Math.floor(Number(inp.value) || 0)));
        this.myMoney = val;
        this.myReady = false;
        modal.classList.remove('open');
        this.evaluateNpcReadiness();
        this.render();
      };

      modal.classList.add('open');
      setTimeout(() => inp.focus(), 30);
    },

    toggleConfirmTrade() {
      this.evaluateNpcReadiness();
      const anythingOffered =
        this.myMoney > 0 ||
        this.partnerMoney > 0 ||
        this.myOfferSlots.some(Boolean) ||
        this.partnerOfferSlots.some(Boolean);

      if (!anythingOffered) {
        if (window.VLChat) VLChat.addMessage('[Обмен] Выберите предметы или сумму для передачи.', '#FBBF24');
        return;
      }

      if (!this.partnerReady) {
        this.myReady = !this.myReady;
        this.render();
        if (this.myReady && window.VLChat && this.partner) {
          const speaker = this.partner.isMasked ? `Гражданин [${this.partner.id}]` : `${this.partner.name} [${this.partner.id}]`;
          VLChat.addMessage(`${speaker} говорит: Положите то, о чём мы договорились, и я подтвержу обмен.`, '#F8FAFC');
        }
        return;
      }

      this.executeCompletedTrade();
    },

    executeCompletedTrade() {
      const p = window.VLCore?.player;
      const npc = this.partner;
      if (!p || !npc) return;

      p.cash = Math.max(0, (p.cash || 0) - this.myMoney + this.partnerMoney);
      npc.cash = Math.max(0, (npc.cash || 0) - this.partnerMoney + this.myMoney);

      if (!Array.isArray(npc.inventory)) npc.inventory = [];
      this.myOfferSlots.forEach((it) => {
        if (it) npc.inventory.push({ ...it });
      });

      this.partnerOfferSlots.forEach((it) => {
        if (!it) return;
        if (Array.isArray(npc.inventory)) {
          const idx = npc.inventory.findIndex((ni) => ni.name === it.name);
          if (idx !== -1) npc.inventory.splice(idx, 1);
        }
        if (window.VLInventory) {
          VLInventory.addItem(it);
        } else {
          p.inventory.push({ ...it });
        }
      });

      this.syncPlayerInventory();

      const partnerName = npc.isMasked ? `Гражданин [${npc.id}]` : `${npc.name} [${npc.id}]`;
      if (window.VLChat) {
        VLChat.addMessage(`[Обмен] Обмен с ${partnerName} успешно завершён!`, '#4ADE80');
      }

      this.isOpen = false;
      document.getElementById('vl-trade-overlay')?.classList.remove('open');
    },
    renderSlotCardHtml(item) {
      if (!item) return '';
      const iconSvg = TRADE_ICONS[item.icon] || TRADE_ICONS[guessIcon(item.name)] || TRADE_ICONS.misc;
      const sub = item.count > 1 ? `${item.count} шт.` : item.name;
      return `
        <div style="width:32px; height:32px; display:flex; align-items:center; justify-content:center; pointer-events:none;">${iconSvg}</div>
        <div style="position:absolute; bottom:3px; left:3px; right:3px; text-align:center; font-family:'Roboto',sans-serif; font-size:8px; font-weight:700; color:#e2e8f0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; pointer-events:none;">${sub}</div>
      `;
    },

    render() {
      const wrap = document.getElementById('vl-trade-wrap');
      if (!wrap) return;

      const invSlots = this.getPlayerSlotsArray();
      const pageStart = this.invPage * 25;
      const pageSlice = invSlots.slice(pageStart, pageStart + 25);

      const myCashText = this.myMoney > 0
        ? `${this.myMoney.toLocaleString('ru-RU')} ₽`
        : 'Вы не передаёте деньги';

      const partnerCashText = this.partnerMoney > 0
        ? `${this.partnerMoney.toLocaleString('ru-RU')} ₽`
        : 'Игрок не передаёт деньги';

      wrap.innerHTML = `
        <div class="vl-trade-left">
          <div class="vl-trade-box">
            <div class="vl-trade-box-head">
              <div class="vl-trade-box-title">Ваше предложение</div>
              <div class="vl-trade-status ${this.myReady ? 'ready' : ''}">${this.myReady ? 'ГОТОВ' : 'НЕ ГОТОВ'}</div>
            </div>
            <div class="vl-trade-offer-grid">
              ${this.myOfferSlots.map((it, idx) => `
                <div class="vl-tr-slot" data-myoffer="${idx}" title="${it ? `${it.name} (нажмите чтобы убрать)` : 'Пустой слот'}">
                  ${this.renderSlotCardHtml(it)}
                </div>
              `).join('')}
              <div class="vl-tr-money-slot editable ${this.myMoney > 0 ? 'has-cash' : ''}" id="vl-tr-my-money" title="Нажмите, чтобы указать сумму денег">
                <div class="vl-tr-ruble">₽</div>
                <div class="vl-tr-money-lbl">${myCashText}</div>
              </div>
            </div>
          </div>

          <div class="vl-trade-box">
            <div class="vl-trade-box-head">
              <div class="vl-trade-box-title">Предложение игрока</div>
              <div class="vl-trade-status ${this.partnerReady ? 'ready' : ''}">${this.partnerReady ? 'ГОТОВ' : 'НЕ ГОТОВ'}</div>
            </div>
            <div class="vl-trade-offer-grid">
              ${this.partnerOfferSlots.map((it) => `
                <div class="vl-tr-slot" title="${it ? it.name : 'Пустой слот'}">
                  ${this.renderSlotCardHtml(it)}
                </div>
              `).join('')}
              <div class="vl-tr-money-slot ${this.partnerMoney > 0 ? 'has-cash' : ''}">
                <div class="vl-tr-ruble">₽</div>
                <div class="vl-tr-money-lbl">${partnerCashText}</div>
              </div>
            </div>
          </div>

          <div class="vl-trade-actions">
            <button type="button" class="vl-trade-btn-confirm" id="vl-tr-confirm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6">
                <path d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>Подтвердить обмен</span>
            </button>
            <button type="button" class="vl-trade-btn-cancel" id="vl-tr-cancel">
              <span>✕ Отказаться</span>
            </button>
          </div>
        </div>

        <div class="vl-trade-inv-panel">
          <div class="vl-trade-box-head" style="margin-bottom:2px;">
            <div class="vl-trade-box-title">Ваш инвентарь</div>
          </div>
          <div class="vl-trade-inv-grid">
            ${pageSlice.map((it, localIdx) => {
              const realIdx = pageStart + localIdx;
              return `
                <div class="vl-tr-slot" data-trinv="${realIdx}" title="${it ? `${it.name} (нажмите чтобы предложить)` : 'Пустая ячейка'}">
                  ${this.renderSlotCardHtml(it)}
                </div>
              `;
            }).join('')}
          </div>
          <div class="vl-trade-pager">
            <button type="button" class="vl-trade-page-btn" id="vl-tr-prev-page">◀</button>
            <span style="font-size:11px; font-weight:800; color:#cbd5e1;">${this.invPage + 1}/2</span>
            <button type="button" class="vl-trade-page-btn" id="vl-tr-next-page">▶</button>
          </div>
        </div>
      `;

      wrap.querySelectorAll('[data-trinv]').forEach((el) => {
        el.onclick = () => this.moveInvToMyOffer(Number(el.dataset.trinv));
      });

      wrap.querySelectorAll('[data-myoffer]').forEach((el) => {
        el.onclick = () => this.moveMyOfferToInv(Number(el.dataset.myoffer));
      });

      document.getElementById('vl-tr-my-money').onclick = () => this.openMoneyDialog();
      document.getElementById('vl-tr-confirm').onclick = () => this.toggleConfirmTrade();
      document.getElementById('vl-tr-cancel').onclick = () => this.cancelTrade();

      document.getElementById('vl-tr-prev-page').onclick = () => {
        this.invPage = this.invPage === 0 ? 1 : 0;
        this.render();
      };
      document.getElementById('vl-tr-next-page').onclick = () => {
        this.invPage = this.invPage === 1 ? 0 : 1;
        this.render();
      };
    },

    findNearestNpcForDeal() {
      if (window.VLRadial?.selectedTarget) return VLRadial.selectedTarget;
      const npcs = window.VLCharacters?.npcs;
      if (!Array.isArray(npcs) || !npcs.length) return null;
      const p = window.VLCore?.player || { x: 0, y: 0 };
      let nearest = null;
      let minDist = 520;
      npcs.forEach((n) => {
        const d = Math.hypot((n.x || 0) - (p.x || 0), (n.y || 0) - (p.y || 0));
        if (d <= minDist) {
          minDist = d;
          nearest = n;
        }
      });
      return nearest;
    },

    handleChatNegotiation(rawPhrase) {
      const clean = String(rawPhrase || '').toLowerCase().replace(/ё/g, 'е').trim();
      if (!clean) return false;

      const now = Date.now();
      if (this.lastNegPhrase === clean && now - this.lastNegTime < 650) return false;

      const isAskItems = /\b(что у тебя есть|покажи товар|что продаешь|что есть с собой)\b/.test(clean);
      const isBuyFromNpc = /\b(продай|куплю у тебя|отдай)\b/.test(clean);
      const isSellToNpc = /\b(купи|возьми у меня|продам тебе)\b/.test(clean);
      const isBarter = /\b(давай обмен|го обмен|обменяемся|предлагаю обмен|торг)\b/.test(clean);

      if (!isAskItems && !isBuyFromNpc && !isSellToNpc && !isBarter) return false;

      const npc = this.findNearestNpcForDeal();
      if (!npc) return false;

      this.lastNegPhrase = clean;
      this.lastNegTime = now;

      const say = (msg) => {
        const speaker = npc.isMasked ? `Гражданин [${npc.id}]` : `${npc.name} [${npc.id}]`;
        if (window.VLChat) VLChat.addMessage(`${speaker} говорит: ${msg}`, '#F8FAFC');
      };

      const npcItems = Array.isArray(npc.inventory) ? npc.inventory : [];
      const itemsListStr = npcItems.length
        ? npcItems.map((it) => `${it.name}${it.count > 1 ? ` (${it.count} шт.)` : ''}`).join(', ')
        : 'ничего нет';

      if (isAskItems) {
        say(`У меня с собой: ${itemsListStr}. Наличных: ${(npc.cash || 0).toLocaleString('ru-RU')} ₽.`);
        return true;
      }

      const priceMatch = clean.match(/(\d+)/);
      const agreedPrice = priceMatch ? Math.max(50, Number(priceMatch[1])) : 500;

      // 1. Покупаем предмет у NPC ("Продай воду за 500")
      if (isBuyFromNpc) {
        if (!npcItems.length) {
          say('Извини, у меня сейчас вообще ничего нет на продажу.');
          return true;
        }

        // Ищем совпадение по корню слова (вода -> вод, смартфон -> смартфон и т.д.)
        const words = clean.split(/[^а-яa-z0-9-]+/).filter((w) => w.length >= 3);
        const matchedItem = npcItems.find((it) => {
          const itemLow = it.name.toLowerCase().replace(/ё/g, 'е');
          return words.some((w) => itemLow.includes(w.slice(0, Math.max(3, w.length - 1))));
        });

        if (!matchedItem) {
          say(`Такого у меня нет. Могу продать: ${itemsListStr}.`);
          return true;
        }

        say(`Хорошо, продам тебе «${matchedItem.name}» за ${agreedPrice.toLocaleString('ru-RU')} ₽. Открываю обмен!`);
        setTimeout(() => {
          this.openWith(npc, {
            deal: {
              type: 'buy_from_npc',
              itemName: matchedItem.name,
              price: agreedPrice,
              npcItem: { ...matchedItem, count: 1 },
            },
          });
        }, 450);
        return true;
      }

      // 2. Продаём свой предмет NPC ("Купи пян-се за 400")
      if (isSellToNpc) {
        if ((npc.cash || 0) < agreedPrice) {
          say(`У меня с собой только ${(npc.cash || 0).toLocaleString('ru-RU')} ₽, на такую сумму не хватит.`);
          return true;
        }

        const mySlots = this.getPlayerSlotsArray().filter(Boolean);
        const words = clean.split(/[^а-яa-z0-9-]+/).filter((w) => w.length >= 3);
        const myMatched = mySlots.find((it) => {
          const itemLow = it.name.toLowerCase().replace(/ё/g, 'е');
          return words.some((w) => itemLow.includes(w.slice(0, Math.max(3, w.length - 1))));
        });

        if (!myMatched) {
          say('У тебя в рюкзаке такого предмета нет. Выдай через /give или предложи то, что есть с собой.');
          return true;
        }

        say(`Договорились, куплю «${myMatched.name}» за ${agreedPrice.toLocaleString('ru-RU')} ₽. Выставляй в обмен!`);
        setTimeout(() => {
          this.openWith(npc, {
            deal: {
              type: 'sell_to_npc',
              itemName: myMatched.name,
              price: agreedPrice,
            },
          });
        }, 450);
        return true;
      }

      // 3. Произвольный бартер ("Давай обменяемся")
      say(`Давай посмотрим! У меня есть: ${itemsListStr}. Открываю меню обмена.`);
      setTimeout(() => {
        this.openWith(npc, { deal: { type: 'barter' } });
      }, 400);
      return true;
    },

    registerInspectInventoryCommand() {
      if (!window.VLCommands || typeof VLCommands.register !== 'function') {
        setTimeout(() => this.registerInspectInventoryCommand(), 100);
        return;
      }
      VLCommands.register('/invlist', '[ID]', 'Показать список предметов в инвентаре персонажа по ID', (args, chat) => {
        const targetId = Number(args[0] || 1);
        const p = window.VLCore?.player;
        if (targetId === 1) {
          const items = this.getPlayerSlotsArray().filter(Boolean);
          const str = items.length ? items.map((i) => `${i.name} (${i.count} шт.)`).join(', ') : 'пусто (вещи надеты на вас)';
          return chat.addMessage(`[Инвентарь ID 1] Наличные: ${p?.cash || 0} ₽ | Рюкзак: ${str}`, '#38BDF8');
        }
        const npc = (window.VLCharacters?.npcs || []).find((n) => Number(n.id) === targetId);
        if (!npc) return chat.addMessage(`[Система] Персонаж с ID ${targetId} не найден.`, '#EF4444');
        const str = npc.inventory?.length ? npc.inventory.map((i) => `${i.name} (${i.count} шт.)`).join(', ') : 'пусто';
        chat.addMessage(`[Инвентарь ${npc.name} ID ${npc.id}] Наличные: ${npc.cash} ₽ | Рюкзак: ${str}`, '#38BDF8');
      });
    },

    bindEvents() {
      if (window.VLBus) {
        VLBus.on('interact:give_item', (target) => {
          this.openWith(target, { openMoneyPrompt: false });
        });
        VLBus.on('interact:give_money', (target) => {
          this.openWith(target, { openMoneyPrompt: true });
        });
      }

      // Независимый наблюдатель лога чата (работает параллельно со всеми модулями)
      const attachObserver = () => {
        const chatLog = document.getElementById('vl-chat-log');
        if (!chatLog) {
          setTimeout(attachObserver, 120);
          return;
        }
        if (chatLog._tradeObs) return;
        chatLog._tradeObs = true;

        const obs = new MutationObserver((mutations) => {
          mutations.forEach((mut) => {
            mut.addedNodes.forEach((node) => {
              const txt = (node.textContent || '').trim();
              const idx = txt.indexOf('говорит:');
              if (idx === -1) return;
              const speaker = txt.slice(0, idx);
              const phrase = txt.slice(idx + 8).trim();
              if (phrase && !/\[ID\s*1\d\d+\]/i.test(speaker)) {
                setTimeout(() => this.handleChatNegotiation(phrase), 120);
              }
            });
          });
        });
        obs.observe(chatLog, { childList: true });
      };
      attachObserver();

      window.addEventListener('keydown', (e) => {
        if (e.code === 'Escape' && this.isOpen) {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.cancelTrade();
        }
      }, true);
    },
  };

  window.VLTrade = VLTrade;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLTrade.init());
  } else {
    VLTrade.init();
  }
})();
