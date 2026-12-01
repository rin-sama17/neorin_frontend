import { getProducts, getSize } from '@/admin/services';
import React from 'react';
import UpdateSizeForm from './UpdateSizeForm';

const page = async ({ params }) => {
  const { id } = await params;
  const products = await getProducts();
  const size = await getSize(id);
  return <UpdateSizeForm size={size.data} products={products} />;
};

export default page;
