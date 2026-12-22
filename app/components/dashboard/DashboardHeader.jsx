"use client";

import { useEffect, useState } from "react";
import { Bell, Search } from "lucide-react";
import Link from "next/link";
import { Avatar } from "../ui/Avatar";

function getGreeting(hour) {
  if (hour >= 5 && hour < 12) return "صبح بخیر";
  if (hour >= 12 && hour < 17) return "ظهر بخیر";
  if (hour >= 17 && hour < 20) return "عصر بخیر";
  return "شب بخیر";
}

export function DashboardHeader({ userName, unreadNotifications = 0 }) {
  // مقدار اولیه خالی است تا بین سرور و کلاینت mismatch رخ ندهد
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    setGreeting(getGreeting(new Date().getHours()));
  }, []);

  const badge =
    unreadNotifications > 99
      ? "۹۹+"
      : unreadNotifications.toLocaleString("fa-IR");

  return (
    <header className="lg:hidden sticky top-0 z-30 flex items-center gap-3 border-b border-gray-100 bg-white/80 px-4 py-3 backdrop-blur-xl sm:gap-4 sm:px-5 lg:px-8 lg:py-4">
      <Link
        href="/"
        className="shrink-0 rounded-lg text-lg font-semibold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        خوابینه
      </Link>

      {userName && (
        <div className="hidden min-w-0 lg:block">
          <p className="h-4 text-xs text-gray-400">{greeting}</p>
          <h1 className="truncate text-lg font-semibold text-primary">
            {userName}
          </h1>
        </div>
      )}
    </header>
  );
}
