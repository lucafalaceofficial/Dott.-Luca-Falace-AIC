import { useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  Globe,
} from 'lucide-react';
import { InstitutionLogoRow } from './InstitutionLogo';
import { PortalsSpotlight } from './PortalsSpotlight';
import {
  BIO_ASSET_SUMMARY,
  BIO_BOOKS_CATALOG,
  BIO_CAREER,
  BIO_DEPOSIT_GROUPS,
  BIO_DISCIPLINES,
  BIO_EDUCATION,
  BIO_EXHIBITIONS,
  BIO_FOUNDATION_OVERVIEW,
  BIO_FRAMEWORK,
  BIO_FRAMEWORK_COMPONENTS,
  BIO_INVENTIONS_FDL,
  BIO_LINK_GROUPS,
  BIO_METRICS,
  BIO_MUSIC,
  BIO_NO_ISBN_BOOKS,
  BIO_OPAC_RECORDS,
  BIO_PATENTS,
  BIO_PRINCIPLES,
  BIO_PROTECTION_ENTITIES,
  BIO_QUANT_PARAMS,
  BIO_TEACHING,
  BIO_TREATISES,
} from '../data/biografiaData';
import { ZENODO_DEPOSITS } from '../data/portalCatalogs';
import type { SectionId } from '../data/siteContent';
import type { EraId } from '../data/unifiedTimeline';

interface BiografiaPageProps {
  onSelectPeriod: (periodId: EraId, phaseFilter?: string) => void;
  onNavigate: (section: SectionId) => void;
}

const BIO_NAV = [
  { id: 'bio-sintesi', label: 'Framework e QQE (2003)' },
  { id: 'bio-competenze', label: 'Riepilogo asset' },
  { id: 'bio-formazione', label: 'Formazione' },
  { id: 'bio-docenza', label: 'Docenza' },
  { id: 'bio-carriera', label: 'Carriera' },
  { id: 'bio-ricerca', label: 'Ricerca e Zenodo' },
  { id: 'bio-brevetti', label: 'Brevetti e 41 Codici FDL' },
  { id: 'bio-mostre', label: 'Mostre e opere' },
  { id: 'bio-volumi', label: 'Pubblicazioni e OPAC SBN' },
  { id: 'bio-musica', label: 'Musica 432 Hz' },
  { id: 'bio-depositi', label: 'Depositi e 6 enti' },
  { id: 'bio-fondazione', label: 'Fondazione e portali' },
  { id: 'bio-link', label: 'Tutti i link ufficiali' },
];

export function BiografiaPage({ onSelectPeriod, onNavigate }: BiografiaPageProps) {
  const [showFullPdf, setShowFullPdf] = useState(false);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    'links-zenodo-portali': true,
    'links-tv-premi-brevetti': true,
    'links-biblioteche-librerie': true,
    'links-articoli-musica-media': true,
    'links-social-archivio': true,
  });

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="mt-8 space-y-12 max-w-[960px]">
      {/* Intestazione documentale con accesso al PDF 2026 e alla biografia estesa Base44 */}
      <section
        aria-label="Documenti ufficiali e consultazione biografica"
        className="border border-aic-line rounded-lg bg-aic-surface p-5 sm:p-6 space-y-4"
      >
        <div className="space-y-2">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            {BIO_FRAMEWORK.documentTitle} · {BIO_FRAMEWORK.birth}
          </p>
          <h2 className="font-sans font-bold text-[22px] sm:text-[24px] text-aic-ink leading-tight">
            {BIO_FRAMEWORK.documentSubtitle}
          </h2>
          <p className="text-[14.5px] font-semibold text-aic-body">
            {BIO_FRAMEWORK.qualification}
          </p>
          <p className="text-[14.5px] text-aic-muted">{BIO_FRAMEWORK.disciplines}</p>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={() => setShowFullPdf((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-[14px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>
              {showFullPdf
                ? 'Chiudi visualizzatore PDF (57 pp.)'
                : 'Leggi qui la biografia integrale (PDF · 57 pp.)'}
            </span>
          </button>
          <a
            href={BIO_FRAMEWORK.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-[14px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-aic-blue hover:text-white transition-colors"
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>{BIO_FRAMEWORK.pdfLabel}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
          <a
            href={BIO_FRAMEWORK.externalBioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-[14px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-aic-blue hover:text-white transition-colors"
          >
            <Globe className="w-4 h-4 shrink-0" />
            <span>{BIO_FRAMEWORK.externalBioLabel}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
          <button
            type="button"
            onClick={() => onSelectPeriod('all')}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-[14px] font-bold border border-aic-line text-aic-ink bg-white rounded hover:border-aic-blue hover:text-aic-blue transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Consulta la Timeline (151 schede)</span>
          </button>
        </div>

        {showFullPdf && (
          <div className="border border-aic-line rounded-lg overflow-hidden bg-white">
            <iframe
              src={BIO_FRAMEWORK.pdfUrl}
              title="Dott. Luca Falace — Biografia Integrale 2026 (57 pagine)"
              className="w-full h-[760px] border-0"
            />
          </div>
        )}

        <div className="pt-2 border-t border-aic-line/80 flex flex-wrap items-center gap-3">
          <span className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-muted">
            Enti e riscontri:
          </span>
          <InstitutionLogoRow
            text="MiBAC UIBM OPAC SBN CERN Zenodo Discoteca di Stato MAXXI Ecomondo Confindustria RAI 2 Mediaset Italia 1"
            size="xs"
          />
        </div>
      </section>

      {/* Indice interno */}
      <nav
        aria-label="Indice integrale della pagina Biografia"
        className="flex flex-wrap gap-x-4 gap-y-2 border-b border-aic-line pb-4"
      >
        {BIO_NAV.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="text-[13.5px] font-semibold text-aic-blue hover:underline whitespace-nowrap"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Premessa e Research Framework */}
      <section id="bio-sintesi" className="scroll-mt-24 space-y-5">
        <div className="border-b border-aic-line pb-2.5">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Premessa — Natura e finalità del documento (2005–2026)
          </p>
          <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
            Biografia integrale e Research Framework
          </h2>
        </div>

        <div className="space-y-4 text-[16px] leading-[1.68] text-aic-body max-w-[76ch]">
          {BIO_FRAMEWORK.introParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
          <p className="border-l-2 border-aic-blue pl-4 text-[15.5px] text-aic-ink bg-aic-surface/60 py-3 pr-4">
            <strong>Riferimento metodologico QQE (2003):</strong> {BIO_FRAMEWORK.qqeNote}
          </p>
          <p>
            <strong>Governance e arco trentennale:</strong> {BIO_FRAMEWORK.governance}{' '}
            {BIO_FRAMEWORK.anniversaryNote}
          </p>
        </div>

        <div className="border border-aic-line rounded-lg bg-white p-5 space-y-2.5">
          <h3 className="font-sans font-bold text-[15px] uppercase tracking-[0.04em] text-aic-blue">
            Le nove componenti integrate nel Research Framework
          </h3>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5 text-[14.5px] leading-[1.55] text-aic-body list-decimal pl-5">
            {BIO_FRAMEWORK_COMPONENTS.map((comp) => (
              <li key={comp}>{comp}</li>
            ))}
          </ol>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          {BIO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="border border-aic-line rounded-lg bg-white p-4"
            >
              <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-aic-muted">
                {metric.label}
              </p>
              <p className="mt-1 font-sans font-bold text-[24px] text-aic-blue leading-tight tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-[12.5px] leading-[1.4] text-aic-body">
                {metric.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Sintesi quantitativa asset */}
      <section id="bio-competenze" className="scroll-mt-24 space-y-4">
        <div className="border-b border-aic-line pb-2.5">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Sintesi quantitativa integrale degli asset documentati
          </p>
          <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
            Competenze, produzioni e certificazioni
          </h2>
        </div>
        <div className="border border-aic-line rounded-lg bg-white overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <tbody className="divide-y divide-aic-line text-[14.5px]">
              {BIO_ASSET_SUMMARY.map((row) => (
                <tr key={row.label}>
                  <th
                    scope="row"
                    className="py-3 px-4 font-bold text-aic-ink sm:w-[34%] align-top"
                  >
                    {row.label}
                  </th>
                  <td className="py-3 px-4 text-aic-body leading-[1.55]">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Formazione */}
      <section id="bio-formazione" className="scroll-mt-24 space-y-4">
        <div className="border-b border-aic-line pb-2.5">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Titoli di studio e specializzazioni (1985–2018)
          </p>
          <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
            Formazione accademica e tecnica
          </h2>
        </div>
        <ul className="divide-y divide-aic-line border-t border-b border-aic-line">
          {BIO_EDUCATION.map((item) => (
            <li
              key={item.title}
              className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5 items-baseline"
            >
              <div className="sm:col-span-3 font-sans font-bold text-[14.5px] text-aic-blue tabular-nums">
                {item.period}
              </div>
              <div className="sm:col-span-9 space-y-1.5">
                <h3 className="font-sans font-bold text-[18px] text-aic-ink leading-snug">
                  {item.title}
                </h3>
                <p className="text-[14px] font-semibold text-aic-muted">
                  {item.institution}
                </p>
                <p className="text-[15px] leading-[1.62] text-aic-body">
                  {item.details}
                </p>
                {item.highlights && (
                  <ul className="mt-2 space-y-1 pl-4 list-disc text-[14px] text-aic-ink">
                    {item.highlights.map((h) => (
                      <li key={h} className="tabular-nums">
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Docenza */}
      <section id="bio-docenza" className="scroll-mt-24 space-y-4">
        <div className="border-b border-aic-line pb-2.5">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Istituti superiori e discipline insegnate (2005–2016)
          </p>
          <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
            Attività di docenza
          </h2>
        </div>
        <p className="text-[15.5px] leading-[1.65] text-aic-body max-w-[76ch]">
          Docenza in Storia dell&apos;Arte presso quattro istituti secondari superiori
          con approccio interdisciplinare che integra metodologia storico-artistica,
          antropologia culturale, archetipi junghiani, fenomenologia della sincronicità
          e storia delle tradizioni popolari.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {BIO_TEACHING.map((t) => (
            <article
              key={`${t.institute}-${t.period}`}
              className="border border-aic-line rounded-lg bg-white p-4"
            >
              <p className="text-[12.5px] font-bold text-aic-blue tabular-nums">
                {t.period}
              </p>
              <h3 className="mt-1 font-sans font-bold text-[17px] text-aic-ink">
                {t.institute}
              </h3>
              <p className="mt-1 text-[14px] leading-[1.5] text-aic-body">{t.scope}</p>
            </article>
          ))}
        </div>
        <div className="border border-aic-line rounded-lg bg-aic-surface/50 p-5">
          <h3 className="font-sans font-bold text-[14px] uppercase tracking-[0.05em] text-aic-ink mb-2.5">
            Materie e ambiti disciplinari
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[14px] text-aic-body list-disc pl-5">
            {BIO_DISCIPLINES.map((disc, idx) => (
              <li key={`${disc}-${idx}`}>{disc}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Carriera imprenditoriale e dirigenziale */}
      <section id="bio-carriera" className="scroll-mt-24 space-y-4">
        <div className="border-b border-aic-line pb-2.5">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Direzione aziendale, editoria e innovazione industriale (1982–2026)
          </p>
          <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
            Attività imprenditoriale e dirigenziale
          </h2>
        </div>
        <ul className="divide-y divide-aic-line border-t border-b border-aic-line">
          {BIO_CAREER.map((role) => (
            <li
              key={`${role.period}-${role.role}`}
              className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5 items-baseline"
            >
              <div className="sm:col-span-3 font-sans font-bold text-[14.5px] text-aic-blue tabular-nums">
                {role.period}
              </div>
              <div className="sm:col-span-9 space-y-1.5">
                <h3 className="font-sans font-bold text-[17.5px] text-aic-ink leading-snug">
                  {role.role}
                </h3>
                <p className="text-[14px] font-semibold text-aic-muted">
                  {role.organization}
                </p>
                <p className="text-[15px] leading-[1.62] text-aic-body">
                  {role.description}
                </p>
                {role.milestones && (
                  <ul className="mt-2 space-y-1 pl-4 list-disc text-[14px] text-aic-body">
                    {role.milestones.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                )}
                {role.logoHint && (
                  <InstitutionLogoRow
                    text={role.logoHint}
                    size="xs"
                    className="mt-2.5"
                  />
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Ricerca scientifica e Zenodo */}
      <section id="bio-ricerca" className="scroll-mt-24 space-y-5">
        <div className="border-b border-aic-line pb-2.5">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Metodo AIC · Legge S = φ(f) · Esperimento EEG 2014 · Tetralogia Zenodo
          </p>
          <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
            Ricerca scientifica e corpus matematico AIC-EC-HZ
          </h2>
        </div>

        <div className="space-y-3 text-[15.5px] leading-[1.66] text-aic-body max-w-[76ch]">
          <p>
            La Teoria del Sincronismo Creativo si è sviluppata attraverso il Metodo
            delle Attività Intellettive Creative (AIC), in cui i processi artistici,
            inventivi, scientifici e imprenditoriali sono impiegati sistematicamente
            quali strumenti di indagine e verifica teorica. Le sincronicità operano in
            entrambe le direzioni temporali — retrocausalità hertziana:{' '}
            <strong className="font-mono text-[14px] text-aic-blue">
              S(Δt) = φ(f, t0 ± Δt)
            </strong>{' '}
            — estendendo le equazioni di Dirac, Maxwell e del tensore di Einstein
            mediante il campo scalare EC (φ).
          </p>
          <p>
            <strong>Sperimentazione scientifica diretta — Esperimento EEG (2014):</strong>{' '}
            presso Città della Scienza, con un team di ingegneri comprendente
            collaboratori NASA, sono stati utilizzati caschetti EEG per misurare in
            tempo reale le onde cerebrali (Delta, Theta, Alpha, Beta, Gamma) e valutare
            le connessioni empatiche in oltre 200 soggetti, ispirandosi agli studi di
            Edward Hall sulla dimensione nascosta delle relazioni interpersonali. Da
            tale ricerca ha avuto origine il sistema <strong>AIC-Sync© (2024)</strong>,
            che integra EEG, HRV, moduli comportamentali e feedback bio-adattivi
            (luci, suoni, vibrazioni).
          </p>
        </div>

        <div className="border border-aic-line rounded-lg bg-white overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-aic-surface border-b border-aic-line text-[12px] font-bold uppercase tracking-[0.04em] text-aic-ink">
                <th className="py-2.5 px-4">Parametro</th>
                <th className="py-2.5 px-4">Valore / Riferimento</th>
                <th className="py-2.5 px-4">Nota documentale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-aic-line text-[14px]">
              {BIO_QUANT_PARAMS.map((row) => (
                <tr key={row.parameter}>
                  <td className="py-3 px-4 font-bold text-aic-ink whitespace-nowrap">
                    {row.parameter}
                  </td>
                  <td className="py-3 px-4 font-semibold text-aic-blue tabular-nums whitespace-nowrap">
                    {row.value}
                  </td>
                  <td className="py-3 px-4 text-aic-body leading-[1.5]">
                    {row.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-3">
          <h3 className="font-sans font-bold text-[17.5px] text-aic-ink">
            I quattro depositi scientifici su CERN Zenodo (DOI permanenti)
          </h3>
          <ul className="divide-y divide-aic-line border border-aic-line rounded-lg bg-white overflow-hidden">
            {ZENODO_DEPOSITS.map((dep) => (
              <li key={dep.doi} className="p-4 space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[12.5px] font-bold text-aic-blue tabular-nums">
                    {dep.published} · DOI {dep.doi}
                  </span>
                  <InstitutionLogoRow text="CERN Zenodo" size="xs" />
                </div>
                <h4 className="font-sans font-bold text-[15.5px] text-aic-ink">
                  {dep.title}
                </h4>
                <p className="text-[14px] text-aic-body leading-[1.55]">
                  {dep.abstract}
                </p>
                <a
                  href={dep.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-aic-blue hover:underline"
                >
                  <span>Consulta il deposito su Zenodo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Brevetti e 41 Codici FDL */}
      <section id="bio-brevetti" className="scroll-mt-24 space-y-6">
        <div className="border-b border-aic-line pb-2.5">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            UIBM · WIPO PCT · Google Patents · Falace Design Lab
          </p>
          <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
            Brevetti industriali e archivio delle 41 invenzioni
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BIO_PATENTS.map((patent) => (
            <article
              key={patent.id}
              className="border border-aic-line rounded-lg bg-white p-5 space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <p className="text-[12px] font-bold uppercase tracking-[0.04em] text-aic-blue">
                  {patent.status}
                </p>
                <h3 className="font-sans font-bold text-[17.5px] text-aic-ink leading-snug">
                  {patent.title}
                </h3>
                <p className="font-mono text-[12.5px] text-aic-muted break-all">
                  {patent.code}
                </p>
                {patent.fdlCode && (
                  <p className="font-mono text-[11.5px] text-aic-muted break-all">
                    Codice FDL: {patent.fdlCode}
                  </p>
                )}
                <p className="text-[13px] text-aic-muted tabular-nums">
                  Deposito: {patent.filingDate} · Pubblicazione:{' '}
                  {patent.publicationDate}
                </p>
                <p className="text-[14.5px] leading-[1.6] text-aic-body">
                  {patent.summary}
                </p>
              </div>
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <InstitutionLogoRow text={patent.logoHint} size="xs" />
                {patent.url && (
                  <a
                    href={patent.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-aic-blue hover:underline"
                  >
                    <span>Verifica fonte ufficiale</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="space-y-4 pt-2">
          <div>
            <h3 className="font-sans font-bold text-[19px] text-aic-ink">
              Elenco completo delle 41 invenzioni — Sistema Codici FDL (Falace Design Lab)
            </h3>
            <p className="mt-1 text-[14px] text-aic-muted">
              Certificato in data certa tramite il volume «Invenzioni e Brevetti: I
              Codici FDL delle Invenzioni» (2018, ISBN 978-1-7314-7706-3). I dettagli
              tecnici delle invenzioni non ancora brevettate sono riservati fino al
              deposito brevettuale.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BIO_INVENTIONS_FDL.map((cat) => (
              <div
                key={cat.category}
                className="border border-aic-line rounded-lg bg-white p-4 space-y-2.5"
              >
                <h4 className="font-sans font-bold text-[14.5px] uppercase tracking-[0.04em] text-aic-blue border-b border-aic-line pb-1.5">
                  {cat.category}
                </h4>
                <ul className="space-y-2 text-[13.5px]">
                  {cat.items.map((item) => (
                    <li
                      key={`${item.code}-${item.name}`}
                      className="leading-[1.45]"
                    >
                      <span className="font-bold text-aic-ink">{item.name}</span>
                      <span className="block font-mono text-[12px] text-aic-muted break-all">
                        {item.code}
                      </span>
                      {item.note && (
                        <span className="block text-[12.5px] text-aic-body mt-0.5">
                          {item.note}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mostre e opere */}
      <section id="bio-mostre" className="scroll-mt-24 space-y-6">
        <div className="border-b border-aic-line pb-2.5">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Esposizioni, televisione e museografia (1995–2014)
          </p>
          <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
            Mostre, dimostrazioni e opere catalogate
          </h2>
        </div>

        <ul className="divide-y divide-aic-line border-t border-b border-aic-line">
          {BIO_EXHIBITIONS.map((ex) => (
            <li
              key={`${ex.date}-${ex.title}`}
              className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-5 items-baseline"
            >
              <div className="sm:col-span-3 font-sans font-bold text-[14px] text-aic-blue tabular-nums">
                {ex.date}
              </div>
              <div className="sm:col-span-9 space-y-1">
                <h3 className="font-sans font-bold text-[16.5px] text-aic-ink">
                  {ex.title}
                </h3>
                <p className="text-[13.5px] font-semibold text-aic-muted">
                  {ex.venue}
                </p>
                <p className="text-[14.5px] leading-[1.58] text-aic-body">
                  {ex.description}
                </p>
                <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                  <InstitutionLogoRow text={ex.logoHint} size="xs" />
                  {ex.url && (
                    <a
                      href={ex.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-aic-blue hover:underline"
                    >
                      <span>Documentazione evento</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="border border-aic-line rounded-lg bg-aic-surface/50 p-5 space-y-3">
          <h3 className="font-sans font-bold text-[17px] text-aic-ink">
            Catalogo integrale delle 250 opere visive registrate MiC/MiBAC
          </h3>
          <p className="text-[14.5px] leading-[1.6] text-aic-body">
            Per coerenza documentale e assenza di selezioni parziali, l&apos;intero
            corpus delle 250 opere visive non viene ridotto a un estratto: è
            consultabile integralmente negli archivi ufficiali esterni e nella
            documentazione PDF completa (57 pagine).
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://www.flickr.com/photos/lucafalacegeniusom/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors"
            >
              <span>Archivio Flickr integrale (1.014 foto)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.artmajeur.com/lucafalace"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-aic-blue hover:text-white transition-colors"
            >
              <span>Catalogo Artmajeur</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={BIO_FRAMEWORK.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold border border-aic-line text-aic-ink bg-white rounded hover:border-aic-blue hover:text-aic-blue transition-colors"
            >
              <span>Biografia integrale PDF (57 pp.)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <InstitutionLogoRow text="MiBAC MAXXI Capodimonte PAN Napoli" size="xs" />
        </div>
      </section>

      {/* Trattato, catalogo e OPAC SBN */}
      <section id="bio-volumi" className="scroll-mt-24 space-y-8">
        <div className="border-b border-aic-line pb-2.5">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            50 pubblicazioni · 49 monografie OPAC SBN · Rilevazioni Amazon e ICCU
          </p>
          <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
            Trattato AIC-EC-HZ, catalogo editoriale integrale e OPAC SBN
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BIO_TREATISES.map((tr) => (
            <article
              key={tr.label}
              className="border border-aic-line rounded-lg bg-white p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                  {tr.label}
                </p>
                <h3 className="font-sans font-bold text-[15.5px] text-aic-ink leading-snug">
                  {tr.title}
                </h3>
                <p className="text-[13px] text-aic-muted tabular-nums">
                  {tr.published}
                </p>
                <p className="text-[13px] text-aic-body tabular-nums">
                  {tr.physical}
                </p>
                <p className="text-[12.5px] font-semibold text-aic-ink tabular-nums">
                  {tr.identifiers}
                </p>
                {tr.rankings && (
                  <ul className="pt-1 space-y-1 text-[12.5px] text-aic-body list-disc pl-4">
                    {tr.rankings.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="pt-2 border-t border-aic-line/70 flex items-center justify-between gap-2">
                <InstitutionLogoRow
                  text={tr.doi ? 'CERN Zenodo' : 'MiBAC'}
                  size="xs"
                />
                <a
                  href={tr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[13px] font-bold text-aic-blue hover:underline whitespace-nowrap"
                >
                  <span>Scheda Amazon</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="space-y-3">
          <h3 className="font-sans font-bold text-[18.5px] text-aic-ink">
            Catalogo integrale delle opere pubblicate (2005–2026 ·{' '}
            {BIO_BOOKS_CATALOG.length} schede)
          </h3>
          <ul className="divide-y divide-aic-line border border-aic-line rounded-lg bg-white overflow-hidden">
            {BIO_BOOKS_CATALOG.map((book) => (
              <li key={`${book.title}-${book.details}`} className="p-4 space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-sans font-bold text-[15.5px] text-aic-ink">
                    {book.title}
                  </h4>
                  {book.category && (
                    <span className="text-[12px] font-bold uppercase tracking-[0.04em] text-aic-blue">
                      {book.category}
                    </span>
                  )}
                </div>
                <p className="text-[13.5px] text-aic-body leading-[1.55]">
                  {book.details}
                </p>
                {book.extra && (
                  <p className="text-[13px] text-aic-muted leading-[1.5]">
                    {book.extra}
                  </p>
                )}
                <InstitutionLogoRow
                  text={`${book.title} ${book.details} ${book.extra ?? ''}`}
                  size="xs"
                  className="pt-1 flex"
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-sans font-bold text-[18.5px] text-aic-ink">
            Pubblicazioni senza ISBN — Archivio e Depositi (
            {BIO_NO_ISBN_BOOKS.length} titoli)
          </h3>
          <ul className="divide-y divide-aic-line border border-aic-line rounded-lg bg-white overflow-hidden">
            {BIO_NO_ISBN_BOOKS.map((book) => (
              <li key={book.title} className="p-4 space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-sans font-bold text-[15.5px] text-aic-ink">
                    {book.title}
                  </h4>
                  {book.category && (
                    <span className="text-[12px] font-bold text-aic-blue tabular-nums">
                      {book.category}
                    </span>
                  )}
                </div>
                <p className="text-[13.5px] text-aic-body leading-[1.55]">
                  {book.details}
                </p>
                <InstitutionLogoRow
                  text={`${book.title} ${book.details}`}
                  size="xs"
                  className="pt-1 flex"
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-sans font-bold text-[18.5px] text-aic-ink">
            Schede dettagliate del Catalogo Nazionale OPAC SBN (7 record)
          </h3>
          <ul className="divide-y divide-aic-line border border-aic-line rounded-lg bg-white overflow-hidden">
            {BIO_OPAC_RECORDS.map((rec) => (
              <li key={rec.bid} className="p-4 sm:p-5 space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-sans font-bold text-[16px] text-aic-ink">
                    <span className="text-aic-blue tabular-nums mr-2">
                      {rec.index}
                    </span>
                    {rec.title}
                  </h4>
                  <span className="text-[13px] font-bold text-aic-blue tabular-nums">
                    {rec.sbnCode}
                  </span>
                </div>
                <p className="text-[13.5px] text-aic-body">
                  {rec.publication} · {rec.physical}
                  {rec.isbn ? ` · ISBN ${rec.isbn}` : ''}
                </p>
                <p className="text-[13px] text-aic-muted">
                  <strong className="text-aic-ink">Localizzazioni:</strong>{' '}
                  {rec.libraries.join(' · ')}
                </p>
                <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                  <InstitutionLogoRow
                    text={`OPAC SBN ${rec.title} ${rec.libraries.join(' ')}`}
                    size="xs"
                  />
                  <a
                    href={rec.permalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-aic-blue hover:underline"
                  >
                    <span>Permalink SBN ({rec.bid})</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Musica 432 Hz */}
      <section id="bio-musica" className="scroll-mt-24 space-y-4">
        <div className="border-b border-aic-line pb-2.5">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Discografia e tutela d&apos;autore (432 Hz)
          </p>
          <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
            Produzione musicale
          </h2>
        </div>
        <p className="text-[15.5px] leading-[1.65] text-aic-body max-w-[76ch]">
          {BIO_MUSIC.summary}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {BIO_MUSIC.releases.map((rel) => (
            <article
              key={rel.title}
              className="border border-aic-line rounded-lg bg-white p-4 space-y-1.5"
            >
              <p className="text-[12.5px] font-bold text-aic-blue tabular-nums">
                {rel.date}
              </p>
              <h3 className="font-sans font-bold text-[18px] text-aic-ink">
                {rel.title}
              </h3>
              <p className="text-[14px] text-aic-body tabular-nums">
                {rel.tracks} · {rel.duration}
              </p>
              <p className="text-[13px] text-aic-muted">{rel.distribution}</p>
            </article>
          ))}
        </div>
        <div className="border border-aic-line rounded-lg bg-aic-surface/50 p-5 space-y-3">
          <h3 className="font-sans font-bold text-[15px] text-aic-ink">
            Catalogo integrale delle 40 composizioni musicali (432 Hz)
          </h3>
          <p className="text-[14px] leading-[1.6] text-aic-body">
            Per garantire la consultazione integrale senza estratti parziali, tutte le
            composizioni distribuite sono ascoltabili direttamente sui canali
            ufficiali.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={BIO_MUSIC.spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors"
            >
              <span>Ascolta il catalogo su Spotify</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={BIO_MUSIC.spreakerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-aic-blue hover:text-white transition-colors"
            >
              <span>Canale audio Spreaker</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Depositi e 6 enti di tutela */}
      <section id="bio-depositi" className="scroll-mt-24 space-y-6">
        <div className="border-b border-aic-line pb-2.5">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Tutela della proprietà intellettuale e verifica pubblica
          </p>
          <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
            Depositi istituzionali e sei enti di tutela
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {BIO_PROTECTION_ENTITIES.map((ent) => (
            <article
              key={ent.code}
              className="border border-aic-line rounded-lg bg-white p-4 space-y-1.5"
            >
              <p className="text-[12px] font-bold text-aic-blue tabular-nums">
                {ent.code} · {ent.name}
              </p>
              <p className="text-[13.5px] text-aic-body leading-[1.5]">
                {ent.detail}
              </p>
              <InstitutionLogoRow text={ent.name} size="xs" className="pt-1 flex" />
            </article>
          ))}
        </div>

        <div className="space-y-4">
          {BIO_DEPOSIT_GROUPS.map((group) => (
            <div
              key={group.category}
              className="border border-aic-line rounded-lg bg-white p-5 space-y-2"
            >
              <h3 className="font-sans font-bold text-[15.5px] text-aic-blue">
                {group.category}
              </h3>
              <ul className="space-y-1.5 text-[14.5px] leading-[1.55] text-aic-body list-disc pl-5">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <InstitutionLogoRow
                text={`${group.category} ${group.items.join(' ')}`}
                size="xs"
                className="pt-1 flex"
              />
            </div>
          ))}
        </div>

        <p className="border-l-2 border-aic-blue pl-4 text-[14.5px] leading-[1.6] text-aic-ink bg-aic-surface/60 py-3 pr-4">
          <strong>Dichiarazione di originalità e tutela:</strong>{' '}
          {BIO_FOUNDATION_OVERVIEW.copyrightDeclaration}
        </p>
      </section>

      {/* Fondazione AIC, FF Fondazione Falace e portali */}
      <section id="bio-fondazione" className="scroll-mt-24 space-y-6">
        <div className="border-b border-aic-line pb-2.5">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Art. 3, p. 1 Atto costitutivo notarile · Radici familiari · Ecosistema dei
            portali
          </p>
          <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
            Fondazione AIC, FF Fondazione Falace e architettura dei portali
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BIO_FOUNDATION_OVERVIEW.familyMasters.map((m) => (
            <article
              key={m.name}
              className="border border-aic-line rounded-lg bg-white p-5 space-y-1.5"
            >
              <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                {m.role}
              </p>
              <h3 className="font-sans font-bold text-[18px] text-aic-ink">
                {m.name}
              </h3>
              <p className="text-[14.5px] leading-[1.6] text-aic-body">
                {m.description}
              </p>
            </article>
          ))}
        </div>

        <div className="space-y-3">
          <h3 className="font-sans font-bold text-[18px] text-aic-ink">
            I cinque principi fondanti della Fondazione AIC (Art. 3, p. 1 Atto
            costitutivo)
          </h3>
          <ol className="divide-y divide-aic-line border border-aic-line rounded-lg bg-white overflow-hidden">
            {BIO_PRINCIPLES.map((principle, idx) => (
              <li
                key={principle}
                className="px-5 py-3.5 flex items-baseline gap-3.5 text-[15px] leading-[1.6] text-aic-body"
              >
                <span className="font-sans font-bold text-aic-blue tabular-nums w-5 shrink-0">
                  {idx + 1}.
                </span>
                <span>{principle}</span>
              </li>
            ))}
          </ol>
          <ul className="space-y-1.5 text-[14.5px] leading-[1.58] text-aic-body list-disc pl-5">
            {BIO_FOUNDATION_OVERVIEW.operationalAspects.map((asp) => (
              <li key={asp}>{asp}</li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BIO_FOUNDATION_OVERVIEW.culturalCenters.map((center) => (
            <article
              key={center.title}
              className="border border-aic-line rounded-lg bg-white p-4 space-y-1.5"
            >
              <h3 className="font-sans font-bold text-[15.5px] text-aic-blue leading-snug">
                {center.title}
              </h3>
              <p className="text-[12.5px] font-semibold text-aic-muted">
                {center.subtitle}
              </p>
              <p className="text-[13.5px] leading-[1.55] text-aic-body">
                {center.description}
              </p>
            </article>
          ))}
        </div>

        <div className="space-y-3">
          <h3 className="font-sans font-bold text-[18px] text-aic-ink">
            Portali digitali del Progetto Fondazione Falace e Humana Hub AIC
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {BIO_FOUNDATION_OVERVIEW.portalsOverview.map((portal) => (
              <a
                key={portal.url}
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-aic-line rounded-lg bg-white p-4 hover:border-aic-blue transition-colors group space-y-1"
              >
                <h4 className="font-sans font-bold text-[15px] text-aic-blue group-hover:underline">
                  {portal.label}
                </h4>
                <p className="text-[13.5px] text-aic-body leading-[1.5]">
                  {portal.description}
                </p>
                <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-aic-muted pt-1">
                  <span>Apri risorsa</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Tutti i collegamenti ufficiali */}
      <section id="bio-link" className="scroll-mt-24 space-y-4">
        <div className="border-b border-aic-line pb-2.5">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Repertorio documentale completo estratto dalla biografia 2026
          </p>
          <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
            Tutti i collegamenti ufficiali, biblioteche, media e archivi
          </h2>
        </div>

        <div className="border border-aic-line rounded-lg divide-y divide-aic-line bg-white overflow-hidden">
          {BIO_LINK_GROUPS.map((group) => {
            const isOpen = !!openGroups[group.id];
            return (
              <div key={group.id}>
                <button
                  type="button"
                  onClick={() => toggleGroup(group.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-aic-surface transition-colors cursor-pointer"
                >
                  <div>
                    <span className="font-sans font-bold text-[15.5px] text-aic-ink">
                      {group.title}
                    </span>
                    <span className="ml-2 text-[13px] font-semibold text-aic-blue tabular-nums">
                      ({group.items.length})
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-aic-blue shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-aic-muted shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <ul className="px-5 pb-4 pt-2 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-0 border-t border-aic-line/60 bg-aic-surface/35">
                    {group.items.map((item) => (
                      <li
                        key={`${group.id}-${item.url}-${item.label}`}
                        className="py-2 min-h-[38px] flex items-center justify-between gap-3 border-b border-aic-line/50 last:border-b-0"
                      >
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[13.5px] text-aic-blue hover:underline font-medium inline-flex items-center gap-1.5 min-w-0"
                        >
                          <span className="truncate">{item.label}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Spotlight ad alta visibilità ai portali ufficiali */}
      <PortalsSpotlight
        variant="compact"
        heading="Ecosistema dei portali ufficiali e approfondimenti"
      />

      {/* Rimandi interni rapidi */}
      <div className="pt-2 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onNavigate('fonti')}
          className="px-4 py-2 text-[13.5px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-aic-blue hover:text-white transition-colors cursor-pointer"
        >
          Apri Archivio delle Fonti
        </button>
        <button
          type="button"
          onClick={() => onNavigate('progetti')}
          className="px-4 py-2 text-[13.5px] font-bold border border-aic-line text-aic-ink bg-white rounded hover:border-aic-blue hover:text-aic-blue transition-colors cursor-pointer"
        >
          Apri Progetti e Brevetti
        </button>
        <button
          type="button"
          onClick={() => onNavigate('enciclopedia')}
          className="px-4 py-2 text-[13.5px] font-bold border border-aic-line text-aic-ink bg-white rounded hover:border-aic-blue hover:text-aic-blue transition-colors cursor-pointer"
        >
          Apri Enciclopedia AIC
        </button>
      </div>
    </div>
  );
}
