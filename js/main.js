
document.addEventListener("DOMContentLoaded", () => {

  /* =====================================
     ARTWORK DATA
     Add or edit paintings here.
  ===================================== */

  const artworks = [
    {
          image: "images/new-future-miika-heart.webp",
          title: "New Future",
          medium: "Watercolor on paper",
          dimensions: "29,7 × 42 cm",
          year: "2026",
          price: "180 €", // Add a price here, e.g. "150 €". Leave blank to hide it.
          status: "available"
        },
    {
          image: "images/the-veil-miika-heart.webp",
          title: "The Veil",
          medium: "Charcoal on paper",
          dimensions: "42 × 59.4 cm",
          year: "2019",
          price: "180 €",
          status: "available"
        },
    {
          image: "images/bond-miika-heart.webp",
          title: "Bond",
          medium: "Watercolor on paper",
          dimensions: "29,7 × 42 cm",
          year: "2026",
          price: "180 €", // Add a price here, e.g. "150 €". Leave blank to hide it.
          status: "available"
        },
    {
          image: "images/charcoal-figure-miika-heart.webp",
          title: "Charcoal Figure",
          medium: "Charcoal on paper",
          dimensions: "29,7 x 42 cm",
          year: "2021",
          price: "120 €",
          status: "available"
        },
    {
          image: "images/melancholia-miika-heart.webp",
          title: "Melancholia",
          medium: "Watercolor on paper",
          dimensions: "29,7 x 42 cm",
          year: "2025",
          price: "180 €",
          status: "available"
        },
    {
          image: "images/mother-miika-heart.webp",
          title: "Mother",
          medium: "Watercolor on paper",
          dimensions: "29,7 × 42 cm",
          year: "2025",
          status: "sold"
        },
    {
          image: "images/how-could-this-be-wrong-miika-heart.webp",
          title: "How Could This Be Wrong",
          medium: "Watercolor on paper",
          dimensions: "21 x 29,7 cm",
          year: "2019",
          price: "100 €",
          status: "available"
        },
    {
          image: "images/moment-in-time-miika-heart.webp",
          title: "Moment in time",
          medium: "Oil on canvas board",
          dimensions: "40 x 50 cm",
          year: "2025",
          price: "", // Add a price here, e.g. "150 €". Leave blank to hide it.
          status: "available"
        },
    {
          image: "images/That's-how-the-light-gets-in-miika-heart.webp",
          title: "That's How the Light Gets In",
          medium: "Watercolor on paper",
          dimensions: "29,7 × 42 cm",
          year: "2026",
          price: "180 €", // Add a price here, e.g. "150 €". Leave blank to hide it.
          status: "available"
        },
    {
          image: "images/i-have-no-name-miika-heart.webp",
          title: "I Have No Name",
          medium: "Colored pencils on paper",
          dimensions: "21 x 29,7 cm",
          year: "2025",
          price: "100 €",
          status: "available"
        },
    {
          image: "images/red-wolf-miika-heart.webp",
          title: "Red wolf",
          medium: "Watercolor on paper",
          dimensions: "14,8 x 21 cm",
          year: "2026",
          price: "90 €", // Add a price here, e.g. "150 €". Leave blank to hide it.
          status: "available"
        },
    {
          image: "images/self-portrait-miika-heart.webp",
          title: "Self-portrait",
          medium: "Oil on canvas board",
          dimensions: "24 x 30 cm",
          year: "2025",
          status: "not-for-sale"
        },
    {
          image: "images/perseverance-miika-heart.webp",
          title: "Perseverance",
          medium: "Watercolor on paper",
          dimensions: "29,7 x 42 cm",
          year: "2025",
          price: "140 €",
          status: "available"
        },
    {
          image: "images/father-miika-heart.webp",
          title: "Father",
          medium: "Watercolor on paper",
          dimensions: "29,7 x 42 cm",
          year: "2025",
          status: "not-for-sale"
        },
    {
          image: "images/in-memoriam-miika-heart.webp",
          title: "In memoriam",
          medium: "Watercolor on paper",
          dimensions: "21 × 29,7 cm",
          year: "2026",
          price: "160 €", // Add a price here, e.g. "150 €". Leave blank to hide it.
          status: "available"
        },
    {
          image: "images/hand-study-in-oils-miika-heart.webp",
          title: "Hand Study in Oils",
          medium: "Oil on canvas board",
          dimensions: "20 x 30 cm",
          year: "2025",
          status: "not-for-sale"
        },
    {
          image: "images/can't-go-back.-miika-heart.webp",
          title: "Can't Go Back",
          medium: "Watercolor on paper",
          dimensions: "29,7 × 42 cm",
          year: "2025",
          price: "180 €", // Add a price here, e.g. "150 €". Leave blank to hide it.
          status: "available"
        },
    {
          image: "images/the-weight-of-it-all-miika-heart.webp",
          title: "The Weight of It All",
          medium: "Watercolor on paper",
          dimensions: "24 × 32 cm",
          year: "2019",
          status: "sold"
        },
    {
          image: "images/summer-dress-miika-heart.webp",
          title: "Summer Dress",
          medium: "Watercolor on paper",
          dimensions: "29,7 x 42 cm",
          year: "2024",
          status: "not-for-sale"
        },
    {
          image: "images/listen-to-the-hummingbird-miika-heart.webp",
          title: "Listen to the hummingbird",
          medium: "Watercolor on paper",
          dimensions: "21 x 29,7 cm",
          year: "2022",
          price: "120 €", // Add a price here, e.g. "150 €". Leave blank to hide it.
          status: "available"
                                
        },
    {
          image: "images/hugo-miika-heart.webp",
          title: "Hugo",
          medium: "Watercolor on paper",
          dimensions: "29.7 x 42 cm",
          year: "2025",
          price: "120 €",
          status: "not-for-sale"
        },
    {
          image: "images/held-you-for-a-little-while-miika-heart.webp",
          title: "Held you for a little while",
          medium: "Watercolor on paper",
          dimensions: "21 x 29,7 cm",
          year: "2026",
          price: "120 €", // Add a price here, e.g. "150 €". Leave blank to hide it.
          status: "available"
        },
    {
          image: "images/nodame-cantabile-miika-heart.webp",
          title: "Nodame Cantabile",
          medium: "Watercolor on paper",
          dimensions: "29,7 x 42 cm",
          year: "2026",
          status: "not-for-sale"
        },
    {
          image: "images/forgotten-miika-heart.webp",
          title: "Forgotten",
          medium: "Watercolor on paper",
          dimensions: "29,7 x 42 cm",
          year: "2025",
          status: "sold"
        },
    {
          image: "images/fading-miika-heart.webp",
          title: "Fading",
          medium: "Oil on canvas board",
          dimensions: "30 x 40 cm",
          year: "2025",
          status: "not-for-sale"
        },
    {
          image: "images/solace-miika-heart.webp",
          title: "Solace",
          medium: "Watercolor on paper",
          dimensions: "21 x 29,7 cm",
          year: "2024",
          status: "sold"
        },
    {
          image: "images/watercolor-study-miika-heart.webp",
          title: "Watercolor Study",
          medium: "Watercolor on paper",
          dimensions: "14,8 x 21 cm",
          year: "2026",
          price: "80 €",
          status: "available"
        },
    {
          image: "images/we're-here-miika-heart.webp",
          title: "We're Here",
          medium: "Watercolor on paper",
          dimensions: "29,7 x 42 cm",
          year: "2025",
          price: "140 €",
          status: "available"
        },
    {
          image: "images/desolate-miika-heart.webp",
          title: "Desolate",
          medium: "Watercolor on paper",
          dimensions: "21 x 29,7 cm",
          year: "2025",
          price: "100 €",
          status: "available"
        },
    {
          image: "images/hidden-miika-heart.webp",
          title: "Hidden",
          medium: "Watercolor on paper",
          dimensions: "21 x 29,7 cm",
          year: "2020",
          price: "160 €",
          status: "available"
        },
    {
          image: "images/i-am-miika-heart.webp",
          title: "I Am",
          medium: "Watercolor on paper",
          dimensions: "29,7 x 42 cm",
          year: "2021",
          price: "160 €",
          status: "available"
        },
    {
          image: "images/what-transcends-dimensions-of-time-and-space-miika-heart.webp",
          title: "What Transcends Dimensions of Time and Space",
          medium: "Watercolor on paper",
          dimensions: "29,7 x 42 cm",
          year: "2025",
          status: "sold"
        }
  ];


  function translateMedium(medium) {
    if (document.documentElement.lang !== "fi") return medium;

    const translations = {
      "Watercolor on paper": "Vesiväri paperille",
      "Oil on canvas board": "Öljyväri kangaspahville",
      "Charcoal on paper": "Hiili paperille",
      "Colored pencils on paper": "Värikynä paperille"
    };

    return translations[medium] || medium;
  }

  /* =====================================
     GENERATE THE ARTWORK GALLERY
  ===================================== */

  const gallery = document.querySelector(".artwork-gallery");
  const galleryArtworks = document.body.dataset.galleryFilter === "available"
    ? artworks.filter(artwork => artwork.status === "available")
    : artworks;

  if (gallery) {

    gallery.replaceChildren();

    galleryArtworks.forEach((artwork, index) => {

      const figure = document.createElement("figure");
      figure.className = "artwork";
      figure.dataset.artworkIndex = String(index);
      figure.dataset.status = artwork.status || "not-for-sale";
      figure.id = "artwork-" + artwork.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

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
        medium.dataset.medium = artwork.medium;
        medium.textContent = translateMedium(artwork.medium);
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

      if (document.body.dataset.galleryFilter === "available" && artwork.status === "available" && artwork.price) {
        const price = document.createElement("p");
        price.className = "artwork-price";
        price.textContent = artwork.price;
        caption.appendChild(price);
      }

      if (artwork.status === "sold") {
        const status = document.createElement("span");
        status.className = "artwork-status";
        status.textContent = document.documentElement.lang === "fi" ? "MYYTY" : "SOLD";
        caption.appendChild(status);
      }

      figure.appendChild(image);

      if (artwork.status === "sold") {
        const soldBadge = document.createElement("span");
        soldBadge.className = "artwork-sold-badge";
        soldBadge.textContent = document.documentElement.lang === "fi" ? "MYYTY" : "SOLD";
        soldBadge.setAttribute("aria-label", document.documentElement.lang === "fi" ? "Myyty" : "Sold");
        figure.appendChild(soldBadge);
      }

      figure.appendChild(caption);
      gallery.appendChild(figure);

    });

  }


  /* =====================================
     FOUR-COLUMN MASONRY PLACEMENT
     The first four artworks form the first visual row.
     Later artworks fill the currently shortest column.
     Every gap is controlled by the same CSS gap value.
  ===================================== */

  if (gallery) {
    const items = Array.from(gallery.querySelectorAll(".artwork"));
    let lastGalleryWidth = 0;
    let resizeTimer;

    const waitForImages = Promise.all(items.map(item => {
      const image = item.querySelector("img");
      image.loading = "eager";

      if (image.complete) return Promise.resolve();

      return new Promise(resolve => {
        image.addEventListener("load", resolve, { once: true });
        image.addEventListener("error", resolve, { once: true });
      });
    }));

    function getColumnCount() {
      if (window.matchMedia("(max-width: 760px)").matches) return 2;
      if (window.matchMedia("(max-width: 1100px)").matches) return 3;
      return 4;
    }

    function buildMasonry() {
      const galleryWidth = gallery.clientWidth;
      if (!galleryWidth) return;

      lastGalleryWidth = galleryWidth;
      gallery.replaceChildren();

      const columns = Array.from({ length: getColumnCount() }, () => {
        const element = document.createElement("div");
        element.className = "artwork-column";
        gallery.appendChild(element);
        return element;
      });

      items.forEach((item, index) => {
        let targetColumn;

        // Place the first four paintings side by side.
        if (index < columns.length) {
          targetColumn = columns[index];
        } else {
          // Measure the real rendered column height, rather than estimating it.
          targetColumn = columns.reduce((shortest, column) =>
            column.getBoundingClientRect().height <
            shortest.getBoundingClientRect().height ? column : shortest
          );
        }

        targetColumn.appendChild(item);
      });
    }

    waitForImages.then(() => {
      buildMasonry();

      // Rebuild when the gallery width changes so proportions and columns
      // remain correct after resizing or rotating a device.
      window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          if (Math.abs(gallery.clientWidth - lastGalleryWidth) > 1) {
            buildMasonry();
          }
        }, 180);
      });
    });
  }


  /* =====================================
     ARTWORK LIGHTBOX / POP-OUT
  ===================================== */

  if (gallery) {
    let activeArtworkIndex = 0;
    let lastFocusedElement = null;

    const lightbox = document.createElement("div");
    lightbox.className = "artwork-lightbox";
    lightbox.setAttribute("aria-hidden", "true");
    lightbox.innerHTML = `
      <div class="lightbox-backdrop" data-lightbox-close></div>
      <section class="lightbox-dialog" role="dialog" aria-modal="true" aria-label="Artwork details">
        <button class="lightbox-close" type="button" aria-label="Close artwork details">&times;</button>
        <button class="lightbox-nav lightbox-previous" type="button" aria-label="Previous artwork">&#8592;</button>
        <div class="lightbox-image-wrap"><img class="lightbox-image" src="" alt=""></div>
        <div class="lightbox-details">
          <p class="lightbox-eyebrow">MIIKA HEART</p>
          <h2 class="lightbox-title"></h2>
          <p class="lightbox-medium"></p>
          <p class="lightbox-meta"></p>
          <p class="lightbox-price"></p>
          <a class="lightbox-status lightbox-available-link"></a>
        </div>
        <button class="lightbox-nav lightbox-next" type="button" aria-label="Next artwork">&#8594;</button>
      </section>
    `;
    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector(".lightbox-image");
    const lightboxTitle = lightbox.querySelector(".lightbox-title");
    const lightboxMedium = lightbox.querySelector(".lightbox-medium");
    const lightboxMeta = lightbox.querySelector(".lightbox-meta");
    const lightboxPrice = lightbox.querySelector(".lightbox-price");
    const lightboxStatus = lightbox.querySelector(".lightbox-status");
    const closeLightboxButton = lightbox.querySelector(".lightbox-close");
    const previousLightboxButton = lightbox.querySelector(".lightbox-previous");
    const nextLightboxButton = lightbox.querySelector(".lightbox-next");

    function showArtwork(index) {
      activeArtworkIndex = (index + galleryArtworks.length) % galleryArtworks.length;
      const artwork = galleryArtworks[activeArtworkIndex];

      lightboxImage.src = artwork.image;
      lightboxImage.alt = artwork.title;
      lightboxTitle.textContent = artwork.title;
      lightboxMedium.dataset.medium = artwork.medium || "";
      lightboxMedium.textContent = translateMedium(artwork.medium || "");
      lightboxMeta.textContent = [artwork.dimensions, artwork.year].filter(Boolean).join(" · ");
      lightboxPrice.textContent = document.body.dataset.galleryFilter === "available" && artwork.status === "available" ? (artwork.price || "") : "";
      lightboxStatus.textContent =
        artwork.status === "sold"
          ? (document.documentElement.lang === "fi" ? "MYYTY" : "SOLD")
          : artwork.status === "available"
            ? (document.documentElement.lang === "fi" ? "SAATAVILLA" : "AVAILABLE")
            : "";

      const availableLink = artwork.status === "available" && document.body.dataset.galleryFilter !== "available";
      lightboxStatus.classList.toggle("is-link", availableLink);
      lightboxStatus.removeAttribute("href");
      lightboxStatus.removeAttribute("aria-label");
      if (availableLink) {
        lightboxStatus.href = "available-works.html#artwork-" + artwork.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        lightboxStatus.setAttribute("aria-label", (document.documentElement.lang === "fi" ? "Siirry alkuperäisteokseen: " : "View original artwork: ") + artwork.title);
      }

      previousLightboxButton.disabled = galleryArtworks.length < 2;
      nextLightboxButton.disabled = galleryArtworks.length < 2;
    }

    function openLightbox(index) {
      lastFocusedElement = document.activeElement;
      showArtwork(index);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
      closeLightboxButton.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");
      lightboxImage.removeAttribute("src");
      if (lastFocusedElement) lastFocusedElement.focus();
    }

    gallery.addEventListener("click", event => {
      // Availability links navigate to the matching painting on the Originals page.
      if (event.target.closest(".artwork-available-link")) return;
      const figure = event.target.closest(".artwork");
      if (!figure) return;
      const index = Number(figure.dataset.artworkIndex);
      if (Number.isInteger(index)) openLightbox(index);
    });

    gallery.querySelectorAll(".artwork img").forEach(image => {
      image.tabIndex = 0;
      image.setAttribute("role", "button");
      image.setAttribute("aria-label", `View ${image.alt} artwork details`);
      image.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          image.closest(".artwork").click();
        }
      });
    });

    closeLightboxButton.addEventListener("click", closeLightbox);
    lightbox.querySelector("[data-lightbox-close]").addEventListener("click", closeLightbox);
    previousLightboxButton.addEventListener("click", () => showArtwork(activeArtworkIndex - 1));
    nextLightboxButton.addEventListener("click", () => showArtwork(activeArtworkIndex + 1));

    if (document.body.dataset.galleryFilter === "available" && window.location.hash.startsWith("#artwork-")) {
      const requestedId = window.location.hash.slice(1);
      const requestedFigure = Array.from(gallery.querySelectorAll(".artwork")).find(figure => figure.id === requestedId);
      if (requestedFigure) {
        const requestedIndex = Number(requestedFigure.dataset.artworkIndex);
        window.setTimeout(() => openLightbox(requestedIndex), 150);
      }
    }

    document.addEventListener("keydown", event => {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showArtwork(activeArtworkIndex - 1);
      if (event.key === "ArrowRight") showArtwork(activeArtworkIndex + 1);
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

    // Translate the MailerLite email field placeholder as well.
    document.querySelectorAll("[data-placeholder-en][data-placeholder-fi]").forEach(element => {
      element.placeholder = element.dataset["placeholder" + (language === "fi" ? "Fi" : "En")];
    });

    // Update artwork medium descriptions whenever the language changes.
    document.querySelectorAll(".artwork-medium, .lightbox-medium").forEach(element => {
      element.textContent = translateMedium(element.dataset.medium || "");
    });

    // Update artwork availability labels whenever the language changes.
    document.querySelectorAll(".artwork-sold-badge").forEach(element => {
      element.textContent = language === "fi" ? "MYYTY" : "SOLD";
      element.setAttribute("aria-label", language === "fi" ? "Myyty" : "Sold");
    });

    document.querySelectorAll(".artwork-status").forEach(element => {
      element.textContent = language === "fi" ? "MYYTY" : "SOLD";
    });

    if (languageButton) {
      languageButton.setAttribute(
        "aria-label",
        language === "en" ? "Switch to Finnish" : "Switch to English"
      );
    }

  }

  // Respect an explicit visitor choice; otherwise use the browser language.
  let savedLanguage = null;

  try {
    savedLanguage = localStorage.getItem("miikaheart-language-preference");
  } catch (error) {}

  const browserPrefersFinnish =
    (navigator.languages || [navigator.language || ""]).some(language =>
      language.toLowerCase().startsWith("fi")
    );

  setLanguage(savedLanguage || (browserPrefersFinnish ? "fi" : "en"));

  if (languageButton) {
    languageButton.addEventListener("click", () => {

      const newLanguage =
        document.documentElement.lang === "en" ? "fi" : "en";

      setLanguage(newLanguage);

      try {
        localStorage.setItem("miikaheart-language-preference", newLanguage);
      } catch (error) {}
    });
  }


  /* =====================================
     MOBILE MENU
  ===================================== */

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  const sidePanel = document.querySelector(".side-panel");
  const sidePanelBottom = document.querySelector(".side-panel-bottom");
  const mobileNavigation = window.matchMedia("(max-width: 760px)");

  function placeLanguageButton() {
    if (!languageButton || !sidePanel || !sidePanelBottom) return;

    if (mobileNavigation.matches) {
      sidePanel.appendChild(languageButton);
    } else {
      sidePanelBottom.appendChild(languageButton);
    }
  }

  placeLanguageButton();
  mobileNavigation.addEventListener("change", placeLanguageButton);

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

  if (!gallery || !viewport) {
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

    if (previousButton) previousButton.disabled = currentIndex === 0;

    if (nextButton) {
      nextButton.disabled = currentIndex === artworkItems.length - 1;
    }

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


  if (previousButton) {
    previousButton.addEventListener("click", () => {
      goToArtwork(currentIndex - 1);
    });
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      goToArtwork(currentIndex + 1);
    });
  }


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
