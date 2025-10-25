
// ✅ Firebase imports
import { 
  initializeApp 
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";

import {getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword,GoogleAuthProvider,signInWithPopup,signOut,sendPasswordResetEmail,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";

import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";

// ✅ Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCGjyjuF-pJkHa4BDljhpOhG3sKo_1EdJE",
  authDomain: "authentication-app-bdd91.firebaseapp.com",
  projectId: "authentication-app-bdd91",
  storageBucket: "authentication-app-bdd91.appspot.com",
  messagingSenderId: "875813893485",
  appId: "1:875813893485:web:6fc4c9f678f85aab76d664",
  measurementId: "G-MQ6J85TL3T"
};
// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
  // SIGN UP
  document.getElementById("signUp-btn")?.addEventListener("click", () => {
    const email = document.getElementById("signUp-email").value;
    const password = document.getElementById("signUp-password").value;

    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        alert("Sign Up Successfully 🎉");
        window.location.href = "./welcom.html";
      })
      .catch((error) => {
        alert(error.message);
      });
  });

  // LOGIN
  document.getElementById("login-btn")?.addEventListener("click", () => {
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;

    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        alert("Login Successfully ✅");
        window.location.href = "./welcom.html";
      })
      .catch((error) => {
        alert(error.message);
      });
  });

  // GOOGLE LOGIN
  document.getElementById("google-btn")?.addEventListener("click", () => {
    signInWithPopup(auth, provider)
      .then(() => {
        alert("Login Successfully with Google ✅");
        window.location.href = "./welcom.html";
      })
      .catch((error) => {
        alert(error.message);
      });
  });

  // PASSWORD RESET
  const resetBtn = document.getElementById("reset-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const email = document.getElementById("reset-email").value.trim();

      if (email) {
        sendPasswordResetEmail(auth, email)
          .then(() => {
            document.getElementById("reset-message").innerText =
              "✅ Password reset email sent! Check your inbox.";
          })
          .catch((error) => {
            document.getElementById("reset-message").innerText =
              "❌ Error: " + error.message;
          });
      } else {
        document.getElementById("reset-message").innerText =
          "⚠️ Please enter your email.";
      }
    });
  }

  // SHOW USER EMAIL (only on welcome.html)
  if (window.location.pathname.includes("welcom.html")) {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        const userEmail = document.getElementById("user-email");
        if (userEmail) userEmail.textContent = user.email;
      } else {
        window.location.href = "index.html";
      }
    });
  }

  // LOGOUT
  document.getElementById("logOut-btn")?.addEventListener("click", () => {
    signOut(auth)
      .then(() => {
        alert("Logged Out Successfully!");
        window.location.href = "index.html";
      })
      .catch((error) => {
        alert(error.message);
      });
  });

