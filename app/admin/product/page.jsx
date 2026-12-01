import ProductList from './ProductList';
import Link from 'next/link';
import { getProducts } from '@/admin/services';
import { Plus } from 'lucide-react';

const page = async () => {
  const products = await getProducts();
  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-lg font-semibold text-text-primary'>
            مدیریت محصولات
          </h1>
          <p className='text-sm text-text-secondary mt-1'>
            مدیریت محصولات فروشگاه
          </p>
        </div>
        <Link href='/admin/product/create' className='btn btn-primary'>
          <Plus size={16} />
          <span>محصول جدید</span>
        </Link>
      </div>
      <ProductList products={products.data} />
    </div>
  );
};

export default page;
