"use client";
import { useState, useTransition } from "react";
import { Heart } from "lucide-react";
import { toggleWishlist } from "@/services/api";

export default function WishlistButton({
  productId,
  initialLiked = false,
  className = "",
}) {
  const [liked, setLiked] = useState(initialLiked);
  const [, startTransition] = useTransition();

  function handleClick() {
    setLiked((prev) => !prev);
    startTransition(async () => {
      const res = await toggleWishlist(productId);
      setLiked(res.data ? true : false);
    });
  }

  return (
    <button onClick={handleClick} className={` ${className}`} type="button">
      <Heart
        size={18}
        className={liked ? "fill-red-500 text-red-500" : "text-slate-400"}
      />
    </button>
  );
}
