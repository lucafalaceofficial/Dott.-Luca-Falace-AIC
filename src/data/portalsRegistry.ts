export interface PortalEntry {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  url: string;
  ctaLabel: string;
  featured?: boolean;
}

export const PORTAL_URLS = {
  hubBase44: 'https://fondazione-falace.base44.app/',
  rappresentanzaArchivio:
    'https://progetto-fondazione-falace-aic.lucafalace-official.workers.dev/',
  simulativo: 'https://progetto-portale-fondazione-falace.vercel.app/',
  archivioStoricoRun: 'https://fondazione-falace-1090621905770.europe-west2.run.app/',
  enciclopedia: 'https://enciclopedia-fondazione-falace.vercel.app/',
  archivioFlussoContinuo: 'https://archivio-fondazione-falace.vercel.app/',
  fascicolo: 'https://fascicolo-progetto-fondazione-falace.netlify.app/',
  biografiaBase44: 'https://dott-luca-falace-biografia.base44.app/',
  bozzaPrototipo: 'https://dott-luca-falace-aic-attivit-intellettive-creative.ai.studio/',
  bozzaContenuti1: 'https://lucafalace-aic.ai.studio/',
  bozzaContenuti2: 'https://lucafalaceaic.ai.studio/',
  bozzaIstituzionaleRun: 'https://fondazione-luca-falace-558491016585.europe-west2.run.app/',
} as const;

export const ORIGIN_TRIBUTE_QUOTE =
  "«Questo portale realizza il disegno originario dell’opera: un tributo e un omaggio imperituro all’ingegno del padre Lucio Falace e all’arte dello zio paterno Paolo Falace — le radici che hanno reso possibile questo percorso. All’interno è riunito l’ecosistema completo: 50 pubblicazioni indicizzate, 3 brevetti industriali, 41 invenzioni registrate e l’archivio delle sperimentazioni e delle partecipazioni televisive storiche.»";

export const OFFICIAL_PORTALS: PortalEntry[] = [
  {
    id: 'fascicolo',
    badge: 'A) Documento sintetico · Professionisti e partner',
    title: 'Progetto Fondazione Falace — Fascicolo Istituzionale',
    subtitle: 'Mappa istituzionale chiara, consultabile e verificabile',
    description:
      'Un fascicolo di presentazione che traduce l’ecosistema digitale già realizzato in una mappa istituzionale chiara, consultabile e verificabile per professionisti e partner.',
    url: PORTAL_URLS.fascicolo,
    ctaLabel: 'Visita la piattaforma',
  },
  {
    id: 'hub-base44',
    badge: 'B) Indice Generale di Accesso · Tutti i portali',
    title: 'Indice Generale dei Portali del Progetto Fondazione Falace',
    subtitle: 'Chiave d’accesso unificata al patrimonio AIC',
    description:
      'La chiave d’accesso unificata al patrimonio scientifico, filosofico e artistico delle Attività Intellettive Creative AIC e all’Archivio Documentazione Fondazione Falace.',
    url: PORTAL_URLS.hubBase44,
    ctaLabel: 'Visita la piattaforma',
    featured: true,
  },
  {
    id: 'rappresentanza-archivio',
    badge: '01 · Portale di Rappresentanza',
    title: 'Progetto FF Fondazione Falace — Sito Istituzionale di Rappresentanza',
    subtitle: 'Progetto di una Nuova seconda Fondazione Falace delle AIC',
    description:
      'Il portale ufficiale di presentazione del Progetto di una Nuova seconda Fondazione Falace delle Attività Intellettive Creative (AIC): 50 pubblicazioni indicizzate, 3 brevetti industriali, 41 invenzioni registrate e partecipazioni televisive storiche.',
    url: PORTAL_URLS.rappresentanzaArchivio,
    ctaLabel: 'Visita la piattaforma',
    featured: true,
  },
  {
    id: 'archivio-storico-run',
    badge: '02 · Portale Archivio Storico',
    title: 'Conservazione e Ricerca Scientifica (1996–2026)',
    subtitle: 'Riferimenti storici e scientifici della famiglia Falace',
    description:
      'I riferimenti storici e scientifici della famiglia dal 1996 al 2026: Lucio Falace (Scienza), Paolo Falace (Arte) e Dott. Luca Falace (Arte e Scienza).',
    url: PORTAL_URLS.archivioStoricoRun,
    ctaLabel: 'Visita la piattaforma',
  },
  {
    id: 'enciclopedia',
    badge: '03 · Enciclopedia della Fondazione',
    title: 'Enciclopedia della Fondazione — Indice del Sapere AIC',
    subtitle: 'Avviata nel 2026 · 323 voci su un traguardo di 80.000',
    description:
      'Un’opera in continua evoluzione, avviata nel 2026 con 323 voci storiche, biografiche e bibliografiche su un traguardo finale di 80.000.',
    url: PORTAL_URLS.enciclopedia,
    ctaLabel: 'Visita la piattaforma',
  },
  {
    id: 'simulativo',
    badge: '04 · Portale Simulativo Humana Hub',
    title: 'Humana Hub — Social Network Culturale Internazionale',
    subtitle: 'Digitalizzazione dei servizi culturali e cooperazione globale',
    description:
      'Progetto simulativo d’avanguardia per la digitalizzazione dei servizi culturali e la cooperazione intellettuale globale (Progetto Fondazione Falace).',
    url: PORTAL_URLS.simulativo,
    ctaLabel: 'Visita la piattaforma',
  },
  {
    id: 'archivio-flusso-continuo',
    badge: '05 · Portale Unico con Flusso Continuo',
    title: 'Archivio Digitale Dinamico a Flusso Continuo',
    subtitle: 'Consultazione interattiva e produzione intellettuale AIC',
    description:
      'Infrastruttura integrata a scorrimento continuo per la consultazione interattiva dell’archivio e della produzione intellettuale AIC.',
    url: PORTAL_URLS.archivioFlussoContinuo,
    ctaLabel: 'Visita la piattaforma',
  },
];

export const DRAFT_PORTALS: PortalEntry[] = [
  {
    id: 'bozza-prototipo',
    badge: 'Bozza 1 · Prototipo Principale',
    title: 'Impostazione grafica — Prototipo Principale',
    subtitle: 'Loghi per ogni sezione e biografia integrata',
    description:
      'Modello pilota di riferimento estetico e architetturale con metodologia dei loghi istituzionali su ogni sezione e biografia integrata.',
    url: PORTAL_URLS.bozzaPrototipo,
    ctaLabel: 'Apri prototipo',
  },
  {
    id: 'bozza-contenuti-1',
    badge: 'Bozza 2 · Contenuti',
    title: 'Archivio di lavoro — Contenuti AIC (1)',
    subtitle: 'Raffronto contenuti e testi',
    description:
      'Bozza di consultazione dei contenuti relativi alle Attività Intellettive Creative del Dott. Luca Falace.',
    url: PORTAL_URLS.bozzaContenuti1,
    ctaLabel: 'Apri bozza',
  },
  {
    id: 'bozza-contenuti-2',
    badge: 'Bozza 3 · Contenuti',
    title: 'Archivio di lavoro — Contenuti AIC (2)',
    subtitle: 'Raffronto contenuti e testi',
    description:
      'Seconda bozza di consultazione dei contenuti relativi alle Attività Intellettive Creative del Dott. Luca Falace.',
    url: PORTAL_URLS.bozzaContenuti2,
    ctaLabel: 'Apri bozza',
  },
  {
    id: 'biografia-estesa',
    badge: 'Bozza 4 · Biografia Sintetica',
    title: 'Biografia Sintetica del Dott. Luca Falace',
    subtitle: 'Consultazione online (Base44)',
    description:
      'Portale dedicato alla biografia online del Dott. Luca Falace, in affiancamento al documento PDF integrale 2026 (57 pagine).',
    url: PORTAL_URLS.biografiaBase44,
    ctaLabel: 'Apri biografia',
  },
];
