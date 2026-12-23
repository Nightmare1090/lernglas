// Anmeldung und Speicherung in Firebase. Wird mit esbuild zu ../cloud.js gebaut (siehe README).
import { initializeApp } from 'firebase/app';
import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, doc, runTransaction, collection, getDocs, deleteDoc, connectFirestoreEmulator } from 'firebase/firestore/lite';
const app = initializeApp({ apiKey: 'AIzaSyDVyTf21IHcVZ5MAKpm0uMkb4nNflLyLLQ', authDomain: 'lernglas.firebaseapp.com', projectId: 'lernglas', appId: '1:257061827405:web:744902e54add6fdae7fd04' });
const auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] }), db = getFirestore(app);
if (location.hostname === 'localhost') { connectAuthEmulator(auth, 'http://localhost:9099', { disableWarnings: true }); connectFirestoreEmulator(db, 'localhost', 8080); }
// Aus dem Spitznamen wird eine technische Adresse, an die nie eine Mail geht.
const adr = n => 'u' + [...new TextEncoder().encode(n)].map(x => x.toString(16).padStart(2, '0')).join('') + '@lernglas.firebaseapp.com';
window.Cloud = {
  bereit: auth.authStateReady(),
  uid: () => auth.currentUser?.uid,
  anmelden: async (n, pw) => (await signInWithEmailAndPassword(auth, adr(n), pw)).user.uid,
  anlegen: async (n, pw) => (await createUserWithEmailAndPassword(auth, adr(n), pw)).user.uid,
  ab: () => signOut(auth),
  // Nur für das Admin-Konto, alle anderen lehnt die Zugriffsregel ab.
  alle: async () => (await getDocs(collection(db, 'profile'))).docs.map(s => ({ uid: s.id, d: s.data().d })),
  loesche: uid => deleteDoc(doc(db, 'profile', uid)),
  // Liest den Stand, lässt ihn zusammenführen und schreibt nur, wenn sich etwas geändert hat.
  abgleich: (uid, misch) => runTransaction(db, async tx => { const r = doc(db, 'profile', uid), s = await tx.get(r), alt = s.exists() ? s.data().d : null, neu = misch(alt); if (neu !== alt) tx.set(r, { d: neu, t: Date.now() }); })
};
