export function MoeLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 44" fill="none" role="img" aria-label="Moe Financial" className={className}>
      <text
        x="1"
        y="36"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize={40}
        fill="transparent"
        stroke="#F4C542"
        strokeWidth={1.8}
        strokeLinejoin="round"
        letterSpacing={-1}
      >
        Moe
      </text>
      <line x1="90" y1="6" x2="90" y2="38" stroke="#F4C542" strokeWidth={0.75} opacity={0.4} />
      <text
        x={97}
        y="26"
        fontFamily="var(--font-body), 'Hanken Grotesk', sans-serif"
        fontSize={11}
        fontWeight={500}
        fill="rgba(255,255,255,0.7)"
        letterSpacing={2.5}
      >
        FINANCIAL
      </text>
    </svg>
  );
}
