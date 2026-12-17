
document.addEventListener("DOMContentLoaded", () => {

  /* =====================================
   ARTWORK DATA
===================================== */

const artworks = [
  {
    image: "images/can't-go-back.-miika-heart.webp",
    title: "Can't Go Back",
    medium: "Watercolor on paper",
    dimensions: "29,7 x 42 cm",
    year: "2025",
  },
  {
    image: "images/bond-miika-heart.webp",
    title: "Bond",
    medium: "Watercolor on paper",
    dimensions: "29,7 x 42 cm",
    year: "2026",
  }
    {
    image: "images/mother-miika-heart.webp",
    title: "Mother",
    medium: "Watercolor on paper",
    dimensions: "29,7 x 42 cm",
    year: "2025",
  }
  {
    image: "images/new-future-miika-heart.webp",
    title: "New future",
    medium: "Watercolor on paper",
    dimensions: "29,7 x 42 cm",
    year: "2026",
  }
  {
    image: "images/That's-how-the-light-gets-in-miika-heart.webp",
    title: "That's how the light gets in",
    medium: "Watercolor on paper",
    dimensions: "29,7 x 42 cm",
    year: "2026",
  }
    {
    image: "images/the-weight-of-it-all-miika-heart.webp",
    title: "The weight of it all",
    medium: "Watercolor on paper",
    dimensions: "24 x 32 cm",
    year: "2019",
  }
];

  /* =====================================
     LANGUAGE SWITCHING
  ===================================== */

  const languageButton = document.querySelector(".language-switch");

  function setLanguage(language) {

    document.documentElement.lang = language;

    document.querySelectorAll("[data-en][data-fi]").forEach(element => {
      element.innerHTML = element.dataset[language];
    });

    if (languageButton) {
      languageButton.setAttribute(
        "aria-label",
        language === "en" ? "Switch to Finnish" : "Switch to English"
      );
    }

    try {
      localStorage.setItem("miikaheart-language", language);
    } catch (error) {}
  }

  let savedLanguage = "en";

  try {
    savedLanguage =
      localStorage.getItem("miikaheart-language") || "en";
  } catch (error) {}

  setLanguage(savedLanguage);

  if (languageButton) {
    languageButton.addEventListener("click", () => {

      const newLanguage =
        document.documentElement.lang === "en" ? "fi" : "en";

      setLanguage(newLanguage);
    });
  }


  /* =====================================
     MOBILE MENU
  ===================================== */

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");

  if (menuButton && nav) {

    menuButton.addEventListener("click", () => {

      const isOpen = nav.classList.toggle("open");

      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "Close" : "Menu";
    });

    nav.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        nav.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "Menu";
      });
    });
  }


  /* =====================================
     COPYRIGHT YEAR
  ===================================== */

  document.querySelectorAll(".year").forEach(element => {
    element.textContent = new Date().getFullYear();
  });


  /* =====================================
     PORTFOLIO GALLERY
  ===================================== */

  const viewport = document.querySelector(".artwork-viewport");
  const gallery = document.querySelector(".artwork-gallery");

  if (!viewport || !gallery) return;

  const artworks = Array.from(
    gallery.querySelectorAll(".artwork")
  );

  const previousButton = document.querySelector(".gallery-prev");
  const nextButton = document.querySelector(".gallery-next");

  const currentDisplay = document.querySelector("#gallery-current");
  const totalDisplay = document.querySelector("#gallery-total");

  if (!artworks.length || !previousButton || !nextButton) return;

  let currentIndex = 0;

  if (totalDisplay) {
    totalDisplay.textContent =
      String(artworks.length).padStart(2, "0");
  }


  function updateGallery() {

    const isMobile = window.matchMedia("(max-width: 760px)").matches;

    if (isMobile) {
      gallery.style.transform = "none";
      return;
    }

    const artwork = artworks[currentIndex];

    const offset = artwork.offsetLeft;

    gallery.style.transform =
      `translate3d(${-offset}px, 0, 0)`;
  }


  function updateControls() {

    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === artworks.length - 1;

    if (currentDisplay) {
      currentDisplay.textContent =
        String(currentIndex + 1).padStart(2, "0");
    }
  }


  function goToArtwork(index) {

    const isMobile = window.matchMedia("(max-width: 760px)").matches;

    if (isMobile) return;

    currentIndex = Math.max(
      0,
      Math.min(index, artworks.length - 1)
    );

    updateGallery();
    updateControls();
  }


  previousButton.addEventListener("click", () => {
    goToArtwork(currentIndex - 1);
  });


  nextButton.addEventListener("click", () => {
    goToArtwork(currentIndex + 1);
  });


  /* Keyboard navigation */

  document.addEventListener("keydown", event => {

    if (window.matchMedia("(max-width: 760px)").matches) return;

    const target = event.target;

    if (
      target instanceof HTMLElement &&
      target.closest("input, textarea, select, button, a")
    ) {
      return;
    }

    if (event.key === "ArrowRight") {
      goToArtwork(currentIndex + 1);
    }

    if (event.key === "ArrowLeft") {
      goToArtwork(currentIndex - 1);
    }
  });


  /* Recalculate position when screen size changes */

  window.addEventListener("resize", () => {
    updateGallery();
  });


  /* Wait for images before positioning the gallery */

  const images = Array.from(gallery.querySelectorAll("img"));

  Promise.all(
    images.map(image => {

      if (image.complete) return Promise.resolve();

      return new Promise(resolve => {
        image.addEventListener("load", resolve, { once: true });
        image.addEventListener("error", resolve, { once: true });
      });
    })
  ).then(() => {
    updateGallery();
    updateControls();
  });


  updateControls();

});
