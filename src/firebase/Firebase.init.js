// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAQyoRjgKfQCuuCrk94h__WeKJjYo1IUZw",
  authDomain: "fir-b595a.firebaseapp.com",
  projectId: "fir-b595a",
  storageBucket: "fir-b595a.firebasestorage.app",
  messagingSenderId: "1059756407546",
  appId: "1:1059756407546:web:6141fff045a8a9e89e6743",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth;
