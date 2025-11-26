import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";

const firebaseConfig = {
  apiKey: "AIzaSyD0tX7x4D-XCwh9vLKKXDDIGjImkxsSmAs",
  authDomain: "aulafirebase-352f8.firebaseapp.com",
  projectId: "aulafirebase-352f8",
  storageBucket: "aulafirebase-352f8.appspot.com", // ← Corrigido também!
  messagingSenderId: "656166399367",
  appId: "1:656166399367:web:2d49d26e74f76453a1cb722"
};

export const app = initializeApp(firebaseConfig);

console.log("Firebase inicializado!");
