(function () {
  /* Close functions for every navbar state; opening the bag runs them all. */
  var closeNavbars = [];

  var widget = document.getElementById("siteMenu");
  var toggle = document.getElementById("siteToggle");
  var toggleIcon = document.getElementById("siteToggleIcon");
  var searchIcon = document.getElementById("siteSearchIcon");
  var bookmarkIcon = document.getElementById("siteBookmarkIcon");
  var bagIcon = document.getElementById("siteBagIcon");
  var foldout = document.getElementById("siteFoldout");

  if (widget && toggle && toggleIcon && foldout) {
    var setOpen = function (isOpen) {
      foldout.hidden = !isOpen;
      widget.classList.toggle("is-open", isOpen);
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      toggleIcon.src = isOpen
        ? "assets/site/close-icon.svg"
        : "assets/site/menu-icon.svg";
      if (searchIcon) {
        searchIcon.src = isOpen
          ? "assets/site/search-icon-dark.svg"
          : "assets/site/search-icon.svg";
      }
      if (bookmarkIcon) {
        bookmarkIcon.src = isOpen
          ? "assets/site/bookmark-icon-dark.svg"
          : "assets/site/bookmark-icon.svg";
      }
      if (bagIcon) {
        bagIcon.src = isOpen
          ? "assets/site/bag-icon-dark.svg"
          : "assets/site/bag-icon.svg";
      }
    };

    toggle.addEventListener("click", function () {
      setOpen(foldout.hidden);
    });

    closeNavbars.push(function () {
      setOpen(false);
    });
  }

  var wideWidget = document.getElementById("siteNavbar");
  var wideToggle = document.getElementById("siteWideToggle");
  var wideToggleIcon = document.getElementById("siteWideToggleIcon");
  var wideObjects = document.getElementById("siteWideObjects");
  var wideFragrance = document.getElementById("siteWideFragrance");
  var wideAbout = document.getElementById("siteWideAbout");
  var wideWordmark = document.getElementById("siteWideWordmark");
  var wideBag = document.getElementById("siteWideBag");
  var wideSearchToggle = document.getElementById("siteWideSearchToggle");
  var wideSearchToggleIcon = document.getElementById("siteWideSearchToggleIcon");
  var wideSearchBar = document.getElementById("siteWideSearchBar");
  var wideSearchInput = document.getElementById("siteWideSearchInput");

  if (wideWidget && wideToggle && wideToggleIcon && wideObjects && wideFragrance && wideAbout) {
    var wideSearchActive = false;

    closeNavbars.push(function () {
      setWideOpen(false);
    });

    function setWideOpen(isOpen, isSearch) {
      wideSearchActive = isOpen && !!isSearch;

      wideObjects.hidden = !isOpen;
      wideFragrance.hidden = !isOpen;
      wideAbout.hidden = !isOpen || wideSearchActive;
      if (wideWordmark) {
        wideWordmark.hidden = isOpen;
      }
      if (wideBag) {
        wideBag.hidden = isOpen;
      }
      if (wideSearchBar) {
        wideSearchBar.hidden = !wideSearchActive;
      }
      if (wideSearchToggle) {
        wideSearchToggle.hidden = wideSearchActive;
        wideSearchToggle.setAttribute("aria-expanded", wideSearchActive ? "true" : "false");
      }

      wideWidget.classList.toggle("is-open", isOpen);
      wideWidget.classList.toggle("is-search", wideSearchActive);
      wideToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      wideToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      wideToggleIcon.src = isOpen
        ? "assets/site/close-icon.svg"
        : "assets/site/menu-icon.svg";
      if (wideSearchToggleIcon) {
        wideSearchToggleIcon.src = isOpen
          ? "assets/site/wide-search-icon-dark.svg"
          : "assets/site/wide-search-icon.svg";
      }

      if (wideSearchActive && wideSearchInput) {
        wideSearchInput.focus();
      }
    }

    wideToggle.addEventListener("click", function () {
      setWideOpen(wideObjects.hidden, false);
    });

    if (wideSearchToggle) {
      wideSearchToggle.addEventListener("click", function () {
        setWideOpen(true, !wideSearchActive);
      });
    }
  }

  var bagPanel = document.getElementById("siteBagPanel");
  var bagClose = document.getElementById("siteBagClose");
  var wideMobileBag = document.getElementById("siteWideMobileBag");
  var wideTabletBag = document.getElementById("siteWideTabletBag");

  if (bagPanel && bagClose) {
    function setBagOpen(isOpen) {
      if (isOpen) {
        closeNavbars.forEach(function (closeNavbar) {
          closeNavbar();
        });
      }
      bagPanel.hidden = !isOpen;
      // The navbars are hidden for as long as the bag is open (css/bag.css).
      document.body.classList.toggle("is-bag-open", isOpen);
    }

    [wideBag, wideMobileBag, wideTabletBag].forEach(function (bagToggleEl) {
      if (bagToggleEl) {
        bagToggleEl.addEventListener("click", function () {
          setBagOpen(bagPanel.hidden);
        });
      }
    });

    bagClose.addEventListener("click", function () {
      setBagOpen(false);
    });
  }

  var wideMobileWidget = document.getElementById("siteNavbarMobile");
  var wideMobileToggle = document.getElementById("siteWideMobileToggle");
  var wideMobileToggleIcon = document.getElementById("siteWideMobileToggleIcon");
  var wideMobileObjects = document.getElementById("siteWideMobileObjects");
  var wideMobileFragrance = document.getElementById("siteWideMobileFragrance");
  var wideMobileAbout = document.getElementById("siteWideMobileAbout");
  var wideMobileWordmark = document.getElementById("siteWideMobileWordmark");
  var wideMobileSearchToggle = document.getElementById("siteWideMobileSearchToggle");
  var wideMobileSearchToggleIcon = document.getElementById("siteWideMobileSearchToggleIcon");
  var wideMobileSearchBar = document.getElementById("siteWideMobileSearchBar");
  var wideMobileSearchInput = document.getElementById("siteWideMobileSearchInput");
  var wideMobileObjectsHeading = wideMobileObjects ? wideMobileObjects.querySelector(".site__wide-heading") : null;
  var wideMobileFragranceHeading = wideMobileFragrance ? wideMobileFragrance.querySelector(".site__wide-heading") : null;

  if (wideMobileWidget && wideMobileToggle && wideMobileToggleIcon && wideMobileObjects && wideMobileFragrance && wideMobileAbout) {
    var wideMobileSearchActive = false;

    closeNavbars.push(function () {
      setWideMobileOpen(false);
    });

    function setWideMobileOpen(isOpen, isSearch) {
      wideMobileSearchActive = isOpen && !!isSearch;

      wideMobileObjects.hidden = !isOpen;
      wideMobileFragrance.hidden = !isOpen;
      wideMobileAbout.hidden = !isOpen || wideMobileSearchActive;
      if (wideMobileWordmark) {
        wideMobileWordmark.hidden = isOpen;
      }
      if (wideMobileBag) {
        wideMobileBag.hidden = isOpen;
      }
      if (wideMobileSearchBar) {
        wideMobileSearchBar.hidden = !wideMobileSearchActive;
      }
      if (wideMobileObjectsHeading) {
        wideMobileObjectsHeading.textContent = wideMobileSearchActive ? "SUGGESTIONS" : "OBJECTS";
      }
      if (wideMobileFragranceHeading) {
        wideMobileFragranceHeading.textContent = wideMobileSearchActive ? "" : "FRAGRANCE";
      }
      if (wideMobileSearchToggle) {
        wideMobileSearchToggle.hidden = wideMobileSearchActive;
        wideMobileSearchToggle.setAttribute("aria-expanded", wideMobileSearchActive ? "true" : "false");
      }

      wideMobileWidget.classList.toggle("is-open", isOpen);
      wideMobileWidget.classList.toggle("is-search", wideMobileSearchActive);
      wideMobileToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      wideMobileToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      wideMobileToggleIcon.src = isOpen
        ? "assets/site/close-icon.svg"
        : "assets/site/menu-icon.svg";
      if (wideMobileSearchToggleIcon) {
        wideMobileSearchToggleIcon.src = isOpen
          ? "assets/site/wide-search-icon-dark.svg"
          : "assets/site/wide-search-icon.svg";
      }

      if (wideMobileSearchActive && wideMobileSearchInput) {
        wideMobileSearchInput.focus();
      }
    }

    wideMobileToggle.addEventListener("click", function () {
      setWideMobileOpen(wideMobileObjects.hidden, false);
    });

    if (wideMobileSearchToggle) {
      wideMobileSearchToggle.addEventListener("click", function () {
        setWideMobileOpen(true, !wideMobileSearchActive);
      });
    }
  }

  var wideTabletWidget = document.getElementById("siteNavbarTablet");
  var wideTabletToggle = document.getElementById("siteWideTabletToggle");
  var wideTabletToggleIcon = document.getElementById("siteWideTabletToggleIcon");
  var wideTabletObjects = document.getElementById("siteWideTabletObjects");
  var wideTabletFragrance = document.getElementById("siteWideTabletFragrance");
  var wideTabletAbout = document.getElementById("siteWideTabletAbout");
  var wideTabletWordmark = document.getElementById("siteWideTabletWordmark");
  var wideTabletBagCol = document.getElementById("siteWideTabletBagCol");
  var wideTabletSearchToggle = document.getElementById("siteWideTabletSearchToggle");
  var wideTabletSearchToggleIcon = document.getElementById("siteWideTabletSearchToggleIcon");
  var wideTabletSearchBar = document.getElementById("siteWideTabletSearchBar");
  var wideTabletSearchInput = document.getElementById("siteWideTabletSearchInput");
  var wideTabletObjectsHeading = wideTabletObjects ? wideTabletObjects.querySelector(".site__wide-heading") : null;
  var wideTabletFragranceHeading = wideTabletFragrance ? wideTabletFragrance.querySelector(".site__wide-heading") : null;

  if (wideTabletWidget && wideTabletToggle && wideTabletToggleIcon && wideTabletObjects && wideTabletFragrance && wideTabletAbout) {
    var wideTabletSearchActive = false;

    closeNavbars.push(function () {
      setWideTabletOpen(false);
    });

    function setWideTabletOpen(isOpen, isSearch) {
      wideTabletSearchActive = isOpen && !!isSearch;
      var isMobileSearch = wideTabletSearchActive && window.matchMedia("(max-width: 767px)").matches;

      wideTabletObjects.hidden = !isOpen;
      wideTabletFragrance.hidden = !isOpen;
      wideTabletAbout.hidden = !isOpen || wideTabletSearchActive;
      if (wideTabletWordmark) {
        wideTabletWordmark.hidden = isOpen;
      }
      if (wideTabletBagCol) {
        wideTabletBagCol.hidden = isOpen;
      }
      if (wideTabletSearchBar) {
        wideTabletSearchBar.hidden = !wideTabletSearchActive;
      }
      if (wideTabletObjectsHeading) {
        wideTabletObjectsHeading.textContent = isMobileSearch ? "SUGGESTIONS" : "OBJECTS";
      }
      if (wideTabletFragranceHeading) {
        wideTabletFragranceHeading.textContent = isMobileSearch ? "" : "FRAGRANCE";
      }
      if (wideTabletSearchToggle) {
        wideTabletSearchToggle.hidden = wideTabletSearchActive;
        wideTabletSearchToggle.setAttribute("aria-expanded", wideTabletSearchActive ? "true" : "false");
      }

      wideTabletWidget.classList.toggle("is-open", isOpen);
      wideTabletWidget.classList.toggle("is-search", wideTabletSearchActive);
      wideTabletToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      wideTabletToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      wideTabletToggleIcon.src = isOpen
        ? "assets/site/close-icon.svg"
        : "assets/site/menu-icon.svg";
      if (wideTabletSearchToggleIcon) {
        wideTabletSearchToggleIcon.src = isOpen
          ? "assets/site/wide-search-icon-dark.svg"
          : "assets/site/wide-search-icon.svg";
      }

      if (wideTabletSearchActive && wideTabletSearchInput) {
        wideTabletSearchInput.focus();
      }
    }

    wideTabletToggle.addEventListener("click", function () {
      setWideTabletOpen(wideTabletObjects.hidden, false);
    });

    if (wideTabletSearchToggle) {
      wideTabletSearchToggle.addEventListener("click", function () {
        setWideTabletOpen(true, !wideTabletSearchActive);
      });
    }
  }

  var footer = document.querySelector(".site-footer");

  if (footer && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      if (widget) {
        widget.classList.toggle("is-footer-visible", entries[0].isIntersecting);
      }
      if (wideWidget) {
        wideWidget.classList.toggle("is-footer-visible", entries[0].isIntersecting);
      }
      if (wideMobileWidget) {
        wideMobileWidget.classList.toggle("is-footer-visible", entries[0].isIntersecting);
      }
      if (wideTabletWidget) {
        wideTabletWidget.classList.toggle("is-footer-visible", entries[0].isIntersecting);
      }
    });
    observer.observe(footer);
  }

  function updateScrolled() {
    if (widget) {
      widget.classList.toggle("is-scrolled", window.scrollY > 0);
    }
  }

  window.addEventListener("scroll", updateScrolled, { passive: true });
  updateScrolled();

  var wideMenus = [wideWidget, wideTabletWidget, wideMobileWidget].filter(Boolean);

  if (wideMenus.length) {
    var lastIconScrollY = window.scrollY;
    var iconScrollTicking = false;

    function updateIconsVisibility() {
      var currentY = window.scrollY;
      var scrollingDown = currentY > lastIconScrollY;
      // Home keeps its icons visible on scroll; PLP/PDP hide them on scroll down.
      var isHome = !document.body.classList.contains("plp-page") && !document.body.classList.contains("pdp-page");
      var hideIcons = !isHome && scrollingDown && currentY > 40;

      wideMenus.forEach(function (el) {
        el.classList.toggle("is-icons-hidden", hideIcons);
      });

      lastIconScrollY = currentY;
      iconScrollTicking = false;
    }

    window.addEventListener("scroll", function () {
      if (!iconScrollTicking) {
        window.requestAnimationFrame(updateIconsVisibility);
        iconScrollTicking = true;
      }
    }, { passive: true });
  }
})();

/* Hero logo: fades out as the page scrolls. It is fully visible at the top and
   gone once the page has scrolled a quarter of the hero's height. */
(function () {
  var logo = document.querySelector(".site__hero-logo");
  var hero = document.querySelector(".site__image");
  if (!logo || !hero) return;

  function updateHeroLogo() {
    var fadeDistance = Math.max(hero.offsetHeight * 0.25, 1);
    var progress = Math.min(Math.max(window.scrollY / fadeDistance, 0), 1);
    logo.style.opacity = String(1 - progress);
    // The navbar lockup fades in as this one fades out (css/site.css).
    document.body.style.setProperty("--hero-logo-progress", String(progress));
    // Home navbar icons turn black once the bar is past halfway (css/site.css).
    document.body.classList.toggle("is-home-solid", progress >= 0.5);
  }

  window.addEventListener("scroll", updateHeroLogo, { passive: true });
  window.addEventListener("resize", updateHeroLogo);
  updateHeroLogo();
})();

/* Home videos: make sure they autoplay. Muted + playsinline are set in the
   markup; this also sets the muted property, retries play() when the video is
   scrolled into view, and retries on the first touch if the browser blocked it
   (iOS Low Power Mode and some Safari settings do). */
(function () {
  var videos = document.querySelectorAll("video[autoplay]");
  if (!videos.length) return;

  videos.forEach(function (video) {
    video.muted = true;
    video.setAttribute("playsinline", "");

    var tryPlay = function () {
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    };

    tryPlay();

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) tryPlay();
          else video.pause();
        });
      }, { threshold: 0.25 });
      observer.observe(video);
    }

    var resume = function () {
      tryPlay();
      document.removeEventListener("touchstart", resume);
      document.removeEventListener("click", resume);
    };
    document.addEventListener("touchstart", resume, { passive: true });
    document.addEventListener("click", resume);
  });
})();
