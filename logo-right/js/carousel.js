/* Carousel dots — keeps .carousel__dots in step with a scroll-snap row.
   Each .carousel__dots has data-carousel-target="<id of the scroller>".
   Dot N scrolls the scroller to slide N. Scrolling marks the current dot
   with .is-active and aria-current="true". */
(function () {
  var groups = document.querySelectorAll('.carousel__dots[data-carousel-target]');

  groups.forEach(function (group) {
    var scroller = document.getElementById(group.getAttribute('data-carousel-target'));
    var dots = Array.prototype.slice.call(group.querySelectorAll('.carousel__dot'));
    if (!scroller || !dots.length) return;

    function setCurrent(index) {
      dots.forEach(function (dot, i) {
        var on = i === index;
        dot.classList.toggle('is-active', on);
        dot.setAttribute('aria-current', String(on));
      });
    }

    scroller.addEventListener('scroll', function () {
      var width = scroller.clientWidth;
      if (!width) return;
      setCurrent(Math.round(scroller.scrollLeft / width));
    }, { passive: true });

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        scroller.scrollTo({ left: i * scroller.clientWidth, behavior: 'smooth' });
        setCurrent(i);
      });
    });
  });
})();
