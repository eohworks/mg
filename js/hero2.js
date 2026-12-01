(function () {
  var widget = document.getElementById("hero2Menu");
  var toggle = document.getElementById("hero2Toggle");
  var toggleIcon = document.getElementById("hero2ToggleIcon");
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
  }

  toggle.addEventListener("click", function () {
    setOpen(foldout.hidden);
  });
})();
