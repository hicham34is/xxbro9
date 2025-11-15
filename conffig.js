// Firebase modular initialization (ES module)
// Import the functions you need from the SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAs1OqmwN0RTEfYFjpURmQgo64RbNfhLl0",
  authDomain: "hicham-market.firebaseapp.com",
  databaseURL: "https://hicham-market-default-rtdb.firebaseio.com",
  projectId: "hicham-market",
  storageBucket: "hicham-market.firebasestorage.app",
  messagingSenderId: "990545425988",
  appId: "1:990545425988:web:9ba90f9f3a5a3794e5ee11",
  measurementId: "G-B887PVVWCE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Export for use in other modules
export { firebaseConfig, app, database };