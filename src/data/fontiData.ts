export interface OfficialSourceLink {
  title: string;
  description?: string;
  url: string;
  group: 'key' | 'tv_premi_brevetti' | 'cataloghi_librerie' | 'siti_archivi' | 'social';
}

export interface ChronologicalPublication {
  year: string;
  era: 'pre_ai' | 'recent';
  dateLabel: string;
  title: string;
  isbn?: string;
  sbn?: string;
  note?: string;
}

export interface AmazonKdpEntry {
  title: string;
  format: string;
  asin: string;
  submittedDate: string;
}

export interface InstitutionalSourceItem {
  id: string;
  title: string;
  description: string;
}

export interface PatentCodeItem {
  title: string;
  code: string;
  details: string;
  url?: string;
}

export interface DocumentedFact {
  topic: string;
  detail: string;
  url?: string;
  urlLabel?: string;
}

export interface DocEpisodeSummary {
  num: number;
  title: string;
  subtitle: string;
}

export interface MathStation {
  num: number;
  title: string;
  formula: string;
  explanation: string;
}

export interface VerificationLevel {
  code: 'A' | 'B' | 'C';
  description: string;
}

export const FONTI_HUB_URLS = {
  altervistaHub:
    'https://lucafalace.altervista.org/home-2-2/https-lucafalace-altervista-org/',
  altervistaHome: 'https://lucafalace.altervista.org/',
  hubBase44: 'https://fondazione-falace.base44.app/',
  portal1:
    'https://progetto-fondazione-falace-aic.lucafalace-official.workers.dev/',
  portal2: 'https://fondazione-falace-1090621905770.europe-west2.run.app/',
  portalSimulativo: 'https://progetto-portale-fondazione-falace.vercel.app/',
  fascicolo: 'https://fascicolo-progetto-fondazione-falace.netlify.app/',
  opacSearch:
    'https://opac.sbn.it/opacsbn/opaclib?db=solr_iccu&select_db=solr_iccu&nentries=10&from=1&searchForm=opac/iccu/error.jsp&resultForward=opac/iccu/full.jsp&do_cmd=search_show_cmd&rpnlabel=+Tutti+i+campi+=+FALACE+LUCA+(parole+in+AND)+&rpnquery=@attrset+bib-1++@attr+1=1016+@attr+4=6+%22FALACE+LUCA%22&totalResult=7&brief=brief&fname=none',
  flickr: 'https://www.flickr.com/photos/129565090@N05/',
  unoMattina1997: 'https://photos.app.goo.gl/gRRqkyarr2oSniN56',
  reelFamiglia: 'https://www.instagram.com/reel/DJPOHsqMJr8/',
  biografiaBase44: 'https://dott-luca-falace-biografia.base44.app/',
  bozzaIstituzionale: 'https://fondazione-luca-falace-558491016585.europe-west2.run.app/',
  enciclopedia: 'https://enciclopedia-fondazione-falace.vercel.app/',
  archivioFlussoContinuo: 'https://archivio-fondazione-falace.vercel.app/',
  bozzaPrototipo: 'https://dott-luca-falace-aic-attivit-intellettive-creative.ai.studio/',
  bozzaContenuti1: 'https://lucafalace-aic.ai.studio/',
  bozzaContenuti2: 'https://lucafalaceaic.ai.studio/',
};

export const KEY_OFFICIAL_LINKS: OfficialSourceLink[] = [
  {
    title: 'Wikipedia — Shark Tank Italia: Luca Falace vincitore 2015, Italia 1 / Mediaset',
    description: 'La voce del programma: puntata del 4 giugno 2015 con GeniusOm.',
    url: 'https://it.wikipedia.org/wiki/Shark_Tank_Italia',
    group: 'key',
  },
  {
    title: 'Premio Sviluppo Sostenibile — Ecomondo 2014',
    description:
      'Luca Falace Geniusom Srls tra i premiati green economy, con adesione del Presidente della Repubblica Italiana Giorgio Napolitano.',
    url: 'https://premiosvilupposostenibile.org/edizione-2014/',
    group: 'key',
  },
  {
    title: 'Google Patents — inventore Luca Falace',
    description: 'I brevetti nei registri pubblici internazionali.',
    url: 'https://patents.google.com/?inventor=Luca+Falace',
    group: 'key',
  },
  {
    title: 'Google Patents — GeniusOm ITNA20130029A1',
    description: 'Domanda presentata il 22 maggio 2013, pubblicazione 23 novembre 2014.',
    url: 'https://patents.google.com/patent/ITNA20130029A1/it?inventor=Luca+Falace',
    group: 'key',
  },
  {
    title: 'RAI — documento ufficiale Rai Due (PDF)',
    description:
      'Il documento RAI collegato alla partecipazione a I Fatti Vostri con Giancarlo Magalli, Rai 2, 11 aprile 2017.',
    url: 'https://www.rai.it/dl/doc/1510073784834_2.%20Rai%20Due.pdf',
    group: 'key',
  },
  {
    title: 'Movimento Europeo Italia — donazione brevetto Eco-Tuta, 2020',
    description:
      'Newsletter n. 7/2020, 16–18 marzo 2020: invenzione per difendersi dal COVID-19 donata per fini umanitari.',
    url: 'https://movimentoeuropeo.it/component/content/article/9-uncategorised/948-newsletter-n-7-2020-coronavirus-necessaria-e-urgente-una-risposta-europea',
    group: 'key',
  },
  {
    title: 'StartupItalia — i 40 protagonisti di Shark Tank',
    description: 'Testata online, 9 giugno 2015: tutti i progetti delle prime tre puntate.',
    url: 'https://startupitalia.eu/145894-20150609-tutte-le-40-idee-di-impresa-di-shark-tank',
    group: 'key',
  },
  {
    title: 'Amazon — pagina autore Luca Falace',
    description: 'Il catalogo autore ufficiale Amazon.',
    url: 'https://www.amazon.com/Luca-Falace/e/B008KI1BZC',
    group: 'key',
  },
];

export const GROUPED_OFFICIAL_LINKS: {
  id: 'tv_premi_brevetti' | 'cataloghi_librerie' | 'siti_archivi' | 'social';
  label: string;
  totalNote: string;
  links: OfficialSourceLink[];
}[] = [
  {
    id: 'tv_premi_brevetti',
    label: 'Televisione, premi, brevetti e istituzioni',
    totalNote: '22 collegamenti verificati nell’hub Altervista',
    links: [
      {
        title: 'Wikipedia — Shark Tank Italia',
        url: 'https://it.wikipedia.org/wiki/Shark_Tank_Italia',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Wikiwand — Shark Tank Italia',
        url: 'https://www.wikiwand.com/it/Shark_Tank_Italia',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'StartupItalia — 40 protagonisti Shark Tank (9/6/2015)',
        url: 'https://startupitalia.eu/145894-20150609-tutte-le-40-idee-di-impresa-di-shark-tank',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Il Sussidiario — Shark Tank, puntata 4 giugno 2015',
        url: 'https://www.ilsussidiario.net/news/cinema-televisione-e-media/2015/6/4/shark-tank-anticipazioni-puntata-4-giugno-2015-tra-le-startup-shopper-ortocubo-e-helipure/614236/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'EconomyUp — bilancio finale Shark Tank',
        url: 'https://www.economyup.it/startup/bilancio-finale-per-shark-tank-43-milioni-di-euro-a-20-startup/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Facebook SharkTankIT — foto ufficiale 1',
        url: 'https://www.facebook.com/SharkTankIT/photos/a.868448579879400/948806345176956/?type=3',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Facebook SharkTankIT — foto ufficiale 2',
        url: 'https://www.facebook.com/SharkTankIT/photos/a.868448579879400/948800851844172/?type=3',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Twitter @SharkTank_IT — Luca Falace vincitore 250K',
        url: 'https://twitter.com/SharkTank_IT/status/608993361022713856/photo/1',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Premio Sviluppo Sostenibile — 6ª edizione 2014, Ecomondo',
        url: 'https://premiosvilupposostenibile.org/edizione-2014/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Google Patents — inventore Luca Falace',
        url: 'https://patents.google.com/?inventor=Luca+Falace',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Google Patents — GeniusOm ITNA20130029A1',
        url: 'https://patents.google.com/patent/ITNA20130029A1/it?inventor=Luca+Falace',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'RAI 2 I Fatti Vostri con Giancarlo Magalli — documento Rai Due (PDF)',
        url: 'https://www.rai.it/dl/doc/1510073784834_2.%20Rai%20Due.pdf',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Movimento Europeo Italia — Eco-Tuta, newsletter 7/2020',
        url: 'https://movimentoeuropeo.it/component/content/article/9-uncategorised/948-newsletter-n-7-2020-coronavirus-necessaria-e-urgente-una-risposta-europea',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Informazione.it — donazione brevetto anti-COVID, 18/3/2020',
        url: 'https://www.informazione.it/c/B9FB350F-140D-443D-BFB6-25CE69B7EF2F/MOVIMENTO-EUROPEO-ITALIA-INVENZIONE-DI-LUCA-FALACE-PER-DIFENDERSI-DAL-COVID19-DONAZIONE-BREVETTO-PER-FINI-UMANITARI',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Google Play Libri — Invenzione per difendersi dal Coronavirus COVID-19',
        url: 'https://play.google.com/store/books/details?id=S8LVDwAAQBAJ',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Agenzia Campania Innovazione — Creative Factory',
        url: 'http://www.agenziacampaniainnovazione.it/polo-tecnologico/preincubazione-eaccelerazione/i-progetti-della-creative-factory',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Campania Online — Creative Factory, 19 progetti vincenti',
        url: 'http://www.campaniaonline.it/al-via-creative-factory-parte-la-fabbricadei-neo-imprenditori-le-schede-dei-19-progetti-vincenti/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Comune di Napoli — mostra personale',
        url: 'https://www.comune.napoli.it/flex/cm/pages/ServeBLOB.php/L/IT/IDPagina/21376',
        group: 'tv_premi_brevetti',
      },
      {
        title: "Città della Scienza — Women's Party, 8 marzo",
        url: 'http://www.cittadellascienza.it/notizie/la-scienza-e-donna-womens-party-sabato-8-marzo/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Città della Scienza — Moon Party di San Valentino',
        url: 'http://www.cittadellascienza.it/notizie/moon-party-di-san-valentino-14-febbraio/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Papale-Papale — Napoli, settembre 2013',
        url: 'http://papale-papale.it/2013/settembre/16/napoli.html',
        group: 'tv_premi_brevetti',
      },
    ],
  },
  {
    id: 'cataloghi_librerie',
    label: 'Cataloghi nazionali, editori e librerie',
    totalNote: 'Principali cataloghi SBN e librerie (34 collegamenti nell’hub)',
    links: [
      {
        title: 'OPAC SBN — ricerca autore Falace Luca',
        url: FONTI_HUB_URLS.opacSearch,
        group: 'cataloghi_librerie',
      },
      {
        title: 'OPAC SBN — scheda NAP0498186 (L’Arte Intellettuale Vol. I)',
        url: 'http://id.sbn.it/bid/NAP0498186',
        group: 'cataloghi_librerie',
      },
      {
        title: 'OPAC SBN — scheda NAP0426652 (L’Arte e il Simbolo)',
        url: 'http://id.sbn.it/bid/NAP0426652',
        group: 'cataloghi_librerie',
      },
      {
        title: 'OPAC SBN — scheda NAP0379182 (L’Arte Alchemica)',
        url: 'http://id.sbn.it/bid/NAP0379182',
        group: 'cataloghi_librerie',
      },
      {
        title: 'La Feltrinelli — libri di Luca Falace',
        url: 'https://www.lafeltrinelli.it/libri/luca-falace/986235',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Mondadori Store — libri di Luca Falace',
        url: 'https://www.mondadoristore.it/libri/Luca-Falace/aut00474373/',
        group: 'cataloghi_librerie',
      },
      {
        title: 'IBS — libri di Luca Falace',
        url: 'https://www.ibs.it/libri/autori/Luca%20Falace',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Hoepli — autore Luca Falace',
        url: 'https://www.hoepli.it/autore/luca_falace.html',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Amazon — pagina autore Luca Falace',
        url: 'https://www.amazon.com/Luca-Falace/e/B008KI1BZC',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Trattato Volume Primo (2025) — Amazon (ASIN B0FLWHTZJL)',
        url: 'https://www.amazon.it/dp/B0FLWHTZJL',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Trattato Volume Secondo (2025) — Amazon (ASIN B0FN4QGBCK)',
        url: 'https://www.amazon.it/dp/B0FN4QGBCK',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Trattato Volume Terzo (2026) — Amazon (ASIN B0HM4Z69DH)',
        url: 'https://www.amazon.it/dp/B0HM4Z69DH',
        group: 'cataloghi_librerie',
      },
      {
        title: 'SINCRONISMO CREATIVO: IL METODO — cartaceo Amazon',
        url: 'https://amzn.eu/d/h0R2Arz',
        group: 'cataloghi_librerie',
      },
      {
        title: 'SINCRONISMO CREATIVO: IL METODO — ebook Payhip',
        url: 'https://payhip.com/b/5zMOE',
        group: 'cataloghi_librerie',
      },
      {
        title: 'TEORIA DEL CAMPO UNIFICATO AIC-EC-HZ Vol. III — ebook Payhip',
        url: 'https://payhip.com/b/uiAnj',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Totale 41 Invenzioni — Amazon',
        url: 'http://amzn.eu/d/cHbBiT3',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Fnac — Luca Falace',
        url: 'https://www.fnac.com/ia5005639/Luca-Falace',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Libreria Rizzoli — libri di Luca Falace',
        url: 'https://www.libreriarizzoli.it/libri/Luca-Falace/aut00474373/',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Libreria Rizzoli — eBook di Luca Falace',
        url: 'https://www.libreriarizzoli.it/eBook/Luca-Falace/aut01141450/',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Macrolibrarsi — Luca Falace',
        url: 'https://www.macrolibrarsi.it/autori/_luca-falace.php',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Libreria Universitaria — Luca Falace',
        url: 'https://www.libreriauniversitaria.it/libri-autore_falace+luca-luca_falace.htm',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Bol.com — Luca Falace',
        url: 'https://www.bol.com/nl/c/luca-falace/11766576/',
        group: 'cataloghi_librerie',
      },
    ],
  },
  {
    id: 'siti_archivi',
    label: "Siti e archivi dell'autore",
    totalNote: 'Principali portali e archivi digitali (23 collegamenti nell’hub)',
    links: [
      {
        title: 'A) Progetto Fondazione Falace — Fascicolo Istituzionale',
        url: FONTI_HUB_URLS.fascicolo,
        group: 'siti_archivi',
      },
      {
        title: 'B) Indice Generale di Accesso ai Portali del Progetto Fondazione Falace',
        url: FONTI_HUB_URLS.hubBase44,
        group: 'siti_archivi',
      },
      {
        title: '01 · Portale di Rappresentanza — Sito Istituzionale di Rappresentanza',
        url: FONTI_HUB_URLS.portal1,
        group: 'siti_archivi',
      },
      {
        title: '02 · Portale Archivio Storico — Conservazione e Ricerca Scientifica (1996–2026)',
        url: FONTI_HUB_URLS.portal2,
        group: 'siti_archivi',
      },
      {
        title: '03 · Enciclopedia della Fondazione — Indice del Sapere AIC (323 voci / 80.000)',
        url: FONTI_HUB_URLS.enciclopedia,
        group: 'siti_archivi',
      },
      {
        title: '04 · Portale Simulativo Humana Hub — Social Network Culturale Internazionale',
        url: FONTI_HUB_URLS.portalSimulativo,
        group: 'siti_archivi',
      },
      {
        title: '05 · Portale Unico con Flusso Continuo — Archivio Digitale Dinamico',
        url: FONTI_HUB_URLS.archivioFlussoContinuo,
        group: 'siti_archivi',
      },
      {
        title: 'Biografia estesa online — Dott. Luca Falace (Base44)',
        url: FONTI_HUB_URLS.biografiaBase44,
        group: 'siti_archivi',
      },
      {
        title: 'Nuovo sito web Fondazione Falace (bozza istituzionale)',
        url: FONTI_HUB_URLS.bozzaIstituzionale,
        group: 'siti_archivi',
      },
      {
        title: 'Archivio Storico Altervista (base storica 2005–2025)',
        url: FONTI_HUB_URLS.altervistaHome,
        group: 'siti_archivi',
      },
      {
        title: 'Hub ufficiale Altervista — documentazione 83 pagine',
        url: FONTI_HUB_URLS.altervistaHub,
        group: 'siti_archivi',
      },
      {
        title: 'Academia.edu — Dott. Luca Falace',
        url: 'http://uibmbk.academia.edu/DottLucaFalace',
        group: 'siti_archivi',
      },
      {
        title: 'Artmajeur — Luca Falace',
        url: 'https://www.artmajeur.com/lucafalace',
        group: 'siti_archivi',
      },
      {
        title: 'Flickr — Archivio fotografico Luca Falace (1.014 foto, 11 pagine)',
        url: FONTI_HUB_URLS.flickr,
        group: 'siti_archivi',
      },
      {
        title: 'Dionidream — Potere alchemico e consapevolezza',
        url: 'https://www.dionidream.com/potere-alchemico-consapevolezza/',
        group: 'siti_archivi',
      },
      {
        title: 'Dionidream — Il segreto mitologico',
        url: 'https://www.dionidream.com/il-segreto-mitologico/',
        group: 'siti_archivi',
      },
      {
        title: 'Dionidream — Sincronismo Creativo',
        url: 'https://www.dionidream.com/sincronismo-creativo/',
        group: 'siti_archivi',
      },
      {
        title: 'Esonet — André Breton e la scrittura automatica di Luca Falace',
        url: 'https://www.esonet.org/andre-breton-e-la-scrittura-automatica-di-luca-falace/',
        group: 'siti_archivi',
      },
      {
        title: 'Gabriele La Porta — archivio tag Luca Falace',
        url: 'https://gabrielelaporta.wordpress.com/tag/luca-falace/',
        group: 'siti_archivi',
      },
      {
        title: 'Symbols.com — profilo Luca Falace',
        url: 'https://www.symbols.com/user/28671',
        group: 'siti_archivi',
      },
    ],
  },
  {
    id: 'social',
    label: 'Social network e profili verificati',
    totalNote: 'Profili ufficiali verificati (27 collegamenti nell’hub)',
    links: [
      {
        title: 'Instagram — @luca.falace',
        url: 'https://www.instagram.com/luca.falace/',
        group: 'social',
      },
      {
        title: 'Facebook — Luca Falace',
        url: 'https://www.facebook.com/luca.falace/',
        group: 'social',
      },
      {
        title: 'Facebook — Sincronismo Creativo',
        url: 'https://www.facebook.com/sincronismocreativo',
        group: 'social',
      },
      {
        title: 'Twitter/X — @lucartstudio',
        url: 'https://twitter.com/lucartstudio',
        group: 'social',
      },
      {
        title: 'LinkedIn — Luca Falace',
        url: 'https://www.linkedin.com/in/lucafalace',
        group: 'social',
      },
      {
        title: 'Medium — @dottlucafalace',
        url: 'https://medium.com/@dottlucafalace',
        group: 'social',
      },
      {
        title: 'Pinterest — Luca Falace',
        url: 'https://www.pinterest.it/lucafalace/',
        group: 'social',
      },
    ],
  },
];

export const CHRONOLOGICAL_PUBLICATIONS: ChronologicalPublication[] = [
  // 2005–2023 · Prima dell'intelligenza artificiale (46 libri)
  {
    year: '2005',
    era: 'pre_ai',
    dateLabel: '30/09/2005',
    title: "L'Opera Celeste — Romanzo Alchemico Filosofico, O.R.O. Edizioni",
    isbn: '88-901926-0-7',
    sbn: 'NAP0339379',
    note: 'Primo volume pubblicato; priorità alle pp. 372–373.',
  },
  {
    year: '2005',
    era: 'pre_ai',
    dateLabel: '2005',
    title: 'SINCRONISMO CREATIVO — Prima Edizione 2005, Studio degli Eventi Paralleli',
    note: 'Depositato presso SIAE sezione O.L.A.F e Ministero per i Beni Culturali.',
  },
  {
    year: '2005',
    era: 'pre_ai',
    dateLabel: '2005',
    title: 'The Celestial Opera — Alchemical Philosophical Novel',
    note: "Edizione inglese de L'Opera Celeste, catalogo dei portali n. 2.",
  },
  {
    year: '2006',
    era: 'pre_ai',
    dateLabel: '2006',
    title: 'Antropologia Culturale delle Divinazioni Popolari',
    note: 'Nell’elenco delle pubblicazioni della biografia 2026.',
  },
  {
    year: '2007',
    era: 'pre_ai',
    dateLabel: '2007',
    title: "L'Arte Alchemica — Introduzione all'Opera Celeste",
    sbn: 'NAP0379182 (CD-ROM 2007)',
    note: 'Opera multimediale CD-ROM 2007, SBN IT\\ICCU\\NAP\\0379182.',
  },
  {
    year: '2007',
    era: 'pre_ai',
    dateLabel: '2007',
    title: "L'Arte Intellettuale Volume Primo — Opere Artistiche e Letterarie",
    sbn: 'NAP0498186 · CD-ROM NAP0379511, NAP0378082, NAP0379182',
  },
  {
    year: '2007',
    era: 'pre_ai',
    dateLabel: '2007',
    title: "L'Arte Intellettuale Volume Secondo — Corpus dei Disegni",
    sbn: 'NAP0498186 (Volume 1° & 2°)',
  },
  {
    year: '2008',
    era: 'pre_ai',
    dateLabel: '2008 (Boopen 2007, Photocity 2008)',
    title: 'Il Sincronismo Creativo: Studio degli Eventi Paralleli — Boopen',
    isbn: '978-88-6223-564-8',
    sbn: 'NAP0517141',
  },
  {
    year: '2008',
    era: 'pre_ai',
    dateLabel: '2008 (prima ed. Boopen 2007)',
    title: "L'Arte e il Simbolo — Coincidenze Mitologiche, Boopen",
    isbn: '978-88-6223-314-9',
    sbn: 'NAP0426652',
  },
  {
    year: '2008',
    era: 'pre_ai',
    dateLabel: '2008',
    title: 'SOLDI, SUCCESSO, SALUTE — Bruno Editore (eBook con audio, videocorso)',
    note: 'Catalogo n. 8; edizione cartacea con ISBN nel 2021.',
  },
  {
    year: '2008',
    era: 'pre_ai',
    dateLabel: '2008',
    title: "Simbologia Mitologica e Archetipi d'Origin — O.R.O. Edizioni",
  },
  {
    year: '2009',
    era: 'pre_ai',
    dateLabel: '2009',
    title: 'Estetica e Risonanza — catalogo delle prime 100 opere MiBAC 1997–2009, Boopen',
  },
  {
    year: '2010',
    era: 'pre_ai',
    dateLabel: '2010',
    title: 'AMORE ALCHEMICO — Mysterium Coniunctionis, Poesie Alchemiche',
    note: 'Catalogo n. 9; eBook Kindle nel 2012.',
  },
  {
    year: '2010',
    era: 'pre_ai',
    dateLabel: '2010 (seconda ristampa)',
    title: "L'Opera Celeste — Seconda Ristampa, Gruppo Editoriale L'Espresso",
    isbn: '88-901926-0-7',
  },
  {
    year: '2010',
    era: 'pre_ai',
    dateLabel: '2010',
    title: 'La Fisica di Sympathetic Vibrations',
  },
  {
    year: '2011',
    era: 'pre_ai',
    dateLabel: '2011',
    title: 'TU SEI — Manuale Sincronismi, Coincidenze, Sincronicità, Youcanprint',
    isbn: '978-88-6618-129-9',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '12/07/2012',
    title: "L'Opera Celeste — eBook Kindle",
    note: 'ASIN B008KA6R0O.',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '12/07/2012',
    title: 'The Celestial Opera — eBook Kindle English Edition',
    note: 'ASIN B008KA6PPQ.',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '13/07/2012',
    title: 'Amore Alchemico — eBook Kindle',
    note: 'ASIN B008L4141Q.',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '14/07/2012',
    title: "La Terapia dell'Aria. La Macchina del Benessere. Brevetto — eBook Kindle",
    note: 'ASIN B008L69132.',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '20/07/2012',
    title: 'Il Segreto Mitologico — eBook Kindle',
    note: 'ASIN B008NAGT2M; catalogo n. 14.',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '07–08/08/2012',
    title: "L'Arte Intellettuale & L'Arte Intellettuale II — eBook Kindle",
    note: 'ASIN B008UFIACC e B008UR3KHK.',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '09/08/2012',
    title: "L'Arte Alchemica — eBook Kindle",
    sbn: 'NAP0379182',
    note: 'ASIN B008V1YTT8.',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '12/08/2012',
    title: "L'ANTICA Legge di Attrazione & TEORIA DEGLI EVENTI PARALLELI — eBook Kindle",
    note: 'ASIN B008WLP5ZO e B008WK5V5Y.',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '2012',
    title: 'ASTROLOGIA UMANISTICA — Bruno Editore (videocorso)',
    isbn: '978-88-6174-450-9',
    note: 'Catalogo n. 13.',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '2012',
    title: "Diacronia Figurativa: Studio sull'Evoluzione Segnica",
  },
  {
    year: '2013',
    era: 'pre_ai',
    dateLabel: '06/02/2013',
    title: 'Sincronismo Creativo — Catalogo Opere 2013, eBook Kindle',
    note: 'ASIN B00BBMGOD8; catalogo n. 24.',
  },
  {
    year: '2013',
    era: 'pre_ai',
    dateLabel: '2013',
    title:
      'Il Sincronismo Creativo: La Legge di Attrazione e il Fenomeno delle Coincidenze Significative — Iemme Edizioni',
    isbn: '978-88-97776-33-8',
    note: 'Collana rebis; catalogo n. 23.',
  },
  {
    year: '2013',
    era: 'pre_ai',
    dateLabel: '2013 (terza edizione)',
    title: "L'Opera Celeste — Terza Edizione, Iemme Edizioni",
    isbn: '978-88-97776-08-6',
    note: 'Distribuzione nelle librerie LaFeltrinelli.',
  },
  {
    year: '2014',
    era: 'pre_ai',
    dateLabel: '2014 (terza edizione)',
    title: 'Il Segreto Mitologico — Terza Edizione, Iemme Edizioni',
    isbn: '978-88-97776-59-8 (cartaceo) · 978-88-97776-60-4 (eBook)',
  },
  {
    year: '2014',
    era: 'pre_ai',
    dateLabel: '2014',
    title: 'Ingegneria Sostenibile Domestica: Brevetto GeniusOm',
  },
  {
    year: '2015',
    era: 'pre_ai',
    dateLabel: '2015',
    title: "L'Esperimento EEG e l'Empatia Collettiva",
  },
  {
    year: '2017',
    era: 'pre_ai',
    dateLabel: '27–28/03/2017',
    title: 'GENIUSOM ZERO WASTE: Global Business',
    isbn: '978-1-5209-3893-3',
    note: 'Kindle ASIN B06XVXSFLY, cartaceo ASIN 1520938934.',
  },
  {
    year: '2017',
    era: 'pre_ai',
    dateLabel: '31/07/2017',
    title: 'THE SECRET ALIEN: Lighting Secret — eBook Kindle',
    isbn: '978-1-5495-2134-2',
    note: 'ASIN B074DPW6WB; catalogo n. 30.',
  },
  {
    year: '2017',
    era: 'pre_ai',
    dateLabel: '30/10/2017',
    title: 'Arte e Scienza dal 1997 al 2017 — RICOSTRUZIONE di CARRIERA, eBook Kindle',
    note: 'ASIN B076ZVJ1M4; catalogo n. 26.',
  },
  {
    year: '2017',
    era: 'pre_ai',
    dateLabel: '03/11/2017',
    title: 'START-UP CULTURALE ARTE & SCIENZA — eBook Kindle',
    note: 'ASIN B0774WCKJ9; registrato 2005 in copertina.',
  },
  {
    year: '2018',
    era: 'pre_ai',
    dateLabel: '24/01/2018',
    title: 'THE SECRET OF KNOWLEDGE: Lighting Secret — eBook Kindle',
    note: 'ASIN B07992V813; catalogo n. 34.',
  },
  {
    year: '2018',
    era: 'pre_ai',
    dateLabel: '2018',
    title: "ARTE E LOGOS — Significato e Concetto dell'Arte, Mondadori / Rakuten Kobo",
    note: 'Catalogo n. 31.',
  },
  {
    year: '2018',
    era: 'pre_ai',
    dateLabel: '2018',
    title: 'Mythos, Spazio e Tempo — La Conoscenza Evolutiva',
    isbn: '978-88-278-0524-2',
    note: 'Catalogo n. 33.',
  },
  {
    year: '2018',
    era: 'pre_ai',
    dateLabel: '13–18/11/2018',
    title: 'INVENZIONI E BREVETTI DI LUCA FALACE: I CODICI FDL DELLE INVENZIONI',
    isbn: '978-1-7314-7706-3',
    note: 'Kindle B07KGLKHTV, cartaceo 1731477066; registrazione MiBACT 07/02/2020, Bollettino riga A124665.',
  },
  {
    year: '2019',
    era: 'pre_ai',
    dateLabel: '21–24/01/2019',
    title: "MANOSCRITTO DI STORIA DELL'ARTE DAL 1400 AL 1700 (406 pagine)",
    note: 'Kindle B07MZB5FKN, cartaceo 1794598014.',
  },
  {
    year: '2019',
    era: 'pre_ai',
    dateLabel: '02/12/2019',
    title: 'SINCREATIVITÀ: IL POTERE DI ATTRAZIONE — The Syncreativity',
    isbn: '978-1-67041-935-3',
    note: 'Kindle B0827691WT, cartaceo 1670419355.',
  },
  {
    year: '2019',
    era: 'pre_ai',
    dateLabel: '2019',
    title: "Geometrie d'Attrazione e Calcolo Sincronico",
  },
  {
    year: '2020',
    era: 'pre_ai',
    dateLabel: 'maggio–ottobre 2020',
    title: "L'ARTE INTELLETTUALE — Artes Liberales, Anno XXI N. 2 (rivista) e Vol. 1–2 Google Play",
    note: 'Registrazione 2007 presso il Ministero.',
  },
  {
    year: '2021',
    era: 'pre_ai',
    dateLabel: '06–08/04/2021',
    title: 'COLUI CHE OSSERVA CAMBIA LE COSE: Il Potere Magnetico e Alchemico della Consapevolezza',
    isbn: '979-8-7351-4127-6',
    note: 'Kindle B091V7794C, cartaceo B091WJ55S1.',
  },
  {
    year: '2021',
    era: 'pre_ai',
    dateLabel: '16/05–03/06/2021',
    title: "ANTROPOLOGIA DELLA STORIA DELL'ARTE: Storia dell'Arte e Conoscenza Evolutiva",
    isbn: '979-8-5178-9337-4',
    note: 'Kindle B09527BHVC, cartaceo B096HWJZDH.',
  },
  {
    year: '2021',
    era: 'pre_ai',
    dateLabel: '2021',
    title: 'Soldi, Successo e Salute — edizione cartacea Bruno Editore',
    isbn: '978-88-6174-179-9',
  },
  {
    year: '2021',
    era: 'pre_ai',
    dateLabel: '2021',
    title: 'Il Suono della Coscienza: Studi a 432 Hertz',
  },
  {
    year: '2022',
    era: 'pre_ai',
    dateLabel: '20/04/2022',
    title: 'FONDAZIONE DELLE ARTI E DELLE SCIENZE: Centro Culturale Arte & Scienza',
    note: "E-book, 155 pagine, Google Libri / Google Play Books (id=JL9rEAAAQBAJ). «SOCIAL BUSINESS — Progetto di una Fondazione dei Beni Culturali...» (Dott. Luca Falace). Pubblicato due anni prima della costituzione della Fondazione AIC (2024): contiene l'intero progetto, l'atto e lo statuto originari e ricostruisce la nascita dell'idea nel 2005 (depositi OLAF 2005 e MiBAC 2007).",
  },
  {
    year: '2022',
    era: 'pre_ai',
    dateLabel: '09/11/2022',
    title: 'SINCRONISMO CREATIVO E ASTROLOGIA UMANISTICA',
    note: 'Cartaceo ASIN B0BLTS5S4S; catalogo n. 41.',
  },
  {
    year: '2023',
    era: 'pre_ai',
    dateLabel: '21/01/2023',
    title: "L'Arte Alchemica: L'Anima Gemella e la Pietra Filosofale",
    isbn: '979-8-3748-0249-0',
    note: 'Cartaceo ASIN B0BSJD9XJN.',
  },
  {
    year: '2023',
    era: 'pre_ai',
    dateLabel: '20–22/08/2023',
    title: 'Enoch e la Terra Infinita / ENOCH AND THE INFINITE EARTH',
    isbn: '979-8-8579-2244-8 (IT) · 979-8-8583-3006-2 (EN)',
    note: 'ASIN B0CFZ5F3WC (IT), B0CG85F3HX (EN copertina rigida).',
  },
  {
    year: '2023',
    era: 'pre_ai',
    dateLabel: '2023',
    title: 'La Mente Estesa e il Campo Unificato',
  },

  // 2024–2027 · Pubblicazioni più recenti
  {
    year: '2024',
    era: 'recent',
    dateLabel: 'Deposito anno 2024',
    title: 'ARTE, SCIENZA E SINCRONICITÀ — Documentazione Completa (Pre-Atto notarile, 127 pp.)',
    note: "Libro depositato dal notaio (anno 2024) con l'intera documentazione della Fondazione AIC redatta dal Dott. Luca Falace: atto, statuto, acronimo AIC e significato, business plan e social model. Materiale registrato © 2005–2024 (Ministero per i Beni Culturali).",
  },
  {
    year: '2024',
    era: 'recent',
    dateLabel: '2024',
    title: 'ARCHETIPI SIMBOLI SINCRONICITÀ — Vol. I (blu, 133 pp.), Vol. II (verde, 125 pp.), Vol. III Lapis Philosophorum (rosso, 242 pp.)',
    note: '© 2005–2024 in copertina; deposito SIAE OLAF e Ministero.',
  },
  {
    year: '2024',
    era: 'recent',
    dateLabel: '2024 (con Il Metodo)',
    title: "FREQUENZE HERTZIANE — Il linguaggio segreto dell'universo, 121 pagine",
    note: 'Manuale tecnico propedeutico, omaggio con Il Metodo.',
  },
  {
    year: '2024',
    era: 'recent',
    dateLabel: '2024 · invio 05/12/2024',
    title: 'SINCRONISMO CREATIVO: IL METODO DEL SINCRONISMO CREATIVO (488 pp. eBook, 487 cartaceo)',
    isbn: '979-8-30254-793-4',
    note: 'Cartaceo ASIN B0DPMYTB72; catalogo n. 45.',
  },
  {
    year: '2024',
    era: 'recent',
    dateLabel: '2024',
    title: 'Arte, Scienza, Sincronicità — Edizione Monumentale, Enciclopedia 1.128 pagine',
    note: 'Centro Studi Editoriali.',
  },
  {
    year: '2024',
    era: 'recent',
    dateLabel: '2024',
    title: 'Oltre il Velo di Copenaghen: Quaderni di Ricerca',
    note: 'Trascrizione commentata dei primi 12 dei 41 episodi storici.',
  },
  {
    year: '2025',
    era: 'recent',
    dateLabel: '2025',
    title: 'TEORIA GENERALE DEL SINCRONISMO CREATIVO — Volume Primo (blu), 482 pagine',
    isbn: '979-8-29727-798-4',
    note: 'ASIN B0FLWHTZJL; catalogo n. 46.',
  },
  {
    year: '2025',
    era: 'recent',
    dateLabel: '2025',
    title: 'TEORIA DEL CAMPO UNIFICATO — Volume Secondo (verde), 295 pagine',
    isbn: '979-8-29890-304-2',
    note: 'ASIN B0FN4QGBCK; catalogo n. 47.',
  },
  {
    year: '2026',
    era: 'recent',
    dateLabel: '2026',
    title: 'Edizione aggiornata 2026 del Metodo con Parte IV Zenodo',
    note: 'Mantiene le 488 pagine del 2024 e aggiunge la Parte IV con i quattro paper Zenodo.',
  },
  {
    year: '2026',
    era: 'recent',
    dateLabel: '2026',
    title: 'Il Campo di Hertz e il Cervello Sintonizzato',
    note: 'Cinquantesimo titolo del catalogo dei portali.',
  },
  {
    year: '2026',
    era: 'recent',
    dateLabel: '06/10/2026 (cartaceo Amazon)',
    title: 'TEORIA DEL CAMPO UNIFICATO AIC-EC-HZ — Volume Terzo, 730 pagine',
    isbn: '979-8160591612',
    note: 'ASIN B0HM4Z69DH; catalogo n. 48.',
  },
];

export const AMAZON_KDP_LIST: AmazonKdpEntry[] = [
  {
    title: 'SINCRONISMO CREATIVO: IL METODO DEL SINCRONISMO CREATIVO',
    format: 'Cartaceo',
    asin: 'B0DPMYTB72',
    submittedDate: '5 dicembre 2024',
  },
  {
    title: 'ENOCH AND THE INFINITE EARTH',
    format: 'Copertina rigida',
    asin: 'B0CG85F3HX',
    submittedDate: '22 agosto 2023',
  },
  {
    title: 'Enoch e la Terra Infinita',
    format: 'Cartaceo',
    asin: 'B0CFZ5F3WC',
    submittedDate: '20 agosto 2023',
  },
  {
    title: "L'Arte Alchemica: L'Anima Gemella e la Pietra Filosofale",
    format: 'Cartaceo',
    asin: 'B0BSJD9XJN',
    submittedDate: '21 gennaio 2023',
  },
  {
    title: 'SINCRONISMO CREATIVO E ASTROLOGIA UMANISTICA',
    format: 'Cartaceo',
    asin: 'B0BLTS5S4S',
    submittedDate: '9 novembre 2022',
  },
  {
    title: "ANTROPOLOGIA DELLA STORIA DELL'ARTE",
    format: 'Kindle / Cartaceo',
    asin: 'B09527BHVC / B096HWJZDH',
    submittedDate: '16 maggio / 3 giugno 2021',
  },
  {
    title: 'COLUI CHE OSSERVA CAMBIA LE COSE',
    format: 'Kindle / Cartaceo',
    asin: 'B091V7794C / B091WJ55S1',
    submittedDate: '6 / 8 aprile 2021',
  },
  {
    title: 'SINCREATIVITÀ: IL POTERE DI ATTRAZIONE',
    format: 'Kindle / Cartaceo',
    asin: 'B0827691WT / 1670419355',
    submittedDate: '2 dicembre 2019',
  },
  {
    title: "MANOSCRITTO DI STORIA DELL'ARTE DAL 1400 AL 1700",
    format: 'Kindle / Cartaceo',
    asin: 'B07MZB5FKN / 1794598014',
    submittedDate: '21 / 24 gennaio 2019',
  },
  {
    title: 'INVENZIONI E BREVETTI DI LUCA FALACE: I CODICI FDL DELLE INVENZIONI',
    format: 'Kindle / Cartaceo',
    asin: 'B07KGLKHTV / 1731477066',
    submittedDate: '13 / 18 novembre 2018',
  },
  {
    title: 'THE SECRET OF KNOWLEDGE: LIGHTING SECRET',
    format: 'Kindle',
    asin: 'B07992V813',
    submittedDate: '24 gennaio 2018',
  },
  {
    title: 'START-UP CULTURALE ARTE & SCIENZA',
    format: 'Kindle',
    asin: 'B0774WCKJ9',
    submittedDate: '3 novembre 2017',
  },
  {
    title: 'Arte e Scienza dal 1997 al 2017',
    format: 'Kindle',
    asin: 'B076ZVJ1M4',
    submittedDate: '30 ottobre 2017',
  },
  {
    title: 'THE SECRET ALIEN: LIGHTING SECRET',
    format: 'Kindle',
    asin: 'B074DPW6WB',
    submittedDate: '31 luglio 2017',
  },
  {
    title: 'GENIUSOM ZERO WASTE: GLOBAL BUSINESS',
    format: 'Kindle / Cartaceo',
    asin: 'B06XVXSFLY / 1520938934',
    submittedDate: '27 / 28 marzo 2017',
  },
  {
    title: 'Sincronismo Creativo Catalogo Opere 2013',
    format: 'Kindle',
    asin: 'B00BBMGOD8',
    submittedDate: '6 febbraio 2013',
  },
  {
    title: "L'ANTICA LEGGE DI ATTRAZIONE",
    format: 'Kindle',
    asin: 'B008WLP5ZO',
    submittedDate: '12 agosto 2012',
  },
  {
    title: 'TEORIA DEGLI EVENTI PARALLELI',
    format: 'Kindle',
    asin: 'B008WK5V5Y',
    submittedDate: '12 agosto 2012',
  },
  {
    title: "L'Arte Alchemica",
    format: 'Kindle',
    asin: 'B008V1YTT8',
    submittedDate: '9 agosto 2012',
  },
  {
    title: "L'Arte Intellettuale II",
    format: 'Kindle',
    asin: 'B008UR3KHK',
    submittedDate: '8 agosto 2012',
  },
  {
    title: "L'Arte Intellettuale",
    format: 'Kindle',
    asin: 'B008UFIACC',
    submittedDate: '7 agosto 2012',
  },
  {
    title: 'Il Segreto Mitologico',
    format: 'Kindle',
    asin: 'B008NAGT2M',
    submittedDate: '20 luglio 2012',
  },
  {
    title: "La Terapia dell'Aria",
    format: 'Kindle',
    asin: 'B008L69132',
    submittedDate: '14 luglio 2012',
  },
  {
    title: 'Amore Alchemico',
    format: 'Kindle',
    asin: 'B008L4141Q',
    submittedDate: '13 luglio 2012',
  },
  {
    title: "L'Opera Celeste",
    format: 'Kindle',
    asin: 'B008KA6R0O',
    submittedDate: '12 luglio 2012',
  },
  {
    title: 'The Celestial Opera',
    format: 'Kindle',
    asin: 'B008KA6PPQ',
    submittedDate: '12 luglio 2012',
  },
];

export const INSTITUTIONAL_SOURCES: InstitutionalSourceItem[] = [
  {
    id: 'mibac',
    title: 'MiBAC — 250 Opere Visive',
    description: '250 opere visive registrate MiBAC. Esposizioni MAXXI & Capodimonte.',
  },
  {
    id: 'maxxi',
    title: 'MAXXI — Museo nazionale delle arti del XXI secolo, Roma',
    description:
      'Esposizioni delle opere visive registrate MiBAC; opere esposte in mostre personali collegate all’indagine teorica e depositate.',
  },
  {
    id: 'capodimonte',
    title: 'Museo di Capodimonte, Napoli',
    description:
      'Esposizioni delle opere visive registrate MiBAC. Il 28/09/2012 al Museo di Capodimonte: arte sincronica, scrittura e pittura automatica (scheda in Timeline).',
  },
  {
    id: 'dds',
    title: "DDS — Discoteca di Stato e Museo dell'Audiovisivo",
    description:
      "Deposito presso la Discoteca di Stato / MAV Museo dell'Audiovisivo il 18/05/2007. Lettera ministeriale del 7 giugno 2007: le due copie in CD-Rom del video «L'arte alchemica» acquisite dalla Discoteca di Stato.",
  },
  {
    id: 'deposito',
    title: 'Deposito Legale — Ministero',
    description:
      'Ministero per i Beni e le Attività Culturali, Servizio II, il 10/11/2005; MiBAC, Direzione Generale Biblioteche e Istituti Culturali, il 04/02/2020. Libri catalogati in OPAC SBN e depositati MiC.',
  },
  {
    id: 'pan',
    title: 'PAN — Palazzo delle Arti, Napoli',
    description:
      'Opere esposte in mostre personali collegate all’indagine teorica al PAN Napoli e depositate.',
  },
];

export const PATENT_CODES: PatentCodeItem[] = [
  {
    title: 'GeniusOm',
    code: 'NA2013A000029 (ITNA20130029A1)',
    details: 'Deposito 22/05/2013, pubblicazione 23/11/2014.',
    url: 'https://patents.google.com/patent/ITNA20130029A1/it?inventor=Luca+Falace',
  },
  {
    title: 'Eco-Tuta Termodinamica',
    code: '202018000003616 (IT201800003616U1)',
    details:
      'Deposito 24/10/2018; modello di utilità per isolamento termico, anaerobico e asettico. Donazione umanitaria senza scopo di lucro al Movimento Europeo Italia (Newsletter n. 7/2020 del 16/03/2020; Informazione.it 18/03/2020). Volume su Google Play Books (id=S8LVDwAAQBAJ).',
    url: 'https://movimentoeuropeo.it/component/content/article/9-uncategorised/948-newsletter-n-7-2020-coronavirus-necessaria-e-urgente-una-risposta-europea',
  },
  {
    title: 'AIC-Sync©',
    code: 'DOI 10.5281/zenodo.17041593',
    details: '2024, deposito Zenodo/CERN (1° settembre 2025).',
    url: 'https://zenodo.org/records/17041593',
  },
  {
    title: 'Aero-Massaggiatore Prokaire',
    code: 'WO2006051414A1',
    details:
      'Deposito internazionale a nome di Viviana Falace e AnnaMaria De Martino; ideazione di Luca Falace, ingegnerizzazione di Lucio Falace.',
  },
  {
    title: 'Raffiche pneumatiche',
    code: 'WO2007/141636',
    details:
      'Deposito internazionale a nome di Viviana Falace e AnnaMaria De Martino.',
  },
];

export const DOCUMENTED_FACTS: DocumentedFact[] = [
  {
    topic: 'Libri',
    detail:
      "50 libri pubblicati dal 2005 a oggi, 46 libri pubblicati prima dell'intelligenza artificiale; 49 monografie OPAC SBN (Biografia 2026).",
  },
  {
    topic: 'Opere',
    detail:
      '250 opere registrate MiC/MiBAC; 150 opere nel fondo fisico, incluse 3 tele giganti; 151 opere pubblicate, archivio storico Altervista.',
  },
  {
    topic: 'Depositi Zenodo/CERN',
    detail:
      '4 depositi con DOI perenni: 17041593 (AIC-Sync©), 17080308 (Campo Unificato Esteso), 17793651 (9 Livelli), 20414984 (Legge S = φ(f), 27 maggio 2026).',
  },
  {
    topic: 'Shark Tank Italia 1 (4 giugno 2015)',
    detail:
      'Luca Falace vincitore della puntata con GeniusOm, affare concluso in onda: 250.000€ per il 70% in prima serata; dossier del programma APPROVED N° 0220150528.',
    url: 'https://it.wikipedia.org/wiki/Shark_Tank_Italia',
    urlLabel: 'Wikipedia — Shark Tank Italia',
  },
  {
    topic: 'Premio Sviluppo Sostenibile Ecomondo 2014',
    detail:
      '6ª edizione, con adesione del Presidente della Repubblica Italiana Giorgio Napolitano.',
    url: 'https://premiosvilupposostenibile.org/edizione-2014/',
    urlLabel: 'Sito Premio Ecomondo 2014',
  },
  {
    topic: 'Tutela della teoria',
    detail:
      'Deposito SIAE Sezione OLAF nel 2004, Ministero Servizio II il 10/11/2005, Discoteca di Stato / MAV il 18/05/2007, MiBAC Osservatorio dello Spettacolo il 27/11/2007, MiBAC DG Biblioteche il 04/02/2020; © dal 2005.',
  },
  {
    topic: '1997 — RAI 2 Uno Mattina',
    detail:
      "Prima intervista sul Sincronismo Creativo e la Pareidolia su rete nazionale in diretta televisiva RAI 2, Uno Mattina: inizio della ricerca dal 1997 ad oggi.",
    url: FONTI_HUB_URLS.unoMattina1997,
    urlLabel: 'Album fotografico RAI 2 Uno Mattina 1997',
  },
  {
    topic: 'Radici familiari (quattro generazioni)',
    detail:
      'Bisnonno inventore (brevetto faro marino 1888); padre Lucio Falace (anni Ottanta–2008, prima lampada a risparmio energetico, Cervelloni 1995, Costanzo 1995); zio paterno Paolo Falace (filmografia 1963–1994); Luca Falace (ricerca dal 1997 ad oggi).',
    url: FONTI_HUB_URLS.reelFamiglia,
    urlLabel: 'Reel storia della famiglia (4 maggio 2025)',
  },
  {
    topic: 'Composizioni musicali',
    detail:
      '40 composizioni pubblicate da editori USA americani. Restano distinti i depositi SIAE Sezione OLAF di libri e teoria.',
  },
  {
    topic: 'Fondazione AIC (2024)',
    detail:
      "Inaugurata il 24 ottobre 2024 a Villa Scipione, Napoli. L'intero progetto, atto e statuto erano già stati pubblicati il 20 aprile 2022 nel volume «FONDAZIONE DELLE ARTI E DELLE SCIENZE: Centro Culturale Arte & Scienza» (155 pp.), che documenta la nascita dell'idea nel 2005. La Fondazione AIC è distinta dal futuro Progetto Fondazione Falace delle Attività Intellettive Creative AIC.",
    url: 'https://play.google.com/store/books/details/Luca_Falace_FONDAZIONE_DELLE_ARTI_E_DELLE_SCIENZE?id=JL9rEAAAQBAJ',
    urlLabel: 'Volume 2022 su Google Play Books',
  },
];

export const DOC_EPISODES_30: DocEpisodeSummary[] = [
  { num: 1, title: 'Meccanica Quantistica: Il Sincronismo Creativo', subtitle: 'Monologo di Wolfgang Pauli sul Sincronismo Creativo di Luca Falace' },
  { num: 2, title: 'Crisi e Conflitti', subtitle: 'La Soglia del Campo Unificato. Il Paradosso del Campo Cosciente' },
  { num: 3, title: "L'Effetto Pauli", subtitle: 'La Soglia del Campo Unificato. Il Paradosso del Campo Cosciente' },
  { num: 4, title: 'Mandala e Scarabei', subtitle: 'La Soglia del Campo Unificato. Il Paradosso del Campo Cosciente' },
  { num: 5, title: 'I Livelli', subtitle: 'La Soglia del Campo Unificato. Il Paradosso del Campo Cosciente' },
  { num: 6, title: 'Sistema e Campo', subtitle: 'Sistema, Campo e Coscienza: I limiti del Riduzionismo Elettrostatico' },
  { num: 7, title: 'Pauli: Introduzione alla seconda parte', subtitle: 'La Soglia del Campo Unificato. Il Paradosso del Campo Cosciente' },
  { num: 8, title: "Il Premio Nobel: Il Principio di Esclusione e l'Invisibile", subtitle: 'La Soglia del Campo Unificato' },
  { num: 9, title: 'Il Principio di Inclusione: Lo Scambio di Favori', subtitle: 'La Soglia del Campo Unificato' },
  { num: 10, title: 'Il Principio di Esclusione: La Stabilità della Materia', subtitle: 'La legge costitutiva che impedisce il collasso degli atomi' },
  { num: 11, title: 'Sintesi Contemplativa', subtitle: "Sintesi essenziale dell'arco storiografico e introduzione di W. Pauli" },
  { num: 12, title: 'Due elettroni, stesso orbitale', subtitle: 'La dicotomia spin-opposizione come legge di inclusione relazionale' },
  { num: 13, title: 'Pauli presenta la storia di Satyendra Nath Bose', subtitle: 'Il genio di Calcutta riconosciuto da Albert Einstein' },
  { num: 14, title: 'Introduzione alla Teoria del Campo Unificato di Luca Falace', subtitle: 'Nel quasi centenario di Copenaghen' },
  { num: 15, title: 'Il Dibattito di Copenaghen', subtitle: "Il Quinto Congresso Solvay del 1927 e l'imposizione di Bohr" },
  { num: 16, title: 'La Verità di Einstein e la Forzatura di Copenaghen', subtitle: 'Perché Albert non riuscì a completare la Teoria del Campo Unificato' },
  { num: 17, title: 'La Meccanica Quantistica esiste grazie a Einstein', subtitle: 'Planck, Einstein e le origini della Meccanica Quantistica' },
  { num: 18, title: "L'evoluzione dei blocchi: Copenaghen vs. Realisti", subtitle: 'La frattura epistemologica del Novecento' },
  { num: 19, title: 'Sintesi Storica', subtitle: 'EPR, Gatto di Schrödinger, De Broglie-Bohm e John Bell' },
  { num: 20, title: 'La Soluzione Sepolta e la Verità di Bell', subtitle: "L'entanglement reale confuta Copenaghen e corrobora Einstein" },
  { num: 21, title: 'Il Gatto di Schrödinger', subtitle: 'La satira farsesca e la verità storica' },
  { num: 22, title: "Dirac: L'uomo senza tempo", subtitle: "Il problema delle energie negative e la nascita dell'antimateria" },
  { num: 23, title: 'De Broglie-Bohm: La Soluzione Realista Sepolta', subtitle: "L'onda pilota, la dissidenza e la riscoperta deterministica" },
  { num: 24, title: 'Bell e gli Esperimenti: La Prova Empirica', subtitle: 'Il teorema di John Bell e la confutazione della località isolata' },
  { num: 25, title: 'Il confine della Meccanica Quantistica nello Spazio Umano', subtitle: 'Cosa la fisica atomica non può spiegare della Coscienza' },
  { num: 26, title: 'Il Campo Unificato di Coscienza Herziano (AIC-EC-HZ)', subtitle: 'La Teoria Completa ed i biosensori democratici' },
  { num: 27, title: 'Il paradosso Solvay-Manhattan: Einstein e Bohr', subtitle: 'Dal duello del 1927 al Progetto Atomico del 1945' },
  { num: 28, title: 'Il Sincronismo Creativo diventa Misurabile', subtitle: "14 Febbraio 2014 – L'esperimento di coppia con caschetti EEG" },
  { num: 29, title: 'Keely, Tesla, Monroe e il Sincronismo Creativo', subtitle: 'La convergenza storiografica dei tre pilastri indipendenti' },
  { num: 30, title: 'Genesi, Metodologia e Regia del Documentario', subtitle: 'Il connubio tra AI, Storia, Scienza e Scrittura' },
];

export const MATH_STATIONS_5: MathStation[] = [
  {
    num: 1,
    title: "Estensione dell'Equazione di Dirac (Il Permesso Quantistico)",
    formula: '[iγμ ∂μ - m - gφ - fφγ5 - hφσμνFμν] ψ = 0',
    explanation:
      "L'osservatore è parte integrante della dinamica della particella; modula massa, fase e spin tramite accoppiamento scalare, pseudoscalare e tensoriale.",
  },
  {
    num: 2,
    title: 'Estensione delle Equazioni di Maxwell (Il Vettore di Uscita)',
    formula: '∇ × E = -∂B/∂t - β∇φ  ·  ∇ × B = μ0J + μ0ε0 ∂E/∂t + γ∇φ',
    explanation:
      'I gradienti del campo creativo φ introducono correnti di sfasamento (β∇φ, γ∇φ) che propagano la coerenza psicofisica come segnale elettromagnetico reale.',
  },
  {
    num: 3,
    title: "Tensore di Estensione di Einstein (Il Peso dell'Intenzione)",
    formula: 'Gμν + Λgμν = κ(Tμν + Tφμν)',
    explanation:
      'Il campo scalare φ è integrato nel tensore energia-impulso dello spaziotempo, modellando l’intenzione focalizzata come contributo fisico locale.',
  },
  {
    num: 4,
    title: "La Funzione di Risonanza φ(f) (La Firma dell'Operatore)",
    formula: 'φ(f) = Σi [αi · sin(2π f ti + θi) + βi · e^-γi ti]',
    explanation:
      'Firma frequenziale composita delle oscillazioni cardiache (fc ≈ 7 Hz), beta (fb ≈ 12–30 Hz) e gamma (fγ > 40 Hz): f = √(fc² + fb² + fγ²).',
  },
  {
    num: 5,
    title: 'La Legge di Risonanza Sincronica (Il Sigillo Operativo)',
    formula: 'S = φ(f)  ·  S(Δt) = φ(f, t0 ± Δt)',
    explanation:
      'La sincronicità manifesta (scala 1–9) converge con l’attivazione della risonanza biologica secondo l’elettrodinamica simmetrica di Wheeler-Feynman.',
  },
];

export const FONDAZIONE_AIC_ORIGIN_SECTIONS = [
  'Documenti Atto e Statuto — Business Model',
  'Sintesi Progetto Originario (Volume III)',
  'Il Libro Depositato dal Notaio (Pre-Atto, 127 pp.)',
  'Progetto Sede & Layout Interni 3D',
  'Le Origini e il Sincronismo Creativo',
  'Estratti Atto Notarile & Statuto (settembre 2024)',
  'Le Attività Didattiche e Accademiche (40 Corsi)',
  'Cineteca Privata & Documentari (13 video)',
  'Il Registro dei Membri della Fondazione (2023–2024)',
  'Il Patrimonio Fondativo & Perizie di stima',
  'Il Libro — Sincronismo Creativo (487 pp.)',
  'Il Club Genius (Gardner & Torrance)',
  'Proprietà Intellettuale & Copyright',
  'Genesi della Fondazione & Le Radici di un Sogno',
  'Ripartizione Arte, Scienza e 8 Divisioni Editoriali',
  'Museo Virtuale & Modalità Economiche (2022)',
  'Etica del Portale & Statuto Originario 2005',
  'Il Polo Museale & C.S.E.P. (Centro Studi)',
  'Donazione & Canali di Supporto Artistico (2022)',
];

export const VERIFICATION_LEVELS: VerificationLevel[] = [
  {
    code: 'A',
    description:
      'Documento primario o registro ufficiale citato (OPAC SBN, registri brevettuali, record Zenodo).',
  },
  {
    code: 'B',
    description:
      "Fonte documentale interna o archivio dell'autore (archivio storico, schede documentali, cataloghi interni).",
  },
  {
    code: 'C',
    description:
      "Tradizione familiare e archivio dell'autore (tradizione familiare e archivio).",
  },
];

export interface ArchivioVolumePdf {
  id: string;
  label: string;
  meta: string;
  href: string;
}

export const ARCHIVIO_INTEGRALE_VOLUMES: ArchivioVolumePdf[] = [
  {
    id: 'vol-1',
    label: 'Archivio Integrale — Volume 1 di 6 (PDF)',
    meta: '83 pp. · Sez. 1–14 · 3.186 voci',
    href: '/assets/aistudio/Archivio_Integrale_Volume_1_Anonimizzato__1__d27a8ac4.pdf',
  },
  {
    id: 'vol-2',
    label: 'Archivio Integrale — Volume 2 di 6 (PDF)',
    meta: '74 pp. · Sez. 15–26 · 2.739 voci',
    href: '/assets/aistudio/Archivio_Integrale_Volume_2_Anonimizzato_3a45cd92.pdf',
  },
  {
    id: 'vol-3',
    label: 'Archivio Integrale — Volume 3 di 6 (PDF)',
    meta: '89 pp. · Sez. 27–48 · 2.602 voci',
    href: '/assets/aistudio/Archivio_Integrale_Volume_3_Anonimizzato_f74a3773.pdf',
  },
  {
    id: 'vol-4',
    label: 'Archivio Integrale — Volume 4 di 6 (PDF)',
    meta: '119 pp. · Sez. 49–54 · 584 voci',
    href: '/assets/aistudio/Archivio_Integrale_Volume_4_Anonimizzato_c40c47f6.pdf',
  },
  {
    id: 'vol-5',
    label: 'Archivio Integrale — Volume 5 di 6 (PDF)',
    meta: '99 pp. · Sez. 55–79 · 2.850 voci',
    href: '/assets/aistudio/Archivio_Integrale_Volume_5_Anonimizzato_2b672b3e.pdf',
  },
  {
    id: 'inizio-presentazione',
    label: 'Inizio e Presentazione (PDF)',
    meta: '204 pp. · Rassegna introduttiva',
    href: '/assets/aistudio/PDF_Inizio_e_Presentazione_Anonimizzato_d3709dc3.pdf',
  },
  {
    id: 'sezione-aic',
    label: 'Sezione AIC (PDF)',
    meta: '12 pp. · Inquadramento sintetico',
    href: '/assets/aistudio/PDF_Sezione_AIC_Anonimizzato_814cfdab.pdf',
  },
];

export const ARCHIVIO_INTEGRALE_NOTE =
  'Volume 6 di 6 (Sez. 80–120, 1.621 voci) in preparazione. Totale serie: 120 sezioni · 13.582 voci.';

export interface SupplementaryArchivalItem {
  label: string;
  detail: string;
  url?: string;
}

export interface SupplementaryArchivalGroup {
  id: string;
  title: string;
  volumeRef: string;
  intro: string;
  logoHint: string;
  items: SupplementaryArchivalItem[];
}

export const SUPPLEMENTARY_ARCHIVAL_SOURCES: SupplementaryArchivalGroup[] = [
  {
    id: 'certificazioni-10',
    title: 'Certificazioni e Registri Ufficiali (10 attestazioni)',
    volumeRef: 'Archivio Integrale · Vol. 2, Sez. 15',
    intro:
      'Quadro sintetico delle dieci attestazioni legali, ministeriali, bibliotecarie e scientifiche citate nei volumi d’archivio. Per la consultazione integrale degli atti scansionati si rimanda all’album completo e ai registri esterni ufficiali.',
    logoHint: 'MiBAC SIAE UIBM OPAC SBN Zenodo CERN Discoteca di Stato MAXXI',
    items: [
      {
        label: '1. MiBAC — Istituto Nazionale per la Grafica (7 giugno 2007)',
        detail:
          'Prot. N. 2658/XII: deposito legale video in 2 CD-ROM di «L’Arte Alchemica», destinazione Museo dell’Audiovisivo.',
      },
      {
        label: '2. Ufficio per il Diritto d’Autore — Art. 103 L. 633/41',
        detail:
          'Registro Pubblico Generale delle Opere Protette: tutela d’anteriorità per saggistica, opere d’arte e d’ingegno.',
      },
      {
        label: '3. Deposito Legale — 18 maggio 2007',
        detail:
          'Deposito di «L’Arte Alchemica» (2 CD-ROM) e dell’e-book «L’Arte Intellettuale» (340 pagine).',
      },
      {
        label: '4. Discoteca di Stato — Prot. N. 2095 (31 maggio 2007)',
        detail:
          'Palazzo Mattei di Giove, posizione TANE: ricevuta di acquisizione per 2 CD-ROM del documentario e dell’e-book.',
      },
      {
        label: '5. MAV — Museo dell’Audiovisivo',
        detail:
          'Custodia permanente collegata al protocollo congiunto MiBAC Prot. N. 2658/XII (7 giugno 2007).',
      },
      {
        label: '6. SIAE — Sezione OLAF (dal 2005)',
        detail:
          'Deposito fiduciario d’anteriorità per opere letterarie, scritti teorici e materiali didattici AIC.',
      },
      {
        label: '7. UIBM — Brevetti per Modello di Utilità e Invenzione',
        detail:
          'Aero-Massaggiatore (NA2004A000063 / WO2006051414A1), GeniusOm (ITNA20130029A1) ed Eco-Tuta Termodinamica (202018000003616).',
        url: 'https://patents.google.com/?inventor=Falace',
      },
      {
        label: '8. Zenodo-CERN — 4 depositi DOI permanenti',
        detail:
          '10.5281/zenodo.17080308 (Vol. I) · 10.5281/zenodo.17041593 (Vol. II) · 10.5281/zenodo.17793651 (AIC-Sync®) · 10.5281/zenodo.20414984 (Vol. III).',
        url: 'https://zenodo.org/records/20414984',
      },
      {
        label: '9. OPAC SBN / MiBACT DGBIC-SERV II (Prot. n. 0004760-A del 07/02/2020)',
        detail:
          'Deposito legale per opera a stampa ISBN 978-1731477064 («Invenzioni e Brevetti: I Codici FDL delle Invenzioni», 41 invenzioni 1998–2018).',
        url: 'https://opac.sbn.it',
      },
      {
        label: '10. Atto Notarile — Fondazione AIC (20 settembre 2024)',
        detail:
          'Atto costitutivo e statuto (Presidenza Onoraria vitalizia). Si registra altresì la successiva sospensione fiduciaria temporanea degli organi ordinari su istanza del Fondatore, a tutela dell’integrità intellettuale delle opere.',
      },
    ],
  },
  {
    id: 'google-play-7',
    title: 'Google Play Books — 7 identificativi verificati',
    volumeRef: 'Archivio Integrale · Vol. 2, Sez. 15–16',
    intro:
      'Catalogo dei sette ID Google Play / Google Libri documentati nei Volumi 2 e 3, comprendenti atti istituzionali, donazioni umanitarie e la collana «Il Giornale dell’Arte Intellettuale».',
    logoHint: 'OPAC SBN Google Books',
    items: [
      {
        label: 'ID JL9rEAAAQBAJ — 19 aprile 2022 (155 pp.)',
        detail: 'Fondazione delle Arti e delle Scienze — Centro Culturale Arte & Scienza (opera omnia istituzionale).',
        url: 'https://play.google.com/store/books/details?id=JL9rEAAAQBAJ',
      },
      {
        label: 'ID S8LVDwAAQBAJ — 15 marzo 2020',
        detail: 'Invenzione per difendersi dal Coronavirus — donazione umanitaria al Movimento Europeo.',
        url: 'https://play.google.com/store/books/details?id=S8LVDwAAQBAJ',
      },
      {
        label: 'ID 7L_9DwAAQBAJ — Numero Speciale',
        detail: 'Il Giornale dell’Arte Intellettuale — pubblicazione capofila della collana.',
        url: 'https://play.google.com/store/books/details?id=7L_9DwAAQBAJ',
      },
      {
        label: 'ID cur4DwAAQBAJ — Vol. II Artes Liberales',
        detail: 'L’Arte Intellettuale · Artes Liberales (Volume II).',
        url: 'https://play.google.com/store/books/details?id=cur4DwAAQBAJ',
      },
      {
        label: 'ID fZv6DwAAQBAJ — Vol. III',
        detail: 'L’Arte Intellettuale — metodologia delle attività intellettive (Volume III).',
        url: 'https://play.google.com/store/books/details?id=fZv6DwAAQBAJ',
      },
      {
        label: 'ID Bp35DwAAQBAJ — Vol. IV',
        detail: 'Artes Liberales — studi AIC ed evoluzione della coscienza (Volume IV).',
        url: 'https://play.google.com/store/books/details?id=Bp35DwAAQBAJ',
      },
      {
        label: 'ID -OT5DwAAQBAJ — Vol. V',
        detail: 'Artes Liberales — ordinamento armonico e fisica del vuoto (Volume V).',
        url: 'https://play.google.com/store/books/details?id=-OT5DwAAQBAJ',
      },
    ],
  },
  {
    id: 'mostre-stampa-piattaforme',
    title: 'Mostre, M.I.P., Stampa, Piattaforme, E-Book e Album Fotografici',
    volumeRef: 'Archivio Integrale · Vol. 1–3',
    intro:
      'Collegamenti diretti verificati estratti dai Volumi 1, 2 e 3: rassegna stampa storica, archivi comunali, pubblicazioni digitali, rete storica Arts★Star (Ning, 2005–2010), canali video e raccolte fotografiche complete.',
    logoHint: 'Capodimonte San Severo Città della Scienza Comune di Napoli Ecomondo Confindustria Shark Tank RAI 2',
    items: [
      {
        label: 'Il Giornale dei Misteri — N. 532 (luglio–agosto 2017)',
        detail: 'Anno XLVII, I Libri del Casato Editore, p. 63: recensione di «L’Opera Celeste».',
      },
      {
        label: 'Il Mattino — 24 aprile 2013 (Anno CXXI, N. 112)',
        detail: 'Rassegna stampa dedicata alla mostra personale «Diacronia Figurativa e Sincronismo Creativo».',
      },
      {
        label: 'Comune di Napoli — Archivio Storico (Wayback Machine)',
        detail: 'Scheda istituzionale della mostra al Complesso di San Severo al Pendino (aprile 2013).',
        url: 'https://web.archive.org/web/20230223180353/http://www.comune.napoli.it/flex/cm/pages/ServeBLOB.php/L/IT/IDPagina/21376',
      },
      {
        label: 'Città della Scienza — Cronistoria Arte Sincronica (2014)',
        detail: 'Documentazione dell’evento pubblico e dell’esperienza interattiva del 4 marzo 2014.',
        url: 'https://lucafalace.altervista.org/arte-sincronica/',
      },
      {
        label: 'Città della Scienza — Album fotografico interattivo',
        detail: 'Raccolta fotografica della mostra interattiva e del protocollo AIC.',
        url: 'https://photos.app.goo.gl/1a337o2F3HvyPHdk6',
      },
      {
        label: 'Museo di Capodimonte — Video (28 settembre 2012)',
        detail: 'Documentario della performance dal vivo nel cortile del Museo di Capodimonte.',
        url: 'https://www.youtube.com/watch?v=S7f3Ucwpcj4',
      },
      {
        label: 'Museo di Capodimonte — Album fotografico (2012)',
        detail: 'Documentazione fotografica integrale della performance.',
        url: 'https://photos.app.goo.gl/67QE5gQ9r6TNPh458',
      },
      {
        label: 'E-Book «Arte, Scienza e Sincronicità» (1.128 pagine) — Drive',
        detail: 'Copia integrale consultabile su Google Drive.',
        url: 'https://drive.google.com/file/d/1DBb3pyw60t3Q35ERr2yCvXj-Zp2QzXTO/view?usp=drive_link',
      },
      {
        label: 'E-Book «Arte, Scienza e Sincronicità» (1.128 pagine) — Sfogliami',
        detail: 'Edizione flipbook interattiva online.',
        url: 'https://www.sfogliami.it/fl/289154/5wvxz4kddn8rj49cz6vmj3vvuq1uct',
      },
      {
        label: 'Payhip — Store ufficiale LucArtStudio',
        detail: 'Catalogo digitale completo delle pubblicazioni dell’autore.',
        url: 'https://payhip.com/LucArtStudio',
      },
      {
        label: 'Payhip — «Frequenze Hertziane» (2026 · 120 pp.)',
        detail: 'Edizione applicativa sulle frequenze di risonanza e sul modello 432 Hz.',
        url: 'https://payhip.com/b/jF3KP',
      },
      {
        label: 'Payhip — «Il Metodo del Sincronismo Creativo»',
        detail: 'Manuale metodologico (ed. 2024, 488 pp.).',
        url: 'https://payhip.com/b/5zMOE',
      },
      {
        label: 'Medium — Profilo editoriale ufficiale',
        detail: 'Articoli e saggi di ricerca pubblicati dal Dott. Luca Falace.',
        url: 'https://dottlucafalace.medium.com/',
      },
      {
        label: 'YouTube — Canale ufficiale',
        detail: 'Archivio video, conferenze e documentari storici.',
        url: 'https://youtube.com/@lucafalace.official?si=31nLKkARIibF9kMy',
      },
      {
        label: 'YouTube — Playlist integrale serie documentaria',
        detail: 'Episodi caricati e sezioni storiche della serie storiografica.',
        url: 'https://youtube.com/playlist?list=PLOFb9C3MpC5jjlWe1i6oDD-R8SjvxA4i0H&si=td9x2d_WPTmSwC_z',
      },
      {
        label:
          'YouTube — DALLA MECCANICA QUANTISTICA AL CAMPO UNIFICATO HERTZIANO DI LUCA FALACE (41 puntate in 4 parti)',
        detail:
          'IL DIETRO LE QUINTE DELLA MECCANICA QUANTISTICA — 41 puntate riunite in 4 parti su YouTube.',
        url: 'https://youtube.com/playlist?list=PLZTvrfyVOcI8&si=cm27Xw8jVY9iQCAX',
      },
      {
        label: 'Documentario — Episodio 1 (YouTube)',
        detail: 'Il Dietro le Quinte della Meccanica Quantistica.',
        url: 'https://youtu.be/wve75VzBd9o',
      },
      {
        label: 'Documentario — Episodio 2 (YouTube)',
        detail: 'Il Velo svelato: il Congresso Solvay 1927.',
        url: 'https://youtu.be/Pv7ZOLK-bX4',
      },
      {
        label: 'Rete storica Arts★Star (Ning, 2005–2010)',
        detail: 'Comunità internazionale documentata tra 142.000 e 300.000 iscritti (secondo i diversi censimenti d’archivio).',
      },
      {
        label: 'Sito storico — L’Opera Celeste (Google Sites)',
        detail: 'Pagine d’archivio del progetto culturale avviato nel 2005.',
        url: 'https://sites.google.com/site/loperaceleste/',
      },
      {
        label: 'Sito storico — Arts Star Club (Google Sites)',
        detail: 'Tracciabilità digitale della comunità culturale.',
        url: 'https://sites.google.com/site/artsstarclub/',
      },
      {
        label: 'Centro Culturale — Archivio Webnode',
        detail: 'Portale storico del Centro Culturale Arte e Scienza.',
        url: 'https://lucafalacebooks.webnode.it/cultural-center/',
      },
      {
        label: 'Calaméo — Archive Book',
        detail: 'Pubblicazione digitale storica indicizzata su Calaméo.',
        url: 'https://www.calameo.com/books/00057812c7376744643',
      },
      {
        label: 'Calaméo — Sincronismo Creativo',
        detail: 'Versione sfogliabile d’archivio del trattato sul Sincronismo Creativo.',
        url: 'https://www.calameo.com/read/0000578120e2fcbebbd4b',
      },
      {
        label: 'Portale dimostrativo — Fondazione Arte e Scienza (Altervista)',
        detail: 'Prototipo storico della struttura del portale.',
        url: 'https://fondazioneartescienza.altervista.org',
      },
      {
        label: 'Portale dimostrativo — Fondazione Arti e Scienze (Altervista)',
        detail: 'Secondo prototipo storico collegato alla migrazione del progetto.',
        url: 'https://fondazioneartiscienze.altervista.org',
      },
      {
        label: 'Papale-Papale — Recensione M.I.P. Napoli (16 settembre 2013)',
        detail: 'Articolo dedicato al Museo Internazionale della Pizza Partenopea.',
        url: 'https://papale-papale.it/2013/settembre/16/napoli.html',
      },
      {
        label: 'Blog tecnico — Eco-Tuta Termodinamica (Eco-Suit)',
        detail: 'Documentazione dell’invenzione brevettata nel 2018.',
        url: 'https://eco-suit8thermodynamic.blogspot.com/',
      },
      {
        label: 'Album — M.I.P. Museo Internazionale della Pizza (2013)',
        detail: 'Inaugurazione e pannelli espositivi sul Lungomare di Napoli.',
        url: 'https://goo.gl/photos/PQtrCitZ1B7Q5GQK6',
      },
      {
        label: 'Album — Insegnamento Storia dell’Arte (2005–2016)',
        detail: 'Attività didattiche e lezioni presso istituti superiori.',
        url: 'https://photos.app.goo.gl/9jbzzVrCdzCbgcBx7',
      },
      {
        label: 'Album — Ecomondo Rimini (novembre 2014)',
        detail: 'Cerimonia del Premio Sviluppo Sostenibile.',
        url: 'https://goo.gl/photos/RpfzwhdW9KHoaLrq8',
      },
      {
        label: 'Album — Shark Tank Italia (maggio–giugno 2015)',
        detail: 'Backstage televisivo e presentazione GeniusOm.',
        url: 'https://goo.gl/photos/FqQRHBfCk4UNENFX6',
      },
      {
        label: 'Album — Confindustria / TBIZ (Capri e Salerno 2013–2014)',
        detail: 'Incontri istituzionali e presentazione del prototipo.',
        url: 'https://goo.gl/photos/cZFBLfec16F8Lyjp9',
      },
      {
        label: 'Album — Rassegna stampa 2013–2016',
        detail: 'Articoli e quotidiani (Il Mattino, Roma On Line e testate nazionali).',
        url: 'https://goo.gl/photos/15suYVaQSC7oriEE6',
      },
      {
        label: 'Album — Prototipo simulativo GeniusOm',
        detail: 'Materiali fotografici di studio e progettazione.',
        url: 'https://goo.gl/photos/MGLJi1nzXXQ5RSSv9',
      },
      {
        label: 'Album — Presentazioni e firmacopie (2005–2025)',
        detail: 'Rassegna fotografica delle presentazioni editoriali.',
        url: 'https://photos.app.goo.gl/9mTzCezneAmuFEGs6',
      },
      {
        label: 'Album — Certificati e atti scansionati',
        detail: 'Raccolta integrale delle scansioni documentali.',
        url: 'https://photos.app.goo.gl/FioFV46JyXs2weyr8',
      },
      {
        label: 'Album — Progetto HQ 3D',
        detail: 'Rendering spaziali e studi di allestimento della sede.',
        url: 'https://photos.app.goo.gl/NUAxC45HUXk31Q2W8',
      },
      {
        label: 'Album — Il Manifesto Zero (21 febbraio 2013)',
        detail: 'Documentazione fotografica dell’evento inaugurale.',
        url: 'https://photos.app.goo.gl/ePNW3gMtFdXqZ2bNA',
      },
      {
        label: 'San Severo al Pendino (2013) — Album 1: Archivio Generale',
        detail: 'Raccolta generale della mostra personale.',
        url: 'https://photos.app.goo.gl/6g5imkSWHcBqQGtr9',
      },
      {
        label: 'San Severo al Pendino (2013) — Album 2: Prospettiva B',
        detail: 'Opere astratte e figurative in allestimento.',
        url: 'https://photos.app.goo.gl/HVbeF4TxViCpczV77',
      },
      {
        label: 'San Severo al Pendino (2013) — Album 3: Prospettiva C',
        detail: 'Dettagli pittorici e vedute panoramiche della chiesa.',
        url: 'https://photos.app.goo.gl/PDD7AERXQfHVwzkZ6',
      },
      {
        label: 'San Severo al Pendino (2013) — Album 4: Backstage',
        detail: 'Allestimento e preparazione dello spazio espositivo.',
        url: 'https://photos.app.goo.gl/eXFc195fezg8NN85A',
      },
      {
        label: 'San Severo al Pendino (2013) — Album 5: Ritratti e Autore',
        detail: 'Presenza dell’autore e incontri con pubblico e stampa.',
        url: 'https://photos.app.goo.gl/gLDpAhDg3EvvfFjy9',
      },
      {
        label: 'San Severo al Pendino (2013) — Album 6: Sintesi e Mosaici',
        detail: 'Composizioni multi-immagine riassuntive della mostra.',
        url: 'https://goo.gl/photos/qDzS8gEfQa6YGPZj7',
      },
      {
        label: 'Album TV/Premi — RAI 2 I Fatti Vostri (2017)',
        detail: 'Servizio fotografico e documentale della partecipazione.',
        url: 'https://photos.app.goo.gl/26fEASFjDBBtGLJx5',
      },
      {
        label: 'Album TV/Premi — Italia 1 Shark Tank (2015)',
        detail: 'Documentazione fotografica della puntata.',
        url: 'https://photos.app.goo.gl/sqYuAuEjVBasPG436',
      },
      {
        label: 'Album TV/Premi — Premio Ecomondo (2014)',
        detail: 'Premiazione e attestazioni fotografiche.',
        url: 'https://photos.app.goo.gl/LxV1wkhKHcQp2qCU9',
      },
      {
        label: 'Album TV/Premi — Intervista Unione Industriali (2013)',
        detail: 'Documentazione istituzionale e presentazione.',
        url: 'https://photos.app.goo.gl/Vt5mJctaZbYGTQaYA',
      },
    ],
  },
  {
    id: 'dossier-musica-lhcb',
    title: 'Dossier Pre-Atto (498 pp.), Musica & Sintonia Hertziana, Nota LHCb',
    volumeRef: 'Archivio Integrale · Vol. 1 & Vol. 4',
    intro:
      'Sintesi strutturale del Dossier Pre-Atto 2005–2025, del repertorio discografico tutelato e della nota analitica depositata nel 2026.',
    logoHint: 'Zenodo CERN SIAE',
    items: [
      {
        label: 'Struttura del Dossier Pre-Atto (498 pagine · 5 volumi)',
        detail:
          'Vol. I (pp. 5–176: statuto, didattica e autofinanziamento) · Vol. II (pp. 177–188: sede virtuale 3D) · Vol. III (pp. 189–271: manifesto 40 corsi) · Vol. IV (pp. 272–323: carteggio storico Ning) · Vol. V (pp. 324–498: Campo Unificato e S = φ(f)).',
      },
      {
        label: 'Album «Feeling Love» (12 dicembre 2018)',
        detail: '10 brani, durata complessiva 28 minuti · distribuzione TuneCore / Apple Music.',
      },
      {
        label: 'Album «LUCAS» (8 gennaio 2019)',
        detail: '10 brani, durata complessiva 36 minuti · distribuzione TuneCore / Apple Music.',
      },
      {
        label: '40 composizioni tutelate e frequenze portanti',
        detail:
          'Produzione registrata su piattaforme di distribuzione e copyright USA. Frequenze portanti dell’armonizzatore: 432 Hz, 528 Hz, 396 Hz, 7.83 Hz (risonanza Schumann binaurale) e 1.5 Hz (Delta binaurale).',
      },
      {
        label: 'Nota analitica LHCb — Barione Ξcc⁺ (2026)',
        detail:
          'Documento di risposta analitica Falace_Xicc_v3_2026 dedicato all’interpretazione armonica del barione doppiamente charmato Ξcc⁺.',
      },
    ],
  },
  {
    id: 'patrimonio-lucio-paolo',
    title: 'Patrimonio Familiare — Lucio Falace & Paolo Falace',
    volumeRef: 'Archivio Integrale · Vol. 2–4',
    intro:
      'Fonti brevettuali, editoriali, teatrali e audiovisive relative all’asse scientifico di Lucio Falace e al percorso artistico di Paolo Falace, unitamente alla filiera storica dell’Aero-Massaggiatore / Prokaire e Deconet Electronics Srl (1993).',
    logoHint: 'UIBM WIPO RAI 1 Mediaset',
    items: [
      {
        label: 'Lucio Falace — Corpus di 46 brevetti internazionali (WIPO)',
        detail:
          'Fondatore della United Light Electronics Ltd e insignito del Premio Galileo Ferraris. Inventore progettista elettronico (illuminotecnica e risparmio energetico).',
        url: 'https://patentscope.wipo.int/',
      },
      {
        label: 'Lucio Falace — RAI 1 «I Cervelloni» (1995)',
        detail: 'Album fotografico e documentale della vittoria televisiva nazionale.',
        url: 'https://photos.app.goo.gl/JRggC8jMV85k2vTy5',
      },
      {
        label: 'Lucio Falace — Mediaset Canale 5 (1995)',
        detail: 'Album della dimostrazione scientifica televisiva nazionale.',
        url: 'https://photos.app.goo.gl/iLXAYKStjY1z978s9',
      },
      {
        label: 'Lucio Falace — Archivio storico generale (1995)',
        detail: 'Raccolta fotografica di brevetti, prototipi e presenze televisive.',
        url: 'https://photos.app.goo.gl/SmSSynoJ1RS7DMHA8',
      },
      {
        label: 'Aero-Massaggiatore / Prokaire — Anteriorità ed edizione',
        detail:
          'Prima descrizione in «L’Opera Celeste» (O.R.O. Edizioni, 30 settembre 2005, pp. 372–373, Nota 59); verbale UIBM NA2004A000063 (11 novembre 2004); brevetto internazionale WO2006051414A1 (intestato formalmente a madre e sorella per rispetto filiale verso Lucio Falace). Precedente collaborazione di design industriale con Deconet Electronics Srl (1993).',
        url: 'https://www.youtube.com/user/PROKAIREspa/',
      },
      {
        label: 'The Air Therapy (2010) — Video, Blog ed E-book',
        detail: 'Video dimostrativo (youtu.be/nxJERPh7pds), documentazione blog Prokaire e volume su Amazon.',
        url: 'https://youtu.be/nxJERPh7pds',
      },
      {
        label: 'Prokaire — Archivio Blog storico',
        detail: 'Raccolta editoriale e magazine Prokaire.',
        url: 'http://prokaire.blogspot.it/',
      },
      {
        label: 'The Air Therapy — E-book (56 pagine, 2010)',
        detail: 'Scheda editoriale del volume dedicato alla terapia dell’aria.',
        url: 'http://amzn.eu/gwDPFaq',
      },
      {
        label: 'Prokaire S.p.A. — Pagina storica (Aero-Massaggiatore)',
        detail: 'Riferimento storico alla distribuzione commerciale dell’Aero-Massaggiatore con marchio Prokaire / Promoitalia S.p.A. (Volume 6, Sezioni 81, 84 e 120).',
        url: 'https://www.facebook.com/Prokaire-Spa-129352863361',
      },
      {
        label: 'Sincronismo Creativo — Il Metodo del Sincronismo (2024, Amazon)',
        detail: 'Scheda editoriale del volume indicata nelle integrazioni del Portale 4 (Volume 6, Sezione 120).',
        url: 'https://www.amazon.it/dp/B0D5NFRW9D',
      },
      {
        label: 'Paolo Falace — Archivio fotografico storico (1954–1994)',
        detail: 'Ritratti di scena, teatri stabili e documentazione televisiva Rai.',
        url: 'https://photos.app.goo.gl/bQxrQ4CKMyvjfS8p8',
      },
      {
        label: 'Paolo Falace — Teche Rai 1966–1967',
        detail: 'Prosa televisiva Rai (stagione 1966–1967 e Tovaritch, 17 maggio 1967).',
        url: 'https://www.teche.rai.it/teatro-1966-1967/',
      },
      {
        label: 'Paolo Falace — Teche Rai 1968–1969',
        detail: 'Incidente a Vichy (di Arthur Miller), ruolo del Poliziotto.',
        url: 'https://www.teche.rai.it/teatro-1968-1969/',
      },
      {
        label: 'Paolo Falace — Teche Rai 1978–1979',
        detail: 'Pluto di Aristofane (trasmesso il 28 luglio 1978), ruolo protagonista di Pluto.',
        url: 'https://www.teche.rai.it/teatro-1978-1979/',
      },
      {
        label: 'Paolo Falace — Teche Rai 1981',
        detail: 'La tempesta di William Shakespeare, ruolo di Trinculo.',
        url: 'https://www.teche.rai.it/teatro-1981-1981/',
      },
      {
        label: 'Paolo Falace — Teche Rai 1983–1984',
        detail: 'Stagione di prosa televisiva Rai 1983–1984 (incluso L’avaro di Molière). Ultima grande apparizione teatrale: INDA Siracusa 1994, «Gli Acarnesi» di Aristofane (ruolo di Teoro).',
        url: 'https://www.teche.rai.it/teatro-1983-1984/',
      },
    ],
  },
];

