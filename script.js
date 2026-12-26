// ======================================
// BRAID HOUSE HAIR & NAIL BAR
// Website interactions
// ======================================

// 1. MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close mobile navigation after clicking a link

document.querySelectorAll(".navigation a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// 2. AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent = new Date().getFullYear();

// 3. BOOKING FORM

const bookingForm = document.getElementById("bookingForm");

// IMPORTANT:
// Replace this placeholder with the salon's real WhatsApp number.
// Use the international format without +, spaces or dashes.
// Example format: 27821234567

const WHATSAPP_NUMBER = "REPLACE_WITH_REAL_NUMBER";

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = new FormData(bookingForm);

  const name = formData.get("name").trim();
  const phone = formData.get("phone").trim();
  const service = formData.get("service");
  const date = formData.get("date") || "Not specified";
  const message = formData.get("message").trim() || "No additional details";

  if (!name || !phone || !service) {
    alert("Please complete all required fields.");
    return;
  }

  if (WHATSAPP_NUMBER === "REPLACE_WITH_REAL_NUMBER") {
    alert(
      "The booking form is ready! Please configure the salon's WhatsApp number in script.js before using it.",
    );
    return;
  }

  const whatsappMessage = `
Hello Braid House Hair and Nail Bar!

I would like to make an appointment.

Name: ${name}
Phone: ${phone}
Service: ${service}
Preferred date: ${date}

Additional details:
${message}

Please let me know your availability.

Thank you!
  `;

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, "_blank");
});

// 4. IMAGE LOADING FALLBACK

document.querySelectorAll("img").forEach((image) => {
  image.addEventListener("error", () => {
    image.style.backgroundColor = "#e9dfd1";
    image.style.objectFit = "contain";
    image.alt = "Image unavailable";
  });
});

// 5. NAVIGATION SCROLL EFFECT

window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");

  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

/* GALLERY FILTERS */

const galleryFilters = document.querySelectorAll(".gallery-filter");
const galleryItems = document.querySelectorAll(".gallery-item");

galleryFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const selectedCategory = filter.dataset.filter;

    galleryFilters.forEach((button) => {
      button.classList.remove("active");
    });

    filter.classList.add("active");

    galleryItems.forEach((item) => {
      const matches =
        selectedCategory === "all" ||
        item.dataset.category === selectedCategory;

      item.classList.toggle("hidden", !matches);
    });
  });
});
