function HotelSeal({ className }: ClassNameProps) {
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label="Hotel del Luna seal" className={className}>
      <defs>
        <path id="hotel-seal-ring" d="M60 60 m-43 0 a43 43 0 1 1 86 0 a43 43 0 1 1 -86 0" />
      </defs>
      <circle cx="60" cy="60" r="56" fill="none" className="stroke-accent-600" strokeWidth="1.2" />
      <circle cx="60" cy="60" r="33" fill="none" className="stroke-accent-600" strokeWidth="1" />
      <text className="fill-accent-700 font-sans" fontSize="8.5" fontWeight="600">
        <textPath href="#hotel-seal-ring" textLength="266" lengthAdjust="spacing">
          HOTEL DEL LUNA · OPEN DUSK TILL DAWN ·
        </textPath>
      </text>
      <circle cx="60" cy="60" r="14" fill="none" className="stroke-accent-600" strokeWidth="1.6" />
      <path d="M60 46A14 14 0 0 1 60 74Z" className="fill-accent-600" />
    </svg>
  );
}

export default HotelSeal;
