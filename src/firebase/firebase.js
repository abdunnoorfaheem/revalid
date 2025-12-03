import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyDjyovx_biR6r0zOFyMLGPCvCffbaR7_GA",
  authDomain: "revalid-3fc01.firebaseapp.com",
  projectId: "revalid-3fc01",
  storageBucket: "revalid-3fc01.firebasestorage.app",
  messagingSenderId: "478243675794",
  appId: "1:478243675794:web:975d5e0ed0df939aff904b"
};


const app = initializeApp(firebaseConfig);
const auth =getAuth(app);

export {app,auth}