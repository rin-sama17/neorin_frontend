'use client'

import { useRef } from 'react'

export default function VerticalSlider({ cards, duration = 20, direction = 'up' }) {
    const trackRef = useRef(null)
    const looped = [...cards, ...cards]

    const animClass = direction === 'up' ? 'animate-scroll-up' : 'animate-scroll-down'

    return (
        <div className="relative flex-1 overflow-hidden rounded-2xl group">
            <div
                ref={trackRef}
                className={`flex flex-col gap-1.5 ${animClass} group-hover:[animation-play-state:paused]`}
                style={{ animationDuration: `${duration}s` }}
            >
                {looped.map((card, i) => (
                    <div
                        key={`${card.id}-${i}`}
                        className="relative w-full shrink-0 overflow-hidden rounded-xl"
                        style={{ height: '350px', background: card.bg ?? '#111' }}
                    >
                        {card.image && (
                            <img
                                src={card.image}
                                alt={card.label ?? ''}
                                className="w-full h-full object-cover transition-all duration-500"
                            />
                        )}
                        {card.label && (
                            <div className="absolute inset-x-0 bottom-0 px-3 py-2 bg-gradient-to-t from-black/60 to-transparent text-[10px] tracking-[0.15em] uppercase text-white/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                {card.label}
                            </div>
                        )}
                        {!card.image && (
                            <div className="flex items-center justify-center h-full font-mono text-white/20 text-sm tracking-widest">
                                {String(card.id).padStart(3, '0')}
                            </div>
                        )}
                    </div>
                ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-background to-transparent z-10" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background to-transparent z-10" />
        </div>
    )
}
