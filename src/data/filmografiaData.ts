export interface FilmografiaLinkItem {
  label: string;
  caption?: string;
  href?: string;
  internalSection?: 'galleria' | 'origini' | 'fonti';
  external?: boolean;
}

export interface FilmografiaVideoItem {
  num: number;
  title: string;
  mediaCaption: string;
  subtitle?: string;
  description?: string;
  primaryVideoUrl?: string;
  primaryVideoLabel?: string;
  youtubeId?: string;
  coverImage?: string;
  coverContain?: boolean;
  relatedLinks: FilmografiaLinkItem[];
}

export const FILMOGRAFIA_INTRO_TEXT =
  "Documentazione Video del Dott. Luca Falace, in ordine di importanza: primo il Premio Sviluppo Sostenibile Ecomondo 2014 con adesione del Presidente della Repubblica Italiana, poi Mediaset Italia 1 prima serata vincitore 250K, poi RAI 2 rete nazionale con Giancarlo Magalli, presentazione del meccanismo interno dell'invenzione GeniusOm compattatore. A seguire i video GeniusOm e Unione Industriali in ordine di datazione, l'Opera Omnia, la mostra personale, il brevetto donato al Movimento Europeo, l'Eco-Tuta Termodinamica, i 41 manoscritti, il padre Lucio Falace a Mediaset Canale 5 (Maurizio Costanzo Show, 1995) e su RAI 1 (I Cervelloni, 1995, prima serata · 1° premio, con Paolo Bonolis e Antonella Clerici — prima lampada a risparmio energetico al mondo). La prima intervista sul Sincronismo Creativo e la Pareidolia su rete nazionale in diretta televisiva RAI 2 è del 1997, a Uno Mattina: da qui la ricerca dal 1997 ad oggi.";

export const FILMOGRAFIA_INTRO_LINKS: FilmografiaLinkItem[] = [
  {
    label: 'Galleria fotografica Archivio Documentazione — pagina interna',
    internalSection: 'galleria',
    external: false,
  },
  {
    label: 'Foto principali di premi e media nazionali',
    href: 'https://photos.app.goo.gl/LxV1wkhKHcQp2qCU9',
    external: true,
  },
  {
    label: '1997 RAI 2 Uno Mattina — Prima intervista sul Sincronismo Creativo e la Pareidolia',
    href: 'https://photos.app.goo.gl/gRRqkyarr2oSniN56',
    external: true,
  },
  {
    label: '1995 Mediaset Canale 5 — Maurizio Costanzo Show (Lucio Falace, padre)',
    href: 'https://photos.app.goo.gl/iLXAYKStjY1z978s9',
    external: true,
  },
  {
    label:
      '1995 RAI 1 — I Cervelloni (Lucio Falace, padre · prima serata · 1° premio, con Paolo Bonolis e Antonella Clerici)',
    href: 'https://photos.app.goo.gl/JRggC8jMV85k2vTy5',
    external: true,
  },
  {
    label:
      'Galleria fotografica — foto di scena dello zio paterno Paolo Falace (filmografia 1963–1994)',
    href: 'https://photos.app.goo.gl/bQxrQ4CKMyvjfS8p8',
    external: true,
  },
  {
    label: 'Paolo Falace foto di scena — con Marlon Brando, filmografia 1963–1994',
    href: 'https://it.wikipedia.org/wiki/Paolo_Falace',
    external: true,
  },
  {
    label: 'Copertine album per genere — 40 composizioni musicali, editori USA americani',
    href: 'https://fondazione-falace-1090621905770.europe-west2.run.app/',
    external: true,
  },
  {
    label: 'Documentazione Video',
    href: 'https://lucafalace.altervista.org/documentazione-video/',
    external: true,
  },
];

export const FILMOGRAFIA_VIDEOS: FilmografiaVideoItem[] = [
  {
    num: 1,
    title:
      'Luca Falace GeniusOm | Premio Sviluppo Sostenibile 2014 | Adesione del Presidente della Repubblica Italiana',
    mediaCaption:
      'Premiazione Ecomondo 2014: Luca Falace con la targa del Premio Sviluppo Sostenibile, scritta ECOMONDO',
    subtitle: 'ECOMONDO',
    description:
      'Premiazione Ecomondo 2014: Luca Falace con la targa del Premio Sviluppo Sostenibile, scritta ECOMONDO.',
    youtubeId: '852zPCe80lA',
    coverImage: '/assets/covers/cover_09.jpg',
    primaryVideoUrl: 'https://youtu.be/852zPCe80lA',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        caption: 'Foto del premio — Ecomondo 2014',
        label:
          'Luca Falace | GeniusOm | Premio Presidente della Repubblica Italiana | Ecomondo | 2014',
        href: 'https://photos.app.goo.gl/LxV1wkhKHcQp2qCU9',
        external: true,
      },
      {
        caption: "Foto di copertina dell'album",
        label: 'Invenzione e brevetto GeniusOm di Luca Falace — stampa e quotidiani',
        href: 'https://photos.app.goo.gl/vSAZhV2zQCw5C5Hx6',
        external: true,
      },
      {
        caption: 'Premio Ecomondo 2014: Luca Falace premiato per GeniusOm',
        label: 'Intervista TV dopo la premiazione Ecomondo 2014',
        href: 'https://youtu.be/852zPCe80lA',
        external: true,
      },
      {
        caption:
          'Il Giornale dei Misteri, copertina della rivista: stampa, articoli e quotidiani 2014',
        label: 'Stampa articoli quotidiani 2014 — Premi Stampa Interviste & Quotidiani',
        href: 'https://photos.app.goo.gl/vSAZhV2zQCw5C5Hx6',
        external: true,
      },
    ],
  },
  {
    num: 2,
    title: 'Luca Falace GeniusOm | Shark Tank | Italia1 Mediaset | 04 Giugno 2015',
    mediaCaption:
      'Shark Tank Italia: affare concluso, 250.000 euro per il 70%, grafica in onda',
    subtitle: 'Mediaset Italia 1 prima serata vincitore 250K',
    description:
      'Shark Tank Italia: affare concluso, 250.000 euro per il 70%, grafica in onda.',
    coverImage: '/assets/shark-tank/st_10.jpg',
    primaryVideoUrl: 'https://vimeo.com/142657692',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        label:
          'Wikipedia — Shark Tank Italia, terza puntata: Luca Falace, GeniusOm, 250.000€ per il 70% con Fabio Cannavale',
        href: 'https://it.wikipedia.org/wiki/Shark_Tank_Italia',
        external: true,
      },
      {
        caption:
          'Trasmissione Shark Tank, Luca Falace vincitore 250K, prima serata Italia 1 Mediaset, 4 giugno 2015',
        label:
          'Galleria fotografica trasmissione Shark Tank 250K — Luca Falace vincitore prima serata Italia 1 Mediaset',
        href: 'https://photos.app.goo.gl/sqYuAuEjVBasPG436',
        external: true,
      },
      {
        caption:
          'Foto di scena Shark Tank, Mediaset Italia 1, 4 giugno 2015: Luca Falace presenta GeniusOm',
        label: 'Galleria fotografica foto di scena trasmissione Shark Tank',
        href: 'https://www.facebook.com/SharkTankIT/photos/a.868448579879400/948800851844172/?type=3',
        external: true,
      },
      {
        caption: "Foto di copertina dell'album",
        label: 'Foto di scena Shark Tank Mediaset',
        href: 'https://www.facebook.com/SharkTankIT/photos/a.868448579879400/948806345176956/?type=3',
        external: true,
      },
      {
        caption: "Foto di copertina dell'album",
        label:
          'Galleria dettagliata Shark Tank — Mediaset Italia 1, prima serata, vincitore 250K, 2015',
        href: 'https://photos.app.goo.gl/sqYuAuEjVBasPG436',
        external: true,
      },
      {
        caption: "Foto di copertina dell'album",
        label:
          'Foto — Mediaset Italia 1 Shark Tank 2015 · Luca Falace | GeniusOm | Mediaset Italia 1 | Shark Tank | 2015',
        href: 'https://photos.app.goo.gl/sqYuAuEjVBasPG436',
        external: true,
      },
    ],
  },
  {
    num: 3,
    title:
      'LUCA FALACE E IL CONDUTTORE DI I FATTI VOSTRI, GENIUSOM, UFFICIO BREVETTI RAI 2, 11 Aprile 2017',
    mediaCaption:
      "RAI 2, I Fatti Vostri con Giancarlo Magalli, 11 aprile 2017: Luca Falace in studio con GeniusOm, scritta dell'evento sotto la foto",
    subtitle:
      '«I FATTI VOSTRI» RAI 2, 2017 · Rete nazionale, presentazione meccanismo interno invenzione GeniusOm compattatore, Giancarlo Magalli',
    description:
      'RAI 2, Luca Falace, GeniusOm. Television program "The Facts Your" Giancarlo Magalli RAI 2, Tuesday, April 11, 2017. Luca Falace and Giancarlo Magalli, GeniusOm, Patent Office Rai 2. Global Solution to the origin of the urban waste problem. GeniusOm: mechanism of the machine Prototype for Simulation Invention | Patent Luca Falace — TRASMISSIONE.',
    youtubeId: '5I6XjX6t96g',
    coverImage: '/assets/filmografia-covers/v03_rai2_5I6XjX6t96g.jpg',
    primaryVideoUrl: 'https://youtu.be/5I6XjX6t96g',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        caption: "Foto di copertina dell'album",
        label: 'Foto di scena RAI 2',
        href: 'https://photos.app.goo.gl/TG2F9VzxKwyU9ZMk9',
        external: true,
      },
      {
        caption:
          'Luca Falace RAI 2 GeniusOm, foto in studio a I Fatti Vostri con Giancarlo Magalli, 11 aprile 2017',
        label: 'Foto in studio RAI 2 GeniusOm · Luca Falace RAI 2 GeniusOm — foto in studio',
        href: 'https://photos.app.goo.gl/JAV7cfGYw83RpvGG8',
        external: true,
      },
      {
        caption: "Foto di copertina dell'album",
        label:
          'Foto trasmissione RAI 2 — 11 aprile 2017 · RAI 2 — Luca Falace, GeniusOm, Giancarlo Magalli, I Fatti Vostri, 11 aprile 2017',
        href: 'https://photos.app.goo.gl/26fEASFjDBBtGLJx5',
        external: true,
      },
      {
        caption:
          "RAI 2, I Fatti Vostri con Giancarlo Magalli, 11 aprile 2017: Luca Falace in studio con GeniusOm, scritta dell'evento sotto la foto",
        label:
          'Video trasmissione RAI 2 — Luca Falace e Giancarlo Magalli, GeniusOm, Ufficio Brevetti RAI 2',
        href: 'https://youtu.be/5I6XjX6t96g',
        external: true,
      },
    ],
  },
  {
    num: 4,
    title: 'Luca Falace Geniusom Unione Industriali, Capri per Napoli, 18 Ottobre 2013',
    mediaCaption: 'Unione Industriali, Capri 2013: Luca Falace relatore',
    youtubeId: 'S7sdoQ3s_is',
    coverImage: '/assets/filmografia-covers/v04_unione_S7sdoQ3s_is.jpg',
    primaryVideoUrl: 'https://youtu.be/S7sdoQ3s_is',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        label: 'Intervista istituzionale Unione Industriali — archivio fotografico',
        href: 'https://photos.app.goo.gl/Vt5mJctaZbYGTQaYA',
        external: true,
      },
    ],
  },
  {
    num: 5,
    title: 'Luca Falace Geniusom Radio CRC, Intervista Radiofonica, 2013',
    mediaCaption:
      "Radio CRC Targato Italia, 2013: intervista radiofonica, Luca Falace spiega l'invenzione GeniusOm",
    description:
      "2013 — Intervista radiofonica invenzione Radio CRC Targato Italia, Luca Falace spiega l'invenzione.",
    youtubeId: 'bynsDcKX67w',
    coverImage: '/assets/event-covers/yt_16_radio_crc.jpg',
    coverContain: true,
    primaryVideoUrl: 'https://youtu.be/bynsDcKX67w',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        caption: "Foto di copertina dell'album",
        label:
          "Intervista radiofonica invenzione Radio CRC Targato Italia — Luca Falace spiega l'invenzione, 2013",
        href: 'https://youtu.be/bynsDcKX67w',
        external: true,
      },
    ],
  },
  {
    num: 6,
    title:
      'Luca Falace Geniusom Confindustria, Ottavo Premio Best Practices, 12 Giugno 2014',
    mediaCaption: 'Premio Best Practices Confindustria 2014, Luca Falace relatore',
    youtubeId: '2UI1tqpVlb0',
    coverImage: '/assets/covers/cover_03.jpg',
    primaryVideoUrl: 'https://youtu.be/2UI1tqpVlb0',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 7,
    title:
      'LUCA FALACE MEDIASET — Luca Falace, GeniusOm, SHARK TANK ITALIA 1, 2015 — VIDEO TELEVISIVO',
    mediaCaption:
      "Shark Tank Mediaset Italia 1, 4 giugno 2015: Luca Falace presenta GeniusOm, scritta dell'evento sotto la foto",
    subtitle: 'Altri Video',
    coverImage: '/assets/covers/cover_10.jpg',
    primaryVideoUrl: 'https://vimeo.com/142657692',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 8,
    title: 'Documentario su GeniusOm',
    mediaCaption:
      'Copertina estratta dal video ufficiale su Vimeo: «Evolution of GeniusOm — Documentario»',
    coverImage: '/assets/filmografia-covers/v08_doc_geniusom_286688428.jpg',
    primaryVideoUrl: 'https://vimeo.com/286688428',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 9,
    title:
      'GeniusOm: prototype for Simulation. Invention and Patent by Luca Falace 2017',
    mediaCaption:
      'GeniusOm, il compattatore in dettaglio: tavola con il sottopancia Luca Falace GeniusOm',
    youtubeId: '5GL5KUtK8tY',
    coverImage: '/assets/event-covers/yt_19_prototipo_geniusom.jpg',
    primaryVideoUrl: 'https://youtu.be/5GL5KUtK8tY',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        label: 'Mechanism of the Machine — video tecnico YouTube',
        href: 'https://youtu.be/70oX2drjXOM',
        external: true,
      },
    ],
  },
  {
    num: 10,
    title: 'Luca Falace OperaOmnia 1997-2013',
    mediaCaption: 'Copertina estratta dal video ufficiale «Luca Falace OperaOmnia 1997–2013»',
    subtitle: 'Opera Omnia 2013',
    youtubeId: 'xw8U0jplruo',
    coverImage: '/assets/filmografia-covers/v10_operaomnia2013_xw8U0jplruo.jpg',
    primaryVideoUrl: 'https://youtu.be/xw8U0jplruo',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 11,
    title: 'Mostra personale Sincronismo Creativo Arte e Letteratura',
    mediaCaption:
      "Copertina estratta dall'album ufficiale «Mostra Personale 2013 Sul Sincronismo Creativo»",
    description:
      '4 maggio 2014 — Mostra sul Sincronismo Creativo interattiva, arte scienza e sincronicità.',
    coverImage: '/assets/filmografia-covers/v11_mostra2013.jpg',
    coverContain: true,
    primaryVideoUrl: 'https://photos.app.goo.gl/6g5imkSWHcBqQGtr9',
    primaryVideoLabel: 'Apri il video / galleria',
    relatedLinks: [
      {
        caption: "Foto di copertina dell'album",
        label:
          'Mostra sul Sincronismo Creativo interattiva arte scienza e sincronicità — 4 maggio 2014',
        href: 'https://photos.app.goo.gl/1a337o2F3HvyPHdk6',
        external: true,
      },
      {
        caption: 'San Severo al Pendino, Napoli 2013 — 828 fotografie documentate',
        label: 'Archivio fotografico completo San Severo al Pendino',
        href: 'https://photos.app.goo.gl/6g5imkSWHcBqQGtr9',
        external: true,
      },
      {
        caption: 'Panoramiche dell’architettura sacra e dettagli delle opere (185 foto)',
        label: 'Album panoramico San Severo al Pendino',
        href: 'https://photos.app.goo.gl/PDD7AERXQfHVwzkZ6',
        external: true,
      },
    ],
  },
  {
    num: 12,
    title: 'Luca Falace OperaOmnia 2005-2015',
    mediaCaption: 'Copertina estratta dal video ufficiale «Luca Falace OperaOmnia 2005–2015»',
    subtitle: 'Opera Omnia 2016',
    youtubeId: 'DXVj_5ikos4',
    coverImage: '/assets/filmografia-covers/v12_operaomnia2015_DXVj_5ikos4.jpg',
    primaryVideoUrl: 'https://youtu.be/DXVj_5ikos4',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 13,
    title: 'Video brevetto donato al Movimento Europeo',
    mediaCaption:
      'Copertina estratta dal video ufficiale YouTube: «Eco-Suit-8 — Eco-Tuta Termodinamica»',
    youtubeId: 'yk8HTx_A0t8',
    coverImage: '/assets/filmografia-covers/v13_brevetto_yk8HTx_A0t8.jpg',
    primaryVideoUrl: 'https://youtu.be/yk8HTx_A0t8',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 14,
    title: 'Eco-Tuta Termodinamica — brevetto donato al Movimento Europeo',
    mediaCaption:
      "Copertina: Luca Falace, Invenzione per difendersi dal Coronavirus COVID-19, donazione brevetto per fini umanitari — Eco-Tuta Termodinamica donata al Movimento Europeo Italia, marzo 2020",
    coverImage: '/assets/aistudio/Screenshot_20261226_165304_Google_Play_Store_5932d447.jpg',
    coverContain: true,
    youtubeId: 'yk8HTx_A0t8',
    primaryVideoUrl: 'https://youtu.be/yk8HTx_A0t8',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        label: 'Movimento Europeo Italia — Newsletter n. 7/2020 (16 marzo 2020)',
        href: 'https://movimentoeuropeo.it/component/content/article/9-uncategorised/948-newsletter-n-7-2020-coronavirus-necessaria-e-urgente-una-risposta-europea',
        external: true,
      },
      {
        label: 'Informazione.it — Donazione brevetto per fini umanitari (18 marzo 2020)',
        href: 'https://www.informazione.it/c/B9FB350F-140D-443D-BFB6-25CE69B7EF2F/MOVIMENTO-EUROPEO-ITALIA-INVENZIONE-DI-LUCA-FALACE-PER-DIFENDERSI-DAL-COVID19-DONAZIONE-BREVETTO-PER-FINI-UMANITARI',
        external: true,
      },
      {
        label: 'Google Play Books — Invenzione per difendersi dal Coronavirus COVID-19',
        href: 'https://play.google.com/store/books/details/Luca_Falace_INVENZIONE_PER_DIFENDERSI_DAL_CORONAVI?id=S8LVDwAAQBAJ',
        external: true,
      },
      {
        label: 'Blog ufficiale Eco-Tuta Termodinamica',
        href: 'https://eco-suit8thermodynamic.blogspot.com/',
        external: true,
      },
    ],
  },
  {
    num: 15,
    title: 'I 41 manoscritti di Luca Falace',
    mediaCaption:
      "Copertina: Manoscritto di Storia dell'Arte dal 1400 al 1700, volume scritto a mano, 406 pagine (esempio dei 41 manoscritti, oltre 10.000 pagine scritte a mano)",
    subtitle: 'Oltre 10.000 pagine manoscritte',
    description:
      "Dei 41 manoscritti — estratti dei codici: 1. Codice invenzioni, 2. Codice scientifico, 3. Codice mitologico, 4. Codice esoterico e 5. Codice dell'arte, album fotografici del 25 marzo 2009.",
    coverImage: '/assets/aistudio/1-copertina-manoscritto-2-960x1393_8432db7e.jpg',
    coverContain: true,
    youtubeId: 'Uev9TsM7dV4',
    primaryVideoUrl: 'https://youtu.be/Uev9TsM7dV4',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        caption: 'Album 25 marzo 2009 · 6 fotografie',
        label: 'Estratti dei codici — 1. Codice invenzioni',
        href: 'https://photos.app.goo.gl/5oWgXyymqLsmLKPy8',
        external: true,
      },
      {
        caption: 'Album 25 marzo 2009 · 5 fotografie',
        label: 'Estratti dei codici — 2. Codice scientifico',
        href: 'https://photos.app.goo.gl/h3fxxmyXj4WiJahg1',
        external: true,
      },
      {
        caption: 'Album 25 marzo 2009 · 8 fotografie',
        label: 'Estratti dei codici — 3. Codice mitologico',
        href: 'https://photos.app.goo.gl/udzXM3zFqQZ5fBmaA',
        external: true,
      },
      {
        caption: 'Album 25 marzo 2009 · 9 fotografie',
        label: 'Estratti dei codici — 4. Codice esoterico',
        href: 'https://photos.app.goo.gl/uldyqAt0uYeat4U62',
        external: true,
      },
      {
        caption: 'Album 25 marzo 2009 · 11 fotografie',
        label: "Estratti dei codici — 5. Codice dell'arte",
        href: 'https://photos.app.goo.gl/clsjLBv7z6Aujuhs2',
        external: true,
      },
    ],
  },
  {
    num: 16,
    title: 'Lucio Falace — Mediaset Canale 5, Maurizio Costanzo Show (1995)',
    subtitle:
      'Dimostrazione scientifica nazionale — prima lampada a risparmio energetico al mondo',
    mediaCaption:
      'Lucio Falace (padre), Mediaset Canale 5, Maurizio Costanzo Show, 1995',
    description:
      'Presentazione televisiva nazionale del padre Lucio Falace al Maurizio Costanzo Show (Mediaset Canale 5, 1995) della prima lampada a risparmio energetico al mondo, parte di un patrimonio di 46 depositi brevettuali internazionali WIPO. Luca Falace lo affianca nelle trattative e nelle partecipazioni televisive. Il percorso televisivo del 1995 prosegue nella scheda successiva n. 17 con la vittoria del 1° premio in prima serata su RAI 1 (I Cervelloni, con Paolo Bonolis e Antonella Clerici).',
    coverImage: '/assets/lucio/lucio_01.jpg',
    primaryVideoUrl: 'https://photos.app.goo.gl/iLXAYKStjY1z978s9',
    primaryVideoLabel: 'Apri il video (Mediaset Canale 5, 1995)',
    relatedLinks: [
      {
        caption:
          'Scheda successiva n. 17 — Lucio Falace, RAI 1, I Cervelloni (1995, prima serata · 1° premio)',
        label:
          'Video del padre Lucio Falace — RAI 1, I Cervelloni (1995, 1° premio con Paolo Bonolis e Antonella Clerici)',
        href: 'https://photos.app.goo.gl/JRggC8jMV85k2vTy5',
        external: true,
      },
      {
        caption: "Foto di copertina dell'album",
        label:
          'Galleria fotografica del padre Lucio Falace — Maurizio Costanzo Show (Mediaset Canale 5) e I Cervelloni (RAI 1)',
        href: 'https://photos.app.goo.gl/SmSSynoJ1RS7DMHA8',
        external: true,
      },
      {
        caption: 'Lucio Falace, RAI 1 e Mediaset Canale 5, 1995, con Luca Falace al suo fianco',
        label: 'Documentazione PDF Lucio e Paolo Falace sul Portale Archivio Storico',
        href: 'https://fondazione-falace-1090621905770.europe-west2.run.app/',
        external: true,
      },
    ],
  },
  {
    num: 17,
    title: 'Lucio Falace — RAI 1, I Cervelloni (1995, prima serata · 1° premio)',
    subtitle:
      'Con Paolo Bonolis e Antonella Clerici — prima lampada a risparmio energetico al mondo',
    mediaCaption:
      'Lucio Falace (padre), RAI 1, I Cervelloni (1995) — 1° premio in prima serata',
    description:
      'Conquista del 1° premio in prima serata su rete nazionale RAI 1 al programma «I Cervelloni» (1995), condotto da Paolo Bonolis e Antonella Clerici, con la dimostrazione della prima lampada a risparmio energetico al mondo ideata dal padre Lucio Falace. Luca Falace lo ha affiancato durante le trattative industriali e le trasmissioni televisive. Vedere anche la scheda precedente n. 16 (Mediaset Canale 5, Maurizio Costanzo Show, 1995).',
    coverImage: '/assets/lucio/lucio_22.jpg',
    primaryVideoUrl: 'https://photos.app.goo.gl/JRggC8jMV85k2vTy5',
    primaryVideoLabel: 'Apri il video (RAI 1, 1° premio 1995)',
    relatedLinks: [
      {
        caption:
          'Scheda precedente n. 16 — Lucio Falace, Mediaset Canale 5, Maurizio Costanzo Show (1995)',
        label: 'Video del padre Lucio Falace — Mediaset Canale 5, Maurizio Costanzo Show (1995)',
        href: 'https://photos.app.goo.gl/iLXAYKStjY1z978s9',
        external: true,
      },
      {
        caption: "Foto di copertina dell'album",
        label:
          'Galleria fotografica del padre Lucio Falace — Maurizio Costanzo Show (Mediaset Canale 5) e I Cervelloni (RAI 1)',
        href: 'https://photos.app.goo.gl/SmSSynoJ1RS7DMHA8',
        external: true,
      },
      {
        caption: 'Lucio Falace, RAI 1 e Mediaset Canale 5, 1995, con Luca Falace al suo fianco',
        label: 'Documentazione PDF Lucio e Paolo Falace sul Portale Archivio Storico',
        href: 'https://fondazione-falace-1090621905770.europe-west2.run.app/',
        external: true,
      },
    ],
  },
  {
    num: 18,
    title:
      'DALLA MECCANICA QUANTISTICA AL CAMPO UNIFICATO HERTZIANO DI LUCA FALACE',
    subtitle: 'IL DIETRO LE QUINTE DELLA MECCANICA QUANTISTICA',
    mediaCaption:
      'Copertina della playlist YouTube: 41 puntate riunite in 4 parti su YouTube',
    description:
      '41 puntate riunite in 4 parti su YouTube. Serie documentaria «DALLA MECCANICA QUANTISTICA AL CAMPO UNIFICATO HERTZIANO DI LUCA FALACE» — «IL DIETRO LE QUINTE DELLA MECCANICA QUANTISTICA».',
    coverImage: '/assets/aistudio/Screenshot_20261228_030105_YouTube_14ef2e12.jpg',
    primaryVideoUrl:
      'https://youtube.com/playlist?list=PLZTvrfyVOcI8&si=cm27Xw8jVY9iQCAX',
    primaryVideoLabel: 'Apri la playlist YouTube (4 parti · 41 puntate)',
    relatedLinks: [
      {
        label: 'Playlist integrale YouTube — 41 puntate riunite in 4 parti',
        href: 'https://youtube.com/playlist?list=PLZTvrfyVOcI8&si=cm27Xw8jVY9iQCAX',
        external: true,
      },
    ],
  },
];
