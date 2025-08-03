


// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBOcA4qMWTC1_68F_z2AKNcZ-3LmFNGaSE",
  authDomain: "assignment-11-b524e.firebaseapp.com",
  projectId: "assignment-11-b524e",
  storageBucket: "assignment-11-b524e.firebasestorage.app",
  messagingSenderId: "880277640279",
  appId: "1:880277640279:web:6d88a847da1fbba4187f12"
};
// const firebaseConfig = {
//   apiKey: "AIzaSyBOcA4qMWTC1_68F_z2AKNcZ-3LmFNGaSE",
//   authDomain: "assignment-11-b524e.firebaseapp.com",
//   projectId: "assignment-11-b524e",
//   storageBucket: "assignment-11-b524e.firebasestorage.app",
//   messagingSenderId: "880277640279",
//   appId: "1:880277640279:web:6d88a847da1fbba4187f12"
// };

// 58-5-7min

// Initialize Firebase
 const app = initializeApp(firebaseConfig);


// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);






// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";


// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: import.meta.env.VITE_apiKey,
//   authDomain: import.meta.env.VITE_authDomain,
//   projectId: import.meta.env.VITE_projectId,
//   storageBucket: import.meta.env.VITE_storageBucket,
//   messagingSenderId: import.meta.env.VITE_messagingSenderId,
//   appId: import.meta.env.VITE_appId
// };
// console.log*(firebaseConfig);



// // Initialize Firebase
//  const app = initializeApp(firebaseConfig);


// // Initialize Firebase Authentication and get a reference to the service
// export const auth = getAuth(app);
