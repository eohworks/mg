(function () {
  var widget = document.getElementById("hero2Menu");
  var toggle = document.getElementById("hero2Toggle");
  var toggleIcon = document.getElementById("hero2ToggleIcon");
  var searchIcon = document.getElementById("hero2SearchIcon");
  var bookmarkIcon = document.getElementById("hero2BookmarkIcon");
  var bagIcon = document.getElementById("hero2BagIcon");
  var foldout = document.getElementById("hero2Foldout");

  if (widget && toggle && toggleIcon && foldout) {
    var setOpen = function (isOpen) {
      foldout.hidden = !isOpen;
      widget.classList.toggle("is-open", isOpen);
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      toggleIcon.src = isOpen
        ? "assets/hero2/close-icon.svg"
        : "assets/hero2/menu-icon.svg";
      if (searchIcon) {
        searchIcon.src = isOpen
          ? "assets/hero2/search-icon-dark.svg"
          : "assets/hero2/search-icon.svg";
      }
      if (bookmarkIcon) {
        bookmarkIcon.src = isOpen
          ? "assets/hero2/bookmark-icon-dark.svg"
          : "assets/hero2/bookmark-icon.svg";
      }
      if (bagIcon) {
        bagIcon.src = isOpen
          ? "assets/hero2/bag-icon-dark.svg"
          : "assets/hero2/bag-icon.svg";
      }
    };

    toggle.addEventListener("click", function () {
      setOpen(foldout.hidden);
    });
  }

  var wideWidget = document.getElementById("hero2MenuWide");
  var wideToggle = document.getElementById("hero2WideToggle");
  var wideToggleIcon = document.getElementById("hero2WideToggleIcon");
  var wideObjects = document.getElementById("hero2WideObjects");
  var wideFragrance = document.getElementById("hero2WideFragrance");
  var wideAbout = document.getElementById("hero2WideAbout");
  var wideWordmark = document.getElementById("hero2WideWordmark");
  var wideBag = document.getElementById("hero2WideBag");
  var wideSearchToggle = document.getElementById("hero2WideSearchToggle");
  var wideSearchToggleIcon = document.getElementById("hero2WideSearchToggleIcon");
  var wideSearchBar = document.getElementById("hero2WideSearchBar");
  var wideSearchInput = document.getElementById("hero2WideSearchInput");

  if (wideWidget && wideToggle && wideToggleIcon && wideObjects && wideFragrance && wideAbout) {
    var wideSearchActive = false;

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
        ? "assets/hero2/close-icon.svg"
        : "assets/hero2/menu-icon.svg";
      if (wideSearchToggleIcon) {
        wideSearchToggleIcon.src = isOpen
          ? "assets/hero2/wide-search-icon-dark.svg"
          : "assets/hero2/wide-search-icon.svg";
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

  var bagPanel = document.getElementById("hero2BagPanel");
  var bagClose = document.getElementById("hero2BagClose");
  var wideMobileBag = document.getElementById("hero2WideMobileBag");
  var wideTabletBag = document.getElementById("hero2WideTabletBag");

  if (bagPanel && bagClose) {
    function setBagOpen(isOpen) {
      bagPanel.hidden = !isOpen;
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

  var wideMobileWidget = document.getElementById("hero2MenuWideMobile");
  var wideMobileToggle = document.getElementById("hero2WideMobileToggle");
  var wideMobileToggleIcon = document.getElementById("hero2WideMobileToggleIcon");
  var wideMobileObjects = document.getElementById("hero2WideMobileObjects");
  var wideMobileFragrance = document.getElementById("hero2WideMobileFragrance");
  var wideMobileAbout = document.getElementById("hero2WideMobileAbout");
  var wideMobileWordmark = document.getElementById("hero2WideMobileWordmark");
  var wideMobileSearchToggle = document.getElementById("hero2WideMobileSearchToggle");
  var wideMobileSearchToggleIcon = document.getElementById("hero2WideMobileSearchToggleIcon");
  var wideMobileSearchBar = document.getElementById("hero2WideMobileSearchBar");
  var wideMobileSearchInput = document.getElementById("hero2WideMobileSearchInput");
  var wideMobileObjectsHeading = wideMobileObjects ? wideMobileObjects.querySelector(".hero2__wide-heading") : null;
  var wideMobileFragranceHeading = wideMobileFragrance ? wideMobileFragrance.querySelector(".hero2__wide-heading") : null;

  if (wideMobileWidget && wideMobileToggle && wideMobileToggleIcon && wideMobileObjects && wideMobileFragrance && wideMobileAbout) {
    var wideMobileSearchActive = false;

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
        ? "assets/hero2/close-icon.svg"
        : "assets/hero2/menu-icon.svg";
      if (wideMobileSearchToggleIcon) {
        wideMobileSearchToggleIcon.src = isOpen
          ? "assets/hero2/wide-search-icon-dark.svg"
          : "assets/hero2/wide-search-icon.svg";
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

  var wideTabletWidget = document.getElementById("hero2MenuWideTablet");
  var wideTabletToggle = document.getElementById("hero2WideTabletToggle");
  var wideTabletToggleIcon = document.getElementById("hero2WideTabletToggleIcon");
  var wideTabletObjects = document.getElementById("hero2WideTabletObjects");
  var wideTabletFragrance = document.getElementById("hero2WideTabletFragrance");
  var wideTabletAbout = document.getElementById("hero2WideTabletAbout");
  var wideTabletWordmark = document.getElementById("hero2WideTabletWordmark");
  var wideTabletBagCol = document.getElementById("hero2WideTabletBagCol");
  var wideTabletSearchToggle = document.getElementById("hero2WideTabletSearchToggle");
  var wideTabletSearchToggleIcon = document.getElementById("hero2WideTabletSearchToggleIcon");
  var wideTabletSearchBar = document.getElementById("hero2WideTabletSearchBar");
  var wideTabletSearchInput = document.getElementById("hero2WideTabletSearchInput");
  var wideTabletObjectsHeading = wideTabletObjects ? wideTabletObjects.querySelector(".hero2__wide-heading") : null;
  var wideTabletFragranceHeading = wideTabletFragrance ? wideTabletFragrance.querySelector(".hero2__wide-heading") : null;

  if (wideTabletWidget && wideTabletToggle && wideTabletToggleIcon && wideTabletObjects && wideTabletFragrance && wideTabletAbout) {
    var wideTabletSearchActive = false;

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
        ? "assets/hero2/close-icon.svg"
        : "assets/hero2/menu-icon.svg";
      if (wideTabletSearchToggleIcon) {
        wideTabletSearchToggleIcon.src = isOpen
          ? "assets/hero2/wide-search-icon-dark.svg"
          : "assets/hero2/wide-search-icon.svg";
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
      var hideIcons = scrollingDown && currentY > 40;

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
