export const dynamic = 'force-dynamic';
import { getSettings } from '@/admin/services';
import ClientList from './ClientList';

const Page = async () => {
  let settings = [];
  try {
    const data = await getSettings();
    settings = data?.data || [];
  } catch (e) {
    settings = [];
  }

  return (
    <div className='w-full p-4'>
      <h1 className='text-xl mb-4 text-text-primary'>مدیریت تنظیمات</h1>
      <ClientList items={settings} />
    </div>
  );
};

export default Page;
