import { useFetch } from './useQuery';
import { useBusy } from './useBusy';
import { useFabricRequest } from '@/admin/hooks/useFabricRequest';

export const useFabric = (id, options) =>
  useFetch(id ? `/api/admin/product/fabrics/${id}` : null, options);

export const useFabricMutations = () => {
  const request = useFabricRequest();

  const [isCreating, createFabric] = useBusy(async ({ data, setErrors }) => {
    await request.createFabric({ data, setErrors });
  });

  const [isUpdating, updateFabric] = useBusy(
    async ({ id, data, setErrors }) => {
      await request.updateFabric({ fabricId: id, data, setErrors });
    },
  );

  const [isDeleting, deleteFabric] = useBusy(async ({ id }) => {
    await request.deleteFabric({ id });
  });

  return {
    createFabric,
    updateFabric,
    deleteFabric,
    isCreating,
    isUpdating,
    isDeleting,
  };
};
