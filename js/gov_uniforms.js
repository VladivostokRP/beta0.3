(function () {
  'use strict';

  function injectGovUniformStyles() {
    const old = document.getElementById('vl-gov-uniform-styles');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'vl-gov-uniform-styles';
    style.textContent = `
      .vl-gov-overlay .vl-gov-subcard {
        width: min(840px, 94vw);
        max-height: 86vh;
      }
      .vl-uni-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
        gap: 10px;
        max-height: 420px;
        overflow-y: auto;
        padding-right: 4px;
      }
      .vl-uni-card {
        background: rgba(24, 21, 52, 0.92);
        border: 1.5px solid rgba(255, 255, 255, 0.14);
        border-radius: 8px;
        padding: 10px 8px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        transition: border-color 0.14s ease, background 0.14s ease, transform 0.1s ease;
      }
      .vl-uni-card:hover {
        border-color: #60a5fa;
        background: rgba(38, 34, 78, 0.96);
        transform: translateY(-2px);
      }
      .vl-uni-card.active {
        border-color: #22c55e;
        background: rgba(22, 68, 48, 0.68);
      }
      .vl-uni-swatch {
        width: 58px;
        height: 78px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.18);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        box-shadow: 0 6px 14px rgba(0, 0, 0, 0.45);
      }
      .vl-uni-label {
        font-size: 10.5px;
        font-weight: 800;
        color: #f1f5f9;
        text-align: center;
        line-height: 1.25;
      }
    `;
    document.head.appendChild(style);
  }

  // 12 точных комплектов формы Правительства по всем референсам игрока
  const GOV_UNIFORM_PRESETS = {
    gov_m_black_redtie: {
      id: 'gov_m_black_redtie',
      name: '[М] Чёрный костюм с красным галстуком',
      badgeText: 'Правительство',
      badgeColor: '#2563eb',
      govStyle: 'm_black_redtie',
      isFemale: false,
      hairColor: '#291d16',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#14161a', accentColor: '#cbd5e1', sleeveColor: '#14161a', tieColor: '#dc2626' },
      legs: { type: 'suit_pants', color: '#22252a', stripeColor: null },
      feet: { type: 'dress_boots', color: '#0e1014', soleColor: '#050608' },
    },
    gov_m_grey_pullover: {
      id: 'gov_m_grey_pullover',
      name: '[М] Серый костюм с чёрным пуловером',
      badgeText: 'Правительство',
      badgeColor: '#2563eb',
      govStyle: 'm_grey_pullover',
      isFemale: false,
      hairColor: '#3a281d',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#8f8880', accentColor: '#dbeafe', sleeveColor: '#8f8880', tieColor: 'none' },
      legs: { type: 'suit_pants', color: '#7d766f', stripeColor: null },
      feet: { type: 'dress_boots', color: '#0e1014', soleColor: '#050608' },
    },
    gov_m_black_pocket: {
      id: 'gov_m_black_pocket',
      name: '[М] Чёрный костюм-тройка с белым платком',
      badgeText: 'Правительство',
      badgeColor: '#2563eb',
      govStyle: 'm_black_pocket',
      isFemale: false,
      hairColor: '#362419',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#121317', accentColor: '#f1f5f9', sleeveColor: '#121317', tieColor: '#18181b' },
      legs: { type: 'suit_pants', color: '#121317', stripeColor: null },
      feet: { type: 'dress_boots', color: '#0b0c0f', soleColor: '#040507' },
    },
    gov_m_blue_pinstripe: {
      id: 'gov_m_blue_pinstripe',
      name: '[М] Синий костюм в полоску с красным галстуком',
      badgeText: 'Правительство',
      badgeColor: '#2563eb',
      govStyle: 'm_blue_pinstripe',
      isFemale: false,
      hairColor: '#261b15',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#1e3a8a', accentColor: '#f1f5f9', sleeveColor: '#1e3a8a', tieColor: '#dc2626' },
      legs: { type: 'suit_pants', color: '#172554', stripeColor: null },
      feet: { type: 'dress_boots', color: '#5c2d16', soleColor: '#291207' },
    },
    gov_m_fso_tactical: {
      id: 'gov_m_fso_tactical',
      name: '[М] Тактическая форма ФСО (кепка и балаклава)',
      badgeText: 'ФСО РФ',
      badgeColor: '#1e293b',
      govStyle: 'm_fso_tactical',
      isFemale: false,
      hairColor: '#18181b',
      head: { type: 'fso_cap_mask', color: '#0b0d11', visorColor: '#050608' },
      top: { type: 'fso_tactical', color: '#111318', accentColor: '#eab308', sleeveColor: '#111318', goldEpaulettes: false },
      legs: { type: 'suit_pants', color: '#111318', stripeColor: null },
      feet: { type: 'dress_boots', color: '#090a0d', soleColor: '#040507' },
    },
    gov_f_white_skirt: {
      id: 'gov_f_white_skirt',
      name: '[Ж] Белая блузка и чёрная юбка-карандаш',
      badgeText: 'Правительство',
      badgeColor: '#2563eb',
      govStyle: 'f_white_skirt',
      isFemale: true,
      hairColor: '#4f3524',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#f8fafc', accentColor: '#f8fafc', sleeveColor: '#f8fafc', tieColor: 'none' },
      legs: { type: 'skirt', color: '#14161a', stripeColor: null },
      feet: { type: 'heels', color: '#111317', soleColor: '#090a0c' },
    },
    gov_f_black_glasses: {
      id: 'gov_f_black_glasses',
      name: '[Ж] Чёрный брючный костюм в очках',
      badgeText: 'Правительство',
      badgeColor: '#2563eb',
      govStyle: 'f_black_glasses',
      isFemale: true,
      hairColor: '#4a3121',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#18181b', accentColor: '#f8fafc', sleeveColor: '#18181b', tieColor: 'none' },
      legs: { type: 'suit_pants', color: '#18181b', stripeColor: null },
      feet: { type: 'heels', color: '#111317', soleColor: '#090a0c' },
    },
    gov_f_dark_skirt_pin: {
      id: 'gov_f_dark_skirt_pin',
      name: '[Ж] Графитовый жакет, юбка и значок на лацкане',
      badgeText: 'Правительство',
      badgeColor: '#2563eb',
      govStyle: 'f_dark_skirt_pin',
      isFemale: true,
      hairColor: '#523726',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#2b2d33', accentColor: '#f8fafc', sleeveColor: '#2b2d33', tieColor: 'none' },
      legs: { type: 'skirt', color: '#25272c', stripeColor: null },
      feet: { type: 'heels', color: '#14161a', soleColor: '#090a0c' },
    },
    gov_f_beige_suit: {
      id: 'gov_f_beige_suit',
      name: '[Ж] Бежевый классический брючный костюм',
      badgeText: 'Правительство',
      badgeColor: '#2563eb',
      govStyle: 'f_beige_suit',
      isFemale: true,
      hairColor: '#5c3d28',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#c4b199', accentColor: '#f5efe6', sleeveColor: '#c4b199', tieColor: 'none' },
      legs: { type: 'suit_pants', color: '#b8a48c', stripeColor: null },
      feet: { type: 'heels', color: '#9c8870', soleColor: '#6e5d49' },
    },
    gov_f_fso_tactical: {
      id: 'gov_f_fso_tactical',
      name: '[Ж] Тактическая форма ФСО (шлем и бронежилет)',
      badgeText: 'ФСО РФ',
      badgeColor: '#1e293b',
      govStyle: 'f_fso_tactical',
      isFemale: true,
      hairColor: '#6e472d',
      head: { type: 'fso_helmet', color: '#0d0f14', visorColor: '#1e293b' },
      top: { type: 'fso_vest_female', color: '#111318', accentColor: '#272c38', sleeveColor: '#111318' },
      legs: { type: 'suit_pants', color: '#111318', stripeColor: null },
      feet: { type: 'dress_boots', color: '#090a0d', soleColor: '#040507' },
    },
    gov_m_blue_parade: {
      id: 'gov_m_blue_parade',
      name: '[М] Синий ведомственный китель с фуражкой',
      badgeText: 'Правительство',
      badgeColor: '#1d4ed8',
      govStyle: 'm_blue_parade',
      isFemale: false,
      hairColor: '#2b1e16',
      head: { type: 'police_cap', color: '#184b7a', trimColor: '#0f172a', visorColor: '#05070c' },
      top: { type: 'police_tunic', color: '#184b7a', accentColor: '#facc15', sleeveColor: '#184b7a', goldEpaulettes: true },
      legs: { type: 'uniform_pants', color: '#184b7a', stripeColor: '#38bdf8' },
      feet: { type: 'dress_boots', color: '#0b0d12', soleColor: '#040507' },
    },
    gov_f_blue_pilotka: {
      id: 'gov_f_blue_pilotka',
      name: '[Ж] Синий ведомственный китель, юбка и пилотка',
      badgeText: 'Правительство',
      badgeColor: '#1d4ed8',
      govStyle: 'f_blue_pilotka',
      isFemale: true,
      hairColor: '#1c1917',
      head: { type: 'pilotka', color: '#184b7a', trimColor: '#38bdf8' },
      top: { type: 'police_tunic', color: '#184b7a', accentColor: '#38bdf8', sleeveColor: '#184b7a', goldEpaulettes: true },
      legs: { type: 'skirt', color: '#184b7a', stripeColor: null },
      feet: { type: 'heels', color: '#0b0d12', soleColor: '#040507' },
    },
  };

  const VLGovUniforms = {
    PRESETS: GOV_UNIFORM_PRESETS,

    init() {
      injectGovUniformStyles();
      this.registerPresetsInEngine();
      this.hookCharacterRenderer();
      this.hookVLGovFaction();
    },

    getPlayer() {
      return window.VLCore?.player || null;
    },

    getEntityName(ent) {
      if (!ent) return 'Неизвестный';
      return ent._realShortName || ent._realName || ent.shortName || ent.name || 'Денис Вишневский';
    },

    registerPresetsInEngine() {
      const reg = () => {
        if (window.VLOutfits && typeof VLOutfits.registerPreset === 'function') {
          Object.entries(GOV_UNIFORM_PRESETS).forEach(([id, preset]) => {
            VLOutfits.registerPreset(id, JSON.parse(JSON.stringify(preset)));
          });
        } else {
          setTimeout(reg, 40);
        }
      };
      reg();
    },

    // Нативное применение формы в VLOutfits (игроку — через applyPresetToPlayer + visualAppearance, ботам — через appearance)
    applyUniformToEntity(target, presetId) {
      const preset = GOV_UNIFORM_PRESETS[presetId];
      if (!target || !preset) return;

      if (window.VLOutfits?.presets) {
        VLOutfits.presets[presetId] = JSON.parse(JSON.stringify(preset));
      }

      const cloned = JSON.parse(JSON.stringify(preset));
      target.govUniformId = presetId;
      target.outfitId = presetId;
      target.visualAppearance = cloned;
      target.appearance = JSON.parse(JSON.stringify(preset));

      const p = this.getPlayer();
      const tName = this.getEntityName(target).trim().toLowerCase();
      const isMe = p && (
        target === p ||
        Boolean(target.isPlayer) ||
        Number(target.id) === Number(p.id || 1) ||
        this.getEntityName(p).trim().toLowerCase() === tName
      );

      if (isMe && p) {
        p.govUniformId = presetId;
        p.outfitId = presetId;
        p.visualAppearance = JSON.parse(JSON.stringify(preset));
        p.appearance = JSON.parse(JSON.stringify(preset));
        if (typeof window.VLOutfits?.applyPresetToPlayer === 'function') {
          VLOutfits.applyPresetToPlayer(presetId);
        }
      } else if (Array.isArray(window.VLCharacters?.npcs)) {
        const realNpc = VLCharacters.npcs.find((n) => n && (
          n === target ||
          Number(n.id) === Number(target.id) ||
          this.getEntityName(n).trim().toLowerCase() === tName
        ));
        if (realNpc) {
          realNpc.govUniformId = presetId;
          realNpc.outfitId = presetId;
          realNpc.appearance = JSON.parse(JSON.stringify(preset));
        }
      }
    },

    // Расширение VLCharacterRenderer.drawEntity в точном масштабе движка для всех 12 костюмов + анимация показа документов
    hookCharacterRenderer() {
      const hook = () => {
        if (!window.VLCharacterRenderer || typeof VLCharacterRenderer.drawEntity !== 'function') {
          setTimeout(hook, 50);
          return;
        }
        if (VLCharacterRenderer.drawEntity._govCustomHooked) return;

        const origDrawEntity = VLCharacterRenderer.drawEntity.bind(VLCharacterRenderer);
        VLCharacterRenderer.drawEntity = function (ctx, entity, screenX, screenY) {
          const p = VLGovUniforms.getPlayer();
          if (entity?.isPlayer && p?.govUniformId && GOV_UNIFORM_PRESETS[p.govUniformId]) {
            entity.appearance = JSON.parse(JSON.stringify(GOV_UNIFORM_PRESETS[p.govUniformId]));
          }

          const app = entity?.appearance;
          const isShowingDoc = Boolean(entity?.isPlayer && (Number(window.VLGovRadialAndSky?.showingDocTimer) || 0) > 0);

          if (!app || (!app.govStyle && !isShowingDoc)) {
            return origDrawEntity(ctx, entity, screenX, screenY);
          }

          if (!app.govStyle && isShowingDoc) {
            origDrawEntity(ctx, entity, screenX, screenY);
            VLGovUniforms.drawRaisedDocHand(ctx, entity, screenX, screenY, app);
            return;
          }

          VLGovUniforms.drawGovCharacterExact(ctx, entity, screenX, screenY, app, isShowingDoc);
          if (typeof this.drawNameplate === 'function') {
            const z = Number.isFinite(entity.z) ? entity.z : 0;
            const crouch = Number.isFinite(entity.crouchAmount) ? entity.crouchAmount : 0;
            const walkPhase = Number.isFinite(entity.walkPhase) ? entity.walkPhase : 0;
            const isMoving = Boolean(entity.isMoving);
            const isSprint = Boolean(entity.isSprint);
            const bob = isMoving ? Math.abs(Math.cos(walkPhase)) * (isSprint ? 2.4 : 1.3) : 0;
            this.drawNameplate(ctx, entity, screenX, screenY - z - 66 + crouch * 11 - bob);
          }
        };

        VLCharacterRenderer.drawEntity._govCustomHooked = true;
      };
      hook();
    },

    drawRaisedDocHand(ctx, entity, screenX, screenY, app) {
      const dir = entity.dir || 'down';
      const z = Number.isFinite(entity.z) ? entity.z : 0;
      const crouch = (Number.isFinite(entity.crouchAmount) ? entity.crouchAmount : 0) * 11;
      const bodyY = screenY - z - 36 + crouch;
      const sleeveCol = app?.top?.sleeveColor || app?.top?.color || '#18181b';

      ctx.save();
      const handX = screenX + (dir === 'left' ? -18 : 18);
      const handY = bodyY - 14;

      ctx.strokeStyle = sleeveCol;
      ctx.lineWidth = 4.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(screenX + (dir === 'left' ? -8 : 8), bodyY + 3);
      ctx.lineTo(handX, handY);
      ctx.stroke();

      ctx.fillStyle = '#ecc2a1';
      ctx.beginPath();
      ctx.arc(handX, handY, 2.3, 0, Math.PI * 2);
      ctx.fill();

      // Раскрытое красное служебное удостоверение РФ с гербом
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(handX - 7.5, handY - 9, 15, 10.5);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(handX - 6.5, handY - 8, 5.8, 8.5);
      ctx.fillRect(handX + 0.7, handY - 8, 5.8, 8.5);
      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.arc(handX - 3.6, handY - 3.8, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(handX + 1.4, handY - 6.5, 4.4, 1.4);
      ctx.restore();
    },

    // Отрисовка всех 12 костюмов в родных пропорциях VLCharacterRenderer (с длинными женскими волосами, юбками, очками, фуражками и т.д.)
    drawGovCharacterExact(ctx, entity, screenX, screenY, app, isShowingDoc) {
      const dir = entity.dir || 'down';
      const z = Number.isFinite(entity.z) ? entity.z : 0;
      const crouch = Number.isFinite(entity.crouchAmount) ? entity.crouchAmount : 0;
      const walkPhase = Number.isFinite(entity.walkPhase) ? entity.walkPhase : 0;
      const isMoving = Boolean(entity.isMoving);
      const isSprint = Boolean(entity.isSprint);

      const shadowScale = Math.max(0.45, 1 - z / 160);
      ctx.save();
      ctx.fillStyle = `rgba(4, 9, 16, ${(0.44 * shadowScale).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(screenX, screenY + 2, 16 * shadowScale, 6.2 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const crouchOffset = crouch * 11;
      const baseY = screenY - z;
      const amp = isMoving ? (isSprint ? 1.15 : 0.78) : 0;
      const swing = Math.sin(walkPhase) * amp;
      const bob = isMoving ? Math.abs(Math.cos(walkPhase)) * (isSprint ? 2.4 : 1.3) : 0;

      const style = app.govStyle;
      const isFemale = Boolean(app.isFemale);
      const hairCol = app.hairColor || '#2b1e16';
      const jacketCol = app.top?.color || '#18181b';
      const shirtCol = app.top?.accentColor || '#f8fafc';
      const tieCol = app.top?.tieColor && app.top.tieColor !== 'none' ? app.top.tieColor : null;
      const sleeveCol = app.top?.sleeveColor || jacketCol;
      const pantsCol = app.legs?.color || '#18181b';
      const shoeCol = app.feet?.color || '#0e1014';

      const isSkirt = app.legs?.type === 'skirt';
      const isFsoMale = style === 'm_fso_tactical';
      const isFsoFemale = style === 'f_fso_tactical';

      ctx.save();
      ctx.translate(screenX, baseY);

      const bodyY = -36 + crouchOffset - bob;
      const hipY = -17 + crouchOffset * 0.65 - bob * 0.5;
      const headY = bodyY - 9.5;

      // 1. Задний слой длинных женских волос до плеч (при взгляде спереди и сбоку)
      if (isFemale && dir !== 'up' && !isFsoFemale) {
        ctx.fillStyle = hairCol;
        if (dir === 'down') {
          ctx.beginPath();
          ctx.roundRect(-10.2, headY - 3, 20.4, 17, 6);
          ctx.fill();
        } else {
          const s = dir === 'right' ? 1 : -1;
          ctx.beginPath();
          ctx.roundRect(-s * 5.5 - 4.5, headY - 3, 9.5, 17, 4.5);
          ctx.fill();
        }
      }

      // 2. Ноги, юбка-карандаш / брюки и туфли-лодочки / ботинки
      if (dir === 'down' || dir === 'up') {
        const leftLegOff = z > 2 ? -3 : swing * 5.5;
        const rightLegOff = z > 2 ? 3 : -swing * 5.5;
        const legW = isFemale ? 6.2 : 7.6;

        [-4.5, 4.5].forEach((lx, idx) => {
          const shift = idx === 0 ? leftLegOff : rightLegOff;
          const footY = shift * 0.55;

          if (isSkirt) {
            // Женские ноги в телесных колготках ниже юбки
            ctx.fillStyle = '#e2b89b';
            ctx.beginPath();
            ctx.roundRect(lx - legW * 0.44, hipY + 7, legW * 0.88, 9 - crouchOffset * 0.4 + footY * 0.25, 2);
            ctx.fill();
          } else {
            ctx.fillStyle = pantsCol;
            ctx.beginPath();
            ctx.roundRect(lx - legW * 0.5, hipY, legW, 15 - crouchOffset * 0.55 + footY * 0.3, 2.4);
            ctx.fill();

            if (style === 'm_blue_parade') {
              ctx.fillStyle = '#38bdf8';
              ctx.fillRect(idx === 0 ? lx - legW * 0.5 : lx + legW * 0.5 - 1.2, hipY + 1, 1.2, 13);
            }
          }

          const shoeTopY = -3 + footY;
          ctx.fillStyle = shoeCol;
          ctx.beginPath();
          ctx.roundRect(lx - legW * 0.52, shoeTopY - 2, legW * 1.04, 4.8, 2);
          ctx.fill();
        });

        // Юбка-карандаш до колена
        if (isSkirt) {
          ctx.fillStyle = pantsCol;
          ctx.beginPath();
          ctx.roundRect(-8.8, hipY - 1, 17.6, 10.5 - crouchOffset * 0.35, 2.5);
          ctx.fill();
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      } else {
        const flip = dir === 'left' ? -1 : 1;
        ctx.save();
        ctx.scale(flip, 1);
        const stride = z > 2 ? 0.55 : swing;
        [-1, 1].forEach((side, idx) => {
          const angle = stride * 0.42 * side;
          ctx.save();
          ctx.translate(0, hipY);
          ctx.rotate(angle);
          const legLen = 14.5 - crouchOffset * 0.55;
          ctx.fillStyle = isSkirt ? '#e2b89b' : (idx === 0 ? '#101318' : pantsCol);
          ctx.beginPath();
          ctx.roundRect(-3.3, 0, 6.6, legLen, 2.4);
          ctx.fill();
          ctx.fillStyle = shoeCol;
          ctx.beginPath();
          ctx.roundRect(-3.3, legLen - 2, 9.8, 4.8, 2.2);
          ctx.fill();
          ctx.restore();
        });
        if (isSkirt) {
          ctx.fillStyle = pantsCol;
          ctx.beginPath();
          ctx.roundRect(-5.8, hipY - 1, 11.6, 10.5, 2.5);
          ctx.fill();
        }
        ctx.restore();
      }

      // 3. Торс (пиджак / блузка / китель / бронежилет ФСО)
      const torsoW = isFemale ? 18.6 : 21.0;
      if (dir === 'down' || dir === 'up') {
        ctx.fillStyle = jacketCol;
        ctx.beginPath();
        ctx.roundRect(-torsoW * 0.5, bodyY, torsoW, 21, 5);
        ctx.fill();

        // Тонкая светлая полоска на синем костюме в полоску
        if (style === 'm_blue_pinstripe') {
          ctx.strokeStyle = 'rgba(147, 197, 253, 0.42)';
          ctx.lineWidth = 0.85;
          for (let px = -7.5; px <= 7.5; px += 3.0) {
            ctx.beginPath();
            ctx.moveTo(px, bodyY + 1);
            ctx.lineTo(px, bodyY + 20);
            ctx.stroke();
          }
        }

        if (dir === 'down') {
          if (isFsoMale || isFsoFemale) {
            // Тактический ремень и разгрузка ФСО
            ctx.fillStyle = '#07080b';
            ctx.fillRect(-torsoW * 0.5, bodyY + 17.5, torsoW, 3.2);
            ctx.fillStyle = '#94a3b8';
            ctx.fillRect(-2, bodyY + 17.7, 4, 2.8);

            if (isFsoFemale) {
              ctx.fillStyle = '#20242e';
              ctx.beginPath();
              ctx.roundRect(-7.2, bodyY + 2.5, 14.4, 14, 2.5);
              ctx.fill();
              [-4.5, 0, 4.5].forEach((px) => {
                ctx.fillStyle = '#111318';
                ctx.fillRect(px - 1.7, bodyY + 9, 3.4, 6.5);
              });
            } else {
              ctx.fillStyle = '#eab308';
              ctx.fillRect(2.5, bodyY + 3, 4.5, 1.5);
            }
          } else if (style === 'f_white_skirt') {
            // Белая блузка с пуговицами
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(0, bodyY + 2);
            ctx.lineTo(0, bodyY + 20);
            ctx.stroke();
          } else {
            // V-вырез рубашки / чёрного пуловера
            ctx.fillStyle = style === 'm_grey_pullover' ? '#18181b' : shirtCol;
            ctx.beginPath();
            ctx.moveTo(-4.0, bodyY + 1);
            ctx.lineTo(4.0, bodyY + 1);
            ctx.lineTo(0, bodyY + 12.5);
            ctx.closePath();
            ctx.fill();

            if (style === 'm_grey_pullover') {
              // Белый воротничок рубашки под чёрным пуловером
              ctx.fillStyle = '#dbeafe';
              ctx.beginPath();
              ctx.moveTo(-3.2, bodyY + 1);
              ctx.lineTo(3.2, bodyY + 1);
              ctx.lineTo(0, bodyY + 4.5);
              ctx.closePath();
              ctx.fill();
            }

            if (tieCol) {
              ctx.fillStyle = tieCol;
              ctx.beginPath();
              ctx.moveTo(-1.3, bodyY + 2);
              ctx.lineTo(1.3, bodyY + 2);
              ctx.lineTo(1.7, bodyY + 11.5);
              ctx.lineTo(0, bodyY + 13.5);
              ctx.lineTo(-1.7, bodyY + 11.5);
              ctx.closePath();
              ctx.fill();
            }

            // Белый платок в нагрудном кармане или значок-триколор на лацкане
            if (style === 'm_black_pocket') {
              ctx.fillStyle = '#f8fafc';
              ctx.fillRect(3.6, bodyY + 5.2, 4.0, 1.6);
            } else if (style === 'f_dark_skirt_pin') {
              ctx.fillStyle = '#ffffff'; ctx.fillRect(4.2, bodyY + 4.5, 2.6, 0.8);
              ctx.fillStyle = '#2563eb'; ctx.fillRect(4.2, bodyY + 5.3, 2.6, 0.8);
              ctx.fillStyle = '#dc2626'; ctx.fillRect(4.2, bodyY + 6.1, 2.6, 0.8);
            }

            if (app.top?.goldEpaulettes) {
              ctx.fillStyle = '#eab308';
              ctx.fillRect(-torsoW * 0.5, bodyY + 0.5, 4.5, 2.2);
              ctx.fillRect(torsoW * 0.5 - 4.5, bodyY + 0.5, 4.5, 2.2);
              [bodyY + 12, bodyY + 15.5, bodyY + 19].forEach((by) => {
                ctx.beginPath();
                ctx.arc(0, by, 1.0, 0, Math.PI * 2);
                ctx.fill();
              });
            }
          }
        }
      } else {
        ctx.fillStyle = jacketCol;
        ctx.beginPath();
        ctx.roundRect(-7.5, bodyY, 15, 21, 4.5);
        ctx.fill();
      }

      // 4. Руки
      if (dir === 'down' || dir === 'up') {
        const armOffset = isFemale ? 11.2 : 12.6;
        [-armOffset, armOffset - 4.0].forEach((ax, idx) => {
          if (idx === 1 && isShowingDoc) return;
          const armSwingY = (idx === 0 ? -swing : swing) * 3.5;
          const armY = bodyY + 2 + armSwingY;
          ctx.fillStyle = sleeveCol;
          ctx.beginPath();
          ctx.roundRect(ax, armY, 4.0, 14, 2.0);
          ctx.fill();

          ctx.fillStyle = (isFsoMale || isFsoFemale) ? '#090a0d' : '#ecc2a1';
          ctx.beginPath();
          ctx.arc(ax + 2.0, armY + 14.5, 2.0, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (!isShowingDoc) {
        const flip = dir === 'left' ? -1 : 1;
        ctx.save();
        ctx.scale(flip, 1);
        ctx.translate(0, bodyY + 3.5);
        ctx.rotate(-(z > 2 ? 0.55 : swing) * 0.45);
        ctx.fillStyle = sleeveCol;
        ctx.beginPath();
        ctx.roundRect(-2.3, 0, 4.6, 13.5, 2.2);
        ctx.fill();
        ctx.fillStyle = (isFsoMale || isFsoFemale) ? '#090a0d' : '#ecc2a1';
        ctx.beginPath();
        ctx.arc(0, 14.2, 2.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 5. Шея, голова, причёска, очки, балаклава, шлем, фуражка или пилотка
      ctx.fillStyle = '#dfb08c';
      ctx.fillRect(-2.6, bodyY - 2.5, 5.2, 3.5);

      ctx.fillStyle = '#f0c8a8';
      ctx.beginPath();
      ctx.arc(0, headY, 8.2, 0, Math.PI * 2);
      ctx.fill();

      if (isFsoMale) {
        // Чёрная балаклава и кепка ФСО
        ctx.fillStyle = '#090a0d';
        ctx.beginPath();
        ctx.arc(0, headY, 8.4, 0, Math.PI * 2);
        ctx.fill();
        if (dir === 'down') {
          ctx.fillStyle = '#f0c8a8';
          ctx.fillRect(-5.0, headY - 2.0, 10.0, 2.8);
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(-3.2, headY - 1.2, 1.5, 1.5);
          ctx.fillRect(1.7, headY - 1.2, 1.5, 1.5);
        }
        ctx.fillStyle = '#111318';
        ctx.beginPath();
        ctx.arc(0, headY - 2.0, 8.6, Math.PI, 0);
        ctx.fill();
        if (dir === 'down') {
          ctx.fillStyle = '#050608';
          ctx.beginPath();
          ctx.ellipse(0, headY - 3.0, 8.8, 2.3, 0, 0, Math.PI);
          ctx.fill();
        }
      } else if (isFsoFemale) {
        // Тактический шлем с визором и каре
        if (dir !== 'up') {
          ctx.fillStyle = hairCol;
          ctx.fillRect(-8.2, headY - 1, 2.8, 10);
          ctx.fillRect(5.4, headY - 1, 2.8, 10);
        }
        ctx.fillStyle = '#0d0f14';
        ctx.beginPath();
        ctx.arc(0, headY - 1.5, 9.2, Math.PI * 0.92, Math.PI * 0.08);
        ctx.fill();
        if (dir === 'down') {
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(-6.4, headY - 6.2, 12.8, 3.8, 1.4);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#1e293b';
          ctx.beginPath();
          ctx.arc(-2.8, headY - 0.5, 1.05, 0, Math.PI * 2);
          ctx.arc(2.8, headY - 0.5, 1.05, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Волосы (женское удлинённое каре с прядями по бокам или мужская стрижка)
        ctx.fillStyle = hairCol;
        if (isFemale) {
          if (dir === 'up') {
            ctx.beginPath();
            ctx.arc(0, headY, 8.8, 0, Math.PI * 2);
            ctx.roundRect(-10.2, headY - 2, 20.4, 17, 6);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, headY - 1.2, 8.7, Math.PI * 0.95, Math.PI * 0.05);
            ctx.fill();
            if (dir === 'down') {
              ctx.fillRect(-8.8, headY - 2, 2.6, 13);
              ctx.fillRect(6.2, headY - 2, 2.6, 13);
            }
          }
        } else {
          ctx.beginPath();
          if (dir === 'up') {
            ctx.arc(0, headY, 8.4, 0, Math.PI * 2);
          } else {
            ctx.arc(0, headY - 1.5, 8.3, Math.PI, 0);
          }
          ctx.fill();
        }

        // Глаза и очки
        if (dir === 'down') {
          ctx.fillStyle = '#1e293b';
          ctx.beginPath();
          ctx.arc(-2.8, headY - 0.5, 1.05, 0, Math.PI * 2);
          ctx.arc(2.8, headY - 0.5, 1.05, 0, Math.PI * 2);
          ctx.fill();

          if (style === 'f_black_glasses') {
            ctx.strokeStyle = '#090d16';
            ctx.lineWidth = 1.0;
            ctx.strokeRect(-5.2, headY - 2.0, 4.2, 2.8);
            ctx.strokeRect(1.0, headY - 2.0, 4.2, 2.8);
            ctx.beginPath();
            ctx.moveTo(-1.0, headY - 0.6);
            ctx.lineTo(1.0, headY - 0.6);
            ctx.stroke();
          }
        } else if (dir === 'left' || dir === 'right') {
          const s = dir === 'right' ? 1 : -1;
          ctx.fillStyle = '#1e293b';
          ctx.beginPath();
          ctx.arc(s * 4.6, headY - 0.8, 1.0, 0, Math.PI * 2);
          ctx.fill();
        }

        // Головной убор (фуражка или женская пилотка)
        if (app.head?.type === 'police_cap') {
          this.drawHeadgearFrontBack(ctx, app.head, headY, dir === 'down');
        } else if (app.head?.type === 'pilotka') {
          ctx.fillStyle = app.head.color || '#184b7a';
          ctx.strokeStyle = app.head.trimColor || '#38bdf8';
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(-7.6, headY - 4.8);
          ctx.lineTo(0, headY - 11.5);
          ctx.lineTo(7.6, headY - 4.8);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          if (dir === 'down') {
            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath();
            ctx.arc(0, headY - 7.5, 1.6, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      ctx.restore();

      // 6. Поднятая правая рука с раскрытым удостоверением РФ при показе документов
      if (isShowingDoc) {
        VLGovUniforms.drawRaisedDocHand(ctx, entity, screenX, screenY, app);
      }
    },

    renderUniformSwatchHtml(preset) {
      const jacket = preset.top?.color || '#18181b';
      const shirt = preset.top?.accentColor || '#f8fafc';
      const tie = preset.top?.tieColor && preset.top.tieColor !== 'none' ? preset.top.tieColor : null;
      const pants = preset.legs?.color || '#18181b';
      const hat = preset.head?.type && preset.head.type !== 'none' ? preset.head.color : null;
      const isSkirt = preset.legs?.type === 'skirt';

      return (
        '<div class="vl-uni-swatch">' +
          (hat ? '<div style="height:12px; background:' + hat + '; border-bottom:2px solid #facc15;"></div>' : '') +
          '<div style="flex:1; background:' + jacket + '; position:relative; display:flex; justify-content:center;">' +
            '<div style="width:16px; height:26px; background:' + shirt + '; clip-path:polygon(0 0, 100% 0, 50% 100%);"></div>' +
            (tie ? '<div style="position:absolute; top:2px; width:5px; height:22px; background:' + tie + '; clip-path:polygon(20% 0, 80% 0, 100% 80%, 50% 100%, 0 80%);"></div>' : '') +
          '</div>' +
          '<div style="height:28px; background:' + pants + '; border-top:1px solid rgba(0,0,0,0.4);' + (isSkirt ? 'clip-path:polygon(12% 0, 88% 0, 100% 100%, 0 100%);' : '') + '"></div>' +
        '</div>'
      );
    },

    hookVLGovFaction() {
      const attach = () => {
        if (!window.VLGovFaction) {
          setTimeout(attach, 60);
          return;
        }

        Object.entries(GOV_UNIFORM_PRESETS).forEach(([id, preset]) => {
          VLGovFaction.registerUniform({ id, name: preset.name });
        });

        if (!VLGovFaction.applyRankToMember._govUniHook) {
          const origApplyRank = VLGovFaction.applyRankToMember.bind(VLGovFaction);
          VLGovFaction.applyRankToMember = function (member, newRank) {
            origApplyRank(member, newRank);
            const r = Math.max(1, Number(member?.factionRank) || 1);
            const uniId = this.rankUniforms[r];
            if (uniId && GOV_UNIFORM_PRESETS[uniId]) {
              VLGovUniforms.applyUniformToEntity(member, uniId);
            }
          };
          VLGovFaction.applyRankToMember._govUniHook = true;
        }

        if (!VLGovFaction.openUniformPickerModal._uniCleanHook) {
          VLGovFaction.openUniformPickerModal = function (target) {
            const tName = VLGovUniforms.getEntityName(target);
            const cardsHtml = Object.entries(GOV_UNIFORM_PRESETS).map(([id, preset]) => {
              const isCur = target.govUniformId === id;
              return (
                '<div class="vl-uni-card ' + (isCur ? 'active' : '') + '" data-pick-uni="' + id + '">' +
                  VLGovUniforms.renderUniformSwatchHtml(preset) +
                  '<div class="vl-uni-label">' + preset.name + '</div>' +
                '</div>'
              );
            }).join('');

            this.openSubModal(
              '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                '<div style="font-size:15px; font-weight:900; color:#fff;">СМЕНИТЬ ФОРМУ: ' + tName.toUpperCase() + '</div>' +
                '<button type="button" class="vl-gov-btn outline" id="vl-uni-cancel">Закрыть</button>' +
              '</div>' +
              '<div class="vl-uni-grid">' + cardsHtml + '</div>'
            );
            document.getElementById('vl-uni-cancel').onclick = () => this.closeSubModal();
            document.querySelectorAll('[data-pick-uni]').forEach((card) => {
              card.onclick = () => {
                const key = card.dataset.pickUni;
                const label = GOV_UNIFORM_PRESETS[key]?.name || key;
                VLGovUniforms.applyUniformToEntity(target, key);
                if (window.VLChat) VLChat.addMessage('[Правительство] Форма сотрудника ' + tName + ' изменена: ' + label + '.', '#38BDF8');
                this.closeSubModal();
              };
            });
          };
          VLGovFaction.openUniformPickerModal._uniCleanHook = true;
        }
      };
      attach();
    },
  };

  window.VLGovUniforms = VLGovUniforms;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLGovUniforms.init());
  } else {
    VLGovUniforms.init();
  }
})();
