import Link from 'next/link';
import { getColors } from '../services';
import ColorList from './ColorList';
import { Plus } from 'lucide-react';

const page = async () => {
  const colors = await getColors();
  return (
    <div className='w-full'>
      <div className='flex items-center justify-between mb-4'>
        <h1 className='text-lg font-semibold text-text-primary'>
          مدیریت رنگ‌ها
        </h1>
        <Link href='/admin/color/create' className='btn btn-secondary'>
          <Plus size={16} />
          <span>رنگ جدید</span>
        </Link>
      </div>
      <ColorList colors={colors} />
    </div>
  );
};

export default page;
