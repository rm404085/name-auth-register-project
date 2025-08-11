// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDtTSxX-2dCJClO4ETR86iIjpQAoQzhch4",
  authDomain: "auth-register-project.firebaseapp.com",
  projectId: "auth-register-project",
  storageBucket: "auth-register-project.firebasestorage.app",
  messagingSenderId: "378533255839",
  appId: "1:378533255839:web:f69d63c10f1c43b654e0aa"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth;