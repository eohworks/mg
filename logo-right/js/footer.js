(function () {
  var triggers = document.querySelectorAll(".site-footer__col-title");

  triggers.forEach(function (trigger) {
    var body = document.getElementById(trigger.getAttribute("aria-controls"));
    if (!body) return;

    trigger.addEventListener("click", function () {
      var isOpen = !body.hidden;
      body.hidden = isOpen;
      trigger.setAttribute("aria-expanded", isOpen ? "false" : "true");
    });
  });
})();

(function () {
  var options = document.querySelectorAll("[data-typeface-option]");
  if (!options.length) return;

  function apply(name) {
    if (name === "roman") {
      document.documentElement.setAttribute("data-typeface", "roman");
    } else {
      document.documentElement.removeAttribute("data-typeface");
    }
    options.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-typeface-option") === name ? "true" : "false");
    });
  }

  options.forEach(function (btn) {
    btn.addEventListener("click", function () {
      apply(btn.getAttribute("data-typeface-option"));
    });
  });
})();
