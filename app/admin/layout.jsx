"use client";

import { useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import Sidebar from "@/components/admin/Sidebar";
import Header from "@/components/admin/Header";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/(auth)/service/auth";
import { usePathname } from "next/navigation";

const AdminLayout = ({ children }) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { isLoading, user } = useAuth({ middleware: "auth" });

  const pathname = usePathname();

  useEffect(() => {
    setMobileSidebarOpen(false);
  }, [pathname]);
  if ((isLoading, !user)) {
    return (
      <div className="flex min-h-dvh items-center justify-center animate-pulse text-text-secondary">
        ...
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh bg-slate-50 font-[Vazirmatn]">
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileSidebarOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 right-0 z-50 lg:hidden"
            >
              <Sidebar />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="flex-1 min-w-0 flex flex-col">
        <Header onMenuToggle={() => setMobileSidebarOpen(true)} />
        <div className="flex-1 p-4 lg:p-6 overflow-auto">{children}</div>
      </main>

      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            fontFamily: "Vazirmatn, sans-serif",
            direction: "rtl",
            borderRadius: "16px",
            padding: "12px 20px",
            fontSize: "14px",
          },
        }}
      />
    </div>
  );
};

export default AdminLayout;
