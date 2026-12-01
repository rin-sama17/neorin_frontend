import CategoryValueList from './CategoryValueList';
import Link from 'next/link';
import { getCategoryValues } from '@/admin/services';
import { Plus } from 'lucide-react';

const page = async () => {
  const categoryValues = await getCategoryValues();

  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-lg font-semibold text-text-primary'>
            مدیریت مقادیر ویژگی‌ها
          </h1>
          <p className='text-sm text-text-secondary mt-1'>
            مدیریت مقادیر ویژگی‌های دسته‌بندی‌ها
          </p>
        </div>
        <Link href='/admin/category-value/create' className='btn btn-primary'>
          <Plus size={16} />
          <span>مقدار جدید</span>
        </Link>
      </div>
      <CategoryValueList categoryValues={categoryValues} />
    </div>
  );
};

export default page;
