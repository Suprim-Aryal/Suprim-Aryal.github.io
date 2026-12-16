(function () {
  var root = document.documentElement;
  var themeToggle = document.getElementById("themeToggle");
  var themeText = document.getElementById("themeText");
  var menuToggle = document.getElementById("menuToggle");
  var mobileDrawer = document.getElementById("mobileDrawer");

  function syncThemeLabel() {
    if (!themeText) return;
    var current = root.getAttribute("data-theme") || "dark";
    themeText.textContent = current === "dark" ? "Light Mode" : "Dark Mode";
  }

  syncThemeLabel();

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") || "dark";
      var next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("suprim_portfolio_theme", next);
      } catch (e) {}
      syncThemeLabel();
    });
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", function () {
      var isOpen = mobileDrawer.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }
})();
