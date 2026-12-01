import axios from "@/lib/axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
export const useCategoryRequest = () => {
  const router = useRouter();

  const csrf = () => axios.get("/sanctum/csrf-cookie");

  const createCategory = async ({ setErrors, data }) => {
    await csrf();
    setErrors(null);

    return axios
      .post("/api/admin/product/category", data)
      .then((res) => {
        if (res.status === 201) {
          toast.success("دسته بندی با موفقیت ساخته شد");
          router.push("/admin/category");
          router.refresh();
          return true;
        }
        return false;
      })
      .catch((error) => {
        if (error.response?.status !== 422) throw error;

        setErrors(error.response.data.errors);
        return false;
      });
  };

  const updateCategory = async ({
    setErrors,

    categoryId,
    data,
  }) => {
    await csrf();
    setErrors(null);
    data.append("_method", "PUT");

    const updatePromise = axios
      .post(`/api/admin/product/category/${categoryId}`, data)
      .then((res) => {
        if (res.status === 200) {
          router.push("/admin/category");
          router.refresh();
          return;
        }
        throw new Error();
      })
      .catch((error) => {
        if (error.response.status !== 422) throw error;

        setErrors(error.response.data.errors);
        throw new Error();
      });
    return toast.promise(updatePromise, {
      loading: "در حال بروزرسانی...",
      success: "دسته بندی با موفقیت بروزرسانی شد",
      error: "خطا در انجام عملیات",
    });
  };

  const deleteCategory = async ({ id }) => {
    await csrf();
    const deletePromise = axios
      .delete(`/api/admin/product/category/${id}`)
      .then((res) => {
        if (res.status === 200) {
          router.refresh();
          return res.data.message;
        }
        throw new Error("مشکلی پیش امده");
      })
      .catch((error) => {
        const message = error.response?.data?.message || "An error occurred";
        throw new Error(message);
      });

    return toast.promise(deletePromise, {
      loading: "در حال حذف...",
      success: (message) => message,
      error: (err) => err.message,
    });
  };

  return {
    createCategory,
    updateCategory,
    deleteCategory,
  };
};
