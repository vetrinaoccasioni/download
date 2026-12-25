// Blocco dei pulsanti «Scarica» / «Apri» per chi non è registrato con
// email verificata. Regola ferrea di Gianluca: il catalogo di Download
// Bisesi Gianluca si sfoglia liberamente, ma scaricare e aprire i programmi
// è GRATUITO solo dopo la registrazione gratuita con email verificata
// (link di Firebase oppure codice OTP via email: il segno OTP sta su
// Firestore «utenti»/<uid>).
// gate.js NON nasconde il catalogo: imposta window.DOWNLOAD_ABILITATO,
// mostra/nasconde il riquadro di registrazione e avvisa download.js con
// l'evento «download-gate» a ogni cambio di stato.
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const blocco = document.getElementById("blocco-registrazione");
const bloccoExtra = document.getElementById("blocco-extra");
const notaStato = document.getElementById("gate-stato");

window.DOWNLOAD_ABILITATO = false;
window.DOWNLOAD_STATO = "verifica"; // verifica | attivo | ospite | da-verificare

// L'utente è abilitato SOLO se: loggato E email verificata
// (verifica via link Firebase oppure verifica OTP registrata dal server).
async function utenteAbilitato(user, db) {
  if (!user) return false;
  if (user.emailVerified) return true;
  if (db) {
    try {
      const snap = await getDoc(doc(db, "utenti", user.uid));
      if (snap.exists() && snap.data().otpVerificato === true) return true;
    } catch (e) { /* Firestore non raggiungibile: resta solo la verifica via link */ }
  }
  return false;
}

function impostaStato(stato, extra) {
  window.DOWNLOAD_STATO = stato;
  window.DOWNLOAD_ABILITATO = stato === "attivo";
  if (blocco) blocco.style.display = window.DOWNLOAD_ABILITATO ? "none" : "block";
  if (bloccoExtra) {
    bloccoExtra.textContent = extra || "";
    bloccoExtra.style.display = extra ? "block" : "none";
  }
  if (notaStato) {
    notaStato.textContent =
      stato === "attivo" ? "✅ Account attivo: puoi scaricare e aprire tutti i programmi." :
      stato === "da-verificare" ? "Il tuo account c'è già, ma l'email non è ancora verificata: completa la verifica per sbloccare i pulsanti." :
      stato === "ospite" ? "Stai sfogliando il catalogo come ospite: per scaricare e aprire i programmi serve la registrazione gratuita con email verificata." :
      "";
    notaStato.style.display = notaStato.textContent ? "block" : "none";
  }
  document.dispatchEvent(new CustomEvent("download-gate", {
    detail: { abilitato: window.DOWNLOAD_ABILITATO, stato: stato }
  }));
}

const cfg = window.FIREBASE_CONFIG || {};
if (!cfg.apiKey || cfg.apiKey === "DA_INSERIRE") {
  impostaStato("ospite", "La registrazione è in fase di attivazione: riprova più tardi, oppure contattaci via email.");
} else {
  const app = getApps().length ? getApp() : initializeApp(cfg);
  const auth = getAuth(app);
  const db = getFirestore(app);
  // Finché Firebase non risponde, i pulsanti restano bloccati.
  impostaStato("verifica", "");
  onAuthStateChanged(auth, async (user) => {
    if (await utenteAbilitato(user, db)) {
      impostaStato("attivo", "");
    } else if (user) {
      impostaStato("da-verificare",
        "Hai già un account, ma la tua email non è ancora verificata: apri «Il mio account» e completa la verifica (link via email o codice OTP) per iniziare a scaricare.");
    } else {
      impostaStato("ospite", "");
    }
  });
}
