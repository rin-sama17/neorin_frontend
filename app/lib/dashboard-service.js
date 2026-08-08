import { apiFetch } from '../services/api';

export async function getDashboardStats() {
  try {
    const data = await apiFetch('/dashboard/stats', {
      tags: ['dashboard-stats'],
      cache: 'no-store',
    });
    return data ?? [];
  } catch {
    return [];
  }
}

export async function getRecentOrders(limit = 5) {
  try {
    const res = await apiFetch(`/orders?limit=${limit}`, {
      tags: ['orders'],
      cache: 'no-store',
    });
    return res?.data ?? res ?? [];
  } catch {
    return [];
  }
}

export async function getPromotions() {
  try {
    const res = await apiFetch('/promotions', {
      tags: ['promotions'],
      cache: 'no-store',
    });
    return res?.data ?? res ?? [];
  } catch {
    return [];
  }
}
