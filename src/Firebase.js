// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";
// import { getDatabase } from "firebase/database";
// import { getStorage } from "firebase/storage";


// const firebaseConfig = {
//   apiKey: "AIzaSyBtWcHySlilDZUOxh5iDb3OjmLwg-hQ7nM",
//   authDomain: "authentication-35aca.firebaseapp.com",
//   databaseURL: "https://authentication-35aca-default-rtdb.firebaseio.com",
//   projectId: "authentication-35aca",
//   storageBucket: "authentication-35aca.firebasestorage.app",
//   messagingSenderId: "627463058914",
//   appId: "1:627463058914:web:060be55dfdf771d38035bb"
// };

// // Initialize Firebase App
// export const app = initializeApp(firebaseConfig);

// // Initialize Firebase Authentication and Firestore, passing the 'app' instance
// export const auth = getAuth(app);
// export const db = getFirestore(app);
// export const database = getDatabase(app);
// export const storage = getStorage(app);



import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics"; // Uncomment if using Analytics
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
// import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAtiNgYxvVRrD6sZurlUjz53StYvzsG1Yw",
  authDomain: "chatsapp-dee8f.firebaseapp.com",
  databaseURL: "https://chatsapp-dee8f-default-rtdb.firebaseio.com",
  projectId: "chatsapp-dee8f",
  storageBucket: "chatsapp-dee8f.appspot.com",
  messagingSenderId: "1036086790113",
  appId: "1:1036086790113:web:609e001c846b2b6d2f34a0",
  measurementId: "G-RJ9NNLP4KZ"
};


// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// export const analytics = getAnalytics(app); // Uncomment if using Analytics
export const auth = getAuth(app);
// export const db = getFirestore(app);
export const storage = getStorage(app);
export const db = getDatabase(app);
