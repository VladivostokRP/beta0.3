(function () {
  'use strict';

  function injectNpcDocsStyles() {
    const old = document.getElementById('vl-npc-docs-styles');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'vl-npc-docs-styles';
    style.textContent = `
      .vl-npcdoc-overlay {
        position: fixed;
        inset: 0;
        background: rgba(4, 8, 16, 0.78);
        backdrop-filter: blur(5px);
        -webkit-backdrop-filter: blur(5px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 72;
        pointer-events: auto;
        font-family: 'Montserrat', sans-serif;
      }
      .vl-npcdoc-overlay.open { display: flex; }

      .vl-npcdoc-card {
        width: min(440px, 93vw);
        background: linear-gradient(165deg, #f8fafc 0%, #e2e8f0 100%);
        border: 2px solid #94a3b8;
        border-radius: 14px;
        padding: 18px 20px;
        box-shadow: 0 26px 70px rgba(0, 0, 0, 0.92);
        color: #0f172a;
        display: flex;
        flex-direction: column;
        gap: 11px;
      }
      .vl-npcdoc-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1.5px solid #cbd5e1;
        padding-bottom: 8px;
      }
      .vl-npcdoc-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 12px;
        padding: 5px 8px;
        background: rgba(255, 255, 255, 0.72);
        border-radius: 6px;
        border: 1px solid rgba(148, 163, 184, 0.35);
      }
      .vl-npcdoc-close {
        height: 36px;
        border: none;
        border-radius: 8px;
        background: #1e293b;
        color: #ffffff;
        font-family: 'Montserrat', sans-serif;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
        margin-top: 4px;
      }
      .vl-npcdoc-close:hover { background: #0f172a; }
    `;
    document.head.appendChild(style);
  }

  const NPC_FIRST_NAMES = ['Александр', 'Дмитрий', 'Максим', 'Артём', 'Иван', 'Кирилл', 'Михаил', 'Егор', 'Никита', 'Роман', 'Сергей', 'Андрей', 'Алексей', 'Владислав'];
  const NPC_LAST_NAMES = ['Смирнов', 'Иванов', 'Кузнецов', 'Соколов', 'Попов', 'Лебедев', 'Козлов', 'Новиков', 'Морозов', 'Петров', 'Волков', 'Соловьёв', 'Васильев', 'Зайцев'];
  const NPC_PATRONYMICS = ['Александрович', 'Дмитриевич', 'Сергеевич', 'Андреевич', 'Алексеевич', 'Иванович', 'Николаевич', 'Владимирович', 'Максимович', 'Олегович'];
  const NPC_ADDRESSES = [
    'г. Владивосток, ул. Светланская, д. 44, кв. 12',
    'г. Владивосток, Океанский проспект, д. 98, кв. 51',
    'г. Владивосток, ул. Алеутская, д. 19, кв. 7',
    'г. Артём, ул. Фрунзе, д. 62, кв. 19',
    'г. Владивосток, ул. Русская, д. 27, кв. 84',
    'г. Владивосток, ул. Калинина, д. 115, кв. 33',
  ];

  function generateDriverProfile() {
    const fn = NPC_FIRST_NAMES[Math.floor(Math.random() * NPC_FIRST_NAMES.length)];
    const ln = NPC_LAST_NAMES[Math.floor(Math.random() * NPC_LAST_NAMES.length)];
    const pt = NPC_PATRONYMICS[Math.floor(Math.random() * NPC_PATRONYMICS.length)];
    const day = String(1 + Math.floor(Math.random() * 28)).padStart(2, '0');
    const month = String(1 + Math.floor(Math.random() * 12)).padStart(2, '0');
    const year = 1978 + Math.floor(Math.random() * 26);
    const ser = '05 ' + String(14 + Math.floor(Math.random() * 11)).padStart(2, '0');
    const num = String(100000 + Math.floor(Math.random() * 899999));

    return {
      fullName: ln + ' ' + fn + ' ' + pt,
      birthDate: day + '.' + month + '.' + year,
      passportNum: ser + ' № ' + num,
      issuedBy: 'УМВД России по Приморскому краю',
      address: NPC_ADDRESSES[Math.floor(Math.random() * NPC_ADDRESSES.length)],
      licenses: {
        catA: Math.random() < 0.35,
        catB: true, // Водитель за рулём автомобиля — категория B всегда есть!
        catC: Math.random() < 0.30,
        catD: Math.random() < 0.18,
        weapon: Math.random() < 0.22,
        fishing: Math.random() < 0.45,
      },
    };
  }

  const VLKremlinBoundsAndDriveFix = {
    districts: [],

    registerDistrict(cfg) {
      if (!cfg || !Number.isFinite(cfg.xStart) || !Number.isFinite(cfg.xEnd)) return;
      const idx = this.districts.findIndex((d) => d.id && d.id === cfg.id);
      const entry = {
        id: cfg.id || 'district_' + this.districts.length,
        name: cfg.name || 'Район',
        xStart: Math.min(cfg.xStart, cfg.xEnd),
        xEnd: Math.max(cfg.xStart, cfg.xEnd),
        walkMinY: Number.isFinite(cfg.walkMinY) ? cfg.walkMinY : -340,
        walkMaxY: Number.isFinite(cfg.walkMaxY) ? cfg.walkMaxY : 246,
        roadMinY: Number.isFinite(cfg.roadMinY) ? cfg.roadMinY : -10,
        roadMaxY: Number.isFinite(cfg.roadMaxY) ? cfg.roadMaxY : 245,
      };
      if (idx !== -1) this.districts[idx] = entry;
      else this.districts.push(entry);
    },

    getDistrictAt(x) {
      if (!Number.isFinite(x)) return null;
      for (let i = 0; i < this.districts.length; i++) {
        const d = this.districts[i];
        if (x >= d.xStart && x <= d.xEnd) return d;
      }
      return null;
    },

    init() {
      injectNpcDocsStyles();
      this.createNpcDocModal();

      this.registerDistrict({
        id: 'kremlin_embankment',
        name: 'Кремль (Правительство)',
        xStart: -4560,
        xEnd: -1340,
        walkMinY: -315,
        walkMaxY: 392,
        roadMinY: -150,
        roadMaxY: 312,
      });

      this.registerDistrict({
        id: 'vladivostok_embankment',
        name: 'Набережная проспекта',
        xStart: -1339,
        xEnd: 5900,
        walkMinY: -340,
        walkMaxY: 246,
        roadMinY: -4,
        roadMaxY: 245,
      });

      this.patchWorldBoundsForPedestrian();
      this.patchCarDrivingSmoothAndReliable();
      this.hookHard1035StopAndRpChat();
    },

    createNpcDocModal() {
      if (document.getElementById('vl-npcdoc-overlay')) return;
      const ov = document.createElement('div');
      ov.className = 'vl-npcdoc-overlay';
      ov.id = 'vl-npcdoc-overlay';
      ov.innerHTML = '<div class="vl-npcdoc-card" id="vl-npcdoc-card"></div>';
      document.body.appendChild(ov);
      ov.addEventListener('mousedown', (e) => {
        if (e.target === ov) ov.classList.remove('open');
      });
      window.addEventListener('keydown', (e) => {
        if (e.code === 'Escape' && ov.classList.contains('open')) {
          e.preventDefault();
          e.stopImmediatePropagation();
          ov.classList.remove('open');
        }
      }, true);
    },

    showDriverPassport(car) {
      if (!car.driverProfile) car.driverProfile = generateDriverProfile();
      const pr = car.driverProfile;
      const ov = document.getElementById('vl-npcdoc-overlay');
      const card = document.getElementById('vl-npcdoc-card');
      if (!ov || !card) return;

      card.innerHTML =
        '<div class="vl-npcdoc-header">' +
          '<div>' +
            '<div style="font-size:13px; font-weight:900; color:#991b1b; letter-spacing:0.4px;">ПАСПОРТ ГРАЖДАНИНА РФ</div>' +
            '<div style="font-size:10px; font-weight:700; color:#475569;">Водитель ТС [' + (car.plate?.fullText || 'Б/Н') + ']</div>' +
          '</div>' +
          '<span style="font-size:11px; font-weight:900; color:#1e293b;">' + pr.passportNum + '</span>' +
        '</div>' +
        '<div class="vl-npcdoc-row"><span style="color:#64748b; font-weight:700;">ФИО:</span><strong>' + pr.fullName + '</strong></div>' +
        '<div class="vl-npcdoc-row"><span style="color:#64748b; font-weight:700;">Дата рождения:</span><strong>' + pr.birthDate + '</strong></div>' +
        '<div class="vl-npcdoc-row"><span style="color:#64748b; font-weight:700;">Кем выдан:</span><strong>' + pr.issuedBy + '</strong></div>' +
        '<div class="vl-npcdoc-row"><span style="color:#64748b; font-weight:700;">Прописка:</span><strong>' + pr.address + '</strong></div>' +
        '<button type="button" class="vl-npcdoc-close" id="vl-npcdoc-close-btn">Вернуть паспорт [ESC]</button>';

      ov.classList.add('open');
      document.getElementById('vl-npcdoc-close-btn').onclick = () => ov.classList.remove('open');
    },

    showDriverLicenses(car) {
      if (!car.driverProfile) car.driverProfile = generateDriverProfile();
      const pr = car.driverProfile;
      const lic = pr.licenses;
      const ov = document.getElementById('vl-npcdoc-overlay');
      const card = document.getElementById('vl-npcdoc-card');
      if (!ov || !card) return;

      const badge = (ok) => ok
        ? '<span style="color:#15803d; font-weight:900;">ОТКРЫТА</span>'
        : '<span style="color:#dc2626; font-weight:800;">НЕТ</span>';

      card.innerHTML =
        '<div class="vl-npcdoc-header">' +
          '<div>' +
            '<div style="font-size:13px; font-weight:900; color:#1d4ed8; letter-spacing:0.4px;">ВОДИТЕЛЬСКОЕ УДОСТОВЕРЕНИЕ И ЛИЦЕНЗИИ</div>' +
            '<div style="font-size:10px; font-weight:700; color:#475569;">Владелец: ' + pr.fullName + '</div>' +
          '</div>' +
          '<span style="font-size:11px; font-weight:900; color:#1e293b;">25 RUS</span>' +
        '</div>' +
        '<div class="vl-npcdoc-row"><span>Категория <strong>A</strong> (Мотоциклы)</span>' + badge(lic.catA) + '</div>' +
        '<div class="vl-npcdoc-row"><span>Категория <strong>B</strong> (Легковые авто)</span>' + badge(lic.catB) + '</div>' +
        '<div class="vl-npcdoc-row"><span>Категория <strong>C</strong> (Грузовые авто)</span>' + badge(lic.catC) + '</div>' +
        '<div class="vl-npcdoc-row"><span>Категория <strong>D</strong> (Автобусы)</span>' + badge(lic.catD) + '</div>' +
        '<div class="vl-npcdoc-row"><span>Лицензия на гражданское оружие</span>' + badge(lic.weapon) + '</div>' +
        '<div class="vl-npcdoc-row"><span>Разрешение на рыболовство</span>' + badge(lic.fishing) + '</div>' +
        '<button type="button" class="vl-npcdoc-close" id="vl-npcdoc-close-btn">Вернуть лицензии [ESC]</button>';

      ov.classList.add('open');
      document.getElementById('vl-npcdoc-close-btn').onclick = () => ov.classList.remove('open');
    },

    // Жёсткая остановка машины у обочины по 10-35 + РП-команды в чате (Паспорт / Лицензии / Продолжайте движение)
    hookHard1035StopAndRpChat() {
      const bind = () => {
        if (!window.VLBus) {
          setTimeout(bind, 50);
          return;
        }
        if (this._1035HardBound) return;
        this._1035HardBound = true;

        // Перехватываем в конце кадра (после stepSimulation трафика!), чтобы машина 100% стояла на месте у обочины
        VLBus.on('world:rendered', ({ dt }) => {
          const step = Math.min(0.05, dt || 0.016);
          const traffic = window.VLSguAndTraffic?.getAllTrafficCars
            ? VLSguAndTraffic.getAllTrafficCars()
            : (window.VLKremlinTraffic?.cars || []);

          for (let i = 0; i < traffic.length; i++) {
            const car = traffic[i];
            if (!car) continue;

            if (!car.pulledOver) {
              car.parkedAt = null;
              continue;
            }

            if (!car.driverProfile) car.driverProfile = generateDriverProfile();

            // Если машина уже припарковалась на обочине — жёстко удерживаем её координаты!
            if (car.parkedAt) {
              car.x = car.parkedAt.x;
              car.y = car.parkedAt.y;
              car.curSpeed = 0;
              car.vx = 0;
              continue;
            }

            // Плавно съезжаем к обочине и фиксируем точку остановки
            const layout = car._trafficSys?.layoutRef || window.VLKremlinTraffic?.layoutRef;
            const roadBot = Number.isFinite(layout?.botSidewalkY1) ? layout.botSidewalkY1 : 312;
            const targetY = Number.isFinite(car.pullOverTargetY) ? car.pullOverTargetY : (roadBot - 18);
            const dy = targetY - car.y;

            if (Math.abs(dy) > 3) {
              car.y += Math.sign(dy) * Math.min(Math.abs(dy), 95 * step);
              car.curSpeed = Math.max(20, (car.curSpeed || 80) * 0.90);
            } else {
              car.y = targetY;
              car.curSpeed = 0;
              car.vx = 0;
              car.parkedAt = { x: car.x, y: car.y };
            }
          }
        });

        // Слушаем сообщения в РП-чат
        const hookChat = () => {
          if (!window.VLChat || typeof VLChat.addMessage !== 'function') {
            setTimeout(hookChat, 80);
            return;
          }
          if (VLChat.addMessage._npcRpHooked) return;

          const origAdd = VLChat.addMessage.bind(VLChat);
          VLChat.addMessage = function (text, color) {
            origAdd(text, color);

            const raw = String(text || '');
            // Игнорируем системные уведомления, реагируем только на живые реплики игрока в РП-чате
            if (raw.startsWith('[') || raw.startsWith('*')) return;

            const low = raw.toLowerCase().replace(/ё/g, 'е');
            const p = window.VLCore?.player;
            if (!p) return;

            const traffic = window.VLSguAndTraffic?.getAllTrafficCars
              ? VLSguAndTraffic.getAllTrafficCars()
              : (window.VLKremlinTraffic?.cars || []);

            // Ищем ближайший остановленный по 10-35 автомобиль рядом с игроком
            let nearestPulled = null;
            let bestDist = 300;
            for (let i = 0; i < traffic.length; i++) {
              const c = traffic[i];
              if (!c || !c.pulledOver) continue;
              const d = Math.hypot((c.x || 0) - p.x, (c.y || 0) - p.y);
              if (d < bestDist) {
                bestDist = d;
                nearestPulled = c;
              }
            }

            if (!nearestPulled) return;
            if (!nearestPulled.driverProfile) nearestPulled.driverProfile = generateDriverProfile();
            const drvName = nearestPulled.driverProfile.fullName.split(' ')[1] || 'Водитель';

            // 1. Запрос лицензий
            if (low.includes('лицензи') || low.includes('права') || low.includes('водительск')) {
              setTimeout(() => {
                origAdd('* ' + drvName + ' (Водитель [' + (nearestPulled.plate?.fullText || 'Б/Н') + ']) достал пакет лицензий и передал для проверки.', '#C084FC');
                VLKremlinBoundsAndDriveFix.showDriverLicenses(nearestPulled);
              }, 350);
              return;
            }

            // 2. Запрос паспорта
            if (low.includes('паспорт') || low.includes('документ')) {
              setTimeout(() => {
                origAdd('* ' + drvName + ' (Водитель [' + (nearestPulled.plate?.fullText || 'Б/Н') + ']) достал паспорт гражданина РФ и передал сотруднику.', '#C084FC');
                VLKremlinBoundsAndDriveFix.showDriverPassport(nearestPulled);
              }, 350);
              return;
            }

            // 3. Разрешение продолжить движение
            if (low.includes('продолжайте движение') && low.includes('всего доброго')) {
              nearestPulled.pulledOver = false;
              nearestPulled.parkedAt = null;
              nearestPulled.pullOverTargetY = null;
              nearestPulled.curSpeed = nearestPulled.baseSpeed || 150;
              setTimeout(() => {
                origAdd('Водитель [' + (nearestPulled.plate?.fullText || 'Б/Н') + '] говорит: Спасибо, хорошего дежурства!', '#E2E8F0');
              }, 350);
            }
          };

          VLChat.addMessage._npcRpHooked = true;
        };
        hookChat();
      };
      bind();
    },

    patchWorldBoundsForPedestrian() {
      const apply = () => {
        if (!window.VLWorld || typeof VLWorld.canMoveTo !== 'function') {
          setTimeout(apply, 40);
          return;
        }
        if (VLWorld.canMoveTo._districtBoundsPatched) return;

        VLWorld.registerDistrictBounds = (cfg) => this.registerDistrict(cfg);

        const origCanMoveTo = VLWorld.canMoveTo.bind(VLWorld);
        VLWorld.canMoveTo = function (x, y) {
          if (!Number.isFinite(x) || !Number.isFinite(y)) return false;
          const dist = VLKremlinBoundsAndDriveFix.getDistrictAt(x);
          if (dist) {
            return y >= dist.walkMinY && y <= dist.walkMaxY;
          }
          return origCanMoveTo(x, y);
        };
        VLWorld.canMoveTo._districtBoundsPatched = true;
      };
      apply();
    },

    patchCarDrivingSmoothAndReliable() {
      const apply = () => {
        if (!window.VLCarDriving || typeof VLCarDriving.checkCollisionAndDamage !== 'function') {
          setTimeout(apply, 40);
          return;
        }
        if (VLCarDriving.checkCollisionAndDamage._reliablePatched) return;

        VLCarDriving.checkCollisionAndDamage = function (veh, nextX, nextY, impactSpeed) {
          const minX = Number.isFinite(window.VLWorld?.minX) ? VLWorld.minX + 60 : -5900;
          const maxX = Number.isFinite(window.VLWorld?.maxX) ? VLWorld.maxX - 60 : 5900;
          const halfW = (veh.width || 145) * 0.42;
          const halfH = 14;

          const dist = VLKremlinBoundsAndDriveFix.getDistrictAt(nextX);
          const roadTopLimit = dist
            ? dist.roadMinY
            : (Number.isFinite(window.VLKremlinTraffic?.layoutRef?.topSidewalkY2)
              ? VLKremlinTraffic.layoutRef.topSidewalkY2 + 6
              : -150);
          const roadBotLimit = dist
            ? dist.roadMaxY
            : (Number.isFinite(window.VLKremlinTraffic?.layoutRef?.botSidewalkY1)
              ? VLKremlinTraffic.layoutRef.botSidewalkY1 - 4
              : 312);

          let hit = false;
          const movingX = Math.abs(nextX - veh.x) > 0.001;
          const movingY = Math.abs(nextY - veh.y) > 0.001;

          if (movingX) {
            if ((nextX - halfW < minX && nextX < veh.x) || (nextX + halfW > maxX && nextX > veh.x)) {
              hit = true;
            }
          }
          if (movingY) {
            if ((nextY - halfH < roadTopLimit && nextY < veh.y) || (nextY + halfH > roadBotLimit && nextY > veh.y)) {
              hit = true;
            }
          }

          const isApproachingBox = (ox, oy, boxHalfW, boxHalfH) => {
            const overlapNext = Math.abs(ox - nextX) < boxHalfW && Math.abs(oy - nextY) < boxHalfH;
            if (!overlapNext) return false;
            const distNow = Math.hypot((ox - veh.x) / boxHalfW, (oy - veh.y) / boxHalfH);
            const distNext = Math.hypot((ox - nextX) / boxHalfW, (oy - nextY) / boxHalfH);
            return distNext < distNow;
          };

          if (!hit && Array.isArray(window.VLVehicleManager?.spawnedVehicles)) {
            const others = VLVehicleManager.spawnedVehicles;
            for (let i = 0; i < others.length; i++) {
              const o = others[i];
              if (!o || o.uid === veh.uid) continue;
              const oHalfW = (o.width || 145) * 0.41;
              if (isApproachingBox(o.x, o.y, halfW + oHalfW, 21)) {
                hit = true;
                break;
              }
            }
          }

          if (!hit && typeof this.discoverTrafficCars === 'function') {
            const traffic = this.discoverTrafficCars();
            for (let i = 0; i < traffic.length; i++) {
              const tc = traffic[i];
              if (!tc || tc === veh || tc.uid === veh.uid) continue;
              const tcHalfW = (tc.width || 135) * 0.41;
              if (isApproachingBox(tc.x || 0, tc.y || 0, halfW + tcHalfW, 20)) {
                hit = true;
                if (Number.isFinite(tc.lane) && Number.isFinite(tc.targetLane) && tc.targetLane === tc.lane && !tc.pulledOver) {
                  const isRight = tc.dir === 'right';
                  const minL = isRight ? 4 : 0;
                  const maxL = isRight ? 7 : 3;
                  const alt = tc.lane + 1 <= maxL ? tc.lane + 1 : (tc.lane - 1 >= minL ? tc.lane - 1 : tc.lane);
                  tc.targetLane = alt;
                }
                break;
              }
            }
          }

          if (hit && impactSpeed > 95 && this.collisionCooldown <= 0) {
            this.collisionCooldown = 0.65;
            const dmg = Math.min(240, Math.round((impactSpeed - 85) * 0.35));
            if (dmg > 0) {
              veh.health = Math.max(0, (Number(veh.health) || 1000) - dmg);
              if (!Array.isArray(veh.scratches)) veh.scratches = [];
              if (veh.scratches.length < 18) {
                veh.scratches.push({
                  x: (Math.random() - 0.5) * ((veh.width || 140) * 0.72),
                  y: -8 - Math.random() * 14,
                  len: 8 + Math.random() * 14,
                  ang: (Math.random() - 0.5) * 0.45,
                });
              }
              if (veh.health <= 100 && veh.engineOn) {
                veh.engineOn = false;
                if (window.VLChat) {
                  VLChat.addMessage('[Транспорт] Автомобиль критически повреждён (≤10%)! Двигатель заглох.', '#EF4444');
                }
              }
            }
          }

          return !hit;
        };

        window.addEventListener('keydown', (e) => {
          const el = document.activeElement;
          const isTyping = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
          if (isTyping) return;

          const k = (e.key || '').toLowerCase();
          if (e.code === 'KeyA' || k === 'a' || k === 'ф' || e.code === 'ArrowLeft') VLCarDriving.keys['KeyA'] = true;
          if (e.code === 'KeyD' || k === 'd' || k === 'в' || e.code === 'ArrowRight') VLCarDriving.keys['KeyD'] = true;
          if (e.code === 'KeyW' || k === 'w' || k === 'ц' || e.code === 'ArrowUp') VLCarDriving.keys['KeyW'] = true;
          if (e.code === 'KeyS' || k === 's' || k === 'ы' || e.code === 'ArrowDown') VLCarDriving.keys['KeyS'] = true;
        }, true);

        window.addEventListener('keyup', (e) => {
          const k = (e.key || '').toLowerCase();
          if (e.code === 'KeyA' || k === 'a' || k === 'ф' || e.code === 'ArrowLeft') VLCarDriving.keys['KeyA'] = false;
          if (e.code === 'KeyD' || k === 'd' || k === 'в' || e.code === 'ArrowRight') VLCarDriving.keys['KeyD'] = false;
          if (e.code === 'KeyW' || k === 'w' || k === 'ц' || e.code === 'ArrowUp') VLCarDriving.keys['KeyW'] = false;
          if (e.code === 'KeyS' || k === 's' || k === 'ы' || e.code === 'ArrowDown') VLCarDriving.keys['KeyS'] = false;
        }, true);

        VLCarDriving.checkCollisionAndDamage._reliablePatched = true;
      };
      apply();
    },
  };

  window.VLKremlinBoundsAndDriveFix = VLKremlinBoundsAndDriveFix;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLKremlinBoundsAndDriveFix.init());
  } else {
    VLKremlinBoundsAndDriveFix.init();
  }
})();
