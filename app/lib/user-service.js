import { apiFetch } from '../services/api';

export async function getCurrentUser() {
  return apiFetch('/user', { tags: ['user'], cache: 'no-store' });
}
