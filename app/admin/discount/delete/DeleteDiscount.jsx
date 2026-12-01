'use client';
import { useDiscountRequest } from '@/admin/hooks/useDiscountRequest';
import ConfirmAllert from '@/common/other/ConfirmAllert';

const DeleteDiscount = ({ discountId }) => {
  const { deleteDiscount } = useDiscountRequest();
  const handleDelete = async (id) => {
    deleteDiscount({ id });
  };
  return (
    <ConfirmAllert
      title='حذف تخفیف'
      helper={`ایا از حذف تخفیف مطمئن هستید`}
      onConfirm={() => handleDelete(discountId)}
    />
  );
};

export default DeleteDiscount;
