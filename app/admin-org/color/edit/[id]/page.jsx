import { getColor } from '@/admin/services';
import UpdateColorForm from './UpdateColorForm';

const page = async ({ params }) => {
  const { id } = await params;
  const color = await getColor(id);
  return <UpdateColorForm color={color.data} />;
};

export default page;
