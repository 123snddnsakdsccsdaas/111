const cursorGlow = document.querySelector(".cursor-glow");
const nav = document.querySelector(".site-nav");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

window.addEventListener("pointermove", (event) => {
  cursorGlow.style.setProperty("--x", `${event.clientX}px`);
  cursorGlow.style.setProperty("--y", `${event.clientY}px`);
});

menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  nav.classList.toggle("open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-45% 0px -48% 0px", threshold: 0 });

sections.forEach((section) => sectionObserver.observe(section));

document.querySelectorAll(".image-panel").forEach((panel) => {
  panel.addEventListener("mousemove", (event) => {
    const rect = panel.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    panel.style.setProperty("--mx", `${x}%`);
    panel.style.setProperty("--my", `${y}%`);
  });
});

const sunriseButton = document.querySelector("#sunriseBtn");
const sunriseSection = document.querySelector(".sunrise-moment");

sunriseButton.addEventListener("click", () => {
  sunriseSection.classList.add("awake");
  setTimeout(() => sunriseSection.classList.remove("awake"), 3200);
});

document.querySelectorAll(".image-panel").forEach((panel) => {
  const imageValue = panel.style.getPropertyValue("--panel-image");
  if (!imageValue) return;

  const url = imageValue.replace(/^url\(["']?/, "").replace(/["']?\)$/, "");
  const image = new Image();
  image.onerror = () => panel.classList.add("image-fallback");
  image.src = url;
});
