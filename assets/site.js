/* ==========================================================================
   QR's Workshop — 站点脚本
   负责：配色切换、移动端菜单、滚动进场、终端打字、时钟。
   没有依赖，也不需要构建。
   ========================================================================== */
(() => {
  'use strict';

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);

  /* ---------- 配色 ---------- */
  const themeToggle = $('#theme-toggle');

  function applyTheme(theme, persist) {
    if (theme === 'light') {
      root.dataset.theme = 'light';
    } else {
      delete root.dataset.theme;
    }
    if (persist) {
      try { localStorage.setItem('qr-theme', theme); } catch (e) { /* 隐私模式下忽略 */ }
    }
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', theme === 'light' ? '切换到深色配色' : '切换到浅色配色');
      themeToggle.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
    }
  }

  if (themeToggle) {
    applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark', false);
    themeToggle.addEventListener('click', () => {
      applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light', true);
    });
  }

  /* ---------- 移动端菜单 ---------- */
  const header = $('.site-header');
  const navToggle = $('#nav-toggle');
  const nav = $('#nav');

  function closeNav() {
    if (!header || !navToggle) return;
    header.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-locked');
  }

  if (navToggle && header && nav) {
    navToggle.addEventListener('click', () => {
      const open = header.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('nav-locked', open);
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeNav();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeNav();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) closeNav();
    });
  }

  /* ---------- Wiki 分类过滤 ---------- */
  const wikiSide = $('.wiki-side');
  const docItems = Array.from(document.querySelectorAll('.doc-item[data-cat]'));

  if (wikiSide && docItems.length) {
    const emptyHint = $('#doc-empty');
    const catLinks = Array.from(wikiSide.querySelectorAll('a[href^="#"]'));
    const allLink = wikiSide.querySelector('a[href="/wiki/"]');

    const setActive = (link, active) => {
      if (!link) return;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    };

    const applyFilter = (cat) => {
      let shown = 0;
      docItems.forEach((item) => {
        const visible = cat === 'all' || item.dataset.cat === cat;
        item.hidden = !visible;
        if (visible) shown += 1;
      });
      if (emptyHint) emptyHint.hidden = shown > 0;
      setActive(allLink, cat === 'all');
      catLinks.forEach((link) => setActive(link, link.getAttribute('href') === '#' + cat));
    };

    wikiSide.addEventListener('click', (event) => {
      const link = event.target.closest('a');
      if (!link || !wikiSide.contains(link)) return;

      if (link === allLink) {
        event.preventDefault();
        applyFilter('all');
        history.replaceState(null, '', location.pathname);
        return;
      }

      if (!link.matches('a[href^="#"]')) return;
      event.preventDefault();
      const cat = link.getAttribute('href').slice(1);
      applyFilter(cat);
      history.replaceState(null, '', '#' + cat);
    });

    const initialCat = location.hash.slice(1);
    const knownCat = catLinks.some((link) => link.getAttribute('href') === '#' + initialCat);
    applyFilter(knownCat ? initialCat : 'all');

    window.addEventListener('hashchange', () => {
      const cat = location.hash.slice(1);
      const known = catLinks.some((link) => link.getAttribute('href') === '#' + cat);
      applyFilter(known ? cat : 'all');
    });
  }

  /* ---------- 页头滚动状态 ---------- */
  if (header) {
    const syncHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  /* ---------- 滚动进场 ---------- */
  const revealItems = Array.from(document.querySelectorAll('.reveal'));

  if (!('IntersectionObserver' in window) || reduceMotion) {
    revealItems.forEach((item) => item.classList.add('is-in'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealItems.forEach((item, index) => {
      item.style.setProperty('--d', `${Math.min(index * 70, 280)}ms`);
      observer.observe(item);
    });
  }

  /* ---------- 首页终端打字 ---------- */
  const terminal = $('#terminal');

  function typeTerminal(el) {
    const lines = Array.from(el.querySelectorAll('.term-line'));
    if (!lines.length) return;

    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const CMD_DELAY = [34, 62];

    el.classList.add('is-typing');
    lines.forEach((line) => { line.style.opacity = '0'; });

    (async () => {
      for (const line of lines) {
        line.style.opacity = '1';
        const cmd = line.querySelector('.cmd');

        if (!cmd) {
          await wait(230);
          continue;
        }

        const fullText = cmd.textContent;
        const caret = document.createElement('span');
        caret.className = 'term-caret';
        caret.setAttribute('aria-hidden', 'true');
        line.appendChild(caret);
        cmd.textContent = '';

        for (const char of Array.from(fullText)) {
          cmd.textContent += char;
          const [min, max] = CMD_DELAY;
          await wait(min + Math.random() * (max - min));
        }

        caret.remove();
        await wait(300);
      }
      el.classList.remove('is-typing');
    })();
  }

  if (terminal && !reduceMotion) {
    typeTerminal(terminal);
  }

  /* ---------- 页脚时钟 ---------- */
  const clock = $('#clock');
  if (clock) {
    const formatter = new Intl.DateTimeFormat('zh-CN', {
      timeZone: 'Asia/Shanghai',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const tick = () => { clock.textContent = formatter.format(new Date()); };
    tick();
    window.setInterval(tick, 30000);
  }

  /* ---------- 年份 ---------- */
  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
