"use client";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

const NavContainer = ({ children }) => {
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [height, setHeight] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      setHeight(containerRef.current.offsetHeight);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 100) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <div
      ref={containerRef}
      style={{ top: showNavbar ? 0 : -height }}
      className={cn(
        " md:sticky hidden md:block left-0 right-0 z-50 bg-white/95 backdrop-blur-md transition-[top] duration-300 border-b border-slate-100",
      )}
    >
      {children}
    </div>
  );
};

export default NavContainer;
