document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("mainNav");
  const progress = document.getElementById("scrollProgress");
  const reveals = document.querySelectorAll(".reveal");
  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = document.querySelectorAll(".nav-link");

  // Scroll reveal
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => observer.observe(el));

  // Scroll progress + active navigation
  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = value + "%";

    nav.classList.toggle("scrolled", window.scrollY > 25);

    let current = "home";
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 170) {
        current = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Project filter
  const tabs = document.querySelectorAll(".project-tab");
  const projects = document.querySelectorAll(".project-item");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(item => item.classList.remove("active"));
      tab.classList.add("active");

      const filter = tab.dataset.filter;

      projects.forEach(project => {
        const matches = filter === "all" || project.dataset.category === filter;
        project.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // Close Bootstrap mobile menu after navigation
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      const menu = document.getElementById("navMenu");
      if (menu.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
});
