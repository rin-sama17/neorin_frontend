import React from "react";
import SuccessPayment from "./SuccessPayment";
import { getPaymentByAuthority } from "@/services/api";

const page = async ({ searchParams }) => {
  const { Authority } = await searchParams;
  if (!Authority) {
    return (
      <Card>
        <p className="font-bold text-[#1E2468]">مشکلی پیش امده</p>
      </Card>
    );
  }
  let payment;

  try {
    payment = await getPaymentByAuthority(Authority);
  } catch {
    return (
      <div className="container py-20 text-center">
        <p>اطلاعات این تراکنش پیدا نشد.</p>
      </div>
    );
  }

  return <SuccessPayment payment={payment}></SuccessPayment>;
};

export default page;
