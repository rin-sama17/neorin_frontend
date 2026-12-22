"use client";
import { useEffect, useRef, useState } from "react";

export default function PinchZoomImage({ src, alt }) {
  const containerRef = useRef(null);
  const pointers = useRef(new Map());

  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const gesture = useRef({
    distance: 0,
    initialScale: 1,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  });

  const reset = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
    pointers.current.clear();
  };

  useEffect(() => {
    reset();
  }, [src]);

  const clampPosition = (x, y, nextScale) => {
    const rect = containerRef.current?.getBoundingClientRect();

    if (!rect) return { x: 0, y: 0 };

    const maxX = (rect.width * (nextScale - 1)) / 2;
    const maxY = (rect.height * (nextScale - 1)) / 2;

    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    };
  };

  const handlePointerDown = (e) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);

    pointers.current.set(e.pointerId, {
      x: e.clientX,
      y: e.clientY,
    });

    const active = [...pointers.current.values()];

    if (active.length === 2) {
      gesture.current.distance = Math.hypot(
        active[1].x - active[0].x,
        active[1].y - active[0].y,
      );

      gesture.current.initialScale = scale;
    } else {
      gesture.current.startX = e.clientX;
      gesture.current.startY = e.clientY;
      gesture.current.originX = position.x;
      gesture.current.originY = position.y;
    }
  };

  const handlePointerMove = (e) => {
    if (!pointers.current.has(e.pointerId)) return;

    e.stopPropagation();

    pointers.current.set(e.pointerId, {
      x: e.clientX,
      y: e.clientY,
    });

    const active = [...pointers.current.values()];

    if (active.length === 2) {
      const distance = Math.hypot(
        active[1].x - active[0].x,
        active[1].y - active[0].y,
      );

      const initialDistance = gesture.current.distance;

      if (!initialDistance) return;

      const nextScale = Math.min(
        4,
        Math.max(
          1,
          gesture.current.initialScale * (distance / initialDistance),
        ),
      );

      setScale(nextScale);

      setPosition((prev) =>
        nextScale === 1
          ? { x: 0, y: 0 }
          : clampPosition(prev.x, prev.y, nextScale),
      );

      return;
    }

    if (active.length === 1 && scale > 1) {
      const x = gesture.current.originX + (e.clientX - gesture.current.startX);

      const y = gesture.current.originY + (e.clientY - gesture.current.startY);

      setPosition(clampPosition(x, y, scale));
    }
  };

  const handlePointerUp = (e) => {
    e.stopPropagation();

    pointers.current.delete(e.pointerId);

    const remaining = [...pointers.current.values()];

    if (remaining.length === 1) {
      gesture.current.startX = remaining[0].x;
      gesture.current.startY = remaining[0].y;
      gesture.current.originX = position.x;
      gesture.current.originY = position.y;
    }
  };

  const handleDoubleClick = (e) => {
    e.stopPropagation();

    if (scale > 1) {
      reset();
    } else {
      setScale(2);
      setPosition({ x: 0, y: 0 });
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{ touchAction: "none" }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onLostPointerCapture={handlePointerUp}
      onDoubleClick={handleDoubleClick}
      onClick={(e) => e.stopPropagation()}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="max-h-full max-w-full select-none object-contain"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0) scale(${scale})`,
          transformOrigin: "center center",
          transition:
            pointers.current.size > 0 ? "none" : "transform 150ms ease-out",
          cursor: scale > 1 ? "grab" : "zoom-in",
          willChange: "transform",
        }}
      />

      {scale > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            reset();
          }}
          className="absolute bottom-4 right-4 z-20 rounded-full bg-black/60 px-3 py-2 text-sm text-white"
        >
          <i className="fa fa-search-minus ml-2" />
          بازگشت به حالت عادی
        </button>
      )}
    </div>
  );
}
