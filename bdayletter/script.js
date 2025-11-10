document.addEventListener("DOMContentLoaded", () => {
 

  // 🎁 Mostrar mensaje de regalo (solo si existe)
  const giftButtons = document.querySelectorAll(".gift-button");
  const messageDisplay = document.getElementById("gift-message");

  if (giftButtons.length > 0 && messageDisplay) {
    giftButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const messageText = button.getAttribute("data-message");
        messageDisplay.textContent = messageText;
      });
    });
  }
});
