'use client';
import ConfirmAllert from '@/common/other/ConfirmAllert';
import { useFabricRequest } from '@/admin/hooks/useFabricRequest';

const DeleteFabric = ({ id, name }) => {
  const { deleteFabric } = useFabricRequest();
  const handleDelete = async (id) => {
    deleteFabric({ id });
  };
  return (
    <ConfirmAllert
      title='حذف پارچه'
      helper={`ایا از حذف ${name} مطمئن هستید`}
      onConfirm={() => handleDelete(id)}
    />
  );
};

export default DeleteFabric;
