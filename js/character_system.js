(function () {
  'use strict';

  // Единый реестр комплектов одежды и фракционной формы (будущие магазины и фракции добавляют сюда свои пресеты)
  const VLOutfits = {
    presets: {
      start: {
        id: 'start',
        name: 'Стартовый комплект',
        badgeText: 'Гражданин',
        badgeColor: '#64748b',
        head: { type: 'beanie', color: '#8c949e', trimColor: '#6b737d' },
        top: { type: 'hoodie', color: '#8a929c', accentColor: '#6c747e', sleeveColor: '#828a94' },
        legs: { type: 'adidas_pants', color: '#181c22', stripeColor: '#f4f7fb' },
        feet: { type: 'winter_boots', color: '#e87625', soleColor: '#1e2229' },
      },
      mvd: {
        id: 'mvd',
        name: 'Форма МВД России',
        badgeText: 'Полиция',
        badgeColor: '#2563eb',
        head: { type: 'police_cap', color: '#1a2639', trimColor: '#e63946', visorColor: '#0b1017' },
        top: { type: 'police_tunic', color: '#1a2639', accentColor: '#e63946', sleeveColor: '#1a2639', goldEpaulettes: true },
        legs: { type: 'uniform_pants', color: '#182233', stripeColor: '#e63946' },
        feet: { type: 'dress_boots', color: '#14171c', soleColor: '#090b0d' },
      },
      dps: {
        id: 'dps',
        name: 'Форма ДПС ГИБДД',
        badgeText: 'ДПС',
        badgeColor: '#0284c7',
        head: { type: 'police_cap', color: '#1a2639', trimColor: '#e63946', visorColor: '#0b1017' },
        top: { type: 'dps_vest', color: '#1a2639', accentColor: '#c8f526', sleeveColor: '#1a2639', goldEpaulettes: true },
        legs: { type: 'uniform_pants', color: '#182233', stripeColor: '#e63946' },
        feet: { type: 'dress_boots', color: '#14171c', soleColor: '#090b0d' },
      },
      medic: {
        id: 'medic',
        name: 'Форма СМП',
        badgeText: 'Медик',
        badgeColor: '#dc2626',
        head: { type: 'none' },
        top: { type: 'medic_coat', color: '#f1f5f9', accentColor: '#ef4444', sleeveColor: '#e2e8f0' },
        legs: { type: 'medic_pants', color: '#e2e8f0', stripeColor: null },
        feet: { type: 'sneakers', color: '#f8fafc', soleColor: '#94a3b8' },
      },
      suit: {
        id: 'suit',
        name: 'Деловой костюм',
        badgeText: 'Гражданин',
        badgeColor: '#64748b',
        head: { type: 'none' },
        top: { type: 'suit_jacket', color: '#1e242b', accentColor: '#f8fafc', sleeveColor: '#1e242b', tieColor: '#2563eb' },
        legs: { type: 'suit_pants', color: '#1b2026', stripeColor: null },
        feet: { type: 'dress_boots', color: '#111317', soleColor: '#090a0c' },
      },
    },

    registerPreset(key, data) {
      if (!key || !data) return;
      this.presets[key] = data;
    },

    applyPresetToPlayer(key) {
      const preset = this.presets[key];
      if (!preset || !window.VLCore || !VLCore.player) return false;
      const p = VLCore.player;
      p.outfitId = key;
      p.visualAppearance = JSON.parse(JSON.stringify(preset));
      if (!p.factionName) {
        p.statusBadge = preset.badgeText;
        p.statusBadgeColor = preset.badgeColor;
      }
      return true;
    },

    resolvePlayerAppearance(p) {
      if (!p.visualAppearance) {
        this.applyPresetToPlayer(p.outfitId || 'start');
      }
      const base = p.visualAppearance || this.presets.start;
      const eq = p.equipped || {};

      // Если игрок снял предмет в инвентаре — отражаем это визуально
      const headWear = eq.head ? (eq.head.wear || 0) : 0;
      const topWear = eq.top ? (eq.top.wear || 0) : 0;
      const legsWear = eq.legs ? (eq.legs.wear || 0) : 0;
      const feetWear = eq.feet ? (eq.feet.wear || 0) : 0;

      return {
        head: eq.head === null && p.outfitId === 'start' ? { type: 'none' } : base.head,
        top: eq.top === null && p.outfitId === 'start' ? { type: 'tshirt', color: '#cbd5e1', accentColor: '#94a3b8', sleeveColor: '#cbd5e1' } : base.top,
        legs: eq.legs === null && p.outfitId === 'start' ? { type: 'shorts', color: '#334155', stripeColor: null } : base.legs,
        feet: eq.feet === null && p.outfitId === 'start' ? { type: 'barefoot', color: '#e8be9e', soleColor: '#d4a381' } : base.feet,
        wear: { head: headWear, top: topWear, legs: legsWear, feet: feetWear },
      };
    },
  };
  const VLCharacterRenderer = {
    drawEntity(ctx, entity, screenX, screenY) {
      const dir = entity.dir || 'down';
      const z = Number.isFinite(entity.z) ? entity.z : 0;
      const crouch = Number.isFinite(entity.crouchAmount) ? entity.crouchAmount : 0;
      const walkPhase = Number.isFinite(entity.walkPhase) ? entity.walkPhase : 0;
      const isMoving = Boolean(entity.isMoving);
      const isSprint = Boolean(entity.isSprint);
      const app = entity.appearance || VLOutfits.presets.start;

      // 1. Объёмная тень на земле (остаётся на асфальте при прыжке и сжимается от высоты z)
      const shadowScale = Math.max(0.45, 1 - z / 160);
      ctx.save();
      ctx.fillStyle = `rgba(4, 9, 16, ${(0.44 * shadowScale).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(screenX, screenY + 2, 16 * shadowScale, 6.2 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Смещение персонажа вверх при прыжке и вниз при приседе на корточки
      const crouchOffset = crouch * 11;
      const baseY = screenY - z;

      ctx.save();
      ctx.translate(screenX, baseY);

      // Углы шага ног и взмаха рук
      const amp = isMoving ? (isSprint ? 1.15 : 0.78) : 0;
      const swing = Math.sin(walkPhase) * amp;
      const bob = isMoving ? Math.abs(Math.cos(walkPhase)) * (isSprint ? 2.4 : 1.3) : 0;

      if (dir === 'left' || dir === 'right') {
        this.drawSideProfile(ctx, dir, app, swing, bob, crouchOffset, z > 2);
      } else {
        this.drawFrontOrBack(ctx, dir, app, swing, bob, crouchOffset, z > 2);
      }

      ctx.restore();

      // 2. Никнейм, ID, статус/фракция и шкала здоровья над головой
      this.drawNameplate(ctx, entity, screenX, baseY - 66 + crouchOffset - bob);
    },

    drawFrontOrBack(ctx, dir, app, swing, bob, crouchOffset, inAir) {
      const isFront = dir === 'down';
      const bodyY = -36 + crouchOffset - bob;
      const hipY = -17 + crouchOffset * 0.65 - bob * 0.5;

      // НОГИ И ОБУВЬ
      const leftLegOffset = inAir ? -3 : swing * 5.5;
      const rightLegOffset = inAir ? 3 : -swing * 5.5;

      [-4.8, 4.8].forEach((lx, idx) => {
        const legShiftY = idx === 0 ? leftLegOffset : rightLegOffset;
        const footY = legShiftY * 0.55;

        // Штанина
        ctx.fillStyle = app.legs.color || '#181c22';
        ctx.beginPath();
        ctx.roundRect(lx - 3.8, hipY, 7.6, 15 - crouchOffset * 0.55 + footY * 0.3, 2.5);
        ctx.fill();

        // Три белые полоски Adidas по внешним бокам штанин
        if (app.legs.stripeColor) {
          ctx.fillStyle = app.legs.stripeColor;
          const stripeX = idx === 0 ? lx - 3.4 : lx + 1.2;
          ctx.fillRect(stripeX, hipY + 1, 0.7, 13 - crouchOffset * 0.5);
          ctx.fillRect(stripeX + 1.1, hipY + 1, 0.7, 13 - crouchOffset * 0.5);
        }

        // Ботинок / кроссовок
        const shoeTopY = -3 + footY;
        ctx.fillStyle = app.feet.color || '#e87625';
        ctx.beginPath();
        ctx.roundRect(lx - 4.1, shoeTopY - 2, 8.2, 5.2, 2);
        ctx.fill();

        // Подошва
        ctx.fillStyle = app.feet.soleColor || '#1e2229';
        ctx.fillRect(lx - 4.2, shoeTopY + 2.2, 8.4, 2);
      });

      // ТОРС (ТОЛСТОВКА / КУРТКА / ФОРМА)
      ctx.fillStyle = app.top.color || '#8a929c';
      ctx.beginPath();
      ctx.roundRect(-10.5, bodyY, 21, 21, 5);
      ctx.fill();

      // Лёгкая объёмная тень по краям торса
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Детали одежды на торсе
      if (isFront) {
        if (app.top.type === 'hoodie') {
          // Шнурки капюшона и карман-кенгуру
          ctx.strokeStyle = app.top.accentColor || '#6c747e';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(-2.5, bodyY + 2);
          ctx.lineTo(-2.5, bodyY + 8);
          ctx.moveTo(2.5, bodyY + 2);
          ctx.lineTo(2.5, bodyY + 8);
          ctx.stroke();

          ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
          ctx.beginPath();
          ctx.roundRect(-6.5, bodyY + 12, 13, 6.5, 2);
          ctx.fill();
        } else if (app.top.type === 'police_tunic' || app.top.type === 'dps_vest') {
          // Галстук, пуговицы, нагрудные карманы и светоотражающий жилет ДПС
          if (app.top.type === 'dps_vest') {
            ctx.fillStyle = app.top.accentColor || '#c8f526';
            ctx.fillRect(-9.5, bodyY + 3, 19, 15);
            ctx.fillStyle = '#e2e8f0';
            ctx.fillRect(-9.5, bodyY + 8, 19, 2);
            ctx.fillRect(-9.5, bodyY + 13, 19, 2);
          } else {
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(-1.4, bodyY + 2, 2.8, 12);
            ctx.fillStyle = '#facc15';
            ctx.fillRect(-7, bodyY + 6, 4, 2);
            ctx.fillRect(3, bodyY + 6, 4, 2);
          }
        } else if (app.top.type === 'medic_coat') {
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, bodyY + 2);
          ctx.lineTo(0, bodyY + 20);
          ctx.stroke();
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(4, bodyY + 6, 4, 1.5);
          ctx.fillRect(5.2, bodyY + 4.8, 1.5, 4);
        } else if (app.top.type === 'suit_jacket') {
          ctx.fillStyle = '#f8fafc';
          ctx.beginPath();
          ctx.moveTo(-3.5, bodyY + 1);
          ctx.lineTo(3.5, bodyY + 1);
          ctx.lineTo(0, bodyY + 11);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = app.top.tieColor || '#2563eb';
          ctx.fillRect(-1.1, bodyY + 2, 2.2, 9);
        }
      } else if (app.top.type === 'hoodie') {
        // Сложенный капюшон со спины
        ctx.fillStyle = app.top.accentColor || '#6c747e';
        ctx.beginPath();
        ctx.roundRect(-7, bodyY + 1, 14, 7, 3.5);
        ctx.fill();
      }

      // Золотые погоны для формы МВД/ДПС
      if (app.top.goldEpaulettes) {
        ctx.fillStyle = '#eab308';
        ctx.fillRect(-10.5, bodyY + 0.5, 4.5, 2.2);
        ctx.fillRect(6, bodyY + 0.5, 4.5, 2.2);
      }

      // Потертости при сильном износе одежды (>= 85%)
      if (app.wear && app.wear.top >= 85) {
        ctx.fillStyle = 'rgba(40, 32, 24, 0.45)';
        ctx.fillRect(-6, bodyY + 9, 4, 3);
        ctx.fillRect(3, bodyY + 14, 3.5, 3);
      }

      // РУКИ
      [-12.8, 8.8].forEach((ax, idx) => {
        const armSwingY = (idx === 0 ? -swing : swing) * 3.5;
        const armY = bodyY + 2 + armSwingY;

        ctx.fillStyle = app.top.sleeveColor || app.top.color || '#828a94';
        ctx.beginPath();
        ctx.roundRect(ax, armY, 4.2, 14, 2.1);
        ctx.fill();

        // Кисть руки
        ctx.fillStyle = '#ecc2a1';
        ctx.beginPath();
        ctx.arc(ax + 2.1, armY + 14.5, 2.1, 0, Math.PI * 2);
        ctx.fill();
      });

      // ШЕЯ И ГОЛОВА
      const headY = bodyY - 9.5;
      ctx.fillStyle = '#dfb08c';
      ctx.fillRect(-2.6, bodyY - 2.5, 5.2, 3.5);

      ctx.fillStyle = '#f0c8a8';
      ctx.beginPath();
      ctx.arc(0, headY, 8.2, 0, Math.PI * 2);
      ctx.fill();

      // Волосы (если без шапки)
      if (!app.head || app.head.type === 'none') {
        ctx.fillStyle = '#2b211a';
        ctx.beginPath();
        if (isFront) {
          ctx.arc(0, headY - 1.5, 8.3, Math.PI, 0);
        } else {
          ctx.arc(0, headY, 8.4, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      // Черты лица при взгляде вперёд
      if (isFront) {
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.arc(-2.8, headY - 0.5, 1.05, 0, Math.PI * 2);
        ctx.arc(2.8, headY - 0.5, 1.05, 0, Math.PI * 2);
        ctx.fill();

        // Брови и лёгкая тень носа
        ctx.strokeStyle = '#3b2f26';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-4.2, headY - 2.3);
        ctx.lineTo(-1.6, headY - 2.3);
        ctx.moveTo(1.6, headY - 2.3);
        ctx.lineTo(4.2, headY - 2.3);
        ctx.stroke();
      }

      // ГОЛОВНОЙ УБОР (ШАПКА / ФУРАЖКА)
      this.drawHeadgearFrontBack(ctx, app.head, headY, isFront);
    },

    drawHeadgearFrontBack(ctx, head, headY, isFront) {
      if (!head || head.type === 'none') return;

      if (head.type === 'beanie') {
        // Серая классическая шапка с вязаным отворотом
        ctx.fillStyle = head.color || '#8c949e';
        ctx.beginPath();
        ctx.arc(0, headY - 1.5, 8.6, Math.PI, 0);
        ctx.fill();

        ctx.fillStyle = head.trimColor || '#6b737d';
        ctx.beginPath();
        ctx.roundRect(-8.8, headY - 4.8, 17.6, 3.8, 1.8);
        ctx.fill();

        // Тонкие вертикальные вязаные рубчики на отвороте
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.lineWidth = 0.8;
        for (let rx = -6; rx <= 6; rx += 3) {
          ctx.beginPath();
          ctx.moveTo(rx, headY - 4.5);
          ctx.lineTo(rx, headY - 1.3);
          ctx.stroke();
        }
      } else if (head.type === 'police_cap') {
        // Форменная фуражка МВД / ДПС
        ctx.fillStyle = head.color || '#1a2639';
        ctx.beginPath();
        ctx.ellipse(0, headY - 6.8, 10.2, 4.2, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = head.trimColor || '#e63946';
        ctx.fillRect(-8.6, headY - 5.2, 17.2, 1.6);

        if (isFront) {
          // Золотая кокарда и лакированный козырёк
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.arc(0, headY - 6.4, 1.8, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = head.visorColor || '#0b1017';
          ctx.beginPath();
          ctx.ellipse(0, headY - 3.3, 8.2, 2.1, 0, 0, Math.PI);
          ctx.fill();
        }
      }
    },
    drawSideProfile(ctx, dir, app, swing, bob, crouchOffset, inAir) {
      const flip = dir === 'left' ? -1 : 1;
      ctx.save();
      ctx.scale(flip, 1);

      const bodyY = -36 + crouchOffset - bob;
      const hipY = -17 + crouchOffset * 0.65 - bob * 0.5;

      // Две ноги в шаге (дальняя чуть темнее для 2.5D-объёма)
      const stride = inAir ? 0.55 : swing;
      [-1, 1].forEach((side, idx) => {
        const angle = stride * 0.42 * side;
        ctx.save();
        ctx.translate(0, hipY);
        ctx.rotate(angle);

        const legLen = 14.5 - crouchOffset * 0.55;
        ctx.fillStyle = idx === 0 ? '#101318' : (app.legs.color || '#181c22');
        ctx.beginPath();
        ctx.roundRect(-3.6, 0, 7.2, legLen, 2.5);
        ctx.fill();

        // Три белые полоски Adidas сбоку штанины
        if (idx === 1 && app.legs.stripeColor) {
          ctx.fillStyle = app.legs.stripeColor;
          ctx.fillRect(-1.4, 1, 0.7, legLen - 1.5);
          ctx.fillRect(-0.2, 1, 0.7, legLen - 1.5);
          ctx.fillRect(1.0, 1, 0.7, legLen - 1.5);
        }

        // Ботинок в профиль
        ctx.fillStyle = app.feet.color || '#e87625';
        ctx.beginPath();
        ctx.roundRect(-3.6, legLen - 2, 10.5, 5, 2.2);
        ctx.fill();

        ctx.fillStyle = app.feet.soleColor || '#1e2229';
        ctx.fillRect(-3.8, legLen + 2.2, 10.9, 2);

        ctx.restore();
      });

      // ТОРС В ПРОФИЛЬ
      ctx.fillStyle = app.top.color || '#8a929c';
      ctx.beginPath();
      ctx.roundRect(-7.5, bodyY, 15, 21, 4.5);
      ctx.fill();

      // Сложенный капюшон сзади (если толстовка)
      if (app.top.type === 'hoodie') {
        ctx.fillStyle = app.top.accentColor || '#6c747e';
        ctx.beginPath();
        ctx.roundRect(-9.2, bodyY + 1, 4.5, 8, 2.2);
        ctx.fill();
      } else if (app.top.type === 'dps_vest') {
        ctx.fillStyle = app.top.accentColor || '#c8f526';
        ctx.fillRect(-6.5, bodyY + 3, 13, 15);
      }

      // ГОЛОВА В ПРОФИЛЬ
      const headY = bodyY - 9.5;
      ctx.fillStyle = '#dfb08c';
      ctx.fillRect(-2.2, bodyY - 2.5, 4.4, 3.5);

      ctx.fillStyle = '#f0c8a8';
      ctx.beginPath();
      ctx.arc(0.5, headY, 8.0, 0, Math.PI * 2);
      ctx.fill();

      // Нос и глаз в профиль
      ctx.fillStyle = '#e5b693';
      ctx.beginPath();
      ctx.moveTo(8.0, headY - 1.2);
      ctx.lineTo(10.1, headY + 0.8);
      ctx.lineTo(8.0, headY + 1.8);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(4.6, headY - 0.8, 1.0, 0, Math.PI * 2);
      ctx.fill();

      if (!app.head || app.head.type === 'none') {
        ctx.fillStyle = '#2b211a';
        ctx.beginPath();
        ctx.arc(-0.5, headY - 0.8, 8.1, Math.PI * 0.75, Math.PI * 2.05);
        ctx.fill();
      } else if (app.head.type === 'beanie') {
        ctx.fillStyle = app.head.color || '#8c949e';
        ctx.beginPath();
        ctx.arc(0.2, headY - 1.5, 8.4, Math.PI, 0);
        ctx.fill();

        ctx.fillStyle = app.head.trimColor || '#6b737d';
        ctx.beginPath();
        ctx.roundRect(-8.4, headY - 4.8, 17.2, 3.8, 1.8);
        ctx.fill();
      } else if (app.head.type === 'police_cap') {
        ctx.fillStyle = app.head.color || '#1a2639';
        ctx.beginPath();
        ctx.ellipse(0.5, headY - 6.8, 9.8, 4.0, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = app.head.trimColor || '#e63946';
        ctx.fillRect(-8.0, headY - 5.2, 16.5, 1.6);

        ctx.fillStyle = app.head.visorColor || '#0b1017';
        ctx.beginPath();
        ctx.moveTo(6.5, headY - 3.8);
        ctx.lineTo(13.5, headY - 2.2);
        ctx.lineTo(6.5, headY - 2.0);
        ctx.closePath();
        ctx.fill();
      }

      // БЛИЖНЯЯ РУКА В ШАГЕ
      ctx.save();
      ctx.translate(0, bodyY + 3.5);
      ctx.rotate(-stride * 0.45);
      ctx.fillStyle = app.top.sleeveColor || app.top.color || '#828a94';
      ctx.beginPath();
      ctx.roundRect(-2.3, 0, 4.6, 13.5, 2.2);
      ctx.fill();

      ctx.fillStyle = '#ecc2a1';
      ctx.beginPath();
      ctx.arc(0, 14.2, 2.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.restore();
    },

    drawNameplate(ctx, entity, x, topY) {
      const name = entity.name || 'Денис Вишневский';
      const id = Number.isFinite(entity.id) ? entity.id : 1;
      const badge = entity.badge || 'Гражданин';
      const badgeColor = entity.badgeColor || '#475569';
      const hp = Math.max(0, Math.min(100, Math.round(Number.isFinite(entity.health) ? entity.health : 100)));

      ctx.save();
      ctx.textAlign = 'center';

      // Имя и фамилия над головой
      ctx.font = '700 12.5px Montserrat, sans-serif';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
      ctx.fillText(name, x + 1, topY - 13);
      ctx.fillStyle = '#f1f6ff';
      ctx.fillText(name, x, topY - 14);

      // Строка бейджей: [ID 1] [Гражданин] [100 HP]
      const rowY = topY - 2;
      const idText = `ID ${id}`;

      ctx.font = '700 9.5px Montserrat, sans-serif';
      const idW = ctx.measureText(idText).width + 10;
      const badgeW = ctx.measureText(badge).width + 12;
      const hpW = 36;
      const gap = 4;
      const totalW = idW + badgeW + hpW + gap * 2;
      let curX = x - totalW / 2;

      // Бейдж ID
      ctx.fillStyle = 'rgba(12, 22, 38, 0.85)';
      ctx.beginPath();
      ctx.roundRect(curX, rowY - 8, idW, 13, 6.5);
      ctx.fill();
      ctx.fillStyle = '#93c5fd';
      ctx.fillText(idText, curX + idW / 2, rowY + 1.5);
      curX += idW + gap;

      // Бейдж статуса / фракции
      ctx.fillStyle = badgeColor;
      ctx.beginPath();
      ctx.roundRect(curX, rowY - 8, badgeW, 13, 6.5);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillText(badge, curX + badgeW / 2, rowY + 1.5);
      curX += badgeW + gap;

      // Полоска здоровья
      ctx.fillStyle = 'rgba(12, 22, 38, 0.85)';
      ctx.beginPath();
      ctx.roundRect(curX, rowY - 8, hpW, 13, 6.5);
      ctx.fill();

      const fillW = Math.max(4, (hpW - 4) * (hp / 100));
      ctx.fillStyle = hp > 35 ? '#22c55e' : '#ef4444';
      ctx.beginPath();
      ctx.roundRect(curX + 2, rowY - 6, fillW, 9, 4.5);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 8.5px Montserrat, sans-serif';
      ctx.fillText(String(hp), curX + hpW / 2, rowY + 1.2);

      ctx.restore();
    },
  };
  const VLCharacters = {
    walkPhase: 0,
    wearTimer: 0,
    npcs: [], // Сюда будущие модули смогут добавлять NPC и ботов

    registerNPC(npcData) {
      if (!npcData || !npcData.id) return;
      this.npcs = this.npcs.filter((n) => n.id !== npcData.id);
      this.npcs.push(npcData);
    },

    removeNPC(id) {
      this.npcs = this.npcs.filter((n) => n.id !== id);
    },

    init() {
      this.registerCommands();

      if (window.VLBus) {
        VLBus.on('world:rendered', (frame) => this.onWorldRendered(frame));
      }
    },

    registerCommands() {
      if (!window.VLCommands) return;
      VLCommands.register('/skin', '[start|mvd|dps|medic|suit]', 'Примерить комплект одежды или форму', (args, chat) => {
        const raw = (args[0] || '').toLowerCase();
        const map = {
          start: 'start', 'старт': 'start',
          mvd: 'mvd', 'мвд': 'mvd',
          dps: 'dps', 'дпс': 'dps',
          medic: 'medic', 'медик': 'medic', 'врач': 'medic',
          suit: 'suit', 'костюм': 'suit',
        };
        const key = map[raw];
        if (!key || !VLOutfits.applyPresetToPlayer(key)) {
          return chat.addMessage('Доступные комплекты: /skin start, /skin mvd, /skin dps, /skin medic, /skin suit', '#7CC4FF');
        }
        chat.addMessage(`Надет комплект: ${VLOutfits.presets[key].name}`, '#58D68D');
      });
    },

    updatePlayerAnimationAndWear(dt) {
      if (!window.VLCore || !VLCore.player) return;
      const p = VLCore.player;
      const move = window.VLInput ? VLInput.getMoveVector() : { active: false };
      const isSprint = Boolean(window.VLInput && VLInput.sprint && move.active && !p.crouching);

      if (move.active) {
        const freq = isSprint ? 13.5 : (p.crouching ? 6.5 : 9.2);
        this.walkPhase += dt * freq;

        // Постепенный износ одежды при ходьбе/беге
        this.wearTimer += dt * (isSprint ? 2.2 : 1.0);
        if (this.wearTimer >= 45 && p.equipped) {
          this.wearTimer = 0;
          ['head', 'top', 'legs', 'feet'].forEach((slot) => {
            if (p.equipped[slot] && typeof p.equipped[slot].wear === 'number') {
              p.equipped[slot].wear = Math.min(100, p.equipped[slot].wear + 1);
            }
          });
        }
      } else {
        // Плавное возвращение рук и ног в спокойную стойку
        this.walkPhase += (0 - Math.sin(this.walkPhase)) * Math.min(1, dt * 8);
      }
    },

    onWorldRendered(frame) {
      if (!frame || !frame.ctx || !window.VLCore || !VLCore.player) return;
      const { ctx, width, camX, camY, anchorScreenY, dt } = frame;

      this.updatePlayerAnimationAndWear(dt);

      const p = VLCore.player;
      const move = window.VLInput ? VLInput.getMoveVector() : { active: false };
      const isSprint = Boolean(window.VLInput && VLInput.sprint && move.active && !p.crouching);

      // Собираем общий список всех персонажей в кадре для правильной Z-сортировки по координате Y
      const renderList = [];

      renderList.push({
        isPlayer: true,
        x: p.x,
        y: p.y,
        z: p.z || 0,
        dir: p.dir || 'down',
        walkPhase: this.walkPhase,
        crouchAmount: p.crouchAmount || 0,
        isMoving: move.active,
        isSprint,
        name: p.shortName || 'Денис Вишневский',
        id: p.id || 1,
        badge: p.factionName || p.statusBadge || 'Гражданин',
        badgeColor: p.statusBadgeColor || '#475569',
        health: p.health,
        appearance: VLOutfits.resolvePlayerAppearance(p),
      });

      this.npcs.forEach((npc) => {
        renderList.push({
          isPlayer: false,
          x: npc.x || 0,
          y: npc.y || 0,
          z: npc.z || 0,
          dir: npc.dir || 'down',
          walkPhase: npc.walkPhase || 0,
          crouchAmount: npc.crouchAmount || 0,
          isMoving: Boolean(npc.isMoving),
          isSprint: Boolean(npc.isSprint),
          name: npc.name || 'Гражданин',
          id: npc.id || 100,
          badge: npc.badge || 'Гражданин',
          badgeColor: npc.badgeColor || '#475569',
          health: Number.isFinite(npc.health) ? npc.health : 100,
          appearance: npc.appearance || VLOutfits.presets.start,
        });
      });

      // Сортируем по глубине Y (кто ниже на экране — рисуется поверх)
      renderList.sort((a, b) => a.y - b.y);

      renderList.forEach((ent) => {
        const sx = Math.round(width / 2 + (ent.x - camX));
        const sy = Math.round(anchorScreenY + (ent.y - camY));
        if (sx < -80 || sx > width + 80) return;
        VLCharacterRenderer.drawEntity(ctx, ent, sx, sy);
      });
    },
  };

  window.VLOutfits = VLOutfits;
  window.VLCharacterRenderer = VLCharacterRenderer;
  window.VLCharacters = VLCharacters;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLCharacters.init());
  } else {
    VLCharacters.init();
  }
})();
