import Image from "next/image"
import { cn } from "@/lib/utils"

export function Avatar({ src, name, size = 40, className }) {
  const initials = name
    .trim()
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("")

  if (!src) {
    return (
      <div
        style={{ width: size, height: size }}
        className={cn(
          "flex items-center justify-center rounded-full bg-primary text-white font-medium",
          className
        )}
      >
        <span style={{ fontSize: size * 0.38 }}>{initials}</span>
      </div>
    )
  }

  return (
    <Image
      src={src}
      alt={name}
      width={size}
      height={size}
      className={cn("rounded-full object-cover", className)}
    />
  )
}
