import { useFetch } from './useQuery';
import { useBusy } from './useBusy';
import { useSizeRequest } from '@/admin/hooks/useSizeRequest';

export const useSize = (id, options) =>
  useFetch(id ? `/api/admin/product/sizes/${id}` : null, options);

export const useSizeMutations = () => {
  const request = useSizeRequest();

  const [isCreating, createSize] = useBusy(
    async ({ data, setErrors, productId }) => {
      await request.createSize({ data, setErrors, productId });
    },
  );

  const [isUpdating, updateSize] = useBusy(async ({ id, data, setErrors }) => {
    await request.updateSize({ sizeId: id, data, setErrors });
  });

  const [isDeleting, deleteSize] = useBusy(async ({ id }) => {
    await request.deleteSize({ id });
  });

  return {
    createSize,
    updateSize,
    deleteSize,
    isCreating,
    isUpdating,
    isDeleting,
  };
};
