export interface BioMetric {
  label: string;
  value: string;
  note: string;
}

export interface BioEducation {
  period: string;
  title: string;
  institution: string;
  details: string;
  highlights?: string[];
}

export interface BioTeaching {
  period: string;
  institute: string;
  scope: string;
}

export interface BioCareerRole {
  period: string;
  role: string;
  organization: string;
  description: string;
  milestones?: string[];
  logoHint?: string;
}

export interface BioQuantParam {
  parameter: string;
  value: string;
  note: string;
}

export interface BioPatent {
  id: string;
  title: string;
  code: string;
  fdlCode?: string;
  filingDate: string;
  publicationDate: string;
  status: string;
  summary: string;
  url?: string;
  logoHint: string;
}

export interface BioExhibition {
  date: string;
  title: string;
  venue: string;
  description: string;
  url?: string;
  logoHint: string;
}

export interface BioArtwork {
  title: string;
  year: string;
  medium: string;
  venue: string;
}

export interface BioTreatise {
  label: string;
  title: string;
  published: string;
  physical: string;
  identifiers: string;
  rankings?: string[];
  url: string;
  doi?: string;
}

export interface BioMusicRelease {
  title: string;
  date: string;
  tracks: string;
  duration: string;
  distribution: string;
}

export interface BioMusicData {
  summary: string;
  spotifyUrl: string;
  spreakerUrl: string;
  releases: BioMusicRelease[];
  representativeTracks: string[];
}

export interface BioOpacRecord {
  index: string;
  bid: string;
  sbnCode: string;
  title: string;
  publication: string;
  physical: string;
  isbn?: string;
  libraries: string[];
  permalink: string;
}

export interface BioAssetSummaryRow {
  label: string;
  value: string;
}

export interface BioInventionItem {
  code: string;
  name: string;
  note?: string;
}

export interface BioInventionCategory {
  category: string;
  items: BioInventionItem[];
}

export interface BioBookEntry {
  title: string;
  category?: string;
  details: string;
  extra?: string;
}

export interface BioDepositGroup {
  category: string;
  items: string[];
}

export interface BioProtectionEntity {
  code: string;
  name: string;
  detail: string;
}

export interface BioFoundationOverview {
  familyMasters: { name: string; role: string; description: string }[];
  portalsOverview: { label: string; description: string; url: string }[];
  culturalCenters: { title: string; subtitle: string; description: string }[];
  operationalAspects: string[];
  copyrightDeclaration: string;
}

export interface BioLinkGroup {
  id: string;
  title: string;
  items: { label: string; url: string }[];
}

export const BIO_FRAMEWORK = {
  documentTitle: 'LUCA FALACE — RESEARCH FRAMEWORK',
  documentSubtitle:
    'Architettura documentale della ricerca, dello sviluppo e delle applicazioni delle Attività Intellettive Creative (AIC) — Arte & Scienza (2005–2026)',
  pdfUrl: '/assets/aistudio/1._DOTT._LUCA_FALACE_BIOGRAFIA_2026_679d78f1.pdf',
  pdfLabel: 'Apri biografia integrale 2026 (PDF · 57 pp.)',
  externalBioUrl: 'https://dott-luca-falace-biografia.base44.app/',
  externalBioLabel: 'Consulta la biografia estesa online',
  birth: '15 dicembre 1970 · Napoli, Italia',
  qualification:
    'Ricercatore Indipendente — ATECO 72.2 (Ricerca e Sviluppo nelle Scienze Sociali e Umanistiche)',
  disciplines: "Storico dell'Arte · Docente · Inventore · Imprenditore",
  governance:
    "Presidente Onorario, ideatore e proprietario dei diritti d'autore della Fondazione AIC e del relativo impianto teorico-istituzionale.",
  qqeNote:
    'Dal 2026 il percorso di ricerca sviluppato mediante il Metodo delle Attività Intellettive Creative (AIC) assume come riferimento metodologico le linee guida del Governo britannico — Quality in Qualitative Evaluation (QQE, 2003).',
  anniversaryNote:
    "L'arco cronologico complessivo della ricerca pubblica abbraccia trent'anni di attività documentata (1997–2027), dalla prima intervista televisiva nazionale a RAI 2 «Uno Mattina» (1997) alla sistematizzazione del Campo Unificato AIC-EC-HZ.",
  introParagraphs: [
    'Il presente inquadramento riunisce in forma organica e verificabile la biografia intellettuale e il Research Framework del Dott. Luca Falace, documentando la continuità interdisciplinare tra formazione storico-artistica e tecnica, produzione editoriale, sperimentazione artistica, attività inventiva brevettuale e sviluppo imprenditoriale.',
    "Non si configura come un curriculum vitae convenzionale, bensì come un'architettura documentale finalizzata a rendere consultabili i riferimenti primari, le certificazioni depositate presso enti ufficiali (MiC/MiBAC, UIBM, OPAC SBN, CERN Zenodo, Discoteca di Stato/Dds, Museo MAXXI) e le risultanze scientifiche elaborate nell'arco di oltre un ventennio.",
  ],
};

export const BIO_METRICS: BioMetric[] = [
  { label: 'Pubblicazioni', value: '50', note: '49 monografie OPAC SBN e deposito MiC' },
  { label: 'Opere visive', value: '250', note: 'Registrate MiC/MiBAC · MAXXI, Capodimonte, PAN' },
  { label: 'Invenzioni FDL', value: '41', note: 'Catalogate con data certa (Codici FDL)' },
  { label: 'Brevetti UIBM', value: '3', note: 'Aero-Massaggiatore, GeniusOm, Eco-Tuta' },
  { label: 'Formule causali', value: '83', note: 'Da S = k·L^α (2005) a S = φ(f) (2026)' },
  { label: 'Musica 432 Hz', value: '40', note: 'Composizioni distribuite internazionalmente' },
  { label: 'Episodi video', value: '41', note: 'Storiografia «Oltre il velo di Copenaghen»' },
  { label: 'Rete Ning (2005)', value: '152.000+', note: 'Partecipanti ospitati gratuitamente' },
];

export const BIO_EDUCATION: BioEducation[] = [
  {
    period: '1998–2004',
    title: 'Laurea Magistrale in Conservazione dei Beni Culturali',
    institution:
      'Facoltà di Lettere — Indirizzo Didattico dei Beni Mobili e Artistici (Percorso Storico Artistico Contemporaneo)',
    details:
      'Titolo di Dottore Magistrale. Tesi sperimentale: «Annotazioni e considerazioni sulla divinazione» (Antropologia Culturale e Storia delle tradizioni popolari: simbologia mitologica, fenomenologia delle divinazioni popolari e origini delle attività artistiche). L’elaborato è stato successivamente ampliato nel testo d’archivio «Ermetismo e Antropologia Popolare» (2004).',
  },
  {
    period: '2017–2018',
    title: '24 Crediti Formativi Universitari (FIT)',
    institution: 'Università degli Studi — Facoltà di Scienze della Formazione',
    details:
      'Percorso di formazione iniziale per l’insegnamento nella scuola secondaria superiore, conseguito con valutazioni di rilievo nei settori pedagogico-didattici e demoetnoantropologici.',
    highlights: [
      'Pedagogia Speciale e Didattica per l’Inclusione (M-PED/03) — 30/30 e lode',
      'Fondamenti di Didattica per l’Insegnamento nella Scuola Secondaria (M-PED/03) — 30/30 e lode',
      'Antropologia Culturale (M-DEA/01) — 28/30',
    ],
  },
  {
    period: '1985–1991',
    title: 'Diploma di Perito Tecnico Industriale',
    institution: 'Meccanica con specializzazione in Robotica ed Ergon-Robotica',
    details:
      'Formazione tecnica incentrata su sistemi automatici di automazione industriale per azionamenti elettro-pneumatici ad aria compressa. Unito alla tradizione familiare di inventori attiva da tre generazioni, costituisce il fondamento progettuale dei brevetti e delle invenzioni industriali successivi.',
  },
];

export const BIO_TEACHING: BioTeaching[] = [
  {
    period: 'A.S. 2005–2006',
    institute: 'Istituto Newton',
    scope: 'Liceo Classico, Scientifico, Linguistico, Psicopedagogico e della Comunicazione (intero anno)',
  },
  {
    period: 'A.S. 2005–2006',
    institute: 'Istituto Jervolino',
    scope: 'Liceo Classico, Scientifico, Linguistico, Psicopedagogico e della Comunicazione (intero anno)',
  },
  {
    period: 'A.S. 2007–2008',
    institute: 'Istituto Superiore Futura',
    scope: 'Docenza annuale di Storia dell’Arte (intero anno scolastico)',
  },
  {
    period: 'Nov. 2015 – Feb. 2016',
    institute: 'Istituto Nobel',
    scope: 'A.S. 2015–2016 · Docenza di Storia dell’Arte e discipline affini',
  },
];

export const BIO_DISCIPLINES: string[] = [
  "Storia dell'Arte Medievale, Moderna e Contemporanea",
  "Metodologia della Storia dell'Arte (analisi delle forme e metodi di attribuzione)",
  'Storia delle tecniche artistiche',
  "Storia dell'Arte nei paesi europei ed extraeuropei",
  "Storia dell'Architettura Contemporanea",
  'Archeologia Industriale',
  'Etnologia delle culture Mediterranee',
  'Antropologia Culturale',
  'Storia Medievale, Moderna e Contemporanea',
  'Storia della musica',
];

export const BIO_CAREER: BioCareerRole[] = [
  {
    period: '1982–1997',
    role: 'Dirigente e rappresentante aziendale',
    organization: 'CL Creazioni Falace (oggettistica e settore immobiliare — Toscano Case)',
    description:
      "Formazione gestionale sul campo nelle imprese di famiglia attive da tre generazioni nella produzione, nell'organizzazione del personale e nella mediazione commerciale.",
  },
  {
    period: '1992–1998',
    role: 'Titolare di laboratorio ed esercizio commerciale',
    organization: 'Laboratorio di accessori donna e spazio espositivo di oggettistica',
    description:
      'Attività autonoma di ideazione, prototipazione e commercializzazione; defilé degli accessori donna trasmesso su Mediaset Italia 1 (1995).',
    logoHint: 'Mediaset Italia 1',
  },
  {
    period: 'Anni ’90',
    role: 'Designer industriale e progettista multimediale',
    organization: 'T.F.T. Falace Srl · Città della Scienza',
    description:
      'Realizzazione del design del dispositivo «Deconet» per T.F.T. Falace Srl (congegno elettronico brevettato) e progettazione di supporti espositivi multimediali per Città della Scienza.',
    logoHint: 'Città della Scienza',
  },
  {
    period: '2005',
    role: 'Avvio del percorso editoriale',
    organization: "Prima pubblicazione a stampa — «L'Opera Celeste»",
    description:
      "Avvio del percorso editoriale con la prima pubblicazione a stampa nel 2005 («L'Opera Celeste», ISBN 88-901926-0-7, catalogato OPAC SBN IT\\ICCU\\NAP\\0339379), seguita dalla catalogazione sistematica dei volumi teorici e storico-artistici.",
    logoHint: "OPAC SBN L'Opera Celeste MiBAC",
  },
  {
    period: '2004–2024',
    role: 'Mediatore nel settore dei brevetti industriali',
    organization: '4 negoziazioni di rilievo nazionale e internazionale',
    description:
      'Attività di mediazione tecnica e contrattuale su proprietà industriali e dispositivi brevettati, inclusa la trattativa pubblica condotta in prima serata televisiva a Shark Tank Italia (2015).',
    logoHint: 'UIBM Mediaset Italia 1',
  },
  {
    period: '2013–2017',
    role: 'Ideatore, socio maggioritario (55%) e inventore',
    organization:
      'GeniusOm Srls — L.E.T.S.I.S. (Linea Ecologica Tecnologica con Soluzioni di Sistemi Intelligenti)',
    description:
      'Costituita il 29 luglio 2013 per lo sviluppo industriale del compattatore pneumatico brevettato GeniusOm (ITNA20130029A1), realizzato con il contributo di un team di ingegneri comprendente collaboratori NASA.',
    milestones: [
      'Concorso Pubblico Città della Scienza / Campania Innovazione — programma Creative Factory (vincitore)',
      'Confindustria — Capri per Napoli (18–19 ottobre 2013)',
      'TBIZ Technologybiz (28–29 novembre 2013)',
      'Innovation International Meeting — Go Global (12–13 maggio 2014, Hotel Royal Continental / Castel dell’Ovo)',
      'Confindustria Best Practices Salerno (12–13 giugno 2014)',
      'Italian Scouts in the Silicon Valley (24 giugno 2014, Unione Industriali Napoli)',
      'Premio Sviluppo Sostenibile Ecomondo 2014 (Rimini, 5–8 novembre 2014, adesione del Presidente della Repubblica)',
      'Shark Tank Italia — Mediaset Italia 1 (4 giugno 2015, offerta confermata di 250.000 € con l’Ing. Fabio Cannavale)',
      'RAI 2 — «I Fatti Vostri» con Giancarlo Magalli (11 aprile 2017)',
    ],
    logoHint: 'Città della Scienza Confindustria Ecomondo Quirinale Mediaset Italia 1 RAI 2 UIBM',
  },
  {
    period: '2024–2026',
    role: 'Ideatore del sistema bio-adattivo e formalizzatore AIC-EC-HZ',
    organization: 'Sistema AIC-Sync© · Fondazione AIC · CERN Zenodo',
    description:
      'Sviluppo del protocollo integrato EEG/HRV AIC-Sync© (DOI 10.5281/zenodo.17041593), inaugurazione della Fondazione AIC (2024) e deposito della tetralogia scientifica su CERN Zenodo culminata nella Legge S = φ(f) (27 maggio 2026, DOI 10.5281/zenodo.20414984).',
    logoHint: 'CERN Zenodo UIBM SIAE',
  },
];

export const BIO_QUANT_PARAMS: BioQuantParam[] = [
  {
    parameter: 'Catena causale matematica',
    value: '83 formule',
    note: 'Dalla prima legge fenomenologica S = k·L^α (2005) alla Legge di Risonanza Hertziana S = φ(f) (2026).',
  },
  {
    parameter: 'Risultanze e asset autonomi',
    value: '10 risultanze · 10 IP',
    note: '10 risultanze teoriche autonome e 10 proprietà intellettuali indipendenti documentate.',
  },
  {
    parameter: 'Soglia operativa EEG',
    value: 'Gamma > 40 Hz · coerenza > 0,7',
    note: 'Picco di coerenza cerebrale interemisferica certificato > 90% dallo stato Delta (4 Hz) al Gamma (> 40 Hz).',
  },
  {
    parameter: 'Variabilità cardiaca (HRV)',
    value: 'RMSSD > 60 ms',
    note: 'Parametro biofisiologico integrato nel protocollo di feedback bio-adattivo AIC-Sync©.',
  },
  {
    parameter: 'Risonanza cardio-aortica',
    value: '7 Hz',
    note: 'Frequenza di riferimento agganciata alla Risonanza Schumann terrestre.',
  },
  {
    parameter: 'Finestra molecolare nel DNA',
    value: '51,625 GHz',
    note: 'Riferimento spettrale analizzato nell’ambito del Ciclo Operativo AIC-EC-HZ e del meccanismo MAEE.',
  },
  {
    parameter: 'Meccanismo MAEE',
    value: 'Amplificazione Energetica Endogena',
    note: 'Estensione delle equazioni di Dirac, Maxwell e del tensore di Einstein con il campo scalare EC (φ).',
  },
  {
    parameter: 'Comunità internazionale Ning',
    value: '152.000+ partecipanti',
    note: 'Artisti, studiosi e creativi ospitati e sostenuti gratuitamente sin dal 2005 attraverso la rete storica Ning e i canali collegati.',
  },
];

export const BIO_PATENTS: BioPatent[] = [
  {
    id: 'aero-massaggiatore',
    title: 'Aero-Massaggiatore ad aria',
    code: 'ITNA20040063A1 (PCT WO2006051414A1)',
    filingDate: '26 marzo 2004',
    publicationDate: '26 settembre 2006',
    status: 'Brevetto UIBM · Produzione in serie (30 esemplari commerciali)',
    summary:
      'Pannello pneumatico con micro-ugelli ad emissione d’aria modulata in ritmo e intensità variabili per massaggi drenanti, rassodanti, rienergizzanti e tonificanti.',
    logoHint: 'UIBM WIPO Google Patents',
  },
  {
    id: 'geniusom',
    title: 'GeniusOm — Macchinario Compattatore Multiplo Universale',
    code: 'ITNA20130029A1',
    fdlCode: 'INV-IND-BREV-UTIL-LF-15-12-70-0032-DC2010-DBREV2013',
    filingDate: '22 maggio 2013',
    publicationDate: '23 novembre 2014',
    status: 'Brevetto UIBM · Premio Ecomondo 2014 · Shark Tank Italia 2015',
    summary:
      'Sistema pneumatico per la compattazione e la differenziazione di rifiuti domestici e urbani con moduli dedicati per ciascuna frazione (organico, vetro, plastica, metallo, carta), con riduzione dell’80% della massa volumetrica.',
    url: 'https://patents.google.com/patent/ITNA20130029A1/it?inventor=Luca+Falace',
    logoHint: 'UIBM Google Patents Ecomondo Confindustria',
  },
  {
    id: 'eco-tuta',
    title: 'Eco-Tuta Termodinamica Climatizzata',
    code: 'IT201800003616U1 (202018000003616)',
    filingDate: '16 febbraio 2018',
    publicationDate: '17 agosto 2018',
    status: 'Modello di Utilità UIBM · Donazione umanitaria 2020',
    summary:
      'Dispositivo portatile climatizzato che integra riscaldamento e raffreddamento in un unico esoscheletro ergonomico: autonomia 15 ore (4 batterie al litio, ricarica mediante pressione o micro-celle fotovoltaiche), termostato regolabile e risparmio energetico fino al 50%. Donata al Movimento Europeo Italia per finalità umanitarie durante l’emergenza COVID-19 (2020).',
    url: 'https://movimentoeuropeo.it/component/content/article/9-uncategorised/948-newsletter-n-7-2020-coronavirus-necessaria-e-urgente-una-risposta-europea',
    logoHint: 'UIBM Movimento Europeo',
  },
  {
    id: 'carrier-osseo-2025',
    title: 'Generatore di Frequenze Carrier a Trasmissione Ossea',
    code: 'In deposito (2025)',
    filingDate: '2025',
    publicationDate: 'In iter di deposito',
    status: 'Invenzione registrata · Architettura 2025',
    summary:
      'Trasmettitore hertziano portatile a conduzione ossea operante su carrier a 432 Hz, progettato per lo studio e l’induzione di stati di sincronismo neurobiologico in continuità con il sistema AIC-Sync©.',
    logoHint: 'UIBM',
  },
];

export const BIO_EXHIBITIONS: BioExhibition[] = [
  {
    date: '1995',
    title: 'Presentazione defilé di accessori donna',
    venue: 'Mediaset Italia 1 — Rete nazionale',
    description:
      'Esposizione televisiva della produzione di design di accessori realizzata nel laboratorio personale.',
    logoHint: 'Mediaset Italia 1',
  },
  {
    date: '1997',
    title: 'Esposizione opere figurative e prima intervista nazionale',
    venue: 'RAI 2 — «Uno Mattina»',
    description:
      'Prima apparizione televisiva nazionale sul Sincronismo Creativo e la Pareidolia con esposizione di opere figurative.',
    url: 'https://photos.app.goo.gl/gRRqkyarr2oSniN56',
    logoHint: 'RAI 2',
  },
  {
    date: '28 settembre 2012',
    title: 'Presentazione della Teoria del Sincronismo Creativo',
    venue: 'Museo di Capodimonte, Napoli',
    description:
      'Performance di scrittura e pittura automatica e presentazione dell’impianto teorico del Sincronismo Creativo.',
    logoHint: 'Capodimonte',
  },
  {
    date: '21–28 febbraio 2013',
    title: 'Mostra Personale «Arte e Letteratura»',
    venue: 'Napoli',
    description:
      'Presentazione grafica e letteraria dedicata allo studio dei Sincronismi Creativi.',
    logoHint: 'MiBAC',
  },
  {
    date: '17–30 aprile 2013',
    title: 'Mostra Personale «Diacronia Figurativa e Sincronismo Creativo»',
    venue: 'Comune di Napoli — Complesso Monumentale San Severo al Pendino',
    description:
      'Vincitore della selezione pubblica per lo spazio espositivo dell’Assessorato alla Cultura e al Turismo.',
    url: 'https://www.comune.napoli.it/flex/cm/pages/ServeBLOB.php/L/IT/IDPagina/21376',
    logoHint: 'Comune di Napoli',
  },
  {
    date: '3–8 settembre 2013',
    title: 'M.I.P. — Museo Internazionale della Pizza Partenopea',
    venue: 'Palazzo del Mediterraneo, Napoli',
    description:
      'Ideazione museografica, testi, pannelli illustrativi, disegni e ricerca storica e storiografica del polo dedicato alla tradizione partenopea.',
    url: 'http://papale-papale.it/2013/settembre/16/napoli.html',
    logoHint: 'Comune di Napoli',
  },
  {
    date: '14 febbraio 2014',
    title: '«Connection» — Esperimento pubblico EEG',
    venue: 'Città della Scienza, Napoli',
    description:
      'Rilevazione sperimentale di connessione empatica cerebrale su oltre 200 soggetti tramite caschetti EEG, con team di ingegneri comprendente collaboratori NASA.',
    logoHint: 'Città della Scienza',
  },
  {
    date: '4 marzo 2014',
    title: 'Presentazione e dimostrazione scientifica pubblica',
    venue: 'Città della Scienza, Napoli',
    description:
      'Esposizione dimostrativa della Teoria del Sincronismo Creativo e dei riscontri dell’indagine EEG.',
    logoHint: 'Città della Scienza',
  },
];

export const BIO_ARTWORKS: BioArtwork[] = [
  {
    title: 'Diacronia Figurativa #12',
    year: '2012',
    medium: 'Pittura su grande formato',
    venue: 'Museo di Capodimonte / PAN',
  },
  {
    title: "Codici Alchemici: L'Opera Celeste",
    year: '2005',
    medium: 'Installazione interattiva',
    venue: 'Centro Culturale Arte e Scienza / MAXXI Archivio',
  },
  {
    title: 'Sincronismo Segnico Assoluto',
    year: '2007',
    medium: 'Pittura a tempera alchemica su tela grezza',
    venue: 'PAN Palazzo delle Arti Napoli',
  },
  {
    title: 'La Geometria del Caso Significativo',
    year: '2011',
    medium: 'Video Arte — proiezione quadrifonica a 432 Hz',
    venue: 'MAXXI Roma',
  },
  {
    title: "Oltre l'Interpretazione di Copenaghen",
    year: '2014',
    medium: 'Video Arte sinestetica',
    venue: 'Città della Scienza / MAV Roma',
  },
  {
    title: 'Esperimento EEG dei 200 Soggetti: Il Cervello Collettivo',
    year: '2014',
    medium: 'Ricerca / Performance',
    venue: 'Città della Scienza',
  },
  {
    title: 'Il Tempio delle Attività Intellettive',
    year: '2013',
    medium: 'Installazione sferica in rame e ottone',
    venue: 'Città della Scienza',
  },
];

export const BIO_TREATISES: BioTreatise[] = [
  {
    label: 'Trattato · Volume Primo',
    title: 'Teoria Generale del Sincronismo Creativo e Teoria del Campo Unificato AIC',
    published: '9 agosto 2025 · 482 pp.',
    physical: '21,59 × 2,77 × 27,94 cm · 1,36 kg',
    identifiers: 'ISBN-13: 979-8297277984 · ASIN: B0FLWHTZJL',
    rankings: [
      'n. 500 in Consulenza ed etica psicologica (Amazon)',
      'n. 1.142 in Ricerca sociologica e valutazione (Amazon)',
      'n. 12.545 in Matematica (Amazon)',
    ],
    url: 'https://www.amazon.it/dp/B0FLWHTZJL',
    doi: '10.5281/zenodo.17080308',
  },
  {
    label: 'Trattato · Volume Secondo',
    title: "Teoria del Campo Unificato: Trattato sull'Energia Creativa",
    published: '19 agosto 2025 · 295 pp.',
    physical: '21,59 × 1,70 × 27,94 cm · 853 g',
    identifiers: 'ISBN-13: 979-8298903042 · ASIN: B0FN4QGBCK',
    rankings: [
      "n. 703 in Studio e insegnamento dell'arte e della fotografia (Amazon)",
      'n. 4.534 in Fisica (Amazon)',
      'n. 42.895 in Sociologia della cultura (Amazon)',
    ],
    url: 'https://www.amazon.it/dp/B0FN4QGBCK',
  },
  {
    label: 'Trattato · Volume Terzo',
    title: 'Teoria del Campo Unificato AIC-EC-HZ: Retrocausalità Hertziana',
    published: '2026 · 730 pp.',
    physical: 'Edizione cartacea e deposito conclusivo CERN Zenodo',
    identifiers: 'ISBN: 979-8160591612 · ASIN: B0HM4Z69DH',
    url: 'https://www.amazon.it/dp/B0HM4Z69DH',
    doi: '10.5281/zenodo.20414984',
  },
];

export const BIO_MUSIC: BioMusicData = {
  summary:
    '40 composizioni musicali protette presso piattaforme internazionali di tutela d’autore (US Copyright / SIAE) e distribuite in streaming digitale ad alta risoluzione a 432 Hz.',
  spotifyUrl: 'https://open.spotify.com/artist/2MVRoNCT6igsTd9fMxY1Ev',
  spreakerUrl: 'https://www.spreaker.com/user/lucafalace',
  releases: [
    {
      title: 'Feeling Love',
      date: '12 dicembre 2018',
      tracks: '10 brani',
      duration: '28 minuti',
      distribution: 'TuneCore · Apple Music / iTunes',
    },
    {
      title: 'LUCAS',
      date: '8 gennaio 2019',
      tracks: '10 brani',
      duration: '36 minuti',
      distribution: 'TuneCore · Apple Music / iTunes',
    },
  ],
  representativeTracks: [
    'Risonanza Isocronica Sincronica — Tono Cardine 432 Hz',
    'Fluttuazione di Fase Alfa 8 Hz — Bio-Sintonizzazione',
    'Il Silenzio del Campo Solvay — Onde Sferiche Coerenti',
  ],
};

export const BIO_OPAC_RECORDS: BioOpacRecord[] = [
  {
    index: '1/7',
    bid: 'NAP0498186',
    sbnCode: 'IT\\ICCU\\NAP\\0498186',
    title: "L'arte intellettuale / Luca Falace",
    publication: '[S.l. : s.n.], 2007 (Tipografia ABC)',
    physical: '322 p. : ill. ; 21 × 29 cm + CD (volume fuori commercio)',
    libraries: [
      'NA0649 — NAP71 Biblioteca del Centro di Documentazione PAN, Palazzo delle Arti Napoli',
    ],
    permalink: 'http://id.sbn.it/bid/NAP0498186',
  },
  {
    index: '2/7',
    bid: 'NAP0339379',
    sbnCode: 'IT\\ICCU\\NAP\\0339379',
    title: "L'opera celeste : romanzo / Luca Falace",
    publication: '[Napoli] : ORO, 2005',
    physical: '462 p. ; 21 cm',
    isbn: '88-901926-0-7',
    libraries: [
      'FI0098 — Biblioteca Nazionale Centrale di Firenze',
      'NA0079 — Biblioteca Nazionale Vittorio Emanuele III (Napoli)',
      'NA0649 — Biblioteca del Centro di Documentazione PAN (Napoli)',
      'RM0267 — Biblioteca Nazionale Centrale di Roma',
    ],
    permalink: 'http://id.sbn.it/bid/NAP0339379',
  },
  {
    index: '3/7',
    bid: 'NAP0379511',
    sbnCode: 'IT\\ICCU\\NAP\\0379511',
    title: "L'arte intellettuale ; L'arte alchemica / Luca Falace",
    publication: '[S.l. : s.n.], c2007',
    physical: '1 CD-ROM ; 12 cm (monografia elettronica)',
    libraries: ['NA0079 — Biblioteca Nazionale Vittorio Emanuele III (Napoli)'],
    permalink: 'http://id.sbn.it/bid/NAP0379511',
  },
  {
    index: '4/7',
    bid: 'NAP0378082',
    sbnCode: 'IT\\ICCU\\NAP\\0378082',
    title: "L'arte intellettuale : biografia e opere di Luca Falace",
    publication: 'Catalogo delle opere letterarie, artistiche e musicali',
    physical: 'CD-R80 ; 700 MB (risorsa elettronica)',
    libraries: ['Registro nazionale OPAC SBN / ICCU'],
    permalink: 'http://id.sbn.it/bid/NAP0378082',
  },
  {
    index: '5/7',
    bid: 'NAP0517141',
    sbnCode: 'IT\\ICCU\\NAP\\0517141',
    title: 'Il sincronismo creativo : studio degli eventi paralleli',
    publication: 'Pozzuoli : Boopen, 2008 (copyright 2011 in scheda)',
    physical: '103 p. ; 21 cm',
    isbn: '978-88-6223-564-8',
    libraries: ['Registro nazionale OPAC SBN / ICCU'],
    permalink: 'http://id.sbn.it/bid/NAP0517141',
  },
  {
    index: '6/7',
    bid: 'NAP0426652',
    sbnCode: 'IT\\ICCU\\NAP\\0426652',
    title: "L'arte e il simbolo : coincidenze mitologiche",
    publication: 'Pozzuoli : Boopen, 2008',
    physical: '91 p. ; 21 cm',
    isbn: '978-88-6223-314-9',
    libraries: ['Registro nazionale OPAC SBN / ICCU'],
    permalink: 'http://id.sbn.it/bid/NAP0426652',
  },
  {
    index: '7/7',
    bid: 'NAP0379182',
    sbnCode: 'IT\\ICCU\\NAP\\0379182',
    title: "L'arte alchemica : vernissage virtuel",
    publication: '[S.l. : s.n.], c2007',
    physical: '1 CD-ROM ; 12 cm (documentario multimediale)',
    libraries: ['Ministero per i Beni e le Attività Culturali (MiBAC)'],
    permalink: 'http://id.sbn.it/bid/NAP0379182',
  },
];

export const BIO_PRINCIPLES: string[] = [
  "L'amore e il rispetto verso la natura e tutti gli esseri viventi.",
  'La libertà, il rispetto e la fratellanza tra gli uomini e le rispettive tradizioni popolari; la ricerca della conoscenza attraverso il continuo studio.',
  'Il pensiero creativo intellettuale in tutte le sue infinite forme e tradizioni culturali.',
  "La valorizzazione del pensiero creativo a scopo benefico per l'evoluzione e il benessere dell'uomo.",
  'L’apporto e il sostegno a tutti gli esseri che promuovono il bene e la felicità della comunità.',
];

export const BIO_FRAMEWORK_COMPONENTS: string[] = [
  'Formazione accademica e fondamenti antropologici e storico-artistici;',
  'Attività di ricerca indipendente e sviluppo teorico;',
  'Produzione editoriale, scientifica e manoscritta;',
  'Sperimentazione artistica e documentazione delle opere;',
  'Attività inventiva, brevetti e innovazione tecnologica;',
  'Sperimentazioni strumentali e applicazioni scientifiche;',
  'Esperienze imprenditoriali e trasferimento applicativo delle conoscenze;',
  'Istituzionalizzazione delle attività attraverso la Fondazione AIC / Progetto Fondazione Falace;',
  'Depositi, registrazioni e documentazione della proprietà intellettuale.',
];

export const BIO_ASSET_SUMMARY: BioAssetSummaryRow[] = [
  { label: 'Pubblicazioni e libri', value: '50 titoli (49 monografie OPAC SBN e deposito MiC)' },
  { label: 'Manoscritti autografi', value: 'Oltre 100 manoscritti (oltre 8.000 pagine scritte a mano)' },
  { label: 'Presentazioni ufficiali di libri', value: '5 presentazioni pubbliche' },
  { label: 'Docenza di Storia dell’Arte', value: '4 istituti secondari superiori (2005–2016)' },
  {
    label: 'Teoria accademica / scientifica',
    value: 'Sincronismo Creativo e Campo Unificato AIC-EC-HZ (83 formule causali)',
  },
  {
    label: 'Strutture culturali fondate/ideate',
    value: '2 Associazioni Culturali Arte e Scienza · 1 Centro Culturale CSEP',
  },
  {
    label: 'Opere d’arte registrate MiC/MiBAC',
    value: '250 opere (151 catalogate in precedenza tra pittura, disegno, scultura, affreschi e videoarte)',
  },
  {
    label: 'Mostre personali con enti pubblici',
    value: '3 mostre personali documentate + mostra «Arte e Scienza»',
  },
  { label: 'Produzione musicale', value: '40 composizioni a 432 Hz (US Copyright / SIAE)' },
  {
    label: 'Episodi video storiografici',
    value: '41 episodi «Oltre il velo di Copenaghen»',
  },
  {
    label: 'Invenzioni e brevetti',
    value: '41 invenzioni (Codici FDL) · 3 brevetti UIBM · sistema AIC-Sync© (2024)',
  },
  {
    label: 'Attività convegnistica e dirigenziale',
    value: '8 conferenze · dirigente di 2 aziende · fondatore di 1 start-up (GeniusOm Srls)',
  },
  {
    label: 'Mediazione brevettuale',
    value: '4 negoziazioni di rilievo (inclusa 1 trattativa pubblica su Mediaset Italia 1)',
  },
  {
    label: 'Riconoscimenti presidenziali',
    value: 'Premio Ecomondo 2014 con adesione del Presidente della Repubblica Italiana',
  },
];

export const BIO_INVENTIONS_FDL: BioInventionCategory[] = [
  {
    category: 'Tecnologie Magnetiche',
    items: [
      { code: 'INV-IND-LF-15-12-70-0008-DC1998-DB2005', name: 'Motore Magnetico' },
      { code: 'INV-IND-LF-15-12-70-0009-DC1999-DB2005', name: 'Ammortizzatore Magnetico' },
    ],
  },
  {
    category: 'Tecnologie Sferiche',
    items: [
      { code: 'INV-IND-LF-15-12-70-0010-DC2000-DB2005', name: 'Telesfera' },
      { code: 'INV-IND-LF-15-12-70-0011-DC2000-DB2005', name: 'Cinesfera' },
      { code: 'INV-IND-LF-15-12-70-0012-DC2002-DB2005', name: 'Amisfera' },
      {
        code: 'INV-IND-LF-15-12-70-0013-DC2002-DB2005',
        name: 'Temposfera (Campo Magnetico)',
      },
    ],
  },
  {
    category: 'Tecnologie per il Benessere',
    items: [
      {
        code: 'INV-IND-LF-15-12-70-0014-DC2003-DB2005',
        name: 'Aeromassaggiatore [BREVETTATO]',
        note: 'UIBM ITNA20040063A1 — deposito 26/03/2004, pub. 26/09/2006',
      },
      { code: 'INV-IND-LF-15-12-70-0015-DC2003-DB2005', name: 'Guanto Massaggiatore' },
      { code: 'INV-IND-LF-15-12-70-0016-DC2003-DB2005', name: 'Aspiromassaggiatore' },
    ],
  },
  {
    category: 'Mobilità Avanzata',
    items: [
      {
        code: 'INV-IND-LF-15-12-70-0017-DC1999-DB2007',
        name: 'Aereo-veicolo a Propulsione Magnetica',
      },
      {
        code: 'INV-IND-LF-15-12-70-0018-DC1999-DB2007',
        name: 'Veicoli Terrestri-Marini a Propulsione Magnetica',
      },
      { code: 'GS-AZ8 (2018)', name: 'Nuova Generazione — Sigla GS-AZ8' },
      {
        code: 'Cod. 0019 [TOP SECRET]',
        name: 'Veicoli Terrestri di Nuova Generazione',
      },
      { code: 'Cod. 0020 [TOP SECRET]', name: 'Veicoli Marini di Nuova Generazione' },
      { code: 'Cod. 0021', name: 'Abbigliamento di Nuova Generazione' },
      { code: 'Cod. 0022', name: 'Calzature di Nuova Generazione' },
    ],
  },
  {
    category: 'Estetica e Benessere',
    items: [
      {
        code: 'Cod. 0023 [TOP SECRET]',
        name: 'Soluzione Capelli (usa e getta, varie linee)',
      },
      { code: 'Cod. 0024', name: 'Soluzione Tattoo (usa e getta, varie linee)' },
      { code: 'Cod. 0025', name: 'Crema Anti-age' },
    ],
  },
  {
    category: 'Gadget Innovativi',
    items: [
      { code: 'Cod. 0026 [RESERVED]', name: 'Penna di Nuova Generazione' },
      { code: 'Cod. 0027 [TOP SECRET]', name: 'Ombrello di Nuova Generazione v.1' },
      { code: 'Cod. 0028 [TOP SECRET]', name: 'Ombrello di Nuova Generazione v.2' },
      { code: 'Cod. 0029', name: 'Orologio di Nuova Generazione' },
    ],
  },
  {
    category: 'Tecnologie Avanzate',
    items: [
      { code: 'Cod. 0030', name: 'Cibernetica — Intelligenza Artificiale' },
      {
        code: 'Cod. 0031 [TOP SECRET]',
        name: 'Genetica — Rigenerazione Cellule Umane',
      },
    ],
  },
  {
    category: 'Compattazione Ecologica e Protezione',
    items: [
      {
        code: 'INV-IND-BREV-UTIL-LF-15-12-70-0032-DC2010-DBREV2013',
        name: 'GeniusOm — Macchinario Compattatore Multiplo Universale [BREVETTATO]',
        note: 'UIBM ITNA20130029A1 — deposito 22/05/2013, pub. 23/11/2014',
      },
      {
        code: 'Cod. 0033-DC2010',
        name: 'Macchina Indicatrice di Connessione Sincronica Cerebrale',
        note: 'Base tecnologica del sistema AIC-Sync© (2024)',
      },
      {
        code: 'Cod. 0034',
        name: 'Eco-Tuta Termodinamica Climatizzata [BREVETTATA]',
        note: 'UIBM IT201800003616U1 — deposito 16/02/2018, pub. 17/08/2018',
      },
    ],
  },
  {
    category: 'Abbigliamento Tecnico',
    items: [
      { code: 'Cod. 0035', name: 'Tuta per Clima Freddo' },
      { code: 'Cod. 0036', name: 'Tuta per Clima Caldo' },
      { code: 'Cod. 0037', name: 'Caschetto con Maschera Aria Calda' },
      { code: 'Cod. 0038', name: 'Guanti con Specchietti' },
      { code: 'Cod. 0039', name: 'Scarpe con Ammortizzatori Magnetici' },
      { code: 'Cod. 0040', name: 'Tuta per Postura' },
      { code: 'Cod. 0041', name: 'Tuta per Potenziamento Forza e Movimenti' },
    ],
  },
  {
    category: 'Invenzioni Aggiuntive Registrate (Sito Fondazione)',
    items: [
      {
        code: '2015',
        name: 'L.E.T.S.I.S. Robotics Platform — Sistema di Giunti Simpatetici',
        note: 'Architettura robotica basata su giunzioni risonanti sintonizzate magneticamente per coordinamento di micro-attuatori meccanici',
      },
      {
        code: '2020',
        name: 'Filtro Ottico Flussimetrico a Cristalli Sincronizzati',
        note: 'Sensore passivo per l’analisi dello spettro elettromagnetico di micro-sorgenti in tempo reale',
      },
      {
        code: '2025 (in deposito)',
        name: 'Generatore di Frequenze Carrier a Trasmissione Ossea',
        note: 'Trasmettitore hertziano portatile a conduzione ossea operante su carrier a 432 Hz per sincronismo neurobiologico',
      },
    ],
  },
];

export const BIO_BOOKS_CATALOG: BioBookEntry[] = [
  {
    title: "L'Opera Celeste — Romanzo Alchemico Filosofico",
    category: 'Romanzo alchemico filosofico',
    details:
      'I ed.: O.R.O. Edizioni (2005) — ISBN: 88-901926-0-7 · II ed.: Gruppo Editoriale L’Espresso (2010) · III ed.: Iemme Edizioni (2013) — ISBN: 978-88-97776-08-6.',
    extra:
      'Disponibile nelle librerie LaFeltrinelli. Opera fondamentale: attesta la paternità della Teoria del Sincronismo Creativo (OPAC SBN NAP0339379).',
  },
  {
    title: "The Celestial Opera — Edizione inglese de L'Opera Celeste",
    category: 'Romanzo (EN)',
    details: 'Amazon Edizioni (2005, cartaceo; 2012, eBook Kindle) — ASIN: B008KA6PPQ.',
  },
  {
    title: 'Il Sincronismo Creativo. Studio degli Eventi Paralleli',
    category: 'Saggio',
    details:
      'Boopen Edizioni (2007) / Photocity Edizioni (2008) — ISBN: 978-88-6223-564-8 · OPAC SBN NAP0517141.',
  },
  {
    title: "L'Arte e il Simbolo. Coincidenze Mitologiche",
    category: 'Saggio',
    details: 'Boopen Edizioni (2007) — ISBN: 978-88-6223-314-9 · OPAC SBN NAP0426652.',
  },
  {
    title: "L'Arte Alchemica — Documentario multimediale",
    category: 'Opera multimediale / Catalogo',
    details: 'CD-ROM Audio/Video (2007) — SBN: IT\\ICCU\\NAP\\0379182 — Deposito Legale MiBAC.',
  },
  {
    title: "L'Arte Intellettuale Vol. 1 e 2 — Catalogo Multimediale",
    category: 'Catalogo multimediale',
    details:
      'CD-ROM Audio/Video (2007, Deposito Legale MiBAC) — eBook Kindle (2012): ASIN B008UFIACC / B008UR3KHK · OPAC SBN NAP0498186, NAP0379511, NAP0378082.',
  },
  {
    title: 'Soldi, Successo e Salute — Manuale di Autostima',
    category: 'Manuale / Videocorso',
    details:
      'Bruno Editore (2008, eBook con audio) — Ed. cartacea 2021: ISBN 978-88-6174-179-9.',
  },
  {
    title: "L'Amore Alchemico, Amore Mysterium Coniunctionis",
    category: 'Raccolta di poesie',
    details:
      'ilmiolibro — Gruppo Editoriale L’Espresso (2010, cartaceo) — eBook Kindle (2012): ASIN B008L4141Q.',
  },
  {
    title: 'Tu Sei: Sincronismi, Coincidenze, Sincronicità',
    category: 'Saggio',
    details:
      'Youcanprint (2011) — ISBN cartaceo: 978-88-6618-129-9 · ISBN eBook: 978-88-6618-356-9.',
    extra: 'Argomenti: Teoria della Sincronicità di C. G. Jung, Mitologia, Antropologia.',
  },
  {
    title: 'Astrologia Umanistica — Manuale e Videocorso',
    category: 'eBook e Audiobook',
    details: 'Bruno Editore (2012) — ISBN: 978-88-6174-450-9.',
  },
  {
    title: 'Teoria degli Eventi Paralleli',
    category: 'eBook',
    details: 'Amazon KDP (2012) — ASIN: B008WK5V5Y.',
  },
  {
    title: "L'Antica Legge di Attrazione",
    category: 'eBook',
    details: 'Amazon KDP (2012) — ASIN: B008WLP5ZO.',
  },
  {
    title: "L'Arte Alchemica",
    category: 'eBook',
    details: 'Amazon KDP (2012) — ASIN: B008V1YTT8.',
  },
  {
    title: 'Il Segreto Mitologico',
    category: 'Saggio',
    details:
      'Amazon KDP (2012, eBook, ASIN: B008NAGT2M) — III ed. cartacea: Iemme Edizioni (2014) — ISBN: 978-88-97776-59-8 | ISBN eBook: 978-88-97776-60-4.',
  },
  {
    title: 'Il Sincronismo Creativo. La Legge di Attrazione e il Potere del Pensiero Creativo',
    category: 'Saggio',
    details:
      'Iemme Edizioni (2013) — 105 pp. — ISBN cartaceo: 978-88-97776-33-8 | ISBN eBook: 978-88-97776-34-5.',
    extra: 'Unico libro italiano sul Sincronismo Creativo: 11° posizione classifica mondiale.',
  },
  {
    title: "La Terapia dell'Aria. La Macchina del Benessere. Brevetto",
    category: 'Manuale brevettuale',
    details:
      'Cartaceo (2010) · Amazon KDP (2012, eBook) — ASIN: B008L69132 — Paternità attestata da deposito SIAE 2004.',
  },
  {
    title: 'Sincronismo Creativo Catalogo Opere 2013',
    category: 'Catalogo',
    details: 'Kindle Edizioni / Amazon (2013) — ASIN: B00BBMGOD8.',
  },
  {
    title: 'Arte e Scienza dal 1997 al 2017 — Documentazione',
    category: 'Documentazione',
    details: 'Amazon Edizioni (2017, eBook) — ASIN: B076ZVJ1M4.',
  },
  {
    title: 'GeniusOm Zero Waste. Business e Brevetto',
    category: 'Manuale brevettuale',
    details: 'Amazon Edizioni (2017) — ISBN cartaceo: 978-1-5209-3893-3 — ASIN: B06XVXSFLY.',
  },
  {
    title: 'The Secret Alien: Lighting Secret',
    category: 'Saggio (EN)',
    details: 'Amazon Edizioni (2017) — ISBN: 978-1-5495-2134-2 — ASIN: B074DPW6WB.',
    extra: 'Studio sulla fenomenologia delle tematiche mitologiche contemporanee internazionali.',
  },
  {
    title: 'Start-Up Culturale Arte e Scienza',
    category: 'eBook',
    details: 'Amazon KDP (2017) — ASIN: B0774WCKJ9.',
  },
  {
    title: 'Centro Culturale Arte e Scienza — Progetto',
    category: 'eBook',
    details:
      'Amazon Edizioni (2017, eBook) — Pubblicazione del progetto registrato ministerialmente nel 2005.',
  },
  {
    title: "Arte e Logos. Significato e Concetto dell'Arte. Antropologia della Storia dell'Arte",
    category: 'Saggio',
    details: 'Mondadori Store / Rakuten Kobo (2018, eBook).',
  },
  {
    title: 'The Secret of Knowledge: Lighting Secret',
    category: 'Saggio (EN)',
    details: 'Amazon Edizioni (2018) — ISBN: 978-1-9803-0178-9 — ASIN: B07992V813.',
  },
  {
    title: 'Mythos, Spazio e Tempo: La Conoscenza Evolutiva',
    category: 'Saggio',
    details: 'Books on Demand (2018, eBook) — ISBN: 978-88-278-0524-2.',
  },
  {
    title: 'Invenzioni e Brevetti. I Codici FDL delle Invenzioni — 41 invenzioni',
    category: 'Manuale brevettuale',
    details:
      'Books on Demand / Independently published (2018) — ISBN: 978-1-7314-7706-3 — ASIN: B07KGLKHTV.',
    extra: 'Certificazione MiBACT del 07/02/2020.',
  },
  {
    title: "Manoscritto di Storia dell'Arte dal 1400 al 1700",
    category: 'Opera manoscritta (406 pp.)',
    details:
      'Independently published / Amazon (2019) — ISBN: 978-1-7945-9801-3 — ASIN: B07MZB5FKN.',
    extra:
      "Storia dell'Arte in Europa dall'inizio del XV alla fine del XVIII secolo, scritta interamente a mano.",
  },
  {
    title: 'Sincreatività: Il Potere di Attrazione',
    category: 'Saggio',
    details:
      'Independently published (2 dicembre 2019) — ISBN: 978-1-6704-1935-3 — ASIN: B0827691WT.',
  },
  {
    title: 'Pubblicazioni Google Play (2020) — Collana digitale',
    category: 'eBook (4 titoli)',
    details:
      "Il Giornale dell'Arte Intellettuale: Progetti Arte e Scienza · Invenzione per difendersi dal Coronavirus COVID-19 (ITA e ENG — donazione brevetto per fini umanitari) · L'Arte Intellettuale. Artes Liberales Vol. 1 e 2.",
  },
  {
    title: "Antropologia della Storia dell'Arte: Storia dell'Arte e Conoscenza Evolutiva",
    category: 'Saggio',
    details:
      'Independently published (maggio/giugno 2021) — ISBN: 979-8-5178-9337-4 — ASIN: B09527BHVC.',
  },
  {
    title: 'Colui che Osserva Cambia le Cose: Il Potere Magnetico e Alchemico della Consapevolezza',
    category: 'Saggio',
    details:
      'Independently published (aprile 2021) — ISBN: 979-8-7351-4127-6 — ASIN: B091V7794C.',
  },
  {
    title: 'Sincronismo Creativo e Astrologia Umanistica: Astrologia, Archetipi e Cultura Umanistica',
    category: 'Saggio',
    details:
      'Independently published (9 novembre 2022) — ISBN: 979-8-3620-1490-5 — ASIN: B0BLTS5S4S.',
  },
  {
    title: "L'Arte Alchemica: L'Anima Gemella e la Pietra Filosofale",
    category: 'Saggio',
    details:
      'Independently published (21 gennaio 2023) — ISBN: 979-8-3748-0249-0 — ASIN: B0BSJD9XJN.',
  },
  {
    title: 'Enoch e la Terra Infinita / Enoch and the Infinite Earth',
    category: 'Narrativa (IT / EN)',
    details:
      'IT: 20 agosto 2023 — ISBN: 979-8-8579-2244-8 — ASIN: B0CFZ5F3WC · EN: 22 agosto 2023 — ISBN: 979-8-8583-3006-2 — ASIN: B0CG85F3HX.',
  },
  {
    title: 'Sincronismo Creativo: Il Metodo del Sincronismo Creativo',
    category: 'Opera principale',
    details:
      'Independently published (4 dicembre 2024) — 487 pp. — ISBN: 979-8-30254-793-4 — ASIN: B0DPMYTB72.',
    extra:
      'Disponibile in formato cartaceo su Amazon e in eBook su Payhip (payhip.com/LucArtStudio).',
  },
  {
    title: 'Arte, Scienza, Sincronicità — Edizione Monumentale',
    category: 'Enciclopedia (1.128 pp.)',
    details:
      'Centro Studi Editoriali (2024). Tesi enciclopedica sulle risonanze sincroniche applicate alla dinamica dell’ingegno.',
  },
  {
    title: 'Oltre il Velo di Copenaghen: Quaderni di Ricerca',
    category: 'Teoria',
    details:
      'Independently published (2024). Trascrizione commentata e schemi concettuali dei primi 12 episodi del documentario omonimo.',
  },
  {
    title: "Frequenze Hertziane: Il Linguaggio Segreto dell'Universo",
    category: 'Scienza divulgativa (~120 pp.)',
    details:
      'Independently published (2025) — Payhip (payhip.com/LucArtStudio). Guida applicativa alle frequenze di risonanza universali e al modello 432 Hz.',
  },
  {
    title: 'Il Campo di Hertz e il Cervello Sintonizzato',
    category: 'Scienza',
    details:
      'Independently published (2026). Analisi dei dati del primo trimestre 2026 sul coordinamento biofisiologico con il brevetto AIC-Sync©.',
  },
];

export const BIO_NO_ISBN_BOOKS: BioBookEntry[] = [
  {
    title: 'Ermetismo e Antropologia Popolare',
    category: 'Filosofia · 2004',
    details:
      'C.S. Lettere (2004) — Studio dell’alchimia rinascimentale come paradigma psichico ed archetipale; tesi di laurea elaborata ed ampliata.',
  },
  {
    title: 'Antropologia Culturale delle Divinazioni Popolari',
    category: 'Saggio accademico · 2006',
    details:
      'Centro Studi Arte e Scienza (2006) — Nesso tra misticismo agrario, divinazioni simboliche e nascita della coscienza creativa individuale.',
  },
  {
    title: "Simbologia Mitologica e Archetipi d'Origin",
    category: 'Filosofia · 2008',
    details:
      'O.R.O. Edizioni (2008) — Indagine comparata delle credenze popolari del Meridione d’Italia in connessione alla fenomenologia della coscienza collettiva.',
  },
  {
    title: 'Estetica e Risonanza',
    category: 'Catalogo · 2009',
    details:
      'Boopen (2009) — Catalogo descrittivo delle prime 100 opere registrate presso MiBAC nel periodo 1997–2009.',
  },
  {
    title: 'La Fisica di Sympathetic Vibrations',
    category: 'Scienza · 2010',
    details:
      'Centro Studi Editoriali (2010) — Sulle orme di John Keely e Nikola Tesla: esplorazione delle risonanze strutturali molecolari applicate all’ingegno umano.',
  },
  {
    title: "Diacronia Figurativa: Studio sull'Evoluzione Segnica",
    category: 'Arte · Catalogo critico · 2012',
    details:
      'Editore d’Arte Indipendente (2012) — Catalogo critico e saggio estetico in occasione dell’omonima mostra personale (2012–2013).',
  },
  {
    title: 'Ingegneria Sostenibile Domestica: Brevetto GeniusOm',
    category: 'Manuale tecnico · 2014',
    details:
      'GeniusOm Publishing (2014) — Manualistica d’installazione e calcolo termodinamico del compattatore zero waste domestico.',
  },
  {
    title: "L'Esperimento EEG e l'Empatia Collettiva",
    category: 'Scienza · 2015',
    details:
      'GeniusOm Srls Research (2015) — Dati, grafici e documentazione scientifica dell’esperimento condotto su 200 soggetti con caschetti EEG.',
  },
  {
    title: "Geometrie d'Attrazione e Calcolo Sincronico",
    category: 'Teoria · 2019',
    details:
      'Amazon Kindle Edition (2019) — Algoritmi mentali per l’attivazione intenzionale di convergenze lavorative: teoria applicata della sincronicità operativa.',
  },
  {
    title: 'Il Suono della Coscienza: Studi a 432 Hertz',
    category: 'Scienza · 2021',
    details:
      'FDL Sound Research (2021) — Misurazioni acustiche delle onde cerebrali in coincidenza con emissioni vibrazionali e isocronie strutturate.',
  },
  {
    title: 'La Mente Estesa e il Campo Unificato',
    category: 'Teoria · 2023',
    details:
      'Independently published (2023) — Superamento delle interpretazioni standard dell’elettrodinamica quantistica applicata ai processi neurologici cerebrali.',
  },
];

export const BIO_DEPOSIT_GROUPS: BioDepositGroup[] = [
  {
    category: 'Depositi presso il Ministero per i Beni Culturali (MiBAC / MiC)',
    items: [
      'SIAE — Sezione OLAF: deposito della Teoria del Sincronismo Creativo — Metodo AIC (2004)',
      "MiBAC — Servizio II — Ufficio per il Diritto d'autore: deposito ufficiale (10 novembre 2005)",
      "DdS Discoteca di Stato — MAV Museo dell'Audiovisivo: Deposito Legale (18 maggio 2007)",
      "MiBAC — Osservatorio dello Spettacolo, Diritto d'autore (27 novembre 2007)",
      "MiBAC — Direzione Generale Biblioteche e Istituti Culturali, Servizio II — Patrimonio Bibliografico e Diritto d'autore (4 febbraio 2020)",
    ],
  },
  {
    category: 'Brevetti e Invenzioni',
    items: [
      'UIBM — Ufficio Italiano Brevetti e Marchi: 3 brevetti industriali registrati (2004, 2013, 2018)',
      'Google Patents: ITNA20040063A1 | ITNA20130029A1 | IT201800003616U1',
    ],
  },
  {
    category: 'Depositi Scientifici Internazionali',
    items: [
      'CERN Zenodo — Quattro documenti con DOI istituzionale permanente (2025–2026): 17041593, 17080308, 17793651, 20414984',
      'OPAC SBN — Catalogazione nazionale di tutte le opere pubblicate (7 schede principali dettagliate, 49 monografie indicate nel Framework)',
    ],
  },
  {
    category: 'Fonti di Verifica Pubblica',
    items: [
      'Ecomondo 2014 — Premio Sviluppo Sostenibile con adesione del Presidente della Repubblica Italiana',
      'Shark Tank Italia — Mediaset Italia 1 (4 giugno 2015): archivio trasmissione e trattativa pubblica',
      'RAI 2 — Archivio «I Fatti Vostri» (11 aprile 2017): intervista e dimostrazione pubblica del brevetto GeniusOm',
      'informazione.it e movimentoeuropeo.it — Donazione brevetto Eco-Tuta per fini umanitari (2020)',
    ],
  },
];

export const BIO_PROTECTION_ENTITIES: BioProtectionEntity[] = [
  {
    code: '01',
    name: 'MiC / MiBAC (Ministero della Cultura)',
    detail: "Tutela Diritto d'Autore — 250 opere d'arte e libri registrati.",
  },
  {
    code: '02',
    name: 'UIBM (Ufficio Italiano Brevetti e Marchi)',
    detail: "3 brevetti d'invenzione industriale e modello di utilità.",
  },
  {
    code: '03',
    name: 'OPAC SBN (ICCU Registro Bibliotecario Nazionale) e ISBN',
    detail: '49 monografie catalogate.',
  },
  {
    code: '04',
    name: 'CERN Zenodo',
    detail: "Archivio Digitale DOI dell'Unione Europea con indici permanenti.",
  },
  {
    code: '05',
    name: 'Discoteca di Stato / Dds',
    detail: "Museo dell'Audiovisivo — Deposito Legale Sonoro AIC dal 2007.",
  },
  {
    code: '06',
    name: 'Museo MAXXI',
    detail: "Catalogazione contemporanea e tutela dell'anteriorità.",
  },
];

export const BIO_FOUNDATION_OVERVIEW: BioFoundationOverview = {
  familyMasters: [
    {
      name: 'Lucio Falace (Scienza)',
      role: 'Archivio Storico & Scientifico Paterno',
      description:
        'La documentazione, le ricerche e i brevetti che costituiscono il pilastro scientifico e razionale dell’opera familiare.',
    },
    {
      name: 'Paolo Falace (Arte)',
      role: 'Archivio Storico Artistico, Teatrale, RAI e Cinematografico',
      description:
        "Quarant'anni di attività artistica, teatrale, televisiva e culturale d'avanguardia.",
    },
  ],
  portalsOverview: [
    {
      label: 'Portale N°1 e N°2 — Rappresentanza e Archivio Storico',
      description:
        "Portale ufficiale del Progetto FF Fondazione Falace delle Attività Intellettive Creative (include l'Archivio Storico della Fondazione).",
      url: 'https://progetto-fondazione-falace-aic.lucafalace-official.workers.dev/',
    },
    {
      label: 'Portale N°3 — Humana Hub AIC (sito simulativo)',
      description:
        'Simulazione dimostrativa del portale internazionale dedicato alla digitalizzazione dei servizi culturali, alla tutela dal copyright e con data certa per artisti, ricercatori e creativi.',
      url: 'https://progetto-portale-fondazione-falace.vercel.app/',
    },
    {
      label: 'Archivio Storico Trentennale Altervista',
      description: 'Archivio web del percorso trentennale di ricerca e sviluppo Arte & Scienza.',
      url: 'https://lucafalace.altervista.org',
    },
    {
      label: 'Fascicolo del Progetto Fondazione Falace',
      description: 'Fascicolo di documentazione e presentazione strutturale del progetto.',
      url: 'https://fascicolo-progetto-fondazione-falace.netlify.app/',
    },
    {
      label: 'Fondazione Falace (Base44)',
      description: 'Pagina descrittiva del progetto Fondazione su Base44.',
      url: 'https://fondazione-falace.base44.app/',
    },
    {
      label: 'Nuovo sito web Fondazione (bozza istituzionale)',
      description: 'Versione di lavoro del portale della Fondazione.',
      url: 'https://fondazione-luca-falace-558491016585.europe-west2.run.app',
    },
  ],
  culturalCenters: [
    {
      title: "L'Opera Celeste — Centro Culturale Virtuale Arte & Scienza (2005–2021)",
      subtitle: 'The Celestial Opera Art and Science',
      description:
        "Ricerca e sviluppo per il benessere collettivo attraverso la cultura e l'analisi interdisciplinare di arte, scienza, fisica moderna, metafisica e mitologia antica, moderna e contemporanea.",
    },
    {
      title: 'CSEP — Centro Studi sugli Eventi Paralleli',
      subtitle: 'Studio sulla fenomenologia delle coincidenze significative © Luca Falace',
      description:
        'Struttura indipendente dedicata alla raccolta, documentazione e analisi fenomenologica delle coincidenze significative e del Sincronismo Creativo.',
    },
    {
      title: 'FF Fondazione Falace delle AIC — Progetto di costituzione',
      subtitle: 'Denominazione internazionale: Falace Foundation for AIC Development',
      description:
        'Progetto istituzionale in fase di costituzione (atto costitutivo e statuto in predisposizione) dedicato alla salvaguardia, archiviazione logica e divulgazione globale del patrimonio artistico, scientifico e brevettuale.',
    },
  ],
  operationalAspects: [
    'Promozione della produzione artistica in tutte le sue forme, con organizzazione di eventi e presentazioni letterarie e artistiche.',
    'Diffusione della cultura letteraria, delle arti figurative, della musica e del benessere mediante corsi e seminari di formazione.',
    'Valorizzazione del patrimonio demo-etnoantropologico e integrazione tra arte contemporanea e ricerca scientifica.',
  ],
  copyrightDeclaration:
    'Tutte le attività creative e intellettive documentate sono state concepite e registrate come strumenti di protezione e validazione della ricerca presso MiC/MiBAC, SIAE-OLAF, UIBM, OPAC SBN, Discoteca di Stato/Dds, Museo MAXXI e CERN Zenodo. © 2005–2026 Copyright Luca Falace. Tutti i diritti riservati.',
};

export const BIO_LINK_GROUPS: BioLinkGroup[] = [
  {
    id: 'links-zenodo-portali',
    title: 'Portali ufficiali, Research Framework e CERN Zenodo',
    items: [
      { label: 'Biografia estesa online (Base44)', url: 'https://dott-luca-falace-biografia.base44.app/' },
      { label: 'Portale N°1 e N°2 — Progetto Fondazione Falace AIC', url: 'https://progetto-fondazione-falace-aic.lucafalace-official.workers.dev/' },
      { label: 'Portale N°3 — Humana Hub AIC (simulativo)', url: 'https://progetto-portale-fondazione-falace.vercel.app/' },
      { label: 'Archivio Storico Altervista', url: 'https://lucafalace.altervista.org' },
      { label: 'Nuovo sito web Fondazione (bozza)', url: 'https://fondazione-luca-falace-558491016585.europe-west2.run.app' },
      { label: 'Fascicolo del Progetto Fondazione Falace', url: 'https://fascicolo-progetto-fondazione-falace.netlify.app/' },
      { label: 'Fondazione Falace (Base44)', url: 'https://fondazione-falace.base44.app/' },
      { label: 'CERN Zenodo — Paper conclusivo Legge S = φ(f) (20414984)', url: 'https://zenodo.org/records/20414984' },
      { label: 'CERN Zenodo — I Nove Livelli della Sincronicità (17793651)', url: 'https://zenodo.org/records/17793651' },
      { label: 'CERN Zenodo — Teoria del Sincronismo Creativo (17080308)', url: 'https://doi.org/10.5281/zenodo.17080308' },
      { label: 'CERN Zenodo — Brevetto AIC-Sync© (17041593)', url: 'https://doi.org/10.5281/zenodo.17041593' },
    ],
  },
  {
    id: 'links-tv-premi-brevetti',
    title: 'Televisione nazionale, premi, brevetti ed enti pubblici',
    items: [
      { label: 'Wikipedia — Shark Tank Italia', url: 'https://it.wikipedia.org/wiki/Shark_Tank_Italia' },
      { label: 'Wikiwand — Shark Tank Italia', url: 'https://www.wikiwand.com/it/Shark_Tank_Italia' },
      { label: 'StartupItalia — I 40 protagonisti di Shark Tank (2015)', url: 'https://startupitalia.eu/145894-20150609-tutte-le-40-idee-di-impresa-di-shark-tank' },
      { label: 'Il Sussidiario — Puntata 4 giugno 2015', url: 'https://www.ilsussidiario.net/news/cinema-televisione-e-media/2015/6/4/shark-tank-anticipazioni-puntata-4-giugno-2015-tra-le-startup-shopper-ortocubo-e-helipure/614236/' },
      { label: 'EconomyUp — Bilancio finale Shark Tank', url: 'https://www.economyup.it/startup/bilancio-finale-per-shark-tank-43-milioni-di-euro-a-20-startup/' },
      { label: 'Twitter @SharkTank_IT — Vincitore 250K', url: 'https://twitter.com/SharkTank_IT/status/608993361022713856/photo/1' },
      { label: 'Facebook SharkTankIT — Archivio 1', url: 'https://www.facebook.com/SharkTankIT/photos/a.868448579879400/948806345176956/?type=3' },
      { label: 'Facebook SharkTankIT — Archivio 2', url: 'https://www.facebook.com/SharkTankIT/photos/a.868448579879400/948800851844172/?type=3' },
      { label: 'Premio Sviluppo Sostenibile — Ecomondo 2014 (6ª edizione)', url: 'http://premiosvilupposostenibile.org/6-edizione-2014/#prettyPhoto' },
      { label: 'Google Patents — Inventore Luca Falace', url: 'https://patents.google.com/?inventor=Luca+Falace' },
      { label: 'Google Patents — GeniusOm ITNA20130029A1', url: 'https://patents.google.com/patent/ITNA20130029A1/it?inventor=Luca+Falace' },
      { label: 'RAI — Documento ufficiale Rai Due (PDF)', url: 'https://www.rai.it/dl/doc/1510073784834_2.%20Rai%20Due.pdf' },
      { label: 'Agenzia Campania Innovazione — Creative Factory', url: 'https://www.agenziacampaniainnovazione.it/polo-tecnologico/preincubazione-eaccelerazione/i-progetti-della-creative-factory' },
      { label: 'Campania Online — 19 progetti vincenti Creative Factory', url: 'https://www.campaniaonline.it/al-via-creative-factory-parte-la-fabbricadei-neo-imprenditori-le-schede-dei-19-progetti-vincenti/' },
      { label: 'Comune di Napoli — Mostra San Severo al Pendino', url: 'https://www.comune.napoli.it/flex/cm/pages/ServeBLOB.php/L/IT/IDPagina/21376' },
      { label: "Città della Scienza — Women's Party (8 marzo)", url: 'https://www.cittadellascienza.it/notizie/la-scienza-e-donna-womens-party-sabato-8-marzo/' },
      { label: 'Città della Scienza — Moon Party (14 febbraio)', url: 'http://www.cittadellascienza.it/notizie/moon-party-di-san-valentino-14-febbraio/' },
      { label: 'Papale-Papale — M.I.P. Napoli (settembre 2013)', url: 'http://papale-papale.it/2013/settembre/16/napoli.html' },
      { label: 'Eco-Tuta Termodinamica — Archivio brevettuale', url: 'https://eco-suit8thermodynamic.blogspot.com/' },
      { label: 'Movimento Europeo Italia — Donazione Eco-Tuta (2020)', url: 'https://movimentoeuropeo.it/component/content/article/9-uncategorised/948-newsletter-n-7-2020-coronavirus-necessaria-e-urgente-una-risposta-europea' },
      { label: 'Informazione.it — Donazione brevetto COVID-19 (2020)', url: 'https://www.informazione.it/c/B9FB350F-140D-443D-BFB6-25CE69B7EF2F/MOVIMENTO-EUROPEO-ITALIA-INVENZIONE-DI-LUCA-FALACE-PER-DIFENDERSI-DAL-COVID19-DONAZIONE-BREVETTO-PER-FINI-UMANITARI' },
    ],
  },
  {
    id: 'links-biblioteche-librerie',
    title: 'Biblioteche nazionali, OPAC SBN, cataloghi e librerie',
    items: [
      { label: 'OPAC Biblioteca Nazionale Centrale di Roma (NAPBN)', url: 'http://opac.bnnonline.it/SebinaOpac/.do?sysb=NAPBN' },
      { label: 'OPAC Polo SBN — Biblioteca Nazionale di Napoli', url: 'http://polosbn.bnnonline.it/SebinaOpac/query/luca%20falace?context=catalogo' },
      { label: 'Biblioteca San Giorgio di Pistoia — OPAC', url: 'http://biblio.comune.pistoia.it/opac/detail/view/sgp:catalog:751768' },
      { label: 'Biblioteca San Giorgio di Pistoia — PDF', url: 'https://www.sangiorgio.comune.pistoia.it/assets/NewSite/Attivita/Pubblicazioni/LeggeAttrazione.pdf' },
      { label: 'Google Books — Pubblicazioni scientifiche', url: 'https://books.google.com' },
      { label: 'Amazon — Pagina autore Luca Falace', url: 'https://www.amazon.com/Luca-Falace/e/B008KI1BZC' },
      { label: 'Amazon — Volume Primo (B0FLWHTZJL)', url: 'https://www.amazon.it/dp/B0FLWHTZJL' },
      { label: 'Amazon — Volume Secondo (B0FN4QGBCK)', url: 'https://www.amazon.it/dp/B0FN4QGBCK' },
      { label: 'Amazon — Volume Terzo (B0HM4Z69DH)', url: 'https://www.amazon.it/dp/B0HM4Z69DH' },
      { label: 'Amazon — Il Metodo (cartaceo)', url: 'https://amzn.eu/d/h0R2Arz' },
      { label: 'Amazon — Totale 41 Invenzioni', url: 'http://amzn.eu/d/cHbBiT3' },
      { label: 'Payhip — Il Metodo (eBook)', url: 'https://payhip.com/b/5zMOE' },
      { label: 'Payhip — Frequenze Hertziane', url: 'https://payhip.com/b/jF3KP' },
      { label: 'Payhip — Pubblicazione (uiAnj)', url: 'https://payhip.com/b/uiAnj' },
      { label: 'Payhip — Pubblicazione (6aEfF)', url: 'https://payhip.com/b/6aEfF' },
      { label: 'Payhip — Pubblicazione (awUSt)', url: 'https://payhip.com/b/awUSt' },
      { label: 'La Feltrinelli', url: 'https://www.lafeltrinelli.it/libri/luca-falace/986235' },
      { label: 'FNAC', url: 'https://www.fnac.com/ia5005639/Luca-Falace' },
      { label: 'Mondadori Store', url: 'https://www.mondadoristore.it/libri/Luca-Falace/aut00474373/' },
      { label: 'Libreria Rizzoli — Libri', url: 'https://www.libreriarizzoli.it/libri/Luca-Falace/aut00474373/' },
      { label: 'Libreria Rizzoli — eBook', url: 'https://www.libreriarizzoli.it/eBook/Luca-Falace/aut01141450/' },
      { label: 'IBS', url: 'https://www.ibs.it/libri/autori/Luca%20Falace' },
      { label: 'Hoepli', url: 'https://www.hoepli.it/autore/luca_falace.html' },
      { label: 'Macrolibrarsi', url: 'https://www.macrolibrarsi.it/autori/_luca-falace.php' },
      { label: 'Libreria Universitaria', url: 'https://www.libreriauniversitaria.it/libri-autore_falace+luca-luca_falace.htm' },
      { label: 'Bol.com', url: 'https://www.bol.com/nl/c/luca-falace/11766576/' },
      { label: 'Unilibro', url: 'https://www.unilibro.it/libri/f/autore/falace_luca-luca_falace' },
      { label: 'Libraccio', url: 'https://www.libraccio.it/autore/luca-falace/libri.html' },
      { label: 'Il Giardino dei Libri', url: 'https://www.ilgiardinodeilibri.it/autori/_luca-falace.php' },
      { label: 'Librerie Coop', url: 'https://www.librerie.coop/autori/luca-falace/' },
      { label: 'Rakuten Kobo', url: 'https://www.kobo.com/it/it/search?query=luca%20falace&fcsearchfield=Author' },
      { label: 'Wuz', url: 'https://www.wuz.it/ricerca-catalogo/LUCA-FALACE' },
      { label: 'Youcanprint', url: 'https://www.youcanprint.it/Luca-Falace/' },
      { label: 'Iemme Edizioni', url: 'https://www.iemmedizioni.it/?s=luca+falace&submit=Cerca' },
      { label: 'Autostima.net', url: 'https://www.autostima.net/autori/luca-falace/' },
    ],
  },
  {
    id: 'links-articoli-musica-media',
    title: 'Articoli, musica, video e archivi tematici',
    items: [
      { label: 'Spotify — Discografia digitale Luca Falace (432 Hz)', url: 'https://open.spotify.com/artist/2MVRoNCT6igsTd9fMxY1Ev' },
      { label: 'Spreaker — Canale audio Luca Falace', url: 'https://www.spreaker.com/user/lucafalace' },
      { label: 'YouTube — Documentazione manoscritti', url: 'https://youtu.be/Uev9TsM7dV4' },
      { label: 'YouTube — Documentazione corpus grafico', url: 'https://youtu.be/EtoMmFiytFw' },
      { label: 'Academia.edu — Dott. Luca Falace', url: 'http://uibmbk.academia.edu/DottLucaFalace' },
      { label: 'Artmajeur — Luca Falace', url: 'https://www.artmajeur.com/lucafalace' },
      { label: 'La Recherche — Biografia', url: 'https://www.larecherche.it/biografia.asp?Utente=luca&Tabella=Biografie' },
      { label: 'Dionidream — Potere alchemico e consapevolezza', url: 'https://www.dionidream.com/potere-alchemico-consapevolezza/' },
      { label: 'Dionidream — Il segreto mitologico', url: 'https://www.dionidream.com/il-segreto-mitologico/' },
      { label: 'Dionidream — Sincronismo Creativo', url: 'https://www.dionidream.com/sincronismo-creativo/' },
      { label: 'Esonet — André Breton e la scrittura automatica', url: 'https://www.esonet.org/andre-breton-e-la-scrittura-automatica-di-luca-falace/' },
      { label: 'Gabriele La Porta — Tag Luca Falace', url: 'https://gabrielelaporta.wordpress.com/tag/luca-falace/' },
      { label: 'Symbols.com — Profilo Luca Falace', url: 'https://www.symbols.com/user/28671' },
      { label: 'Arte Intellettuale Blog — Città della Scienza (2014)', url: 'http://arteintellettuale.blogspot.it/2014/02/citta-della-scienza.html' },
      { label: 'Arte Intellettuale Blog — Ecomondo 2014', url: 'http://arteintellettuale.blogspot.it/2014/11/premiazione-geniusom-ecomondo-2014.html' },
      { label: 'Arte Intellettuale Blog — Shark Tank 2015', url: 'http://arteintellettuale.blogspot.it/2015/10/luca-falace-geniusom-shark-tank-2015.html' },
      { label: 'Arte Intellettuale Blog — RAI 2 I Fatti Vostri (2017)', url: 'http://arteintellettuale.blogspot.it/2017/04/rai-2-luca-falace-geniusom-giancarlo.html' },
      { label: 'Arte Intellettuale Blog — Confindustria Salerno (2014)', url: 'http://arteintellettuale.blogspot.it/2014/06/geniusom-confindustria-12-e-13-giugno.html' },
      { label: 'Blog Archivio — TBIZ Technologybiz (2013)', url: 'http://lucafalace-falaceluca.blogspot.it/2013/11/geniusom-tbiz-techologybiz-28-e-29.html' },
      { label: 'Blog Archivio — Confindustria Capri (2013)', url: 'http://lucafalace-falaceluca.blogspot.it/2013/10/confindustria-18-19-ottobre-2013-capri.html' },
      { label: 'Blog Archivio — Città della Scienza (04/03/2014)', url: 'http://lucafalace-falaceluca.blogspot.it/2014/03/citta-della-scienza-04-marzo-2014.html' },
    ],
  },
  {
    id: 'links-social-archivio',
    title: 'Profili social verificati e archivi storici',
    items: [
      { label: 'Instagram — @lucafalace.official', url: 'https://www.instagram.com/lucafalace.official' },
      { label: 'Instagram — @luca.falace', url: 'https://www.instagram.com/luca.falace/' },
      { label: 'Facebook — Luca Falace', url: 'https://www.facebook.com/luca.falace/' },
      { label: 'Facebook — Dr. Luca Falace', url: 'https://www.facebook.com/dr.lucafalace' },
      { label: 'Facebook — Luca Falace Page', url: 'https://www.facebook.com/lucafalace.page/' },
      { label: 'Facebook — GeniusOm L.E.T.S.I.S.', url: 'https://www.facebook.com/geniusomletsis' },
      { label: 'Facebook — Monte Carlo Arts', url: 'https://www.facebook.com/montecarloarts/' },
      { label: 'Twitter / X — @lucartstudio', url: 'https://twitter.com/lucartstudio' },
      { label: 'LinkedIn — Luca Falace', url: 'https://www.linkedin.com/in/lucafalace' },
      { label: 'Pinterest — Luca Falace', url: 'https://www.pinterest.it/lucafalace/' },
      { label: 'Medium — @dottlucafalace', url: 'https://medium.com/@dottlucafalace' },
      { label: 'Google Sites — Archivio storico L’Opera Celeste', url: 'https://sites.google.com/site/loperaceleste/' },
      { label: 'Google Sites — Archivio Luca Falace', url: 'https://sites.google.com/site/lucafalace/' },
      { label: 'ArtsStar — Arte & Scienza', url: 'http://artsstar.altervista.org/arts-and-sciences' },
      { label: 'Fondazione Arte & Scienza (archivio Altervista)', url: 'https://fondazioneartescienza.altervista.org/' },
    ],
  },
];
