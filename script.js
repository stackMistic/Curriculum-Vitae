// Smooth scroll effect
document.querySelectorAll('nav ul li a').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Active menu on scroll
window.addEventListener("scroll", () => {
  let sections = document.querySelectorAll("section");
  let scrollPos = window.scrollY + 100;

  sections.forEach(sec => {
    if (scrollPos > sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
      document.querySelectorAll("nav ul li a").forEach(a => a.classList.remove("active"));
      document.querySelector(`nav ul li a[href="#${sec.id}"]`).classList.add("active");
    }
  });
});
