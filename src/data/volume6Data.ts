/**
 * Integrazioni documentali tratte dal Volume 6 dell'Archivio Integrale dei Portali 1, 2 e 4
 * (Sezioni 80–120). Contiene esclusivamente gli elementi effettivamente mancanti nel portale
 * rispetto ai dati già consolidati, preservando i nominativi reali e il registro accademico.
 */

export interface ManifestoIntegrityPrinciple {
  readonly title: string;
  readonly description: string;
}

export interface ManifestoSection {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly paragraphs: readonly string[];
}

export const VOLUME6_MANIFESTO_NUOVA_FONDAZIONE = {
  eyebrow: 'Archivio Integrale · Volume 6 · Sezione 112 (pp. 46–47)',
  title: 'Manifesto dottrinale della Nuova Fondazione Falace',
  subtitle: 'Statuto sovrano, fondazione classica di stampo conservativo e principi di integrità',
  sections: [
    {
      id: 'fondazione-classica',
      number: '1',
      title: 'Il posizionamento istituzionale della Fondazione classica',
      paragraphs: [
        'La Nuova e futura Fondazione Falace (Fondazione delle Attività Intellettive Creative), ideata e strutturata dal Dott. Luca Falace, nasce e si sviluppa sul modello ortodosso della Fondazione classica di stampo conservativo, in virtù della specializzazione accademica del fondatore in Conservazione dei Beni Culturali.',
        'La Fondazione classica è, per definizione dottrinale e giuridica originaria, un ente istituzionale sovrano il cui patrimonio è stabilmente ed esclusivamente vincolato a uno scopo ideale di rilievo sociale, scientifico e culturale. Essa si colloca strutturalmente al di fuori del sistema economico concorrenziale e delle logiche di mercato capitalistiche: questa extraterritorialità economica costituisce condizione essenziale per preservare l’indipendenza dell’ente nel lungo termine.',
      ],
    },
    {
      id: 'rifiuto-ets-runts',
      number: '2',
      title: 'L’indipendenza strutturale: rifiuto delle logiche «ETS» e del sistema «RUNTS»',
      paragraphs: [
        'La Nuova e futura Fondazione Falace riafferma con fermezza la propria estraneità all’acronimo ETS (Ente del Terzo Settore) e al sistema RUNTS (Registro Unico Nazionale del Terzo Settore), la cui sussunzione viene identificata come un depotenziamento strutturale e uno svilimento identitario della figura giuridica della fondazione classica.',
        'Secondo l’analogia strutturale formulata nel Manifesto dottrinale, l’inquadramento come ETS equivale a prendere il telaio e la carrozzeria di una Ferrari privandola del motore originario per sostituirlo con il motore di una Fiat 500: l’aspetto esteriore conserva un’apparenza di prestigio, ma l’efficienza interna e la potenza strutturale risultano irrimediabilmente compromesse.',
      ],
    },
    {
      id: 'resistenza-culturale',
      number: '3',
      title: 'Resistenza Culturale e non «resilienza»: scelta semantica ed etica',
      paragraphs: [
        'Nel corpus documentale, nelle ricerche, nei volumi depositati e in ogni espressione pubblica della Nuova e futura Fondazione Falace è rigorosamente escluso il termine «resilienza», respinto per ragioni linguistiche ed etiche in quanto associato all’accettazione passiva e all’adeguamento forzato a condizioni esterne penalizzanti.',
        'A tale concetto la Nuova e futura Fondazione Falace oppone storicamente, culturalmente e filosoficamente il principio sovrano di Resistenza Culturale.',
      ],
    },
  ] as readonly ManifestoSection[],
  principles: [
    {
      title: 'Integrità Terminologica',
      description:
        'Tutela della comunicazione istituzionale da parole d’ordine burocratiche o standardizzate, imponendo il rispetto rigoroso dei concetti di indipendenza ed extraterritorialità economica.',
    },
    {
      title: 'Fedeltà scientifico-umanistica',
      description:
        'Conformità rigorosa di ogni pubblicazione, divulgazione e progetto alle definizioni storiche, teoriche e statutarie stabilite dal fondatore, con particolare riferimento alla Teoria del Sincronismo Creativo, al social business autonomo e alla valorizzazione del patrimonio intellettuale.',
    },
    {
      title: 'Inviolabilità del Pensiero',
      description:
        'Salvaguardia dell’integrità della volontà intellettuale, della proprietà letteraria e del patrimonio scientifico del Dott. Luca Falace rispetto a qualsiasi forma di manipolazione, appiattimento culturale o assimilazione sistemica.',
    },
  ] as readonly ManifestoIntegrityPrinciple[],
  seal: 'Fondazione Falace delle AIC · Protocollo d’Integrità Immutabile ed Extraterritoriale',
} as const;

export interface CurationSanction {
  readonly level: string;
  readonly title: string;
  readonly effect: string;
}

export const VOLUME6_ALLEGATO_A_2026 = {
  eyebrow: 'Archivio Integrale · Volume 6 · Sezioni 113–114 (pp. 48–52)',
  title: 'Humana Hub AIC — Allegato «A» Atto Costitutivo 2026 e Tutela Algoritmica',
  institutionalNote:
    'Humana Hub AIC costituisce il braccio operativo digitale e scalabile della Fondazione Falace per la gestione integrata del patrimonio intellettivo umano. Non è una società, non è una startup, non è un’impresa.',
  algorithmicRisk: {
    label: 'Rischio Algoritmico & Sigillo di Priorità AIC© 2026',
    description:
      'In presenza dell’accelerazione dei sistemi di intelligenza artificiale e di un vuoto normativo globale sull’attribuzione delle opere umane, il portale contrasta la contraffazione silenziosa della mente tramite addestramenti non autorizzati di Large Language Models e generatori visivi, istituendo il Sigillo di Priorità AIC© 2026.',
  },
  articles: [
    {
      code: 'Art. 1',
      title: 'Costituzione e Denominazione',
      excerpt:
        'È costituita una Fondazione denominata «Fondazione Falace — Attività Intellettive Creative» («FF Fondazione Falace delle AIC»), ente con personalità giuridica di diritto privato senza fine di lucro, apolitico e apartitico, privo di discriminazioni di sesso, etnia, lingua e religione. Denominazione, loghi, acronimi (AIC) e sigilli integrano i diritti d’autore e i marchi del Fondatore Unico.',
    },
    {
      code: 'Art. 3',
      title: 'Scopo, Attività e Tutela Sussidiaria di Famiglia',
      excerpt:
        'Oggetto preminente è la salvaguardia e la protezione giuridica dall’allineamento o contraffazione algoritmica, l’archiviazione logica, la sistematizzazione rigorosa e la divulgazione del Metodo del Sincronismo Creativo (Metodo AIC© — Attività Intellettive Creative nei riguardi di Arte e Scienza). In via sussidiaria la Fondazione persegue la tutela documentale dei brevetti storici di Lucio Falace (padre) e dei diritti d’attore e di interpretazione teatrale, cinematografica e televisiva di Paolo Falace (zio paterno).',
    },
  ] as readonly { readonly code: string; readonly title: string; readonly excerpt: string }[],
  vigilanceNote:
    'Regolamento di Vigilanza del Museo e Sanzioni: la partecipazione richiede l’adesione incondizionata agli ideali di pace, tutela ambientale e benessere scientifico collettivo. Le opere depositate non devono evocare sentimenti distruttivi, odio sociale o violenza verbale.',
  sanctions: [
    {
      level: '1',
      title: 'Richiamo',
      effect: 'Avviso formale telematico d’ufficio.',
    },
    {
      level: '2',
      title: 'Diffida Formale',
      effect: 'Sospensione immediata della priorità dell’opera.',
    },
    {
      level: '3',
      title: 'Espulsione',
      effect: 'Interdizione permanente dal Portale Virtuale.',
    },
  ] as readonly CurationSanction[],
} as const;

export interface EnrichedSymbolItem {
  readonly code: string;
  readonly name: string;
  readonly mottoOrDetail: string;
  readonly description: string;
  readonly registry: string;
}

export const VOLUME6_THREE_SYMBOLS_ENRICHED: readonly EnrichedSymbolItem[] = [
  {
    code: 'Simbolo I',
    name: 'Oro Alchemico AIC',
    mottoOrDetail: '«Intelligentia et Bonum Universalia»',
    description:
      'Simbolo chimico e alchemico dell’Oro (Sole/Mente) circondato dalla dicitura latina «Intelligentia et Bonum Universalia» (Intelligenza e Bene Universali), emblema della Grande Opera della conoscenza e del benessere umano.',
    registry: 'Registrato nel 2005 presso O.L.A.F. e nel 2007 presso il Ministero per i Beni e le Attività Culturali.',
  },
  {
    code: 'Simbolo II',
    name: 'Il Pentacolo del Sole',
    mottoOrDetail: 'Marchio di StaffLucArtStudio',
    description:
      'Disegnato dal fondatore Luca Falace, raffigura il Pentacolo Solare simmetrico, simbolo della forza vitale creatrice, della luce intellettuale e del movimento energetico universale.',
    registry: 'Ideazione e simbologia © Luca Falace 2005 — Deposito Ministeriale.',
  },
  {
    code: 'Simbolo III',
    name: 'C.S.E.P. – C.E.S.P. Tao / Tai-Ki',
    mottoOrDetail: 'Studies Center on Parallel Events · Extra Sensory Perception Center',
    description:
      'Cerchio infinito Tai-Ki / Tao raffigurante la fusione complementare delle polarità, integrato con il C.S.E.P. e il C.E.S.P. fondati da Luca Falace per lo studio fenomenologico delle coincidenze significative.',
    registry: 'Studio sulla fenomenologia delle coincidenze significative © 2005–2023.',
  },
] as const;

export interface PoloMusealeFloor {
  readonly floor: string;
  readonly title: string;
  readonly description: string;
}

export const VOLUME6_POLO_MUSEALE_FLOORS: readonly PoloMusealeFloor[] = [
  {
    floor: 'Primo Piano',
    title: 'Aula Studenti & Esordienti',
    description:
      'Spazio espositivo dedicato alle opere di studenti, accademici in formazione ed esordienti entro la classificazione macro-settoriale A–H del Polo Museale dell’Arte e della Scienza.',
  },
  {
    floor: 'Terzo Piano',
    title: 'Maestri & Professionisti',
    description:
      'Spazio espositivo riservato a maestri, ricercatori, autori e professionisti con tesi, opere o brevetti documentati e sottoposti a deposito di priorità permanente.',
  },
] as const;

export interface FutureResearchMilestone {
  readonly id: string;
  readonly dateLabel: string;
  readonly title: string;
  readonly description: string;
}

export const VOLUME6_FUTURE_RESEARCH_2026: readonly FutureResearchMilestone[] = [
  {
    id: 'trial-svezia-q3-2026',
    dateLabel: 'Q3 2026',
    title: 'Trial Clinico Isocronico — Svezia',
    description:
      'Studio EEG controllato in risonanza magnetica funzionale per la verifica sperimentale degli stimoli acustici indotti.',
  },
  {
    id: 'doi-supplementare-q4-2026',
    dateLabel: 'Q4 2026',
    title: 'Deposito DOI Supplementare Zenodo-CERN',
    description:
      'Caricamento permanente dei codici di integrazione magnetica e dei codici FDL integrati per sintonizzatori.',
  },
] as const;

export const VOLUME6_DYNASTY_ADDENDUM = {
  internalCode: 'FDL-DYNASTY-2026-REG',
  aeromassaggiatoreProduction: 'Promoitalia S.p.A. con il marchio Prokaire',
  aeromassaggiatorePctNote:
    'Pubblicazione internazionale PCT con codice WO2006051414A1 (registrato a Ginevra) e produzione commerciale affidata a Promoitalia S.p.A. con il marchio Prokaire.',
} as const;

export const VOLUME6_EXTRA_LINKS = [
  {
    label: 'Sincronismo Creativo — Il Metodo del Sincronismo (2024, Amazon)',
    url: 'https://www.amazon.it/dp/B0D5NFRW9D',
    note: 'Edizione cartacea e scheda ufficiale segnalata nel Volume 6, Sezione 120.',
  },
  {
    label: 'Prokaire S.p.A. — Pagina storica (Aero-Massaggiatore)',
    url: 'https://www.facebook.com/Prokaire-Spa-129352863361',
    note: 'Riferimento storico alla distribuzione commerciale dell’Aero-Massaggiatore, Volume 6, Sezione 120.',
  },
] as const;
