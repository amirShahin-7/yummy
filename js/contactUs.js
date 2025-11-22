/** @format */

// import { getMeals } from "./main.js";

const contactUsBtn = document.querySelector("#contactUsBtn");
const submitBtn = document.querySelector("#submitBtn");
const rowDataa = document.querySelector("#rowData");
const searchInput = document.querySelector("#searchInputs");
const contactUsForm = document.querySelector("#contactUsForm");

// عناصر الـ inputs
const nameInput = document.querySelector("#nameInput");
const emailInput = document.querySelector("#emailInput");
const phoneInput = document.querySelector("#phoneInput");
const ageInput = document.querySelector("#ageInput");
const passInput = document.querySelector("#passInput");
const rePassInput = document.querySelector("#rePassInput");

// عناصر الـ error messages
const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const phoneError = document.querySelector("#phoneError");
const ageError = document.querySelector("#ageError");
const passError = document.querySelector("#passError");
const rePassError = document.querySelector("#rePassError");
const allError = document.querySelector("#allError");

// regex patterns
const patterns = {
  name: /^[A-Za-z\s]{3,30}$/,
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  phone: /^(?:\+20|0)?1[0125][0-9]{8}$/, // Egyptian phone numbers
  age: /^(1[89]|[2-9][0-9]|100)$/, // 18-100
  password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/,
};

// functions for validation
function validateName() {
  const isValid = patterns.name.test(nameInput.value.trim());
  toggleError(nameError, isValid, "Name must be 3-30 letters only");
  return isValid;
}

function validateEmail() {
  const isValid = patterns.email.test(emailInput.value.trim());
  toggleError(emailError, isValid, "Please enter a valid email");
  return isValid;
}

function validatePhone() {
  const isValid = patterns.phone.test(phoneInput.value.trim());
  toggleError(
    phoneError,
    isValid,
    "Please enter a valid Egyptian phone number"
  );
  return isValid;
}

function validateAge() {
  const isValid = patterns.age.test(ageInput.value.trim());
  toggleError(ageError, isValid, "Age must be between 18 and 100");
  return isValid;
}

function validatePassword() {
  const isValid = patterns.password.test(passInput.value);
  toggleError(
    passError,
    isValid,
    "Password must be at least 6 characters and number "
  );
  return isValid;
}

function validateRePassword() {
  const isValid =
    passInput.value === rePassInput.value && passInput.value !== "";
  toggleError(rePassError, isValid, "Passwords do not match");
  return isValid;
}

function toggleError(errorElement, isValid, message) {
  if (!isValid) {
    errorElement.textContent = message;
    errorElement.classList.remove("d-none");
    errorElement.classList.add("alert-danger");
  } else {
    errorElement.classList.add("d-none");
  }
}

function showAllError(message) {
  allError.textContent = message;
  allError.classList.remove("d-none");
  allError.classList.add("alert-danger");
}

function showSuccess() {
  allError.textContent = "Form submitted successfully!";
  allError.classList.remove("alert-danger", "d-none");
  allError.classList.add("alert-success");
}

function resetForm() {
  nameInput.value = "";
  emailInput.value = "";
  phoneInput.value = "";
  ageInput.value = "";
  passInput.value = "";
  rePassInput.value = "";

  // hide all errors
  document.querySelectorAll("#contactUsForm .alert").forEach((alert) => {
    alert.classList.add("d-none");
  });
}

function validateAll() {
  const validations = [
    validateName(),
    validateEmail(),
    validatePhone(),
    validateAge(),
    validatePassword(),
    validateRePassword(),
  ];

  return validations.every((validation) => validation === true);
}

// event listeners for real-time validation
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
phoneInput.addEventListener("input", validatePhone);
ageInput.addEventListener("input", validateAge);
passInput.addEventListener("input", function () {
  validatePassword();
  if (rePassInput.value) validateRePassword();
});
rePassInput.addEventListener("input", validateRePassword);

// main event listeners
contactUsBtn.addEventListener("click", () => {
  rowDataa.innerHTML = "";
  searchInput.classList.add("d-none");
  searchInput.classList.remove("d-block");
  contactUsForm.classList.remove("d-none");
  contactUsForm.classList.add("d-block");
  resetForm();
});

submitBtn.addEventListener("click", (e) => {
  e.preventDefault();

  if (validateAll()) {
    showSuccess();

    setTimeout(() => {
      contactUsForm.classList.add("d-none");
      contactUsForm.classList.remove("d-block");
      searchInput.classList.remove("d-none");
      getMeals();
    }, 3000);
  } else {
    showAllError("Please fix all errors before submitting");
  }
});
