// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDaziy6hvj-7hloXrk0Ogaxr_2Z4SKiVsE",
  authDomain: "srigenetic.firebaseapp.com",
  projectId: "srigenetic",
  storageBucket: "srigenetic.firebasestorage.app",
  messagingSenderId: "395149769761",
  appId: "1:395149769761:web:55656009be8fcfbc097760",
  measurementId: "G-PTQ9Q9CDT2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);