import { getProducts } from '@/admin/services';
import React from 'react';
import CreateSizeForm from './CreateSizeForm';

const page = async ({ searchParams }) => {
  const productId = searchParams.product_id;
  const products = await getProducts();

  return <CreateSizeForm products={products} productId={productId} />;
};

export default page;
