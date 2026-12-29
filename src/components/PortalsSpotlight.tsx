import { Compass, ExternalLink, Landmark } from 'lucide-react';
import {
  DRAFT_PORTALS,
  OFFICIAL_PORTALS,
  ORIGIN_TRIBUTE_QUOTE,
  PORTAL_URLS,
} from '../data/portalsRegistry';

interface PortalsSpotlightProps {
  variant?: 'full' | 'compact';
  heading?: string;
  showTribute?: boolean;
  className?: string;
}

export function PortalsSpotlight({
  variant = 'full',
  heading = 'Approfondimenti — Ecosistema Ufficiale dei Portali Fondazione Falace',
  showTribute = true,
  className = '',
}: PortalsSpotlightProps) {
  if (variant === 'compact') {
    return (
      <section
        aria-label={heading}
        className={`border-2 border-[#00529b] bg-[#002855] text-white rounded-lg p-5 sm:p-6 shadow-sm ${className}`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1 max-w-[62ch]">
            <p className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.07em] text-amber-300">
              <Landmark className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              Approfondimenti ufficiali · Tutti i portali
            </p>
            <h3 className="font-sans font-bold text-[19px] sm:text-[21px] leading-snug text-white">
              {heading}
            </h3>
            <p className="text-[13.5px] leading-[1.55] text-white/90">
              Accesso diretto all&apos;Indice Generale dei Portali e ai singoli portali
              dedicati al Progetto Fondazione Falace delle Attività Intellettive Creative.
            </p>
          </div>
          <a
            href={PORTAL_URLS.hubBase44}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-bold bg-white text-[#002855] rounded hover:bg-amber-100 transition-colors shadow-sm"
          >
            <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
            Hub di tutti i Portali
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-4 pt-4 border-t border-white/20 flex flex-wrap gap-2.5">
          <a
            href={PORTAL_URLS.fascicolo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-bold bg-white/10 text-white border border-white/35 rounded hover:bg-white/20 transition-colors"
          >
            A · Fascicolo Istituzionale
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
          <a
            href={PORTAL_URLS.rappresentanzaArchivio}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-bold bg-[#00529b] text-white border border-white/35 rounded hover:bg-[#0066bf] transition-colors"
          >
            01 · Rappresentanza
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
          <a
            href={PORTAL_URLS.archivioStoricoRun}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-bold bg-white/10 text-white border border-white/35 rounded hover:bg-white/20 transition-colors"
          >
            02 · Archivio Storico
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
          <a
            href={PORTAL_URLS.enciclopedia}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-bold bg-white/10 text-white border border-white/35 rounded hover:bg-white/20 transition-colors"
          >
            03 · Enciclopedia AIC
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
          <a
            href={PORTAL_URLS.simulativo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-bold bg-white/10 text-white border border-white/35 rounded hover:bg-white/20 transition-colors"
          >
            04 · Humana Hub
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
          <a
            href={PORTAL_URLS.archivioFlussoContinuo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-bold bg-white/10 text-white border border-white/35 rounded hover:bg-white/20 transition-colors"
          >
            05 · Flusso Continuo
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="portali-spotlight-title"
      className={`border-2 border-[#002855] rounded-lg overflow-hidden bg-white shadow-sm ${className}`}
    >
      {/* Intestazione blu istituzionale ad alto contrasto */}
      <div className="bg-[#002855] text-white px-5 py-6 sm:px-8 sm:py-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2 max-w-[64ch]">
            <p className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.08em] text-amber-300">
              <Landmark className="w-4 h-4 shrink-0" aria-hidden="true" />
              Progetto FF Fondazione Falace · Approfondimenti ufficiali
            </p>
            <h2
              id="portali-spotlight-title"
              className="font-sans font-bold text-[24px] sm:text-[28px] leading-[1.18] text-white"
            >
              {heading}
            </h2>
            <p className="text-[14.5px] sm:text-[15px] leading-[1.6] text-white/90">
              Accesso diretto e immediato a tutti i portali collegati al Progetto
              Fondazione Falace delle Attività Intellettive Creative AIC (progetto
              futuro distinto dalla Fondazione AIC costituita nel 2024).
            </p>
          </div>

          <div className="shrink-0 flex flex-col gap-2.5">
            <a
              href={PORTAL_URLS.hubBase44}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[14.5px] font-bold bg-white text-[#002855] rounded hover:bg-amber-100 transition-colors shadow-sm"
            >
              <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
              Apri l&apos;Hub di tutti i Portali
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={PORTAL_URLS.rappresentanzaArchivio}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[13.5px] font-bold bg-[#00529b] text-white border border-white/40 rounded hover:bg-[#0066bf] transition-colors"
            >
              Portali 1 &amp; 2 (Rappresentanza + Archivio)
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {showTribute && (
          <div className="mt-5 pt-4 border-t border-white/20">
            <p className="text-[11px] font-bold uppercase tracking-[0.07em] text-amber-300 mb-1">
              Il disegno originario della Fondazione
            </p>
            <blockquote className="text-[14px] sm:text-[14.5px] leading-[1.62] text-white/95 italic max-w-[78ch]">
              {ORIGIN_TRIBUTE_QUOTE}
            </blockquote>
          </div>
        )}
      </div>

      {/* Griglia schede portali con pulsanti ben visibili */}
      <div className="p-5 sm:p-7 bg-[#f4f7fb]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {OFFICIAL_PORTALS.map((portal) => (
            <article
              key={portal.id}
              className={`rounded-lg p-5 flex flex-col justify-between gap-4 border transition-colors ${
                portal.featured
                  ? 'bg-white border-2 border-[#00529b] shadow-sm'
                  : 'bg-white border-aic-line hover:border-[#00529b]'
              }`}
            >
              <div className="space-y-1.5">
                <p
                  className={`text-[11px] font-bold uppercase tracking-[0.06em] ${
                    portal.featured ? 'text-[#00529b]' : 'text-aic-blue'
                  }`}
                >
                  {portal.badge}
                </p>
                <h3 className="font-sans font-bold text-[16.5px] leading-snug text-aic-ink">
                  {portal.title}
                </h3>
                <p className="text-[12.5px] font-semibold text-aic-muted leading-snug">
                  {portal.subtitle}
                </p>
                <p className="pt-1 text-[13.5px] leading-[1.58] text-aic-body">
                  {portal.description}
                </p>
              </div>

              <a
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13.5px] font-bold rounded transition-colors ${
                  portal.featured
                    ? 'bg-[#00529b] text-white hover:bg-[#002855]'
                    : 'bg-aic-surface text-[#002855] border border-[#00529b] hover:bg-[#00529b] hover:text-white'
                }`}
              >
                {portal.ctaLabel}
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-6 pt-5 border-t border-aic-line">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.07em] text-aic-muted mb-3">
            Bozze e archivi di riferimento del nuovo sito web
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {DRAFT_PORTALS.map((draft) => (
              <a
                key={draft.id}
                href={draft.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-md border border-aic-line bg-white p-3.5 flex flex-col justify-between gap-2 hover:border-[#00529b] transition-colors"
              >
                <div className="space-y-1">
                  <span className="block text-[10.5px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                    {draft.badge}
                  </span>
                  <span className="block font-bold text-[13.5px] leading-snug text-aic-ink group-hover:text-[#00529b]">
                    {draft.title}
                  </span>
                  <span className="block text-[12px] text-aic-muted leading-snug">
                    {draft.subtitle}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#00529b]">
                  {draft.ctaLabel}
                  <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
