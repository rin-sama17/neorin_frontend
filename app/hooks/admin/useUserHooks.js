import { useFetch } from './useQuery';
import { useBusy } from './useBusy';
import { useUserRequest } from '@/admin/hooks/useUserRequest';
// import { useUserRequest } from '@/admin/hooks/useUserRequest';

export const useUsers = (options) => useFetch('/api/admin/users/user', options);

export const useUser = (id, options) =>
  useFetch(id ? `/api/admin/users/user/${id}` : null, options);

export const useUserMutations = () => {
  const request = useUserRequest();

  const [isCreating, createUser] = useBusy(async ({ data, setErrors }) => {
    await request.createUser({ ...data, setErrors });
  });

  const [isUpdating, updateUser] = useBusy(async ({ id, data, setErrors }) => {
    await request.updateUser({ userId: id, ...data, setErrors });
  });

  const [isDeleting, deleteUser] = useBusy(async ({ id }) => {
    await request.deleteUser({ userId: id });
  });

  return {
    createUser,
    updateUser,
    deleteUser,
    isCreating,
    isUpdating,
    isDeleting,
  };
};
