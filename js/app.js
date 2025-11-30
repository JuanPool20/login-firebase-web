// Configuración de Firebase de tu proyecto
const firebaseConfig = {
  apiKey: "AIzaSyA1AhmUYVva-J0FvI-y3ZUQGxKDyza_ocQ",
  authDomain: "proyecto-login-59328.firebaseapp.com",
  projectId: "proyecto-login-59328",
  storageBucket: "proyecto-login-59328.firebasestorage.app",
  messagingSenderId: "517755085598",
  appId: "1:517755085598:web:6c1981dc1de47e67be1f0f"
};

// Inicializar Firebase versión 8
firebase.initializeApp(firebaseConfig);

// Activar autenticación de Firebase
const auth = firebase.auth();

// Evento del formulario de login
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(() => {
      window.location.href = "home.html"; // redirigir si es correcto
    })
    .catch(err => {
  let msg = "";

  switch (err.code) {

    // Correo con formato incorrecto (ej: sin @)
    case "auth/invalid-email":
      msg = "El correo tiene un formato inválido.";
      break;

    // El correo no existe en Firebase
    case "auth/user-not-found":
      msg = "Este correo no está registrado.";
      break;

    // La contraseña no coincide con la del usuario
    case "auth/wrong-password":
      msg = "La contraseña es incorrecta.";
      break;

    // Si no pone contraseña
    case "auth/missing-password":
      msg = "Por favor escribe tu contraseña.";
      break;

    default:
      msg = "Error al iniciar sesión. Intenta nuevamente.";
  }

  document.getElementById("mensaje").innerText = msg;
});

});



