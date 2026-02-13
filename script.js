// Minimal, production-safe client behavior for reveal effects and model loading states.
(function () {
  const revealItems = document.querySelectorAll('.fade-in');
  const modelViewers = document.querySelectorAll('model-viewer');

  const revealImmediately = () => {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealImmediately();
  }

  modelViewers.forEach((viewer) => {
    const loader = viewer.querySelector('.viewer-loader');

    const hideLoader = () => {
      if (loader) loader.style.display = 'none';
    };

    viewer.addEventListener('load', hideLoader, { once: true });

    // Fail-safe: hide loader if model takes too long but viewer is interactive.
    window.setTimeout(hideLoader, 5000);
  });
})();
