'use client';
import ConfirmAllert from '@/common/other/ConfirmAllert';
import { useSizeRequest } from '@/admin/hooks/useSizeRequest';

const DeleteSize = ({ id, name }) => {
  const { deleteSize } = useSizeRequest();

  return (
    <ConfirmAllert
      title='حذف سایز محصول'
      helper={`آیا از حذف سایز ${name} مطمئن هستید؟`}
      onConfirm={() =>
        deleteSize({
          id: id,
        })
      }
    />
  );
};

export default DeleteSize;
