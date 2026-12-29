import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Search,
} from 'lucide-react';
import { INTEGRATED_GUARANTEE_REGISTER } from '../data/aicPageData';
import { BIO_FRAMEWORK } from '../data/biografiaData';
import { resolvePrimaryInstitutionLogo } from '../data/bookCovers';
import { FLICKR_PROFILE_URL } from '../data/galleriaData';
import { InstitutionLogoBadge, InstitutionLogoRow } from './InstitutionLogo';
import { PortalsSpotlight } from './PortalsSpotlight';
import {
  AMAZON_KDP_LIST,
  ARCHIVIO_INTEGRALE_NOTE,
  ARCHIVIO_INTEGRALE_VOLUMES,
  CHRONOLOGICAL_PUBLICATIONS,
  DOCUMENTED_FACTS,
  FONDAZIONE_AIC_ORIGIN_SECTIONS,
  FONTI_HUB_URLS,
  GROUPED_OFFICIAL_LINKS,
  INSTITUTIONAL_SOURCES,
  KEY_OFFICIAL_LINKS,
  MATH_STATIONS_5,
  PATENT_CODES,
  SUPPLEMENTARY_ARCHIVAL_SOURCES,
  VERIFICATION_LEVELS,
} from '../data/fontiData';
import {
  BOOKS_CATALOG,
  LEGAL_PROTOCOLS,
  ZENODO_DEPOSITS,
} from '../data/portalCatalogs';
import {
  LEGAL_REGISTRIES,
  type SectionId,
} from '../data/siteContent';
import { CHRONO_ERA_BUCKETS, type EraId } from '../data/unifiedTimeline';
import {
  BOOK_EDITORIAL_PREVIEWS_6,
  DIRECTOR_MANIFESTO,
  DOC_EPISODES_30_FULL,
  FIVE_AUTHORSHIP_PROOFS,
  FONDAZIONE_AIC_40_COURSES,
  OPERA_OMNIA_7_DEPARTMENTS,
  PORTAL_2022_DIVISIONS_A_H,
  SEDE_5_AULE_MATRIX,
  SEDE_850MQ_SPACES,
  THREE_HISTORICAL_SYMBOLS,
  VOLUME5_EXTRA_ARCHIVE_GROUPS,
  ZENODO_PAPER4_KEY_RESULTS,
} from '../data/volume5Data';

interface FontiPageProps {
  initialTab?: 'registri' | 'zenodo' | 'libri';
  onOpenEnciclopedia: (query?: string) => void;
  onSelectPeriod: (periodId: EraId, phaseFilter?: string) => void;
  onNavigate: (section: SectionId) => void;
}

type FontiTab = 'registri' | 'zenodo' | 'libri' | 'archivio';

export function FontiPage({
  initialTab = 'registri',
  onOpenEnciclopedia,
  onSelectPeriod,
  onNavigate,
}: FontiPageProps) {
  const [activeTab, setActiveTab] = useState<FontiTab>(initialTab);
  const [bookEra, setBookEra] = useState<'all' | 'pre_ai' | 'recent'>('all');
  const [bookQuery, setBookQuery] = useState('');
  const [expandedLinkGroups, setExpandedLinkGroups] = useState<
    Record<string, boolean>
  >({ tv_premi_brevetti: true });
  const [showKdp, setShowKdp] = useState(false);
  const [showAicDocsVol5, setShowAicDocsVol5] = useState(false);
  const [showDocEpisodes, setShowDocEpisodes] = useState(false);
  const [docEpisodeQuery, setDocEpisodeQuery] = useState('');
  const [openEpisodeNum, setOpenEpisodeNum] = useState<number | null>(null);
  const [showPreviewsVol5, setShowPreviewsVol5] = useState(false);
  const [openPreviewId, setOpenPreviewId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredDocEpisodes = useMemo(() => {
    const q = docEpisodeQuery.trim().toLowerCase();
    if (!q) return DOC_EPISODES_30_FULL;
    return DOC_EPISODES_30_FULL.filter(
      (ep) =>
        `ep. ${ep.num}`.includes(q) ||
        String(ep.num) === q ||
        ep.title.toLowerCase().includes(q) ||
        (ep.subtitle || '').toLowerCase().includes(q) ||
        ep.shortDesc.toLowerCase().includes(q) ||
        ep.keywords.some((k) => k.toLowerCase().includes(q)) ||
        ep.sources.some((s) => s.toLowerCase().includes(q))
    );
  }, [docEpisodeQuery]);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const filteredChronoBooks = useMemo(() => {
    const q = bookQuery.trim().toLowerCase();
    return CHRONOLOGICAL_PUBLICATIONS.filter((b) => {
      if (bookEra !== 'all' && b.era !== bookEra) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.year.toLowerCase().includes(q) ||
        (b.isbn || '').toLowerCase().includes(q) ||
        (b.sbn || '').toLowerCase().includes(q) ||
        (b.note || '').toLowerCase().includes(q)
      );
    });
  }, [bookEra, bookQuery]);

  const filteredPortalBooks = useMemo(() => {
    const q = bookQuery.trim().toLowerCase();
    if (!q) return BOOKS_CATALOG;
    return BOOKS_CATALOG.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.publisher.toLowerCase().includes(q) ||
        (b.isbn || '').toLowerCase().includes(q) ||
        (b.sbnCode || '').toLowerCase().includes(q) ||
        String(b.year).includes(q)
    );
  }, [bookQuery]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const toggleGroup = (groupId: string) => {
    setExpandedLinkGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const jumpTo = (tab: FontiTab, elementId: string) => {
    setActiveTab(tab);
    window.setTimeout(() => {
      document.getElementById(elementId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  return (
    <div className="mt-8 space-y-12">
      {/* Introduzione e indice rapido */}
      <section aria-label="Introduzione Archivio delle fonti" className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Archivio Storico — 6 Dipartimenti', action: () => jumpTo('registri', 'fonti-registri') },
            { label: 'Catalogo opere e pubblicazioni', action: () => jumpTo('libri', 'fonti-tab-panel') },
            { label: 'Dettagli CERN — Depositi Zenodo', action: () => jumpTo('zenodo', 'fonti-tab-panel') },
            { label: 'Le origini della Fondazione AIC', action: () => jumpTo('archivio', 'origini-fondazione-aic') },
            { label: 'Documentari — 30 episodi', action: () => jumpTo('archivio', 'documentari-30') },
            { label: 'Teoria e Invenzioni', action: () => jumpTo('archivio', 'catena-matematica') },
          ].map((btn) => (
            <button
              key={btn.label}
              type="button"
              onClick={btn.action}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[13.5px] font-semibold border border-aic-line bg-white text-aic-blue hover:border-aic-blue hover:bg-aic-surface rounded transition-colors cursor-pointer"
            >
              <span>{btn.label}</span>
              <ArrowDown className="w-3.5 h-3.5 shrink-0" />
            </button>
          ))}
        </div>

        <p className="text-[16px] leading-[1.68] text-aic-body max-w-[920px]">
          Da dove viene ogni scheda: portali documentali, libri e depositi. La
          cronologia completa delle pubblicazioni e delle invenzioni fino al 2025 viene
          dal PDF «Proprietà Intellettuale e Diritto d&apos;Autore di Luca Falace» (20
          pagine, aggiornato 30 luglio 2025); le schede 2026 (Volume Terzo, deposito
          S = φ(f)) vengono dalle altre fonti documentali aggiornate al 2026. La
          «Documentazione istituzionale su siti web accreditati e social network
          verificati» (83 pagine) raccoglie testate, cataloghi e profili verificati.
          Humana Hub AIC è un portale simulativo in sviluppo.
        </p>

        {/* Documenti PDF originali e certificazioni verificate */}
        <div className="border border-aic-line rounded-lg bg-white p-5 sm:p-6 space-y-5">
          <div className="border-b border-aic-line pb-3">
            <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
              Dossier PDF integrali · Certificazioni originali
            </p>
            <h2 className="mt-1 font-sans font-bold text-[20px] text-aic-ink">
              PDF d&apos;archivio e attestazioni verificate
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {ARCHIVIO_INTEGRALE_VOLUMES.map((pdf) => (
              <a
                key={pdf.id}
                href={pdf.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between gap-2 px-4 py-3 text-[14px] text-aic-blue border border-aic-line bg-aic-surface rounded hover:border-aic-blue transition-colors"
              >
                <span className="flex items-start justify-between gap-2 font-bold leading-snug">
                  <span>{pdf.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                </span>
                <span className="text-[12px] font-medium text-aic-muted tabular-nums">
                  {pdf.meta}
                </span>
              </a>
            ))}
          </div>
          <p className="text-[13px] text-aic-muted">
            {ARCHIVIO_INTEGRALE_NOTE}
          </p>

          <div className="rounded-lg border border-aic-line bg-aic-surface p-5 space-y-4">
            <div className="space-y-1.5">
              <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                Archivi integrali esterni · Nessuna selezione parziale
              </p>
              <p className="text-[14.5px] leading-[1.6] text-aic-body">
                In coerenza con il criterio di completezza documentale, le certificazioni
                ministeriali (MiBACT, Biblioteca Nazionale Centrale di Roma, UIBM), le
                attestazioni bibliotecarie e la rassegna stampa non vengono proposte per
                estratti isolati, ma attraverso i collegamenti diretti alle raccolte
                integrali ufficiali.
              </p>
              <InstitutionLogoRow
                text="MiBACT Biblioteca Nazionale Centrale di Roma Invenzioni e Brevetti UIBM OPAC SBN PAN Comune di Napoli"
                size="xs"
                className="pt-1"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://photos.app.goo.gl/vSAZhV2zQCw5C5Hx6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors"
              >
                Tutte le 34 certificazioni e attestazioni (album integrale)
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href={BIO_FRAMEWORK.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-[#eef4fb] transition-colors"
              >
                Biografia e Documentazione 2026 (PDF integrale 57 pp.)
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href={FLICKR_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-bold border border-aic-line text-aic-ink bg-white rounded hover:border-aic-blue hover:text-aic-blue transition-colors"
              >
                Archivio fotografico Flickr (1.014 foto integrali)
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Collegamenti ufficiali — fonti certe */}
      <section aria-labelledby="fonti-hub-title" className="space-y-6">
        <div className="border-b border-aic-line pb-3">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Documentazione istituzionale · 83 pagine
          </p>
          <h2
            id="fonti-hub-title"
            className="mt-1 font-sans font-bold text-[26px] text-aic-ink leading-tight"
          >
            Collegamenti ufficiali — fonti certe
          </h2>
          <p className="mt-2 text-[15.5px] leading-[1.62] text-aic-muted max-w-[880px]">
            Repertorio dei principali collegamenti su sedi ufficiali, istituzioni e fonti
            autorevoli raccolti dall&apos;autore sul proprio sito: Wikipedia, RAI, Premio Sviluppo
            Sostenibile Ecomondo, Google Patents, Movimento Europeo Italia, OPAC SBN,
            testate e profili verificati.
          </p>
        </div>

        <div className="border border-aic-line rounded-lg bg-aic-surface p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="max-w-[68ch]">
            <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
              Hub ufficiale dei collegamenti
            </p>
            <h3 className="mt-1 font-sans font-bold text-[19px] text-aic-ink">
              Documentazione istituzionale su siti web accreditati e social network verificati
            </h3>
            <p className="mt-1.5 text-[14.5px] text-aic-body">
              Televisioni nazionali, premi, brevetti, cataloghi nazionali, librerie e
              profili verificati, raccolti in un&apos;unica pagina dell&apos;archivio
              storico Altervista.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href={FONTI_HUB_URLS.altervistaHub}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors"
            >
              Apri hub ufficiale Altervista
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={FONTI_HUB_URLS.altervistaHome}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-white/70 transition-colors"
            >
              Archivio Storico Altervista
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* 8 collegamenti chiave */}
        <div>
          <h3 className="font-sans font-bold text-[15px] uppercase tracking-[0.05em] text-aic-ink mb-3">
            Collegamenti ufficiali principali
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {KEY_OFFICIAL_LINKS.map((item) => (
              <a
                key={item.url + item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-aic-line rounded-lg bg-white p-4 hover:border-aic-blue transition-colors group flex flex-col justify-between gap-2"
              >
                <div>
                  <h4 className="font-sans font-bold text-[15.5px] text-aic-blue group-hover:underline leading-snug">
                    {item.title}
                  </h4>
                  {item.description && (
                    <p className="mt-1 text-[14px] leading-[1.55] text-aic-body">
                      {item.description}
                    </p>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-aic-muted">
                  Apri fonte ufficiale
                  <ExternalLink className="w-3 h-3" />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Collegamenti raggruppati espandibili */}
        <div className="space-y-3">
          <h3 className="font-sans font-bold text-[15px] uppercase tracking-[0.05em] text-aic-ink">
            Repertorio completo dei collegamenti ufficiali
          </h3>
          <div className="border border-aic-line rounded-lg divide-y divide-aic-line bg-white overflow-hidden">
            {GROUPED_OFFICIAL_LINKS.map((group) => {
              const isOpen = !!expandedLinkGroups[group.id];
              return (
                <div key={group.id}>
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-aic-surface transition-colors cursor-pointer"
                  >
                    <div>
                      <span className="font-sans font-bold text-[16px] text-aic-ink">
                        {group.label}
                      </span>
                      <span className="block text-[13px] text-aic-muted mt-0.5 tabular-nums">
                        {group.totalNote}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-aic-blue shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-aic-muted shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <ul className="px-5 pb-4 pt-1 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 border-t border-aic-line/60 bg-aic-surface/40">
                      {group.links.map((link) => (
                        <li key={link.url + link.title}>
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-baseline gap-1.5 text-[14px] text-aic-blue hover:underline leading-snug py-1"
                          >
                            <span>{link.title}</span>
                            <ExternalLink className="w-3 h-3 shrink-0 translate-y-[1px]" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tabbed Core Sections */}
      <section id="fonti-tab-panel" className="scroll-mt-24 pt-4">
        <div
          className="flex flex-wrap items-center gap-1.5 pb-5 border-b border-aic-line"
          role="tablist"
          aria-label="Sezioni dell'Archivio delle fonti"
        >
          {(
            [
              { id: 'registri', label: `Registri, Brevetti e Fatti (${LEGAL_PROTOCOLS.length})` },
              { id: 'libri', label: `Pubblicazioni 2005–2027 (50)` },
              { id: 'zenodo', label: `CERN Zenodo DOI (${ZENODO_DEPOSITS.length})` },
              { id: 'archivio', label: 'Portali, 30 Episodi e Verifica' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={activeTab === t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-3.5 py-2 text-[13.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                activeTab === t.id
                  ? 'bg-aic-blue text-white border-aic-blue'
                  : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* TAB 1: Registri, Fonti istituzionali, Brevetti e Fatti */}
        {activeTab === 'registri' && (
          <div id="fonti-registri" className="mt-8 space-y-12 max-w-[960px]">
            <div>
              <h2 className="font-sans font-bold text-[22px] text-aic-blue">
                Fonti istituzionali importanti
              </h2>
              <p className="mt-1 text-[15px] text-aic-muted">
                I registri e le sedi che documentano le opere e i depositi: MiBAC,
                MAXXI, Capodimonte, DDS Discoteca di Stato, Deposito Legale del
                Ministero, PAN Palazzo delle Arti.
              </p>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {INSTITUTIONAL_SOURCES.map((src) => (
                  <article
                    key={src.id}
                    className="border border-aic-line rounded-lg p-5 bg-white"
                  >
                    <h3 className="font-sans font-bold text-[16.5px] text-aic-blue">
                      {src.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.6] text-aic-body">
                      {src.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-sans font-bold text-[22px] text-aic-blue">
                Brevetti e depositi — repertorio dei codici
              </h2>
              <ul className="mt-4 divide-y divide-aic-line border-t border-b border-aic-line">
                {PATENT_CODES.map((pat) => (
                  <li
                    key={pat.code}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-5 items-baseline"
                  >
                    <div className="sm:col-span-4">
                      <span className="font-sans font-bold text-[16px] text-aic-ink block">
                        {pat.title}
                      </span>
                      <span className="text-[13.5px] font-semibold text-aic-blue tabular-nums">
                        {pat.code}
                      </span>
                    </div>
                    <div className="sm:col-span-8 text-[14.5px] leading-[1.6] text-aic-body">
                      <p>{pat.details}</p>
                      {pat.url && (
                        <a
                          href={pat.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-[13.5px] font-semibold text-aic-blue hover:underline"
                        >
                          Verifica registro pubblico
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-sans font-bold text-[22px] text-aic-blue">
                Attestazioni documentali e relative fonti
              </h2>
              <ul className="mt-4 divide-y divide-aic-line border-t border-b border-aic-line">
                {DOCUMENTED_FACTS.map((fact) => (
                  <li
                    key={fact.topic}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-5 items-baseline"
                  >
                    <div className="sm:col-span-4 font-sans font-bold text-[15px] text-aic-ink">
                      {fact.topic}
                    </div>
                    <div className="sm:col-span-8 text-[14.5px] leading-[1.6] text-aic-body">
                      <p>{fact.detail}</p>
                      {fact.url && (
                        <a
                          href={fact.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-[13.5px] font-semibold text-aic-blue hover:underline"
                        >
                          {fact.urlLabel || 'Apri fonte'}
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-sans font-bold text-[20px] text-aic-ink mb-3">
                Registri legali e enti di tutela
              </h2>
              <ul className="divide-y divide-aic-line border-t border-b border-aic-line">
                {LEGAL_REGISTRIES.map((reg) => (
                  <li
                    key={reg.id}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-4 font-sans font-bold text-[15.5px] text-aic-blue">
                      {reg.entity}
                    </div>
                    <div className="sm:col-span-8 text-[15px] leading-[1.6] text-aic-body">
                      {reg.description}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-sans font-bold text-[20px] text-aic-ink mb-3">
                Certificazioni e protocolli documentati
              </h2>
              <ul className="divide-y divide-aic-line border-t border-b border-aic-line">
                {LEGAL_PROTOCOLS.map((prot) => (
                  <li key={prot.id} className="py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-sans font-bold text-[17px] text-aic-blue">
                        {prot.title}
                      </h3>
                      <span className="text-[13.5px] text-aic-muted tabular-nums">
                        {prot.date}
                      </span>
                    </div>
                    <p className="mt-1 text-[13.5px] font-semibold text-aic-ink">
                      {prot.protocol}
                      {prot.office ? ` · ${prot.office}` : ''}
                    </p>
                    <p className="mt-1 text-[15px] leading-[1.6] text-aic-body">
                      {prot.object}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* TAB 2: Tutte le pubblicazioni 2005–2027 & Amazon KDP */}
        {activeTab === 'libri' && (
          <div className="mt-8 space-y-10 max-w-[960px]">
            <div className="border border-aic-line rounded-lg bg-aic-surface p-5 sm:p-6">
              <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                50 libri pubblicati dal 2005 a oggi · 46 libri pubblicati prima dell&apos;IA
              </p>
              <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
                Tutte le pubblicazioni: date certe, ISBN e OPAC SBN
              </h2>
              <p className="mt-2 text-[15px] leading-[1.62] text-aic-body">
                Autore, ricercatore e scrittore dal 2005: 46 libri pubblicati prima
                dell&apos;intelligenza artificiale, catalogati in OPAC SBN e depositati
                MiC.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={FONTI_HUB_URLS.opacSearch}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] font-bold text-aic-blue hover:underline"
                >
                  OPAC SBN — ricerca autore Falace Luca
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.amazon.com/Luca-Falace/e/B008KI1BZC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] font-bold text-aic-blue hover:underline"
                >
                  Pagina autore Amazon
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'all', label: 'Tutte (2005–2027)' },
                    { id: 'pre_ai', label: '2005–2023 · Pre-IA (46 libri)' },
                    { id: 'recent', label: '2024–2027 · Recenti' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setBookEra(item.id)}
                    className={`px-3 py-1.5 text-[13px] font-semibold border transition-colors cursor-pointer ${
                      bookEra === item.id
                        ? 'bg-aic-blue text-white border-aic-blue'
                        : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <input
                type="search"
                value={bookQuery}
                onChange={(e) => setBookQuery(e.target.value)}
                placeholder="Cerca titolo, ISBN, SBN, anno..."
                aria-label="Filtra pubblicazioni"
                className="w-full sm:w-[260px] bg-transparent border-0 border-b border-gray-500 py-1.5 text-[14.5px] text-aic-ink placeholder:text-gray-500 focus:outline-none focus:border-aic-blue"
              />
            </div>

            <ul className="divide-y divide-aic-line border-t border-b border-aic-line">
              {filteredChronoBooks.map((item, idx) => (
                <li
                  key={`${item.year}-${item.title}-${idx}`}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-5 items-baseline"
                >
                  <div className="sm:col-span-3">
                    <span className="font-sans font-bold text-[15px] text-aic-blue tabular-nums block">
                      {item.year}
                    </span>
                    <span className="text-[12.5px] text-aic-muted tabular-nums">
                      {item.dateLabel}
                    </span>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="font-sans font-bold text-[16.5px] text-aic-ink leading-snug">
                      {item.title}
                    </h3>
                    {(item.isbn || item.sbn) && (
                      <p className="mt-0.5 text-[13px] font-semibold text-aic-blue tabular-nums">
                        {item.isbn ? `ISBN: ${item.isbn}` : ''}
                        {item.isbn && item.sbn ? ' · ' : ''}
                        {item.sbn ? `OPAC SBN: ${item.sbn}` : ''}
                      </p>
                    )}
                    {item.note && (
                      <p className="mt-1 text-[14px] text-aic-body leading-[1.55]">
                        {item.note}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {/* Amazon KDP toggle */}
            <div className="border border-aic-line rounded-lg bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => setShowKdp((v) => !v)}
                aria-expanded={showKdp}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-aic-surface transition-colors cursor-pointer"
              >
                <div>
                  <h3 className="font-sans font-bold text-[17px] text-aic-blue">
                    Libri pubblicati con Amazon KDP — ASIN e date di invio ({AMAZON_KDP_LIST.length})
                  </h3>
                  <p className="text-[13.5px] text-aic-muted mt-0.5">
                    Ordine cronologico inverso come nel documento dell&apos;autore.
                  </p>
                </div>
                {showKdp ? (
                  <ChevronUp className="w-4 h-4 text-aic-blue shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-aic-muted shrink-0" />
                )}
              </button>
              {showKdp && (
                <div className="overflow-x-auto border-t border-aic-line">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-aic-surface border-b border-aic-line text-[12px] font-bold uppercase tracking-[0.04em] text-aic-ink">
                        <th className="py-2.5 px-4">Titolo</th>
                        <th className="py-2.5 px-4">Formato</th>
                        <th className="py-2.5 px-4">ASIN</th>
                        <th className="py-2.5 px-4">Data invio</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-aic-line text-[13.5px]">
                      {AMAZON_KDP_LIST.map((row) => (
                        <tr key={row.asin + row.title} className="hover:bg-aic-surface/60">
                          <td className="py-2.5 px-4 font-semibold text-aic-ink">
                            {row.title}
                          </td>
                          <td className="py-2.5 px-4 text-aic-muted whitespace-nowrap">
                            {row.format}
                          </td>
                          <td className="py-2.5 px-4 text-aic-blue font-semibold tabular-nums whitespace-nowrap">
                            {row.asin}
                          </td>
                          <td className="py-2.5 px-4 text-aic-muted tabular-nums whitespace-nowrap">
                            {row.submittedDate}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Catalogo completo dei Portali (51 voci) */}
            <div>
              <h3 className="font-sans font-bold text-[19px] text-aic-ink mb-3 tabular-nums">
                Catalogo esteso dai portali ({filteredPortalBooks.length} di {BOOKS_CATALOG.length})
              </h3>
              <ul className="divide-y divide-aic-line border-t border-b border-aic-line">
                {filteredPortalBooks.map((book) => (
                  <li
                    key={book.id}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-5 items-baseline"
                  >
                    <div className="sm:col-span-2 font-sans font-bold text-[14.5px] text-aic-blue tabular-nums">
                      {book.year}
                    </div>
                    <div className="sm:col-span-10">
                      <h4 className="font-sans font-bold text-[16.5px] text-aic-ink">
                        {book.title}
                      </h4>
                      <p className="mt-0.5 text-[13px] text-aic-muted tabular-nums">
                        {book.publisher}
                        {book.isbn ? ` · ISBN ${book.isbn}` : ''}
                        {book.sbnCode ? ` · SBN ${book.sbnCode}` : ''}
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-4">
                        {book.sbnPermalink && (
                          <a
                            href={book.sbnPermalink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[13px] font-semibold text-aic-blue hover:underline"
                          >
                            Scheda OPAC SBN
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {book.link && (
                          <a
                            href={book.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[13px] font-semibold text-aic-blue hover:underline"
                          >
                            Scheda pubblicazione
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* TAB 3: I quattro depositi Zenodo/CERN */}
        {activeTab === 'zenodo' && (
          <div className="mt-8 space-y-6 max-w-[940px]">
            <div className="border border-aic-line rounded-lg bg-aic-surface p-5">
              <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                Archivio Digitale Scientifico dell&apos;Unione Europea · Open Access
              </p>
              <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
                I quattro depositi Zenodo/CERN
              </h2>
              <p className="mt-1.5 text-[15px] leading-[1.62] text-aic-body">
                La produzione teorica, brevettuale ed inventiva del Dott. Luca Falace è
                depositata e catalogata con indici perenni DOI sui server del CERN di
                Ginevra tramite il repository Zenodo.
              </p>
            </div>

            <ul role="list" className="space-y-5">
              {ZENODO_DEPOSITS.map((dep) => {
                const isCopied = copiedId === dep.id;
                return (
                  <li
                    key={dep.id}
                    className="border border-aic-line rounded-lg bg-white p-6"
                  >
                    <p className="text-[13px] font-semibold text-aic-muted tabular-nums">
                      {dep.published} · {dep.type} · DOI{' '}
                      <span className="text-aic-blue">{dep.doi}</span>
                    </p>
                    <h3 className="mt-1.5 font-sans font-bold text-[20px] text-aic-blue leading-snug">
                      {dep.title}
                    </h3>
                    <p className="mt-2.5 text-[15.5px] leading-[1.65] text-aic-body">
                      {dep.abstract}
                    </p>
                    <InstitutionLogoRow text="CERN Zenodo" size="xs" className="mt-3" />
                    <div className="mt-4 pt-4 border-t border-aic-line space-y-2">
                      <p className="text-[13.5px] text-aic-muted leading-[1.55]">
                        <strong className="text-aic-ink">Citazione (APA):</strong>{' '}
                        {dep.citation}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => handleCopy(dep.id, dep.citation)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-semibold border border-aic-line text-aic-ink hover:border-aic-blue hover:text-aic-blue rounded transition-colors cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#007A33]" />
                              Citazione copiata
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Copia citazione APA
                            </>
                          )}
                        </button>
                        <a
                          href={dep.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors"
                        >
                          Vedi record su Zenodo.org
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="border border-aic-line rounded-lg bg-white p-5 sm:p-6 space-y-4">
              <div className="border-b border-aic-line pb-3">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                  Sintesi tecnica · DOI {ZENODO_PAPER4_KEY_RESULTS.citationDoi}
                </p>
                <h3 className="mt-1 font-sans font-bold text-[19px] text-aic-ink leading-snug">
                  I 10 risultati scientifici formalizzati (Volume 5, §62)
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.6] text-aic-body">
                  {ZENODO_PAPER4_KEY_RESULTS.protocolNote}
                </p>
              </div>
              <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-[14px] leading-[1.55]">
                {ZENODO_PAPER4_KEY_RESULTS.results.map((res, idx) => (
                  <li key={res} className="flex items-baseline gap-2.5">
                    <span className="font-bold text-aic-blue tabular-nums w-6 shrink-0">
                      {idx + 1}.
                    </span>
                    <span className="text-aic-body">{res}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        {/* TAB 4: Origini Fondazione AIC, 30 Episodi, Catena Matematica, Portali e Livelli A/B/C */}
        {activeTab === 'archivio' && (
          <div className="mt-8 space-y-12 max-w-[960px]">
            {/* Le origini della Fondazione AIC */}
            <div id="origini-fondazione-aic" className="scroll-mt-24 space-y-4">
              <div className="border-b border-aic-line pb-3">
                <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                  Archivio Accademico e Registro Editoriale (Anno 2024)
                </p>
                <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
                  Le origini della Fondazione AIC
                </h2>
                <p className="mt-1.5 text-[15px] leading-[1.6] text-aic-body">
                  La Fondazione AIC (costituita nel 2024, inaugurata il 24 ottobre 2024 a
                  Villa Scipione, Napoli) è di proprietà intellettuale del Dott. Luca
                  Falace, presidente onorario, ideatore e fondatore. Rimane sempre
                  distinta dal futuro Progetto Fondazione Falace delle Attività
                  Intellettive Creative AIC.
                </p>
              </div>

              <div className="border border-aic-line rounded-lg bg-white p-5 flex flex-col sm:flex-row gap-5 items-start">
                <div className="flex gap-2.5 shrink-0">
                  <a
                    href="https://play.google.com/store/books/details/Luca_Falace_FONDAZIONE_DELLE_ARTI_E_DELLE_SCIENZE?id=JL9rEAAAQBAJ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-[104px] sm:w-[112px] border border-aic-line rounded overflow-hidden bg-white hover:border-aic-blue transition-colors"
                  >
                    <img
                      src="/assets/aistudio/Screenshot_20261226_164943_Chrome_f544ad1e.jpg"
                      alt="Copertina del volume FONDAZIONE DELLE ARTI E DELLE SCIENZE di Luca Falace (20 aprile 2022)"
                      loading="lazy"
                      className="w-full h-auto object-contain block"
                    />
                  </a>
                  <a
                    href="https://books.google.it/books?id=JL9rEAAAQBAJ&pg=PA99&hl=it"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-[104px] sm:w-[112px] border border-aic-line rounded overflow-hidden bg-white hover:border-aic-blue transition-colors"
                  >
                    <img
                      src="/assets/fondazione/fondazione_2022_pa99.png"
                      alt="Pagina 99 del volume FONDAZIONE DELLE ARTI E DELLE SCIENZE (2022) — bibliografia, mostre, brevetti e cataloghi"
                      loading="lazy"
                      className="w-full h-auto object-contain block"
                    />
                  </a>
                </div>
                <div className="space-y-2.5 min-w-0">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                    Documento antecedente · Pubblicato il 20 aprile 2022 · 155 pagine
                  </p>
                  <h3 className="font-sans font-bold text-[19px] leading-snug text-aic-ink">
                    FONDAZIONE DELLE ARTI E DELLE SCIENZE: Centro Culturale Arte &amp; Scienza
                  </h3>
                  <p className="text-[14.5px] leading-[1.62] text-aic-body">
                    Pubblicato ben due anni prima della costituzione della Fondazione AIC
                    (2024), questo volume raccoglie l&apos;intero progetto, l&apos;atto e
                    lo statuto della Fondazione e documenta come l&apos;idea nasca nel{' '}
                    <strong>2005</strong> (materiale registrato presso SIAE OLAF nel 2005
                    e depositato al Ministero per i Beni Culturali nel 2007). La{' '}
                    <strong>pagina 99</strong> raccoglie la rassegna di mostre, articoli,
                    brevetti e cataloghi editoriali internazionali (integrati in questa
                    pagina).
                  </p>
                  <p className="text-[13.5px] italic leading-[1.58] text-aic-body border-l-2 border-aic-blue/40 pl-3">
                    «SOCIAL BUSINESS — Progetto di una Fondazione dei Beni Culturali,
                    inerenti le attività didattiche e formative, nei riguardi di materie
                    artistiche e scientifiche per quanto concerne il patrimonio
                    culturale.» (Ideazione e Progetto: Dott. Luca Falace, E-book, 155 pp.,
                    20 aprile 2022)
                  </p>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                    <a
                      href="https://www.google.it/books/edition/FONDAZIONE_DELLE_ARTI_E_DELLE_SCIENZE/JL9rEAAAQBAJ?hl=it"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[14px] font-bold text-aic-blue hover:underline"
                    >
                      Scheda edizione Google Libri
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                    <a
                      href="https://play.google.com/store/books/details/Luca_Falace_FONDAZIONE_DELLE_ARTI_E_DELLE_SCIENZE?id=JL9rEAAAQBAJ"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[14px] font-bold text-aic-blue hover:underline"
                    >
                      Google Play Books
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                    <a
                      href="https://books.google.it/books?id=JL9rEAAAQBAJ&pg=PA99&hl=it"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[14px] font-bold text-aic-blue hover:underline"
                    >
                      Apri pagina 99 su Google Libri
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="border border-aic-line rounded-lg bg-white p-5 flex flex-col sm:flex-row gap-5 items-start">
                <div className="shrink-0 w-[104px] sm:w-[116px] border border-aic-line rounded overflow-hidden bg-[#0e1b36]">
                  <img
                    src="/assets/aistudio/Adobe_Express_20240127_2128080_1-310x480_6598e8db.png"
                    alt="Copertina del volume ARTE, SCIENZA E SINCRONICITÀ — Documentazione Completa, depositato dal notaio nel 2024"
                    loading="lazy"
                    className="w-full h-auto object-contain block"
                  />
                </div>
                <div className="space-y-2 min-w-0">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                    Pre-Atto notarile · Deposito anno 2024 · 127 pagine
                  </p>
                  <h3 className="font-sans font-bold text-[19px] leading-snug text-aic-ink">
                    ARTE, SCIENZA E SINCRONICITÀ — Documentazione Completa (Attività
                    Intellettive nei riguardi delle Arti e delle Scienze)
                  </h3>
                  <p className="text-[14.5px] leading-[1.62] text-aic-body">
                    Volume depositato dal notaio nell&apos;<strong>anno 2024</strong>{' '}
                    contenente tutta la documentazione della <strong>Fondazione AIC</strong>{' '}
                    redatta dal Dott. Luca Falace: atto, statuto, acronimo AIC e relativo
                    significato, <em>business plan</em> e <em>social model</em>. Tutto il
                    materiale è registrato presso il Ministero per i Beni Culturali con
                    diritti riservati <strong>© 2005–2024</strong>.
                  </p>
                </div>
              </div>

              <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 border border-aic-line rounded-lg bg-white p-5 text-[14.5px]">
                {FONDAZIONE_AIC_ORIGIN_SECTIONS.map((sec, idx) => (
                  <li key={sec} className="flex items-baseline gap-2.5 py-1">
                    <span className="font-bold text-aic-blue tabular-nums w-6 shrink-0">
                      {idx + 1}.
                    </span>
                    <span className="text-aic-body">{sec}</span>
                  </li>
                ))}
              </ol>

              {/* Documenti Fondazione AIC (2024) — Volume 5 §75–76 */}
              <div className="border border-aic-line rounded-lg bg-white overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowAicDocsVol5((v) => !v)}
                  aria-expanded={showAicDocsVol5}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-aic-surface transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                      Archivio Integrale · Volume 5 (§75–76) · Fondazione AIC (2024)
                    </p>
                    <h3 className="font-sans font-bold text-[18.5px] text-aic-ink mt-0.5 leading-snug">
                      Documenti Fondazione AIC (2024): 40 Corsi, Sede 850 mq &amp; 5 Aule,
                      3 Simboli Storici (2005–2023), 5 Prove di Paternità e 8 Divisioni A–H
                      (2022)
                    </h3>
                  </div>
                  {showAicDocsVol5 ? (
                    <ChevronUp className="w-4 h-4 text-aic-blue shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-aic-muted shrink-0" />
                  )}
                </button>

                {showAicDocsVol5 && (
                  <div className="border-t border-aic-line p-5 sm:p-6 space-y-8">
                    <p className="text-[14px] leading-[1.6] text-aic-body border-l-2 border-aic-blue/40 pl-3.5">
                      Documentazione storica riferita esclusivamente alla{' '}
                      <strong>Fondazione AIC (costituita nel 2024)</strong>, distinta dal
                      futuro <strong>Progetto Fondazione Falace</strong>. Include inoltre
                      riferimenti al programma <em>Club Genius</em> (integrazione delle
                      teorie di Howard Gardner e E. Paul Torrance), al registro preparatorio
                      di circa 110–130 soci e sostenitori (2023–2024) e alle perizie di
                      stima patrimoniali conservate presso il notaio.
                    </p>

                    {/* 40 Corsi formativi */}
                    <div className="space-y-3">
                      <h4 className="font-sans font-bold text-[17px] text-aic-blue border-b border-aic-line pb-2">
                        Manifesto didattico: i 40 corsi formativi
                      </h4>
                      <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {FONDAZIONE_AIC_40_COURSES.map((course) => (
                          <li
                            key={course.num}
                            className="border border-aic-line rounded bg-aic-surface/40 p-3.5 space-y-1"
                          >
                            <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-aic-blue tabular-nums">
                              Corso {course.num} · {course.category}
                            </p>
                            <p className="font-sans font-bold text-[14.5px] text-aic-ink leading-snug">
                              {course.title}
                            </p>
                            <p className="text-[13px] leading-[1.55] text-aic-body">
                              {course.description}
                            </p>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Sede 850 mq & 5 Aule */}
                    <div className="space-y-4">
                      <h4 className="font-sans font-bold text-[17px] text-aic-blue border-b border-aic-line pb-2">
                        Progetto sede 850 mq e matrice delle 5 aule
                      </h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {SEDE_850MQ_SPACES.map((space) => (
                          <li
                            key={space.area}
                            className="border border-aic-line rounded p-3.5 bg-white space-y-1"
                          >
                            <p className="font-sans font-bold text-[14px] text-aic-ink">
                              {space.area}
                            </p>
                            <p className="text-[13.5px] leading-[1.55] text-aic-body">
                              {space.detail}
                            </p>
                          </li>
                        ))}
                      </ul>
                      <div className="overflow-x-auto border border-aic-line rounded">
                        <table className="w-full text-left border-collapse text-[13.5px]">
                          <thead className="bg-aic-surface border-b border-aic-line">
                            <tr>
                              <th className="px-4 py-2.5 font-bold text-aic-ink whitespace-nowrap">
                                Aula
                              </th>
                              <th className="px-4 py-2.5 font-bold text-aic-ink">
                                Categoria corsi
                              </th>
                              <th className="px-4 py-2.5 font-bold text-aic-ink">
                                Tipologia attività
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-aic-line">
                            {SEDE_5_AULE_MATRIX.map((row) => (
                              <tr key={row.aula}>
                                <td className="px-4 py-2.5 font-bold text-aic-blue whitespace-nowrap">
                                  {row.aula}
                                </td>
                                <td className="px-4 py-2.5 font-medium text-aic-ink">
                                  {row.category}
                                </td>
                                <td className="px-4 py-2.5 text-aic-body">
                                  {row.activity}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* 3 Simboli storici */}
                    <div className="space-y-3">
                      <h4 className="font-sans font-bold text-[17px] text-aic-blue border-b border-aic-line pb-2">
                        I 3 simboli storici protocollati (2005–2023)
                      </h4>
                      <ol className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {THREE_HISTORICAL_SYMBOLS.map((sym) => (
                          <li
                            key={sym.num}
                            className="border border-aic-line rounded p-4 bg-white space-y-1.5"
                          >
                            <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-aic-blue tabular-nums">
                              Simbolo {sym.num} · {sym.period}
                            </p>
                            <p className="font-sans font-bold text-[15px] text-aic-ink">
                              {sym.name}
                            </p>
                            <p className="text-[13.5px] leading-[1.55] text-aic-body">
                              {sym.description}
                            </p>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* 5 Prove di paternità */}
                    <div className="space-y-3">
                      <h4 className="font-sans font-bold text-[17px] text-aic-blue border-b border-aic-line pb-2">
                        Le 5 prove documentali di paternità d&apos;opera (dal 2005)
                      </h4>
                      <ol className="divide-y divide-aic-line border border-aic-line rounded bg-white">
                        {FIVE_AUTHORSHIP_PROOFS.map((proof) => (
                          <li key={proof.num} className="px-4 py-3 flex items-baseline gap-3">
                            <span className="font-bold text-aic-blue tabular-nums w-5 shrink-0">
                              {proof.num}.
                            </span>
                            <div className="space-y-0.5">
                              <p className="font-sans font-bold text-[14.5px] text-aic-ink">
                                {proof.title}
                              </p>
                              <p className="text-[13.5px] leading-[1.55] text-aic-body">
                                {proof.detail}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* 8 Divisioni A-H (2022) */}
                    <div className="space-y-3">
                      <h4 className="font-sans font-bold text-[17px] text-aic-blue border-b border-aic-line pb-2">
                        Le 8 divisioni del Portale Unificato (A–H, 2022)
                      </h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {PORTAL_2022_DIVISIONS_A_H.map((div) => (
                          <li
                            key={div.code}
                            className="border border-aic-line rounded p-4 bg-white space-y-1"
                          >
                            <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                              Divisione {div.code}
                            </p>
                            <p className="font-sans font-bold text-[15px] text-aic-ink leading-snug">
                              {div.title}
                            </p>
                            <p className="text-[13.5px] leading-[1.55] text-aic-body">
                              {div.subcodes}
                            </p>
                            {div.reference && (
                              <p className="text-[12.5px] text-aic-muted pt-0.5">
                                Riferimento archivistico: {div.reference}
                              </p>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 30 Episodi Documentari — Volume 5 §77 */}
            <div id="documentari-30" className="scroll-mt-24 border border-aic-line rounded-lg bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => setShowDocEpisodes((v) => !v)}
                aria-expanded={showDocEpisodes}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-aic-surface transition-colors cursor-pointer"
              >
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                    Dietro le Quinte della Meccanica Quantistica · Volume 5 (§77)
                  </p>
                  <h2 className="font-sans font-bold text-[20px] text-aic-ink mt-0.5">
                    Copioni &amp; Sceneggiature Integrali (30 Episodi)
                  </h2>
                </div>
                {showDocEpisodes ? (
                  <ChevronUp className="w-4 h-4 text-aic-blue shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-aic-muted shrink-0" />
                )}
              </button>
              {showDocEpisodes && (
                <div className="border-t border-aic-line divide-y divide-aic-line">
                  <div className="p-5 bg-aic-surface/60 space-y-3">
                    <div className="border-l-2 border-aic-blue pl-3.5 space-y-1">
                      <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                        {DIRECTOR_MANIFESTO.title}
                      </p>
                      <p className="text-[14px] leading-[1.6] text-aic-body">
                        {DIRECTOR_MANIFESTO.text}
                      </p>
                      <p className="text-[12.5px] font-semibold text-aic-muted">
                        — {DIRECTOR_MANIFESTO.author}
                      </p>
                    </div>
                    <div className="relative max-w-[420px]">
                      <Search className="w-4 h-4 text-aic-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="search"
                        value={docEpisodeQuery}
                        onChange={(e) => setDocEpisodeQuery(e.target.value)}
                        placeholder="Filtra per numero, titolo, concetto o fonte…"
                        aria-label="Filtra i 30 episodi documentari"
                        className="w-full pl-9 pr-3 py-2 text-[14px] bg-white border border-aic-line rounded text-aic-ink focus:outline-none focus:border-aic-blue"
                      />
                    </div>
                  </div>
                  <ol className="divide-y divide-aic-line">
                    {filteredDocEpisodes.map((ep) => {
                      const isOpen = openEpisodeNum === ep.num;
                      return (
                        <li key={ep.num} className="bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenEpisodeNum((prev) => (prev === ep.num ? null : ep.num))
                            }
                            aria-expanded={isOpen}
                            className="w-full px-5 py-3.5 flex items-start justify-between gap-4 text-left hover:bg-aic-surface/50 transition-colors cursor-pointer"
                          >
                            <div className="flex items-baseline gap-3.5 min-w-0">
                              <span className="font-bold text-[13.5px] text-aic-blue tabular-nums w-7 shrink-0">
                                {ep.num}.
                              </span>
                              <div className="min-w-0">
                                <p className="font-sans font-bold text-[15px] text-aic-ink leading-snug">
                                  {ep.title}
                                </p>
                                {ep.subtitle && (
                                  <p className="text-[13px] text-aic-muted mt-0.5">
                                    {ep.subtitle}
                                  </p>
                                )}
                                <p className="text-[13.5px] text-aic-body mt-1 leading-[1.55]">
                                  {ep.shortDesc}
                                </p>
                              </div>
                            </div>
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4 text-aic-blue shrink-0 mt-1" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-aic-muted shrink-0 mt-1" />
                            )}
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-5 pt-2 sm:pl-[54px] space-y-3 border-t border-aic-line/60 bg-aic-surface/25">
                              {ep.description && (
                                <p className="text-[14px] leading-[1.6] text-aic-body">
                                  {ep.description}
                                </p>
                              )}
                              <div>
                                <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-aic-blue mb-1">
                                  Equazione associata
                                </p>
                                <p className="px-3 py-2 bg-white border border-aic-line rounded font-mono text-[13.5px] text-aic-blue overflow-x-auto">
                                  {ep.equation}
                                </p>
                              </div>
                              <div>
                                <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-aic-blue mb-1">
                                  Sceneggiatura integrale
                                </p>
                                <p className="text-[14px] leading-[1.68] text-aic-body whitespace-pre-line bg-white border border-aic-line rounded p-4">
                                  {ep.script}
                                </p>
                              </div>
                              {ep.keywords.length > 0 && (
                                <p className="text-[13px] text-aic-muted leading-[1.55]">
                                  <strong className="text-aic-ink">Parole chiave:</strong>{' '}
                                  {ep.keywords.join(' · ')}
                                </p>
                              )}
                              {ep.sources.length > 0 && (
                                <div className="text-[13px] text-aic-body">
                                  <p className="font-bold text-aic-ink mb-1">Fonti:</p>
                                  <ul className="list-disc pl-5 space-y-0.5">
                                    {ep.sources.map((src) => (
                                      <li key={src}>{src}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              {ep.playlistUrl && (
                                <a
                                  href={ep.playlistUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-aic-blue hover:underline pt-1"
                                >
                                  Apri la playlist ufficiale su YouTube
                                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                                </a>
                              )}
                            </div>
                          )}
                        </li>
                      );
                    })}
                    {filteredDocEpisodes.length === 0 && (
                      <li className="px-5 py-6 text-[14px] text-aic-muted">
                        Nessun episodio corrisponde ai criteri di ricerca.
                      </li>
                    )}
                  </ol>
                </div>
              )}
            </div>

            {/* Biblioteca digitale: 6 Anteprime Editoriali SBN & Opera Omnia Antologia (7 Dipartimenti) */}
            <div
              id="biblioteca-anteprime-sbn"
              className="scroll-mt-24 border border-aic-line rounded-lg bg-white overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setShowPreviewsVol5((v) => !v)}
                aria-expanded={showPreviewsVol5}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-aic-surface transition-colors cursor-pointer"
              >
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                    Archivio Integrale · Volume 5 (§69) · Protocollo SBN
                  </p>
                  <h2 className="font-sans font-bold text-[20px] text-aic-ink mt-0.5 leading-snug">
                    Biblioteca digitale: 6 Anteprime Editoriali SBN &amp; Opera Omnia
                    Antologia (7 Dipartimenti)
                  </h2>
                </div>
                {showPreviewsVol5 ? (
                  <ChevronUp className="w-4 h-4 text-aic-blue shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-aic-muted shrink-0" />
                )}
              </button>
              {showPreviewsVol5 && (
                <div className="border-t border-aic-line p-5 sm:p-6 space-y-8">
                  <div className="space-y-3">
                    <h3 className="font-sans font-bold text-[17px] text-aic-blue border-b border-aic-line pb-2">
                      Opera Omnia Antologia — I 7 Dipartimenti (I–VII)
                    </h3>
                    <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {OPERA_OMNIA_7_DEPARTMENTS.map((dept) => (
                        <li
                          key={dept.roman}
                          className="border border-aic-line rounded p-4 bg-white space-y-1"
                        >
                          <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                            Dipartimento {dept.roman}
                          </p>
                          <p className="font-sans font-bold text-[15px] text-aic-ink leading-snug">
                            {dept.title}
                          </p>
                          <p className="text-[13.5px] leading-[1.55] text-aic-body">
                            {dept.description}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-sans font-bold text-[17px] text-aic-blue border-b border-aic-line pb-2">
                      Le 6 anteprime editoriali SBN a consultazione limitata
                    </h3>
                    <ul className="divide-y divide-aic-line border border-aic-line rounded overflow-hidden">
                      {BOOK_EDITORIAL_PREVIEWS_6.map((preview) => {
                        const isOpen = openPreviewId === preview.id;
                        return (
                          <li key={preview.id} className="bg-white">
                            <button
                              type="button"
                              onClick={() =>
                                setOpenPreviewId((prev) =>
                                  prev === preview.id ? null : preview.id
                                )
                              }
                              aria-expanded={isOpen}
                              className="w-full px-4 py-3.5 flex items-start justify-between gap-4 text-left hover:bg-aic-surface/50 transition-colors cursor-pointer"
                            >
                              <div className="space-y-0.5 min-w-0">
                                <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-aic-blue tabular-nums">
                                  {preview.year} · {preview.publisher} · {preview.identifier}
                                </p>
                                <p className="font-sans font-bold text-[15.5px] text-aic-ink leading-snug">
                                  {preview.title}
                                </p>
                                <p className="text-[12.5px] text-aic-muted">
                                  Consultazione parziale autorizzata sino a p.{' '}
                                  {preview.stopPage}
                                </p>
                              </div>
                              {isOpen ? (
                                <ChevronUp className="w-4 h-4 text-aic-blue shrink-0 mt-1" />
                              ) : (
                                <ChevronDown className="w-4 h-4 text-aic-muted shrink-0 mt-1" />
                              )}
                            </button>
                            {isOpen && (
                              <div className="px-4 pb-5 pt-2 border-t border-aic-line/60 bg-aic-surface/25 space-y-4">
                                {preview.sections.map((sec) => (
                                  <div key={sec.heading} className="space-y-1">
                                    <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                                      {sec.heading}
                                    </p>
                                    <p className="text-[14px] leading-[1.65] text-aic-body">
                                      {sec.text}
                                    </p>
                                  </div>
                                ))}
                                <p className="text-[13px] italic leading-[1.55] text-aic-muted border-l-2 border-aic-blue/40 pl-3">
                                  {preview.copyrightNotice}
                                </p>
                                {preview.externalUrl && (
                                  <a
                                    href={preview.externalUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-aic-blue hover:underline"
                                  >
                                    Acquista o consulta il volume integrale
                                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                                  </a>
                                )}
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* La Catena della Prova Matematica: Cinque Stazioni */}
            <div id="catena-matematica" className="scroll-mt-24 space-y-4">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                  Formalizzazione Matematica · Trilogia AIC-EC Vol. III
                </p>
                <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
                  La Catena della Prova Matematica: Cinque Stazioni
                </h2>
              </div>
              <ol className="space-y-3">
                {MATH_STATIONS_5.map((st) => (
                  <li
                    key={st.num}
                    className="border border-aic-line rounded-lg bg-white p-5"
                  >
                    <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                      Stazione {st.num}
                    </p>
                    <h3 className="mt-1 font-sans font-bold text-[17.5px] text-aic-ink">
                      {st.title}
                    </h3>
                    <p className="mt-2 px-3 py-2 bg-aic-surface border border-aic-line rounded font-mono text-[13.5px] text-aic-blue overflow-x-auto">
                      {st.formula}
                    </p>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-aic-body">
                      {st.explanation}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Approfondimenti: Tutti i Portali del Progetto Fondazione Falace */}
            <PortalsSpotlight
              variant="compact"
              heading="Approfondimenti — Archivio dei Portali 1, 2, 3 e Hub Unificato"
            />
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  onOpenEnciclopedia('');
                  onNavigate('enciclopedia');
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-[14px] font-bold border-2 border-aic-ink text-aic-ink bg-white rounded hover:bg-aic-surface transition-colors cursor-pointer"
              >
                Consulta l&apos;Enciclopedia AIC interna
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Livelli di verifica */}
            <div>
              <h2 className="font-sans font-bold text-[20px] text-aic-blue mb-3">
                Livelli di verifica
              </h2>
              <ul className="divide-y divide-aic-line border border-aic-line rounded-lg bg-white overflow-hidden">
                {VERIFICATION_LEVELS.map((lvl) => (
                  <li key={lvl.code} className="px-5 py-3.5 flex items-baseline gap-4">
                    <span className="font-sans font-bold text-[15px] text-aic-blue w-6 shrink-0">
                      {lvl.code}
                    </span>
                    <span className="text-[14.5px] text-aic-body leading-[1.55]">
                      {lvl.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* Fonti supplementari dai Volumi 1–5 dell'Archivio Integrale */}
      <section
        id="fonti-archivio-volumi"
        aria-labelledby="fonti-archivio-volumi-title"
        className="pt-8 border-t border-aic-line space-y-6"
      >
        <div className="max-w-[920px] space-y-2">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Repertorio integrativo · Archivio Integrale dei Portali 1, 2 e 4 (Volumi 1–5)
          </p>
          <h2
            id="fonti-archivio-volumi-title"
            className="font-sans font-bold text-[22px] sm:text-[24px] text-aic-blue"
          >
            Ulteriori fonti documentali, registri, album e archivi verificati
          </h2>
          <p className="text-[15px] leading-[1.65] text-aic-body">
            Selezione ordinata e verificata delle attestazioni, degli identificativi
            editoriali, degli album fotografici completi e delle fonti storiche estratte
            dai cinque volumi PDF allegati, con ripristino dei riferimenti nominali
            completi per Lucio Falace e Paolo Falace.
          </p>
        </div>

        <div className="space-y-6">
          {[...SUPPLEMENTARY_ARCHIVAL_SOURCES, ...VOLUME5_EXTRA_ARCHIVE_GROUPS].map((group) => (
            <div
              key={group.id}
              className="border border-aic-line rounded-lg bg-white overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-aic-line bg-aic-surface space-y-1.5">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                  {group.volumeRef}
                </p>
                <h3 className="font-sans font-bold text-[18px] text-aic-ink">
                  {group.title}
                </h3>
                <p className="text-[14px] leading-[1.6] text-aic-body max-w-[78ch]">
                  {group.intro}
                </p>
                <InstitutionLogoRow text={group.logoHint} size="xs" className="pt-1" />
              </div>
              <ul className="divide-y divide-aic-line">
                {group.items.map((item) => (
                  <li
                    key={`${group.id}-${item.label}`}
                    className="px-5 py-3 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-[14.5px] font-semibold text-aic-ink leading-snug">
                        {item.label}
                      </p>
                      <p className="text-[13.5px] leading-[1.55] text-aic-muted">
                        {item.detail}
                      </p>
                    </div>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 inline-flex items-center gap-1 text-[13px] font-bold text-aic-blue hover:underline mt-0.5"
                      >
                        Apri fonte
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Registro Integrato Garanzie */}
      <section aria-labelledby="garanzie-fonti-title" className="pt-8 border-t border-aic-line max-w-[920px]">
        <h2
          id="garanzie-fonti-title"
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
      <section aria-labelledby="indice-cronologico-fonti" className="max-w-[920px]">
        <div className="border border-aic-line rounded-lg bg-white p-5 sm:p-6">
          <h2
            id="indice-cronologico-fonti"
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
