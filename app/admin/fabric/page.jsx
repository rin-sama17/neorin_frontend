import Link from 'next/link';
import { getFabrics } from '../services';
import FabricList from './FabricList';
import { Plus } from 'lucide-react';

const page = async () => {
  const fabrics = await getFabrics();
  return (
    <div className='w-full'>
      <div className='flex items-center justify-between mb-4'>
        <h1 className='text-lg font-semibold text-text-primary'>
          مدیریت پارچه‌ها
        </h1>
        <Link href='/admin/fabric/create' className='btn btn-secondary'>
          <Plus size={16} />
          <span>پارچه جدید</span>
        </Link>
      </div>
      <FabricList fabrics={fabrics} />
    </div>
  );
};

export default page;
