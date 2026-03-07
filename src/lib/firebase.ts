
// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "studio-jnfi0",
  "appId": "1:19382130564:web:5fb4b85e7a50570fd22fd1",
  "apiKey": "AIzaSyDA2BoA1bNK2yvan5HbbhARFR7nvd6tJQE",
  "authDomain": "studio-jnfi0.firebaseapp.com",
  "storageBucket": "studio-jnfi0.appspot.com",
  "messagingSenderId": "19382130564"
};

// Initialize Firebase
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

const auth = getAuth(app);

export { app, auth };
