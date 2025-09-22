// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBEX3QxE0AEHAb6cXtIOMQhz1wESYEt2n8",
  authDomain: "surakshaapp-a3b7b.firebaseapp.com",
  projectId: "surakshaapp-a3b7b",
  storageBucket: "surakshaapp-a3b7b.firebasestorage.app",
  messagingSenderId: "1083505467577",
  appId: "1:1083505467577:web:93bee00c886a4b8d993b68",
  measurementId: "G-QTT9VD89TZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);