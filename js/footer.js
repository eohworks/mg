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
