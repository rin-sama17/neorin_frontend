'use client';
import { useColorRequest } from '@/admin/hooks/useColorRequest';
import ConfirmAllert from '@/common/other/ConfirmAllert';

const DeleteColor = ({ name, id }) => {
  const { deleteColor } = useColorRequest();
  const handleDelete = async (id) => {
    deleteColor({ id });
  };
  return (
    <ConfirmAllert
      title='حذف رنگ'
      helper={`ایا از حذف رنگ ${name} مطمئن هستید`}
      onConfirm={() => handleDelete(id)}
    />
  );
};

export default DeleteColor;
