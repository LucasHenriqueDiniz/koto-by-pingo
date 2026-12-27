/** Pingo's stamp, the red seal a Japanese teacher puts on finished work. Decoration: the text beside it says "done". */
export function Stamp({ fresh = false, className = '', tilt }: { fresh?: boolean; className?: string; tilt?: number }) {
  return (
    <img
      src="/pingo-stamp.webp"
      alt=""
      width={300}
      height={300}
      draggable={false}
      data-fresh={fresh || undefined}
      className={`nb-stamp ${className}`}
      style={tilt === undefined ? undefined : ({ '--tilt': `${tilt}deg` } as React.CSSProperties)}
    />
  );
}
