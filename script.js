const loginForm = document.getElementById("loginForm");
const formMessage = document.getElementById("formMessage");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!loginForm.reportValidity()) return;

  // This is a front-end visual demo; no credentials are sent to a server.
  formMessage.textContent = "Demo only — connect your authentication API to log in.";
});

loginForm.addEventListener("input", () => {
  formMessage.textContent = "";
});
