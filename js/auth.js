// Esta función se ejecuta cada vez que cambia el estado del usuario
auth.onAuthStateChanged(user => {
  // Si NO hay usuario logueado, lo regresamos al login
  if (!user) {
    window.location.href = "index.html";
  }
});

// Evento del botón "Cerrar sesión"
document.getElementById("cerrar").addEventListener("click", () => {
  auth.signOut().then(() => {
    // Después de cerrar sesión, redirige al login
    window.location.href = "index.html";
  });
});

