export const dynamic = 'force-dynamic';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { getCategories } from '../services';
import CategoryList from './CategoryList';

const Page = async () => {
  const categories = await getCategories();

  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-lg font-semibold text-text-primary'>
            مدیریت دسته‌بندی‌ها
          </h1>
          <p className='text-sm text-text-secondary mt-1'>
            مدیریت دسته‌بندی‌های محصولات
          </p>
        </div>
        <Link href='/admin/category/create' className='btn btn-primary'>
          <Plus size={16} />
          <span>دسته‌بندی جدید</span>
        </Link>
      </div>
      <CategoryList categories={categories} />
    </div>
  );
};

export default Page;
