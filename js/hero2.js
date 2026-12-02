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

  var footer = document.querySelector(".site-footer");

  if (footer && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      widget.classList.toggle("is-footer-visible", entries[0].isIntersecting);
    });
    observer.observe(footer);
  }

  function updateScrolled() {
    widget.classList.toggle("is-scrolled", window.scrollY > 0);
  }

  window.addEventListener("scroll", updateScrolled, { passive: true });
  updateScrolled();
})();
