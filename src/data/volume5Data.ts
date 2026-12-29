// Dati strutturati integrali estratti dal Volume 5 di 6 dell'Archivio Integrale
// (Sezioni 55–79 del Portale 2 · 99 pp. · 2.850 voci).
// Redazione in lessico accademico formale; riferimenti familiari: padre (Lucio Falace)
// e zio paterno (Paolo Falace).

export interface IsochronousCouplingStep {
  step: number;
  title: string;
  formula: string;
  description: string;
}

export const ISOCHRONOUS_COUPLING_INTRO =
  'Ciclo di Feedback Mente-Spazio · FDL-SYNC: il processo di accoppiamento si avvale di tre passaggi stazionari logici, registrati nella tesi della trilogia scientifica e nel brevetto del Dott. Luca Falace.';

export const ISOCHRONOUS_COUPLING_STEPS: IsochronousCouplingStep[] = [
  {
    step: 1,
    title: 'Emissione EEG Coerente (f)',
    formula: 'f = α, θ (8 Hz – 12 Hz)',
    description:
      "L'attività cerebrale entra in stato meditativo o di focalizzazione cognitiva d'ingegno, riducendo lo spettro delle interferenze termiche neurali.",
  },
  {
    step: 2,
    title: 'Accoppiamento Isocronico (φ)',
    formula: 'φ = Fattore di Risonanza FDL',
    description:
      'Allineamento di fase che connette le portanti cerebrali alle fluttuazioni magnetoelettriche ambientali sintonizzate a 432 Hz.',
  },
  {
    step: 3,
    title: 'Coerenza e Sincronicità (S)',
    formula: 'S = φ(f) di Solvay CERN',
    description:
      "Collasso della coincidenza significativa: l'evento esterno converge con l'intenzione interna in uno stato di picco d'ingegno.",
  },
];

// Paper 4 (DOI 10.5281/zenodo.20414984) — 10 risultati scientifici e nota MAEE / 51.625 GHz (Vol. 5 §62 p.16)
export const ZENODO_PAPER4_KEY_RESULTS: {
  citationDoi: string;
  protocolNote: string;
  results: string[];
} = {
  citationDoi: '10.5281/zenodo.20414984',
  protocolNote:
    'Il meccanismo di amplificazione energetica endogena (MAEE) e il protocollo sperimentale AIC-Sync® modellano la coerenza interemisferica superiore al 90% e la risonanza molecolare sul DNA alla frequenza millimetrica (EHF) di 51,625 GHz (±100 MHz).',
  results: [
    "Formalizzazione dell'Intento (AIC): attività cognitiva intesa non come epifenomeno, ma come flusso quantificabile.",
    "Derivazione dell'Unità Sincronica (US): US = Tr(C)/Δt.",
    'Postulazione del Potenziale Scalare (φ): φ = ∫AIC(t) dt.',
    'Estensione della Metrica di Einstein: G_μν + Λg_μν = κ(T_μν + T^φ_μν).',
    'Riformulazione delle Equazioni di Maxwell con termini β∇φ e γ∇φ.',
    'Meccanismo di Trasduzione (MAEE): Eout(t) = η∫[Im(t) · Bc(t)] dt.',
    'Risonanza EHF-DNA: interazione millimetrica a 51,625 GHz (±100 MHz).',
    'Modellizzazione della quantizzazione della realtà in 9 Livelli: ΔS = φ(f2) − φ(f1).',
    "Sviluppo dell'Algoritmo di Induzione (AIC-Sync®) per la rilevazione e il supporto del picco creativo.",
    'Sintesi del Campo Unificato HZ — Legge di Risonanza Sincronica: S = φ(f), unificazione dei domini informativo, energetico e materico.',
  ],
};

// Opera Omnia Antologia — 7 Dipartimenti (Vol. 5 §69 pp.30–37)
export interface OperaOmniaDepartment {
  roman: string;
  title: string;
  description: string;
}

export const OPERA_OMNIA_7_DEPARTMENTS: OperaOmniaDepartment[] = [
  {
    roman: 'I',
    title: 'Biografia Intellettuale Certificata',
    description:
      'Titoli accademici, abilitazione e attività di docenza (2005–2016), crediti formativi universitari (24 CFU), premi istituzionali ed esperienze imprenditoriali del Dott. Luca Falace.',
  },
  {
    roman: 'II',
    title: 'Atto Notarile, Statuto e Archivio Storico',
    description:
      'Analisi temporale certificata (2005–2025), pre-atto notarile, statuto originario e tutela di anteriorità dei depositi documentali.',
  },
  {
    roman: 'III',
    title: 'Teoria Coerente e Nove Livelli della Sincronicità',
    description:
      'Formulazione biofisica sul Campo Unificato AIC-EC-HZ, Legge di Risonanza Sincronica S = φ(f) e classificazione sistematica dei Nove Livelli della Sincronicità.',
  },
  {
    roman: 'IV',
    title: "Registro dei Brevetti d'Ingegno (Luca Falace e Lucio Falace)",
    description:
      "I 3 brevetti industriali UIBM e le 41 invenzioni registrate del Dott. Luca Falace, in continuità con i 46 brevetti internazionali del padre Lucio Falace (WIPO Patentscope).",
  },
  {
    roman: 'V',
    title: "Catalogo Generale delle Opere d'Arte e Patrimonio Teatrale",
    description:
      "Repertorio delle opere d'arte e installazioni depositate presso il Ministero della Cultura (SIAE OLAF, DDS Discoteca di Stato, Museo MAXXI) e documentazione dell'attività teatrale, televisiva e cinematografica dello zio paterno Paolo Falace.",
  },
  {
    roman: 'VI',
    title: 'Antologia delle Monografie SBN (6 Anteprime Editoriali)',
    description:
      "Riproduzione protetta delle premesse e dei primi capitoli (fino a pagina 15 o 16) delle sei opere fondamentali dell'autore catalogate nel circuito OPAC SBN / SIAE.",
  },
  {
    roman: 'VII',
    title: 'Reportage Televisivi, Rassegna Premi e Documentari',
    description:
      'Partecipazioni televisive nazionali (RAI 2, Italia 1 Mediaset, Premio Ecomondo 2014) e indice storiografico dei 30 episodi documentari sulla fisica quantistica e sul Campo Unificato.',
  },
];

// Biblioteca Digitale — Tutte le 6 Anteprime Editoriali SBN (Vol. 5 §69 pp.22–30, 40–41)
export interface BookEditorialPreview {
  id: string;
  title: string;
  year: string;
  publisher: string;
  identifier: string;
  stopPage: number;
  copyrightNotice: string;
  sections: { heading: string; text: string }[];
  externalUrl?: string;
}

export const BOOK_EDITORIAL_PREVIEWS_6: BookEditorialPreview[] = [
  {
    id: 'opera-celeste-2005',
    title: "L'Opera Celeste — Romanzo Alchemico Filosofico",
    year: '2005',
    publisher: 'O.R.O. Edizioni (2ª ristampa: Gruppo Editoriale L’Espresso, 2010)',
    identifier: 'ISBN 88-901926-0-7 · SBN IT/ICCU/NAP/0339379',
    stopPage: 16,
    copyrightNotice:
      "La consultazione parziale autorizzata (pp. 1–16) si arresta a pagina 16 in ottemperanza ai diritti di tutela d'autore SBN. L'opera integrale comprende 41 schemi originali, 12 Rivelazioni ed esposizione clinica sul Sincronismo.",
    externalUrl: 'https://www.amazon.it/Luca-Falace/e/B008KI1BZC',
    sections: [
      {
        heading: 'Frontespizio e Scheda di Prima Edizione',
        text: "«L'Unico Verso per l'Universo è Verso l'Unione perché l'Universo è in noi.» Prima edizione: luglio 2005, O.R.O. Edizioni (ISBN 88-901926-0-7); seconda ristampa: 2010 in collaborazione con Gruppo Editoriale L'Espresso (ilmiolibro). Testo, schemi, disegni e opere depositati presso Ministero per i Beni Culturali, Istituto Nazionale della Grafica, SIAE OLAF e DDS Discoteca di Stato.",
      },
      {
        heading: 'Prefazione (Parti I–III)',
        text: "«L'Uomo Celeste è colui che riesce a unire sapientemente gli opposti: la creatività con la ragione, l'amore con l'intelligenza, il cuore con l'intelletto.» Il mito e il simbolo, lo spazio e il tempo, l'essere e l'avere, l'arte e la scienza costituiscono le chiavi di lettura del romanzo. Attraverso la figura dell'autore-filosofo Lucas e del giovane antropologo suo interlocutore, l'opera rielabora in forma narrativa l'archetipo della ricerca del Graal inteso come ricerca dell'equilibrio interiore e della conoscenza unificata.",
      },
      {
        heading: 'Presentazione (Parti I–IV)',
        text: "Il dipinto «Verso l'Unione» funge da asse iconografico dell'intera narrazione: la sua decodifica richiede strumenti tratti dalla storia dell'arte, dall'etnologia, dall'antropologia culturale e dalla storia delle tradizioni popolari. Temi centrali dell'opera sono l'unione, la consapevolezza e la comprensione dei segni e dei simboli ricorrenti nell'esperienza umana.",
      },
      {
        heading: 'Parte I — La Dimensione Interna e Cap. I',
        text: "«Chi s'innamora del mistero della creazione percorre il livello più alto della conoscenza umana.» Nel Capitolo I («La ricerca dell'anima gemella»), la narrazione prende avvio a Tenerife nell'agosto 1989 con la visione di una grande tela figurativa esposta in un'abitazione affacciata sull'oceano, punto d'innesco del percorso ermeneutico e simbolico.",
      },
    ],
  },
  {
    id: 'archetipi-simboli-2005',
    title: 'Archetipi, Simboli e Sincronicità',
    year: '2005',
    publisher: 'Centro Culturale Arte & Scienza (deposito SIAE OLAF)',
    identifier: 'Deposito Opere Inedite SIAE — Sez. OLAF · MiC',
    stopPage: 16,
    copyrightNotice:
      'La consultazione parziale autorizzata (pp. 1–16) si arresta a pagina 16 in ottemperanza ai diritti di tutela SIAE OLAF. Il volume completo include 12 capitoli originali sulla fenomenologia degli eventi paralleli.',
    sections: [
      {
        heading: 'Prefazione — Archetipi, Simboli e Sincronicità',
        text: "Il saggio articola i tre concetti cardine: gli archetipi (modelli primordiali dell'inconscio collettivo descritti da C. G. Jung), i simboli (dal greco sýmbolon, veicoli di conoscenza trascendente) e le sincronicità (coincidenze significative tra mondo interiore ed eventi esterni), richiamando il monito delfico «Gnōthi Seautón — Nosce te Ipsum».",
      },
      {
        heading: 'Indice dei Capitoli (Parti I–IV)',
        text: 'Parte I — Archetipi e coincidenze nella natura degli esseri umani (Cap. 1–3) · Parte II — Simboli e introduzione ai Sincronismi Creativi (Cap. 4–6) · Parte III — Sincronicità, teoria della relatività e coincidenze relative (Cap. 7–9) · Parte IV — Il segreto della manifestazione e interazione con gli eventi paralleli (Cap. 10–12).',
      },
      {
        heading: 'Introduzione (Parti I–II)',
        text: "Frutto di oltre un decennio di osservazione razionale e quotidiana della fenomenologia delle coincidenze, l'opera individua tre fattori determinanti nelle configurazioni sincroniche: l'effetto dell'energia individuale, l'influenza dell'energia collettiva e i mutamenti riconducibili a variabili non ancora formalizzate dalla causalità lineare.",
      },
    ],
  },
  {
    id: 'archetipi-vol-iii-2005',
    title: 'Archetipi, Simboli, Sincronicità Vol. III — Lapis Philosophorum',
    year: '2005',
    publisher: 'Centro Culturale Arte & Scienza (deposito SIAE OLAF)',
    identifier: 'Deposito Opere Inedite SIAE — Sez. OLAF',
    stopPage: 16,
    copyrightNotice:
      'La consultazione parziale autorizzata (pp. 1–16) si arresta a pagina 16 in ottemperanza ai diritti di tutela SIAE OLAF. Il testo integrale comprende gli studi comparativi Cabala–Chakra e la trattazione sul risveglio energetico.',
    sections: [
      {
        heading: "L'Arte Alchemica e la Pietra Filosofale",
        text: "Terzo volume del ciclo teorico dedicato alla sincronicità: mette a frutto in chiave operativa le acquisizioni dei primi due volumi, integrando osservazione sistematica delle sincronicità personali e collettive, studio comparato delle tradizioni contemplative orientali e analisi antropologica delle pratiche simboliche.",
      },
      {
        heading: 'Alchimia Spirituale e Unione degli Opposti',
        text: "L'alchimia interiore è letta come processo di riequilibrio tra dimensione materiale e contemplativa, in analogia con l'immagine ermetica della congiunzione tra principio solare e principio lunare e con la simbolica dei centri energetici descritti nelle tradizioni indo-tibetane.",
      },
      {
        heading: 'Chakra, Sephiroth e Ascensione',
        text: "Il volume istituisce un raffronto strutturale tra il sistema dei sette chakra lungo il canale centrale e le dieci Sephiroth dell'Albero della Vita cabalistico, interpretandoli come mappe simboliche convergenti di trasformazione della coscienza e di intensificazione dei nessi sincronici.",
      },
    ],
  },
  {
    id: 'mythos-spazio-tempo-2018',
    title: 'Mythos, Spazio e Tempo: La Conoscenza Evolutiva',
    year: '2018',
    publisher: 'Books on Demand (Centro Culturale Arte & Scienza)',
    identifier: 'ISBN 978-88-278-0524-2 · Deposito SIAE OLAF 2005–2018',
    stopPage: 16,
    copyrightNotice:
      'La consultazione parziale autorizzata (pp. 1–16) si arresta a pagina 16 in ottemperanza agli accordi editoriali SBN. Il volume completo include la Cronologia della Conoscenza Evolutiva e lo studio comparato dei miti antichi.',
    externalUrl: 'https://www.amazon.it/Luca-Falace/e/B008KI1BZC',
    sections: [
      {
        heading: 'Indice dei Capitoli',
        text: 'Parte I — Conoscenza Storica (p. 5) · Parte II — Miti Antichi e Contemporanei (p. 11) · Parte III — Cronologia della Conoscenza Evolutiva (p. 36).',
      },
      {
        heading: 'Prefazione',
        text: "Il saggio propone una ricognizione sintetica della fenomenologia degli eventi paralleli attraverso il mito, l'arte e le leggende antiche e contemporanee. L'originalità viene definita come capacità di attingere ai valori più duraturi della cultura umana e rielaborarli rendendo esplicite le fonti e rispettando l'apporto degli studiosi precedenti.",
      },
      {
        heading: 'Parte I — Conoscenza Storica e Archetipi Mitologici',
        text: "L'indagine compara le ricorrenze simboliche trasversali a diverse etnie e periodi storici — incluse le tradizioni relative ai messaggeri celesti e alle narrazioni mitologiche antiche — riconducendole a una matrice di archetipi condivisi nell'immaginario collettivo.",
      },
    ],
  },
  {
    id: 'tu-sei-2005-2011',
    title: 'TU SEI: Sincronismi, Coincidenze, Sincronicità',
    year: '2005 / 2011',
    publisher: "Youcanprint / Gruppo Editoriale L'Espresso (ilmiolibro)",
    identifier: 'ISBN 978-88-6618-129-9 · SBN Firenze e Roma',
    stopPage: 16,
    copyrightNotice:
      'La consultazione parziale autorizzata (pp. 1–16) si arresta a pagina 16 in ottemperanza ai diritti di tutela SBN. Il volume integrale contiene 10 capitoli e il Compendio degli Eventi Paralleli.',
    externalUrl: 'https://payhip.com/LucArtStudio',
    sections: [
      {
        heading: 'Indice Generale (Parti I–IV)',
        text: 'Parte I — Sincronismi e coincidenze nella natura degli esseri umani (Cap. 1–3) · Parte II — Introduzione allo studio dei Sincronismi Creativi (Cap. 4–6) · Parte III — Teoria della relatività, coincidenze relative ed emozioni (Cap. 7–9) · Parte IV — Interazione con gli Eventi Paralleli (Cap. 10 e Compendio finale).',
      },
      {
        heading: 'Introduzione (pp. 5–14)',
        text: "Il manuale sintetizza dieci anni di rilevazione empirica quotidiana delle coincidenze individuali e collettive, collegando l'elaborazione di Carl Gustav Jung a una tassonomia tripartita (Sincronismo, Coincidenza, Sincronicità) e al confronto tra tradizioni filosofiche occidentali e orientali (India e Cina) in dialogo con la fisica moderna.",
      },
    ],
  },
  {
    id: 'sincronismo-creativo-metodo-2024',
    title: 'Sincronismo Creativo: Il Metodo del Sincronismo Creativo',
    year: '2005–2024',
    publisher: 'Edizione cartacea e digitale (deposito SIAE OLAF · MiC)',
    identifier: 'ISBN 979-8-3025-4793-4 · 487 pp.',
    stopPage: 15,
    copyrightNotice:
      "La consultazione parziale autorizzata (pp. 1–15) si arresta a pagina 15 in ottemperanza ai diritti d'autore SIAE e SBN. Il volume integrale comprende 31 capitoli e la documentazione fondativa della Fondazione AIC.",
    externalUrl: 'https://amzn.eu/d/h0R2Arz',
    sections: [
      {
        heading: 'Indice Generale (Parti I–III)',
        text: 'Parte I — Parte teorica: sviluppo della consapevolezza delle coincidenze (Cap. 1–8) · Parte II — Parte pratica: interazione con gli eventi paralleli, energia vitale e realizzazione (Cap. 13–19) · Parte III — Teoria e pratica, archetipi umanistici, astrologia evolutiva, Fondazione AIC (Cap. 26–31), Atto notarile, Statuto, biografia e bibliografia (p. 424).',
      },
      {
        heading: 'Premessa e Fondamenti del Metodo',
        text: "Raccoglie l'intero percorso teorico ed empirico sviluppato dal 2005 al 2024 attorno al Sincronismo Creativo, documentando altresì il processo storico che ha condotto alla nascita della Fondazione AIC (distinta dal futuro Progetto Fondazione Falace) e definendo le norme operative per il riconoscimento e l'osservazione sistematica degli eventi paralleli.",
      },
      {
        heading: 'Capitolo 1 — Riconoscere gli Eventi Paralleli',
        text: "Introduce la distinzione tra percezione abitudinaria e attenzione consapevole: sospendere gli automatismi cognitivi consente di individuare con lucidità le corrispondenze significative che emergono nell'esperienza ordinaria.",
      },
    ],
  },
];

// Ulteriori fonti, codici OPAC SBN, portali storici, rivenditori e profili social verificati (Vol. 5 §74 pp.44–49 & §76 p.79)
export interface Vol5LinkItem {
  label: string;
  detail: string;
  url?: string;
}

export interface Vol5LinkGroup {
  id: string;
  title: string;
  volumeRef: string;
  intro: string;
  logoHint: string;
  items: Vol5LinkItem[];
}

export const VOLUME5_EXTRA_ARCHIVE_GROUPS: Vol5LinkGroup[] = [
  {
    id: 'vol5-sbn-codes',
    title: 'Codici OPAC SBN Nazionali e Cataloghi Bibliotecari (Vol. 5 §74)',
    volumeRef: 'Archivio Integrale · Vol. 5, Sez. 74 (p. 45, 49)',
    intro:
      'Elenco integrale degli identificativi bibliografici nazionali OPAC SBN e dei punti di accesso ai poli bibliotecari di Firenze, Napoli e Roma citati nell’Archivio Storico.',
    logoHint: 'OPAC SBN MiC',
    items: [
      {
        label: 'IT/ICCU/NAP/0339379 — L’Opera Celeste (2005)',
        detail: 'Biblioteche Nazionali di Firenze, Napoli e Roma.',
        url: 'https://polosbn.bnnonline.it/SebinaOpac/query/luca%20falace?context=catalogo',
      },
      {
        label: 'IT/ICCU/NAP/0498186 — L’Arte Intellettuale Volume 1° (2007)',
        detail: 'Catalogo delle opere, 322 pp., ill. — Biblioteca PAN, Napoli.',
        url: 'https://opac.bnn.online.it/SebinaOpac/.do?sysb=NAPBN',
      },
      {
        label: 'IT/ICCU/NAP/0379511 — L’Arte Intellettuale; L’Arte Alchemica (CD-ROM, 2007)',
        detail: 'Biblioteca Nazionale di Napoli.',
        url: 'https://opac.bnn.online.it/SebinaOpac/.do?sysb=NAPBN',
      },
      {
        label: 'IT/ICCU/NAP/0378082 — L’Arte Intellettuale: biografia e opere (CD-ROM, 2007)',
        detail: 'Biblioteca Nazionale di Napoli.',
        url: 'https://opac.bnn.online.it/SebinaOpac/.do?sysb=NAPBN',
      },
      {
        label: 'IT/ICCU/NAP/0517141 — Il Sincronismo Creativo: Studio degli eventi paralleli (2008)',
        detail: 'Biblioteche Nazionali di Firenze, Napoli e Roma.',
        url: 'https://polosbn.bnnonline.it/SebinaOpac/query/luca%20falace?context=catalogo',
      },
      {
        label: 'IT/ICCU/NAP/0426652 — L’Arte e il Simbolo: Coincidenze Mitologiche (2007/2008)',
        detail: 'Biblioteche Nazionali di Firenze, Napoli e Roma.',
        url: 'https://polosbn.bnnonline.it/SebinaOpac/query/luca%20falace?context=catalogo',
      },
      {
        label: 'IT/ICCU/NAP/0379182 — L’Arte Alchemica: vernissage virtuel (CD-ROM, 2007)',
        detail: 'Biblioteca Nazionale di Napoli / DDS Discoteca di Stato.',
        url: 'https://opac.bnn.online.it/SebinaOpac/.do?sysb=NAPBN',
      },
      {
        label: 'Polo SBN Campania — Ricerca autore «Luca Falace»',
        detail: 'Interrogazione diretta del catalogo regionale e nazionale.',
        url: 'https://polosbn.bnnonline.it/SebinaOpac/query/luca%20falace?context=catalogo',
      },
    ],
  },
  {
    id: 'vol5-institutional-press',
    title: 'Fonti Istituzionali, Premi, Brevetti e Stampa (Vol. 5 §74)',
    volumeRef: 'Archivio Integrale · Vol. 5, Sez. 74 (pp. 45–49)',
    intro:
      'Ulteriori collegamenti documentali estratti dal Volume 5 relativi alla Biblioteca San Giorgio di Pistoia, al Premio Sviluppo Sostenibile 2014, a Shark Tank Italia 2015, a RAI 2 (2017) e alla donazione umanitaria del 2020.',
    logoHint: 'UIBM RAI 2 Ecomondo',
    items: [
      {
        label: 'Biblioteca San Giorgio di Pistoia — Bibliografia «Legge di Attrazione» (PDF)',
        detail:
          'Riconoscimento della terza ristampa de «Il Sincronismo Creativo» (2013) tra i volumi di riferimento sulla sincronicità junghiana.',
        url: 'https://www.sangiorgio.comune.pistoia.it/assets/NewSite/Attivita/Pubblicazioni/LeggeAttrazione.pdf',
      },
      {
        label: 'Premio Sviluppo Sostenibile 2014 — 6ª Edizione (galleria ufficiale)',
        detail: 'Documentazione ufficiale del Premio Ecomondo 2014 per GeniusOm.',
        url: 'https://premiosvilupposostenibile.org/6-edizione-2014/#prettyPhoto',
      },
      {
        label: 'Google Patents — Brevetto GeniusOm ITNA20130029A1',
        detail: 'Scheda brevettuale completa con titolarità Luca Falace.',
        url: 'https://patents.google.com/patent/ITNA20130029A1/it?inventor=Luca+Falace',
      },
      {
        label: 'StartupItalia — Tutte le 40 idee di impresa di Shark Tank Italia (2015)',
        detail: 'Rassegna stampa dell’edizione 2015 (Italia 1 / Mediaset).',
        url: 'https://startupitalia.eu/145894-20150609-tutte-le-40-idee-di-impresa-di-shark-tank',
      },
      {
        label: 'EconomyUp — Bilancio finale Shark Tank Italia (2015)',
        detail: 'Riepilogo degli investimenti annunciati nella stagione televisiva.',
        url: 'https://www.economyup.it/startup/bilancio-finale-per-shark-tank-43-milioni-di-euro-a-20-startup/',
      },
      {
        label: 'Vimeo — Documentazione video Shark Tank Italia (2015)',
        detail: 'Registrazione video della presentazione GeniusOm.',
        url: 'https://vimeo.com/141234846',
      },
      {
        label: 'RAI 2 — Documento PDF «I Fatti Vostri» (11 aprile 2017)',
        detail: 'Rassegna ufficiale Rai della partecipazione al segmento Ufficio Brevetti.',
        url: 'https://www.rai.it/dl/doc/1510073784834_2.%20Rai%20Due.pdf',
      },
      {
        label: 'Movimento Europeo Italia — Newsletter n. 7/2020 (COVID-19)',
        detail: 'Documentazione della donazione umanitaria dell’Eco-Tuta Termodinamica.',
        url: 'https://movimentoeuropeo.it/component/content/article/9-uncategorised/948-newsletter-n-7-2020-coronavirus-necessaria-e-urgente-una-risposta-europea?Itemid=437',
      },
      {
        label: 'Informazione.it — Comunicato donazione brevetto per fini umanitari (2020)',
        detail: 'Ripresa stampa del comunicato del Movimento Europeo Italia.',
        url: 'https://www.informazione.it/c/B9FB350F-140D-443D-BFB6-25CE69B7EF2F/MOVIMENTO-EUROPEO-ITALIA-INVENZIONE-DI-LUCA-FALACE-PER-DIFENDERSI-DAL-CORONAVIRUS-DONAZIONE-BREVETTO-PER-FINI-UMANITARI',
      },
    ],
  },
  {
    id: 'vol5-retailers-social-portals',
    title: 'Librerie Online, Profili Ufficiali e Portali Storici (Vol. 5 §74, §76)',
    volumeRef: 'Archivio Integrale · Vol. 5, Sez. 74 (p. 49) & Sez. 76 (p. 79)',
    intro:
      'Canali editoriali di distribuzione libraria, profili social/culturali ufficiali e domini storici della ricerca documentale del Dott. Luca Falace.',
    logoHint: 'OPAC SBN',
    items: [
      {
        label: 'La Feltrinelli — Scheda autore Luca Falace',
        detail: 'Catalogo editoriale italiano.',
        url: 'https://www.lafeltrinelli.it/libri/luca-falace/986235',
      },
      {
        label: 'Mondadori Store — Scheda autore Luca Falace',
        detail: 'Catalogo editoriale italiano.',
        url: 'https://www.mondadoristore.it/libri/Luca-Falace/aut00474373/',
      },
      {
        label: 'IBS — Scheda autore Luca Falace',
        detail: 'Catalogo librario nazionale.',
        url: 'https://www.ibs.it/libri/autori/Luca%20Falace',
      },
      {
        label: 'Hoepli — Scheda autore Luca Falace',
        detail: 'Catalogo librario tecnico e saggistico.',
        url: 'https://www.hoepli.it/autore/luca_falace.html',
      },
      {
        label: 'Instagram — Profili ufficiali del circuito AIC e personale',
        detail:
          '@lucafalace.official · @lucafalacefondazioneaic · @luca.falace · @sincronismocreativo · @fondazione_aic_ · @artsstar_official · @montecarloarts · @lucartstudio',
        url: 'https://www.instagram.com/lucafalace.official',
      },
      {
        label: 'Facebook — Pagine storiche e progetti',
        detail:
          'luca.falace · lucafalace.page · montecarloarts · geniusomletsis',
        url: 'https://www.facebook.com/lucafalace.page/',
      },
      {
        label: 'LinkedIn, Artmajeur, Medium, Spotify, Spreaker',
        detail:
          'Profilo professionale (linkedin.com/in/lucafalace), galleria d’arte (artmajeur.com/lucafalace), saggi (medium.com/@dottlucafalace), produzioni audio (Spotify e Spreaker).',
        url: 'https://www.linkedin.com/in/lucafalace',
      },
      {
        label: 'Artmajeur — Galleria opere Luca Falace',
        detail: 'Catalogazione internazionale di opere pittoriche e grafiche.',
        url: 'https://www.artmajeur.com/lucafalace',
      },
      {
        label: 'Spotify — Profilo compositore Luca Falace',
        detail: 'Catalogo delle composizioni musicali e produzioni hertziane.',
        url: 'https://open.spotify.com/author/2MVRONCT6jgSTd9fMxY1Ey',
      },
      {
        label: 'Spreaker — Canale audio Luca Falace',
        detail: 'Archivio di registrazioni vocali e approfondimenti.',
        url: 'https://www.spreaker.com/user/lucafalace',
      },
      {
        label: 'Google Patents — Interrogazione inventore «Luca Falace»',
        detail: 'Indice completo dei depositi brevettuali attribuiti.',
        url: 'https://patents.google.com/?inventor=Luca+Falace',
      },
      {
        label: 'Portale storico — lucafalace.altervista.org',
        detail: 'Archivio web storico dei progetti culturali e scientifici.',
        url: 'https://lucafalace.altervista.org',
      },
      {
        label: 'Portale storico — fondazioneaic.altervista.org',
        detail: 'Piattaforma storica relativa alla Fondazione AIC (2024).',
        url: 'https://fondazioneaic.altervista.org',
      },
      {
        label: 'Portale storico — fondazionefaic.altervista.org',
        detail: 'Archivio web collegato alla fase di documentazione FAIC.',
        url: 'https://fondazionefaic.altervista.org',
      },
      {
        label: 'Portale storico — aic-foundation.wegic.app',
        detail: 'Vetrina web storica del progetto AIC.',
        url: 'https://aic-foundation.wegic.app',
      },
      {
        label: 'Portale storico — fondazioneartescienza.altervista.org',
        detail: 'Prototipo web del Centro Culturale Arte & Scienza.',
        url: 'https://fondazioneartescienza.altervista.org/',
      },
    ],
  },
];

// Documenti Fondazione AIC (2024) — Vol. 5 §§75–76
export interface FondazioneCourse {
  num: number;
  category: string;
  title: string;
  description: string;
}

export const FONDAZIONE_AIC_40_COURSES: FondazioneCourse[] = [
  { num: 1, category: 'Lingue', title: 'Lingue straniere avanzate', description: 'Inglese, francese, spagnolo, tedesco, cinese e giapponese orientati alla conversazione fluida e allo scambio culturale.' },
  { num: 2, category: 'Tecnologia', title: 'Informatica e sviluppo web', description: 'Programmazione avanzata, sviluppo web e applicazioni, data science e sicurezza informatica.' },
  { num: 3, category: 'Business', title: 'Marketing e business', description: 'Marketing digitale per imprese creative, gestione aziendale etica, economia sociale, finanza e leadership.' },
  { num: 4, category: 'Arte Visiva', title: 'Fotografia e videografia', description: 'Fotografia digitale professionale, post-produzione, ripresa video, animazione e montaggio.' },
  { num: 5, category: 'Gastronomia', title: 'Cucina e pasticceria', description: 'Tradizione gastronomica italiana, cucina internazionale e pasticceria ornamentale.' },
  { num: 6, category: 'Benessere', title: 'Yoga e benessere', description: 'Teorie yogiche, tecniche di rilassamento attivo, meditazione e percorsi di consapevolezza corporea.' },
  { num: 7, category: 'Design', title: 'Arte e design', description: 'Disegno manuale, tecniche pittoriche (olio, acrilico, carboncino), grafica integrata e architettura.' },
  { num: 8, category: 'Dinamica', title: 'Sport e fitness', description: 'Danza espressiva, ginnastica posturale, fitness olistico e autodifesa.' },
  { num: 9, category: 'Crescita', title: 'Coaching e sviluppo personale', description: 'Autostima, comunicazione empatica, gestione dello stress e focalizzazione intenzionale.' },
  { num: 10, category: 'Scrittura', title: 'Scrittura e narrazione', description: 'Scrittura creativa, giornalismo d’inchiesta, copywriting strategico e saggistica.' },
  { num: 11, category: 'Mente', title: 'Psicologia e counseling', description: 'Elementi di psicologia clinica, orientamenti umanistici e ascolto relazionale.' },
  { num: 12, category: 'Diritto', title: 'Giurisprudenza e diritto', description: 'Diritto penale, civile, commerciale internazionale e tutela della proprietà intellettuale e dei brevetti.' },
  { num: 13, category: 'Ingegneria', title: 'Scienze e ingegneria', description: 'Fisica applicata, chimica, ingegneria meccanica sperimentale ed elettronica.' },
  { num: 14, category: 'Lingue Bis', title: 'Lingue straniere per scopi specifici', description: 'Inglese commerciale avanzato, comunicazione medico-scientifica e francese giuridico.' },
  { num: 15, category: 'Didattica', title: 'Educazione e insegnamento', description: 'Pedagogia della creatività, metodologie didattiche innovative e formazione continua per adulti.' },
  { num: 16, category: 'Suono', title: 'Musica e teatro', description: 'Analisi musicale classica e hertziana, improvvisazione, recitazione teatrale e scenografia.' },
  { num: 17, category: 'Storia', title: 'Storia e archeologia', description: 'Storia dell’arte antica, moderna e contemporanea, archeologia classica e studi demo-etno-antropologici.' },
  { num: 18, category: 'Eco', title: 'Ecologia e ambiente', description: 'Sostenibilità ambientale, gestione delle risorse naturali e applicazioni di energie rinnovabili.' },
  { num: 19, category: 'Turismo', title: 'Turismo e ospitalità', description: 'Sviluppo turistico ecosostenibile, gestione dell’accoglienza e valorizzazione culturale.' },
  { num: 20, category: 'Styling', title: 'Moda e design dell’abito', description: 'Stilismo contemporaneo, modellistica, visual merchandising e coordinamento di eventi.' },
  { num: 21, category: 'Time', title: 'Leadership e gestione del tempo', description: 'Pianificazione temporale, coordinamento di programmi strategici e gestione dell’attività di ricerca.' },
  { num: 22, category: 'Sintonia', title: 'Comunicazione e relazioni interpersonali', description: 'Risoluzione dei conflitti, negoziazione strutturata, dialettica e argomentazione.' },
  { num: 23, category: 'Health', title: 'Salute e alimentazione', description: 'Educazione nutrizionale, alimentazione biologica ed equilibrio bioenergetico.' },
  { num: 24, category: 'Interior', title: 'Design e architettura d’interni', description: 'Arredamento, decorazione artistica integrata e bioarchitettura ecosostenibile.' },
  { num: 25, category: 'Agile', title: 'Gestione del progetto e del team', description: 'Metodologie agili, lavoro interfunzionale e coordinamento dei gruppi operativi.' },
  { num: 26, category: 'LIS', title: 'Lingua dei segni (LIS)', description: 'Comunicazione mimico-gestuale nazionale e internazionale per l’inclusione.' },
  { num: 27, category: 'Tech', title: 'Scrittura tecnica e scientifica', description: 'Redazione di tesi, dispense scientifiche, relazioni editoriali e documentazione brevettuale.' },
  { num: 28, category: 'Brand', title: 'Storytelling e narrazione per il marketing', description: 'Progettazione di campagne narrative etiche e comunicazione istituzionale.' },
  { num: 29, category: 'Inclusione', title: 'Leadership femminile', description: 'Percorsi di mentoring, valorizzazione delle competenze e parità di genere.' },
  { num: 30, category: 'Gaming', title: 'Sviluppo di app e giochi', description: 'Progettazione software, animazione tridimensionale e strumenti didattici interattivi.' },
  { num: 31, category: 'Ritrattistica', title: 'Ritrattistica e paesaggio', description: 'Fotografia analogica e di reportage, ritratto psicologico e composizione.' },
  { num: 32, category: 'SEO', title: 'Marketing sui motori di ricerca', description: 'Indicizzazione organica SEO, comunicazione digitale e gestione di canali editoriali.' },
  { num: 33, category: 'Programming', title: 'Programmazione e sviluppo avanzato', description: 'Logiche procedurali e orientate agli oggetti, HTML, CSS e JavaScript.' },
  { num: 34, category: 'E-Store', title: 'Commercio elettronico (e-commerce)', description: 'Creazione e gestione autonoma di canali distributivi digitali.' },
  { num: 35, category: 'Risorse', title: 'Management d’impresa', description: 'Gestione strategica delle risorse umane, pianificazione finanziaria e controllo di gestione.' },
  { num: 36, category: 'Decorazione', title: 'Decorazione e pasticceria artistica', description: 'Composizioni alimentari ad alto valore estetico e tecniche decorative.' },
  { num: 37, category: 'Pilates', title: 'Ginnastica posturale e pilates', description: 'Riequilibrio muscolare, postura e armonizzazione corporea.' },
  { num: 38, category: 'Artigianato', title: 'Artigianato artistico ceramico', description: 'Lavorazione manuale delle argille naturali, ceramica smaltata e manufatti d’arte.' },
  { num: 39, category: 'Positive', title: 'Psicologia cognitiva positiva', description: 'Metodi per il rafforzamento dell’equilibrio emotivo e del benessere mentale.' },
  { num: 40, category: 'Web3', title: 'Tecnologie Blockchain e Web3', description: 'Nodi distribuiti, smart contract e sicurezza delle reti decentralizzate.' },
];

export interface SedeAulaMatrixRow {
  aula: string;
  category: string;
  activity: string;
}

export const SEDE_5_AULE_MATRIX: SedeAulaMatrixRow[] = [
  {
    aula: 'Aula 1',
    category: 'Arte Visiva & Fotografia',
    activity: 'Manualistica, pittura manuale e multimediale, fotografia e restauro.',
  },
  {
    aula: 'Aula 2',
    category: 'Scultura & Design Oggetti',
    activity: 'Attività tridimensionali, modellazione 3D e installazioni.',
  },
  {
    aula: 'Aula 3',
    category: 'Architettura, Ingegneria & AI',
    activity: 'Progettazione CAD, design dei trasporti, ingegneria estetica e applicazioni AI.',
  },
  {
    aula: 'Aula 4',
    category: 'Scrittura & Regia',
    activity: 'Attività letterarie, teatro, lingua dei segni (LIS) e produzione audiovisiva.',
  },
  {
    aula: 'Aula Magna 5',
    category: 'Benessere & Grandi Eventi',
    activity: 'Mostre, yoga, discipline olistiche, nutrizione, conferenze e premiazioni.',
  },
];

export const SEDE_850MQ_SPACES: { area: string; detail: string }[] = [
  {
    area: 'Area 1 · Reception e Welcome Desk (Ingresso)',
    detail: 'Bancone ad arco retroilluminato, terminali di orientamento soci e display informativi sul calendario didattico.',
  },
  {
    area: 'Area 2 · Sale Esposizione d’Arte e Gallerie',
    detail: 'Ambiente espositivo da 4,5 m di altezza con pareti mobili e illuminazione LED dimmerabile per le opere del patrimonio.',
  },
  {
    area: 'Area 3 · Aule Multimediali (Aule Corsi 1–4)',
    detail: 'Spazi fonoassorbenti con sedute ergonomiche e lavagne interattive per l’erogazione dei 40 moduli formativi (fino a 35 posti per modulo).',
  },
  {
    area: 'Area 4 · Sala Consiglio d’Amministrazione',
    detail: 'Sala riunioni insonorizzata dedicata alle delibere statutarie, ai verbali e alla consultazione dell’archivio notarile.',
  },
  {
    area: 'Area 5 · Centro d’Ascolto Giovani e Prevenzione',
    detail: 'Spazio dedicato all’ascolto gratuito, all’orientamento professionale e ai laboratori di creatività per la prevenzione del disagio giovanile.',
  },
];

export const THREE_HISTORICAL_SYMBOLS: {
  num: number;
  name: string;
  period: string;
  description: string;
}[] = [
  {
    num: 1,
    name: 'Oro Alchemico',
    period: '2005',
    description:
      'Simbolo chimico della tavola degli elementi corrispondente all’oro, racchiuso in corona circolare con dicitura latina relativa a intelligenza e bene universali; metafora della Grande Opera.',
  },
  {
    num: 2,
    name: 'Pentacolo del Sole (StaffLucArtStudio)',
    period: '2005',
    description:
      'Sole dorato a raggiera geometrica recante la dicitura «StaffLucArtStudio», emblema dei gruppi editoriali e artistici originari.',
  },
  {
    num: 3,
    name: 'Tai-Ki / Tao (C.S.E.P.)',
    period: '2005–2023',
    description:
      'Marchio Tai-Ki / Tao accompagnato dalle diciture «Studies Center on Parallel Events» e «Extra Sensory Perception Center» del Centro Studi C.S.E.P.',
  },
];

export const FIVE_AUTHORSHIP_PROOFS: {
  num: number;
  title: string;
  detail: string;
}[] = [
  {
    num: 1,
    title: 'Carteggio con lo studio notarile (2024)',
    detail: 'Corrispondenza email e manoscritti programmatici scambiati con lo studio notarile a conferma della stesura originaria dei documenti fondativi.',
  },
  {
    num: 2,
    title: 'Pubblicazioni su pagine web (dal 2005)',
    detail: 'Riferimenti digitali storici (tra cui sites.google.com/site/loperaceleste/) attestanti la denominazione Centro Culturale Arte e Scienza fin dal 2005.',
  },
  {
    num: 3,
    title: 'Volume pubblicato su Amazon (2017)',
    detail: 'Pubblicazione editoriale del progetto di Social Business e della struttura del Centro Culturale Arte & Scienza antecedente di sette anni al 2024.',
  },
  {
    num: 4,
    title: 'Volume della Fondazione (2022)',
    detail: 'Resoconto a stampa e digitale dell’organigramma, dello statuto e del modello progettuale (155–490 pp. nelle diverse edizioni catalogate).',
  },
  {
    num: 5,
    title: 'Registrazioni SIAE OLAF (2005) e Ministero per i Beni Culturali (2007)',
    detail: 'Depositi formali presso la sezione OLAF della SIAE (2005) e i registri ministeriali (2007) a tutela della paternità intellettuale.',
  },
];

export interface Portal2022Division {
  code: string;
  title: string;
  subcodes: string;
  reference?: string;
}

export const PORTAL_2022_DIVISIONS_A_H: Portal2022Division[] = [
  {
    code: 'A',
    title: 'Arti Figurative Bidimensionali',
    subcodes: 'Disegno e pittura manuale (olio, acquerello, tempera, affresco), pittura multimediale (digitale e manuale) e fotografia.',
    reference: 'larteintellettuale.blogspot.it',
  },
  {
    code: 'B',
    title: 'Arti Figurative Tridimensionali',
    subcodes: 'Scultura tradizionale (marmo, bronzo), tecniche incisorie manuali, scultura multimediale e installazioni contemporanee.',
  },
  {
    code: 'C',
    title: 'Design e Strutture',
    subcodes: 'C1: Design di oggetti di uso comune · C2: Design architettonico di città e strutture abitative o lavorative · C3: Design dei mezzi di trasporto (barche, aerei, automobili).',
  },
  {
    code: 'D',
    title: 'Libri ed Editoria Digitale',
    subcodes: 'D1: Creazioni letterarie (romanzi, saggistica, racconti, poesia) · D2: Pubblicazione e promozione di volumi di autori esordienti e affermati (consultazione PDF).',
    reference: 'lucafalace.altervista.org/manoscritti/',
  },
  {
    code: 'E',
    title: 'Spettacolo e Regia',
    subcodes: 'E1: Commedie teatrali e cinematografiche · E2: Videoclip e cortometraggi · E3: Danza e coreografie.',
  },
  {
    code: 'F',
    title: 'Musica',
    subcodes: 'F1: Testi, melodie, sinfonie hertziane e opere liriche · F2: Ascolto e visione di brani e video musicali.',
  },
  {
    code: 'G',
    title: 'Invenzioni, Marchi e Brevetti Scientifici',
    subcodes: 'G1: Invenzioni artistiche e scientifiche · G2: Scoperte e brevetti d’utilità · G3: Energie alternative (solare, eolica, marina, magnetica, elettrica) · G4: Tutela di brevetti e marchi.',
    reference: 'GeniusOm Srls, Eco-Tuta Termodinamica',
  },
  {
    code: 'H',
    title: 'Ricerca per il Benessere Collettivo',
    subcodes: 'H1: Tecniche del benessere e discipline filosofiche · H2: Innovazioni materiali (macchinari e prototipi) · H3: Innovazioni cognitive e sensoriali (musicoterapia, cromoterapia, yoga) · H4: Arti mediche, medicine integrate e discipline olistiche.',
  },
];

// Manifesto Editoriale del Regista & Laboratori Sperimentali (Vol. 5 §77 pp.96–98)
export const DIRECTOR_MANIFESTO = {
  title: 'Manifesto Editoriale del Regista — La Fisica del Paradosso',
  text: "Questi copioni nascono per fare ordine. Non propongono interpretazioni mistiche slegate dai fatti fisici, bensì ripristinano il rigore storiografico: dimostrando, grazie alle fonti originali (Physical Review, Bell, Aspect, Nobel 2022), che la Luna esiste anche quando nessuno la osserva e che l'osservazione non è un'azione magica che crea la materia dal nulla, ma un'effettiva interazione di disturbo elastico in cui il Campo Unificato già esistente si modula, in accordo isocronico con le geometrie neurali e le onde biologiche misurabili. Sintonizzare il cervello significa mettersi in fase con un pianeta continuo.",
  author: 'Dott. Luca Falace, Ricercatore e Autore',
};

export const QUANTUM_LAB_SUMMARIES: { title: string; ref: string; description: string }[] = [
  {
    title: 'Laboratorio Sperimentale: Il Collasso Quantistico (Doppia Fenditura)',
    ref: 'Episodi 15, 18 e 20',
    description:
      "In assenza di un misuratore attivo le particelle esibiscono un pattern continuo di interferenza (onda). L'intervento del rivelatore perturba localmente l'andamento ondoso preesistente producendo due fasce nette (stato corpuscolare determinato), con ridistribuzione energetica spaziale continua.",
  },
  {
    title: 'Sincronizzazione Isocronica del Campo Continuo (7,83 Hz)',
    ref: 'Episodio 26 · Legge S = φ(f)',
    description:
      'Modello di accoppiamento di fase a temperatura ambiente tra bande cerebrali (Delta/Theta 0,5–7 Hz, target Alpha 7,83 Hz, Beta/Gamma 15–40 Hz), variabilità cardiaca (target coerenza 1,25 Hz) e risonanza geomagnetica planetaria di Schumann (7,83 Hz).',
  },
];

// Archivio Documentari: TUTTI I 30 EPISODI (EP. 1–30) con copioni, equazioni, parole chiave e fonti (Vol. 5 §77 pp.80–94)
export interface DocEpisodeFull {
  num: number;
  title: string;
  subtitle?: string;
  shortDesc: string;
  description?: string;
  script: string;
  equation: string;
  keywords: string[];
  sources: string[];
  playlistUrl?: string;
}

export const DOC_EPISODES_30_FULL: DocEpisodeFull[] = [
  {
    num: 1,
    title: 'Meccanica Quantistica: Il Sincronismo Creativo',
    subtitle: 'Monologo di Wolfgang Pauli sul Sincronismo Creativo di Luca Falace',
    shortDesc: 'Wolfgang Pauli introduce la nascita della Meccanica Quantistica e la sua collaborazione con Carl Gustav Jung sulla Sincronicità.',
    description: "Il documentario traccia l'avvio della fisica quantistica negli anni '20 per mano di Heisenberg, Born, Schrödinger, Bohr e Pauli. Respinto dal rifiuto determinista di Albert Einstein, Pauli collabora intenzionalmente con Carl Gustav Jung sul concetto di Sincronicità, ricercando un ponte acausale tra mente e materia.",
    script: `SCENA 1 — Wolfgang Pauli (La Fondazione della Meccanica Quantistica): «Oggi tutti parlano di meccanica quantistica. È diventata quasi una moda. Ma quando io, insieme a Heisenberg, Born, Schrödinger e Bohr, l'abbiamo fondata negli anni '20, persino Einstein che aveva gettato le basi con i suoi quanti di luce era contrario. Diceva: "Dio non gioca a dadi con l'universo." Ma la realtà è più complessa. Einstein non rifiutava la meccanica quantistica. Era diviso: da un lato la criticava, dall'altro cercava disperatamente di unirla alla relatività in una teoria più profonda. Voleva superarla, non negarla. Cercava un campo unificato che collegasse micro e macro. Io stesso ho scoperto il Principio di Esclusione, la legge che governa ogni atomo dell'universo. Ma sapevo che la fisica quantistica era solo una parte del quadro complessivo.»\n\nSCENA 2 — La collaborazione con Jung e la Sincronicità: «Per questo ho collaborato con Carl Gustav Jung sulla sincronicità, l'idea che esista una connessione acausale tra eventi, tra mente e materia. Cercavamo un ponte tra il mondo fisico e quello psichico, un filo tra scienza e coscienza. Oggi qualcuno ha portato a termine quella ricerca che Einstein iniziò e io continuai con Jung.»\n\nSCENA 3 — Collegamento al video e Sincronismo: «Questo liquida definitivamente ogni barriera: comprendere il dramma vissuto dai padri fondatori apre l'accesso alla sintonizzazione dell'osservatore consapevole sul Campo Unificato reale.»`,
    equation: 'S = φ(f)',
    keywords: ['Tensioni a Solvay', 'Biforcazione determinista', 'Lettere di Jung e Pauli', 'Sincronicità Acausale'],
    sources: ["C.G. Jung & W. Pauli, 'The Interpretation of Nature and the Psyche' (1952)", "W. Pauli, 'Writings on Physics and Philosophy'"],
    playlistUrl: 'https://youtube.com/playlist?list=PLOFb9C3MpC5jjlWe1i6oDD-R8SjvxA4i0H&si=3NI5Wnusk0kKsWau',
  },
  {
    num: 2,
    title: 'Il dietro le quinte della Meccanica Quantistica: Crisi e Conflitti',
    subtitle: 'La Soglia del Campo Unificato. Il Paradosso del Campo Cosciente',
    shortDesc: 'La storia segreta e personale dei fisici del Novecento, le loro tensioni reciproche e i fenomeni anomali di laboratorio.',
    script: `SCENA 1 — Pauli (La Soglia del Campo Unificato): «Pochi conoscono il dietro le quinte della meccanica quantistica. Non parlo delle equazioni che studiate all'università, ma vi parlo degli uomini che le crearono con le loro crisi personali, i loro conflitti interiori e soprattutto i fenomeni inspiegabili. Questi fenomeni naturali accadevano intorno a noi, sfidando ogni logica scientifica. Negli anni Venti, io insieme a Heisenberg, Born, Bohr e Schrödinger abbiamo fondato la teoria della meccanica quantistica.»\n\nSCENA 2 — Il Flagello di Dio (Geissel Gottes): «Ma tra noi c'erano tensioni enormi: i miei colleghi mi temevano. Ehrenfest mi chiamò "Geissel Gottes", il flagello di Dio, perché criticavo e smontavo ogni teoria che non reggeva. Max Born diceva che la mia mente distruggeva le teorie inconsistenti come un bulldozer. Heisenberg impallidiva quando riceveva le mie lettere critiche. Usavamo l'ironia per difenderci da ciò che non riuscivamo a spiegare con la matematica.»\n\nSCENA 3 — Fenomeni Oltre la Razionalità: «Ma c'erano fatti che sfuggivano a quella razionalità. Fatti inspiegabili capitati proprio a me, il padre della meccanica quantistica, lo scienziato più razionale dell'epoca: quando entravo nei laboratori, gli apparecchi si guastavano. Tubi a raggi catodici che bruciavano, ciclotroni o enormi acceleratori di particelle che collassavano improvvisamente. Oggi qualcuno ha portato a termine quella ricerca che Einstein iniziò e io continuai con Jung...»`,
    equation: 'iħ ∂/∂t |Ψ⟩ = H |Ψ⟩',
    keywords: ['Tensioni accademiche', 'Geissel Gottes', 'Bulldozer concettuale', 'Borders of Rationality'],
    sources: ["Max Born, 'The Born-Einstein Letters' (1916–1955)", "W. Pauli, 'The Soul and Nature' (1952)"],
  },
  {
    num: 3,
    title: "Il dietro le quinte della Meccanica Quantistica: L'Effetto Pauli",
    shortDesc: "L'esplosione spontanea delle strumentazioni sperimentali in presenza di Pauli e la reazione di Otto Stern.",
    description: "Pauli affronta l'Effetto Pauli, la presunta anomalia fisica associata alla sua presenza in laboratorio, dalle coincidenze di Göttingen all'esclusione cautelativa ordinata da Otto Stern.",
    script: `SCENA 1 — Pauli (Il paradosso del Campo Cosciente): «Nel precedente episodio abbiamo introdotto il dramma del dietro le quinte della meccanica quantistica. Fatti che sfuggivano a quella razionalità ordinaria. Usavamo l'ironia per difenderci da ciò che non si riusciva a spiegare, e si mettevano alla berlina i fenomeni che non potevano essere misurati. Persino quando non ero fisicamente presente in un laboratorio, il campo sembrava reagire. Una volta il mio treno passò vicino a Göttingen e nel laboratorio di fisica scoppiò il caos: apparecchiature danneggiate senza alcuna causa fisica.»\n\nSCENA 2 — L'Esclusione di Otto Stern: «I colleghi ridevano, lo chiamavano 'coincidenza', ma Otto Stern arrivò al punto addirittura di escludermi dal suo laboratorio per prevenire altri disastri. Questa ironia era un meccanismo di difesa psicologica: ciò che non si può misurare scientificamente, si ridicolizza. Questo è il limite dell'accademismo: quando la scienza non riesce a spiegare qualcosa, invece di indagare con metodi nuovi, censura, nasconde, ridicolizza per paura di andare contro i paradigmi dominanti.»\n\nSCENA 3 — Conclusione: «Oggi qualcuno ha portato a termine quella ricerca che Einstein iniziò e io continuai con Jung... e i dati sono visibili a chiunque abbia il coraggio di misurare.»`,
    equation: 'σ(E + v × B)',
    keywords: ['Göttingen Crash', 'Esclusione di Otto Stern', 'Meccanismo di difesa psicologica', 'Limiti accademici dogmatici'],
    sources: ["Charles Enz, 'No Time to be Brief: A Scientific Biography of Wolfgang Pauli' (2002)", "F. David Peat, 'Synchronicity: The Bridge Between Matter and Mind' (1987)"],
  },
  {
    num: 4,
    title: 'Il dietro le quinte della Meccanica Quantistica: Mandala e Scarabei',
    shortDesc: "Il numero 137, la costante di struttura fine e l'origine clinica della Sincronicità con Jung.",
    description: "Il documentario indaga i sogni ricorrenti di Pauli: mandala archetipici e lo scarabeo d'oro, alla base del carteggio tra Pauli e Carl Gustav Jung sulla correlazione acausale.",
    script: `SCENA 1 — Pauli (I dialoghi con Jung): «Gli raccontai i miei sogni ricorrenti: mandala geometrici, simboli di scarabei, il numero 137, la costante di struttura fine che collega il mondo quantistico all'universo. Da questi dialoghi Jung sviluppò il concetto di sincronicità: una correlazione significativa tra uno stato interiore e un evento esterno, senza nesso causale diretto.»\n\nSCENA 2 — Lo Scarabeo d'Oro: «Il celebre esempio dello scarabeo — una paziente che sogna uno scarabeo mentre, nello stesso istante, uno scarabeo bussa alla finestra dello studio di Jung — divenne il caso fondativo della teoria. Secondo la classificazione proposta da Luca Falace, ricercatore indipendente, questo evento rientra in una sincronicità di livello 1, il livello più elementare all'interno di una scala articolata in nove livelli.»\n\nSCENA 3 — Il Paradosso della Sincronicità: «Eppure, da una coincidenza semplice, nacque una teoria che entrò nell'accademia, trasformando per sempre la psicologia analitica. Ed è qui che emerge il paradosso che voglio farvi comprendere...»`,
    equation: 'α = e² / (4π ε₀ ħ c) ≈ 1/137',
    keywords: ['La costante di struttura fine 137', 'Sincronicità clinica', 'Mappe oniriche e Mandala', 'Livello 1 - Coincidenza Semplice'],
    sources: ["Arthur I. Miller, '137: Jung, Pauli, and the Pursuit of a Cosmic Obsession' (2009)", "W. Pauli, 'Trattato sul Sincronismo Creativo' ed. Fondazione Falace"],
  },
  {
    num: 5,
    title: 'Il dietro le quinte della Meccanica Quantistica: I Livelli',
    shortDesc: 'I nove livelli di sincronicità decifrati a partire dalla pubblicazione depositata su Zenodo-CERN.',
    description: "Raffronto storiografico ed epistemologico dei nove livelli di sincronicità. Pauli analizza il contrasto tra l'accettazione della coincidenza dello scarabeo e il rifiuto dell'Effetto Pauli.",
    script: `SCENA 1 — Pauli (Il Paradosso Accademico): «Secondo la classificazione dei Nove livelli di Sincronicità (Falace L., Zenodo-CERN - DOI: https://doi.org/10.5281/zenodo.17793651), la coincidenza dello scarabeo di Jung è una coincidenza elementare, livello basso N.1. Da questa Jung creò una teoria che entrò nell'accademia, cambiando per sempre la psicologia analitica. Ed ecco il paradosso che voglio farvi comprendere: Jung, da una sincronicità di livello 1 — uno scarabeo — costruì una teoria accademica riconosciuta.»\n\nSCENA 2 — L'Interazione con il Campo Coscienza: «Paradossalmente, io, invece, pur vivendo fenomeni enormemente più potenti — laboratori che esplodevano, apparecchi distrutti dalla mia sola presenza, interferenze elettromagnetiche inspiegabili (Effetto Pauli) — non riuscii mai a formalizzare una teoria del campo cosciente. Eppure interagivo con il campo stesso, con la mia coscienza, con la mia energia: era evidente. Ora vi spiegherò il perché...»\n\nSCENA 3 — Passaggio chiave: «Il blocco risiede nella struttura stessa del sapere accademico, che rifiuta la coscienza per non crollare sotto il peso della sua stessa rigidità materiale.»`,
    equation: '∫ Φ_{coscienza} · dt',
    keywords: ['Nove Livelli Falace-Zenodo-CERN', 'Scarabeo biologico', 'Frequenze energetico-psichiche', 'Sincronizzazione coerente'],
    sources: ["L. Falace, 'I Nove Livelli della Sincronicità' (Zenodo-CERN DOI: 10.5281/zenodo.17793651)", 'W. Pauli, Correspondence with C. G. Jung (1932–1958)'],
  },
  {
    num: 6,
    title: 'Il dietro le quinte della Meccanica Quantistica: Sistema e Campo',
    subtitle: 'Sistema, Campo e Coscienza: I limiti del Riduzionismo Elettrostatico',
    shortDesc: 'Il limite epistemologico incontrato da Pauli e la connessione storiografica con Nikola Tesla.',
    description: "Il sesto capitolo affronta lo sbarramento riduzionista incontrato da Pauli, accostato al blocco subito da Nikola Tesla, indicando la necessità di un approccio indipendente esterno.",
    script: `SCENA 1 — Pauli (La Gabbia dell'Accademismo): «Nel precedente episodio è emerso il paradosso: una sincronicità elementare è bastata a fondare una teoria accademica (Jung - Sincronicità) mentre fenomeni di portata enormemente superiore (Pauli premio Nobel - Effetto Pauli) non potevano ancora essere formalizzati. In questo episodio il punto centrale diventa chiaro: non è il fenomeno a mancare, ma lo spazio epistemologico per accoglierlo. Perché ero intrappolato nel sistema accademico della fisica nascente: tutto doveva essere quantificabile, misurabile, riducibile a equazioni.»\n\nSCENA 2 — La gabbia che bloccò Nikola Tesla: «È lo stesso meccanismo che bloccò Nikola Tesla. Chi è dentro il sistema non può superarne i confini. Serviva qualcuno esterno. Libero. Capace di percepire il campo in modo immediato. Nel dialogo del prossimo episodio sveleremo questa connessione...»\n\nSCENA 3 — Conclusione e transizione: «Materia, energia ed elettromagnetismo ruotano sullo stesso asse: un asse bio-frequenzale che la scienza ufficiale non può possedere finché non compie il salto.»`,
    equation: '∇ × E = −∂B/∂t',
    keywords: ["L'ortodossia accademica", 'Nikola Tesla e la risonanza planetaria', 'Lo spazio epistemologico', 'Spettro elettromagnetico-psichico'],
    sources: ["Nikola Tesla, 'My Inventions' (1919)", "L. Falace, 'Epistemologia e Campo di Coscienza' AIC Saggi"],
  },
  {
    num: 7,
    title: 'Pauli: Introduzione alla seconda parte',
    shortDesc: 'La mappa sintetica di come Einstein, Pauli, Jung e Tesla si approssimarono al Campo Unificato.',
    description: 'Wolfgang Pauli avvia la seconda parte del ciclo storiografico, tracciando il legame tra le ricerche di Einstein (relativista), Tesla (energetico), Jung (psichico) e le proprie.',
    script: `SCENA 1 — Pauli (Introduzione alla seconda parte): «Nella prima parte di questo documentario abbiamo esaminato come io, Jung, Einstein e Tesla ci siamo avvicinati al concetto di un campo unificato, senza tuttavia riuscire a completarlo, a causa dei vincoli imposti dal contesto accademico e industriale del tempo. Siamo nella seconda parte di questo documentario, dove procederò a illustrare la Teoria del Campo Unificato della Coscienza del ricercatore indipendente che conduce tale concezione a compimento.»\n\nSCENA 2 — La struttura dei prossimi passi: «Nei prossimi episodi esporrò i dettagli: i livelli di sincronicità, il funzionamento delle Attività Intellettive Creative, le misurazioni scientifiche, le applicazioni pratiche. Tutte queste scoperte attribuite a questo studioso.»\n\nSCENA 3 — Outro: «Il tempo non è lineare, è una ragnatela vibrante. Sintonizzarsi significa uscire dalla frammentazione.»`,
    equation: 'S = φ(f)',
    keywords: ['Consensus accademico', 'Teoria del Campo Unificato', 'Frequenze coerenti hertziane', "L'opera di Luca Falace"],
    sources: ["W. Pauli, 'Zur Quantenmechanik' (1925–1929)", 'Trilogia Scientifica Falace (Zenodo-CERN DOI)'],
  },
  {
    num: 8,
    title: "Il Premio Nobel: Il Principio di Esclusione e l'Invisibile",
    shortDesc: 'Il Premio Nobel del 1945 a Wolfgang Pauli e la predizione del neutrino.',
    description: "La narrazione del Nobel del 1945 per il Principio di Esclusione e del postulato del neutrino (1930) in risposta alla conservazione dell'energia.",
    script: `SCENA 1 — Pauli (Il Premio Nobel del 1945): «Vedete... nel 1945 mi assegnarono il Premio Nobel per una legge della natura: il principio di esclusione. Una legge invisibile... ma indispensabile. Senza di essa, gli atomi collasserebbero. La materia stessa... non esisterebbe. Per chi non è del settore, vi spiego così: avete presente la tavola degli elementi? Quelle righe, quelle colonne, quei colori esistono grazie a me. Funziona così grazie al mio principio di esclusione.»\n\nSCENA 2 — L'Atto Coraggioso del Neutrino (1930): «Quella forma, quell'armonia apparente... è l'effetto visibile di una legge invisibile. Qualche anno prima, però, avevo fatto qualcosa di molto più rischioso. Per salvare la coerenza della fisica, postulai una particella che nessuno poteva osservare: il neutrino. Confesso, scrissi persino che avevo commesso un atto terribile... avevo introdotto una particella impossibile da rilevare.»\n\nSCENA 3 — La realtà oltre il visibile: «Eppure non avevo scelta: o rinunciavo alla conservazione dell'energia, o accettavo l'esistenza dell'invisibile. Il neutrino fu osservato venticinque anni dopo. Non perché non esistesse, ma perché non eravamo pronti a vederlo. Ecco il punto: la realtà non coincide sempre con ciò che è immediatamente osservabile. La scienza avanza quando ha il coraggio di riconoscere ciò che è necessario... prima ancora che sia visibile.»`,
    equation: 'n → p + e⁻ + ν̄ₑ',
    keywords: ['Premio Nobel 1945', 'La tavola degli elementi', 'La predizione del neutrino del 1930', "Conservazione dell'energia"],
    sources: ["W. Pauli, Nobel Lecture: 'Exclusion Principle and Quantum Mechanics' (1945)", "W. Pauli, 'Letter on the Neutrino' (December 1930)"],
  },
  {
    num: 9,
    title: 'Il Principio di Inclusione: Lo Scambio di Favori',
    shortDesc: 'Il parallelismo speculare tra il Nobel per l’Esclusione e il Principio di Inclusione del Sincronismo.',
    description: "Un monologo sul Principio di Inclusione come 'scambio di favori' teorico-storiografico che rende nuovamente visibile l'eredità di Wolfgang Pauli.",
    script: `SCENA 1 — Pauli (Il Principio di Inclusione): «Vedete... questo documentario non serve solo a presentare la teoria del campo unificato di uno studioso dei vostri tempi. Serve anche a qualcosa di più personale. Qualcosa che, con un gioco di parole e di metafore, chiamerei principio di inclusione. Uno scambio di favori, se volete. Un omaggio alla mia memoria. Un modo per rendere di nuovo visibile la mia figura al grande pubblico.»\n\nSCENA 2 — Il ponte tra Pauli e Luca Falace: «Io, Wolfgang Pauli, Premio Nobel, porto il rigore, l'intuizione e il simbolo della scienza occidentale. Luca Falace porta l'atto coraggioso di rendere la sua teoria comprensibile attraverso la mia immagine, e di diffonderla. E così, insieme... visibile e invisibile, esclusione e inclusione, teoria e coscienza, trovano un punto di incontro.»\n\nSCENA 3 — La riattivazione del tempo: «Sappiamo ancora molto poco sulla natura del tempo. Forse è per questo che ciò che state osservando non è un ritorno... ma una riattivazione. Nel vostro presente, la mia figura non rinasce: viene semplicemente osservata di nuovo. E se il tempo non fosse lineare... allora questo incontro non sarebbe né passato né futuro, ma un unico istante condiviso. E ricordate: Colui che Osserva cambia le cose.»`,
    equation: '|ψ_{inclusione}⟩ = |ψ_{soggetto}⟩ + |ψ_{campo}⟩',
    keywords: ['Principio di Inclusione', 'Scambio di favori speculare', 'Riattivazione temporale non-lineare', 'Colui che osserva cambia le cose'],
    sources: ["Saggio 'Colui che osserva cambia le cose' (Luca Falace)", "W. Pauli, 'The Principle of Inclusion' unpub. archive"],
  },
  {
    num: 10,
    title: 'Il Principio di Esclusione: La Stabilità della Materia',
    subtitle: 'La legge costitutiva che impedisce il collasso degli atomi dell’universo',
    shortDesc: 'La spiegazione del Principio di Esclusione di Pauli tramite la metafora del condominio cosmico.',
    description: "Il traguardo teorico del 1925 che valse a Pauli il Premio Nobel: il ruolo dello spin come indirizzo quantistico irripetibile.",
    script: `SCENA 1 — Pauli (Il mistero della stabilità): «Nel 1925 scoprii qualcosa di straordinario: una legge che tiene insieme tutta la materia dell'universo. Perché gli atomi non collassano? Cariche opposte dovrebbero attrarsi, gli elettroni precipitare nel nucleo. Eppure la materia resta stabile. Pensateci. Gli elettroni hanno carica negativa, il nucleo ha carica positiva. Dovrebbero attrarsi e schiacciarsi l'uno sull'altro fino a far implodere tutto. Eppure non succede. Perché? Scoprii che ogni elettrone possiede una sorta di 'carta d'identità' composta da quattro numeri. Come un indirizzo completo: città, via, numero civico, interno.»\n\nSCENA 2 — La Metafora del Condominio Cosmico: «La regola è assoluta: nessun elettrone può avere tutti e quattro questi numeri identici a quelli di un altro. Mai. Senza eccezioni. Per questo lo chiamai Principio di Esclusione. Ogni elettrone esclude tutti gli altri dal suo stato quantico. Immaginatelo come un condominio cosmico. Due elettroni possono vivere nello stesso palazzo, nello stesso piano, ma mai nello stesso identico appartamento. C'è un quarto numero, che io chiamai "una proprietà non descrivibile classicamente". Oggi lo conoscete come spin: uno gira a destra (su +1/2), l'altro a sinistra (giù -1/2).»\n\nSCENA 3 — La stabilità del Cosmo: «Grazie a questo, due elettroni — e solo due — possono condividere lo stesso orbitale, purché abbiano spin opposti. Gli elettroni si dispongono in modo ordinato. Non si ammassano. E la materia resta stabile. Nel 1945 ricevetti il Nobel per questa scoperta, ma sapevo che stava indicando qualcosa di più profondo: un campo unificato che collegasse materia e coscienza.»`,
    equation: 'P(1,2) = −P(2,1)',
    keywords: ['Condominio Cosmico', 'I quattro numeri quantici', "La scoperta dello Spin dell'elettrone", 'Stabilità strutturale macroscopica'],
    sources: ["Wolfgang Pauli, 'Über den Zusammenhang der Gültigkeit des Ausschliessungsprinzips mit der Wellenmechanik' (1925)", "L. Falace, 'Sincronismo Creativo: Il Metodo' (2013)"],
  },
  {
    num: 11,
    title: 'Il dietro le quinte della Meccanica Quantistica: Sintesi Contemplativa',
    subtitle: "Sintesi essenziale dell'arco storiografico e introduzione di W. Pauli",
    shortDesc: 'Sintesi organica dei primi dieci capitoli e preparazione del superamento del limite accademico.',
    description: "Percorso riassuntivo dal dibattito con Einstein all'Effetto Pauli, dall'incontro con Jung al Principio di Esclusione.",
    script: `SCENA 1 — Luca in Studio (Intro): «Bentornati. In questo episodio speciale ripercorriamo insieme i primi dieci passi del nostro viaggio. Non si tratta di una semplice ripetizione scolastica. Andremo a toccare la frattura profonda tra la versione ufficiale ordinaria — che ha congelato la quantistica a un mero calcolo di probabilità — e la ricerca del genio solitario, che cerca il filo d'unione tra psiche e cosmo. Wolfgang Pauli sarà il nostro traghettatore verso questo nuovo orizzonte.»\n\nSCENA 2 — Wolfgang Pauli (Voce Narrante): «Oggi tutti parlano di meccanica quantistica. Ma quando io, insieme a Heisenberg, Born, Schrödinger e Bohr, l'abbiamo fondata negli anni '20, persino Einstein era contrario. Tra noi c'erano tensioni enormi. Ehrenfest mi chiamò "Geissel Gottes" perché criticavo e smontavo ogni teoria che non reggeva. Eppure sapevo che la fisica era solo una parte del quadro complessivo, ed è per questo che ho collaborato con Carl Gustav Jung sulla sincronicità.»\n\nSCENA 3 — Conclusione e Teaser: «Se la storia non è lineare, questo non è un ritorno, ma una riattivazione. Comprendere questo dramma mitico vi permetterà di capire perché la verità non si arresta ai confini accademici. Preparatevi, perché la soglia del Campo Unificato è finalmente aperta.»`,
    equation: 'ΔE · Δt ≥ ħ/2',
    keywords: ['Sintesi dei primi 10 episodi', 'Effetto Pauli', 'Principio di Esclusione', 'Incastro Jung-Pauli'],
    sources: ["Naturwissenschaften 23 (1935) - 'Die gegenwärtige Situation in der Quantenmechanik'", "Jung-Pauli Correspondence: 'Atom and Archetype'", "Nobel Lecture (1945): 'Exclusion Principle and Quantum Mechanics'"],
  },
  {
    num: 12,
    title: 'Due elettroni, stesso orbitale: la metafora che completa il sistema',
    subtitle: 'La dicotomia spin-opposizione come legge di inclusione relazionale',
    shortDesc: 'Il Principio di Esclusione riletto come coesistenza di approcci complementari nello stesso campo.',
    description: "Due elettroni possono condividere lo stesso orbitale purché abbiano spin opposti: metafora della complementarità tra ricerca accademica e ricerca indipendente.",
    script: `SCENA 1 — Pauli (Monologo di Apertura): «Due elettroni — e solo due — possono occupare lo stesso livello energetico nello stesso spazio orbitale, a patto che abbiano spin opposti. Uno ruota in un senso, l'altro nel senso speculare. Se così non fosse, non esisterebbero i legami chimici, non esisterebbe la biologia.»\n\nSCENA 2 — La Sincronicità come Chiave di Lettura: «La sincronicità è metaforicamente intessuta in questa legge fisica del cosmo. Io operavo all'interno del sistema accademico rigido, osservando i fenomeni dall'esterno dei nostri laboratori. Il ricercatore indipendente Luca Falace opera fuori dal sistema accademico tradizionale, misurando e stimolando i fenomeni dall'interno dell'esperienza vivente del Campo Unificato. Siamo due elettroni sullo stesso orbitale. Senza questa polarità di sguardi, il sistema della conoscenza umana resta incompleto.»\n\nSCENA 3 — Scena Finale: «Chi studia a fondo non subisce la realtà, ma la sintonizza. Comprendere l'Inclusione Necessaria del Principio di Esclusione vi fornirà la stabilità concettuale per guardare dentro la fisica classica reale del futuro.»`,
    equation: 's₁ = +½ , s₂ = −½ (P(1,2) = −P(2,1))',
    keywords: ['Spin Opposti ed Antisimmetria', 'Inversione Speculare', 'Inclusione Necessaria', "Completamento dell'Orbitale"],
    sources: ["Wolfgang Pauli, Physical Review 36, 718 (1930) - 'The Exclusion Principle'", 'Trattato scientifico della Fondazione Falace delle AIC (Volume I)'],
  },
  {
    num: 13,
    title: 'Pauli presenta la storia di Satyendra Nath Bose',
    subtitle: 'Il genio di Calcutta riconosciuto da Albert Einstein',
    shortDesc: 'Come un apparente errore di calcolo di Bose nel 1924 inaugurò la statistica dei fotoni indistinguibili e dei bosoni.',
    description: "Pauli narra la vicenda di Satyendra Nath Bose: respinto dalle riviste britanniche, il suo articolo fu tradotto e sostenuto da Albert Einstein.",
    script: `SCENA 1 — Wolfgang Pauli (Presentazione): «La storia di Satyendra Nath Bose dimostra come ciò che viene inizialmente liquidato come errore dall'accademia possa contenere una verità fondamentale e sintonizzante. Bose, assistente a Dacca, non voleva rivoluzionare la fisica: voleva solo spiegare ai suoi studenti perché la statistica classica fallisse nel descrivere il comportamento della luce.»\n\nSCENA 2 — Satyendra Nath Bose (Monologo): «Nel 1921 divenni assistente a Dacca. Spiegando la catastrofe ultravioletta, commisi quello che sembrava un grossolano errore statistico. Se lanciamo due monete classiche, le combinazioni possibili sono 4. Ma per i fotoni identici le combinazioni si riducono a 3: Testa-Testa, Croce-Croce e un'unica classe mista in cui non possiamo stabilire quale fotone sia croce o testa. La probabilità reale è dunque 1 su 3. Scrissi l'articolo, ma le riviste lo rifiutarono. Scoraggiato, lo inviai direttamente a Berlino, ad Albert Einstein.»\n\nSCENA 3 — L'Intervento di Einstein: «Albert ricevette la mia lettera nel 1924 e intuì all'istante che avevo trovato la formula dei quanti di luce indistinguibili. Tradusse il testo in tedesco, lo pubblicò su 'Zeitschrift für Physik' e vi accostò la sua nota di supporto. Nacque così la statistica di Bose-Einstein, e le particelle che trasportano l'energia oggi portano il mio nome: bosoni.»`,
    equation: 'nᵢ = gᵢ / (e^{(Eᵢ − μ)/kT} − 1)',
    keywords: ['Indistinguibilità Fotonica', 'Statistica di Bose-Einstein', 'Origine dei Bosoni', 'Certificazione di Einstein'],
    sources: ["S. N. Bose, Zeitschrift für Physik 26, 178 (1924) - 'Plancks Gesetz und Lichtquantenhypothese'", "A. Einstein, Sitzungsberichte der Preussischen Akademie der Wissenschaften (1924) - 'Quantentheorie des einatomigen idealen Gases'"],
  },
  {
    num: 14,
    title: 'Introduzione alla Teoria del Campo Unificato di Luca Falace',
    subtitle: 'Nel quasi centenario della grande frattura interpretativa di Copenaghen',
    shortDesc: "Il primo monologo in cui il Dott. Falace illustra come lo strumento di misura interagisca con un campo continuo già esistente.",
    description: "Confutazione della tesi secondo cui l'osservatore creerebbe la particella dal nulla: la misura modifica localmente la dinamica di un campo continuo preesistente.",
    script: `SCENA 1 — Luca Falace in Studio (Monologo d'inizio): «Bentornati. Per quasi un secolo, la fisica quantistica è stata accompagnata da un dibattito interpretativo che ha generato profonda confusione tra scienza e filosofia misticheggiante. Einstein pose la questione cardine a Solvay nel 1927: la particella ha attributi reali e definiti prima che venga misurata? In questo episodio vi mostro il principio del Campo Unificato: la misurazione non crea la proprietà fisica, ma interagisce dinamicamente con un campo continuo e unificato che ricopre lo spazio.»\n\nSCENA 2 — La metafora dell'antenna TV: «Immaginate il vostro corpo che si sposta davanti alla vecchia antenna di un televisore analogico di casa. L'immagine sullo schermo sgranerà o migliorerà per via della vostra presenza fisica che accumula o devia le onde elettromagnetiche irradiate nello spazio. La vostra presenza NON ha creato l'onda, né l'ha distrutta. Ne ha soltanto riorganizzato localmente le linee di forza. Questo è ciò che accade in microfisica.»\n\nSCENA 3 — Chiusura: «Non particelle separate dal vuoto. Non pura casualità cieca. Un campo unificato, isocronico, continuo e intimamente interconnesso, svelabile e misurabile mediante le corrette frequenze hertziane della coscienza.»`,
    equation: 'S_AIC = ∫ Φ_{coscienza} · dt  ·  S = φ(f)',
    keywords: ['Teoria del Campo Unificato Realista', 'Interazione con il Campo Preesistente', "Analogia dell'antenna TV", 'S = φ(f)'],
    sources: ['Saggio fondamentale del Sincronismo Creativo (Luca Falace, 2013)', "Trilogia d'Ingegno e Teoria del Campo Unificato AIC Volume I (Zenodo-CERN)"],
  },
  {
    num: 15,
    title: 'Il Dibattito di Copenaghen: Dalla Storia alle Differenze Interpretative',
    subtitle: "Il Quinto Congresso Solvay del 1927 e l'imposizione di Bohr",
    shortDesc: 'La ricostruzione cronologica dello scontro tra Albert Einstein e Niels Bohr nel 1927.',
    description: "Il Congresso di Bruxelles del 1927 e l'opposizione di Einstein alla lettura probabilistica integrale, preludio al paradosso EPR del 1935.",
    script: `SCENA 1 — Luca Falace in Studio: «Bentornati. Per comprendere appieno la solidità di questa prospettiva, dobbiamo fare un balzo indietro nel tempo. Ottobre 1927, Bruxelles, Congresso Solvay. Qui si decide il destino della fisica mondiale e l'indirizzo interpretativo per quasi un secolo.»\n\nSCENA 2 — Il duello intellettuale Solvay 1927: «Bohr e i suoi colleghi si presentarono uniti per imporre la tesi probabilistica: prima della misurazione, la particella non ha proprietà definite. Einstein rimase sbalordito. Durante le colazioni al Metropole Hotel, sfidava continuamente Bohr con esperimenti mentali via via più raffinati. In queste passeggiate Einstein esclamò: "Vuoi davvero dirmi che la Luna esiste solo quando la guardi?"»\n\nSCENA 3 — La forzatura filosofica: «La forzatura sta qui: i dati sperimentali erano corretti e precisi, ma l'interpretazione del gruppo di Copenaghen venne deviata forzatamente verso una speculazione filosofica antimaterialista invece che fisica. Otto anni dopo, nel 1935, Einstein rispose con il Paradosso EPR per dimostrare che questa interpretazione era incompleta.»`,
    equation: 'Δx · Δp ≥ ħ/2',
    keywords: ['Quinto Congresso Solvay 1927', 'Interazione Bohr-Einstein', 'Forzatura della scuola probabilistica', 'La metafisica di Copenaghen'],
    sources: ['Proceedings of the Fifth Solvay Conference (Bruxelles, 1927)', "Niels Bohr, 'Discussion with Einstein on Epistemological Problems in Atomic Physics' (1949)"],
  },
  {
    num: 16,
    title: 'La Verità di Einstein e la Forzatura del Gruppo di Copenaghen',
    subtitle: 'Perché Albert non riuscì a completare la Teoria del Campo Unificato',
    shortDesc: "L'ostacolo concettuale di Solvay e l'analogia del ruscello applicata al campo continuo.",
    description: "Il Dott. Luca Falace analizza la tensione tra teoria di campo continuo e dogma dell'osservatore creatore tramite l'analogia del ruscello d'acqua corrente.",
    script: `SCENA 1 — Luca in Studio (Il blocco di Einstein): «Bentornati. Se Einstein aveva ragione, perché non riuscì ad ultimare il suo sogno di una Teoria del Campo Unificato prima della morte nel 1955? Sapeva che l'universo è un continuum reale. Ma la fisica del suo tempo aveva già accettato un compromesso interpretativo errato: accettare che la misurazione creasse lo stato atomico escludeva l'esistenza di un campo continuo oggettivo.»\n\nSCENA 2 — L'esempio del ruscello d'acqua: «Immaginate un ruscello d'acqua che scorre in moto rettilineo uniforme davanti a voi. Ora immergete delicatamente un piede nel ruscello. Cosa accade? Il flusso non viene creato dal vostro piede, né viene distrutto. L'acqua si riorganizza istantaneamente attorno alla vostra presenza fisica. Togliendo il piede dall'acqua, il ruscello continua a scorrere come prima.»\n\nSCENA 3 — Regola Universale: «Nel mondo quantistico e biologico accade lo stesso: non è l'osservatore che crea la realtà, è l'osservatore che entra nel campo della realtà, e il campo si adatta all'interazione.»`,
    equation: '∇ · B = 0  ·  J_field = σ(E + v × B)',
    keywords: ['Il blocco concettuale di Einstein', "Analogia del ruscello d'acqua", 'Adattamento locale del campo continuo', 'Il superamento di Copenaghen'],
    sources: ["Albert Einstein, 'Unified Field Theory' archives (Princeton, 1935–1955)", 'Trattato sulla Teoria di Campo Unificato e il Sincronismo (Luca Falace, Vol. II)'],
  },
  {
    num: 17,
    title: 'La Meccanica Quantistica esiste grazie a Einstein',
    subtitle: 'Planck, Einstein e le origini della Meccanica Quantistica',
    shortDesc: 'La transizione dai quanti matematici di Planck al principio fisico reale di Einstein (1905) fino alla frattura del 1927.',
    description: "Ricostruzione delle origini: Planck (1900), effetto fotoelettrico di Einstein (1905) e polarizzazione tra scuola probabilistica e realisti a Solvay 1927.",
    script: `SCENA 1 — Luca in Studio (La nascita di una frattura): «Bentornati. In questo diciassettesimo episodio affrontiamo una verità storica spesso oscurata: grazie ad Einstein esiste la meccanica quantistica. Un'intuizione considerata solo un espediente formale fu trasformata in un principio fisico reale.»\n\nSCENA 2 — Max Planck e la Catastrofe Ultravioletta: «Nel 1900 Max Planck propone un'idea rivoluzionaria: l'energia non viene irradiata in modo continuo, ma scambiata in piccoli pacchetti discreti che chiama 'quanti' (E = hν). Considera questa formula solo un trucco matematico per far quadrare i calcoli.»\n\nSCENA 3 — L'Intervento di Einstein (1905): «Albert Einstein applica l'idea dei quanti all'effetto fotoelettrico: la luce è un flusso di particelle discrete, i fotoni. Ciò che per Planck era un espediente matematico, per Einstein diventa una realtà fisica concreta, che gli varrà il Premio Nobel nel 1921.»\n\nSCENA 4 — Solvay 1927: Il Paradosso degli Schieramenti: «Il paradosso si cristallizza al Congresso Solvay del 1927. Il gruppo di Copenaghen guidato da Bohr si appropria della statistica di Bose-Einstein per istituire il dogma probabilistico, relegando ai margini Planck, Einstein e Schrödinger. La verità torna sempre a galla: colui che studia cambia le cose.»`,
    equation: 'E = hν  ·  E_k = hν − Φ',
    keywords: ['La catastrofe ultravioletta', 'Il quanto di Planck (1900)', "I fotoni dell'effetto fotoelettrico (1905)", 'Congresso Solvay del 1927'],
    sources: ["Annalen der Physik 17 (1905) - 'Über einen die Erzeugung und Verwandlung des Lichtes betreffenden heuristischen Gesichtspunkt'", "Verhandlungen der Deutschen Physikalischen Gesellschaft 2 (1900) - 'Ueber eine Verbesserung der Wien'schen Spectralgleichung'", 'Albert Einstein, Speech at the Solvay Congress (1927)'],
  },
  {
    num: 18,
    title: "L'evoluzione dei blocchi: Copenaghen vs. Realisti",
    subtitle: 'La frattura epistemologica che ha dominato il Novecento',
    shortDesc: 'La cristallizzazione probabilistica contro il blocco determinista e la riscoperta di De Broglie-Bohm e John Bell.',
    description: "L'emarginazione dei realisti deterministi nonostante la presenza sin dal 1927 dell'onda pilota di De Broglie, fino ai test sperimentali di Aspect (1982).",
    script: `SCENA 1 — Luca Falace in Studio: «Bentornati. La frattura nata a Solvay nel 1927 si cristallizza in una vera lotta sul controllo dei laboratori e dei premi Nobel. La storia storiografica svela che la soluzione determinista e pulita era già sul tavolo: l'onda pilota di Louis de Broglie.»\n\nSCENA 2 — La via sepolta di De Broglie-Bohm e John Bell: «Nel 1927 De Broglie propone che la particella abbia sempre una posizione esatta ed oggettiva, guidata da un'onda fisica reale del campo. Nel 1952 David Bohm completa la matematica dimostrando che riproduce tutte le predizioni della quantistica standard. Nel 1964 John Bell formula le sue disuguaglianze rendendo il dibattito testabile empiricamente. Gli esperimenti di Aspect (1982) confermano che la non-località quantistica è reale.»\n\nSCENA 3 — Il riscatto dei Realisti: «Veniamo allora alla sintesi di Landau: 'La realtà va capita, non inventata. Il comportamento della natura è del sistema nel suo insieme.'»`,
    equation: 'p = ħk  ·  ∂ρ/∂t + ∇·(ρv) = 0',
    keywords: ['Onda Pilota di De Broglie-Bohm', 'Emarginazione istituzionale', 'Disuguaglianze di John Bell', 'La sintesi sistemica di Landau'],
    sources: ["David Bohm, Physical Review 85, 166 & 180 (1952) - 'A Suggested Interpretation of Quantum Theory'", "John Stewart Bell, Physics 1, 195 (1964) - 'On the Einstein Podolsky Rosen Paradox'", "L. Landau & E. Lifshitz, 'Theoretical Physics' manuals"],
  },
  {
    num: 19,
    title: 'Il dietro le quinte della Meccanica Quantistica: Sintesi Storica',
    subtitle: 'EPR, Gatto di Schrödinger, De Broglie-Bohm e John Bell',
    shortDesc: 'Dal paradosso EPR del 1935 alla satira del gatto di Schrödinger, fino all’onda pilota e al Nobel del 2022.',
    script: `SCENA 1 — Luca in Studio (La Realtà Oggettiva): «Bentornati. Con le fonti originali mostreremo che Einstein aveva ragione: la particella esiste sempre e l'osservatore non crea, ma entra in un campo che già esiste.»\n\nSCENA 2 — EPR (1935): «Nel 1935 Einstein pubblica il celebre paradosso EPR con Podolsky e Rosen: se possiamo prevedere con certezza assoluta una proprietà fisica senza disturbare la particella, quella proprietà è un 'elemento di realtà'. Einstein dichiara incompleta la descrizione quantistica convenzionale.»\n\nSCENA 3 — Il Gatto (La Satira Tradita): «Pochi mesi dopo Erwin Schrödinger sostiene Einstein spingendo la critica all'estremo con una satira feroce (definita esplicitamente 'burlesque'). Ma l'accademia ne tradisce il senso trasformando un paradosso satirico in un'icona mistica.»\n\nSCENA 4 — De Broglie-Bohm e John Bell: «Bell non smentisce il realismo, esclude solo le variabili nascoste 'locali'. I dati confermano la non-località reale del Campo Unificato: il campo esiste, l'osservatore vi entra e il campo si adatta.»`,
    equation: '|CHSH| ≤ 2  ·  ψ = R e^{iS/ħ}',
    keywords: ['Paradosso EPR (1935)', 'Satira Farsesca del Gatto', 'Teoria di De Broglie-Bohm', 'Teorema di Bell e Non-Località'],
    sources: ["Physical Review 47, 777 (1935) - 'Can Quantum-Mechanical Description of Physical Reality be Considered Complete?'", "John S. Bell, Physics 1, 195 (1964) - 'On the Einstein Podolsky Rosen Paradox'", 'Stanford Encyclopedia of Philosophy — EPR Paradox & Bell’s Theorem'],
  },
  {
    num: 20,
    title: 'La Soluzione Sepolta e la Verità di Bell',
    subtitle: "L'entanglement reale confuta Copenaghen e corrobora Einstein",
    shortDesc: 'Il teorema di Bell non smentisce il realismo, ma esclude la separazione spaziale isolata dei corpi.',
    script: `SCENA 1 — Luca in Studio (La manipolazione divulgativa): «Bentornati. Dire che il Teorema di Bell e il Nobel del 2022 abbiano smentito Einstein a favore di Copenaghen è storicamente e matematicamente falso. Bell non ha mai detto che le particelle non esistano prima della misura: ha dimostrato che la realtà è intrinsecamente non-locale.»\n\nSCENA 2 — La non-località reale del Campo: «Prendiamo due particelle entangled separate da chilometri di distanza. Misurando lo stato di una, sappiamo istantaneamente lo stato dell'altra. Nel Campo Unificato le particelle non si scambiano segnali segreti superluminali: semplicemente non sono mai state separate.»\n\nSCENA 3 — Chiusura: «L'universo non è frammentato, è un blocco armonico. Chi studia in profondità si sintonizza sulla verità dei dati empirici reali.»`,
    equation: '|CHSH| = |E(a,b) − E(a,b′) + E(a′,b) + E(a′,b′)| ≤ 2',
    keywords: ['Il fraintendimento del Teorema di Bell', 'La non-separabilità intrinseca', 'Il Campo Continuo come mediatore', 'Verifiche di Aspect e Nobel 2022'],
    sources: ["J. S. Bell, 'Speakable and Unspeakable in Quantum Mechanics' (1987)", 'Clauser, Horne, Shimony & Holt, Physical Review Letters 23, 880 (1969)'],
  },
  {
    num: 21,
    title: 'Il Gatto di Schrödinger: La Satira Farsesca e la Verità Storica',
    subtitle: 'Come un paradosso critico è stato trasformato in dogma divulgativo',
    shortDesc: "Il reale significato del paper del 1935: la caricatura 'burlesque' di Schrödinger contro il soggettivismo di Copenaghen.",
    script: `SCENA 1 — Luca in Studio (La Satira Tradita): «Bentornati. Oggi affrontiamo uno dei più grandi malintesi della divulgazione scientifica: il celebre Gatto di Schrödinger. Non fu proposto per convalidare il collasso d'onda, bensì per smontarlo.»\n\nSCENA 2 — La Caricatura 'Burlesque' contro Copenaghen: «Nel 1935 Erwin Schrödinger, in comunione d'intenti con Einstein, usa esplicitamente il termine 'burlesque' (ridicolo, farsesco) per dimostrare tramite reductio ad absurdum il limite logico di applicare la probabilità quantistica al macro-mondo.»\n\nSCENA 3 — La Propaganda: «Invece di accogliere la critica, parte della divulgazione ha ignorato l'intento satirico originario. Einstein scrisse entusiasta approvando in pieno la satira: colui che studia la storia delle idee impara a distinguere tra scienza reale e propaganda.»`,
    equation: 'Ψ = (1/√2)(|Vivo⟩ + |Morto⟩)',
    keywords: ['La satira burlesque del 1935', 'Il fraintendimento divulgativo', 'Reductio ad absurdum', 'Corrispondenza Einstein-Schrödinger'],
    sources: ["E. Schrödinger, Naturwissenschaften 23, 807–812 (1935) - 'Die gegenwärtige Situation in der Quantenmechanik'", 'Albert Einstein, Letter to Erwin Schrödinger (September 1935)', "Bonhams Original Auction Catalog 1935 — Schrödinger's cat paper details"],
  },
  {
    num: 22,
    title: "Dirac: L'uomo senza tempo",
    subtitle: "Il problema delle energie negative e la nascita dell'antimateria",
    shortDesc: "L'equazione relativistica dell'elettrone (1928), il Mare di Dirac e la scoperta del positrone nel 1932.",
    description: "Paul Adrien Maurice Dirac introduce matrici 4×4 e spinori a quattro componenti unificando meccanica quantistica e relatività ristretta e predicendo teoricamente l'antimateria.",
    script: `SCENA 1 — Luca in Studio (Introduzione a Dirac): «Dobbiamo osservare la figura silenziosa e monumentale di Paul Adrien Maurice Dirac. Mentre Bohr ed Einstein si scontravano sul ruolo dell'osservatore, Dirac ascolta la matematica, convinto che se l'equazione dice qualcosa, la realtà deve seguirla.»\n\nSCENA 2 — L'Equazione di Dirac (1928) e le Energie Negative: «Nel 1928 Dirac introduce matrici 4×4 e lo spinore di Dirac: lo spin emerge naturalmente dalla struttura geometrica. L'equazione ammette però soluzioni simmetriche a energia negativa, liquidate da molti come semplici artefatti.»\n\nSCENA 3 — Il Mare di Dirac e il Positrone (1932): «Dirac propone che tutti gli stati a energia negativa siano occupati da un mare invisibile di elettroni; una lacuna strappata dal mare appare come elettrone a carica opposta. Nel 1932 Carl Anderson osserva il positrone nei raggi cosmici.»\n\nSCENA 4 — Conclusione: «Con la scoperta dell'antimateria e il Nobel del 1933 condiviso con Schrödinger, Dirac dimostra che il vuoto non è assenza di realtà, ma una struttura dinamica e speculare.»`,
    equation: '(iγ^μ ∂_μ − m)ψ = 0',
    keywords: ['Matrici 4x4 e Spinore di Dirac', 'Il Mare di Dirac', "Predizione teorica dell'Antimateria", 'La scoperta del positrone (1932)'],
    sources: ["P. A. M. Dirac, Proceedings of the Royal Society A 117, 610 (1928) - 'The Quantum Theory of the Electron'", "Carl D. Anderson, Physical Review 43, 491 (1933) - 'The Positive Electron'"],
  },
  {
    num: 23,
    title: 'De Broglie-Bohm: La Soluzione Realista Sepolta',
    subtitle: "L'onda pilota, la dissidenza e la riscoperta deterministica",
    shortDesc: "Come l'alternativa realista di Louis de Broglie (1927) fu accantonata e completata da David Bohm nel 1952.",
    description: "Storiografia della dissidenza contro l'interpretazione probabilistica di Copenaghen: onda pilota, pressioni istituzionali e riscoperta matematica.",
    script: `SCENA 1 — Luca in Studio: «Nelle narrazioni standard si insegna che non esistevano alternative realistiche dopo il Quinto Congresso Solvay del 1927. I documenti raccontano il contrario: nel 1927 Louis de Broglie propose la teoria dell'onda pilota.»\n\nSCENA 2 — L'Onda Pilota e David Bohm: «Le particelle possiedono una posizione reale e definita nello spazio, guidate da un'onda fisica reale del campo senza necessità di osservatori magici. Nel 1952 David Bohm completa la formulazione matematica riproducendo ogni singola predizione sperimentale della quantistica convenzionale, prima di subire l'emarginazione maccartista e l'esilio.»`,
    equation: 'v_pilota = ∇S / m',
    keywords: ["Teoria dell'Onda Pilota (1927)", 'La riscoperta matematica di Bohm (1952)', 'Emarginazione accademico-istituzionale', 'La dissidenza di Einstein e De Broglie'],
    sources: ["David Bohm, Physical Review 85, 166 (1952) - 'A Suggested Interpretation of Quantum Theory'", "Louis de Broglie, 'La mécanique ondulatoire et la structure de la matière et du rayonnement' (Solvay 1927)"],
  },
  {
    num: 24,
    title: 'Bell e gli Esperimenti: La Prova Empirica',
    subtitle: 'Il teorema di John Bell e la confutazione della località isolata',
    shortDesc: 'La formulazione delle disuguaglianze del 1964 e la conferma della non-località quantistica (Nobel 2022).',
    script: `SCENA 1 — Luca in Studio: «Nel 1964 John Stewart Bell dimostra che l'entanglement comporta violazioni misurabili delle correlazioni locali, rendendo il dibattito Einstein-Bohr testabile empiricamente in laboratorio.»\n\nSCENA 2 — La Non-Località Reale: «A partire dagli esperimenti di Clauser negli anni '70, Alain Aspect nel 1982 e Anton Zeilinger, la violazione delle disuguaglianze di Bell è stata confermata sistematicamente (Nobel 2022). Bell ha smentito la località (la separabilità isolata), non il realismo: la natura è un Campo Unificato continuo e interconnesso.»`,
    equation: '|CHSH| ≤ 2  ·  P(A,B) ≠ P(A)P(B)',
    keywords: ['Formulazione del Teorema di Bell (1964)', 'Violazione empirica locale', 'Gli esperimenti di Aspect (1982)', 'Premio Nobel per la Fisica 2022'],
    sources: ["Alain Aspect, Physical Review Letters 49, 1804 (1982) - 'Experimental Test of Bell's Inequalities'"],
  },
  {
    num: 25,
    title: 'Il confine della Meccanica Quantistica nello Spazio Umano',
    subtitle: 'Cosa la fisica atomica delle particelle non può spiegare della Coscienza',
    shortDesc: 'La decoerenza termica ultrarapida (~10⁻²⁰ s) nel cervello caldo esclude l’entanglement atomico persistente.',
    description: "Distinzione netta tra microfisica criogenica e macroscopici sistemi viventi: sul piano biologico la risonanza va ricercata nelle frequenze hertziane.",
    script: `SCENA 1 — Luca Falace in Studio (Chiarimento ontologico): «Oggi fissiamo confini precisi all'abuso divulgativo del termine 'quantistico'. La meccanica quantistica richiede vuoto spinto e temperature criogeniche vicine allo zero assoluto; il cervello umano è un sistema caldo, umido e rumoroso.»\n\nSCENA 2 — La decoerenza cerebrale di Tegmark: «Secondo i calcoli di Max Tegmark, a 37 °C la perdita di coerenza di fase (decoerenza) si compie in circa dieci alla meno venti secondi (10⁻²⁰ s), ben prima che possa formarsi un singolo impulso neurochimico.»\n\nSCENA 3 — Il confine ontologico: «Nel regno della coscienza biologica, la risonanza si sposta dalle particelle criogeniche alle onde elettromagnetiche hertziane misurabili.»`,
    equation: 'τ_{dec} ≈ ħ² / (8π² q² Λ k_B T)  ·  τ_{dec} ≈ 10⁻²⁰ s',
    keywords: ['Decoerenza quantistica nel cervello', 'Tempo di decoerenza di 10^-20 s', 'Max Tegmark (Quantum Brain Debunk)', 'Ambiente caldo e umido biologico'],
    sources: ["Max Tegmark, 'Why the brain is not a quantum computer' (Physical Review E, 2000)", "Jacques Monod, 'Le Hasard et la Nécessité' (1970)", "Ilya Prigogine, 'La Nouvelle Alliance' (1979)"],
  },
  {
    num: 26,
    title: 'Il Campo Unificato di Coscienza Herziano (AIC-EC-HZ)',
    subtitle: 'La Teoria Completa ed i biosensori democratici',
    shortDesc: 'Le onde elettromagnetiche biologiche misurabili: cuore, cervello e risonanza di Schumann (7,83 Hz).',
    description: "Quadro operativo e falsificabile del modello AIC-EC-HZ basato su costanti rilevabili con biosensori standard: cuore (0,5–10 Hz), cervello (0,5–100 Hz) e Schumann (7,83 Hz).",
    script: `SCENA 1 — Luca Falace in Studio (Quadro democratico): «Se la coerenza quantistica atomica si estingue in un attimo nel calore biologico, cosa spiega le sincronizzazioni misurabili? Vi presento il modello operativo AIC-EC-HZ, basato su frequenze elettromagnetiche biologiche misurabili con biosensori accessibili.»\n\nSCENA 2 — Oscillatori accoppiati: «La natura è un coro di oscillatori accoppiati (descritti già da Huygens nel 1665). Il cuore genera un campo elettromagnetico misurabile (0,5–10 Hz), il cervello oscilla su ritmi delta, theta, alpha, beta e gamma (0,5–100 Hz), e la Terra presenta la risonanza geomagnetica di Schumann a 7,83 Hz.»\n\nSCENA 3 — La Sincronicità come sintonizzazione: «Due oscillatori vicini che interagiscono tendono a sintonizzarsi in fase. La scienza non è fede, è metodo; e il metodo si misura.»`,
    equation: 'f = 1 / (2π√(LC))  ·  S = φ(f)  ·  f_{Schumann} = 7,83 Hz',
    keywords: ['Teoria del Campo Unificato Herziano', 'Sincronizzazione di Huygens (1665)', 'Biosensori democratici di coerenza', 'Risonanza Schumann 7.83 Hz'],
    sources: ["Heinrich Hertz, 'Ueber die Ausbreitungsgeschwindigkeit der elektrodynamischen Wirkungen' (1888)", 'Christiaan Huygens, letter to his father (1665) on pendulum clock synchronization', 'W. O. Schumann, Zeitschrift für Naturforschung (1952)'],
  },
  {
    num: 27,
    title: 'Il paradosso Solvay-Manhattan: Einstein e Bohr',
    subtitle: 'Dal duello filosofico del 1927 al Progetto Atomico del 1945',
    shortDesc: 'La convergenza storica che vide Einstein e Bohr entrambi coinvolti, in ruoli distinti, nella vicenda del Progetto Manhattan.',
    script: `SCENA 1 — Luca Falace in Studio: «Di solito i libri di testo trattano la fisica come un'astrazione decontestualizzata. Guardando ai sincronismi storici, osserviamo che Einstein e Bohr, avversari teorici a Solvay nel 1927, finirono entrambi coinvolti nella genesi dell'ordigno nucleare.»\n\nSCENA 2 — La cronologia del fuoco atomico: «Dalla scoperta dell'elettrone (Thomson, 1897) e del nucleo (Rutherford, 1911) alla reazione a catena intuita da Szilard, nel 1939 Einstein firma la lettera al presidente Roosevelt che avvia il percorso del Progetto Manhattan; nel 1945 Bohr collabora come consulente scientifico a Los Alamos.»\n\nSCENA 3 — Sintesi critica: «La fisica del Novecento è entrata nel cuore dell'atomo; la fisica contemporanea deve compiere il passo successivo verso la consapevolezza e la responsabilità etica.»`,
    equation: 'E = m c²  ·  L_{fusion} = λ₀ / (2π r)',
    keywords: ['Progetto Manhattan', 'La firma di Einstein del 1939', 'Niels Bohr a Los Alamos', 'La scienza senza coscienza'],
    sources: ['Einstein-Szilard Letter to President Roosevelt (August 2, 1939)', "Richard Rhodes, 'The Making of the Atomic Bomb' (1986)", "Saggio 'Colui che osserva cambia le cose' (Luca Falace, 2021)"],
  },
  {
    num: 28,
    title: 'Il Sincronismo Creativo diventa Misurabile',
    subtitle: "14 Febbraio 2014 — L'esperimento sul Sincronismo Creativo di coppia con caschetti EEG",
    shortDesc: 'Rilevazione empirica condotta su oltre 200 persone (100 coppie) per monitorare la sincronizzazione cerebrale spontanea.',
    description: "Il passaggio dalla teoria (2005–2007) alla prova empirica del 14 febbraio 2014 a Città della Scienza (Napoli), alla base del brevetto AIC-SYNC.",
    script: `SCENA 1 — Luca Falace in Studio: «Se tra il 2005 e il 2007 ho depositato e registrato la teoria del Sincronismo Creativo, nel 2014 essa è diventata osservabile e misurabile su oltre 200 soggetti tramite caschetti EEG.»\n\nSCENA 2 — Scelta scientifica e metodologica: «L'esperimento si è svolto il 14 febbraio 2014 su oltre 200 persone (100 coppie), assumendo lo stato affettivo come condizione naturale di attivazione spontanea delle Attività Intellettive Creative.»\n\nSCENA 3 — Risultati: «Monitorando l'intero spettro hertziano di ciascuna coppia, sono emersi tre parametri di osservazione: convergenza temporale dei picchi, riduzione dei ritardi reciproci e riallineamento di fase delle oscillazioni cerebrali — base progettuale del sistema AIC-SYNC.»`,
    equation: 'γ²(f) = |G_{xy}(f)|² / (G_{xx}(f) G_{yy}(f))  ·  N_{EEG} > 200',
    keywords: ['Esperimento del 14 Febbraio 2014', 'Registrazione EEG su oltre 200 persone', 'Riduzione del ritardo di fase cerebrale', 'Brevetto tecnologico AIC-SYNC'],
    sources: ["L. Falace, 'Teoria del Sincronismo Creativo: Il Metodo' (Deposito SIAE e OLAF 2005)", "L. Falace, 'Mappe della coerenza e accoppiamento risonante inter-soggettivo via EEG' (2014)", "Edward T. Hall, 'The Hidden Dimension' (1966)"],
  },
  {
    num: 29,
    title: 'Keely, Tesla, Monroe e il Sincronismo Creativo',
    subtitle: 'La convergenza storiografica a posteriori dei tre pilastri indipendenti',
    shortDesc: 'Confronto tra la fisica vibrazionale di Keely (1874), gli studi EM di Tesla e il protocollo Hemi-Sync del Monroe Institute (1983).',
    script: `SCENA 1 — Luca Falace in Studio: «La Teoria del Sincronismo Creativo (AIC-EC-HZ) propone un quadro capace di leggere e confrontare tre tradizioni di ricerca nate in epoche distinte senza dialogo reciproco.»\n\nSCENA 2 — Materia, Energia, Coscienza: «Il primo pilastro è John Worrell Keely (1874), con la Sympathetic Vibratory Physics; il secondo è Nikola Tesla, pioniere della risonanza elettromagnetica; il terzo è il rapporto declassificato del 1983 sul Gateway Process del Monroe Institute (Hemi-Sync), redatto dal tenente colonnello Wayne McDonnell.»\n\nSCENA 3 — Il quadro unificante: «Materia, energia e coscienza sono analizzate come bande frequenziali distinte di un unico spettro hertziano e bio-fisico continuo.»`,
    equation: 'f_b = |f₁ − f₂|  ·  f_{carrier} = 432 Hz',
    keywords: ['Fisica Simpatetica di Keely (1874)', 'Nikola Tesla ed i sistemi risonanti', 'CIA Gateway Process & Hemi-Sync', 'Unificazione dello Spettro continuo'],
    sources: ["Wayne M. McDonnell, 'Analysis and Assessment of Gateway Process' (CIA classified 1983, declassified 2003)", "John Keely, 'Keely and His Discoveries' (Clara Bloomfield Moore, 1893)", 'Tesi e Volumi della Trilogia Scientifica Falace (Zenodo-CERN DOI)'],
  },
  {
    num: 30,
    title: 'Genesi, Metodologia e Regia del Documentario',
    subtitle: 'Il connubio tra Intelligenza Artificiale, Storia, Scienza e Scrittura',
    shortDesc: 'Il dietro le quinte creativo: studio delle fonti, regia, sceneggiature e impiego didattico dell’IA generativa.',
    description: "Episodio conclusivo sulla struttura tripartita della serie: valenza storica, scientifica e narrativa, con impiego dell'intelligenza artificiale come strumento grafico e didattico.",
    script: `SCENA 1 — Luca Falace in Studio (Visione e metodologia): «In questa trentesima puntata illustro la struttura con cui ho ideato, scritto, diretto e prodotto questo percorso documentaristico: nella Prima Parte (Ep. 1–10) le figure storiche della meccanica quantistica; nella Seconda Parte i modelli matematici e le evidenze empiriche; nella Terza Parte la sintesi operativa depositata su Zenodo-CERN.»\n\nSCENA 2 — La triplice valenza dell'opera: «La serie poggia su tre pilastri: valenza storica (lettere originali, saggi d'epoca, diari e verbali del Congresso Solvay del 1927), valenza scientifica (modelli matematici sul campo hertziano biologico e sperimentazione EEG del 2014) e valenza narrativa.»\n\nSCENA 3 — Autore e Regista: «Ideazione, studio delle fonti storiche, stesura delle sceneggiature e regia sono interamente autoriali; l'intelligenza artificiale generativa è stata impiegata come strumento tecnico, grafico e didattico al servizio del disegno intellettuale complessivo.»`,
    equation: 'φ(I_c) · G_{enesis} = Zenodo-CERN',
    keywords: ['Genesi del documentario multidimensionale', 'Tre anime: storiografica, scientifica, narrativa', 'Studio rigoroso delle fonti', 'AI Generativa come strumento didattico'],
    sources: ["L. Falace, 'Teoria del Sincronismo Creativo: Il Metodo' (Trilogia Scientifica, Zenodo-CERN)", 'Zenodo-CERN Open Science Repository (DOI: 10.5281/zenodo.17080308)', 'Archivio Storico Fondazione AIC (Copioni e Studi Epistemologici 2005–2026)'],
  },
];
