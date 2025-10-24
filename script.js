// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword,GoogleAuthProvider,
  signInWithPopup,signOut,sendPasswordResetEmail,onAuthStateChanged,} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";
// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCGjyjuF-pJkHa4BDljhpOhG3sKo_1EdJE",
  authDomain: "authentication-app-bdd91.firebaseapp.com",
  projectId: "authentication-app-bdd91",
  storageBucket: "authentication-app-bdd91.appspot.com",
  messagingSenderId: "875813893485",
  appId: "1:875813893485:web:6fc4c9f678f85aab76d664",
  measurementId: "G-MQ6J85TL3T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// ✅ SIGN UP
document.getElementById("signUp-btn")?.addEventListener("click", () => {
  const email = document.getElementById("signUp-email").value;
  const password = document.getElementById("signUp-password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("SignUp Successfully 🎉");
      window.location.href = "./welcom.html";
    })
    .catch((error) => {
      alert(error.message);
    });
});

// ✅ LOGIN
document.getElementById("login-btn")?.addEventListener("click", () => {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Loggin Successfully ✅");
      window.location.href = "./welcom.html";
    })
    .catch((error) => {
      alert(error.message);
    });
});

// ✅ CONTINUE WITH GOOGLE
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

// ✅ LOGOUT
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

// ✅ PASSWORD RESET (optional)
// document.getElementById("reset-password-link")?.addEventListener("click", (e) => {
//   e.preventDefault();
//   const email = prompt("Please enter your email address:");

//   if (email) {
//     sendPasswordResetEmail(auth, email)
//       .then(() => {
//         alert("Password reset email sent! Check your inbox.");
//       })
//       .catch((error) => {
//         alert("Error: " + error.message);
//       });
//   }
// });

// ✅ SHOW USER EMAIL ON WELCOME PAGE
onAuthStateChanged(auth, (user) => {
  if (user && window.location.pathname.includes("welcom.html")) {
    document.getElementById("user-email").textContent = user.email;
  } else if (!user && window.location.pathname.includes("welcom.html")) {
    window.location.href = "index.html";
  }
});
