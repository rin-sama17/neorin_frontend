import { useFetch } from './useQuery';
import { useBusy } from './useBusy';
import { useProductRequest } from '@/admin/hooks/useProductRequest';

export const useProducts = (options) =>
  useFetch('/api/admin/product/products', options);

export const useProduct = (id, options) =>
  useFetch(id ? `/api/admin/product/products/${id}` : null, options);

export const useProductMutations = () => {
  const request = useProductRequest();

  const [isCreating, createProduct] = useBusy(async ({ data, setErrors }) => {
    await request.createProduct({ data, setErrors });
  });

  const [isUpdating, updateProduct] = useBusy(
    async ({ id, data, setErrors }) => {
      await request.updateProduct({ productId: id, data, setErrors });
    },
  );

  const [isDeleting, deleteProduct] = useBusy(async ({ id }) => {
    await request.deleteProduct({ productId: id });
  });

  return {
    createProduct,
    updateProduct,
    deleteProduct,
    isCreating,
    isUpdating,
    isDeleting,
  };
};
