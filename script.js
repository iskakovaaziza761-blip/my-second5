const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const topButton = document.getElementById("topButton");

// Мобильді мәзірді ашу және жабу
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Мәзір сілтемесін басқанда мәзір жабылады
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Бет төмен жылжығанда жоғарыға қайту батырмасын көрсету
window.addEventListener("scroll", () => {
  topButton.classList.toggle("visible", window.scrollY > 350);
});

topButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
