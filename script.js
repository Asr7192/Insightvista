// Simple number animation for stats
function animateValue(el, target, duration) {
  let start = 0;
  const end = Number(target);
  const isFloat = !Number.isInteger(end);
  const range = end - start;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    let value = start + range * progress;

    if (isFloat) {
      value = value.toFixed(1);
    } else {
      value = Math.floor(value);
    }
    el.textContent = value;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

document.addEventListener("DOMContentLoaded", () => {
  const statValues = document.querySelectorAll(".stat-value");
  statValues.forEach((el) => {
    const target = el.getAttribute("data-target");
    animateValue(el, target, 900);
  });

  // Dark / light mode toggle
  const themeToggle = document.getElementById("themeToggle");
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    themeToggle.textContent = document.body.classList.contains("light")
      ? "Dark Mode"
      : "Light Mode";
  });

  // Back to top button
  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Contact form validation (front-end only)
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const company = document.getElementById("company").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !company || !message) {
      status.textContent = "Please fill in all fields.";
      status.style.color = "#f97373";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      status.textContent = "Please enter a valid email address.";
      status.style.color = "#f97373";
      return;
    }

    status.textContent = "Thank you! We will contact you within 24 hours.";
    status.style.color = "#4ade80";
    form.reset();
  });
});
