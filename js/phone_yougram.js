(function () {
  'use strict';

  function injectYougramStyles() {
    if (document.getElementById('vl-yougram-styles')) return;
    const style = document.createElement('style');
    style.id = 'vl-yougram-styles';
    style.textContent = `
      .vl-yg-wrap {
        display: flex;
        flex-direction: column;
        height: 100%;
        background: #080b12;
        color: #f8fafc;
        font-family: 'Roboto', sans-serif;
      }

      .vl-yg-top {
        padding: 7px 10px;
        background: rgba(13, 19, 34, 0.96);
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .vl-yg-logo {
        font-family: 'Montserrat', sans-serif;
        font-size: 13.5px;
        font-weight: 900;
        background: linear-gradient(90deg, #f472b6, #c084fc, #38bdf8);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }

      .vl-yg-scroll {
        flex: 1;
        overflow-y: auto;
        padding: 8px;
      }

      .vl-yg-scroll::-webkit-scrollbar {
        width: 3px;
      }

      .vl-yg-scroll::-webkit-scrollbar-thumb {
        background: rgba(192, 132, 252, 0.45);
        border-radius: 3px;
      }

      .vl-yg-card {
        background: rgba(18, 25, 42, 0.88);
        border: 1px solid rgba(255, 255, 255, 0.09);
        border-radius: 13px;
        padding: 9px;
        margin-bottom: 8px;
      }

      .vl-yg-post {
        background: rgba(18, 25, 42, 0.9);
        border: 1px solid rgba(255, 255, 255, 0.09);
        border-radius: 13px;
        margin-bottom: 9px;
        overflow: hidden;
      }

      .vl-yg-post-head {
        padding: 7px 9px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
      }

      .vl-yg-ava {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        overflow: hidden;
        background: linear-gradient(135deg, #d946ef, #3b82f6);
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 900;
        color: #ffffff;
        flex-shrink: 0;
        border: 1.5px solid rgba(255, 255, 255, 0.25);
      }

      .vl-yg-ava img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .vl-yg-verified {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 13px;
        height: 13px;
        border-radius: 50%;
        background: #0ea5e9;
        color: #ffffff;
        margin-left: 4px;
        vertical-align: middle;
      }

      .vl-yg-media {
        width: 100%;
        aspect-ratio: 4 / 3;
        background: #020408;
        display: block;
        object-fit: cover;
      }

      .vl-yg-nav {
        height: 36px;
        background: rgba(13, 19, 34, 0.98);
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        display: grid;
        grid-template-columns: repeat(3, 1fr);
      }

      .vl-yg-nav-btn {
        background: transparent;
        border: none;
        color: #94a3b8;
        font-family: 'Montserrat', sans-serif;
        font-size: 9px;
        font-weight: 800;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
      }

      .vl-yg-nav-btn.active {
        color: #e879f9;
      }

      .vl-yg-ava-grid {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 6px;
        margin: 6px 0;
      }

      .vl-yg-ava-pick {
        aspect-ratio: 1 / 1;
        border-radius: 50%;
        overflow: hidden;
        border: 2px solid transparent;
        cursor: pointer;
      }

      .vl-yg-ava-pick.selected {
        border-color: #e879f9;
        box-shadow: 0 0 8px rgba(232, 121, 249, 0.65);
      }

      .vl-incall-overlay {
        position: absolute;
        inset: 28px 0 30px 0;
        z-index: 16;
        background: radial-gradient(circle at top, #1e293b 0%, #060911 100%);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        padding: 26px 14px 22px;
        color: #ffffff;
        text-align: center;
      }

      .vl-incall-pulse {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: linear-gradient(135deg, #2563eb, #06b6d4);
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: 'Montserrat', sans-serif;
        font-size: 22px;
        font-weight: 900;
        box-shadow: 0 0 0 10px rgba(56, 189, 248, 0.16), 0 0 24px rgba(56, 189, 248, 0.5);
        animation: vlCallPulse 1.3s infinite alternate;
      }

      @keyframes vlCallPulse {
        from { transform: scale(0.95); }
        to { transform: scale(1.06); }
      }
    `;
    document.head.appendChild(style);
  }

  const VERIFIED_SVG = `<span class="vl-yg-verified" title="Официальный аккаунт"><svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5"><path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;

  // Генератор дизайнерских аватарок и иллюстраций для ленты
  function createSvgAvatar(bg1, bg2, symbol) {
    const svg = `<svg xmlns="http://w3.org" width="80" height="80" viewBox="0 0 80 80"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs><rect width="80" height="80" fill="url(#g)"/><text x="40" y="49" text-anchor="middle" fill="#ffffff" font-family="Montserrat,sans-serif" font-weight="900" font-size="28">${symbol}</text></svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  const PRESET_AVATARS = [
    createSvgAvatar('#2563eb', '#06b6d4', 'ДВ'),
    createSvgAvatar('#d946ef', '#7e22ce', 'VL'),
    createSvgAvatar('#f59e0b', '#dc2626', '25'),
    createSvgAvatar('#10b981', '#047857', 'РФ'),
    createSvgAvatar('#475569', '#0f172a', '★'),
  ];

  function createFeedPicture(kind) {
    const c = document.createElement('canvas');
    c.width = 240;
    c.height = 170;
    const g = c.getContext('2d');

    if (kind === 'mvd') {
      const bg = g.createLinearGradient(0, 0, 240, 170);
      bg.addColorStop(0, '#0f172a');
      bg.addColorStop(1, '#1e3a8a');
      g.fillStyle = bg;
      g.fillRect(0, 0, 240, 170);
      g.fillStyle = '#ef4444';
      g.fillRect(42, 46, 74, 8);
      g.fillStyle = '#38bdf8';
      g.fillRect(124, 46, 74, 8);
      g.fillStyle = '#ffffff';
      g.font = '900 15px Montserrat, sans-serif';
      g.textAlign = 'center';
      g.fillText('УМВД ПРИМОРЬЯ', 120, 92);
      g.font = '700 10px Roboto, sans-serif';
      g.fillStyle = '#93c5fd';
      g.fillText('Оперативная сводка • Владивосток', 120, 114);
    } else if (kind === 'recipe') {
      const bg = g.createLinearGradient(0, 0, 240, 170);
      bg.addColorStop(0, '#7c2d12');
      bg.addColorStop(1, '#d97706');
      g.fillStyle = bg;
      g.fillRect(0, 0, 240, 170);
      g.fillStyle = '#fef3c7';
      g.beginPath();
      g.arc(120, 88, 48, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ea580c';
      g.beginPath();
      g.arc(120, 88, 34, 0, Math.PI * 2);
      g.fill();
    } else if (kind === 'auto') {
      const bg = g.createLinearGradient(0, 0, 0, 170);
      bg.addColorStop(0, '#18181b');
      bg.addColorStop(1, '#312e81');
      g.fillStyle = bg;
      g.fillRect(0, 0, 240, 170);
      g.fillStyle = '#e879f9';
      g.fillRect(0, 128, 240, 3);
      g.fillStyle = '#38bdf8';
      g.fillRect(55, 86, 130, 32);
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(72, 102, 5, 0, Math.PI * 2);
      g.arc(168, 102, 5, 0, Math.PI * 2);
      g.fill();
    } else {
      const sky = g.createLinearGradient(0, 0, 0, 110);
      sky.addColorStop(0, '#1e1b4b');
      sky.addColorStop(0.5, '#be185d');
      sky.addColorStop(1, '#f59e0b');
      g.fillStyle = sky;
      g.fillRect(0, 0, 240, 110);
      g.fillStyle = '#0f172a';
      g.fillRect(0, 110, 240, 60);
      g.strokeStyle = '#fde047';
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(65, 115);
      g.lineTo(75, 42);
      g.lineTo(85, 115);
      g.moveTo(155, 115);
      g.lineTo(165, 42);
      g.lineTo(175, 115);
      g.stroke();
    }
    return c.toDataURL('image/jpeg', 0.88);
  }
  const VLYougram = {
    STORAGE_KEY: 'vl_yougram_v2',
    account: null, // null пока не пройдена регистрация
    tab: 'feed', // 'feed' | 'create' | 'profile'
    viewingAuthorId: null,
    chatAuthorId: null,
    openCommentsPostId: null,
    selectedMediaId: null,
    regAvatar: PRESET_AVATARS[0],

    // Официальные лица, бизнесы и жители Владивостока
    profiles: {
      mvd_vl: {
        id: 'mvd_vl',
        name: 'УМВД Приморского края',
        role: 'Государственная организация',
        verified: true,
        avatar: createSvgAvatar('#1d4ed8', '#1e3a8a', 'МВД'),
        bio: 'Официальная страница УМВД России по Приморскому краю. Служба 102.',
        followers: 14820,
        subscribed: true,
        aiStyle: 'official_police',
      },
      drom_owner: {
        id: 'drom_owner',
        name: 'Виктор Громов',
        role: 'Владелец автосалона «Приморье Авто»',
        verified: true,
        avatar: createSvgAvatar('#d97706', '#92400e', 'ВГ'),
        bio: 'Прямые поставки авто из Японии и Кореи. Скидки подписчикам Yougram!',
        followers: 6340,
        subscribed: false,
        aiStyle: 'business',
      },
      chef_vl: {
        id: 'chef_vl',
        name: 'Марина Тихоокеанская',
        role: 'Фуд-блогер • Рецепты ДВ',
        verified: false,
        avatar: createSvgAvatar('#ec4899', '#9d174d', 'МТ'),
        bio: 'Готовлю морепродукты, пян-се и авторские завтраки во Владивостоке.',
        followers: 920,
        subscribed: false,
        aiStyle: 'blogger_food',
      },
      street_racer: {
        id: 'street_racer',
        name: 'Максим JDM',
        role: 'Автоблогер Владивосток',
        verified: false,
        avatar: createSvgAvatar('#6366f1', '#312e81', 'JDM'),
        bio: 'Ночные прохваты по Золотому мосту и Русскому острову.',
        followers: 1540,
        subscribed: false,
        aiStyle: 'blogger_auto',
      },
    },

    posts: [],
    directChats: {},

    init() {
      injectYougramStyles();
      this.loadState();
      this.seedInitialPosts();
      this.registerTestCommands();
      this.patchPlayerRenameFeature();
      this.bindEvents();
    },

    loadState() {
      try {
        const raw = localStorage.getItem(this.STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed.account) this.account = parsed.account;
          if (Array.isArray(parsed.posts) && parsed.posts.length) this.posts = parsed.posts;
          if (parsed.directChats) this.directChats = parsed.directChats;
        }
      } catch (e) {}
    },

    saveState() {
      try {
        localStorage.setItem(
          this.STORAGE_KEY,
          JSON.stringify({
            account: this.account,
            posts: this.posts.filter((p) => !String(p.src || '').startsWith('blob:')),
            directChats: this.directChats,
          })
        );
      } catch (e) {}
    },

    seedInitialPosts() {
      if (this.posts.length) return;
      this.posts = [
        {
          id: 'p_mvd_1',
          authorId: 'mvd_vl',
          authorName: 'УМВД Приморского края',
          authorAvatar: this.profiles.mvd_vl.avatar,
          verified: true,
          title: 'Усиление патрулей на набережной',
          text: 'Уважаемые жители и гости Владивостока! В вечернее время усилены пешие и автопатрули в центре города. Соблюдайте ПДД и порядок.',
          hashtags: '#мвд #владивосток #безопасность #дпс',
          type: 'photo',
          src: createFeedPicture('mvd'),
          likes: 312,
          liked: false,
          comments: [{ author: 'Виктор Громов', text: 'Порядок на дорогах — главное!' }],
        },
        {
          id: 'p_food_1',
          authorId: 'chef_vl',
          authorName: 'Марина Тихоокеанская',
          authorAvatar: this.profiles.chef_vl.avatar,
          verified: false,
          title: 'Домашние дальневосточные пян-се за 30 минут',
          text: 'Делюсь любимым рецептом: воздушное дрожжевое тесто на пару, сочная начинка с капустой и специями. Сохраняйте, чтобы не потерять!',
          hashtags: '#рецепты #владивосток #еда #блог',
          type: 'photo',
          src: createFeedPicture('recipe'),
          likes: 145,
          liked: false,
          comments: [],
        },
        {
          id: 'p_auto_1',
          authorId: 'drom_owner',
          authorName: 'Виктор Громов',
          authorAvatar: this.profiles.drom_owner.avatar,
          verified: true,
          title: 'Свежий завоз в автосалон Приморья',
          text: 'Друзья, на площадку прибыли новые седаны и внедорожники. Приезжайте на тест-драйв, подберём машину под любой бюджет!',
          hashtags: '#автосалон #приморье #тачки #бизнес',
          type: 'photo',
          src: createFeedPicture('auto'),
          likes: 228,
          liked: false,
          comments: [{ author: 'Максим JDM', text: 'Заеду вечером глянуть купешки!' }],
        },
        {
          id: 'p_bridge_1',
          authorId: 'street_racer',
          authorName: 'Максим JDM',
          authorAvatar: this.profiles.street_racer.avatar,
          verified: false,
          title: 'Закат над Золотым Рогом',
          text: 'Нет ничего лучше вечернего Владивостока после рабочего дня. Кто сегодня на набережной?',
          hashtags: '#закат #золотоймост #владивосток',
          type: 'photo',
          src: createFeedPicture('bridge'),
          likes: 189,
          liked: false,
          comments: [],
        },
      ];
    },

    // Живой ИИ-ответчик персонажей в чате Yougram
    generateAiReply(profile, userMsg) {
      const msg = userMsg.toLowerCase();
      const style = profile.aiStyle || 'blogger_auto';

      if (style === 'official_police') {
        if (msg.includes('устроиться') || msg.includes('собеседование') || msg.includes('работ')) {
          return 'Здравия желаю! Приём на службу осуществляется по паспорту и медкарте в здании УМВД.';
        }
        return 'Здравия желаю! Ваше обращение принято дежурной частью. В экстренных случаях звоните 102.';
      }

      if (style === 'business') {
        if (msg.includes('цена') || msg.includes('машин') || msg.includes('купить') || msg.includes('авто')) {
          return 'Привет! Заезжай в автосалон, для подписчиков Yougram сделаю персональную скидку!';
        }
        return 'Приветствую! Всегда рад новым клиентам и партнёрам во Владивостоке. Чем могу помочь?';
      }

      if (style === 'blogger_food') {
        if (msg.includes('рецепт') || msg.includes('вкусн')) {
          return 'Спасибо большое! Скоро выложу новый рецепт с приморским гребешком, не пропусти!';
        }
        return 'Привет! Очень приятно познакомиться, спасибо что следишь за моим блогом!';
      }

      return 'Здорово! Увидимся на набережной или у Золотого моста, пиши если что!';
    },
    openApp() {
      if (!window.VLPhoneApps) return;
      const body = VLPhoneApps.openAppView('Yougram', `<div class="vl-yg-wrap" id="vl-yg-root"></div>`);
      if (!body) return;
      body.style.padding = '0';
      body.style.overflow = 'hidden';
      this.render();
    },

    render() {
      const root = document.getElementById('vl-yg-root');
      if (!root) return;

      // Если пользователь ещё не зарегистрирован — показываем экран регистрации
      if (!this.account) {
        this.renderRegistrationScreen(root);
        return;
      }

      // Если открыт чат (Директ) с конкретным человеком
      if (this.chatAuthorId) {
        this.renderDirectChatScreen(root, this.chatAuthorId);
        return;
      }

      // Если открыта страница профиля другого автора / организации
      if (this.viewingAuthorId) {
        this.renderAuthorProfileScreen(root, this.viewingAuthorId);
        return;
      }

      let bodyHtml = '';
      if (this.tab === 'feed') bodyHtml = this.getFeedHtml();
      else if (this.tab === 'create') bodyHtml = this.getCreatePostHtml();
      else bodyHtml = this.getMyProfileHtml();

      root.innerHTML = `
        <div class="vl-yg-top">
          <span class="vl-yg-logo">Yougram</span>
          <span style="font-size:9px; color:#94a3b8; font-weight:700;">ВЛАДИВОСТОК</span>
        </div>
        <div class="vl-yg-scroll">${bodyHtml}</div>
        <div class="vl-yg-nav">
          <button type="button" class="vl-yg-nav-btn ${this.tab === 'feed' ? 'active' : ''}" data-ygtab="feed">Лента</button>
          <button type="button" class="vl-yg-nav-btn ${this.tab === 'create' ? 'active' : ''}" data-ygtab="create">+ Пост</button>
          <button type="button" class="vl-yg-nav-btn ${this.tab === 'profile' ? 'active' : ''}" data-ygtab="profile">О себе</button>
        </div>
      `;

      root.querySelectorAll('[data-ygtab]').forEach((b) => {
        b.onclick = () => {
          this.tab = b.dataset.ygtab;
          this.openCommentsPostId = null;
          this.render();
        };
      });

      this.bindMainHandlers(root);
    },

    renderRegistrationScreen(root) {
      const defName = window.VLCore?.player?.shortName || 'Денис Вишневский';
      const galPhotos = (window.VLPhoneGallery ? VLPhoneGallery.getItems() : []).filter((m) => m.type === 'photo');

      root.innerHTML = `
        <div class="vl-yg-top">
          <span class="vl-yg-logo">Yougram • Регистрация</span>
        </div>
        <div class="vl-yg-scroll">
          <div class="vl-yg-card" style="text-align:center;">
            <div style="font-family:'Montserrat',sans-serif; font-size:11px; font-weight:800; color:#e879f9; margin-bottom:4px;">СОЗДАНИЕ ПРОФИЛЯ</div>
            <div style="font-size:9.5px; color:#94a3b8; margin-bottom:8px;">Выберите аватарку и заполните данные</div>

            <div class="vl-yg-ava" style="width:54px; height:54px; margin:0 auto 8px;">
              <img src="${this.regAvatar}" />
            </div>

            <div class="vl-yg-ava-grid">
              ${PRESET_AVATARS.map((av) => `
                <div class="vl-yg-ava-pick ${this.regAvatar === av ? 'selected' : ''}" data-pick-ava="${av}">
                  <img src="${av}" style="width:100%; height:100%; object-fit:cover;" />
                </div>
              `).join('')}
            </div>

            ${galPhotos.length ? `
              <div style="font-size:8.5px; color:#38bdf8; margin:4px 0;">Или фото из Галереи:</div>
              <div class="vl-yg-ava-grid">
                ${galPhotos.slice(0, 5).map((gp) => `
                  <div class="vl-yg-ava-pick ${this.regAvatar === gp.src ? 'selected' : ''}" data-pick-ava="${gp.src}">
                    <img src="${gp.src}" style="width:100%; height:100%; object-fit:cover;" />
                  </div>
                `).join('')}
              </div>
            ` : ''}

            <input id="vl-reg-name" class="vl-app-input" value="${defName}" placeholder="Ваше имя в Yougram" style="margin:6px 0;" />
            <textarea id="vl-reg-bio" class="vl-app-textarea" rows="2" placeholder="О себе (город, интересы, работа)..." style="margin-bottom:8px;">Житель Владивостока • Покоряю Приморье</textarea>
            <button type="button" id="vl-reg-submit" class="vl-app-btn" style="background:linear-gradient(135deg, #d946ef, #7e22ce);">Зарегистрироваться</button>
          </div>
        </div>
      `;

      root.querySelectorAll('[data-pick-ava]').forEach((el) => {
        el.onclick = () => {
          this.regAvatar = el.dataset.pickAva;
          this.renderRegistrationScreen(root);
        };
      });

      root.querySelector('#vl-reg-submit').onclick = () => {
        const name = (root.querySelector('#vl-reg-name').value || '').trim() || defName;
        const bio = (root.querySelector('#vl-reg-bio').value || '').trim() || 'Житель Владивостока';
        this.account = {
          name,
          bio,
          avatar: this.regAvatar,
          followers: 15,
        };
        this.saveState();
        this.render();
      };
    },

    getFeedHtml() {
      return this.posts
        .map((post) => {
          const showComm = this.openCommentsPostId === post.id;
          return `
            <div class="vl-yg-post">
              <div class="vl-yg-post-head" data-open-author="${post.authorId}">
                <div style="display:flex; align-items:center; gap:7px;">
                  <div class="vl-yg-ava"><img src="${post.authorAvatar || PRESET_AVATARS[0]}" /></div>
                  <div>
                    <div style="font-family:'Montserrat',sans-serif; font-size:10px; font-weight:800; color:#fff;">
                      ${post.authorName}${post.verified ? VERIFIED_SVG : ''}
                    </div>
                    <div style="font-size:8.5px; color:#94a3b8;">Владивосток</div>
                  </div>
                </div>
                <span style="font-size:8.5px; color:#38bdf8; font-weight:700;">Профиль →</span>
              </div>

              ${post.src ? (
                post.type === 'video'
                  ? `<video class="vl-yg-media" src="${post.src}" controls playsinline loop muted></video>`
                  : `<img class="vl-yg-media" src="${post.src}" />`
              ) : ''}

              <div style="padding:6px 9px 2px; display:flex; gap:12px;">
                <button type="button" data-like="${post.id}" style="background:transparent; border:none; padding:0; color:${post.liked ? '#f43f5e' : '#e2e8f0'}; font-family:'Montserrat',sans-serif; font-size:10px; font-weight:800; cursor:pointer;">
                  ${post.liked ? '♥' : '♡'} ${post.likes}
                </button>
                <button type="button" data-comm-btn="${post.id}" style="background:transparent; border:none; padding:0; color:#cbd5e1; font-family:'Montserrat',sans-serif; font-size:10px; font-weight:800; cursor:pointer;">
                  Комм. (${post.comments.length})
                </button>
              </div>

              <div style="padding:2px 9px 8px;">
                ${post.title ? `<div style="font-family:'Montserrat',sans-serif; font-size:10.5px; font-weight:800; color:#ffffff; margin-bottom:2px;">${post.title}</div>` : ''}
                <div style="font-size:9.8px; color:#e2e8f0; line-height:1.3;">${post.text}</div>
                ${post.hashtags ? `<div style="font-size:9px; color:#38bdf8; margin-top:3px;">${post.hashtags}</div>` : ''}
              </div>

              ${showComm ? `
                <div style="padding:6px 9px 8px; border-top:1px solid rgba(255,255,255,0.08); background:rgba(10,15,28,0.75);">
                  ${post.comments.map((c) => `
                    <div style="font-size:9.5px; margin-bottom:3px; color:#cbd5e1;">
                      <strong style="color:#7dd3fc;">${c.author}:</strong> ${c.text}
                    </div>
                  `).join('')}
                  <div style="display:flex; gap:4px; margin-top:5px;">
                    <input class="vl-app-input" data-comm-inp="${post.id}" placeholder="Ваш комментарий..." style="padding:4px 7px; font-size:9.5px;" />
                    <button type="button" class="vl-app-btn" data-comm-send="${post.id}" style="width:44px; padding:4px 0; background:#c026d3;">→</button>
                  </div>
                </div>
              ` : ''}
            </div>
          `;
        })
        .join('');
    },

    renderAuthorProfileScreen(root, authorId) {
      if (authorId === 'me') {
        this.viewingAuthorId = null;
        this.tab = 'profile';
        this.render();
        return;
      }

      const prof = this.profiles[authorId];
      if (!prof) {
        this.viewingAuthorId = null;
        this.render();
        return;
      }

      const authorPosts = this.posts.filter((p) => p.authorId === authorId);

      root.innerHTML = `
        <div class="vl-yg-top">
          <button type="button" id="vl-yg-back-feed" style="background:transparent; border:none; color:#38bdf8; font-family:'Montserrat',sans-serif; font-size:10px; font-weight:800; cursor:pointer;">← Назад</button>
          <span style="font-size:9px; color:#94a3b8; font-weight:700;">ПРОФИЛЬ</span>
        </div>
        <div class="vl-yg-scroll">
          <div class="vl-yg-card" style="text-align:center;">
            <div class="vl-yg-ava" style="width:50px; height:50px; margin:0 auto 6px;"><img src="${prof.avatar}" /></div>
            <div style="font-family:'Montserrat',sans-serif; font-size:11.5px; font-weight:900; color:#fff;">
              ${prof.name}${prof.verified ? VERIFIED_SVG : ''}
            </div>
            <div style="font-size:9px; color:#38bdf8; font-weight:700; margin-top:2px;">${prof.role}</div>
            <div style="font-size:9.5px; color:#cbd5e1; margin:6px 0;">${prof.bio}</div>
            <div style="font-size:9.5px; color:#94a3b8; margin-bottom:8px;">Подписчиков: <strong style="color:#fff;">${prof.followers.toLocaleString('ru-RU')}</strong></div>

            <div style="display:flex; gap:6px;">
              <button type="button" id="vl-yg-sub-btn" class="vl-app-btn" style="background:${prof.subscribed ? '#334155' : '#2563eb'};">
                ${prof.subscribed ? 'Вы подписаны' : 'Подписаться'}
              </button>
              <button type="button" id="vl-yg-dm-btn" class="vl-app-btn" style="background:#9333ea;">Написать</button>
            </div>
          </div>

          <div style="font-family:'Montserrat',sans-serif; font-size:9.5px; font-weight:800; color:#94a3b8; margin:6px 0;">ПУБЛИКАЦИИ (${authorPosts.length})</div>
          ${authorPosts.map((ap) => `
            <div class="vl-yg-card">
              ${ap.src ? `<img src="${ap.src}" style="width:100%; border-radius:8px; margin-bottom:5px;" />` : ''}
              <div style="font-weight:800; font-size:10px; color:#fff;">${ap.title || ''}</div>
              <div style="font-size:9.5px; color:#cbd5e1; margin-top:2px;">${ap.text}</div>
            </div>
          `).join('')}
        </div>
      `;

      root.querySelector('#vl-yg-back-feed').onclick = () => {
        this.viewingAuthorId = null;
        this.render();
      };

      root.querySelector('#vl-yg-sub-btn').onclick = () => {
        prof.subscribed = !prof.subscribed;
        prof.followers += prof.subscribed ? 1 : -1;
        this.renderAuthorProfileScreen(root, authorId);
      };

      root.querySelector('#vl-yg-dm-btn').onclick = () => {
        this.chatAuthorId = authorId;
        this.render();
      };
    },

    renderDirectChatScreen(root, authorId) {
      const prof = this.profiles[authorId];
      if (!prof) {
        this.chatAuthorId = null;
        this.render();
        return;
      }

      if (!this.directChats[authorId]) {
        this.directChats[authorId] = [
          { from: 'them', text: `Здравствуйте! На связи ${prof.name}. Напишите ваш вопрос.` },
        ];
      }
      const history = this.directChats[authorId];

      root.innerHTML = `
        <div class="vl-yg-top">
          <button type="button" id="vl-yg-dm-back" style="background:transparent; border:none; color:#38bdf8; font-family:'Montserrat',sans-serif; font-size:10px; font-weight:800; cursor:pointer;">← Назад</button>
          <span style="font-family:'Montserrat',sans-serif; font-size:10px; font-weight:800; color:#fff;">${prof.name}${prof.verified ? VERIFIED_SVG : ''}</span>
        </div>
        <div class="vl-yg-scroll" id="vl-yg-dm-box">
          ${history.map((m) => `
            <div style="margin-bottom:6px; text-align:${m.from === 'me' ? 'right' : 'left'};">
              <span style="display:inline-block; max-width:84%; padding:6px 9px; border-radius:10px; background:${m.from === 'me' ? '#9333ea' : '#1e293b'}; color:#fff; font-size:10px; line-height:1.3;">
                ${m.text}
              </span>
            </div>
          `).join('')}
        </div>
        <div style="padding:6px 8px; background:#0d1322; border-top:1px solid rgba(255,255,255,0.1); display:flex; gap:5px;">
          <input id="vl-yg-dm-inp" class="vl-app-input" placeholder="Сообщение..." />
          <button type="button" id="vl-yg-dm-send" class="vl-app-btn" style="width:54px; background:#9333ea;">Отпр.</button>
        </div>
      `;

      const box = root.querySelector('#vl-yg-dm-box');
      if (box) box.scrollTop = box.scrollHeight;

      root.querySelector('#vl-yg-dm-back').onclick = () => {
        this.chatAuthorId = null;
        this.render();
      };

      const sendDm = () => {
        const inp = root.querySelector('#vl-yg-dm-inp');
        const txt = (inp?.value || '').trim();
        if (!txt) return;
        history.push({ from: 'me', text: txt });
        this.saveState();
        this.renderDirectChatScreen(root, authorId);

        setTimeout(() => {
          const reply = this.generateAiReply(prof, txt);
          history.push({ from: 'them', text: reply });
          this.saveState();
          if (window.VLPhoneAudio) VLPhoneAudio.playSms();
          if (this.chatAuthorId === authorId) {
            this.renderDirectChatScreen(root, authorId);
          }
        }, 650);
      };

      root.querySelector('#vl-yg-dm-send').onclick = sendDm;
    },
    // Вкладка 2: Создание поста (с выбором публикации от лица организации, если игрок — лидер)
    getCreatePostHtml() {
      const p = window.VLCore?.player;
      const isLeader = Boolean(p && p.factionId && (p.isFactionLeader || Number(p.factionRank) >= 10));
      const galItems = window.VLPhoneGallery ? VLPhoneGallery.getItems() : [];

      return `
        <div class="vl-yg-card">
          <div style="font-family:'Montserrat',sans-serif; font-size:10px; font-weight:800; color:#e879f9; margin-bottom:6px;">НОВАЯ ПУБЛИКАЦИЯ</div>

          ${isLeader ? `
            <div style="margin-bottom:6px;">
              <div style="font-size:9px; color:#94a3b8; margin-bottom:3px;">От чьего имени опубликовать:</div>
              <select id="vl-yg-post-as" class="vl-app-select">
                <option value="personal">От своего имени (${this.account.name})</option>
                <option value="faction">От лица организации (${p.factionName})</option>
              </select>
            </div>
          ` : ''}

          <input id="vl-yg-post-title" class="vl-app-input" placeholder="Название поста" style="margin-bottom:5px; font-weight:700;" />
          <textarea id="vl-yg-post-text" class="vl-app-textarea" rows="3" placeholder="Текст публикации..." style="margin-bottom:5px;"></textarea>
          <input id="vl-yg-post-tags" class="vl-app-input" placeholder="Хештеги (напр. #владивосток #новости)" style="margin-bottom:7px;" />

          <div style="font-size:9px; color:#38bdf8; font-weight:700; margin-bottom:4px;">Выбрать фото или видео из Галереи:</div>
          ${galItems.length ? `
            <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:4px; max-height:110px; overflow-y:auto; margin-bottom:8px;">
              ${galItems.map((m) => `
                <div data-pick-media="${m.id}" style="aspect-ratio:3/4; border-radius:7px; overflow:hidden; border:2px solid ${this.selectedMediaId === m.id ? '#e879f9' : 'transparent'}; cursor:pointer; background:#020408;">
                  ${m.type === 'video'
                    ? `<video src="${m.src}" muted style="width:100%; height:100%; object-fit:cover;"></video>`
                    : `<img src="${m.src}" style="width:100%; height:100%; object-fit:cover;" />`
                  }
                </div>
              `).join('')}
            </div>
          ` : `
            <div style="font-size:9px; color:#64748b; margin-bottom:8px;">Галерея пуста — можно опубликовать пост без фото или снять кадр на Камеру.</div>
          `}

          <button type="button" id="vl-yg-publish-btn" class="vl-app-btn" style="background:linear-gradient(135deg, #d946ef, #7e22ce);">Опубликовать</button>
        </div>
      `;
    },

    // Вкладка 3: О себе (смена аватарки, имени, описания и сетка своих постов)
    getMyProfileHtml() {
      const p = window.VLCore?.player;
      const myPosts = this.posts.filter((item) => item.authorId === 'me');
      const galPhotos = (window.VLPhoneGallery ? VLPhoneGallery.getItems() : []).filter((m) => m.type === 'photo');

      return `
        <div class="vl-yg-card" style="text-align:center;">
          <div class="vl-yg-ava" style="width:52px; height:52px; margin:0 auto 6px;">
            <img src="${this.account.avatar}" />
          </div>
          <div style="font-family:'Montserrat',sans-serif; font-size:12px; font-weight:900; color:#fff;">
            ${this.account.name}${p?.isVerifiedYougram ? VERIFIED_SVG : ''}
          </div>
          <div style="font-size:9px; color:#e879f9; font-weight:700; margin-top:2px;">${p?.factionName || 'Житель Владивостока'}</div>
          <div style="font-size:9.5px; color:#cbd5e1; margin:5px 0 8px;">${this.account.bio}</div>

          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:4px; padding:6px 0; border-top:1px solid rgba(255,255,255,0.08); border-bottom:1px solid rgba(255,255,255,0.08); margin-bottom:8px;">
            <div><strong style="color:#fff;">${myPosts.length}</strong><div style="font-size:8px; color:#94a3b8;">Постов</div></div>
            <div><strong style="color:#fff;">${this.account.followers}</strong><div style="font-size:8px; color:#94a3b8;">Подписчиков</div></div>
            <div><strong style="color:#fff;">${Object.values(this.profiles).filter((pr) => pr.subscribed).length}</strong><div style="font-size:8px; color:#94a3b8;">Подписок</div></div>
          </div>

          <div style="text-align:left; font-size:9px; color:#94a3b8; margin-bottom:3px;">Сменить аватарку:</div>
          <div class="vl-yg-ava-grid">
            ${PRESET_AVATARS.map((av) => `
              <div class="vl-yg-ava-pick ${this.account.avatar === av ? 'selected' : ''}" data-change-ava="${av}">
                <img src="${av}" style="width:100%; height:100%; object-fit:cover;" />
              </div>
            `).join('')}
            ${galPhotos.slice(0, 5).map((gp) => `
              <div class="vl-yg-ava-pick ${this.account.avatar === gp.src ? 'selected' : ''}" data-change-ava="${gp.src}">
                <img src="${gp.src}" style="width:100%; height:100%; object-fit:cover;" />
              </div>
            `).join('')}
          </div>

          <input id="vl-edit-name" class="vl-app-input" value="${this.account.name}" placeholder="Имя в Yougram" style="margin:5px 0;" />
          <textarea id="vl-edit-bio" class="vl-app-textarea" rows="2" placeholder="О себе..." style="margin-bottom:6px;">${this.account.bio}</textarea>
          <button type="button" id="vl-save-profile" class="vl-app-btn" style="background:#7e22ce;">Сохранить изменения</button>
        </div>

        <div style="font-family:'Montserrat',sans-serif; font-size:9.5px; font-weight:800; color:#94a3b8; margin:6px 0;">МОИ ПУБЛИКАЦИИ</div>
        ${myPosts.map((mp) => `
          <div class="vl-yg-card" style="display:flex; justify-content:space-between; align-items:center;">
            <div style="max-width:78%;">
              <div style="font-size:10px; font-weight:800; color:#fff;">${mp.title || 'Без названия'}</div>
              <div style="font-size:9px; color:#94a3b8; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${mp.text}</div>
            </div>
            <button type="button" data-del-mypost="${mp.id}" class="vl-app-btn" style="width:28px; padding:4px 0; background:#dc2626;">✕</button>
          </div>
        `).join('')}
      `;
    },

    bindMainHandlers(root) {
      root.querySelectorAll('[data-open-author]').forEach((el) => {
        el.onclick = () => {
          this.viewingAuthorId = el.dataset.openAuthor;
          this.render();
        };
      });

      root.querySelectorAll('[data-like]').forEach((btn) => {
        btn.onclick = () => {
          const post = this.posts.find((p) => p.id === btn.dataset.like);
          if (!post) return;
          post.liked = !post.liked;
          post.likes += post.liked ? 1 : -1;
          this.saveState();
          this.render();
        };
      });

      root.querySelectorAll('[data-comm-btn]').forEach((btn) => {
        btn.onclick = () => {
          const id = btn.dataset.commBtn;
          this.openCommentsPostId = this.openCommentsPostId === id ? null : id;
          this.render();
        };
      });

      root.querySelectorAll('[data-comm-send]').forEach((btn) => {
        btn.onclick = () => {
          const id = btn.dataset.commSend;
          const inp = root.querySelector(`[data-comm-inp="${id}"]`);
          const txt = (inp?.value || '').trim();
          const post = this.posts.find((p) => p.id === id);
          if (!txt || !post) return;
          post.comments.push({ author: this.account.name, text: txt });
          this.saveState();
          this.render();
        };
      });

      root.querySelectorAll('[data-pick-media]').forEach((card) => {
        card.onclick = () => {
          this.selectedMediaId = this.selectedMediaId === card.dataset.pickMedia ? null : card.dataset.pickMedia;
          this.render();
        };
      });

      const pubBtn = root.querySelector('#vl-yg-publish-btn');
      if (pubBtn) {
        pubBtn.onclick = () => {
          const title = (root.querySelector('#vl-yg-post-title')?.value || '').trim();
          const text = (root.querySelector('#vl-yg-post-text')?.value || '').trim();
          const hashtags = (root.querySelector('#vl-yg-post-tags')?.value || '').trim();
          const postAs = root.querySelector('#vl-yg-post-as')?.value || 'personal';
          const galItems = window.VLPhoneGallery ? VLPhoneGallery.getItems() : [];
          const media = galItems.find((m) => m.id === this.selectedMediaId) || null;

          if (!title && !text && !media) return;

          const p = window.VLCore?.player;
          const isOrgPost = postAs === 'faction' && p && p.factionName;

          this.posts.unshift({
            id: 'my_' + Date.now(),
            authorId: isOrgPost ? (p.factionId || 'me') : 'me',
            authorName: isOrgPost ? p.factionName : this.account.name,
            authorAvatar: isOrgPost ? createSvgAvatar('#2563eb', '#1e3a8a', p.factionName.slice(0, 3).toUpperCase()) : this.account.avatar,
            verified: Boolean(isOrgPost || p?.isVerifiedYougram),
            title,
            text: text || 'Новая запись в Yougram',
            hashtags,
            type: media ? media.type : 'text',
            src: media ? media.src : null,
            likes: 1,
            liked: true,
            comments: [],
          });

          this.selectedMediaId = null;
          this.tab = 'feed';
          this.saveState();
          this.render();
        };
      }

      root.querySelectorAll('[data-change-ava]').forEach((el) => {
        el.onclick = () => {
          this.account.avatar = el.dataset.changeAva;
          this.saveState();
          this.render();
        };
      });

      const saveProfBtn = root.querySelector('#vl-save-profile');
      if (saveProfBtn) {
        saveProfBtn.onclick = () => {
          const newName = (root.querySelector('#vl-edit-name')?.value || '').trim();
          const newBio = (root.querySelector('#vl-edit-bio')?.value || '').trim();
          if (newName) this.account.name = newName;
          if (newBio) this.account.bio = newBio;
          this.saveState();
          this.render();
        };
      }

      root.querySelectorAll('[data-del-mypost]').forEach((btn) => {
        btn.onclick = () => {
          this.posts = this.posts.filter((p) => p.id !== btn.dataset.delMypost);
          this.saveState();
          this.render();
        };
      });
    },
    triggerIncomingCall(callerName) {
      if (window.VLPhone && !VLPhone.isOpen) {
        VLPhone.open();
      }
      if (window.VLPhoneAudio) {
        VLPhoneAudio.playRingtone();
      }

      const screen = document.getElementById('vl-phone-screen');
      if (!screen) return;

      document.getElementById('vl-incall-overlay')?.remove();
      const overlay = document.createElement('div');
      overlay.className = 'vl-incall-overlay';
      overlay.id = 'vl-incall-overlay';
      overlay.innerHTML = `
        <div>
          <div style="font-size:9.5px; color:#38bdf8; font-weight:800; letter-spacing:0.6px; text-transform:uppercase;">Входящий вызов</div>
          <div style="font-family:'Montserrat',sans-serif; font-size:15px; font-weight:900; margin-top:4px;">${callerName}</div>
          <div id="vl-incall-state" style="font-size:10px; color:#94a3b8; margin-top:3px;">Мобильный • Приморский край</div>
        </div>
        <div class="vl-incall-pulse">${callerName.charAt(0)}</div>
        <div style="display:flex; gap:14px; width:100%;">
          <button type="button" id="vl-incall-accept" class="vl-app-btn" style="background:#16a34a; padding:10px 0;">Ответить</button>
          <button type="button" id="vl-incall-decline" class="vl-app-btn" style="background:#dc2626; padding:10px 0;">Сбросить</button>
        </div>
      `;
      screen.appendChild(overlay);

      document.getElementById('vl-incall-accept').onclick = () => {
        if (window.VLPhoneAudio) VLPhoneAudio.stop();
        document.getElementById('vl-incall-state').textContent = 'Разговор идёт...';
        document.getElementById('vl-incall-accept').style.display = 'none';
      };

      document.getElementById('vl-incall-decline').onclick = () => {
        if (window.VLPhoneAudio) VLPhoneAudio.stop();
        overlay.remove();
      };
    },

    registerTestCommands() {
      if (!window.VLCommands) return;

      const handleCallCmd = (args, chat) => {
        const caller = args.length ? args.join(' ') : 'Виктор Громов';
        this.triggerIncomingCall(caller);
        chat.addMessage(`[Телефон] Тестовый входящий вызов от ${caller} (${window.VLPhoneAudio?.ringtone || 'ringtone1'}.mp3).`, '#38BDF8');
      };

      const handleSmsCmd = (args, chat) => {
        const text = args.length ? args.join(' ') : 'Привет! Проверка звука входящего СМС.';
        if (window.VLPhoneApps && Array.isArray(VLPhoneApps.smsThreads)) {
          let thread = VLPhoneApps.smsThreads.find((t) => t.id === 'test_sms_thread');
          if (!thread) {
            thread = { id: 'test_sms_thread', sender: 'Виктор Громов', messages: [] };
            VLPhoneApps.smsThreads.unshift(thread);
          }
          thread.messages.push({ from: 'them', text });
          VLPhoneApps.activeSmsId = 'test_sms_thread';
        }
        if (window.VLPhoneAudio) {
          VLPhoneAudio.playSms();
        }
        chat.addMessage(`[СМС] Входящее СМС от Виктор Громов (${window.VLPhoneAudio?.smsTone || 'sms1'}.mp3).`, '#38BDF8');
      };

      VLCommands.register('/testcall', '[имя]', 'Тестовый входящий звонок на телефон', handleCallCmd);
      VLCommands.register('/звонок', '[имя]', 'Тестовый входящий звонок на телефон', handleCallCmd);
      VLCommands.register('/testsms', '[текст]', 'Тестовое входящее СМС со звуком', handleSmsCmd);
      VLCommands.register('/смс', '[текст]', 'Тестовое входящее СМС со звуком', handleSmsCmd);
    },

    patchPlayerRenameFeature() {
      if (!window.VLPhoneApps || typeof VLPhoneApps.renderPlayerApp !== 'function') {
        setTimeout(() => this.patchPlayerRenameFeature(), 150);
        return;
      }

      const origRenderPlayer = VLPhoneApps.renderPlayerApp.bind(VLPhoneApps);
      VLPhoneApps.renderPlayerApp = function () {
        origRenderPlayer();
        const body = document.getElementById('vl-app-body');
        if (!body || document.getElementById('vl-pl-rename-box')) return;

        const box = document.createElement('div');
        box.className = 'vl-app-card';
        box.id = 'vl-pl-rename-box';
        box.innerHTML = `
          <div style="font-weight:700; margin-bottom:5px;">Переименовать текущий трек</div>
          <div style="display:flex; gap:5px;">
            <input id="vl-pl-rename-inp" class="vl-app-input" value="${this.playlist[this.trackIdx]?.title || ''}" />
            <button type="button" id="vl-pl-rename-btn" class="vl-app-btn" style="width:52px; background:#0284c7;">ОК</button>
          </div>
        `;
        body.appendChild(box);

        document.getElementById('vl-pl-rename-btn').onclick = () => {
          const newName = (document.getElementById('vl-pl-rename-inp').value || '').trim();
          if (!newName || !this.playlist[this.trackIdx]) return;
          this.playlist[this.trackIdx].title = newName;
          const titleEl = document.getElementById('vl-pl-title');
          if (titleEl) titleEl.textContent = newName;
        };
      };
    },

    bindEvents() {
      if (window.VLBus) {
        VLBus.on('phone:open_yougram', () => this.openApp());
      }
      document.getElementById('vl-phone-home-btn')?.addEventListener('click', () => {
        if (window.VLPhoneAudio) VLPhoneAudio.stop();
        document.getElementById('vl-incall-overlay')?.remove();
      });
      document.getElementById('vl-phone-btn-power')?.addEventListener('click', () => {
        if (window.VLPhoneAudio) VLPhoneAudio.stop();
        document.getElementById('vl-incall-overlay')?.remove();
      });
    },
  };

  window.VLYougram = VLYougram;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLYougram.init());
  } else {
    VLYougram.init();
  }
})();
