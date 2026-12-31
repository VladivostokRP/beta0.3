(function () {
  'use strict';

  function injectTradeStyles() {
    const old = document.getElementById('vl-trade-styles');
    if (old) old.remove();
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
      }

      .vl-trade-wrap {
        width: min(980px, 94vw);
        max-height: 92vh;
        display: grid;
        grid-template-columns: 1.15fr 1fr;
        gap: 22px;
        align-items: start;
      }

      .vl-trade-left {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .vl-trade-box {
        background: rgba(12, 19, 34, 0.96);
        border: 1.5px solid rgba(74, 168, 255, 0.32);
        border-radius: 13px;
        padding: 11px 14px;
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.78);
      }

      .vl-trade-box-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 8px;
      }

      .vl-trade-box-title {
        font-size: 14.5px;
        font-weight: 900;
        color: #ffffff;
      }

      .vl-trade-status {
        font-size: 10.5px;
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
        gap: 5px;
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
      }

      .vl-tr-slot:hover {
        border-color: rgba(124, 196, 255, 0.65);
        background: rgba(32, 46, 72, 0.95);
      }

      .vl-tr-qty-badge {
        position: absolute;
        top: 3px;
        right: 4px;
        background: rgba(15, 23, 42, 0.9);
        border: 1px solid rgba(74, 168, 255, 0.45);
        color: #7dd3fc;
        font-family: 'Montserrat', sans-serif;
        font-size: 8px;
        font-weight: 900;
        padding: 1px 4px;
        border-radius: 4px;
        line-height: 1.1;
        pointer-events: none;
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
        padding: 3px;
        text-align: center;
        cursor: pointer;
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
        font-size: 15px;
        font-weight: 900;
        color: #cbd5e1;
        line-height: 1;
        margin-bottom: 2px;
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
        gap: 10px;
      }

      .vl-trade-btn-confirm {
        flex: 1;
        height: 40px;
        border-radius: 8px;
        border: none;
        background: linear-gradient(180deg, #84cc16 0%, #65a30d 100%);
        color: #0f172a;
        font-family: 'Montserrat', sans-serif;
        font-size: 12px;
        font-weight: 900;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
      }

      .vl-trade-btn-cancel {
        flex: 0.85;
        height: 40px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(24, 32, 48, 0.92);
        color: #e2e8f0;
        font-family: 'Montserrat', sans-serif;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
      }

      .vl-trade-btn-cancel:hover {
        background: rgba(239, 68, 68, 0.25);
        border-color: rgba(239, 68, 68, 0.65);
      }

      .vl-trade-inv-panel {
        background: rgba(12, 19, 34, 0.96);
        border: 1.5px solid rgba(74, 168, 255, 0.32);
        border-radius: 13px;
        padding: 11px 14px;
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.78);
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .vl-trade-inv-grid {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 5px;
      }

      .vl-trade-pager {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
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
      }

      .vl-trade-cash-modal {
        position: fixed;
        inset: 0;
        background: rgba(4, 8, 16, 0.76);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 95;
        pointer-events: auto;
      }

      .vl-trade-cash-modal.open {
        display: flex;
      }

      .vl-trade-cash-card {
        width: 310px;
        background: rgba(12, 19, 34, 0.98);
        border: 1.5px solid rgba(74, 168, 255, 0.75);
        border-radius: 13px;
        padding: 16px;
        box-shadow: 0 22px 50px rgba(0, 0, 0, 0.92);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .vl-tc-input-field {
        background: rgba(8, 15, 28, 0.95);
        border: 1.5px solid rgba(74, 168, 255, 0.6);
        border-radius: 8px;
        padding: 9px 11px;
        color: #ffffff;
        font-family: 'Montserrat', sans-serif;
        font-size: 14px;
        font-weight: 800;
        outline: none;
        user-select: text !important;
        -webkit-user-select: text !important;
        pointer-events: auto !important;
      }
    `;
    document.head.appendChild(style);
  }

  const TRADE_ICONS = {
    hat: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none"><path d="M7 19C7 12.5 11 8 16 8C21 8 25 12.5 25 19H7Z" fill="#94a3b8"/><rect x="6" y="18" width="20" height="4.5" rx="2" fill="#64748b"/></svg>`,
    mask: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none"><path d="M7 12L16 10L25 12V18C25 22 21 24.5 16 25.5C11 24.5 7 22 7 18V12Z" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/></svg>`,
    top: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none"><path d="M10 6L16 8.5L22 6L27 10L24.5 15L22 13.5V26H10V13.5L7.5 15L5 10L10 6Z" fill="#dc2626"/></svg>`,
    legs: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none"><path d="M10 6H22L23.5 26H18L16 15L14 26H8.5L10 6Z" fill="#1e293b" stroke="#64748b" stroke-width="1.2"/></svg>`,
    feet: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none"><path d="M7 14H15L17 19H25C26.5 19 27 20.5 27 22V24H7V14Z" fill="#ea580c"/></svg>`,
    phone: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none"><rect x="10" y="5" width="12" height="22" rx="2.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/><rect x="12" y="8" width="8" height="14" rx="1" fill="#1e3a8a"/><circle cx="16" cy="24.5" r="1" fill="#7dd3fc"/></svg>`,
    water: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none"><rect x="11" y="9" width="10" height="18" rx="2.5" fill="#0284c7" stroke="#7dd3fc" stroke-width="1.3"/><rect x="13" y="5.5" width="6" height="3.5" rx="1" fill="#e2e8f0"/><rect x="11" y="14" width="10" height="5" fill="#38bdf8"/></svg>`,
    food: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none"><path d="M7 18C7 11.5 11 8 16 8C21 8 25 11.5 25 18H7Z" fill="#f59e0b" stroke="#fde68a" stroke-width="1.2"/><rect x="6" y="18" width="20" height="4" rx="2" fill="#ea580c"/><rect x="7" y="22" width="18" height="3.5" rx="1.5" fill="#d97706"/></svg>`,
    chocolate: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none"><rect x="9" y="5" width="14" height="22" rx="2" fill="#5c2d16" stroke="#b45309" stroke-width="1.3"/><path d="M9 13H23V27H9V13Z" fill="#7c3aed"/><path d="M13 5V13M19 5V13M9 9H23" stroke="#3e1d0d" stroke-width="1.2"/></svg>`,
    cigarettes: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none"><rect x="9" y="7" width="14" height="19" rx="2" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.3"/><rect x="9" y="15" width="14" height="11" rx="1.5" fill="#dc2626"/><rect x="12" y="4" width="2.2" height="3" fill="#f59e0b"/><rect x="16" y="4" width="2.2" height="3" fill="#f59e0b"/></svg>`,
    rod: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none"><path d="M6 25L25 6" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/><circle cx="11" cy="20" r="3" fill="#475569" stroke="#cbd5e1" stroke-width="1.2"/><path d="M25 6V19" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="2 2"/><circle cx="25" cy="20.5" r="2" fill="#ef4444"/></svg>`,
    medkit: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none"><rect x="6" y="9" width="20" height="16" rx="3" fill="#dc2626"/><path d="M16 13V21M12 17H20" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    repair: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none"><rect x="6" y="10" width="20" height="14" rx="2.5" fill="#d97706"/><path d="M12 10V8H20V10" stroke="#fde047" stroke-width="1.8"/></svg>`,
    key: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none"><circle cx="11.5" cy="14" r="4.5" stroke="#facc15" stroke-width="2.2"/><path d="M15.5 14H25V18" stroke="#facc15" stroke-width="2.2"/></svg>`,
    misc: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none"><path d="M7 11L16 6.5L25 11V21L16 25.5L7 21V11Z" fill="#2563eb" stroke="#93c5fd" stroke-width="1.3"/><path d="M7 11L16 15.5L25 11M16 15.5V25.5" stroke="#93c5fd" stroke-width="1.2"/></svg>`,
  };

  function guessIcon(name) {
    const low = String(name || '').toLowerCase();
    if (low.includes('шапк') || low.includes('фуражк')) return 'hat';
    if (low.includes('маск')) return 'mask';
    if (low.includes('толстовк') || low.includes('куртк')) return 'top';
    if (low.includes('штан') || low.includes('брюк')) return 'legs';
    if (low.includes('ботин') || low.includes('кроссов')) return 'feet';
    if (low.includes('смартфон') || low.includes('телефон')) return 'phone';
    if (low.includes('вод') || low.includes('энергетик') || low.includes('сок') || low.includes('кофе')) return 'water';
    if (low.includes('шоколад') || low.includes('конфет') || low.includes('батончик')) return 'chocolate';
    if (low.includes('сигарет') || low.includes('пачк') || low.includes('зажигалк')) return 'cigarettes';
    if (low.includes('удочк') || low.includes('спиннинг') || low.includes('рыб')) return 'rod';
    if (low.includes('пян') || low.includes('еда') || low.includes('бургер') || low.includes('пицц')) return 'food';
    if (low.includes('аптечк') || low.includes('бинт')) return 'medkit';
    if (low.includes('ремкомплект') || low.includes('инструмент')) return 'repair';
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

    init() {
      injectTradeStyles();
      this.createDOM();
      this.bindEvents();
    },

    createDOM() {
      const modalLayer = document.getElementById('modal-layer');
      if (!modalLayer) return;

      const oldOv = document.getElementById('vl-trade-overlay');
      if (oldOv) oldOv.remove();
      const oldCm = document.getElementById('vl-trade-cash-modal');
      if (oldCm) oldCm.remove();

      const overlay = document.createElement('div');
      overlay.className = 'vl-trade-overlay';
      overlay.id = 'vl-trade-overlay';
      overlay.innerHTML = '<div class="vl-trade-wrap" id="vl-trade-wrap"></div>';
      modalLayer.appendChild(overlay);

      const cashModal = document.createElement('div');
      cashModal.className = 'vl-trade-cash-modal';
      cashModal.id = 'vl-trade-cash-modal';
      cashModal.innerHTML = [
        '<div class="vl-trade-cash-card">',
        '<div style="font-size:13.5px; font-weight:900; color:#fff;">Передача наличных средств</div>',
        '<div style="font-size:11px; color:#93c5fd;" id="vl-tc-avail">Доступно: 0 ₽</div>',
        '<input type="number" id="vl-tc-input" class="vl-tc-input-field" min="0" placeholder="Введите сумму ₽" />',
        '<div style="display:flex; gap:8px; margin-top:2px;">',
        '<button type="button" id="vl-tc-ok" style="flex:1; padding:8px; border-radius:8px; border:none; background:#2563eb; color:#fff; font-family:Montserrat,sans-serif; font-size:11px; font-weight:800; cursor:pointer;">Установить</button>',
        '<button type="button" id="vl-tc-cancel" style="flex:1; padding:8px; border-radius:8px; border:1px solid rgba(255,255,255,0.2); background:rgba(30,41,59,0.85); color:#cbd5e1; font-family:Montserrat,sans-serif; font-size:11px; font-weight:800; cursor:pointer;">Отмена</button>',
        '</div>',
        '</div>',
      ].join('');
      document.body.appendChild(cashModal);

      document.getElementById('vl-tc-cancel').onclick = () => {
        cashModal.classList.remove('open');
      };
    },

    getPlayerCash() {
      const p = window.VLCore?.player;
      if (!p) return 0;
      if (typeof p.cash === 'number' && !isNaN(p.cash)) return Math.max(0, Math.floor(p.cash));
      if (typeof p.money === 'number' && !isNaN(p.money)) return Math.max(0, Math.floor(p.money));
      return 0;
    },

    setPlayerCash(newVal) {
      const p = window.VLCore?.player;
      if (!p) return;
      const cleanVal = Math.max(0, Math.floor(Number(newVal) || 0));
      p.cash = cleanVal;
      if (typeof p.money === 'number') p.money = cleanVal;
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
      p.inventory.forEach((it, i) => {
        if (i < 50) arr[i] = it;
      });
      return arr;
    },

    syncPlayerInventory() {
      if (window.VLInventory) {
        VLInventory.pushBackToPlayer();
        if (VLInventory.isOpen) VLInventory.render();
      }
    },

    openWith(targetNpc, opts) {
      if (!targetNpc) return;
      const options = opts || {};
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
      this.agreedDeal = options.deal || null;

      if (this.agreedDeal) {
        if (this.agreedDeal.type === 'buy_from_npc' && this.agreedDeal.npcItem) {
          this.partnerOfferSlots[0] = Object.assign({}, this.agreedDeal.npcItem);
        } else if (this.agreedDeal.type === 'sell_to_npc' && this.agreedDeal.price > 0) {
          this.partnerMoney = this.agreedDeal.price;
        }
      }

      this.isOpen = true;
      const ov = document.getElementById('vl-trade-overlay');
      if (ov) ov.classList.add('open');
      this.evaluateNpcReadiness();
      this.render();

      if (options.openMoneyPrompt) {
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
        if (emptyIdx !== -1) slots[emptyIdx] = item;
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
      const prevReady = this.partnerReady;
      const pHasItems = this.myOfferSlots.some(Boolean);
      const pHasMoney = this.myMoney > 0;
      const npcHasItems = this.partnerOfferSlots.some(Boolean);
      const npcHasMoney = this.partnerMoney > 0;

      if (!npcHasItems && !npcHasMoney) {
        this.partnerReady = pHasItems || pHasMoney;
      } else if (this.agreedDeal && this.agreedDeal.type === 'buy_from_npc') {
        this.partnerReady = this.myMoney >= Number(this.agreedDeal.price || 0);
      } else if (this.agreedDeal && this.agreedDeal.type === 'sell_to_npc') {
        const targetLow = String(this.agreedDeal.itemName || '').toLowerCase().replace(/-/g, '');
        this.partnerReady = this.myOfferSlots.some(
          (it) => it && (!targetLow || it.name.toLowerCase().replace(/-/g, '').includes(targetLow))
        );
      } else {
        const npcValue = this.partnerMoney + this.partnerOfferSlots.filter(Boolean).length * 350;
        const playerValue = this.myMoney + this.myOfferSlots.filter(Boolean).length * 350;
        this.partnerReady = playerValue >= npcValue && (pHasItems || pHasMoney);
      }

      if (!prevReady && this.partnerReady && this.isOpen && this.partner && window.VLChat) {
        const speaker = this.partner.isMasked ? 'Гражданин [' + this.partner.id + ']' : this.partner.name + ' [' + this.partner.id + ']';
        VLChat.addMessage(speaker + ' говорит: Отлично, я готов к обмену!', '#F8FAFC');
      }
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
      const avail = this.getPlayerCash();
      const modal = document.getElementById('vl-trade-cash-modal');
      const inp = document.getElementById('vl-tc-input');
      const okBtn = document.getElementById('vl-tc-ok');
      if (!modal || !inp || !okBtn) return;

      document.getElementById('vl-tc-avail').textContent = 'Доступно наличных: ' + avail.toLocaleString('ru-RU') + ' ₽';
      inp.value = this.myMoney > 0 ? String(this.myMoney) : '';

      const applyAmount = () => {
        const rawNum = Math.floor(Number(String(inp.value).replace(/\s+/g, '')) || 0);
        if (rawNum > avail) {
          if (window.VLChat) VLChat.addMessage('[Обмен] У вас недостаточно наличных средств (' + avail.toLocaleString('ru-RU') + ' ₽).', '#EF4444');
        }
        const val = Math.max(0, Math.min(avail, rawNum));
        this.myMoney = val;
        this.myReady = false;
        modal.classList.remove('open');
        this.evaluateNpcReadiness();
        this.render();
      };

      okBtn.onclick = applyAmount;
      inp.onkeydown = (e) => {
        if (e.key === 'Enter' || e.code === 'Enter') {
          e.preventDefault();
          e.stopPropagation();
          applyAmount();
        }
      };

      modal.classList.add('open');
      setTimeout(() => {
        inp.focus();
        inp.select();
      }, 30);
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
          const speaker = this.partner.isMasked ? 'Гражданин [' + this.partner.id + ']' : this.partner.name + ' [' + this.partner.id + ']';
          VLChat.addMessage(speaker + ' говорит: Положите то, о чём мы договорились, и я подтвержу обмен.', '#F8FAFC');
        }
        return;
      }

      this.executeCompletedTrade();
    },

    executeCompletedTrade() {
      const p = window.VLCore?.player;
      const npc = this.partner;
      if (!p || !npc) return;

      const curCash = this.getPlayerCash();
      this.setPlayerCash(curCash - this.myMoney + this.partnerMoney);
      npc.cash = Math.max(0, (npc.cash || 0) - this.partnerMoney + this.myMoney);

      if (!Array.isArray(npc.inventory)) npc.inventory = [];
      this.myOfferSlots.forEach((it) => {
        if (it) npc.inventory.push(Object.assign({}, it));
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
          p.inventory.push(Object.assign({}, it));
        }
      });

      this.syncPlayerInventory();

      const partnerName = npc.isMasked ? 'Гражданин [' + npc.id + ']' : npc.name + ' [' + npc.id + ']';
      if (window.VLChat) {
        VLChat.addMessage('[Обмен] Обмен с ' + partnerName + ' успешно завершён!', '#4ADE80');
      }

      this.isOpen = false;
      document.getElementById('vl-trade-cash-modal')?.classList.remove('open');
      document.getElementById('vl-trade-overlay')?.classList.remove('open');
    },

    renderSlotCardHtml(item) {
      if (!item) return '';
      const iconKey = guessIcon(item.name);
      const iconSvg = TRADE_ICONS[iconKey] || TRADE_ICONS[item.icon] || TRADE_ICONS.misc;
      const qtyHtml = item.count > 1 ? '<span class="vl-tr-qty-badge">×' + item.count + '</span>' : '';
      return (
        qtyHtml +
        '<div style="width:28px; height:28px; display:flex; align-items:center; justify-content:center; pointer-events:none; margin-bottom:6px;">' + iconSvg + '</div>' +
        '<div style="position:absolute; bottom:3px; left:3px; right:3px; text-align:center; font-family:Roboto,sans-serif; font-size:7.5px; font-weight:700; color:#f1f5f9; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; pointer-events:none;">' + item.name + '</div>'
      );
    },

    render() {
      const wrap = document.getElementById('vl-trade-wrap');
      if (!wrap) return;

      const invSlots = this.getPlayerSlotsArray();
      const pageStart = this.invPage * 25;
      const pageSlice = invSlots.slice(pageStart, pageStart + 25);

      const myCashText = this.myMoney > 0 ? this.myMoney.toLocaleString('ru-RU') + ' ₽' : 'Вы не передаёте деньги';
      const partnerCashText = this.partnerMoney > 0 ? this.partnerMoney.toLocaleString('ru-RU') + ' ₽' : 'Игрок не передаёт деньги';

      const myOfferHtml = this.myOfferSlots.map((it, idx) =>
        '<div class="vl-tr-slot" data-myoffer="' + idx + '" title="' + (it ? it.name : 'Пустой слот') + '">' + this.renderSlotCardHtml(it) + '</div>'
      ).join('');

      const partnerOfferHtml = this.partnerOfferSlots.map((it) =>
        '<div class="vl-tr-slot" title="' + (it ? it.name : 'Пустой слот') + '">' + this.renderSlotCardHtml(it) + '</div>'
      ).join('');

      const invHtml = pageSlice.map((it, localIdx) => {
        const realIdx = pageStart + localIdx;
        return '<div class="vl-tr-slot" data-trinv="' + realIdx + '" title="' + (it ? it.name : 'Пустая ячейка') + '">' + this.renderSlotCardHtml(it) + '</div>';
      }).join('');

      wrap.innerHTML =
        '<div class="vl-trade-left">' +
          '<div class="vl-trade-box">' +
            '<div class="vl-trade-box-head">' +
              '<div class="vl-trade-box-title">Ваше предложение</div>' +
              '<div class="vl-trade-status ' + (this.myReady ? 'ready' : '') + '">' + (this.myReady ? 'ГОТОВ' : 'НЕ ГОТОВ') + '</div>' +
            '</div>' +
            '<div class="vl-trade-offer-grid">' +
              myOfferHtml +
              '<div class="vl-tr-money-slot editable ' + (this.myMoney > 0 ? 'has-cash' : '') + '" id="vl-tr-my-money">' +
                '<div class="vl-tr-ruble">₽</div>' +
                '<div class="vl-tr-money-lbl">' + myCashText + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="vl-trade-box">' +
            '<div class="vl-trade-box-head">' +
              '<div class="vl-trade-box-title">Предложение игрока</div>' +
              '<div class="vl-trade-status ' + (this.partnerReady ? 'ready' : '') + '">' + (this.partnerReady ? 'ГОТОВ' : 'НЕ ГОТОВ') + '</div>' +
            '</div>' +
            '<div class="vl-trade-offer-grid">' +
              partnerOfferHtml +
              '<div class="vl-tr-money-slot ' + (this.partnerMoney > 0 ? 'has-cash' : '') + '">' +
                '<div class="vl-tr-ruble">₽</div>' +
                '<div class="vl-tr-money-lbl">' + partnerCashText + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="vl-trade-actions">' +
            '<button type="button" class="vl-trade-btn-confirm" id="vl-tr-confirm"><span>Подтвердить обмен</span></button>' +
            '<button type="button" class="vl-trade-btn-cancel" id="vl-tr-cancel"><span>✕ Отказаться</span></button>' +
          '</div>' +
        '</div>' +
        '<div class="vl-trade-inv-panel">' +
          '<div class="vl-trade-box-head" style="margin-bottom:2px;"><div class="vl-trade-box-title">Ваш инвентарь</div></div>' +
          '<div class="vl-trade-inv-grid">' + invHtml + '</div>' +
          '<div class="vl-trade-pager">' +
            '<button type="button" class="vl-trade-page-btn" id="vl-tr-prev-page">◀</button>' +
            '<span style="font-size:11px; font-weight:800; color:#cbd5e1;">' + (this.invPage + 1) + '/2</span>' +
            '<button type="button" class="vl-trade-page-btn" id="vl-tr-next-page">▶</button>' +
          '</div>' +
        '</div>';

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

    bindEvents() {
      if (window.VLBus) {
        VLBus.on('interact:give_item', (target) => {
          this.openWith(target, { openMoneyPrompt: false });
        });
        VLBus.on('interact:give_money', (target) => {
          this.openWith(target, { openMoneyPrompt: true });
        });
      }

      window.addEventListener('keydown', (e) => {
        if (e.code === 'Escape' && this.isOpen) {
          const cashModal = document.getElementById('vl-trade-cash-modal');
          if (cashModal && cashModal.classList.contains('open')) {
            e.preventDefault();
            e.stopImmediatePropagation();
            cashModal.classList.remove('open');
            return;
          }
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
