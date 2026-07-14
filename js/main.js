document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('.hero > .wrap, .section-head, .step, .inside-item, .case, .cta-band, footer .wrap');
  elements.forEach((element) => element.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }),
    { threshold: 0.12 }
  );

  elements.forEach((element) => observer.observe(element));
});
