/* Product details — accordion toggles.
   Each .product-details__accordion has a .product-details__trigger button and a
   .product-details__panel. Clicking the trigger shows/hides the panel with a
   short reveal (the .is-open class drives the transition) and keeps
   aria-expanded in sync. */
(function () {
  var accordions = document.querySelectorAll('.product-details__accordion');

  accordions.forEach(function (item) {
    var trigger = item.querySelector('.product-details__trigger');
    var panel = item.querySelector('.product-details__panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', function () {
      var isOpen = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!isOpen));

      if (isOpen) {
        // Fade out, then hide once the transition has finished.
        panel.classList.remove('is-open');
        var done = function () {
          panel.hidden = true;
          panel.removeEventListener('transitionend', done);
        };
        panel.addEventListener('transitionend', done);
      } else {
        // Show first so the transition has a starting state, then reveal.
        panel.hidden = false;
        panel.getBoundingClientRect();
        panel.classList.add('is-open');
      }
    });
  });
})();
