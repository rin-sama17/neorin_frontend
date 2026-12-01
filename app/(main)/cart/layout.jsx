"use client";
import { useAuth } from "@/(auth)/service/auth";
import { redirect } from "next/navigation";

const AdminLayout = ({ children }) => {
  const { user } = useAuth();
  if (user) {
    redirect("/dashboard/cart");
  }
  return (
    <div className="container py-6 min-h-dvh">
      <h1 className="text-lg font-semibold text-text-primary mb-6">سبد خرید</h1>
      <div className="  gap-6">{children}</div>
    </div>
  );
};

export default AdminLayout;
