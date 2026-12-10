
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyB2875S-o_UpfHEKo5wDhqx-StY_u67L3M",
  authDomain: "halal-acts.firebaseapp.com",
  projectId: "halal-acts",
  storageBucket: "halal-acts.firebasestorage.app",
  messagingSenderId: "838784089419",
  appId: "1:838784089419:web:9f2889a0d0a7eea0df7cce",
  measurementId: "G-BD5E8B9Q86"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
