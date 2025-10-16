const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const submitBtn = document.getElementById("submitBtn");
const form = document.getElementById("validationForm");

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function checkForm() {
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  let valid = true;

  // Validate email
  if (!validateEmail(email)) {
    emailError.textContent = "Please enter a valid email address";
    valid = false;
  } else {
    emailError.textContent = "";
  }

  // Validate password
  if (password.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters long";
    valid = false;
  } else {
    passwordError.textContent = "";
  }

  submitBtn.disabled = !valid;
}

emailInput.addEventListener("input", checkForm);
passwordInput.addEventListener("input", checkForm);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Form submitted successfully!");
});
