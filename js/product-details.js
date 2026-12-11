/* Product details — accordion toggles.
   Each .product-details__accordion has a .product-details__trigger button and a
   .product-details__panel. Clicking the trigger shows/hides the panel and
   keeps aria-expanded in sync. */
(function () {
  var accordions = document.querySelectorAll('.product-details__accordion');

  accordions.forEach(function (item) {
    var trigger = item.querySelector('.product-details__trigger');
    var panel = item.querySelector('.product-details__panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', function () {
      var isOpen = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!isOpen));
      panel.hidden = isOpen;
    });
  });
})();
