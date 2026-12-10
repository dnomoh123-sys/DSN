import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
export const firebaseConfig = {
  apiKey: "AIzaSyAG8K8W98W3_KeNuCsOH_3R3Kx7PtfVEZs",
  authDomain: "dsn-99.firebaseapp.com",
  databaseURL: "https://dsn-99-default-rtdb.firebaseio.com",
  projectId: "dsn-99",
  storageBucket: "dsn-99.firebasestorage.app",
  messagingSenderId: "1013218125632",
  appId: "1:1013218125632:web:1ffab2078746063ceabca5",
  measurementId: "G-XX9H9VDK3G"
};
export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);
