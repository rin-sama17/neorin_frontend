"use client";

import { Bell, Search } from "lucide-react";
import { Avatar } from "../ui/Avatar";

export function DashboardHeader({ userName, unreadNotifications = 0 }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "صبح بخیر" : hour < 18 ? "ظهر بخیر" : "عصر بخیر";

  return (
    <header className="sticky top-0 z-30 flex items-center gap-4 border-b border-gray-100 bg-white/80 px-5 py-4 backdrop-blur-xl lg:px-8">
      <div className="hidden shrink-0 lg:block">
        <p className="text-xs text-gray-400">{greeting}</p>
        <h1 className="text-lg font-semibold text-primary">{userName}</h1>
      </div>

      <div className="relative mx-auto flex w-full max-w-md items-center lg:mx-0 lg:mr-auto">
        <Search className="pointer-events-none absolute right-3.5 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="جست‌وجوی محصول، سفارش یا تیکت..."
          className="h-11 w-full rounded-xl border border-gray-200 bg-gray-100/60 pr-10 pl-4 text-sm text-primary placeholder:text-gray-400 outline-none transition-colors focus:border-primary/30 focus:bg-white"
        />
      </div>

      <button
        aria-label="اعلان‌ها"
        className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-primary"
      >
        <Bell className="h-[18px] w-[18px]" />
        {unreadNotifications > 0 && (
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-secondary ring-2 ring-white" />
        )}
      </button>

      <Avatar name={userName} size={38} className="shrink-0" />
    </header>
  );
}
