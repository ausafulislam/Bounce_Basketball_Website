(function () {
  document.documentElement.classList.add("js-enabled");

  var menuButton = document.getElementById("mobile-menu-btn");
  var mobileMenu = document.getElementById("mobile-menu");

  if (menuButton && mobileMenu) {
    var setMenuState = function (isOpen) {
      mobileMenu.hidden = !isOpen;
      menuButton.classList.toggle("is-open", isOpen);
      menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
      menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    };

    menuButton.addEventListener("click", function () {
      var isOpen = menuButton.getAttribute("aria-expanded") === "true";
      setMenuState(!isOpen);
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuState(false);
      });
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1024) {
        setMenuState(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMenuState(false);
      }
    });
  }

  var playButton = document.getElementById("hero-play-btn");
  var videoModal = document.getElementById("video-modal");
  var closeModalButton = document.getElementById("close-video-modal");
  var modalVideo = document.getElementById("modal-video");
  var lastFocusedElement = null;

  if (playButton && videoModal && closeModalButton && modalVideo) {
    var openModal = function () {
      lastFocusedElement = document.activeElement;
      videoModal.hidden = false;
      document.body.style.overflow = "hidden";
      modalVideo.pause();
      closeModalButton.focus();
    };

    var closeModal = function () {
      videoModal.hidden = true;
      document.body.style.overflow = "";
      modalVideo.pause();
      modalVideo.currentTime = 0;

      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
    };

    playButton.addEventListener("click", openModal);
    closeModalButton.addEventListener("click", closeModal);

    videoModal.addEventListener("click", function (event) {
      if (event.target === videoModal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !videoModal.hidden) {
        closeModal();
      }
    });
  }

  var accordions = Array.prototype.slice.call(
    document.querySelectorAll('details[name="package-group"]')
  );

  var syncAccordion = function (accordion) {
    accordion.classList.toggle("is-open", accordion.open);
  };

  accordions.forEach(function (accordion) {
    syncAccordion(accordion);

    accordion.addEventListener("toggle", function () {
      syncAccordion(accordion);

      if (!accordion.open) {
        return;
      }

      accordions.forEach(function (otherAccordion) {
        if (otherAccordion !== accordion && otherAccordion.open) {
          otherAccordion.open = false;
          syncAccordion(otherAccordion);
        }
      });
    });
  });

  var revealElements = Array.prototype.slice.call(
    document.querySelectorAll(".reveal")
  );

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach(function (element) {
      element.classList.add("is-visible");
    });
    return;
  }

  var revealObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealElements.forEach(function (element) {
    revealObserver.observe(element);
  });
})();
