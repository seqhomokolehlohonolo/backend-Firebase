import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC7HnMWuT5FT2v9bb4-wEraRzWts1bxHbo",
  authDomain: "movies-review-cff30.firebaseapp.com",
  projectId: "movies-review-cff30",
  storageBucket: "movies-review-cff30.firebasestorage.app",
  messagingSenderId: "394806752573",
  appId: "1:394806752573:web:fc9732aa5cae2190140154",
  measurementId: "G-GYSNS44BKK"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export default db;
