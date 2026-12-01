import axios from '@/lib/axios';

export const ADDRESSES_KEY = 'user-addresses';
export const addressKey = (id) => `address-${id}`;

export const getCities = async () => {
  const { data } = await axios.get('/api/cities');
  return data;
};

export const getAddresses = async () => {
  const { data } = await axios.get('/api/panel/addresses');
  return data;
};

export const getAddress = async (id) => {
  const { data } = await axios.get(`/api/panel/addresses/${id}`);
  return data;
};
