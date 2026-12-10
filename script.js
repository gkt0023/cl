(() => {
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.scroll-progress span');
  const menuButton = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const onScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle('scrolled', scrollTop > 20);
    progressBar.style.width = `${height > 0 ? Math.min(100, scrollTop / height * 100) : 0}%`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  menuButton.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
  });
  mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mainNav.classList.contains('open')) {
      mainNav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', '打开菜单');
      menuButton.focus();
    }
  });

  const revealItems = document.querySelectorAll('.reveal');
  const revealAll = () => revealItems.forEach((item) => item.classList.add('visible'));
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach((item) => revealObserver.observe(item));
    window.setTimeout(revealAll, 6000);
  } else {
    revealAll();
  }

  const counters = document.querySelectorAll('[data-count]');
  const animateCounter = (element) => {
    const target = Number(element.dataset.count || 0);
    if (reducedMotion) { element.textContent = String(target); return; }
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
      const value = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - value, 3);
      element.textContent = Math.round(target * eased).toLocaleString('zh-CN');
      if (value < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { animateCounter(entry.target); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach((counter) => counterObserver.observe(counter));
  } else {
    counters.forEach(animateCounter);
  }

  const tabs = [...document.querySelectorAll('.showcase-tabs button')];
  const panels = document.querySelectorAll('.showcase-window');
  const activateTab = (tab) => {
    const name = tab.dataset.tab;
    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => panel.classList.toggle('active', panel.id === `panel-${name}`));
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      activateTab(tabs[next]);
      tabs[next].focus();
    });
  });

  const cursor = document.querySelector('.cursor-glow');
  if (cursor && window.matchMedia('(pointer: fine)').matches && !reducedMotion) {
    window.addEventListener('pointermove', (event) => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      cursor.style.opacity = '1';
    }, { passive: true });
    document.addEventListener('mouseleave', () => { cursor.style.opacity = '0'; });
  }

  const heroImage = document.querySelector('.hero-image img');
  if (heroImage && !reducedMotion) {
    window.addEventListener('scroll', () => {
      if (window.scrollY < window.innerHeight) heroImage.style.translate = `0 ${window.scrollY * 0.08}px`;
    }, { passive: true });
  }

  const dialog = document.getElementById('info-dialog');
  const dialogContent = document.getElementById('dialog-content');
  const dialogPages = {
    changelog: `
      <span class="eyebrow">RELEASE NOTES</span>
      <h2>CraftLaunch 0.1.0</h2>
      <p>第一个完整桌面版本，把下载、Mod、联机和专用服务器管理整合到一个轻快的界面中。</p>
      <h3>全新体验</h3>
      <ul><li>绿白主题界面、页面切换动画与全局任务进度</li><li>多版本下载、多实例独立运行与 Java 自动匹配</li><li>在线 Mod 搜索、中文详情、推荐与前置自动安装</li><li>局域网房间发现、RCON 控制台与中文指令指南</li></ul>
      <h3>专用服务器</h3>
      <ul><li>原版与 Fabric 服务端一键创建</li><li>实时在线人数、玩家名单与 4 秒自动刷新</li><li>踢人、封禁、解封、白名单、OP 与游戏模式</li><li>难度、天气、时间实时设置与世界自动备份</li><li>更多游戏设置：默认模式、极限、视距/模拟距离、结构、生物与动物生成、世界类型与边界</li><li>运行中即时游戏规则：死亡保留物品、锁定白天、生物破坏、立即重生、火焰蔓延</li></ul>
      <h3>多账号与数据隔离</h3>
      <ul><li>登录页支持多账号选择、注册新账号</li><li>找回密码：选择账号 + 管理员口令即可重置密码</li><li>每个登录账号的实例、服务器与存档彼此独立、互不可见</li><li>账号数据分目录存放于 <code>D:\\CraftLaunch\\users\\&lt;账号&gt;</code>，Minecraft 登录令牌同样按账号隔离</li></ul>
      <h3>离线 Mod 管理</h3>
      <ul><li>新增“导入本地 Mod”：选择 .jar/.zip 文件（支持多选）直接装进当前实例，无需联网</li><li>新增“已安装的 Mod”列表，可一键启用/禁用/删除，自动停用同 Mod 旧版本</li><li>页面直接显示当前实例的 mods 完整目录，打开 Mod 文件夹入口更醒目</li><li>断网时给出离线提示并推荐离线导入，重点精选 Mod 内置中文简介可离线查看</li></ul>
      <h3>内置小游戏</h3>
      <ul><li>2048、贪吃蛇、打砖块与扫雷直接内置启动器，全离线运行</li><li>成绩自动保存到 <code>D:\\CraftLaunch\\mini_games.json</code></li><li>课堂摸鱼模式：空闲自动切回开始页面，可配置时长</li><li>一键作业伪装层（Ctrl+Shift+D）与快速切回（Ctrl+Shift+H）</li><li>合法免费大作推荐：OpenRA、0 A.D.、Wesnoth、OpenTTD 等</li></ul>
      <h3>稳定性</h3>
      <ul><li>存档备份、回滚、实例复制与导入导出</li><li>启动失败诊断、环境检测与 Java 一键安装</li><li>默认数据目录统一迁移到 D:\\CraftLaunch</li><li>全新绿金暗色安装器，支持安装路径与快捷方式选择</li></ul>`,
    privacy: `
      <span class="eyebrow">PRIVACY</span>
      <h2>隐私说明</h2>
      <p>CraftLaunch 的本地账号、密码哈希、实例配置和游戏文件默认保存在 <code>D:\\CraftLaunch</code>，不会随 C 盘重置而丢失。每个登录账号的实例与服务器彼此独立，分别存放于 <code>D:\\CraftLaunch\\users\\&lt;账号&gt;</code>。小游戏成绩和摸鱼设置保存在 <code>mini_games.json</code>，不会上传。</p>
      <h3>我们不会上传什么</h3>
      <ul><li>不会上传你的启动器密码或明文账号凭据。</li><li>不会上传离线账号、世界存档或本地服务器配置。</li><li>内置小游戏完全本地运行，不会访问外部小游戏网站。</li><li>只有在你主动使用微软登录、在线 Mod 搜索或下载游戏资源时，才会连接对应服务。</li></ul>
      <h3>分享前请注意</h3>
      <p>分享软件文件夹时，不要附带 <code>D:\\CraftLaunch</code> 个人数据中的 <code>login.json</code>、<code>users\\&lt;账号&gt;\\account.dat</code> 与 <code>profile.json</code>，避免泄露登录信息或令牌。</p>
      <h3>第三方服务</h3>
      <p>Minecraft、Microsoft、Mojang、Modrinth 与 CurseForge 等名称和资源归其各自所有者。CraftLaunch 不是 Minecraft 官方产品。</p>`
  };
  document.querySelectorAll('[data-dialog]').forEach((link) => link.addEventListener('click', (event) => {
    event.preventDefault();
    const page = dialogPages[link.dataset.dialog];
    if (!page || !dialog) return;
    dialogContent.innerHTML = page;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }));
  const closeDialog = () => {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  };
  dialog.querySelector('.dialog-close').addEventListener('click', closeDialog);
  dialog.addEventListener('click', (event) => {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeDialog();
  });
})();
