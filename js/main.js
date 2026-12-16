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


document.addEventListener("DOMContentLoaded", () => {
  const artworks = Array.from(
    document.querySelectorAll(".artwork img")
  );

  if (!artworks.length) return;

  let currentIndex = 0;

  // Create the artwork viewer
  const viewer = document.createElement("div");
  viewer.className = "artwork-viewer";
  viewer.setAttribute("aria-hidden", "true");

  viewer.innerHTML = `
    <button class="viewer-close" aria-label="Close viewer">&times;</button>
    <button class="viewer-prev" aria-label="Previous artwork">&#10094;</button>
    <div class="viewer-content">
      <img class="viewer-image" src="" alt="">
      <p class="viewer-caption"></p>
    </div>
    <button class="viewer-next" aria-label="Next artwork">&#10095;</button>
  `;

  document.body.appendChild(viewer);

  const viewerImage = viewer.querySelector(".viewer-image");
  const caption = viewer.querySelector(".viewer-caption");
  const closeButton = viewer.querySelector(".viewer-close");
  const prevButton = viewer.querySelector(".viewer-prev");
  const nextButton = viewer.querySelector(".viewer-next");

  // Display an artwork
  function showArtwork(index) {
    currentIndex = (index + artworks.length) % artworks.length;

    const artwork = artworks[currentIndex];

    viewerImage.src = artwork.src;
    viewerImage.alt = artwork.alt;

    caption.textContent =
      artwork.dataset.title || artwork.alt || "";

  }

  // Open viewer
  function openViewer(index) {
    showArtwork(index);
    viewer.classList.add("is-open");
    viewer.setAttribute("aria-hidden", "false");
    document.body.classList.add("viewer-active");
    closeButton.focus();
  }

  // Close viewer
  function closeViewer() {
    viewer.classList.remove("is-open");
    viewer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("viewer-active");
  }

  // Artwork click events
  artworks.forEach((artwork, index) => {
    artwork.addEventListener("click", () => {
      openViewer(index);
    });

    artwork.style.cursor = "zoom-in";
  });

  // Navigation
  prevButton.addEventListener("click", () => {
    showArtwork(currentIndex - 1);
  });

  nextButton.addEventListener("click", () => {
    showArtwork(currentIndex + 1);
  });

  closeButton.addEventListener("click", closeViewer);

  // Close when clicking outside the artwork
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) {
      closeViewer();
    }
  });

  // Keyboard navigation
  document.addEventListener("keydown", (event) => {
    if (!viewer.classList.contains("is-open")) return;

    if (event.key === "Escape") closeViewer();
    if (event.key === "ArrowLeft") {
      showArtwork(currentIndex - 1);
    }
    if (event.key === "ArrowRight") {
      showArtwork(currentIndex + 1);
    }
  });
});

