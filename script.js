 const passwordInput = document.getElementById("password");
const copyBtn = document.getElementById("copy");
const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("length-value");
const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");
const generateBtn = document.getElementById("generate");
const strengthValue = document.getElementById("strength-value");

const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?";

lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
});

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(passwordInput.value)
    .then(() => alert("¡Contraseña copiada!"))
    .catch(() => alert("Error al copiar"));
});

generateBtn.addEventListener("click", () => {
  const length = +lengthSlider.value;
  let chars = "";

  if (uppercaseCheckbox.checked) chars += UPPERCASE;
  if (lowercaseCheckbox.checked) chars += LOWERCASE;
  if (numbersCheckbox.checked) chars += NUMBERS;
  if (symbolsCheckbox.checked) chars += SYMBOLS;

  if (chars === "") {
    alert("Selecciona al menos una opción.");
    return;
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  passwordInput.value = password;
  strengthValue.textContent = getStrength(password);
});

function getStrength(password) {
  let strength = 0;
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  if (password.length >= 12 && strength === 4) return "Alta 🔐";
  if (password.length >= 8 && strength >= 3) return "Media 🔒";
  return "Baja 🔓";
}
