// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAS73agcX6yCEfFvesKIUiX8I55xUs1K_4",
  authDomain: "phoenix-b1853.firebaseapp.com",
  projectId: "phoenix-b1853",
  storageBucket: "phoenix-b1853.appspot.com",
  messagingSenderId: "1083280389217",
  appId: "1:1083280389217:web:bb6ce5b9ad41e92b126620",
  measurementId: "G-CPEFEPSCB9"
};


// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const storage = getStorage(app); 