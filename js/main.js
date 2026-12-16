(() => {
  const languageButton = document.querySelector(".language-switch");
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");

  function setLanguage(language) {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-en][data-fi]").forEach((element) => {
      element.innerHTML = element.dataset[language];
    });
    if (languageButton) {
      languageButton.setAttribute("aria-label", language === "en" ? "Switch to Finnish" : "Switch to English");
    }
    try { localStorage.setItem("miikaheart-language", language); } catch (error) {}
  }

  let savedLanguage = "en";
  try { savedLanguage = localStorage.getItem("miikaheart-language") || "en"; } catch (error) {}
  if (savedLanguage === "fi") setLanguage("fi");

  if (languageButton) {
    languageButton.addEventListener("click", () => {
      setLanguage(document.documentElement.lang === "en" ? "fi" : "en");
    });
  }

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "Close" : "Menu";
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "Menu";
      });
    });
  }

  document.querySelectorAll(".year").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
})();
