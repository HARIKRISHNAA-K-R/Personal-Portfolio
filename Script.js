// Check saved preference on load
window.addEventListener("DOMContentLoaded", () => {
  const savedMode = localStorage.getItem("darkMode");
  const isDark = savedMode === "enabled" || savedMode === null;

  if (isDark) {
    document.body.classList.add("dark-mode");
    document.getElementById("darkModeToggle").textContent = "🔆";
  } else {
    document.body.classList.remove("dark-mode");
    document.getElementById("darkModeToggle").textContent = "🌙";
  }
});

// Toggle menu visibility
function toggleMenu() {
  const menu = document.getElementById("nav-links");
  menu.classList.toggle("show");
}

// Toggle dark mode on button click
document.getElementById("darkModeToggle").addEventListener("click", function () {
  const body = document.body;
  const isDark = body.classList.toggle("dark-mode");

  // Update icon
  this.textContent = isDark ? "🔆" : "🌙";

  // Save preference
  localStorage.setItem("darkMode", isDark ? "enabled" : "disabled");
});

// Preloader
window.addEventListener("load", () => {
  document.getElementById("preloader").style.display = "none";
});
const texts = ["HARIKRISHNAA"];
let index = 0, charIndex = 0, isDeleting = false;

function typeEffect() {
  const el = document.getElementById("typewriter");
  if (!el) return;

  if (charIndex < texts[index].length && !isDeleting) {
    el.textContent += texts[index].charAt(charIndex++);
  } else if (isDeleting && charIndex > 0) {
    el.textContent = texts[index].substring(0, --charIndex);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) index = (index + 1) % texts.length;
    setTimeout(typeEffect, 500);
    return;
  }
  setTimeout(typeEffect, isDeleting ? 50 : 100);
}
window.addEventListener("DOMContentLoaded", typeEffect);