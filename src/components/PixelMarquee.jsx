const PixelMarquee = ({
  items = [],
  variant = "royal",
  reverse = false,
}) => {
  const variantStyles = {
    royal: "bg-royal/25 border-lavender/40 text-white",
    sand: "bg-sand/15 border-sand/40 text-sand",
    midnight: "bg-midnight border-white/15 text-neutral-300",
  };

  const track = (
    <div
      className="flex shrink-0 items-center gap-[var(--gap)] animate-[marquee_28s_linear_infinite]"
      style={{
        animationDirection: reverse ? "reverse" : "normal",
      }}
    >
      {items.map((item, idx) => (
        <span key={idx} className="flex items-center gap-[var(--gap)]">
          <span>{item}</span>
          <span className="text-sand">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`relative w-full overflow-hidden border-y py-2.5 text-xs tracking-[0.2em] uppercase [--gap:2rem] sm:text-sm ${
        variantStyles[variant] || variantStyles.royal
      }`}
    >
      <div className="flex w-max gap-[var(--gap)]">
        {track}
        {track}
      </div>
    </div>
  );
};

export default PixelMarquee;
