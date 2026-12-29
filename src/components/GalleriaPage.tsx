import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Image as ImageIcon,
  Search,
  X,
} from 'lucide-react';
import { INTEGRATED_GUARANTEE_REGISTER } from '../data/aicPageData';
import { BIO_FRAMEWORK } from '../data/biografiaData';
import { resolvePrimaryInstitutionLogo } from '../data/bookCovers';
import { InstitutionLogoBadge, InstitutionLogoRow } from './InstitutionLogo';
import { PortalsSpotlight } from './PortalsSpotlight';
import { PORTAL_URLS } from '../data/portalsRegistry';
import {
  FLICKR_PROFILE_URL,
  GALLERIA_ALBUMS,
  GALLERIA_CATEGORIES,
  GALLERIA_PHOTOS,
  type GalleriaCategoryId,
  type GalleriaPhotoItem,
} from '../data/galleriaData';
import type { SectionId } from '../data/siteContent';
import { CHRONO_ERA_BUCKETS, type EraId } from '../data/unifiedTimeline';

interface GalleriaPageProps {
  onSelectPeriod: (periodId: EraId, phaseFilter?: string) => void;
  onNavigate: (section: SectionId) => void;
}

function PhotoFrame({
  photo,
  aspectClass = 'aspect-[4/3]',
  contain = false,
}: {
  photo: GalleriaPhotoItem;
  aspectClass?: string;
  contain?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (photo.imageUrl && !failed) {
    return (
      <div
        className={`w-full overflow-hidden ${
          contain ? 'bg-white p-2 flex items-center justify-center' : 'bg-aic-surface'
        } ${aspectClass}`}
      >
        <img
          src={photo.imageUrl}
          alt={photo.alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.02] ${
            contain ? 'object-contain' : 'object-cover'
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`flex w-full flex-col justify-between bg-[#f3f6fb] p-4 border-b border-aic-line ${aspectClass}`}
    >
      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-aic-blue">
        <ImageIcon className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">{photo.eyebrow}</span>
      </div>
      <p className="font-sans font-bold text-[15px] leading-snug text-aic-ink line-clamp-3">
        {photo.title}
      </p>
      <span className="text-[11.5px] text-aic-muted">
        In attesa della foto originale verificata
      </span>
    </div>
  );
}

const EVENT_CHRONO_ORDER_DESC: string[] = [
  'g-32b', // 24 ottobre 2024 — Inaugurazione della Fondazione AIC (PRIMA)
  'g-31b', // 20 settembre 2024 — Costituzione notarile Fondazione AIC
  'g-24',  // 16–18 marzo 2020 — Donazione umanitaria COVID-19 Eco-Tuta
  'g-23',  // 16 febbraio 2018 — Brevetto Eco-Tuta Termodinamica
  'g-22',  // luglio–agosto 2017 — Il Giornale dei Misteri N. 532
  'g-03',  // 11 aprile 2017 — RAI 2 I Fatti Vostri
  'g-21',  // 26 ottobre 2015 — Attestato Brevetto UIBM GeniusOm
  'g-02',  // 4 giugno 2015 — Shark Tank Italia
  'g-01',  // 5–8 novembre 2014 — Premio Ecomondo 2014
  'g-20',  // 24 giugno 2014 — Unione Industriali Napoli / Italian Scouts
  'g-05',  // 12–13 giugno 2014 — Premio Confindustria Best Practices
  'g-19',  // 12–13 maggio 2014 — Go Global Now
  'g-11',  // 4 marzo 2014 — Mostra sul Sincronismo Creativo (opere e tele)
  'g-30b', // 4 marzo 2014 (album del 4 maggio) — Mostra pannelli e catalogo
  'g-28',  // 14 febbraio 2014 — «Connect» esperimento pubblico EEG
  'g-29b', // 14 febbraio 2014 (album del 17 febbraio) — «Connect» fila esterna
  'g-08',  // 28–29 novembre 2013 — TechnologyBiz TBIZ 2013
  'g-06',  // 18–19 ottobre 2013 — Confindustria Capri per Napoli
  'g-27',  // 3–8 settembre 2013 — M.I.P. Museo Internazionale della Pizza
  'g-18',  // 29 luglio 2013 — Costituzione GeniusOm S.r.l.s.
  'g-07',  // 2013 — Radio CRC Targato Italia
  'g-09',  // 22 maggio 2013 — GeniusOm Prototipo Simulativo
  'g-12',  // 17–30 aprile 2013 — Mostra personale San Severo al Pendino
  'g-13',  // 21–28 febbraio 2013 — Il Manifesto Zero
  'g-10',  // 28 settembre 2012 — Museo di Capodimonte
  'g-17',  // 7 giugno 2007 — Certificazione MiBAC / ING / MAV
  'g-26',  // 24 maggio 2007 — PAN Palazzo delle Arti Napoli
  'g-16',  // 18 maggio 2007 — Deposito Legale Discoteca di Stato / MAV
  'g-14',  // 2006 — Presentazione L'Opera Celeste
  'g-25',  // 30 set / 10 nov 2005 — Prima pubblicazione L'Opera Celeste
  'g-15',  // 26 marzo 2004 — Brevetto Aeromassaggiatore NA2004A000063
  'g-04',  // 1997 — Prima intervista RAI 2 Uno Mattina (ULTIMA)
];

const EVENT_ORDER_MAP = new Map(EVENT_CHRONO_ORDER_DESC.map((id, idx) => [id, idx]));

export function GalleriaPage({ onSelectPeriod, onNavigate }: GalleriaPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleriaCategoryId>('all');
  const [localQuery, setLocalQuery] = useState('');
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const filteredPhotos = useMemo(() => {
    const q = localQuery.trim().toLowerCase();
    const matches = GALLERIA_PHOTOS.filter((photo) => {
      if (selectedCategory !== 'all' && photo.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        photo.title.toLowerCase().includes(q) ||
        photo.eyebrow.toLowerCase().includes(q) ||
        photo.description.toLowerCase().includes(q)
      );
    });
    const events = matches
      .filter((p) => p.category !== 'copertine-libri')
      .sort((a, b) => (EVENT_ORDER_MAP.get(a.id) ?? 999) - (EVENT_ORDER_MAP.get(b.id) ?? 999));
    const books = matches.filter((p) => p.category === 'copertine-libri');
    return [...events, ...books];
  }, [selectedCategory, localQuery]);

  const lightboxIndex = useMemo(() => {
    if (!lightboxId) return -1;
    return filteredPhotos.findIndex((p) => p.id === lightboxId);
  }, [filteredPhotos, lightboxId]);

  const activePhoto =
    lightboxIndex >= 0 ? filteredPhotos[lightboxIndex] : null;

  useEffect(() => {
    if (!lightboxId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxId(null);
      } else if (e.key === 'ArrowRight' && filteredPhotos.length > 1) {
        setLightboxId(filteredPhotos[(lightboxIndex + 1) % filteredPhotos.length].id);
      } else if (e.key === 'ArrowLeft' && filteredPhotos.length > 1) {
        setLightboxId(
          filteredPhotos[
            (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
          ].id
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxId, lightboxIndex, filteredPhotos]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const eventItems = GALLERIA_PHOTOS.filter((p) => p.category !== 'copertine-libri');
  const eventsTotal = eventItems.length;
  const eventsWithCover = eventItems.filter((p) => Boolean(p.imageUrl)).length;
  const eventsPending = eventsTotal - eventsWithCover;
  const booksTotal = GALLERIA_PHOTOS.filter((p) => p.category === 'copertine-libri').length;

  return (
    <div className="mt-8 space-y-12">
      {/* Introduzione & link principali */}
      <section aria-label="Introduzione Galleria fotografica" className="max-w-[920px] space-y-5">
        <p className="text-[16.5px] leading-[1.68] text-aic-body">
          La documentazione fotografica del Dott. Luca Falace raccolta in questo sito
          segue la struttura espositiva dei Portali Fondazione Falace e rimanda alla
          galleria dell&apos;autore. Lucio Falace e Paolo Falace dispongono della
          sezione dedicata Origini Arte &amp; Scienza, in analogia con il Portale di
          Rappresentanza, completa di presentazioni, schede, album, video e
          documentazione PDF. Tutte le sezioni osservano un rigoroso ordine
          cronologico: premi, media e brevetti (1997–2020), mostre, esperimenti, musei e
          Fondazione (2005–2024) e le 50 copertine dei libri (2005–2026), con prima
          pubblicazione editoriale nel 2005 e 46 opere antecedenti alla diffusione
          dell&apos;Intelligenza Artificiale generativa. Selezionare un&apos;immagine
          per visualizzarla in formato ingrandito all&apos;interno della pagina.
        </p>

        <p className="text-[14.5px] font-bold text-aic-ink tabular-nums">
          {eventsTotal} schede evento dal più recente al più antico (2024 → 1997: {eventsWithCover} con copertina verificata, {eventsPending} in attesa di foto originale) ·{' '}
          {booksTotal} copertine libri (2005–2026: 46 pre-IA, 4 recenti) ·{' '}
          {GALLERIA_ALBUMS.length} album completi (2024 → 1997 e raccolte trasversali) · 1.014 foto su Flickr
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href={PORTAL_URLS.hubBase44}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-bold bg-[#002855] text-white rounded hover:bg-[#00529b] transition-colors shadow-sm"
          >
            Hub di tutti i Portali (Approfondimenti)
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
          <a
            href={PORTAL_URLS.rappresentanzaArchivio}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-bold border-2 border-aic-blue text-aic-blue bg-white rounded hover:bg-aic-surface transition-colors"
          >
            Portali 1 &amp; 2 · Rappresentanza e Archivio
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
          <button
            type="button"
            onClick={() => onNavigate('origini')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors cursor-pointer"
          >
            Origini Arte &amp; Scienza — pagina separata
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </section>

      {/* Approfondimenti rapidi a tutti i portali */}
      <PortalsSpotlight variant="compact" />

      {/* Archivi integrali esterni: certificazioni, stampa, atti e biografia */}
      <section
        aria-labelledby="galleria-archivi-integrali"
        className="border border-aic-line rounded-lg bg-[#f6f8fc] p-6 sm:p-7 space-y-5"
      >
        <div className="space-y-2 max-w-[74ch]">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Criterio editoriale di integralità · Nessuna selezione parziale
          </p>
          <h2
            id="galleria-archivi-integrali"
            className="font-sans font-bold text-[22px] sm:text-[25px] leading-tight text-aic-ink"
          >
            Certificazioni, atti ministeriali e rassegna stampa — archivi integrali
          </h2>
          <p className="text-[15px] leading-[1.65] text-aic-body">
            Per evitare pubblicazioni parziali o preferenze arbitrarie su singoli atti
            (come una sola lettera ministeriale o un singolo attestato isolato), tutte
            le certificazioni, le lettere degli enti, i brevetti e la rassegna stampa
            sono collegati direttamente ai rispettivi archivi integrali completi.
          </p>
          <InstitutionLogoRow
            text="MiBAC UIBM OPAC SBN CERN Zenodo Discoteca di Stato MAXXI PAN Napoli Capodimonte Ecomondo Confindustria RAI 2 Mediaset Italia 1"
            size="xs"
            className="pt-1"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <a
            href="https://photos.app.goo.gl/FioFV46JyXs2weyr8"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col justify-between gap-2 p-4 rounded border border-aic-blue bg-white hover:bg-aic-blue hover:text-white transition-colors group"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.05em] text-aic-blue group-hover:text-white/90">
                Album integrale · 34 documenti
              </p>
              <p className="mt-1 font-sans font-bold text-[14.5px] leading-snug text-aic-ink group-hover:text-white">
                Tutte le certificazioni, i premi e la stampa
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-[13px] font-bold text-aic-blue group-hover:text-white">
              Apri album completo
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </span>
          </a>

          <a
            href={FLICKR_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col justify-between gap-2 p-4 rounded border border-aic-line bg-white hover:border-aic-blue transition-colors group"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                Fotostream integrale
              </p>
              <p className="mt-1 font-sans font-bold text-[14.5px] leading-snug text-aic-ink group-hover:text-aic-blue">
                Archivio Flickr (1.014 foto · 11 pagine)
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-[13px] font-bold text-aic-blue">
              Apri Flickr
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </span>
          </a>

          <a
            href={BIO_FRAMEWORK.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col justify-between gap-2 p-4 rounded border border-aic-line bg-white hover:border-aic-blue transition-colors group"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                Documento integrale
              </p>
              <p className="mt-1 font-sans font-bold text-[14.5px] leading-snug text-aic-ink group-hover:text-aic-blue">
                Biografia 2026 completa (PDF · 57 pp.)
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-[13px] font-bold text-aic-blue">
              Apri PDF integrale
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </span>
          </a>

          <a
            href={BIO_FRAMEWORK.externalBioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col justify-between gap-2 p-4 rounded border border-aic-line bg-white hover:border-aic-blue transition-colors group"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                Portale integrale
              </p>
              <p className="mt-1 font-sans font-bold text-[14.5px] leading-snug text-aic-ink group-hover:text-aic-blue">
                Biografia estesa online (Base44)
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-[13px] font-bold text-aic-blue">
              Apri biografia online
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </span>
          </a>
        </div>
      </section>

      {/* Evidenza 2: Archivio Flickr 1.014 foto */}
      <section
        aria-labelledby="galleria-flickr-hero"
        className="border border-aic-line rounded-lg bg-[#f6f8fc] p-6 sm:p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-5"
      >
        <div className="max-w-[68ch]">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Archivio fotografico integrato · FLICKR · 1.014 FOTO · 11 PAGINE
          </p>
          <h2
            id="galleria-flickr-hero"
            className="mt-1.5 font-sans font-bold text-[22px] text-aic-ink"
          >
            Archivio Flickr — 1.014 fotografie in 11 pagine
          </h2>
          <p className="mt-2 text-[15px] leading-[1.6] text-aic-body">
            L&apos;intero archivio fotografico pubblico del Dott. Luca Falace, profilo
            Luca Falace (lucafalacegeniusom), iscritto dal 2014: mostre e quadri
            personali, eventi e creazione del museo, documenti ministeriali, GeniusOm e
            Shark Tank 2015, RAI 2, Confindustria 2013–2014, rassegna stampa, Test sul
            Sincronismo Cerebrale, Città della Scienza, esperimenti musicali.
          </p>
        </div>
        <button
          type="button"
          onClick={() => scrollToSection('galleria-album-completi')}
          className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors cursor-pointer"
        >
          Consulta album completi e fotostream
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* Catalogo delle 50 copertine libri e 32 schede evento */}
      <section id="galleria-catalogo" className="scroll-mt-28 space-y-6">
        <div className="border-b border-aic-line pb-4">
          <h2 className="font-sans font-bold text-[24px] text-aic-blue">
            Archivio Luca Falace — Premi, Media, Mostre e 50 Copertine Libri
          </h2>
          <p className="mt-1.5 text-[15.5px] text-aic-muted max-w-[74ch]">
            Struttura uniforme senza selezioni parziali: tutte le {eventsTotal} schede
            evento distinte in ordine cronologico (1997–2024), ciascuna con la propria
            copertina originale verificata oppure con indicazione esplicita di attesa
            della foto originale (con rimando al rispettivo album, video o documento
            completo), seguite dall&apos;intero catalogo delle {booksTotal} copertine
            dei libri.
          </p>
        </div>

        {/* Filtri categoria + ricerca locale */}
        <div className="space-y-4">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filtra fotografie per categoria"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-2 text-[13.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                selectedCategory === 'all'
                  ? 'bg-aic-blue text-white border-aic-blue'
                  : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
              }`}
            >
              Tutte ({GALLERIA_PHOTOS.length})
            </button>
            {GALLERIA_CATEGORIES.map((cat) => {
              const count = GALLERIA_PHOTOS.filter((p) => p.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 text-[13.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    selectedCategory === cat.id
                      ? 'bg-aic-blue text-white border-aic-blue'
                      : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
                  }`}
                >
                  {cat.shortLabel} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative max-w-[460px]">
            <label htmlFor="galleria-search" className="sr-only">
              Cerca nella galleria
            </label>
            <Search className="w-4 h-4 text-aic-muted absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="galleria-search"
              type="search"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="Cerca nella galleria: Ecomondo, Shark Tank, San Severo…"
              className="w-full pl-6 pr-2 py-2 text-[15px] text-aic-ink bg-transparent border-0 border-b border-aic-line focus:border-aic-blue focus:outline-none"
            />
          </div>
        </div>

        {/* Griglia: in «Tutte» eventi unificati dal più recente (2024) al più antico (1997) + 50 libri */}
        {filteredPhotos.length === 0 ? (
          <p className="py-10 text-[15.5px] text-aic-muted">
            Nessuna fotografia corrisponde ai filtri selezionati.
          </p>
        ) : (
          <div className="space-y-10">
            {(() => {
              const renderEventCard = (photo: GalleriaPhotoItem) => (
                <article
                  key={photo.id}
                  className="group border border-aic-line rounded-lg bg-white overflow-hidden flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxId(photo.id)}
                    className="text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-aic-blue"
                    aria-label={`Ingrandisci: ${photo.title}`}
                  >
                    <PhotoFrame
                      photo={photo}
                      contain
                      aspectClass="aspect-[4/3]"
                    />
                  </button>
                  <div className="p-4 flex-1 flex flex-col">
                    <p className="text-[12px] font-semibold text-aic-blue leading-snug">
                      {photo.eyebrow}
                    </p>
                    <h4 className="mt-1 font-sans font-bold text-[16px] leading-snug text-aic-ink">
                      {photo.title}
                    </h4>
                    <p className="mt-1.5 text-[14px] leading-[1.55] text-aic-body flex-1">
                      {photo.description}
                    </p>
                    <InstitutionLogoRow
                      text={`${photo.eyebrow} ${photo.title} ${photo.description}`}
                      size="xs"
                      className="mt-2.5"
                    />
                    <div className="mt-3 pt-2.5 border-t border-aic-line flex flex-wrap items-center justify-between gap-2 text-[13.5px] font-semibold">
                      <button
                        type="button"
                        onClick={() => setLightboxId(photo.id)}
                        className="text-aic-blue hover:underline cursor-pointer"
                      >
                        Ingrandisci qui →
                      </button>
                      {photo.albumUrl ? (
                        <a
                          href={photo.albumUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-aic-muted hover:text-aic-blue hover:underline"
                        >
                          {photo.albumLabel || 'Apri album evento'}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        photo.flickrUrl && (
                          <a
                            href={photo.flickrUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-aic-muted hover:text-aic-blue hover:underline"
                          >
                            Originale su Flickr
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )
                      )}
                    </div>
                  </div>
                </article>
              );

              const renderBooksSection = (items: GalleriaPhotoItem[], heading: string, description: string) => {
                const preIaItems = items.filter((p) => p.era === 'pre-ia');
                const postIaItems = items.filter((p) => p.era === 'post-ia');
                const renderBookCard = (photo: GalleriaPhotoItem) => (
                  <article
                    key={photo.id}
                    className="group border border-aic-line rounded bg-white overflow-hidden flex flex-col hover:border-aic-blue transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxId(photo.id)}
                      className="text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-aic-blue flex flex-col flex-1"
                      aria-label={`Ingrandisci: ${photo.title}`}
                    >
                      <PhotoFrame
                        photo={photo}
                        contain
                        aspectClass="aspect-[2/3]"
                      />
                      <div className="px-2 py-2 border-t border-aic-line flex-1 flex flex-col justify-between gap-1">
                        <h4 className="font-sans font-bold text-[11px] leading-[1.3] text-aic-ink line-clamp-2">
                          {photo.title}
                        </h4>
                        <p className="text-[10px] font-medium text-aic-muted truncate">
                          {photo.eyebrow}
                        </p>
                      </div>
                    </button>
                  </article>
                );

                return (
                  <div key="copertine-libri" className="space-y-4">
                    <div className="border-b border-aic-line pb-2">
                      <h3 className="font-sans font-bold text-[20px] text-aic-blue">
                        {heading}
                      </h3>
                      <p className="mt-1 text-[14.5px] text-aic-muted max-w-[74ch]">
                        {description}
                      </p>
                    </div>
                    <div className="space-y-6">
                      <div className="rounded-lg border-l-4 border-[#002855] border-y border-r border-aic-line bg-[#f6f8fc] p-5 space-y-2">
                        <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                          Priorità cronologica certificata · 2005–2026
                        </p>
                        <p className="text-[15px] leading-[1.65] text-aic-ink">
                          <strong>Prima pubblicazione: 30 settembre 2005</strong> —{' '}
                          <em>L&apos;Opera Celeste</em> (O.R.O. Edizioni, ISBN{' '}
                          <span className="font-mono text-[13.5px]">88-901926-0-7</span>,
                          OPAC SBN{' '}
                          <span className="font-mono text-[13.5px]">IT\ICCU\NAP\0339379</span>
                          ). Sono documentate in ordine cronologico{' '}
                          <strong>46 opere pubblicate tra il 2005 e il 2024 prima della nascita dell&apos;Intelligenza Artificiale</strong>
                          , seguite dalle 4 pubblicazioni del periodo 2025–2026.
                        </p>
                      </div>

                      {preIaItems.length > 0 && (
                        <div className="space-y-3">
                          <h4 className="font-sans font-bold text-[16px] text-[#002855] border-b border-aic-line pb-1.5 tabular-nums">
                            Periodo 2005–2024 · Pre-Intelligenza Artificiale ({preIaItems.length}{' '}
                            {preIaItems.length === 1 ? 'volume' : 'volumi'})
                          </h4>
                          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
                            {preIaItems.map(renderBookCard)}
                          </div>
                        </div>
                      )}

                      {postIaItems.length > 0 && (
                        <div className="space-y-3">
                          <h4 className="font-sans font-bold text-[16px] text-[#002855] border-b border-aic-line pb-1.5 tabular-nums">
                            Periodo 2025–2026 · Trilogia AIC-EC-HZ e opere recenti ({postIaItems.length}{' '}
                            {postIaItems.length === 1 ? 'volume' : 'volumi'})
                          </h4>
                          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
                            {postIaItems.map(renderBookCard)}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              };

              if (selectedCategory === 'all') {
                const allEvents = filteredPhotos.filter((p) => p.category !== 'copertine-libri');
                const allBooks = filteredPhotos.filter((p) => p.category === 'copertine-libri');
                const booksCat = GALLERIA_CATEGORIES.find((c) => c.id === 'copertine-libri')!;
                return (
                  <>
                    {allEvents.length > 0 && (
                      <div className="space-y-4">
                        <div className="border-b border-aic-line pb-2">
                          <h3 className="font-sans font-bold text-[20px] text-aic-blue">
                            1 · Eventi, premi, mostre e Fondazione (2024 → 1997)
                          </h3>
                          <p className="mt-1 text-[14.5px] text-aic-muted max-w-[74ch]">
                            Tutte le {allEvents.length} schede evento con copertina
                            ordinate rigorosamente dalla data più recente (
                            <strong>Inaugurazione della Fondazione AIC, 24 ottobre 2024</strong>
                            ) alla più antica (
                            <strong>Prima intervista nazionale su RAI 2 Uno Mattina, 1997</strong>
                            ).
                          </p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                          {allEvents.map(renderEventCard)}
                        </div>
                      </div>
                    )}
                    {allBooks.length > 0 &&
                      renderBooksSection(
                        allBooks,
                        '2 · Tutte le 50 copertine dei libri (2005–2026)',
                        booksCat.description
                      )}
                  </>
                );
              }

              const activeCat = GALLERIA_CATEGORIES.find((c) => c.id === selectedCategory)!;
              if (activeCat.id === 'copertine-libri') {
                return renderBooksSection(filteredPhotos, activeCat.label, activeCat.description);
              }
              return (
                <div className="space-y-4">
                  <div className="border-b border-aic-line pb-2">
                    <h3 className="font-sans font-bold text-[20px] text-aic-blue">
                      {activeCat.label}
                    </h3>
                    <p className="mt-1 text-[14.5px] text-aic-muted max-w-[74ch]">
                      {activeCat.description}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredPhotos.map(renderEventCard)}
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </section>

      {/* Album completi dell'archivio documentazione (62 in Galleria + 9 in Origini = 71 album unici) */}
      <section id="galleria-album-completi" className="scroll-mt-28 pt-4 space-y-8">
        <div className="border-b border-aic-line pb-3">
          <h2 className="font-sans font-bold text-[24px] text-aic-blue">
            Album di Luca Falace · {GALLERIA_ALBUMS.length} album Google Foto
          </h2>
          <p className="mt-1.5 text-[15.5px] text-aic-muted max-w-[74ch]">
            Disposizione cronologica inversa in base alla data dell&apos;evento: dal
            più recente (<strong>Inaugurazione Fondazione AIC, 24 ottobre 2024</strong>)
            al più antico (<strong>Prima intervista nazionale RAI 2 Uno Mattina, 1997</strong>),
            seguita dalle 4 raccolte complessive trasversali. Tutte le copertine sono
            visualizzate intere senza tagli all&apos;interno di una cornice uniforme. I
            restanti 9 album relativi a Paolo Falace (zio paterno) e Lucio Falace
            (padre) sono raccolti nella sezione dedicata Origini Arte &amp; Scienza
            (totale complessivo: 71 album unici verificati).
          </p>
        </div>

        {(() => {
          const chronoAlbums = GALLERIA_ALBUMS.filter(
            (album) => !album.dateLabel?.startsWith('Raccolta complessiva')
          );
          const collectionAlbums = GALLERIA_ALBUMS.filter((album) =>
            album.dateLabel?.startsWith('Raccolta complessiva')
          );
          const renderAlbumCard = (album: (typeof GALLERIA_ALBUMS)[number]) => (
            <li
              key={album.num}
              className="group border border-aic-line rounded-lg bg-white overflow-hidden flex flex-col hover:border-aic-blue transition-colors"
            >
              <a
                href={album.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col flex-1 focus:outline-none focus:ring-2 focus:ring-aic-blue"
                aria-label={`Apri album ${album.num}: ${album.title}`}
              >
                <div className="w-full aspect-[4/3] overflow-hidden bg-white p-2 flex items-center justify-center border-b border-aic-line">
                  {album.coverUrl ? (
                    <img
                      src={album.coverUrl}
                      alt={`Copertina album ${album.num} — ${album.title}`}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-4 text-center text-[13px] font-semibold text-aic-muted">
                      <ImageIcon className="w-6 h-6 text-aic-blue mr-2 shrink-0" />
                      <span>Copertina non disponibile</span>
                    </div>
                  )}
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[12px] font-bold uppercase tracking-[0.04em] text-aic-blue tabular-nums">
                      Album {album.num}
                      {album.dateLabel ? ` · ${album.dateLabel}` : ''}
                    </span>
                  </div>
                  <h3 className="font-sans font-bold text-[15px] leading-snug text-aic-ink group-hover:text-aic-blue transition-colors">
                    {album.title}
                  </h3>
                  {album.description && (
                    <p className="mt-1.5 text-[13.5px] leading-[1.5] text-aic-muted flex-1">
                      {album.description}
                    </p>
                  )}
                  <span className="mt-3 pt-2.5 border-t border-aic-line inline-flex items-center gap-1.5 text-[13px] font-bold text-aic-blue">
                    {album.linkLabel || 'Apri album Google Foto'}
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </span>
                </div>
              </a>
            </li>
          );

          return (
            <div className="space-y-8">
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {chronoAlbums.map(renderAlbumCard)}
              </ol>

              {collectionAlbums.length > 0 && (
                <div className="space-y-4 pt-2">
                  <div className="border-b border-aic-line pb-2">
                    <h3 className="font-sans font-bold text-[20px] text-aic-blue">
                      Raccolte complessive e trasversali ({collectionAlbums.length})
                    </h3>
                    <p className="mt-1 text-[14.5px] text-aic-muted max-w-[74ch]">
                      Archivi tematici senza singola data d&apos;evento: certificazioni e
                      premi, sintesi biografica cronologica, copertine degli eventi
                      imprenditoriali e 40 composizioni musicali.
                    </p>
                  </div>
                  <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {collectionAlbums.map(renderAlbumCard)}
                  </ol>
                </div>
              )}
            </div>
          );
        })()}
      </section>

      {/* Fotostream Flickr — 11 pagine */}
      <section aria-labelledby="flickr-pages-title" className="max-w-[920px] space-y-4">
        <div className="border-t border-aic-line pt-6">
          <h2
            id="flickr-pages-title"
            className="font-sans font-bold text-[22px] text-aic-blue"
          >
            Fotostream Flickr — 1.014 fotografie
          </h2>
          <p className="mt-2 text-[15.5px] leading-[1.6] text-aic-body">
            L&apos;intero archivio fotografico pubblico del Dott. Luca Falace è su Flickr,
            profilo Luca Falace (lucafalacegeniusom), iscritto dal 2014: 1.014 fotografie
            in 11 pagine.
          </p>
          <div className="mt-4">
            <a
              href={FLICKR_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[14px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors"
            >
              Apri il profilo Flickr — 1.014 foto
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {Array.from({ length: 11 }, (_, i) => i + 1).map((page) => (
              <a
                key={page}
                href={`${FLICKR_PROFILE_URL}page${page}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 text-[13.5px] font-semibold border border-aic-line bg-white text-aic-blue rounded hover:border-aic-blue hover:bg-aic-surface transition-colors tabular-nums"
              >
                Pagina {page}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Registro Integrato Garanzie */}
      <section aria-labelledby="gal-garanzie-title" className="pt-4 max-w-[820px]">
        <h2
          id="gal-garanzie-title"
          className="font-sans font-bold text-[22px] text-aic-blue"
        >
          Registro Integrato Garanzie
        </h2>
        <ul
          role="list"
          className="mt-4 divide-y divide-aic-line border border-aic-line rounded-lg bg-white overflow-hidden"
        >
          {INTEGRATED_GUARANTEE_REGISTER.map((row) => {
            const logo = resolvePrimaryInstitutionLogo(row.entity);
            return (
              <li
                key={row.num}
                className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3"
              >
                <span className="inline-flex items-center gap-2.5 text-[15.5px] text-aic-ink font-medium">
                  {logo && <InstitutionLogoBadge logo={logo} size="sm" />}
                  <span>
                    <strong className="font-bold text-aic-blue tabular-nums mr-1.5">
                      {row.num}.
                    </strong>
                    {row.entity}
                  </span>
                </span>
                <span className="text-[14.5px] font-bold text-aic-muted tabular-nums">
                  {row.value}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Indice cronologico */}
      <section aria-labelledby="gal-indice-title" className="max-w-[760px]">
        <div className="border border-aic-line rounded-lg overflow-hidden bg-white">
          <div className="px-5 py-4 border-b border-aic-line">
            <h2
              id="gal-indice-title"
              className="font-sans font-bold text-[19px] sm:text-[21px] text-aic-blue leading-tight"
            >
              Indice cronologico
            </h2>
          </div>
          <ul role="list" className="divide-y divide-aic-line">
            {CHRONO_ERA_BUCKETS.map((period) => (
              <li key={period.id}>
                <button
                  type="button"
                  onClick={() => onSelectPeriod(period.id, 'all')}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left bg-white hover:bg-aic-surface transition-colors cursor-pointer"
                >
                  <span
                    className={`text-[15.5px] sm:text-[16px] leading-snug ${
                      period.id === 'all'
                        ? 'font-bold text-aic-ink'
                        : 'font-normal text-aic-body'
                    }`}
                  >
                    {period.label}
                  </span>
                  <span className="text-[14.5px] sm:text-[15px] text-aic-muted tabular-nums whitespace-nowrap shrink-0">
                    {period.countLabel}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Lightbox modale interno */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxId(null)}
        >
          <div
            className="relative w-full max-w-[880px] max-h-[92vh] overflow-y-auto rounded-lg bg-white p-5 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-aic-line pb-3">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                  {activePhoto.eyebrow} · {lightboxIndex + 1} di {filteredPhotos.length}
                </p>
                <h3 className="mt-1 font-sans font-bold text-[20px] leading-snug text-aic-ink">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxId(null)}
                aria-label="Chiudi anteprima"
                className="p-2 rounded border border-aic-line text-aic-ink hover:bg-aic-surface cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded border border-aic-line bg-aic-surface">
              {activePhoto.imageUrl ? (
                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.alt}
                  className="mx-auto max-h-[58vh] w-auto object-contain"
                />
              ) : (
                <div className="p-10 text-center space-y-2">
                  <ImageIcon className="w-10 h-10 text-aic-blue mx-auto" />
                  <p className="text-[15px] font-semibold text-aic-ink">
                    {activePhoto.title}
                  </p>
                  <p className="text-[13.5px] text-aic-muted">{activePhoto.eyebrow}</p>
                </div>
              )}
            </div>

            <p className="mt-4 text-[15.5px] leading-[1.65] text-aic-body">
              {activePhoto.description}
            </p>

            <div className="mt-5 pt-4 border-t border-aic-line flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxId(
                      filteredPhotos[
                        (lightboxIndex - 1 + filteredPhotos.length) %
                          filteredPhotos.length
                      ].id
                    )
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-[13.5px] font-semibold border border-aic-line rounded hover:border-aic-blue cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Precedente
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxId(
                      filteredPhotos[(lightboxIndex + 1) % filteredPhotos.length].id
                    )
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-[13.5px] font-semibold border border-aic-line rounded hover:border-aic-blue cursor-pointer"
                >
                  Successiva
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              {activePhoto.albumUrl ? (
                <a
                  href={activePhoto.albumUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] font-bold text-aic-blue hover:underline"
                >
                  {activePhoto.albumLabel || 'Apri album evento'}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                activePhoto.flickrUrl && (
                  <a
                    href={activePhoto.flickrUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14px] font-bold text-aic-blue hover:underline"
                  >
                    Originale su Flickr
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
