(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));

  if (!cards.length) return;

  if (reduce || !('IntersectionObserver' in window)) {
    cards.forEach(function (card) { card.classList.add('is-visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var card = entry.target;
      var delay = Number(card.dataset.delay || 0);
      card.style.transitionDelay = delay + 'ms';
      card.classList.add('is-visible');
      card.addEventListener('transitionend', function clear() {
        card.style.transitionDelay = '';
        card.removeEventListener('transitionend', clear);
      });
      observer.unobserve(card);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  cards.forEach(function (card, i) {
    card.dataset.delay = String(Math.min(i % 3, 2) * 90);
    observer.observe(card);
  });
})();
