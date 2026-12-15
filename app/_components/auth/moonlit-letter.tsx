function MoonlitLetter({ className }: DrawingProps) {
  return (
    <svg viewBox="0 0 260 170" aria-hidden="true" className={className} fill="none">
      <path d="M30 152H230" className="stroke-border" strokeWidth="1.1" />
      <rect x="62" y="62" width="136" height="86" className="fill-card stroke-muted-foreground/60" strokeWidth="1.1" />
      <rect x="80" y="28" width="100" height="76" className="fill-background stroke-gold" strokeWidth="1.1" />
      <path d="M94 46H150M94 57H166M94 68H138" className="stroke-muted-foreground/50" strokeWidth="1.1" />
      <path d="M62 62L130 106L198 62V148H62Z" className="fill-card stroke-muted-foreground/60" strokeWidth="1.1" />
      <path d="M62 148L113 104M198 148L147 104" className="stroke-muted-foreground/40" strokeWidth="1.1" />
      <g className="text-gold">
        <circle cx="130" cy="106" r="12" className="fill-gold/15" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="130" cy="106" r="5.5" stroke="currentColor" strokeWidth="1.1" />
        <path d="M130 100.5A5.5 5.5 0 0 1 130 111.5Z" fill="currentColor" />
        <path d="M44 30V40M39 35H49M218 22V30M214 26H222M226 66V72M223 69H229" stroke="currentColor" strokeWidth="1.1" />
      </g>
    </svg>
  );
}

export default MoonlitLetter;
