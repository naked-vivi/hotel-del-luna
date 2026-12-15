function CabinKey({ className }: DrawingProps) {
  return (
    <svg viewBox="0 0 260 170" aria-hidden="true" className={className} fill="none">
      <path d="M30 156H230" className="stroke-border" strokeWidth="1.1" />
      <path d="M104 14H156" className="stroke-muted-foreground/60" strokeWidth="1.1" />
      <path d="M130 14V30" className="stroke-muted-foreground/60" strokeWidth="1.1" />
      <path d="M116 54L92 76" className="stroke-muted-foreground/50" strokeWidth="1.1" strokeDasharray="3 3" />
      <rect x="54" y="76" width="56" height="34" className="fill-card stroke-muted-foreground/60" strokeWidth="1.1" />
      <path d="M84 87H100M84 95H96M84 103H98" className="stroke-muted-foreground/50" strokeWidth="1.1" />
      <g className="text-gold">
        <circle cx="130" cy="47" r="17" className="fill-gold/10" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="130" cy="47" r="6.5" stroke="currentColor" strokeWidth="1.1" />
        <path d="M130 64V142" stroke="currentColor" strokeWidth="1.1" />
        <path d="M130 116H143V124H137V132H130" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="70" cy="93" r="7" stroke="currentColor" strokeWidth="1.1" />
        <path d="M70 86A7 7 0 0 1 70 100Z" fill="currentColor" />
        <path d="M194 32V42M189 37H199M212 74V82M208 78H216M40 40V48M36 44H44" stroke="currentColor" strokeWidth="1.1" />
      </g>
    </svg>
  );
}

export default CabinKey;
