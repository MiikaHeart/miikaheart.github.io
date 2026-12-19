
document.addEventListener("DOMContentLoaded", () => {

  /* =====================================
     ARTWORK DATA
     Add or edit paintings here.
  ===================================== */

  const artworks = [
    {
      image: "images/can't-go-back.-miika-heart.webp",
      title: "Can't Go Back",
      medium: "Watercolor on paper",
      dimensions: "29,7 × 42 cm",
      year: "2025",
      status: "not-for-sale"
    },
    {
      image: "images/bond-miika-heart.webp",
      title: "Bond",
      medium: "Watercolor on paper",
      dimensions: "29,7 × 42 cm",
      year: "2026",
      status: "not-for-sale"
    },
    {
      image: "images/mother-miika-heart.webp",
      title: "Mother",
      medium: "Watercolor on paper",
      dimensions: "29,7 × 42 cm",
      year: "2025",
      status: "not-for-sale"
    },
    {
      image: "images/new-future-miika-heart.webp",
      title: "New Future",
      medium: "Watercolor on paper",
      dimensions: "29,7 × 42 cm",
      year: "2026",
      status: "not-for-sale"
    },
    {
      image: "images/That's-how-the-light-gets-in-miika-heart.webp",
      title: "That's How the Light Gets In",
      medium: "Watercolor on paper",
      dimensions: "29,7 × 42 cm",
      year: "2026",
      status: "not-for-sale"
    },
    {
      image: "images/the-weight-of-it-all-miika-heart.webp",
      title: "The Weight of It All",
      medium: "Watercolor on paper",
      dimensions: "24 × 32 cm",
      year: "2019",
      status: "not-for-sale"
    }
  ];


  /* =====================================
     GENERATE THE ARTWORK GALLERY
  ===================================== */

  const gallery = document.querySelector(".artwork-gallery");

  if (gallery) {

    gallery.replaceChildren();

    artworks.forEach((artwork, index) => {

      const figure = document.createElement("figure");
      figure.className = "artwork";
      figure.dataset.status = artwork.status || "not-for-sale";

      const image = document.createElement("img");
      image.src = artwork.image;
      image.alt = artwork.title;
      image.loading = index === 0 ? "eager" : "lazy";
      image.decoding = "async";

      if (index === 0) {
        image.fetchPriority = "high";
      }

      const caption = document.createElement("figcaption");
      caption.className = "artwork-info";

      const title = document.createElement("h2");
      title.className = "artwork-title";
      title.textContent = artwork.title;

      caption.appendChild(title);

      if (artwork.medium) {
        const medium = document.createElement("p");
        medium.className = "artwork-medium";
        medium.textContent = artwork.medium;
        caption.appendChild(medium);
      }

      const details = [];

      if (artwork.dimensions) {
        details.push(artwork.dimensions);
      }

      if (artwork.year) {
        details.push(artwork.year);
      }

      if (details.length) {
        const meta = document.createElement("p");
        meta.className = "artwork-meta";
        meta.textContent = details.join(" · ");
        caption.appendChild(meta);
      }

      if (artwork.status === "sold") {
        const status = document.createElement("span");
        status.className = "artwork-status";
        status.textContent = "SOLD";
        caption.appendChild(status);
      }

      figure.appendChild(image);
      figure.appendChild(caption);
      gallery.appendChild(figure);

    });

  }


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
     PORTFOLIO GALLERY NAVIGATION
  ===================================== */

  const viewport = document.querySelector(".artwork-viewport");
  const previousButton = document.querySelector(".gallery-prev");
  const nextButton = document.querySelector(".gallery-next");

  if (!gallery || !viewport || !previousButton || !nextButton) {
    return;
  }

  const artworkItems = Array.from(
    gallery.querySelectorAll(".artwork")
  );

  if (!artworkItems.length) {
    return;
  }

  let currentIndex = 0;

  function updateGallery() {

    const isMobile = window.matchMedia("(max-width: 760px)").matches;

    if (isMobile) {
      gallery.style.transform = "none";
      return;
    }

    const currentArtwork = artworkItems[currentIndex];
    const offset = currentArtwork.offsetLeft;

    gallery.style.transform =
      `translate3d(${-offset}px, 0, 0)`;
  }


  function updateControls() {

    previousButton.disabled = currentIndex === 0;

    nextButton.disabled =
      currentIndex === artworkItems.length - 1;

  }


  function goToArtwork(index) {

    const isMobile = window.matchMedia("(max-width: 760px)").matches;

    if (isMobile) return;

    currentIndex = Math.max(
      0,
      Math.min(index, artworkItems.length - 1)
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

    if (window.matchMedia("(max-width: 760px)").matches) {
      return;
    }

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

  window.addEventListener("resize", updateGallery);


  /* Wait for images before positioning the gallery */

  const images = Array.from(gallery.querySelectorAll("img"));

  Promise.all(
    images.map(image => {

      if (image.complete) {
        return Promise.resolve();
      }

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
