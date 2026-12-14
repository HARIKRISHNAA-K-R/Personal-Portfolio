
// Check saved preference on load
window.addEventListener("DOMContentLoaded", () => {
  const savedMode = localStorage.getItem("darkMode");
  const isDark = savedMode === "enabled" || savedMode === null;

  if (isDark) {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }

  const darkModeToggle = document.getElementById("darkModeToggle");

  if (darkModeToggle) {
    darkModeToggle.textContent = isDark ? "🔆" : "🌙";
  }

  // VISITOR CONSENT
  const notice = document.getElementById("visitor-notice");
  const acceptButton = document.getElementById("accept-analytics");
  const declineButton = document.getElementById("decline-analytics");

  const consent = localStorage.getItem("analyticsConsent");

  if (notice) {
    if (consent === "accepted" || consent === "declined") {
      notice.style.display = "none";
    } else {
      notice.style.display = "block";
    }
  }

  if (acceptButton) {
    acceptButton.addEventListener("click", () => {
      localStorage.setItem("analyticsConsent", "accepted");
      if (notice) notice.style.display = "none";
    });
  }

  if (declineButton) {
    declineButton.addEventListener("click", () => {
      localStorage.setItem("analyticsConsent", "declined");
      if (notice) notice.style.display = "none";
    });
  }
});


// Toggle menu visibility
function toggleMenu() {
  const menu = document.getElementById("nav-links");

  if (menu) {
    menu.classList.toggle("show");
  }
}


// Toggle dark mode
const darkModeToggle = document.getElementById("darkModeToggle");

if (darkModeToggle) {
  darkModeToggle.addEventListener("click", function () {
    const isDark = document.body.classList.toggle("dark-mode");

    this.textContent = isDark ? "🔆" : "🌙";

    localStorage.setItem(
      "darkMode",
      isDark ? "enabled" : "disabled"
    );
  });
}


// Preloader
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");

  if (preloader) {
    preloader.style.display = "none";
  }
});


// Typing animation
const texts = ["HARIKRISHNAA"];
let index = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const el = document.getElementById("typewriter");

  if (!el) return;

  if (charIndex < texts[index].length && !isDeleting) {
    el.textContent += texts[index].charAt(charIndex++);
  } else if (isDeleting && charIndex > 0) {
    el.textContent = texts[index].substring(0, --charIndex);
  } else {
    isDeleting = !isDeleting;

    if (!isDeleting) {
      index = (index + 1) % texts.length;
    }

    setTimeout(typeEffect, 500);
    return;
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

window.addEventListener("DOMContentLoaded", typeEffect);
// Portfolio visitor analytics
fetch("/.netlify/functions/track", {
  method: "POST"
}).catch(error => {
  console.error("Analytics request failed:", error);
});
