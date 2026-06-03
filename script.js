const popupOverlay = document.getElementById("popupOverlay");
const popupClose = document.getElementById("popupClose");
let popupDisplayed = false;

function showPopup() {
  if (popupDisplayed) return;
  popupDisplayed = true;
  popupOverlay.classList.add("active");
}

function hidePopup() {
  popupOverlay.classList.remove("active");
}

popupClose.addEventListener("click", hidePopup);

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    hidePopup();
  }
});

window.addEventListener("mouseout", (event) => {
  if (event.clientY <= 5 && !popupDisplayed) {
    showPopup();
  }
});

const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const customerName = contactForm.name.value.trim();
    const customerPhone = contactForm.phone.value.trim();
    const customerMessage = contactForm.message.value.trim();

    if (!customerName || !customerPhone || !customerMessage) {
      alert("Please enter your name, contact number, and requirements.");
      return;
    }

    const whatsappNumber = "919042315856";
    const whatsappText = `Name: ${customerName}%0ARequirements: ${customerMessage}%0ACustomer Contact: ${customerPhone}`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

    window.open(whatsappUrl, "_blank");
    contactForm.reset();
  });
}
