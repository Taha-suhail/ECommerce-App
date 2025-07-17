import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// Optionally import the services that you want to use
// import {...} from 'firebase/auth';
// import {...} from 'firebase/database';
// import {...} from 'firebase/firestore';
// import {...} from 'firebase/functions';
// import {...} from 'firebase/storage';

// Initialize Firebase
const firebaseConfig = {
  apiKey: "AIzaSyAH9bYzNaGqvL3zsp7_nx-VgWx7Hn46Q08",
  authDomain: "smart-ecommerce-app-1341c.firebaseapp.com",
  projectId: "smart-ecommerce-app-1341c",
  storageBucket: "smart-ecommerce-app-1341c.firebasestorage.app",
  messagingSenderId: "1070249738306",
  appId: "1:1070249738306:web:ba769cb9f8ca2fd11f6ddb",
};

const app = initializeApp(firebaseConfig);
initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };
// For more information on how to access Firebase in your project,
// see the Firebase documentation: https://firebase.google.com/docs/web/setup#access-firebase
