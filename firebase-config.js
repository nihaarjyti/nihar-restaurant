// Firebase config for project: nihar-restaurant
// Verified live in Firebase Console 28 Nov 2026 as bishalgaminglive@gmail.com
// Project ID: nihar-restaurant, Project number: 563528529754
// Web App already exists, named "nihar-restaurant"

const firebaseConfig = {
  apiKey: "AIzaSyDi9kVMvoZ1DaZBgC5HcvPQPmI3Y3P6gQM",
  authDomain: "nihar-restaurant.firebaseapp.com",
  databaseURL: "https://nihar-restaurant-default-rtdb.firebaseio.com",
  projectId: "nihar-restaurant",
  storageBucket: "nihar-restaurant.firebasestorage.app",
  messagingSenderId: "563528529754",
  appId: "1:563528529754:web:6818cacef160c1b39f2563",
  measurementId: "G-STJTFKTDG3"
};

// Neeche kuch change mat karo
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
