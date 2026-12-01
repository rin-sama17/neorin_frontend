import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  { key: "pending", label: "در انتظار پرداخت" },
  { key: "paid", label: "پرداخت‌شده" },
  { key: "preparing", label: "در حال آماده‌سازی" },
  { key: "packed", label: "بسته‌بندی‌شده" },
  { key: "shipped", label: "ارسال‌شده" },
  { key: "delivered", label: "تحویل داده‌شده" },
];

export function OrderTimeline({ status }) {
  if (status === "cancelled") {
    return (
      <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-500">
        این سفارش لغو شده است
      </div>
    );
  }

  const currentIndex = STEPS.findIndex((s) => s.key === status);

  return (
    <ol className="flex items-start">
      {STEPS.map((step, i) => {
        const done = i <= currentIndex;
        const isLast = i === STEPS.length - 1;
        return (
          <li key={step.key} className="flex flex-1 flex-col items-center text-center">
            <div className="flex w-full items-center">
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-medium transition-colors",
                  done ? "bg-primary text-white" : "bg-gray-100 text-gray-400"
                )}
              >
                {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </span>
              {!isLast && (
                <span
                  className={cn(
                    "mx-1 h-0.5 flex-1 rounded-full transition-colors",
                    i < currentIndex ? "bg-primary" : "bg-gray-100"
                  )}
                />
              )}
            </div>
            <span className={cn("mt-2 text-[11px]", done ? "text-primary" : "text-gray-400")}>
              {step.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
