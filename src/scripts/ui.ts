// Homepage behaviour: mobile menu, header hairline, sticky call bar, city tabs.
// Every part is optional: without scripts the content is complete and visible.

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Mobile menu */
const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const menu = document.querySelector<HTMLElement>("[data-menu]");
if (toggle && menu) {
  const desktop = window.matchMedia("(min-width: 1024px)");
  const setOpen = (open: boolean) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
    document.documentElement.classList.toggle("menu-open", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  menu.querySelectorAll<HTMLAnchorElement>("a[href^='#']").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setOpen(false); toggle.focus(); }
  });
  desktop.addEventListener("change", () => setOpen(false));
}

/* Header hairline once the page scrolls */
const header = document.querySelector<HTMLElement>("[data-header]");
if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* Sticky call bar (< 768 px): after the first screen, hidden over #kontakty */
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const hero = document.getElementById("top");
const contacts = document.getElementById("kontakty");
if (bar && hero && contacts && "IntersectionObserver" in window) {
  let pastHero = false;
  let atContacts = false;
  const update = () => {
    const show = pastHero && !atContacts;
    bar.classList.toggle("is-shown", show);
    bar.toggleAttribute("inert", !show);
  };
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; update(); }, { threshold: 0 }).observe(hero);
  new IntersectionObserver(([e]) => { atContacts = e.isIntersecting || e.boundingClientRect.top < 0; update(); }, { threshold: 0 }).observe(contacts);
}

/* City tabs (ARIA tabs; without scripts all three cities are listed one after another) */
document.querySelectorAll<HTMLElement>("[data-tabs]").forEach((root) => {
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[role='tab']"));
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls") ?? ""));
  const line = root.querySelector<HTMLElement>("[data-tab-line]");
  root.classList.add("is-ready");
  const moveLine = (tab: HTMLElement) => {
    if (!line) return;
    line.style.setProperty("--x", `${tab.offsetLeft}px`);
    line.style.setProperty("--w", `${tab.offsetWidth}`);
  };
  const select = (i: number, focus = false) => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const p = panels[j];
      if (p) p.hidden = !on;
    });
    moveLine(tabs[i]);
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      const k = e.key;
      if (k === "ArrowRight" || k === "ArrowLeft" || k === "Home" || k === "End") {
        e.preventDefault();
        const n = k === "Home" ? 0 : k === "End" ? tabs.length - 1 : (i + (k === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        select(n, true);
      }
    });
  });
  select(0);
  window.addEventListener("resize", () => {
    const cur = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
    if (cur >= 0) moveLine(tabs[cur]);
  });
  if (reduce) root.classList.add("no-motion");
});
