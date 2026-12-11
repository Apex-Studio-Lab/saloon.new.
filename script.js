
// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});

document.querySelectorAll("#nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
  });
});

// PRE-BOOKING DATE VALIDATION
const dateInput = document.getElementById("date");

const today = new Date();
const localDate = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localDate;

// WHATSAPP BOOKING SYSTEM
document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const event = document.getElementById("event").value;
  const date = document.getElementById("date").value;
  const location = document.getElementById("location").value.trim();
  const packageName = document.getElementById("package").value;
  const budget = document.getElementById("budget").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !phone || !event || !date || !location || !packageName) {
    alert("Please fill all required booking details!");
    return;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    alert("Please enter a valid 10-digit mobile number.");
    return;
  }

  const bookingMessage = `
🎬 *ROYAL FRAME FILM STUDIO*
✨ NEW PRE-BOOKING REQUEST

👤 Name: ${name}
📞 Phone: ${phone}
📧 Email: ${email || "Not provided"}

🎥 Event: ${event}
📅 Event Date: ${date}
📍 Location: ${location}

💎 Package: ${packageName}
💰 Budget: ${budget ? "₹" + budget : "Not specified"}

📝 Additional Details:
${message || "No additional message"}

Please contact me regarding my booking.

Thank You!
  `;

  // CHANGE THIS TO YOUR REAL WHATSAPP NUMBER
  const studioNumber = "919876543210";

  const whatsappURL =
    "https://wa.me/" + studioNumber +
    "?text=" + encodeURIComponent(bookingMessage);

  window.open(whatsappURL, "_blank");
});

// SIMPLE SCROLL REVEAL
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".service-card, .package-card").forEach(card => {
  card.style.opacity = "0";
  card.style.transform = "translateY(25px)";
  card.style.transition = "all .7s ease";
  observer.observe(card);
});

// WHATSAPP FLOAT BUTTON
document.getElementById("whatsappFloat").addEventListener("click", function(e) {
  e.preventDefault();
  const number = "919876543210";
  const text = encodeURIComponent(
    "Hello Royal Frame Film Studio! I want to enquire about your photography services."
  );
  window.open("https://wa.me/" + number + "?text=" + text, "_blank");
});
