const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const resultDiv = document.getElementById('result');

// Toggle ojo (👁 ↔ ❌)
togglePassword.addEventListener('click', function () {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    togglePassword.textContent = "❌";
  } else {
    passwordInput.type = "password";
    togglePassword.textContent = "👁";
  }
});

// Validación en tiempo real
passwordInput.addEventListener('input', validarPassword);

function validarPassword() {
  const pass = passwordInput.value;

  const length = pass.length >= 8;
  const numbers = (pass.match(/\d/g) || []).length >= 4;
  const special = /[\*\!\?]/g.test(pass);
  const capital = /^[A-Z]/.test(pass);

  document.getElementById('req-length').className = `req ${length ? 'valid' : 'invalid'}`;
  document.getElementById('req-numbers').className = `req ${numbers ? 'valid' : 'invalid'}`;
  document.getElementById('req-special').className = `req ${special ? 'valid' : 'invalid'}`;
  document.getElementById('req-capital').className = `req ${capital ? 'valid' : 'invalid'}`;

  return length && numbers && special && capital;
}

function mostrarError(mensaje) {
  resultDiv.textContent = mensaje;
  resultDiv.classList.add('error');
}

// Función para cifrar números (mod 10)
function shiftNumber(numChar, shift, isEncrypt) {
  const num = parseInt(numChar);
  let newNum;
  if (isEncrypt) {
    newNum = (num + shift) % 10;
  } else {
    newNum = (num - shift + 10) % 10;
  }
  return newNum.toString();
}

function cifrar() {
  resultDiv.classList.remove('error');
  
  if (!passwordInput.value.trim()) {
    mostrarError("❌ Ingresa una contraseña");
    return;
  }

  if (!validarPassword()) {
    mostrarError("❌ No puedes cifrar. La contraseña no cumple todos los requisitos.");
    return;
  }

  const texto = passwordInput.value.trim();
  let shift = parseInt(document.getElementById('shift').value) || 3;

  let resultado = '';
  for (let char of texto) {
    if (/[a-zA-Z]/.test(char)) {
      // Cifrar letras (como antes)
      const base = char === char.toUpperCase() ? 65 : 97;
      resultado += String.fromCharCode(((char.charCodeAt(0) - base + shift) % 26) + base);
    } 
    else if (/\d/.test(char)) {
      // NUEVO: Cifrar números
      resultado += shiftNumber(char, shift, true);
    } 
    else {
      // Caracteres especiales (* ! ?) se mantienen igual
      resultado += char;
    }
  }

  resultDiv.textContent = resultado;
  resultDiv.classList.remove('error');
}

function descifrar() {
  resultDiv.classList.remove('error');
  
  if (!passwordInput.value.trim()) {
    mostrarError("❌ Ingresa el texto cifrado");
    return;
  }

  if (!validarPassword()) {
    mostrarError("❌ No puedes descifrar. La contraseña no cumple todos los requisitos.");
    return;
  }

  const texto = passwordInput.value.trim();
  let shift = parseInt(document.getElementById('shift').value) || 3;

  let resultado = '';
  for (let char of texto) {
    if (/[a-zA-Z]/.test(char)) {
      // Descifrar letras
      const base = char === char.toUpperCase() ? 65 : 97;
      resultado += String.fromCharCode(((char.charCodeAt(0) - base - shift + 26) % 26) + base);
    } 
    else if (/\d/.test(char)) {
      // NUEVO: Descifrar números
      resultado += shiftNumber(char, shift, false);
    } 
    else {
      // Caracteres especiales se mantienen
      resultado += char;
    }
  }

  resultDiv.textContent = resultado;
  resultDiv.classList.remove('error');
}