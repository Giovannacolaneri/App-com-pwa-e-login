import { app } from "./firebase-config.js";
import FirebaseAuthService from "./FirebaseAuthService.js";

const authService = new FirebaseAuthService(app);

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  try {
    await authService.signIn(email, senha);
    window.location.href = "dashboard.html";
  } catch (error) {
    alert("Erro ao fazer login: " + error.message);
  }
});
