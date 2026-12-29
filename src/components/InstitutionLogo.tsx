import {
  resolveInstitutionLogos,
  type InstitutionLogoId,
  type InstitutionLogoItem,
} from '../data/bookCovers';

interface InstitutionLogoBadgeProps {
  logo: InstitutionLogoItem;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const IMAGE_SIZE_CLASSES: Record<
  NonNullable<InstitutionLogoBadgeProps['size']>,
  string
> = {
  xs: 'h-6 w-[44px] p-0.5',
  sm: 'h-8 w-[60px] p-1',
  md: 'h-11 w-[84px] p-1',
  lg: 'h-14 w-[112px] p-1.5',
};

const EMBLEM_SIZE_CLASSES: Record<
  NonNullable<InstitutionLogoBadgeProps['size']>,
  string
> = {
  xs: 'h-6 min-w-[44px] px-1.5',
  sm: 'h-8 min-w-[60px] px-2',
  md: 'h-11 min-w-[84px] px-2.5',
  lg: 'h-14 min-w-[112px] px-3',
};

const RAI_TEXT_CLASSES: Record<
  NonNullable<InstitutionLogoBadgeProps['size']>,
  string
> = {
  xs: 'text-[10px] leading-none',
  sm: 'text-[12px] leading-none',
  md: 'text-[15px] leading-none',
  lg: 'text-[18px] leading-none',
};

const BADGE_TEXT_CLASSES: Record<
  NonNullable<InstitutionLogoBadgeProps['size']>,
  string
> = {
  xs: 'text-[7.5px] leading-none',
  sm: 'text-[9px] leading-none',
  md: 'text-[11px] leading-none',
  lg: 'text-[13px] leading-none',
};

function VectorLogoMark({
  id,
  size,
}: {
  id: InstitutionLogoId;
  size: NonNullable<InstitutionLogoBadgeProps['size']>;
}) {
  if (id === 'rai' || id === 'rai1' || id === 'rai2') {
    const channel = id === 'rai1' ? '1' : id === 'rai2' ? '2' : '';
    return (
      <span
        className={`inline-flex items-center justify-center gap-[2px] font-sans font-extrabold tracking-[-0.03em] text-white select-none whitespace-nowrap ${RAI_TEXT_CLASSES[size]}`}
      >
        <span>Rai</span>
        {channel && (
          <span className="font-bold opacity-95 border-l border-white/40 pl-[2.5px]">
            {channel}
          </span>
        )}
      </span>
    );
  }
  if (id === 'mediaset') {
    return (
      <span
        className={`inline-flex flex-col items-center justify-center font-sans font-extrabold italic tracking-[-0.02em] text-white select-none whitespace-nowrap ${BADGE_TEXT_CLASSES[size]}`}
      >
        <span>MEDIASET</span>
        <span className="mt-[1.5px] h-[1.5px] w-4/5 bg-[#7cc4ff] rounded-full" />
      </span>
    );
  }
  if (id === 'italia1') {
    const cls =
      size === 'xs'
        ? 'text-[8.5px]'
        : size === 'sm'
        ? 'text-[10.5px]'
        : size === 'md'
        ? 'text-[13.5px]'
        : 'text-[16px]';
    return (
      <span
        className={`inline-flex items-center justify-center gap-[2px] font-condensed font-bold tracking-[0.02em] text-white select-none whitespace-nowrap leading-none ${cls}`}
      >
        <span>ITALIA</span>
        <span className="text-[#ffd24c]">1</span>
      </span>
    );
  }
  if (id === 'ecomondo') {
    return (
      <span
        className={`inline-flex flex-col items-center justify-center font-sans font-extrabold tracking-[0.04em] text-white select-none whitespace-nowrap ${BADGE_TEXT_CLASSES[size]}`}
      >
        <span>ECOMONDO</span>
        <span className="mt-[1.5px] h-[1.5px] w-4/5 bg-[#9ae6b4] rounded-full" />
      </span>
    );
  }
  if (id === 'confindustria') {
    return (
      <span
        className={`inline-flex items-center justify-center gap-1 font-sans font-extrabold tracking-[0.03em] text-white select-none whitespace-nowrap ${BADGE_TEXT_CLASSES[size]}`}
      >
        <span className="inline-block w-[3px] h-[9px] bg-[#63b3ed] rounded-[1px]" />
        <span>CONFINDUSTRIA</span>
      </span>
    );
  }
  if (id === 'movimentoEuropeo') {
    return (
      <span
        className={`inline-flex items-center justify-center gap-1 font-sans font-bold tracking-[0.03em] text-white select-none whitespace-nowrap ${BADGE_TEXT_CLASSES[size]}`}
      >
        <span className="inline-block w-[6px] h-[6px] rounded-full border border-[#ffd700] bg-[#003399]" />
        <span>MOV. EUROPEO</span>
      </span>
    );
  }
  if (id === 'siae') {
    return (
      <span
        className={`inline-flex items-center justify-center gap-1 font-sans font-extrabold tracking-[0.04em] text-white select-none whitespace-nowrap ${BADGE_TEXT_CLASSES[size]}`}
      >
        <span>SIAE</span>
        <span className="text-[#93c5fd] font-semibold border-l border-white/35 pl-1">
          OLAF
        </span>
      </span>
    );
  }
  if (id === 'pan') {
    return (
      <span
        className={`inline-flex items-center justify-center gap-1 font-sans font-black tracking-[0.05em] text-white select-none whitespace-nowrap ${BADGE_TEXT_CLASSES[size]}`}
      >
        <span className="text-[#f59e0b]">PAN</span>
        <span className="font-semibold text-white/85">NAPOLI</span>
      </span>
    );
  }
  if (id === 'capodimonte') {
    return (
      <span
        className={`inline-flex flex-col items-center justify-center font-serif font-bold tracking-[0.05em] text-white select-none whitespace-nowrap ${BADGE_TEXT_CLASSES[size]}`}
      >
        <span>CAPODIMONTE</span>
        <span className="mt-[1.5px] h-[1px] w-3/4 bg-[#e2c275]" />
      </span>
    );
  }
  if (id === 'cittaScienza') {
    return (
      <span
        className={`inline-flex items-center justify-center gap-1 font-sans font-bold tracking-[0.03em] text-white select-none whitespace-nowrap ${BADGE_TEXT_CLASSES[size]}`}
      >
        <span className="inline-block w-[5px] h-[5px] rounded-full bg-[#fde047]" />
        <span>CITTÀ SCIENZA</span>
      </span>
    );
  }
  if (id === 'wipo') {
    return (
      <span
        className={`inline-flex items-center justify-center gap-1 font-sans font-extrabold tracking-[0.04em] text-white select-none whitespace-nowrap ${BADGE_TEXT_CLASSES[size]}`}
      >
        <span>WIPO</span>
        <span className="text-[#90cdf4] font-semibold border-l border-white/35 pl-1">
          PCT
        </span>
      </span>
    );
  }
  if (id === 'googlePatents') {
    return (
      <span
        className={`inline-flex items-center justify-center gap-0.5 font-sans font-bold tracking-[-0.01em] text-[#1a73e8] select-none whitespace-nowrap ${BADGE_TEXT_CLASSES[size]}`}
      >
        <span>G</span>
        <span className="text-[#3c4043] font-semibold">Patents</span>
      </span>
    );
  }
  if (id === 'mav') {
    return (
      <span
        className={`inline-flex items-center justify-center gap-1 font-sans font-extrabold tracking-[0.04em] text-white select-none whitespace-nowrap ${BADGE_TEXT_CLASSES[size]}`}
      >
        <span>MAV</span>
        <span className="text-[#e2c275] font-semibold border-l border-white/30 pl-1">
          ING
        </span>
      </span>
    );
  }
  if (id === 'bibliotecheNazionali') {
    return (
      <span
        className={`inline-flex items-center justify-center font-serif font-bold tracking-[0.04em] text-white select-none whitespace-nowrap ${BADGE_TEXT_CLASSES[size]}`}
      >
        BIBL. NAZ.
      </span>
    );
  }
  if (id === 'quirinale') {
    return (
      <span
        className={`inline-flex flex-col items-center justify-center font-serif font-bold tracking-[0.04em] text-white select-none whitespace-nowrap ${BADGE_TEXT_CLASSES[size]}`}
      >
        <span>REPUBBLICA</span>
        <span className="mt-[1.5px] h-[1.5px] w-4/5 bg-gradient-to-r from-[#008c45] via-white to-[#cd212a] rounded-full" />
      </span>
    );
  }
  if (id === 'comuneNapoli') {
    return (
      <span
        className={`inline-flex items-center justify-center gap-1 font-serif font-bold tracking-[0.04em] text-white select-none whitespace-nowrap ${BADGE_TEXT_CLASSES[size]}`}
      >
        <span className="inline-block w-[4px] h-[8px] bg-[#ffd24c] rounded-[0.5px]" />
        <span>NAPOLI</span>
      </span>
    );
  }
  return null;
}

export function InstitutionLogoBadge({
  logo,
  size = 'sm',
  className = '',
}: InstitutionLogoBadgeProps) {
  const sizeClass = logo.src
    ? IMAGE_SIZE_CLASSES[size]
    : EMBLEM_SIZE_CLASSES[size];
  return (
    <span
      title={logo.alt}
      aria-label={logo.alt}
      role="img"
      className={`inline-flex items-center justify-center rounded border border-aic-line shrink-0 overflow-hidden ${logo.bgClass} ${sizeClass} ${className}`}
    >
      {logo.src ? (
        <img
          src={logo.src}
          alt={logo.alt}
          loading="lazy"
          className="max-h-full max-w-full w-auto h-auto object-contain"
        />
      ) : (
        <VectorLogoMark id={logo.id} size={size} />
      )}
    </span>
  );
}

interface InstitutionLogoRowProps {
  text: string;
  size?: 'xs' | 'sm' | 'md';
  preferDarkIcbsa?: boolean;
  className?: string;
  darkSurface?: boolean;
}

export function InstitutionLogoRow({
  text,
  size = 'sm',
  preferDarkIcbsa = false,
  className = '',
  darkSurface = false,
}: InstitutionLogoRowProps) {
  const logos = resolveInstitutionLogos(text, { preferDarkIcbsa });
  if (logos.length === 0) return null;
  return (
    <div
      className={`inline-flex flex-wrap items-center gap-1.5 ${className}`}
      aria-label="Loghi istituzionali corrispondenti"
    >
      {logos.map((logo) => (
        <InstitutionLogoBadge
          key={logo.id}
          logo={logo}
          size={size}
          className={darkSurface ? 'border-white/30 shadow-xs' : ''}
        />
      ))}
    </div>
  );
}
