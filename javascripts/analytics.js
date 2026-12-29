// Keep the original counters off local copies and preview deployments.
(() => {
  if (location.hostname !== 'yaomarkmu.github.io') return;

  function load(url) {
    const script = document.createElement('script');
    script.src = url;
    script.async = true;
    document.head.appendChild(script);
  }

  window.GoogleAnalyticsObject = 'ga';
  window.ga = window.ga || function () {
    (window.ga.q = window.ga.q || []).push(arguments);
  };
  window.ga.l = Date.now();
  window.ga('create', 'UA-29643011-3', 'auto');
  window.ga('send', 'pageview');
  load('https://www.google-analytics.com/analytics.js');

  if (document.querySelector('nav a[aria-current][href="index.html"]')) {
    window.sc_project = 12818362;
    window.sc_invisible = 1;
    window.sc_security = '4284b118';
    load('https://www.statcounter.com/counter/counter.js');
  }
})();
