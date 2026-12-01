import { useFetch } from './useQuery';
import { useBusy } from './useBusy';
import { useDiscountRequest } from '@/admin/hooks/useDiscountRequest';

export const useDiscounts = (options) =>
  useFetch('/api/admin/product/discounts', options);

export const useDiscount = (id, options) =>
  useFetch(id ? `/api/admin/product/discounts/${id}` : null, options);

export const useDiscountMutations = () => {
  const request = useDiscountRequest();

  const [isCreating, createDiscount] = useBusy(async ({ data, setErrors }) => {
    await request.createDiscount({ ...data, setErrors });
  });

  const [isUpdating, updateDiscount] = useBusy(
    async ({ id, data, setErrors }) => {
      await request.updateDiscount({
        discountId: id,
        ...data,
        setErrors,
      });
    },
  );

  const [isDeleting, deleteDiscount] = useBusy(async ({ id }) => {
    await request.deleteDiscount({ id });
  });

  return {
    createDiscount,
    updateDiscount,
    deleteDiscount,
    isCreating,
    isUpdating,
    isDeleting,
  };
};
