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
    const probe = window.scrollY + window.innerHeight * 0.32;
    let current = sections[0];
    for (const section of sections) {
      if (section.offsetTop <= probe) current = section;
    }
    const nearBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 8;
    if (nearBottom && window.scrollY > 8) current = sections[sections.length - 1];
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
