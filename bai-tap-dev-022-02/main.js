// Start each entrance shortly before it enters the viewport.
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      entry.target.classList.add("is-revealed");
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px 40px 0px" });

  for (const element of document.querySelectorAll("[data-reveal]")) {
    observer.observe(element);
  }
}
