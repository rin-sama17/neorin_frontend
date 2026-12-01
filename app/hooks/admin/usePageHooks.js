import { useFetch } from './useQuery';
import { useBusy } from './useBusy';
import { usePageRequest } from '@/admin/hooks/usePageRequest';

export const usePages = (options) =>
  useFetch('/api/admin/content/page', options);

export const usePage = (id, options) =>
  useFetch(id ? `/api/admin/content/page/${id}` : null, options);

export const usePageMutations = () => {
  const request = usePageRequest();

  const [isCreating, createPage] = useBusy(async ({ data, setErrors }) => {
    await request.createPage({ data, setErrors });
  });

  const [isUpdating, updatePage] = useBusy(async ({ id, data, setErrors }) => {
    await request.updatePage({ pageId: id, data, setErrors });
  });

  const [isDeleting, deletePage] = useBusy(async ({ id }) => {
    await request.deletePage({ pageId: id });
  });

  return {
    createPage,
    updatePage,
    deletePage,
    isCreating,
    isUpdating,
    isDeleting,
  };
};
