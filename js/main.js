// ----- Mode sombre -----
const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");

function updateIcon() {
  toggle.textContent = root.dataset.theme === "dark" ? "☀️" : "🌙";
}
toggle.addEventListener("click", () => {
  const dark = root.dataset.theme !== "dark";
  if (dark) root.dataset.theme = "dark";
  else delete root.dataset.theme;
  localStorage.setItem("theme", dark ? "dark" : "light");
  updateIcon();
});
updateIcon();

// ----- Apparition au scroll -----
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ----- Le titre : chaque lettre s'épaissit quand la souris s'approche -----
const title = document.querySelector(".banner h1");
const MIN = 300, MAX = 900, RADIUS = 320;
title.innerHTML = [...title.textContent]
  .map((c) => `<span class="ch" aria-hidden="true">${c}</span>`)
  .join("");
const letters = [...title.querySelectorAll(".ch")];

window.addEventListener("pointermove", (e) => {
  letters.forEach((el) => {
    const r = el.getBoundingClientRect();
    const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
    const t = Math.max(0, 1 - d / RADIUS);
    el.style.setProperty("--w", Math.round(MIN + (MAX - MIN) * t * t));
  });
});
