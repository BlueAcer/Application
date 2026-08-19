const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const navLinks = document.querySelectorAll(".main-nav a");

menuToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open menu");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("enquiry-form");

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = data.get("name") || "";
  const phone = data.get("phone") || "";
  const email = data.get("email") || "";
  const vehicle = data.get("vehicle") || "";
  const registration = data.get("registration") || "";
  const service = data.get("service") || "";
  const message = data.get("message") || "";

  const subject = `Bluemotiv enquiry — ${vehicle} — ${service}`;
  const body = [
    "Hello Bluemotiv,",
    "",
    "I would like to make an enquiry.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Vehicle: ${vehicle}`,
    `Registration: ${registration}`,
    `Service: ${service}`,
    "",
    "Symptoms / enquiry:",
    message,
    "",
    "Kind regards,",
    name
  ].join("\n");

  window.location.href =
    `mailto:contact@bluemotiv.co.uk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
