const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme, persist) {
  root.dataset.theme = theme;
  if (persist) {
    try {
      localStorage.setItem("theme", theme);
    } catch (error) {}
  }
  if (themeMeta) {
    themeMeta.setAttribute("content", theme === "light" ? "#e9f2fa" : "#0a0f18");
  }
  if (themeToggle) {
    const label = theme === "light" ? "切换到深色主题" : "切换到浅色主题";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("title", label);
  }
}

if (themeToggle) {
  applyTheme(root.dataset.theme === "light" ? "light" : "dark", false);
  themeToggle.addEventListener("click", () => {
    applyTheme(root.dataset.theme === "light" ? "dark" : "light", true);
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const links = Array.from(document.querySelectorAll(".side-nav a"));
const sections = links
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function setActive(section) {
  if (!section) return;
  const target = "#" + section.id;
  links.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === target);
  });
}

if (sections.length && links.length) {
  let ticking = false;

  const update = () => {
    ticking = false;
    const atTop = window.scrollY <= 24;
    const probe = window.scrollY + Math.min(180, window.innerHeight * 0.22);
    let current = sections[0];
    if (!atTop) {
      for (const section of sections) {
        if (section.offsetTop <= probe) current = section;
      }
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;
      if (nearBottom && window.scrollY > 8) current = sections[sections.length - 1];
    }
    setActive(current);
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
}

/* 项目详情弹层 */
document.querySelectorAll(".card[data-dialog]").forEach((card) => {
  const open = () => {
    const dialog = document.getElementById(card.dataset.dialog);
    if (dialog && typeof dialog.showModal === "function") dialog.showModal();
  };
  card.addEventListener("click", open);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });
});

/* 图片大图 */
const lightbox = document.getElementById("lightbox");
if (lightbox) {
  const image = document.getElementById("lightbox-img");
  const caption = document.getElementById("lightbox-caption");
  document.querySelectorAll(".shot-open").forEach((button) => {
    button.addEventListener("click", () => {
      if (image) {
        image.src = button.dataset.image;
        image.alt = button.dataset.caption || "";
      }
      if (caption) caption.textContent = button.dataset.caption || "";
      if (typeof lightbox.showModal === "function") lightbox.showModal();
    });
  });
}

/* 关闭弹层：点 X、点“关上”、点背景都行，Esc 由浏览器处理 */
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.querySelectorAll("[data-close]").forEach((button) => {
    button.addEventListener("click", () => dialog.close());
  });
});
