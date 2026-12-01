import { useFetch } from './useQuery';
import { useBusy } from './useBusy';
import { useCategoryRequest } from '@/admin/hooks/useCategoryRequest';

export const useCategories = (options) =>
  useFetch('/api/admin/product/category', options);

export const useCategory = (id, options) =>
  useFetch(id ? `/api/admin/product/category/${id}` : null, options);

export const useCategoryMutations = () => {
  const request = useCategoryRequest();

  const [isCreating, createCategory] = useBusy(async ({ data, setErrors }) => {
    await request.createCategory({ ...data, setErrors });
  });

  const [isUpdating, updateCategory] = useBusy(
    async ({ id, data, setErrors }) => {
      await request.updateCategory({ categoryId: id, ...data, setErrors });
    },
  );

  const [isDeleting, deleteCategory] = useBusy(async ({ id }) => {
    await request.deleteCategory({ id });
  });

  return {
    createCategory,
    updateCategory,
    deleteCategory,
    isCreating,
    isUpdating,
    isDeleting,
  };
};
