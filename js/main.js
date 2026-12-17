
(() => {
  /* LANGUAGE SWITCHING */

  const languageButton = document.querySelector(".language-switch");

  function setLanguage(language) {
    document.documentElement.lang = language;

    document.querySelectorAll("[data-en][data-fi]").forEach((element) => {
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
    savedLanguage = localStorage.getItem("miikaheart-language") || "en";
  } catch (error) {}

  if (savedLanguage === "fi") {
    setLanguage("fi");
  }

  if (languageButton) {
    languageButton.addEventListener("click", () => {
      setLanguage(
        document.documentElement.lang === "en" ? "fi" : "en"
      );
    });
  }


  /* MOBILE MENU */

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");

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


  /* COPYRIGHT YEAR */

  document.querySelectorAll(".year").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });


  /* HORIZONTAL ARTWORK GALLERY */

  const gallery = document.querySelector(".artwork-gallery");

  if (!gallery) return;

  const artworks = Array.from(
    gallery.querySelectorAll(".artwork")
  );

  const previousButton = document.querySelector(".gallery-prev");
  const nextButton = document.querySelector(".gallery-next");
  const currentDisplay = document.querySelector("#gallery-current");
  const totalDisplay = document.querySelector("#gallery-total");

  let currentIndex = 0;

  if (totalDisplay) {
    totalDisplay.textContent = String(artworks.length).padStart(2, "0");
  }

  function updateCounter() {
    if (currentDisplay) {
      currentDisplay.textContent = String(currentIndex + 1).padStart(2, "0");
    }
  }

  function scrollToArtwork(index) {
    currentIndex = Math.max(0, Math.min(index, artworks.length - 1));

    const artwork = artworks[currentIndex];

    const galleryRect = gallery.getBoundingClientRect();
    const artworkRect = artwork.getBoundingClientRect();

    const targetPosition =
      gallery.scrollLeft + artworkRect.left - galleryRect.left;

    gallery.scrollTo({
      left: targetPosition,
      behavior: "smooth"
    });

    updateCounter();
  }

  function findClosestArtwork() {
    const galleryLeft = gallery.getBoundingClientRect().left;

    let closestIndex = 0;
    let closestDistance = Infinity;

    artworks.forEach((artwork, index) => {
      const distance = Math.abs(
        artwork.getBoundingClientRect().left - galleryLeft
      );

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    currentIndex = closestIndex;
    updateCounter();
  }

  if (previousButton) {
    previousButton.addEventListener("click", () => {
      scrollToArtwork(currentIndex - 1);
    });
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      scrollToArtwork(currentIndex + 1);
    });
  }

  gallery.addEventListener("scroll", () => {
    window.requestAnimationFrame(findClosestArtwork);
  });

  /* Keyboard navigation */

  document.addEventListener("keydown", (event) => {
    const target = event.target;

    if (
      target instanceof HTMLElement &&
      target.closest("input, textarea, select, button, a")
    ) {
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToArtwork(currentIndex + 1);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToArtwork(currentIndex - 1);
    }
  });

  updateCounter();

})();

/* =========================================
   PORTFOLIO — ONE-ARTWORK-AT-A-TIME NAVIGATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const viewport = document.querySelector(".artwork-viewport");
  const gallery = document.querySelector(".artwork-gallery");
  const artworks = Array.from(
    document.querySelectorAll(".artwork-gallery .artwork")
  );

  const previousButton = document.querySelector(".gallery-previous");
  const nextButton = document.querySelector(".gallery-next");

  if (!viewport || !gallery || !artworks.length ||
      !previousButton || !nextButton) return;

  let currentIndex = 0;

  function updateGallery(index) {
    currentIndex = Math.max(0, Math.min(index, artworks.length - 1));

    const target = artworks[currentIndex];

    viewport.scrollTo({
      left: target.offsetLeft - gallery.offsetLeft,
      behavior: "smooth"
    });

    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === artworks.length - 1;
  }

  previousButton.addEventListener("click", () => {
    updateGallery(currentIndex - 1);
  });

  nextButton.addEventListener("click", () => {
    updateGallery(currentIndex + 1);
  });

  document.addEventListener("keydown", (event) => {
    if (window.innerWidth <= 760) return;

    if (document.querySelector(".artwork-viewer.is-open")) return;

    if (event.key === "ArrowRight") {
      updateGallery(currentIndex + 1);
    }

    if (event.key === "ArrowLeft") {
      updateGallery(currentIndex - 1);
    }
  });

  updateGallery(0);
});
