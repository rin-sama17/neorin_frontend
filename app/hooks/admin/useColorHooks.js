import { useFetch } from './useQuery';
import { useBusy } from './useBusy';
import { useColorRequest } from '@/admin/hooks/useColorRequest';

export const useColor = (id, options) =>
  useFetch(id ? `/api/admin/product/colors/${id}` : null, options);

export const useColorMutations = () => {
  const request = useColorRequest();

  const [isCreating, createColor] = useBusy(async ({ data, setErrors }) => {
    await request.createColor({ ...data, setErrors });
  });

  const [isUpdating, updateColor] = useBusy(async ({ id, data, setErrors }) => {
    await request.updateColor({ colorId: id, ...data, setErrors });
  });

  const [isDeleting, deleteColor] = useBusy(async ({ id }) => {
    await request.deleteColor({ id });
  });

  return {
    createColor,
    updateColor,
    deleteColor,
    isCreating,
    isUpdating,
    isDeleting,
  };
};
