export default function Marquee({ items }) {
  const loop = [...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/5 py-5 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]"
    >
      <div className="animate-marquee flex w-max hover:[animation-play-state:paused]">
        {loop.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="shrink-0 pr-10 text-lg font-semibold tracking-tight text-gray-500"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
