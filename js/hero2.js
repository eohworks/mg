(function () {
  var hero = document.getElementById("hero2");
  var toggle = document.getElementById("hero2Toggle");
  var toggleIcon = document.getElementById("hero2ToggleIcon");
  var tag = document.getElementById("hero2Tag");
  var menu = document.getElementById("hero2Menu");

  if (!hero || !toggle || !toggleIcon || !menu) return;

  function setOpen(isOpen) {
    menu.hidden = !isOpen;
    hero.classList.toggle("is-menu-open", isOpen);
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    toggleIcon.src = isOpen
      ? "assets/hero2/theme-toggle-open.svg"
      : "assets/hero2/theme-toggle-closed.svg";
  }

  toggle.addEventListener("click", function () {
    setOpen(menu.hidden);
  });

  if (tag) {
    tag.addEventListener("click", function () {
      setOpen(menu.hidden);
    });
  }
})();
