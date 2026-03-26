import {getAuth, GoogleAuthProvider} from "firebase/auth"
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "loginsmartbuy.firebaseapp.com",
  projectId: "loginsmartbuy",
  storageBucket: "loginsmartbuy.firebasestorage.app",
  messagingSenderId: "168812104",
  appId: "1:168812104:web:93f9d128c867fbac30c27d"
};

const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
const provider=new GoogleAuthProvider()

export{auth, provider}
 