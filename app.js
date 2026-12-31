
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", function () {
    mainNav.classList.toggle("active");

    const isOpen = mainNav.classList.contains("active");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"
    );
  });

  // Close menu after selecting a link
  mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      mainNav.classList.remove("active");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-label", "মেনু খুলুন");
    });
  });
}

// Close menu when pressing Escape
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && mainNav && menuToggle) {
    mainNav.classList.remove("active");
    menuToggle.textContent = "☰";
  }
});
