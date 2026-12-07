(function () {
  var widget = document.getElementById("hero2Menu");
  var toggle = document.getElementById("hero2Toggle");
  var toggleIcon = document.getElementById("hero2ToggleIcon");
  var searchIcon = document.getElementById("hero2SearchIcon");
  var bookmarkIcon = document.getElementById("hero2BookmarkIcon");
  var bagIcon = document.getElementById("hero2BagIcon");
  var foldout = document.getElementById("hero2Foldout");

  if (!widget || !toggle || !toggleIcon || !foldout) return;

  function setOpen(isOpen) {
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
  }

  toggle.addEventListener("click", function () {
    setOpen(foldout.hidden);
  });

  var wideWidget = document.getElementById("hero2MenuWide");
  var wideToggle = document.getElementById("hero2WideToggle");
  var wideToggleIcon = document.getElementById("hero2WideToggleIcon");
  var wideObjects = document.getElementById("hero2WideObjects");
  var wideFragrance = document.getElementById("hero2WideFragrance");
  var wideAbout = document.getElementById("hero2WideAbout");
  var wideBag = document.getElementById("hero2WideBag");

  if (wideWidget && wideToggle && wideToggleIcon && wideObjects && wideFragrance && wideAbout) {
    function setWideOpen(isOpen) {
      wideObjects.hidden = !isOpen;
      wideFragrance.hidden = !isOpen;
      wideAbout.hidden = !isOpen;
      if (wideBag) {
        wideBag.hidden = isOpen;
      }
      wideWidget.classList.toggle("is-open", isOpen);
      wideToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      wideToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      wideToggleIcon.src = isOpen
        ? "assets/hero2/close-icon.svg"
        : "assets/hero2/menu-icon.svg";
    }

    wideToggle.addEventListener("click", function () {
      setWideOpen(wideObjects.hidden);
    });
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

  if (wideMobileWidget && wideMobileToggle && wideMobileToggleIcon && wideMobileObjects && wideMobileFragrance && wideMobileAbout) {
    function setWideMobileOpen(isOpen) {
      wideMobileObjects.hidden = !isOpen;
      wideMobileFragrance.hidden = !isOpen;
      wideMobileAbout.hidden = !isOpen;
      if (wideMobileBag) {
        wideMobileBag.hidden = isOpen;
      }
      wideMobileWidget.classList.toggle("is-open", isOpen);
      wideMobileToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      wideMobileToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      wideMobileToggleIcon.src = isOpen
        ? "assets/hero2/close-icon.svg"
        : "assets/hero2/menu-icon.svg";
    }

    wideMobileToggle.addEventListener("click", function () {
      setWideMobileOpen(wideMobileObjects.hidden);
    });
  }

  var wideTabletWidget = document.getElementById("hero2MenuWideTablet");
  var wideTabletToggle = document.getElementById("hero2WideTabletToggle");
  var wideTabletToggleIcon = document.getElementById("hero2WideTabletToggleIcon");
  var wideTabletObjects = document.getElementById("hero2WideTabletObjects");
  var wideTabletFragrance = document.getElementById("hero2WideTabletFragrance");
  var wideTabletAbout = document.getElementById("hero2WideTabletAbout");

  if (wideTabletWidget && wideTabletToggle && wideTabletToggleIcon && wideTabletObjects && wideTabletFragrance && wideTabletAbout) {
    function setWideTabletOpen(isOpen) {
      wideTabletObjects.hidden = !isOpen;
      wideTabletFragrance.hidden = !isOpen;
      wideTabletAbout.hidden = !isOpen;
      if (wideTabletBag) {
        wideTabletBag.hidden = isOpen;
      }
      wideTabletWidget.classList.toggle("is-open", isOpen);
      wideTabletToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      wideTabletToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      wideTabletToggleIcon.src = isOpen
        ? "assets/hero2/close-icon.svg"
        : "assets/hero2/menu-icon.svg";
    }

    wideTabletToggle.addEventListener("click", function () {
      setWideTabletOpen(wideTabletObjects.hidden);
    });
  }

  var footer = document.querySelector(".site-footer");

  if (footer && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      widget.classList.toggle("is-footer-visible", entries[0].isIntersecting);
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
    widget.classList.toggle("is-scrolled", window.scrollY > 0);
  }

  window.addEventListener("scroll", updateScrolled, { passive: true });
  updateScrolled();
})();
