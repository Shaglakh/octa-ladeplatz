// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Werte aus Firebase-Konsole → Projekteinstellungen → Allgemein → Meine Apps → Web-App kopieren.
// Diese Werte sind NICHT geheim – der Schutz läuft über die Firestore-Regeln und den Zugangscode.
export const firebaseConfig = {
  apiKey: "AIzaSyDulD58_7RxeBX16rkj3uWXxPeHthKSSDM",
  authDomain: "octaevladeapp.firebaseapp.com.",
  projectId: "octaevladeapp",
  storageBucket: "octaevladeapp.firebasestorage.app",
  messagingSenderId: "680872054289",
  appId: "1:680872054289:web:8fd12b33480c9c089eebb0"
};

export const SITE = {
  title: "EV-Ladeplatz",
  // Erscheint unter „Datenschutz“ – Name und Kontaktweg der verantwortlichen Person
  contact: "Stefan Gallinn, erreichbar über die WhatsApp-Gruppe oder mailto:stefan.gallinn@octapharma.com"
};
