// PASTE YOUR FIREBASE WEB CONFIG HERE (Firebase console > Project settings > Your apps > Web app).
// These values are public identifiers, not secrets. Security comes from database.rules.json.
import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getDatabase} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import {getAuth} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
export const firebaseConfig={
  apiKey:"PASTE_API_KEY",
  authDomain:"PASTE_PROJECT_ID.firebaseapp.com",
  databaseURL:"PASTE_DATABASE_URL",
  projectId:"PASTE_PROJECT_ID",
  appId:"PASTE_APP_ID"
};
export const app=initializeApp(firebaseConfig);
export const db=getDatabase(app);
export const auth=getAuth(app);
<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyAG8K8W98W3_KeNuCsOH_3R3Kx7PtfVEZs",
    authDomain: "dsn-99.firebaseapp.com",
    databaseURL: "https://dsn-99-default-rtdb.firebaseio.com",
    projectId: "dsn-99",
    storageBucket: "dsn-99.firebasestorage.app",
    messagingSenderId: "1013218125632",
    appId: "1:1013218125632:web:1ffab2078746063ceabca5",
    measurementId: "G-XX9H9VDK3G"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>
