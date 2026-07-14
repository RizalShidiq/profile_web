// Smooth scroll untuk semua anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    // Hanya proses jika href adalah ID section (bukan hanya #)
    if (href !== "#" && href.startsWith("#")) {
      e.preventDefault();

      const targetElement = document.querySelector(href);

      if (targetElement) {
        // Smooth scroll ke target element
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        // Update URL tanpa jump
        history.pushState(null, null, href);
      }
    }
  });
});

// Highlight active nav link berdasarkan scroll position
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll('nav a[href^="#"]');

function highlightNavigation() {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute("id");

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.remove("text-primary");
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("text-primary");
        }
      });
    }
  });
}

window.addEventListener("scroll", highlightNavigation);
