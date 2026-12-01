import ShowImage from "@/common/image/ShowImage";
import Image from "next/image";

export default function VerticalSlider({
  cards,
  duration = 20,
  direction = "up",
}) {
  const looped = [...cards, ...cards];
  const animClass =
    direction === "up" ? "animate-scroll-up" : "animate-scroll-down";

  return (
    <div className="relative flex-1 overflow-hidden rounded-2xl group">
      <div
        className={`flex flex-col will-change-transform ${animClass} group-hover:[animation-play-state:paused]`}
        style={{ animationDuration: `${duration}s` }}
      >
        {looped.map((card, i) => (
          <div key={`${card.id}-${i}`} className="shrink-0 pb-1.5">
            <div className="group/card relative h-[350px] w-full overflow-hidden rounded-xl bg-slate-800">
              {card.image ? (
                <ShowImage
                  src={card.image}
                  alt={card.label ?? ""}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center font-mono text-sm tracking-widest text-white/20">
                  {String(card.id).padStart(3, "0")}
                </div>
              )}

              {card.label && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 py-2 text-xs text-white/80 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100">
                  {card.label}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-slate-900 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-slate-900 to-transparent" />
    </div>
  );
}
