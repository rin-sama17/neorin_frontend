import Link from "next/link";
import { getDiscounts } from "../services";
import DiscountList from "./DiscountList";
import { Plus } from "lucide-react";

const page = async () => {
  const discounts = await getDiscounts();
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-semibold text-text-primary">
          مدیریت تخفیف‌ها
        </h1>
        <Link href="/admin/discount/create" className="btn btn-secondary">
          <Plus size={16} />
          <span>تخفیف جدید</span>
        </Link>
      </div>
      <DiscountList discounts={discounts} />
    </div>
  );
};

export default page;
