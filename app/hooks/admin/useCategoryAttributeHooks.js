import { useFetch } from './useQuery';
import { useBusy } from './useBusy';
import { useCategoryAttributeRequest } from '@/admin/hooks/useCategoryAttributeRequest';

export const useCategoryAttributes = (options) =>
  useFetch('/api/admin/product/category-attribute', options);

export const useCategoryAttribute = (id, options) =>
  useFetch(id ? `/api/admin/product/category-attribute/${id}` : null, options);

export const useCategoryAttributeMutations = () => {
  const request = useCategoryAttributeRequest();

  const [isCreating, createAttribute] = useBusy(async ({ data, setErrors }) => {
    await request.createAttribute({ ...data, setErrors });
  });

  const [isUpdating, updateAttribute] = useBusy(
    async ({ id, data, setErrors }) => {
      await request.updateAttribute({
        attributeId: id,
        ...data,
        setErrors,
      });
    },
  );

  const [isDeleting, deleteAttribute] = useBusy(async ({ id }) => {
    await request.deleteAttribute({ id });
  });

  return {
    createAttribute,
    updateAttribute,
    deleteAttribute,
    isCreating,
    isUpdating,
    isDeleting,
  };
};
