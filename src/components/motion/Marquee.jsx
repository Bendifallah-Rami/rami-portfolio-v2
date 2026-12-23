/** CSS-only marquee: constant speed on every refresh rate, seamless loop, pauses on hover. */
export default function Marquee({ children, direction = 'left', duration = 45, fade = true, className = '' }) {
  return (
    <div className={`marquee-viewport ${className}`} data-fade={fade}>
      <div
        className="marquee"
        data-direction={direction}
        style={{ '--marquee-duration': `${duration}s` }}
      >
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
