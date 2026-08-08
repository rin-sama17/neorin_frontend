export const ORDER_STATUSES = [
    'pending',
    'paid',
    'preparing',
    'packed',
    'shipped',
    'delivered',
    'cancelled',
]

export const ORDER_STATUS_MAP = {
    pending: { text: 'در انتظار', color: 'bg-amber-50 text-amber-700' },
    paid: { text: 'پرداخت شده', color: 'bg-blue-50 text-blue-700' },
    preparing: { text: 'در حال آماده‌سازی', color: 'bg-blue-50 text-blue-700' },
    packed: { text: 'بسته‌بندی شده', color: 'bg-indigo-50 text-indigo-700' },
    shipped: { text: 'ارسال شده', color: 'bg-purple-50 text-purple-700' },
    delivered: { text: 'تحویل داده شده', color: 'bg-green-50 text-green-700' },
    cancelled: { text: 'لغو شده', color: 'bg-red-50 text-red-700' },
}

export const PAYMENT_STATUS_MAP = {
    unpaid: { text: 'پرداخت نشده', color: 'bg-red-50 text-red-700' },
    paid: { text: 'پرداخت شده', color: 'bg-green-50 text-green-700' },
    pending: { text: 'در انتظار', color: 'bg-amber-50 text-amber-700' },
    failed: { text: 'ناموفق', color: 'bg-red-50 text-red-700' },
}
