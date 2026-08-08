import { getProduct } from '@/(main)/services';
import React from 'react';
import ProductDetails from '../components/ProductDetails';

const page = async ({ params }) => {
  const { slug } = await params;
  const product = await getProduct(slug[1]);
  console.dir(product, { depth: null, colors: true });
  return (
    <div className='container'>
      <ProductDetails product={product.data} />
    </div>
  );
};

export default page;
