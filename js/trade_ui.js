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
        background: radial-gradient(circle at center, rgba(10, 16, 28, 0.88) 0%, rgba(5, 9, 18, 0.96) 100%);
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
        width: min(1020px, 95vw);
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
        border: 1.5px solid rgba(74, 168, 255, 0.35);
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
        font-size: 14px;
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
        gap: 6px;
      }

      .vl-tr-slot {
        position: relative;
        aspect-ratio: 1 / 1;
        border-radius: 7px;
        background: rgba(24, 33, 50, 0.9);
        border: 1px solid rgba(148, 163, 184, 0.2);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        overflow: hidden;
      }

      .vl-tr-slot:hover {
        border-color: rgba(124, 196, 255, 0.75);
        background: rgba(32, 46, 72, 0.96);
      }

      .vl-tr-item-name {
        position: absolute;
        top: 3px;
        left: 3px;
        right: 3px;
        text-align: center;
        font-family: 'Roboto', sans-serif;
        font-size: 7.5px;
        font-weight: 700;
        color: #cbd5e1;
        line-height: 1.05;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        pointer-events: none;
      }

      .vl-tr-item-qty {
        position: absolute;
        bottom: 3px;
        right: 4px;
        background: rgba(15, 23, 42, 0.88);
        border: 1px solid rgba(74, 168, 255, 0.45);
        border-radius: 4px;
        padding: 0 4px;
        font-family: 'Montserrat', sans-serif;
        font-size: 8px;
        font-weight: 800;
        color: #7dd3fc;
        pointer-events: none;
      }

      .vl-tr-money-slot {
        position: relative;
        aspect-ratio: 1 / 1;
        border-radius: 7px;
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
        border: 1.5px solid rgba(74, 168, 255, 0.35);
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
        gap: 6px;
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

    // Возвращает актуальный массив 50 ячеек рюкзака без перезатирания
    getLiveSlots() {
      if (window.VLInventory && Array.isArray(VLInventory.slots)) {
        return VLInventory.slots;
      }
      const p = window.VLCore?.player;
      if (!p) return new Array(50).fill(null);
      if (!Array.isArray(p.inventory)) p.inventory = [];
      const arr = new Array(50).fill(null);
      p.inventory.forEach((it, i) => {
        if (i < 50) arr[i] = window.VLItemsRegistry ? VLItemsRegistry.normalize(it) : it;
      });
      return arr;
    },

    syncPlayerInventory() {
      if (window.VLInventory && typeof VLInventory.pushBackToPlayer === 'function') {
        VLInventory.pushBackToPlayer();
        if (VLInventory.isOpen) VLInventory.render();
      }
    },

    openWith(targetNpc, opts) {
      if (!targetNpc) return;
      const options = opts || {};
      if (window.VLChat && VLChat.isOpen) VLChat.close();
      if (window.VLInventory && VLInventory.isOpen) VLInventory.close();

      if (window.VLInventory && typeof VLInventory.syncFromPlayer === 'function') {
        VLInventory.syncFromPlayer();
      }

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
          const normNpcItem = window.VLItemsRegistry
            ? VLItemsRegistry.normalize(this.agreedDeal.npcItem)
            : Object.assign({}, this.agreedDeal.npcItem);
          this.partnerOfferSlots[0] = normNpcItem;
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
      const slots = this.getLiveSlots();
      for (let i = 0; i < this.myOfferSlots.length; i++) {
        const item = this.myOfferSlots[i];
        if (!item) continue;
        this.returnItemToSlots(slots, item);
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

    returnItemToSlots(slots, item) {
      if (item.stackable) {
        for (let i = 0; i < slots.length; i++) {
          const cur = slots[i];
          if (cur && cur.stackable && cur.name === item.name && cur.count < (cur.maxStack || 50)) {
            const add = Math.min((cur.maxStack || 50) - cur.count, item.count);
            cur.count += add;
            item.count -= add;
            if (item.count <= 0) return;
          }
        }
      }
      const emptyIdx = slots.findIndex((s) => s === null);
      if (emptyIdx !== -1) {
        slots[emptyIdx] = item;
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
        VLChat.addMessage(speaker + ' говорит: Отлично, вижу вашу часть сделки. Подтверждайте обмен!', '#F8FAFC');
      }
    },

    // Перенос предмета из инвентаря в "Ваше предложение" (с обновлением количества в реальном времени)
    moveInvToMyOffer(invIdx) {
      const slots = this.getLiveSlots();
      const item = slots[invIdx];
      if (!item) return;

      // Если предмет стакается и уже есть в "Ваше предложение" — добавляем в этот слот
      if (item.stackable) {
        const existingOffer = this.myOfferSlots.find((o) => o && o.name === item.name);
        if (existingOffer) {
          existingOffer.count += item.count;
          slots[invIdx] = null;
          this.myReady = false;
          this.syncPlayerInventory();
          this.evaluateNpcReadiness();
          this.render();
          return;
        }
      }

      const freeOfferIdx = this.myOfferSlots.findIndex((s) => s === null);
      if (freeOfferIdx === -1) return;

      this.myOfferSlots[freeOfferIdx] = item;
      slots[invIdx] = null;
      this.myReady = false;
      this.syncPlayerInventory();
      this.evaluateNpcReadiness();
      this.render();
    },

    // Возврат предмета из "Ваше предложение" обратно в инвентарь
    moveMyOfferToInv(offerIdx) {
      const item = this.myOfferSlots[offerIdx];
      if (!item) return;

      const slots = this.getLiveSlots();
      this.returnItemToSlots(slots, item);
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
        if (rawNum > avail && window.VLChat) {
          VLChat.addMessage('[Обмен] У вас наличными только ' + avail.toLocaleString('ru-RU') + ' ₽.', '#EF4444');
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
        if (!it) return;
        const existingNpcItem = npc.inventory.find((ni) => ni.name === it.name);
        if (existingNpcItem) {
          existingNpcItem.count = (existingNpcItem.count || 1) + (it.count || 1);
        } else {
          npc.inventory.push(Object.assign({}, it));
        }
      });

      this.partnerOfferSlots.forEach((it) => {
        if (!it) return;
        if (Array.isArray(npc.inventory)) {
          const idx = npc.inventory.findIndex((ni) => ni.name === it.name);
          if (idx !== -1) {
            npc.inventory[idx].count = (npc.inventory[idx].count || 1) - (it.count || 1);
            if (npc.inventory[idx].count <= 0) npc.inventory.splice(idx, 1);
          }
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
      const normItem = window.VLItemsRegistry ? VLItemsRegistry.normalize(item) : item;
      const iconSvg = window.VLItemsRegistry ? VLItemsRegistry.getIconSvg(normItem) : '';
      const qtyHtml = normItem.count > 1 ? '<span class="vl-tr-item-qty">×' + normItem.count + '</span>' : '';

      return (
        '<div class="vl-tr-item-name">' + normItem.name + '</div>' +
        '<div style="width:32px; height:32px; margin-top:4px; display:flex; align-items:center; justify-content:center; pointer-events:none;">' + iconSvg + '</div>' +
        qtyHtml
      );
    },

    render() {
      const wrap = document.getElementById('vl-trade-wrap');
      if (!wrap) return;

      const invSlots = this.getLiveSlots();
      const pageStart = this.invPage * 25;
      const pageSlice = invSlots.slice(pageStart, pageStart + 25);

      const myCashText = this.myMoney > 0 ? this.myMoney.toLocaleString('ru-RU') + ' ₽' : 'Вы не передаёте деньги';
      const partnerCashText = this.partnerMoney > 0 ? this.partnerMoney.toLocaleString('ru-RU') + ' ₽' : 'Игрок не передаёт деньги';
      const partnerLabel = this.partner
        ? (this.partner.isMasked ? 'Предложение: Гражданин [' + this.partner.id + ']' : 'Предложение: ' + this.partner.name)
        : 'Предложение игрока';

      const myOfferHtml = this.myOfferSlots.map((it, idx) =>
        '<div class="vl-tr-slot" data-myoffer="' + idx + '" title="' + (it ? it.name + ' (' + it.count + ' шт.)' : 'Пустой слот') + '">' +
          this.renderSlotCardHtml(it) +
        '</div>'
      ).join('');

      const partnerOfferHtml = this.partnerOfferSlots.map((it) =>
        '<div class="vl-tr-slot" title="' + (it ? it.name + ' (' + it.count + ' шт.)' : 'Пустой слот') + '">' +
          this.renderSlotCardHtml(it) +
        '</div>'
      ).join('');

      const invHtml = pageSlice.map((it, localIdx) => {
        const realIdx = pageStart + localIdx;
        return (
          '<div class="vl-tr-slot" data-trinv="' + realIdx + '" title="' + (it ? it.name + ' (' + it.count + ' шт.)' : 'Пустая ячейка') + '">' +
            this.renderSlotCardHtml(it) +
          '</div>'
        );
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
              '<div class="vl-trade-box-title">' + partnerLabel + '</div>' +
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
          '<div class="vl-trade-box-head" style="margin-bottom:2px;">' +
            '<div class="vl-trade-box-title">Ваш инвентарь</div>' +
            '<span style="font-size:11px; font-weight:800; color:#4ade80;">Наличные: ' + this.getPlayerCash().toLocaleString('ru-RU') + ' ₽</span>' +
          '</div>' +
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
