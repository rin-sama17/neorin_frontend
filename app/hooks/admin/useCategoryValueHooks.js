import { useFetch } from './useQuery';
import { useBusy } from './useBusy';
import { useCategoryValueRequest } from '@/admin/hooks/useCategoryValueRequest';

export const useCategoryValue = (id, options) =>
  useFetch(id ? `/api/admin/product/category-value/${id}` : null, options);

export const useCategoryValueMutations = () => {
  const request = useCategoryValueRequest();

  const [isCreating, createCategoryValue] = useBusy(
    async ({ data, setErrors }) => {
      await request.createCategoryValue({ ...data, setErrors });
    },
  );

  const [isUpdating, updateCategoryValue] = useBusy(
    async ({ id, data, setErrors }) => {
      await request.updateCategoryValue({
        categoryValueId: id,
        ...data,
        setErrors,
      });
    },
  );

  const [isDeleting, deleteCategoryValue] = useBusy(async ({ id }) => {
    await request.deleteCategoryValue({ id });
  });

  return {
    createCategoryValue,
    updateCategoryValue,
    deleteCategoryValue,
    isCreating,
    isUpdating,
    isDeleting,
  };
};
