'use client'

import { useEffect, useState } from 'react'

export default function RangeSlider({ min, max, valueMin, valueMax, onChangeEnd, step = 10000 }) {
  const [localMin, setLocalMin] = useState(valueMin ?? min)
  const [localMax, setLocalMax] = useState(valueMax ?? max)

  useEffect(() => setLocalMin(valueMin ?? min), [valueMin, min])
  useEffect(() => setLocalMax(valueMax ?? max), [valueMax, max])

  if (min >= max) return null

  const pctMin = ((localMin - min) / (max - min)) * 100
  const pctMax = ((localMax - min) / (max - min)) * 100

  return (
    <div className="pt-2">
      <div className="flex justify-between text-xs text-gray-500 mb-3">
        <span>{Number(localMin).toLocaleString()} تومان</span>
        <span>{Number(localMax).toLocaleString()} تومان</span>
      </div>

      <div className="relative h-1.5">
        <div className="absolute inset-0 rounded-full bg-gray-200" />
        <div
          className="absolute h-full rounded-full bg-primary"
          style={{ right: `${100 - pctMax}%`, left: `${pctMin}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={localMin}
          onChange={(e) => setLocalMin(Math.min(Number(e.target.value), localMax - step))}
          onMouseUp={() => onChangeEnd(localMin, localMax)}
          onTouchEnd={() => onChangeEnd(localMin, localMax)}
          className="range-thumb absolute w-full appearance-none bg-transparent pointer-events-none"
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={localMax}
          onChange={(e) => setLocalMax(Math.max(Number(e.target.value), localMin + step))}
          onMouseUp={() => onChangeEnd(localMin, localMax)}
          onTouchEnd={() => onChangeEnd(localMin, localMax)}
          className="range-thumb absolute w-full appearance-none bg-transparent pointer-events-none"
        />
      </div>

      {/* thumb styling — move to globals.css if you prefer a single source of truth */}
      <style jsx>{`
        .range-thumb::-webkit-slider-thumb {
          pointer-events: auto;
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 9999px;
          background: white;
          border: 2px solid #1e2468;
          cursor: pointer;
        }
        .range-thumb::-moz-range-thumb {
          pointer-events: auto;
          width: 16px;
          height: 16px;
          border-radius: 9999px;
          background: white;
          border: 2px solid #1e2468;
          cursor: pointer;
        }
      `}</style>
    </div>
  )
}
