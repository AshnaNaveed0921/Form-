function validateForm() {
  let isValid = true;

  const firstName = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const position = document.getElementById("position");
  const resume = document.getElementById("resume");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");

  const firstNameError = document.getElementById("firstNameError");
  const lastNameError = document.getElementById("lastNameError");
  const emailError = document.getElementById("emailError");
  const phoneError = document.getElementById("phoneError");
  const positionError = document.getElementById("positionError");
  const resumeError = document.getElementById("resumeError");
  const passwordError = document.getElementById("passwordError");
  const confirmPasswordError = document.getElementById("confirmPasswordError");

  // Reset
  document.querySelectorAll(".error").forEach(e => e.style.display = "none");

  if (firstName.value.trim() === "") {
    firstNameError.style.display = "block";
    isValid = false;
  }

  if (lastName.value.trim() === "") {
    lastNameError.style.display = "block";
    isValid = false;
  }

  if (!email.value.includes("@") || !email.value.includes(".")) {
    emailError.style.display = "block";
    isValid = false;
  }

  if (phone.value.trim().length < 10) {
    phoneError.style.display = "block";
    isValid = false;
  }

  if (position.value === "Select position") {
    positionError.style.display = "block";
    isValid = false;
  }

  if (resume.value === "") {
    resumeError.style.display = "block";
    isValid = false;
  }

  if (password.value.length < 6) {
    passwordError.style.display = "block";
    isValid = false;
  }

  if (password.value !== confirmPassword.value || confirmPassword.value === "") {
    confirmPasswordError.style.display = "block";
    isValid = false;
  }

  if (isValid) {
    alert("Form submitted successfully, Thank you !");
  }
}

document.querySelector(".submit-section button")
  .addEventListener("click", function (e) {
    e.preventDefault();
    validateForm();
  });
