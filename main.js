const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const mobileClose = document.getElementById("mobileClose");

hamburger.addEventListener("click", () => {
  navLinks.classList.add("show");
  document.body.classList.add("menu-open");
});

mobileClose.addEventListener("click", () => {
  navLinks.classList.remove("show");
  document.body.classList.remove("menu-open");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    document.body.classList.remove("menu-open");
  });
});





// Select all progress bars
const skillLines = document.querySelectorAll(".progress-fill");

// Intersection Observer for scroll animation
const skillObserver = new IntersectionObserver(
  function (entries, observer) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const line = entry.target;
        const percent = line.dataset.value;

        // Animate line
        line.style.width = percent + "%";

        // Stop observing after animation
        observer.unobserve(line);
      }
    });
  },
  {
    threshold: 0.6 // trigger when 60% visible
  }
);

// Observe each progress line
skillLines.forEach(line => {
  skillObserver.observe(line);
});





