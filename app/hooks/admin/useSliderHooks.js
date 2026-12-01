import { useFetch } from './useQuery';
import { useBusy } from './useBusy';
import { useSliderRequest } from '@/admin/hooks/useSliderRequest';

export const useSliders = (options) =>
  useFetch('/api/admin/content/slider', options);

export const useSlider = (id, options) =>
  useFetch(id ? `/api/admin/content/slider/${id}` : null, options);

export const useSliderMutations = () => {
  const request = useSliderRequest();

  const [isCreating, createSlider] = useBusy(async ({ data, setErrors }) => {
    await request.createSlider({ data, setErrors });
  });

  const [isUpdating, updateSlider] = useBusy(
    async ({ id, data, setErrors }) => {
      await request.updateSlider({ sliderId: id, data, setErrors });
    },
  );

  const [isDeleting, deleteSlider] = useBusy(async ({ id }) => {
    await request.deleteSlider({ sliderId: id });
  });

  return {
    createSlider,
    updateSlider,
    deleteSlider,
    isCreating,
    isUpdating,
    isDeleting,
  };
};
