// Firebase beállítás (nem titkos: az adatokat a Firestore szabályai védik).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBL-3QnDN-yK3kxXI_JBXndpPoa_cPFzE8",
  authDomain: "karate-jelenlet.firebaseapp.com",
  projectId: "karate-jelenlet",
  storageBucket: "karate-jelenlet.firebasestorage.app",
  messagingSenderId: "838640393916",
  appId: "1:838640393916:web:c4686cd9650318a94b7ab9"
};

// Google belépés gomb (Android Chrome miatt). A Firebase konzolban:
// Authentication → Sign-in method → Google → Web SDK configuration → Web client ID
window.GOOGLE_CLIENT_ID = "";
