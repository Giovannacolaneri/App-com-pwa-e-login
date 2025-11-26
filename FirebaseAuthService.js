import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

class FirebaseAuthService {
  #auth;

  constructor(firebaseApp) {
    this.#auth = getAuth(firebaseApp);
  }

  async createUserWithEmailAndPassword(email, password) {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        this.#auth,
        email,
        password
      );
      console.log("Usuário criado:", userCredential.user);
      return userCredential.user; // <- ESSENCIAL
    } catch (error) {
      console.error("Erro ao criar usuário:", error);
      throw error;
    }
  }

  async signIn(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(
        this.#auth,
        email,
        password
      );
      return userCredential.user;
    } catch (error) {
      console.error("Erro ao logar:", error);
      throw error;
    }
  }

  async signOut() {
    try {
      await firebaseSignOut(this.#auth);
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
      throw error;
    }
  }
}

export default FirebaseAuthService;
