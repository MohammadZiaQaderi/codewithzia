// IMPORTANT: Replace this with your WhatsApp number in international format.
 // Example for India: 919876543210 (country code + number, no +, spaces or dashes)
const WHATSAPP_NUMBER = "917796335813";

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-course]").forEach(link => {
  link.addEventListener("click", () => {
    const courseSelect = document.getElementById("studentCourse");
    courseSelect.value = link.dataset.course;
  });
});

document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  const error = document.getElementById("formError");
  const name = document.getElementById("studentName").value.trim();
  const course = document.getElementById("studentCourse").value;
  const message = document.getElementById("studentMessage").value.trim();

  if (!name || !course) {
    error.textContent = "Please enter your name and select a course.";
    return;
  }
  if (WHATSAPP_NUMBER === "YOUR_WHATSAPP_NUMBER") {
    error.textContent = "The enquiry form is ready. The website owner must add their WhatsApp number in script.js before enquiries can be sent.";
    return;
  }

  const text = `Hello Code With Zia!%0AName: ${encodeURIComponent(name)}%0ACourse: ${encodeURIComponent(course)}%0AMessage: ${encodeURIComponent(message || "I would like to know more.")}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
});
