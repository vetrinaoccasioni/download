// Download Bisesi Gianluca — catalogo dei programmi e logica della pagina.
// Nel catalogo ci sono SOLO programmi e app di Gianluca Bisesi.
// I pulsanti «Scarica» / «Apri» funzionano solo per gli utenti registrati
// con email verificata (lo stato arriva da gate.js: window.DOWNLOAD_ABILITATO
// e l'evento «download-gate»). I contatori di aperture/scaricamenti stanno
// su Firestore (progetto «vetrina-occasioni», raccolta «download-contatori»,
// un documento per programma): se un conteggio non è leggibile NON viene
// mostrato nessun numero.

var CATEGORIE = [
  "Tutte",
  "Produttività",
  "Utilità",
  "Lavoro",
  "Salute e benessere",
  "Creatività",
  "Annunci e risparmio",
  "Cibo",
  "Studio e lingue",
  "Musica e audio",
  "Video"
];

var PROGRAMMI = [
  {
    id: "app-fatture",
    nome: "App Fatture di Bisesi Gianluca",
    categoria: "Produttività",
    tipo: "App web",
    versione: "1.0",
    url: "https://fatture.gianlucabisesisocialmediamanager.space/",
    pulsante: "Apri / Installa",
    requisiti: "Qualsiasi browser moderno",
    evidenza: true,
    descrizione: "Crea e gestisci le tue fatture dal telefono o dal computer, senza installare nulla.",
    lunga: "Un'app semplice per preparare fatture in pochi minuti: dati del cliente, righe con quantità e prezzi, totali calcolati da soli e documento pronto da salvare o stampare. Funziona nel browser e si installa sulla schermata del telefono come un'app vera."
  },
  {
    id: "app-buste-paga",
    nome: "App Buste Paga di Bisesi Gianluca",
    categoria: "Produttività",
    tipo: "App web",
    versione: "1.0",
    url: "https://buste-paga.gianlucabisesisocialmediamanager.space/",
    pulsante: "Apri / Installa",
    requisiti: "Qualsiasi browser moderno",
    descrizione: "Tieni in ordine le tue buste paga e controlla voci, trattenute e netto a colpo d'occhio.",
    lunga: "Un archivio personale per le buste paga: le registri mese per mese e ritrovi subito importi, trattenute e netto percepito, così confronti i periodi e ti accorgi se qualcosa non torna. I dati restano sul tuo dispositivo."
  },
  {
    id: "app-genera-cv",
    nome: "App Genera CV di Bisesi Gianluca",
    categoria: "Lavoro",
    tipo: "App web",
    versione: "1.0",
    url: "https://cv.gianlucabisesisocialmediamanager.space/",
    pulsante: "Apri / Installa",
    requisiti: "Qualsiasi browser moderno",
    descrizione: "Costruisci un curriculum pulito e ordinato, pronto da stampare o inviare in PDF.",
    lunga: "Compili le sezioni una alla volta — dati personali, esperienze, formazione, lingue e competenze — e l'app impagina il curriculum in modo professionale. Alla fine lo scarichi in PDF, pronto per le candidature."
  },
  {
    id: "diario-tratte",
    nome: "Diario Tratte di Bisesi Gianluca",
    categoria: "Lavoro",
    tipo: "App web",
    versione: "1.0",
    url: "https://diario.gianlucabisesisocialmediamanager.space/",
    pulsante: "Apri / Installa",
    requisiti: "Qualsiasi browser moderno",
    descrizione: "Il diario giornaliero di chi guida per lavoro: tratte, chilometri e ore sempre in ordine.",
    lunga: "Pensata per autisti e per chi si sposta per lavoro: ogni giorno annoti partenza, arrivo, chilometri e tempi di guida e di riposo. A fine mese hai un riepilogo chiaro delle tue giornate, utile anche in caso di contestazioni."
  },
  {
    id: "convertitore-file",
    nome: "Convertitore File Bisesi Gianluca",
    categoria: "Utilità",
    tipo: "Servizio online",
    versione: "1.0",
    url: "https://vetrinaoccasioni.site/convertitore-file/",
    pulsante: "Apri / Installa",
    requisiti: "Qualsiasi browser moderno",
    descrizione: "Converti immagini, PDF, documenti, audio e archivi gratis, direttamente nel browser.",
    lunga: "Carichi un file, scegli il formato di arrivo e scarichi il risultato: immagini (PNG, JPG, WebP e altri), PDF, documenti Word, testi, audio e archivi ZIP. La conversione avviene nel tuo browser: i file non lasciano mai il tuo dispositivo."
  },
  {
    id: "editor-pdf",
    nome: "Editor PDF Bisesi Gianluca",
    categoria: "Utilità",
    tipo: "Servizio online",
    versione: "1.0",
    url: "https://vetrinaoccasioni.site/editor-pdf/",
    pulsante: "Apri / Installa",
    requisiti: "Qualsiasi browser moderno",
    evidenza: true,
    descrizione: "Modifica i PDF nel browser: testo, firme, immagini, pagine da unire, ruotare o togliere.",
    lunga: "Apri un PDF e lo lavori come un documento: aggiungi e correggi testi, inserisci la tua firma e le immagini, compila i moduli, unisci più PDF o riordina le pagine. Alla fine scarichi il PDF modificato. Tutto avviene nel tuo browser, senza caricare i documenti su server esterni."
  },
  {
    id: "programma-assistenza-remota",
    nome: "Programma Assistenza Remota GB",
    categoria: "Utilità",
    tipo: "Programma Windows (ZIP)",
    versione: "1.0",
    url: "https://vetrinaoccasioni.site/assistenza-remota/programma-assistenza-remota.zip",
    pulsante: "Scarica",
    requisiti: "Windows",
    evidenza: true,
    badge: "Attivazione in completamento: si scarica ora, il controllo completo parte dopo il collaudo",
    descrizione: "Il programma per ricevere assistenza a distanza da Gianluca, con codice di sessione e consenso sempre visibile.",
    lunga: "È il programma che la persona assistita avvia sul proprio computer Windows per permettere a Gianluca di vedere lo schermo e, a controllo attivo, guidare mouse e tastiera. Si avvia solo a mano, chiede un codice di sessione, mostra sempre che il controllo è attivo e si chiude subito con il pulsante di stop o con il tasto ESC. Il pacchetto ZIP contiene il programma e le istruzioni; l'attivazione completa del servizio parte dopo il collaudo su PC Windows."
  },
  {
    id: "fumetti",
    nome: "Fumetti Bisesi Gianluca",
    categoria: "Creatività",
    tipo: "Servizio online",
    versione: "1.0",
    url: "https://vetrinaoccasioni.site/fumetti/",
    pulsante: "Apri / Installa",
    requisiti: "Qualsiasi browser moderno",
    nuovo: true,
    descrizione: "Crea le tue strisce a fumetti con personaggi e nuvolette disegnati da noi, e scaricale in PNG.",
    lunga: "Un editor di fumetti nel browser: scegli quante vignette vuoi, metti gli sfondi, trascini i personaggi originali, cambi loro i colori, aggiungi nuvolette di dialogo, pensieri e urla, didascalie e oggetti. Alla fine scarichi la striscia in PNG o la stampi, e i progetti restano salvati sul tuo dispositivo."
  },
  {
    id: "app-centri-sportivi",
    nome: "App Centri Sportivi di Bisesi Gianluca",
    categoria: "Salute e benessere",
    tipo: "App web",
    versione: "1.0",
    url: "https://centri-sportivi.gianlucabisesisocialmediamanager.space/",
    pulsante: "Apri / Installa",
    requisiti: "Qualsiasi browser moderno",
    descrizione: "Trova e tieni a portata di mano palestre e centri sportivi, con le informazioni che ti servono.",
    lunga: "Un'app per cercare centri sportivi e organizzare le tue attività: schede con servizi e contatti tramite pulsanti, così trovi in fretta il posto giusto per allenarti vicino a te."
  },
  {
    id: "app-dieta",
    nome: "La Mia Dieta Personalizzata di Bisesi Gianluca",
    categoria: "Salute e benessere",
    tipo: "App web",
    versione: "1.0",
    url: "https://dieta.gianlucabisesisocialmediamanager.space/",
    pulsante: "Apri / Installa",
    requisiti: "Qualsiasi browser moderno",
    descrizione: "Il tuo piano alimentare personale, costruito sulle tue misure e sui tuoi obiettivi.",
    lunga: "Inserisci i tuoi dati e i tuoi obiettivi e l'app ti aiuta a costruire un piano alimentare su misura, con i pasti organizzati giorno per giorno. Un supporto pratico per seguire la dieta con costanza, dal telefono."
  },
  {
    id: "vetrina-lavoro",
    nome: "Vetrina Lavoro",
    categoria: "Lavoro",
    tipo: "Servizio online",
    versione: "1.0",
    url: "https://vetrinaoccasioni.site/vetrina-lavoro/",
    pulsante: "Apri / Installa",
    requisiti: "Qualsiasi browser moderno",
    nuovo: true,
    descrizione: "Offerte di lavoro e candidature da tutta Italia: le aziende pubblicano, tu ti candidi col tuo CV.",
    lunga: "Il portale di lavoro della nostra rete: le aziende registrate pubblicano le offerte, che escono solo dopo la nostra approvazione; chi cerca lavoro si registra, carica il proprio CV (o lo crea con l'App Genera CV) e si candida dalla pagina dell'offerta. Dieci categorie, dalla ristorazione alla vigilanza, dall'informatica ai servizi alla persona."
  },
  {
    id: "vetrina-auto",
    nome: "Vetrina Auto",
    categoria: "Annunci e risparmio",
    tipo: "Servizio online",
    versione: "1.0",
    url: "https://vetrinaauto.space/",
    pulsante: "Apri / Installa",
    requisiti: "Qualsiasi browser moderno",
    descrizione: "Annunci di auto, moto, furgoni e camper da tutta Italia: cerca per categoria e città.",
    lunga: "La vetrina dei veicoli della nostra rete: sfogli gli annunci per categoria — auto, moto, furgoni e veicoli commerciali, camper e caravan, ricambi e accessori — poi scegli la città e confronti gli annunci con prezzo e chilometri. Pubblicare un annuncio è gratuito con la registrazione."
  },
  {
    id: "vetrina-duo",
    nome: "Vetrina Duo",
    categoria: "Annunci e risparmio",
    tipo: "Servizio online",
    versione: "1.0",
    url: "https://vetrinaoccasioni.site/vetrina-duo.html",
    pulsante: "Apri / Installa",
    requisiti: "Qualsiasi browser moderno",
    nuovo: true,
    descrizione: "La card sconti del territorio: convenzioni e offerte 2×1 nei negozi aderenti, attiva da febbraio 2027.",
    lunga: "La pagina della card sconti Vetrina Duo: scopri come funziona, quali vantaggi dà nei negozi e nei servizi convenzionati (sconti e formule 2×1) e come aderire. La card costa 4,99 € all'anno, l'accredito per le attività è gratuito e il servizio parte a febbraio 2027."
  },
  {
    id: "app-deliveroo",
    nome: "App Deliveroo di Bisesi Gianluca",
    categoria: "Cibo",
    tipo: "App web",
    versione: "1.0",
    url: "https://deliveroo.gianlucabisesisocialmediamanager.space/",
    pulsante: "Apri / Installa",
    requisiti: "Qualsiasi browser moderno",
    descrizione: "Organizza le tue consegne e le tue ordinazioni di cibo in un'unica app personale.",
    lunga: "Un'app personale per tenere in ordine il mondo delle consegne a domicilio: ristoranti preferiti, ordini e note, tutto sul tuo dispositivo e sempre a portata di tocco."
  },
  {
    id: "app-risolvi",
    nome: "Risolvi Algebra e Geometria di Bisesi Gianluca",
    categoria: "Studio e lingue",
    tipo: "App web",
    versione: "1.0",
    url: "https://risolvi.gianlucabisesisocialmediamanager.space/",
    pulsante: "Apri / Installa",
    requisiti: "Qualsiasi browser moderno",
    descrizione: "Esercizi di algebra e geometria risolti passo passo, per studiare capendo il procedimento.",
    lunga: "Inserisci il problema e l'app ti mostra la risoluzione spiegata passaggio per passaggio: equazioni, espressioni, aree e perimetri delle figure. Pensata per gli studenti che vogliono capire il metodo, non solo il risultato."
  },
  {
    id: "app-traduttore",
    nome: "Traduttore Vocale di Bisesi Gianluca",
    categoria: "Studio e lingue",
    tipo: "App web",
    versione: "1.0",
    url: "https://traduttore.gianlucabisesisocialmediamanager.space/",
    pulsante: "Apri / Installa",
    requisiti: "Qualsiasi browser moderno",
    nuovo: true,
    badge: "A breve",
    descrizione: "Parla nella tua lingua e l'app traduce e legge ad alta voce nella lingua dell'altro.",
    lunga: "Un traduttore pensato per le conversazioni: imposti le due lingue, premi «PARLA», detti la frase e l'app la trascrive, la traduce e la legge ad alta voce nella lingua dell'altra persona — e poi fa lo stesso al contrario. L'indirizzo web è in attivazione: la scheda è già qui, il pulsante si accende appena il certificato del sito è pronto."
  },
  {
    id: "webradio",
    nome: "Web Radio di Gianluca Bisesi",
    categoria: "Musica e audio",
    tipo: "Servizio online",
    versione: "1.0",
    url: "https://vetrinaoccasioni.site/radio/",
    pulsante: "Ascolta gratis",
    requisiti: "Qualsiasi browser moderno; ascolto gratuito con registrazione gratuita",
    nuovo: true,
    descrizione: "La web radio in onda 24 ore su 24 con la voce di Falco: guide utili, meteo, TG nazionale, eventi, feste e sagre di Sicilia.",
    lunga: "La Web Radio di Gianluca Bisesi non trasmette musica: solo contenuti parlati con la voce di Falco — guide utili in audio, il meteo alle 07:00, 13:00 e 19:00, il TG nazionale alle 08:00, 13:30 e 20:30, le bellezze di Termini Imerese e, dalle 17:00, eventi, feste, fiere e sagre del territorio, con l'edizione straordinaria per le grandi notizie. Ogni fascia del palinsesto è cliccabile per riascoltare quello che ti sei perso. L'ascolto è gratuito dopo la registrazione gratuita (con Google oppure con email verificata). C'è anche l'app compagna «App Radio di Bisesi Gianluca»."
  },
  {
    id: "webtv",
    nome: "Web TV di Gianluca Bisesi",
    categoria: "Video",
    tipo: "Servizio online",
    versione: "1.0",
    url: "https://vetrinaoccasioni.site/webtv/",
    pulsante: "Guarda gratis",
    requisiti: "Qualsiasi browser moderno; visione gratuita con registrazione gratuita",
    nuovo: true,
    descrizione: "La web TV in onda 24 ore su 24: i video di Gianluca Bisesi in rotazione continua, come un vero canale.",
    lunga: "La Web TV di Gianluca Bisesi manda in onda a rotazione i video del canale: guide utili, servizi spiegati in video e le bellezze di Termini Imerese, con meteo, TG nazionale ed edizione straordinaria agli orari del palinsesto. Ogni fascia del palinsesto è cliccabile per rivedere il video che ti sei perso. La visione è gratuita dopo la registrazione gratuita (con Google oppure con email verificata). C'è anche l'app compagna «App Web TV di Bisesi Gianluca»."
  }
];

// ---------- Contatori Firestore (sola lettura pubblica + incremento al clic) ----------

var contatori = {}; // id programma -> numero, SOLO se letto davvero da Firestore

function urlFirestore(percorso) {
  var cfg = window.FIREBASE_CONFIG || {};
  return "https://firestore.googleapis.com/v1/projects/" + cfg.projectId +
    "/databases/(default)/documents/" + percorso + "?key=" + cfg.apiKey;
}

function caricaContatori() {
  var cfg = window.FIREBASE_CONFIG || {};
  if (!cfg.apiKey || !cfg.projectId) return;
  fetch(urlFirestore("download-contatori"))
    .then(function (r) { if (!r.ok) throw new Error("lettura non riuscita"); return r.json(); })
    .then(function (dati) {
      (dati.documents || []).forEach(function (doc) {
        var parti = (doc.name || "").split("/");
        var id = parti[parti.length - 1];
        var campi = doc.fields || {};
        var n = campi.conteggio && campi.conteggio.integerValue;
        if (id && n !== undefined) contatori[id] = parseInt(n, 10) || 0;
      });
      aggiornaTestiContatori();
    })
    .catch(function () { /* contatori non leggibili: non si mostra nessun numero */ });
}

function incrementaContatore(id) {
  var cfg = window.FIREBASE_CONFIG || {};
  if (!cfg.apiKey || !cfg.projectId) return;
  var documento = "projects/" + cfg.projectId + "/databases/(default)/documents/download-contatori/" + id;
  fetch("https://firestore.googleapis.com/v1/projects/" + cfg.projectId +
    "/databases/(default)/documents:commit?key=" + cfg.apiKey, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        writes: [{
          transform: {
            document: documento,
            fieldTransforms: [{ fieldPath: "conteggio", increment: { integerValue: "1" } }]
          }
        }]
      })
    }).then(function () {
      if (typeof contatori[id] === "number") {
        contatori[id] += 1;
        aggiornaTestiContatori();
      }
    }).catch(function () { /* incremento non riuscito: il programma si apre lo stesso */ });
}

// ---------- Rendering del catalogo ----------

function el(tag, classe, testo) {
  var e = document.createElement(tag);
  if (classe) e.className = classe;
  if (testo !== undefined) e.textContent = testo;
  return e;
}

function testoContatore(p) {
  if (typeof contatori[p.id] !== "number") return "";
  var n = contatori[p.id];
  return p.pulsante === "Scarica"
    ? "⬇️ " + n + (n === 1 ? " scaricamento" : " scaricamenti")
    : "👆 " + n + (n === 1 ? " apertura" : " aperture");
}

function aggiornaTestiContatori() {
  PROGRAMMI.forEach(function (p) {
    document.querySelectorAll('[data-contatore="' + p.id + '"]').forEach(function (nodo) {
      nodo.textContent = testoContatore(p);
      nodo.style.display = testoContatore(p) ? "block" : "none";
    });
  });
}

function vaiAlBlocco() {
  var blocco = document.getElementById("blocco-registrazione");
  if (blocco) {
    blocco.style.display = "block";
    blocco.scrollIntoView({ behavior: "smooth", block: "center" });
    blocco.classList.remove("evidenziato");
    void blocco.offsetWidth; // riavvia l'animazione
    blocco.classList.add("evidenziato");
  }
}

function apriProgramma(p) {
  if (!window.DOWNLOAD_ABILITATO) { vaiAlBlocco(); return; }
  incrementaContatore(p.id);
  window.open(p.url, "_blank", "noopener");
}

function creaPulsanteAzione(p, grande) {
  var b = document.createElement("button");
  b.type = "button";
  b.className = "pulsante btn-azione-dl" + (grande ? " btn-grande" : "");
  b.textContent = (window.DOWNLOAD_ABILITATO ? "" : "🔒 ") + p.pulsante;
  b.setAttribute("data-azione", p.id);
  b.addEventListener("click", function () { apriProgramma(p); });
  return b;
}

function creaScheda(p) {
  var card = el("article", "scheda");
  var testa = el("div", "scheda-testa");
  testa.appendChild(el("span", "scheda-tipo", p.tipo));
  testa.appendChild(el("span", "scheda-categoria", p.categoria));
  card.appendChild(testa);
  if (p.badge) card.appendChild(el("p", "scheda-badge", p.badge));
  card.appendChild(el("h3", "scheda-nome", p.nome));
  card.appendChild(el("p", "scheda-desc", p.descrizione));
  var conta = el("p", "scheda-contatore", testoContatore(p));
  conta.setAttribute("data-contatore", p.id);
  conta.style.display = testoContatore(p) ? "block" : "none";
  card.appendChild(conta);
  var azioni = el("p", "scheda-azioni");
  azioni.appendChild(creaPulsanteAzione(p, false));
  var btnDett = document.createElement("button");
  btnDett.type = "button";
  btnDett.className = "pulsante pulsante-secondario";
  btnDett.textContent = "Dettagli";
  btnDett.addEventListener("click", function () { mostraDettaglio(p); });
  azioni.appendChild(btnDett);
  card.appendChild(azioni);
  return card;
}

function mostraDettaglio(p) {
  var box = document.getElementById("dettaglio");
  if (!box) return;
  box.innerHTML = "";
  box.appendChild(el("h2", "", p.nome));
  if (p.badge) box.appendChild(el("p", "scheda-badge", p.badge));
  box.appendChild(el("p", "", p.lunga));
  var tab = el("div", "dettaglio-meta");
  tab.appendChild(el("p", "", "Categoria: " + p.categoria));
  tab.appendChild(el("p", "", "Tipo: " + p.tipo));
  tab.appendChild(el("p", "", "Versione: " + p.versione));
  tab.appendChild(el("p", "", "Requisiti: " + p.requisiti));
  var conta = el("p", "scheda-contatore", testoContatore(p));
  conta.setAttribute("data-contatore", p.id);
  conta.style.display = testoContatore(p) ? "block" : "none";
  tab.appendChild(conta);
  box.appendChild(tab);
  var azioni = el("p", "scheda-azioni");
  azioni.appendChild(creaPulsanteAzione(p, true));
  var chiudi = document.createElement("button");
  chiudi.type = "button";
  chiudi.className = "pulsante pulsante-secondario";
  chiudi.textContent = "Chiudi";
  chiudi.addEventListener("click", function () {
    box.style.display = "none";
    box.innerHTML = "";
  });
  azioni.appendChild(chiudi);
  box.appendChild(azioni);
  box.style.display = "block";
  box.scrollIntoView({ behavior: "smooth", block: "center" });
}

function riempiSezione(idContenitore, lista) {
  var c = document.getElementById(idContenitore);
  if (!c) return;
  c.innerHTML = "";
  lista.forEach(function (p) { c.appendChild(creaScheda(p)); });
}

// ---------- Ricerca e filtri ----------

var categoriaAttiva = "Tutte";
var testoRicerca = "";

function applicaFiltri() {
  var q = testoRicerca.trim().toLowerCase();
  var lista = PROGRAMMI.filter(function (p) {
    var okCat = categoriaAttiva === "Tutte" || p.categoria === categoriaAttiva;
    var okTesto = !q || (p.nome + " " + p.descrizione + " " + p.categoria).toLowerCase().indexOf(q) !== -1;
    return okCat && okTesto;
  });
  riempiSezione("griglia-catalogo", lista);
  var vuoto = document.getElementById("catalogo-vuoto");
  if (vuoto) vuoto.style.display = lista.length ? "none" : "block";
}

function creaFiltri() {
  var box = document.getElementById("filtri-categorie");
  if (!box) return;
  CATEGORIE.forEach(function (cat) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (cat === categoriaAttiva ? " chip-attiva" : "");
    b.textContent = cat;
    b.addEventListener("click", function () {
      categoriaAttiva = cat;
      box.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("chip-attiva"); });
      b.classList.add("chip-attiva");
      applicaFiltri();
    });
    box.appendChild(b);
  });
  var input = document.getElementById("ricerca");
  if (input) input.addEventListener("input", function () {
    testoRicerca = input.value;
    applicaFiltri();
  });
}

// Quando gate.js cambia lo stato, i pulsanti mostrano o tolgono il lucchetto.
document.addEventListener("download-gate", function () {
  document.querySelectorAll("[data-azione]").forEach(function (b) {
    var id = b.getAttribute("data-azione");
    var p = PROGRAMMI.filter(function (x) { return x.id === id; },
)[0];
    if (p) b.textContent = (window.DOWNLOAD_ABILITATO ? "" : "🔒 ") + p.pulsante;
  });
});

document.addEventListener("DOMContentLoaded", function () {
  riempiSezione("griglia-evidenza", PROGRAMMI.filter(function (p) { return p.evidenza; }));
  riempiSezione("griglia-nuove", PROGRAMMI.filter(function (p) { return p.nuovo; }));
  creaFiltri();
  applicaFiltri();
  caricaContatori();
});
