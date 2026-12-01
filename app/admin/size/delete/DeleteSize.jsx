"use client";
import { useSizeRequest } from "@/admin/hooks/useSizeRequest";
import ConfirmAllert from "@/common/other/ConfirmAllert";

const DeleteSize = ({ sizeName, sizeId }) => {
  const { deleteSize } = useSizeRequest();
  const handleDelete = async (id) => {
    deleteSize({ id });
  };
  return (
    <ConfirmAllert
      title="حذف سایز"
      helper={`ایا از حذف سایز ${sizeName} مطمئن هستید`}
      onConfirm={() => handleDelete(sizeId)}
    />
  );
};

export default DeleteSize;
