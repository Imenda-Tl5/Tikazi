  // Use Intersection Observer to detect when elements enter viewport
  document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-text'); // Select all elements with class

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible'); // Add visible class when scrolled into view
          observer.unobserve(entry.target); // Stop observing once faded in (optional for perf)
        }
      });
    }, {
      threshold: 0.1, // Trigger when 10% of element is visible
      rootMargin: '0px 0px -50px 0px' // Slight offset for smoother trigger
    });

    fadeElements.forEach((el) => observer.observe(el));
  });