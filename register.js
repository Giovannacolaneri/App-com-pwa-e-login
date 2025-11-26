import { app } from "./firebase-config.js";
import FirebaseAuthService from "./FirebaseAuthService.js";

const authService = new FirebaseAuthService(app);

const registroForm = document.getElementById("registro-form");

registroForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("registro-email").value;
  const password = document.getElementById("registro-senha").value;

  try {
    const user = await authService.createUserWithEmailAndPassword(email, password);
    alert("Usuário criado com sucesso!");

    // Redireciona para página principal
    window.location.href = "dashboard.html";
  } catch (error) {
    alert("Erro ao criar usuário: " + error.message);
  }
});
