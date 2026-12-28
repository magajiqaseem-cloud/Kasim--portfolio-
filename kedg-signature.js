/* Progressive enhancement: no content is hidden before JS or while scrolling. */
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const eligible = document.querySelectorAll('.kedg-inner .d5, .kedg-inner .group-head, .kedg-inner .section-head, .founder-showcase .founder-art, .founder-showcase .founder-copy');
  const observer = new IntersectionObserver(entries => entries.forEach(({isIntersecting,target}) => {
    if (!isIntersecting) return;
    target.classList.add('signature-enter');
    observer.unobserve(target);
  }), {threshold: 0.12});
  eligible.forEach(el => observer.observe(el));
})();
