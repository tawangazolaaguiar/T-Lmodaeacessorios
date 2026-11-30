const emailElement = document.querySelector("#confirmation-email");
const pendingEmail = sessionStorage.getItem("la-pending-confirmation-email");

if (pendingEmail && emailElement) {
  const [localPart, domain] = pendingEmail.split("@");
  const maskedLocal = localPart.length > 2
    ? `${localPart.slice(0, 2)}•••`
    : `${localPart[0] || ""}•••`;

  emailElement.textContent = `Enviamos uma mensagem para ${maskedLocal}@${domain || ""}. Confira também as pastas de spam, lixo eletrônico ou promoções.`;
}