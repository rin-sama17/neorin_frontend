import { getCategories, getProducts } from '@/admin/services';
import React from 'react';
import CreateDiscountForm from './CreateDiscountForm';

const page = async ({ searchParams }) => {
  const productId = searchParams.product_id;
  const products = await getProducts();
  const categories = await getCategories();

  return (
    <CreateDiscountForm
      categories={categories}
      products={products}
      productId={productId}
    />
  );
};

export default page;
