import { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import {
  INTEGRATED_GUARANTEE_REGISTER,
  SIX_PILLARS,
} from '../data/aicPageData';
import {
  INVENTIONS_CATALOG,
  LUCIO_PATENTS_CATALOG,
  PATENT_MILESTONES,
} from '../data/portalCatalogs';
import type { SectionId } from '../data/siteContent';
import { CHRONO_ERA_BUCKETS, type EraId } from '../data/unifiedTimeline';
import { PortalsSpotlight } from './PortalsSpotlight';
import { InstitutionLogoBadge, InstitutionLogoRow } from './InstitutionLogo';
import { resolvePrimaryInstitutionLogo } from '../data/bookCovers';
import { PORTAL_URLS } from '../data/portalsRegistry';
import {
  VOLUME6_FUTURE_RESEARCH_2026,
  VOLUME6_POLO_MUSEALE_FLOORS,
} from '../data/volume6Data';

interface ProgettiPageProps {
  onSelectPeriod: (periodId: EraId, phaseFilter?: string) => void;
  onNavigate: (section: SectionId) => void;
  onOpenEnciclopedia: (query?: string) => void;
}

const PORTAL1_URL = PORTAL_URLS.rappresentanzaArchivio;
const PORTAL2_URL = PORTAL_URLS.archivioStoricoRun;
const FASCICOLO_URL = PORTAL_URLS.fascicolo;
const ENCICLOPEDIA_URL = PORTAL_URLS.enciclopedia;

export function ProgettiPage({
  onSelectPeriod,
  onNavigate,
  onOpenEnciclopedia,
}: ProgettiPageProps) {
  const [showPatentsArchive, setShowPatentsArchive] = useState(false);
  const [officeFilter, setOfficeFilter] = useState<'all' | 'IT' | 'WO'>('all');

  const lucioFiltered = useMemo(() => {
    if (officeFilter === 'all') return LUCIO_PATENTS_CATALOG;
    return LUCIO_PATENTS_CATALOG.filter((p) => p.office === officeFilter);
  }, [officeFilter]);

  return (
    <div className="mt-8 space-y-12">
      {/* Introduzione */}
      <p className="text-[16.5px] leading-[1.68] text-aic-body max-w-[900px]">
        I progetti del Dott. Luca Falace, in ordine di importanza: primo il Progetto
        Fondazione Falace, con i suoi portali, poi Humana Hub e l&apos;Enciclopedia
        delle AIC.
      </p>

      {/* Primo progetto — Progetto Fondazione Falace */}
      <section aria-labelledby="progetto-ff-title" className="border border-aic-line rounded-lg bg-white p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start gap-5">
          <div className="w-[160px] shrink-0 overflow-hidden rounded border border-aic-line bg-[#efe8de]">
            <img
              src="/assets/aistudio/fondazione_falace_logo_1780231788709_5104fca3.png"
              alt="Logo ufficiale FF — Progetto Fondazione Falace delle Attività Intellettive Creative AIC"
              className="w-full h-auto object-contain"
            />
          </div>
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
              Primo progetto · Progetto futuro, nuova seconda Fondazione
            </p>
            <h2
              id="progetto-ff-title"
              className="mt-1.5 font-sans font-bold text-[26px] sm:text-[32px] leading-tight text-aic-ink"
            >
              Progetto Fondazione Falace delle Attività Intellettive Creative AIC
            </h2>
            <p className="mt-2.5 text-[15.5px] font-semibold text-aic-blue">
              Due realtà distinte, mai da confondere: la Fondazione AIC, costituita nel
              2024, e il Progetto Fondazione Falace delle Attività Intellettive Creative
              AIC, la nuova seconda Fondazione con il nome di famiglia, progetto futuro.
            </p>
          </div>
        </div>

        <p className="text-[15.5px] leading-[1.68] text-aic-body max-w-[82ch]">
          La Fondazione Falace: protezione, validazione e promozione delle Attività
          Intellettive Creative AIC nel mondo, con l&apos;archivio storico familiare, le
          opere, la ricerca e i diritti intellettuali del Dott. Luca Falace. La nuova
          Fondazione Falace, con il nome di famiglia, è un nuovo progetto sulla base
          identica della precedente Fondazione AIC: atto e statuto scritti dal Dott. Luca
          Falace, sua proprietà intellettuale registrata dal 2005 al 2026. In essa si
          valorizza inoltre il lavoro di scienza e invenzioni di Lucio Falace e la
          rivalutazione del patrimonio artistico culturale di Paolo Falace, con lo stesso
          obiettivo della precedente Fondazione: promuovere il Metodo AIC del
          Sincronismo Creativo.
        </p>
        <InstitutionLogoRow
          text="UIBM WIPO Google Patents Ecomondo Movimento Europeo CERN Zenodo MiBAC"
          size="xs"
        />

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={PORTAL_URLS.hubBase44}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 text-[14.5px] font-bold bg-[#002855] text-white rounded hover:bg-[#00529b] transition-colors shadow-sm"
          >
            Hub di tutti i Portali (Approfondimenti)
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
          <a
            href={PORTAL1_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 text-[14.5px] font-bold bg-[#00529b] text-white rounded hover:bg-[#002855] transition-colors shadow-sm"
          >
            Portali 1 &amp; 2 · Rappresentanza e Archivio
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
          <a
            href={FASCICOLO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-3 text-[14px] font-bold border-2 border-aic-blue text-aic-blue bg-white rounded hover:bg-aic-surface transition-colors"
          >
            Apri il Fascicolo
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        </div>

        {/* Documento antecedente 2022 — origine 2005 */}
        <div className="border border-aic-line rounded-lg bg-aic-surface p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
          <a
            href="https://play.google.com/store/books/details/Luca_Falace_FONDAZIONE_DELLE_ARTI_E_DELLE_SCIENZE?id=JL9rEAAAQBAJ"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 w-[108px] sm:w-[116px] border border-aic-line rounded overflow-hidden bg-white hover:border-aic-blue transition-colors"
          >
            <img
              src="/assets/aistudio/Screenshot_20261226_164943_Chrome_f544ad1e.jpg"
              alt="Copertina del volume FONDAZIONE DELLE ARTI E DELLE SCIENZE di Luca Falace (20 aprile 2022)"
              loading="lazy"
              className="w-full h-auto object-contain block"
            />
          </a>
          <div className="space-y-1.5 min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-aic-blue">
              Antecedente storico · Pubblicato il 20 aprile 2022 · 155 pagine
            </p>
            <h3 className="font-sans font-bold text-[17px] leading-snug text-aic-ink">
              FONDAZIONE DELLE ARTI E DELLE SCIENZE: Centro Culturale Arte &amp; Scienza
            </h3>
            <p className="text-[14px] leading-[1.6] text-aic-body">
              Pubblicato due anni prima della costituzione della Fondazione AIC (2024):
              contiene atto e statuto originari e documenta la nascita dell&apos;idea nel{' '}
              <strong>2005</strong> (materiale registrato presso OLAF 2005 e Ministero per
              i Beni Culturali 2007).
            </p>
            <p className="text-[13px] italic leading-[1.55] text-aic-body border-l-2 border-aic-blue/40 pl-3">
              «SOCIAL BUSINESS — Progetto di una Fondazione dei Beni Culturali, inerenti
              le attività didattiche e formative, nei riguardi di materie artistiche e
              scientifiche per quanto concerne il patrimonio culturale.»
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1">
              <a
                href="https://www.google.it/books/edition/FONDAZIONE_DELLE_ARTI_E_DELLE_SCIENZE/JL9rEAAAQBAJ?hl=it"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-aic-blue hover:underline"
              >
                Scheda edizione Google Libri
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href="https://play.google.com/store/books/details/Luca_Falace_FONDAZIONE_DELLE_ARTI_E_DELLE_SCIENZE?id=JL9rEAAAQBAJ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-aic-blue hover:underline"
              >
                Google Play Books
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href="https://books.google.it/books?id=JL9rEAAAQBAJ&pg=PA99&hl=it"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-aic-blue hover:underline"
              >
                Apri pagina 99 su Google Libri
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* Pre-Atto notarile 2024 — Documentazione completa Fondazione AIC */}
        <div className="border border-aic-line rounded-lg bg-aic-surface p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
          <div className="shrink-0 w-[108px] sm:w-[116px] border border-aic-line rounded overflow-hidden bg-[#0e1b36]">
            <img
              src="/assets/aistudio/Adobe_Express_20240127_2128080_1-310x480_6598e8db.png"
              alt="Copertina del volume ARTE, SCIENZA E SINCRONICITÀ — Documentazione Completa, depositato dal notaio nel 2024"
              loading="lazy"
              className="w-full h-auto object-contain block"
            />
          </div>
          <div className="space-y-1.5 min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-aic-blue">
              Pre-Atto notarile · Deposito anno 2024 · 127 pagine
            </p>
            <h3 className="font-sans font-bold text-[17px] leading-snug text-aic-ink">
              ARTE, SCIENZA E SINCRONICITÀ — Documentazione Completa
            </h3>
            <p className="text-[14px] leading-[1.6] text-aic-body">
              Libro depositato dal notaio nell&apos;<strong>anno 2024</strong> con
              l&apos;intera documentazione della <strong>Fondazione AIC</strong> redatta
              dal Dott. Luca Falace: atto, statuto, acronimo AIC, <em>business plan</em>{' '}
              e <em>social model</em>. Diritti registrati © 2005–2024 presso il Ministero
              per i Beni Culturali.
            </p>
          </div>
        </div>

        {/* Schede dei portali principali ad alta visibilità */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-aic-line">
          <article className="border-2 border-[#00529b] rounded-lg p-5 bg-[#f4f7fb] flex flex-col justify-between gap-4">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-[#00529b]">
                Portali N°1 &amp; N°2 · Principali
              </p>
              <h3 className="mt-1 font-sans font-bold text-[17.5px] text-aic-ink leading-snug">
                Rappresentanza e Archivio Storico incluso
              </h3>
              <p className="mt-2 text-[14px] leading-[1.58] text-aic-body">
                Portale ufficiale del Progetto FF Fondazione Falace delle Attività
                Intellettive Creative: include al suo interno il Portale Archivio Storico
                con trent&apos;anni di ricerca indipendente.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <a
                href={PORTAL1_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[13.5px] font-bold bg-[#00529b] text-white rounded hover:bg-[#002855] transition-colors"
              >
                Apri Portali 1 &amp; 2
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href={PORTAL2_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-[13px] font-bold bg-white border border-[#00529b] text-[#002855] rounded hover:bg-aic-surface transition-colors"
              >
                Archivio Storico Integrato
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </article>

          <article className="border-2 border-[#00529b] rounded-lg p-5 bg-[#f4f7fb] flex flex-col justify-between gap-4">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-[#00529b]">
                Portale N°3 · Simulativo
              </p>
              <h3 className="mt-1 font-sans font-bold text-[17.5px] text-aic-ink leading-snug">
                Digitalizzazione dei Servizi Culturali
              </h3>
              <p className="mt-2 text-[14px] leading-[1.58] text-aic-body">
                Progetto simulativo del portale della Fondazione Falace (Top Secret /
                Humana Hub AIC): simulazione dimostrativa in sviluppo.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <a
                href={PORTAL_URLS.simulativo}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[13.5px] font-bold bg-[#00529b] text-white rounded hover:bg-[#002855] transition-colors"
              >
                Apri Portale N°3 Simulativo
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href="#humana-hub-section"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-[13px] font-bold bg-white border border-[#00529b] text-[#002855] rounded hover:bg-aic-surface transition-colors"
              >
                Scheda Humana Hub AIC
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </article>

          <article className="border-2 border-[#00529b] rounded-lg p-5 bg-[#f4f7fb] flex flex-col justify-between gap-4">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-[#00529b]">
                Hub Generale &amp; Portale Progetto
              </p>
              <h3 className="mt-1 font-sans font-bold text-[17.5px] text-aic-ink leading-snug">
                Indice Generale e Fascicolo Istituzionale
              </h3>
              <p className="mt-2 text-[14px] leading-[1.58] text-aic-body">
                Accesso unificato a tutti i portali collegati del Progetto Fondazione
                Falace e al Fascicolo istituzionale di presentazione.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <a
                href={PORTAL_URLS.hubBase44}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[13.5px] font-bold bg-[#002855] text-white rounded hover:bg-[#00529b] transition-colors"
              >
                Hub di tutti i Portali
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href={PORTAL_URLS.fascicolo}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-[13px] font-bold bg-white border border-[#00529b] text-[#002855] rounded hover:bg-aic-surface transition-colors"
              >
                A · Fascicolo Istituzionale
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* FF · Patrimonio delle Attività Intellettive Creative */}
      <section aria-labelledby="ff-patrimonio-title" className="max-w-[940px] space-y-5">
        <div className="border-b border-aic-line pb-3">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Progetto futuro · Nuova seconda Fondazione · Nome di famiglia
          </p>
          <h2
            id="ff-patrimonio-title"
            className="mt-1 font-sans font-bold text-[24px] text-aic-blue"
          >
            FF · Fondazione Falace — Patrimonio delle Attività Intellettive Creative
          </h2>
        </div>

        <p className="text-[15.5px] leading-[1.68] text-aic-body">
          Indice Generale di Accesso ai Portali del Progetto. La chiave d&apos;accesso
          unificata al patrimonio scientifico, filosofico e artistico delle Attività
          Intellettive Creative AIC: l&apos;archivio digitale di trent&apos;anni di
          ricerca indipendente sul Sincronismo Creativo e sul Campo Unificato AIC-EC-HZ.
          All&apos;interno: <strong>50 pubblicazioni indicizzate</strong>,{' '}
          <strong>3 brevetti industriali</strong>,{' '}
          <strong>41 invenzioni registrate</strong> e l&apos;archivio delle
          sperimentazioni e delle partecipazioni televisive storiche.
        </p>

        {/* Pannello completo dei Portali Collegati */}
        <PortalsSpotlight variant="full" className="pt-1" />

        {/* I 6 Pilastri Istituzionali */}
        <div className="pt-4">
          <h3 className="font-sans font-bold text-[19px] text-aic-ink mb-3">
            Tutela del Patrimonio delle Attività Intellettive Creative di Luca Falace
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SIX_PILLARS.map((pillar) => (
              <article
                key={pillar.num}
                className="border border-aic-line rounded-lg bg-white p-4"
              >
                <p className="text-[12px] font-bold text-aic-blue tabular-nums">
                  {pillar.num} · {pillar.entity}
                </p>
                <p className="mt-1 text-[14.5px] text-aic-body">{pillar.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* I Due Maestri di Famiglia & Missione */}
      <section aria-labelledby="due-maestri-progetti" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <article className="border border-aic-line rounded-lg bg-white p-6 space-y-3">
          <h2
            id="due-maestri-progetti"
            className="font-sans font-bold text-[21px] text-aic-blue"
          >
            I Due Maestri di Famiglia — Arte & Scienza
          </h2>
          <p className="text-[15px] leading-[1.65] text-aic-body">
            <strong>Lucio Falace, la Scienza</strong> — Archivio Storico e Scientifico
            Paterno: la documentazione e le ricerche, pilastro scientifico e razionale
            dell&apos;opera.
          </p>
          <p className="text-[15px] leading-[1.65] text-aic-body">
            <strong>Paolo Falace, l&apos;Arte</strong> — Archivio Storico Artistico,
            Teatrale, RAI e Cinematografico: quarant&apos;anni di attività artistica e
            culturale d&apos;avanguardia.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('origini')}
            className="inline-flex items-center gap-1.5 text-[14px] font-bold text-aic-blue hover:underline cursor-pointer pt-1"
          >
            Apri pagina Origini Arte & Scienza
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </article>

        <article className="border border-aic-line rounded-lg bg-white p-6 space-y-3">
          <h2 className="font-sans font-bold text-[21px] text-aic-blue">
            La missione oltre il patrimonio familiare
          </h2>
          <p className="text-[15px] leading-[1.65] text-aic-body">
            La futura Fondazione Falace estende la propria missione oltre il patrimonio
            familiare, aprendo le porte al mondo intero, con lo stesso spirito che dal
            2005 ad oggi ha guidato ogni passo di questo percorso. Dal 2005 il Dott. Luca
            Falace ospita e sostiene gratuitamente artisti e creativi di tutto il mondo
            sui suoi canali: prima con una mailing list di oltre 152.000 persone sul
            portale Ning, poi su tutte le piattaforme social.
          </p>
        </article>
      </section>

      {/* Altro progetto — Humana Hub AIC */}
      <section
        id="humana-hub-section"
        aria-labelledby="humana-hub-title"
        className="scroll-mt-24 border border-aic-line rounded-lg bg-aic-surface p-6 sm:p-8 space-y-4"
      >
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Altro progetto · Portale N°3 · Simulazione dimostrativa in sviluppo
          </p>
          <h2
            id="humana-hub-title"
            className="mt-1 font-sans font-bold text-[26px] text-aic-ink"
          >
            Humana Hub AIC — Digitalizzazione dei Servizi Culturali
          </h2>
        </div>

        <p className="text-[15.5px] leading-[1.68] text-aic-body max-w-[82ch]">
          Humana Hub AIC è il portale internazionale della Fondazione Falace delle
          Attività Intellettive Creative: strumento di servizi per la tutela, la
          valorizzazione, la divulgazione, la promozione, la creazione e la mediazione
          del patrimonio intellettivo e culturale umano. Uno strumento di tutela reale:
          artisti, ricercatori e creativi di tutto il mondo tutelati dal copyright e
          dall&apos;intelligenza artificiale, con data certa e con il marchio ufficiale
          della Fondazione Falace. Primo portale al mondo dedicato esclusivamente alla
          tutela, alla validazione e alla promozione delle Attività Intellettive Creative
          AIC, Arte e Scienza insieme.
        </p>

        <p className="text-[13.5px] text-aic-muted">
          Nota: simulazione dimostrativa in sviluppo; profili e opere presenti nel
          prototipo sono simulazioni funzionali a scopo esemplificativo. © 2026
          Fondazione Falace delle Attività Intellettive Creative AIC. Proprietà
          Intellettuale di Luca Falace dal 2005.
        </p>
      </section>

      {/* Altro progetto — Enciclopedia delle AIC */}
      <section
        aria-labelledby="progetto-enciclopedia-title"
        className="border border-aic-line rounded-lg bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="max-w-[65ch]">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Altro progetto
          </p>
          <h2
            id="progetto-enciclopedia-title"
            className="mt-1 font-sans font-bold text-[22px] text-aic-ink"
          >
            Enciclopedia delle AIC
          </h2>
          <p className="mt-1.5 text-[15px] leading-[1.6] text-aic-body">
            L&apos;Enciclopedia delle Attività Intellettive Creative: voci, nomi e
            acronimi della ricerca AIC, con Biblioteca, Bibliografia e Biografia.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              onOpenEnciclopedia('');
              onNavigate('enciclopedia');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors cursor-pointer"
          >
            Apri nel sito
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <a
            href={ENCICLOPEDIA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-bold border border-aic-blue text-aic-blue rounded hover:bg-aic-surface transition-colors"
          >
            Portale esterno
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* Eco-Tuta Termodinamica — Donazione brevetto per fini umanitari (2020) */}
      <section
        aria-labelledby="ecotuta-donazione-title"
        className="border border-aic-line rounded-lg bg-white p-6 sm:p-8 space-y-5"
      >
        <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 items-start">
          <a
            href="https://play.google.com/store/books/details/Luca_Falace_INVENZIONE_PER_DIFENDERSI_DAL_CORONAVI?id=S8LVDwAAQBAJ"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 w-[132px] sm:w-[152px] border border-aic-line rounded overflow-hidden bg-white hover:border-aic-blue transition-colors"
          >
            <img
              src="/assets/aistudio/Screenshot_20261226_165304_Google_Play_Store_5932d447.jpg"
              alt="Copertina del volume Invenzione per difendersi dal Coronavirus COVID-19 — Donazione brevetto per fini umanitari di Luca Falace"
              loading="lazy"
              className="w-full h-auto object-contain block"
            />
          </a>

          <div className="space-y-3 min-w-0">
            <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
              Donazione umanitaria · Marzo 2020 · UIBM 202018000003616 / IT201800003616U1
            </p>
            <h2
              id="ecotuta-donazione-title"
              className="font-sans font-bold text-[22px] sm:text-[26px] leading-tight text-aic-ink"
            >
              Eco-Tuta Termodinamica — Donazione del brevetto per fini umanitari al
              Movimento Europeo Italia
            </h2>
            <p className="text-[15px] leading-[1.64] text-aic-body">
              Depositata il <strong>24 ottobre 2018</strong> come modello di utilità per
              l&apos;isolamento fisico, termico, anaerobico e asettico del corpo umano, la{' '}
              <strong>Eco-Tuta Termodinamica</strong> è stata messa a disposizione
              gratuitamente nel <strong>marzo 2020</strong> senza scopo di lucro per
              proteggere personale medico e cittadini durante l&apos;emergenza COVID-19 e
              segnalata ufficialmente dal <strong>Movimento Europeo Italia</strong> nella{' '}
              <em>Newsletter n. 7/2020</em> del <strong>16 marzo 2020</strong> e su{' '}
              <em>Informazione.it</em> il <strong>18 marzo 2020</strong>.
            </p>
            <blockquote className="text-[14px] italic leading-[1.62] text-aic-body border-l-2 border-aic-blue pl-4 py-0.5 bg-aic-surface/60 pr-3 rounded-r">
              «Un altro testo interessante di recente uscita è quello pubblicato dallo
              studioso Luca Falace, che propone all’attenzione del settore della ricerca
              scientifica un’invenzione da lui brevettata per l’isolamento dal
              coronavirus, grazie ad una tuta speciale che consente al personale medico di
              operare in sicurezza, in ambienti contaminati. Si intitola “Invenzione per
              difendersi dal coronavirus COVID-19: invenzione e brevetto di Luca Falace”;
              lo stesso autore tiene a precisare che si è mobilitato non a scopo di lucro,
              ma, afferma, “per aiutare l’umanità che amo… aiutare oggi e in un prossimo
              futuro, tutta l’umanità in caso di pandemia”.»
              <footer className="mt-1.5 not-italic text-[12.5px] font-semibold text-aic-muted">
                — Movimento Europeo Italia, Newsletter n. 7/2020 (16 marzo 2020)
              </footer>
            </blockquote>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2 border-t border-aic-line">
          <a
            href="https://movimentoeuropeo.it/component/content/article/9-uncategorised/948-newsletter-n-7-2020-coronavirus-necessaria-e-urgente-una-risposta-europea"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors"
          >
            Articolo Movimento Europeo Italia (16/03/2020)
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
          <a
            href="https://www.informazione.it/c/B9FB350F-140D-443D-BFB6-25CE69B7EF2F/MOVIMENTO-EUROPEO-ITALIA-INVENZIONE-DI-LUCA-FALACE-PER-DIFENDERSI-DAL-COVID19-DONAZIONE-BREVETTO-PER-FINI-UMANITARI"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-aic-surface transition-colors"
          >
            Comunicato Informazione.it (18/03/2020)
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
          <a
            href="https://play.google.com/store/books/details/Luca_Falace_INVENZIONE_PER_DIFENDERSI_DAL_CORONAVI?id=S8LVDwAAQBAJ"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold border border-aic-line text-aic-blue bg-white rounded hover:border-aic-blue transition-colors"
          >
            Volume su Google Play Books
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
          <a
            href="https://eco-suit8thermodynamic.blogspot.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold border border-aic-line text-aic-blue bg-white rounded hover:border-aic-blue transition-colors"
          >
            Blog ufficiale Eco-Tuta
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </section>

      {/* Catalogo tecnico invenzioni e brevetti (espandibile) */}
      <section className="border border-aic-line rounded-lg bg-white overflow-hidden">
        <button
          type="button"
          onClick={() => setShowPatentsArchive((v) => !v)}
          aria-expanded={showPatentsArchive}
          className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-aic-surface transition-colors cursor-pointer"
        >
          <div>
            <h2 className="font-sans font-bold text-[19px] text-aic-blue">
              Approfondimento tecnico: Invenzioni e Brevetti (Luca & Lucio Falace)
            </h2>
            <p className="text-[13.5px] text-aic-muted mt-0.5">
              {INVENTIONS_CATALOG.length} invenzioni principali di Luca Falace, iter
              brevettuale 1998–2006 e {LUCIO_PATENTS_CATALOG.length} brevetti storici di
              Lucio Falace.
            </p>
          </div>
          {showPatentsArchive ? (
            <ChevronUp className="w-4 h-4 text-aic-blue shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-aic-muted shrink-0" />
          )}
        </button>

        {showPatentsArchive && (
          <div className="p-6 border-t border-aic-line space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {INVENTIONS_CATALOG.map((inv) => (
                <article
                  key={inv.id}
                  className="border border-aic-line rounded-lg p-5 bg-aic-surface/50"
                >
                  <p className="text-[12.5px] font-semibold text-aic-muted tabular-nums">
                    {inv.year}
                    {inv.patentNum ? ` · ${inv.patentNum}` : ''}
                  </p>
                  <h3 className="mt-1 font-sans font-bold text-[17.5px] text-aic-ink">
                    {inv.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-aic-body">
                    {inv.description}
                  </p>
                </article>
              ))}
            </div>

            <div>
              <h3 className="font-sans font-bold text-[18px] text-aic-blue mb-3">
                Iter storico del brevetto industriale (1998–2006)
              </h3>
              <ol className="divide-y divide-aic-line border-t border-b border-aic-line">
                {PATENT_MILESTONES.map((step) => (
                  <li
                    key={step.year}
                    className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-5 items-baseline"
                  >
                    <div className="sm:col-span-2 font-bold text-aic-blue tabular-nums">
                      {step.year}
                    </div>
                    <div className="sm:col-span-10">
                      <span className="font-bold text-aic-ink">{step.title}</span>
                      <p className="text-[14px] text-aic-body">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
                <h3 className="font-sans font-bold text-[18px] text-aic-blue">
                  Brevetti di Lucio Falace ({LUCIO_PATENTS_CATALOG.length})
                </h3>
                <div className="flex gap-1.5">
                  {(['all', 'IT', 'WO'] as const).map((office) => (
                    <button
                      key={office}
                      type="button"
                      onClick={() => setOfficeFilter(office)}
                      className={`px-3 py-1 text-[12.5px] font-semibold border cursor-pointer ${
                        officeFilter === office
                          ? 'bg-aic-blue text-white border-aic-blue'
                          : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
                      }`}
                    >
                      {office === 'all' ? 'Tutti' : office}
                    </button>
                  ))}
                </div>
              </div>
              <div className="overflow-x-auto border border-aic-line rounded-lg">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-aic-surface border-b border-aic-line text-[12px] font-bold uppercase tracking-[0.04em] text-aic-ink">
                      <th className="py-2.5 px-4 w-[140px]">Codice</th>
                      <th className="py-2.5 px-4">Titolo invenzione</th>
                      <th className="py-2.5 px-4 w-[80px]">Ufficio</th>
                      <th className="py-2.5 px-4 w-[70px] text-right">Anno</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-aic-line text-[13.5px]">
                    {lucioFiltered.map((p) => (
                      <tr key={p.code} className="hover:bg-aic-surface/50">
                        <td className="py-2.5 px-4 font-semibold text-aic-blue tabular-nums whitespace-nowrap">
                          {p.code}
                        </td>
                        <td className="py-2.5 px-4 text-aic-body">{p.title}</td>
                        <td className="py-2.5 px-4 text-aic-muted">{p.office}</td>
                        <td className="py-2.5 px-4 text-aic-muted tabular-nums text-right">
                          {p.year}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Struttura espositiva del Polo Museale e Ricerca futura (Volume 6, Sezioni 101 e 117) */}
      <section
        aria-labelledby="polo-museale-ricerca-title"
        className="pt-8 border-t border-aic-line max-w-[920px] space-y-6"
      >
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Archivio Integrale · Volume 6 · Sezioni 101 e 117
          </p>
          <h2
            id="polo-museale-ricerca-title"
            className="mt-1 font-sans font-bold text-[22px] text-aic-blue"
          >
            Struttura espositiva del Polo Museale e ricerca futura (2026)
          </h2>
        </div>

        <div className="space-y-3">
          <h3 className="font-sans font-bold text-[17px] text-aic-ink">
            Ripartizione per piani — Macro-sezioni A–H
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {VOLUME6_POLO_MUSEALE_FLOORS.map((f) => (
              <article
                key={f.floor}
                className="border border-aic-line rounded-lg bg-white p-5 space-y-1.5"
              >
                <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                  {f.floor}
                </p>
                <h4 className="font-sans font-bold text-[16.5px] text-aic-ink">
                  {f.title}
                </h4>
                <p className="text-[14px] leading-[1.6] text-aic-body">
                  {f.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-sans font-bold text-[17px] text-aic-ink">
            Ricerca futura e prossimi sviluppi
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {VOLUME6_FUTURE_RESEARCH_2026.map((m) => (
              <article
                key={m.id}
                className="border border-aic-line rounded-lg bg-[#f6f8fc] p-5 space-y-1.5"
              >
                <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue tabular-nums">
                  {m.dateLabel}
                </p>
                <h4 className="font-sans font-bold text-[16.5px] text-aic-ink">
                  {m.title}
                </h4>
                <p className="text-[14px] leading-[1.6] text-aic-body">
                  {m.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Registro Integrato Garanzie */}
      <section aria-labelledby="garanzie-progetti-title" className="pt-8 border-t border-aic-line max-w-[920px]">
        <h2
          id="garanzie-progetti-title"
          className="font-sans font-bold text-[22px] text-aic-blue"
        >
          Registro Integrato Garanzie
        </h2>
        <p className="mt-1 text-[14.5px] text-aic-muted">
          Proprietà intellettuale e tutela delle AIC, diritto d&apos;autore e brevetti di
          Luca Falace
        </p>
        <ul className="mt-4 divide-y divide-aic-line border border-aic-line rounded-lg bg-white overflow-hidden">
          {INTEGRATED_GUARANTEE_REGISTER.map((row) => {
            const logo = resolvePrimaryInstitutionLogo(row.entity);
            return (
              <li
                key={row.num}
                className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-2"
              >
                <span className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-aic-ink">
                  {logo && <InstitutionLogoBadge logo={logo} size="sm" />}
                  <span>
                    <span className="text-aic-blue tabular-nums mr-2">{row.num}.</span>
                    {row.entity}
                  </span>
                </span>
                <span className="text-[14.5px] font-bold text-aic-blue tabular-nums">
                  {row.value}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Indice cronologico */}
      <section aria-labelledby="indice-cronologico-progetti" className="max-w-[920px]">
        <div className="border border-aic-line rounded-lg bg-white p-5 sm:p-6">
          <h2
            id="indice-cronologico-progetti"
            className="font-sans font-bold text-[18px] text-aic-blue mb-3"
          >
            Indice cronologico
          </h2>
          <ul className="divide-y divide-aic-line">
            {CHRONO_ERA_BUCKETS.map((era) => (
              <li key={era.id}>
                <button
                  type="button"
                  onClick={() => onSelectPeriod(era.id)}
                  className="w-full py-2.5 flex items-center justify-between gap-4 text-left hover:text-aic-blue transition-colors cursor-pointer"
                >
                  <span className="text-[15px] font-medium text-aic-ink">
                    {era.label}
                  </span>
                  <span className="text-[14px] text-aic-muted tabular-nums">
                    {era.countLabel}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
