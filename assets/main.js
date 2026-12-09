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

/* 顶部导航高亮 */
const navLinks = Array.from(document.querySelectorAll(".topnav a"));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function setActive(section) {
  if (!section) return;
  const target = "#" + section.id;
  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === target);
  });
}

if (sections.length) {
  const topbar = document.querySelector(".topbar");
  let ticking = false;

  const update = () => {
    ticking = false;
    const bar = topbar ? topbar.offsetHeight : 64;
    const atTop = window.scrollY <= 24;
    const probe = window.scrollY + bar + Math.min(160, window.innerHeight * 0.18);
    const visible = sections.filter((section) => !section.hidden);
    let current = visible[0] || sections[0];
    if (!atTop) {
      for (const section of visible) {
        if (section.offsetTop <= probe) current = section;
      }
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;
      if (nearBottom && window.scrollY > 8) current = visible[visible.length - 1];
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

/* 布局：默认顺序，改这里可以改所有访客看到的初始顺序 */
const DEFAULT_LAYOUT = {
  order: ["about", "projects", "friends", "gallery", "site"],
  hidden: [],
};
const LAYOUT_KEY = "qr-layout-v1";
const LAYOUT_META = {
  about: "简介",
  projects: "项目",
  friends: "友链",
  gallery: "图片",
  site: "关于这个站",
};

const main = document.querySelector(".main");
const footer = document.querySelector(".footer");
const moduleSections = Array.from(document.querySelectorAll(".panel[data-module]"));
const layoutDialog = document.getElementById("layout-dialog");
const layoutList = document.getElementById("layout-list");
const layoutToggle = document.getElementById("layout-toggle");
const layoutReset = document.getElementById("layout-reset");
const layoutCopy = document.getElementById("layout-copy");

function normalizeLayout(value) {
  const ids = moduleSections.map((section) => section.dataset.module);
  const input = value && Array.isArray(value.order) ? value.order : [];
  const order = [];
  input.forEach((id) => {
    if (ids.includes(id) && !order.includes(id)) order.push(id);
  });
  ids.forEach((id) => {
    if (!order.includes(id)) order.push(id);
  });
  const hidden = (value && Array.isArray(value.hidden) ? value.hidden : []).filter(
    (id) => ids.includes(id)
  );
  return { order, hidden };
}

function readLayout() {
  try {
    return JSON.parse(localStorage.getItem(LAYOUT_KEY) || "null");
  } catch (error) {
    return null;
  }
}

function saveLayout(value) {
  try {
    localStorage.setItem(LAYOUT_KEY, JSON.stringify(value));
  } catch (error) {}
}

let layout = normalizeLayout(readLayout() || DEFAULT_LAYOUT);

function renderRows() {
  if (!layoutList) return;
  layoutList.replaceChildren();

  layout.order.forEach((id, index) => {
    const name = LAYOUT_META[id] || id;
    const row = document.createElement("li");
    row.className = "layout-row";
    row.dataset.id = id;

    const handle = document.createElement("span");
    handle.className = "layout-dot";
    handle.setAttribute("aria-hidden", "true");

    const label = document.createElement("span");
    label.className = "layout-name";
    label.textContent = name;

    const buttons = document.createElement("span");
    buttons.className = "layout-btns";

    const makeButton = (text, aria, handler, pressed) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "layout-move";
      button.textContent = text;
      button.setAttribute("aria-label", aria);
      if (typeof pressed === "boolean") {
        button.setAttribute("aria-pressed", String(pressed));
      }
      button.addEventListener("click", handler);
      return button;
    };

    const up = makeButton("↑", "上移 " + name, () => moveModule(id, -1));
    up.disabled = index === 0;

    const down = makeButton("↓", "下移 " + name, () => moveModule(id, 1));
    down.disabled = index === layout.order.length - 1;

    const hidden = layout.hidden.includes(id);
    const toggle = makeButton(
      hidden ? "显示" : "隐藏",
      (hidden ? "显示 " : "隐藏 ") + name,
      () => toggleModule(id),
      hidden
    );

    buttons.append(up, down, toggle);
    row.append(handle, label, buttons);
    layoutList.append(row);
  });
}

function moveModule(id, delta) {
  const index = layout.order.indexOf(id);
  const target = index + delta;
  if (index < 0 || target < 0 || target >= layout.order.length) return;
  const order = layout.order.slice();
  order.splice(index, 1);
  order.splice(target, 0, id);
  applyLayout({ order, hidden: layout.hidden });
}

function toggleModule(id) {
  const hidden = layout.hidden.includes(id)
    ? layout.hidden.filter((item) => item !== id)
    : layout.hidden.concat(id);
  applyLayout({ order: layout.order, hidden });
}

function applyLayout(next, persist = true) {
  layout = normalizeLayout(next);

  if (main && footer) {
    layout.order.forEach((id) => {
      const section = moduleSections.find((item) => item.dataset.module === id);
      if (section) main.insertBefore(section, footer);
    });
  }

  moduleSections.forEach((section) => {
    section.hidden = layout.hidden.includes(section.dataset.module);
  });

  moduleSections
    .filter((section) => !section.hidden)
    .forEach((section, index) => {
      const number = section.querySelector("h3 span");
      if (number) number.textContent = String(index + 1).padStart(2, "0");
    });

  moduleSections
    .filter((section) => section.hidden)
    .forEach((section) => {
      const number = section.querySelector("h3 span");
      if (number) number.textContent = "··";
    });

  navLinks.forEach((link) => {
    const id = (link.getAttribute("href") || "").slice(1);
    if (id && id !== "home") link.hidden = layout.hidden.includes(id);
  });

  if (persist) saveLayout(layout);
  renderRows();
  window.dispatchEvent(new Event("scroll"));
}

if (layoutToggle && layoutDialog) {
  layoutToggle.addEventListener("click", () => {
    renderRows();
    if (typeof layoutDialog.showModal === "function") layoutDialog.showModal();
  });
}

if (layoutReset) {
  layoutReset.addEventListener("click", () => applyLayout(DEFAULT_LAYOUT));
}

if (layoutCopy) {
  layoutCopy.addEventListener("click", async () => {
    const text = "const DEFAULT_LAYOUT = " + JSON.stringify(layout, null, 2) + ";";
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch (error) {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      try {
        copied = document.execCommand("copy");
      } catch (error) {}
      area.remove();
    }
    layoutCopy.textContent = copied ? "已复制" : "手动复制";
    if (!copied) {
      window.prompt("自动复制失败，请手动复制下面的配置：", text);
    }
    window.setTimeout(() => {
      layoutCopy.textContent = "复制配置";
    }, 1600);
  });
}

applyLayout(layout, false);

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
