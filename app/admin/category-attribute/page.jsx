import AttributeList from './AttributeList';
import Link from 'next/link';
import { getAttributes } from '@/admin/services';
import { Plus } from 'lucide-react';

const page = async () => {
  const attributes = await getAttributes();

  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-lg font-semibold text-text-primary'>
            مدیریت ویژگی‌ها
          </h1>
          <p className='text-sm text-text-secondary mt-1'>
            مدیریت ویژگی‌های دسته‌بندی‌ها
          </p>
        </div>
        <Link
          href='/admin/category-attribute/create'
          className='btn btn-primary'>
          <Plus size={16} />
          <span>ویژگی جدید</span>
        </Link>
      </div>
      <AttributeList attributes={attributes} />
    </div>
  );
};

export default page;
