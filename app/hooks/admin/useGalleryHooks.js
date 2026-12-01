import { useBusy } from './useBusy';
import { useGalleryRequest } from '@/admin/hooks/useGalleryRequest';

export const useGalleryMutations = () => {
  const request = useGalleryRequest();

  const [isCreating, createGallery] = useBusy(async ({ data, setErrors }) => {
    await request.createGallery({ data, setErrors });
  });

  const [isUpdating, updateGallery] = useBusy(
    async ({ id, data, setErrors }) => {
      await request.updateGallery({ galleryId: id, ...data, setErrors });
    },
  );

  const [isDeleting, deleteGallery] = useBusy(async ({ id, setState }) => {
    await request.deleteGallery({ id, setState });
  });

  return {
    createGallery,
    updateGallery,
    deleteGallery,
    isCreating,
    isUpdating,
    isDeleting,
  };
};
