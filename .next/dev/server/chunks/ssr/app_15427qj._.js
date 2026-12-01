module.exports = [
"[project]/app/hooks/admin/useQuery.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useFetch",
    ()=>useFetch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$swr$2f$dist$2f$use$2d$swr$2d$mgpzvfmo$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__u__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/swr/dist/use-swr-mgpzvfmo.mjs [app-ssr] (ecmascript) <export u as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
;
;
const fetcher = (url)=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get(url).then((res)=>res.data);
const useFetch = (key, options)=>{
    const { data, error, isLoading, mutate } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$swr$2f$dist$2f$use$2d$swr$2d$mgpzvfmo$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__u__as__default$3e$__["default"])(key, fetcher, options);
    return {
        data,
        error,
        isLoading,
        mutate
    };
};
}),
"[project]/app/hooks/admin/useBusy.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useBusy",
    ()=>useBusy
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
const useBusy = (fn)=>{
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const run = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (...args)=>{
        setBusy(true);
        try {
            return await fn(...args);
        } finally{
            setBusy(false);
        }
    }, [
        fn
    ]);
    return [
        busy,
        run
    ];
};
}),
"[project]/app/admin/hooks/useCategoryRequest.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useCategoryRequest",
    ()=>useCategoryRequest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-ssr] (ecmascript)");
;
;
;
const useCategoryRequest = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get("/sanctum/csrf-cookie");
    const createCategory = async ({ setErrors, data })=>{
        await csrf();
        setErrors(null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/api/admin/product/category", data).then((res)=>{
            if (res.status === 201) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].success("دسته بندی با موفقیت ساخته شد");
                router.push("/admin/category");
                router.refresh();
                return true;
            }
            return false;
        }).catch((error)=>{
            if (error.response?.status !== 422) throw error;
            setErrors(error.response.data.errors);
            return false;
        });
    };
    const updateCategory = async ({ setErrors, categoryId, data })=>{
        await csrf();
        setErrors(null);
        data.append("_method", "PUT");
        const updatePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post(`/api/admin/product/category/${categoryId}`, data).then((res)=>{
            if (res.status === 200) {
                router.push("/admin/category");
                router.refresh();
                return;
            }
            throw new Error();
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
            throw new Error();
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(updatePromise, {
            loading: "در حال بروزرسانی...",
            success: "دسته بندی با موفقیت بروزرسانی شد",
            error: "خطا در انجام عملیات"
        });
    };
    const deleteCategory = async ({ id })=>{
        await csrf();
        const deletePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/admin/product/category/${id}`).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return res.data.message;
            }
            throw new Error("مشکلی پیش امده");
        }).catch((error)=>{
            const message = error.response?.data?.message || "An error occurred";
            throw new Error(message);
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(deletePromise, {
            loading: "در حال حذف...",
            success: (message)=>message,
            error: (err)=>err.message
        });
    };
    return {
        createCategory,
        updateCategory,
        deleteCategory
    };
};
}),
"[project]/app/hooks/admin/useCategoryHooks.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useCategories",
    ()=>useCategories,
    "useCategory",
    ()=>useCategory,
    "useCategoryMutations",
    ()=>useCategoryMutations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useBusy.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useCategoryRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/hooks/useCategoryRequest.js [app-ssr] (ecmascript)");
;
;
;
const useCategories = (options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])('/api/admin/product/category', options);
const useCategory = (id, options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])(id ? `/api/admin/product/category/${id}` : null, options);
const useCategoryMutations = ()=>{
    const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useCategoryRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCategoryRequest"])();
    const [isCreating, createCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ data, setErrors })=>{
        await request.createCategory({
            ...data,
            setErrors
        });
    });
    const [isUpdating, updateCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id, data, setErrors })=>{
        await request.updateCategory({
            categoryId: id,
            ...data,
            setErrors
        });
    });
    const [isDeleting, deleteCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id })=>{
        await request.deleteCategory({
            id
        });
    });
    return {
        createCategory,
        updateCategory,
        deleteCategory,
        isCreating,
        isUpdating,
        isDeleting
    };
};
}),
"[project]/app/admin/hooks/useCategoryAttributeRequest.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useCategoryAttributeRequest",
    ()=>useCategoryAttributeRequest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-ssr] (ecmascript)");
;
;
;
const useCategoryAttributeRequest = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/sanctum/csrf-cookie');
    const createAttribute = async ({ setErrors, ...props })=>{
        await csrf();
        setErrors(null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post('/api/admin/product/category-attribute', props).then((res)=>{
            if (res.status === 201) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].success(`نسبت با موفقیت ساخته شد`);
                router.push('/admin/category-attribute');
            }
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
        });
    };
    const updateAttribute = async ({ setErrors, attributeId, ...props })=>{
        await csrf();
        setErrors(null);
        const updatePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].put(`/api/admin/product/category-attribute/${attributeId}`, props).then((res)=>{
            if (res.status === 200) {
                router.push('/admin/category-attribute');
                router.refresh();
                return;
            }
            throw new Error();
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
            throw new Error();
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(updatePromise, {
            loading: 'در حال بروزرسانی...',
            success: 'نسبت با موفقیت بروزرسانی شد',
            error: 'خطا در انجام عملیات'
        });
    };
    const deleteAttribute = async ({ id })=>{
        await csrf();
        const deletePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/admin/product/category-attribute/${id}`).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return res.data.message;
            }
            throw new Error('مشکلی پیش امده');
        }).catch((error)=>{
            const message = error.response?.data?.message || 'An error occurred';
            throw new Error(message);
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(deletePromise, {
            loading: 'در حال حذف...',
            success: (message)=>message,
            error: (err)=>err.message
        });
    };
    return {
        createAttribute,
        updateAttribute,
        deleteAttribute
    };
};
}),
"[project]/app/hooks/admin/useCategoryAttributeHooks.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useCategoryAttribute",
    ()=>useCategoryAttribute,
    "useCategoryAttributeMutations",
    ()=>useCategoryAttributeMutations,
    "useCategoryAttributes",
    ()=>useCategoryAttributes
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useBusy.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useCategoryAttributeRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/hooks/useCategoryAttributeRequest.js [app-ssr] (ecmascript)");
;
;
;
const useCategoryAttributes = (options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])('/api/admin/product/category-attribute', options);
const useCategoryAttribute = (id, options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])(id ? `/api/admin/product/category-attribute/${id}` : null, options);
const useCategoryAttributeMutations = ()=>{
    const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useCategoryAttributeRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCategoryAttributeRequest"])();
    const [isCreating, createAttribute] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ data, setErrors })=>{
        await request.createAttribute({
            ...data,
            setErrors
        });
    });
    const [isUpdating, updateAttribute] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id, data, setErrors })=>{
        await request.updateAttribute({
            attributeId: id,
            ...data,
            setErrors
        });
    });
    const [isDeleting, deleteAttribute] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id })=>{
        await request.deleteAttribute({
            id
        });
    });
    return {
        createAttribute,
        updateAttribute,
        deleteAttribute,
        isCreating,
        isUpdating,
        isDeleting
    };
};
}),
"[project]/app/admin/hooks/useCategoryValueRequest.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useCategoryValueRequest",
    ()=>useCategoryValueRequest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-ssr] (ecmascript)");
;
;
;
const useCategoryValueRequest = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/sanctum/csrf-cookie');
    const createCategoryValue = async ({ setErrors, ...props })=>{
        await csrf();
        setErrors(null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post('/api/admin/product/category-value', props).then((res)=>{
            if (res.status === 201) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].success(`مقدار با موفقیت ساخته شد`);
                router.push('/admin/category-value');
            }
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
        });
    };
    const updateCategoryValue = async ({ setErrors, categoryValueId, ...props })=>{
        await csrf();
        setErrors(null);
        const updatePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].put(`/api/admin/product/category-value/${categoryValueId}`, props).then((res)=>{
            if (res.status === 200) {
                router.push('/admin/category-value');
                router.refresh();
                return;
            }
            throw new Error();
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
            throw new Error();
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(updatePromise, {
            loading: 'در حال بروزرسانی...',
            success: 'مفدار با موفقیت بروزرسانی شد',
            error: 'خطا در انجام عملیات'
        });
    };
    const deleteCategoryValue = async ({ id })=>{
        await csrf();
        const deletePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/admin/product/category-value/${id}`).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return res.data.message;
            }
            throw new Error('مشکلی پیش امده');
        }).catch((error)=>{
            const message = error.response?.data?.message || 'An error occurred';
            throw new Error(message);
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(deletePromise, {
            loading: 'در حال حذف...',
            success: (message)=>message,
            error: (err)=>err.message
        });
    };
    return {
        createCategoryValue,
        updateCategoryValue,
        deleteCategoryValue
    };
};
}),
"[project]/app/hooks/admin/useCategoryValueHooks.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useCategoryValue",
    ()=>useCategoryValue,
    "useCategoryValueMutations",
    ()=>useCategoryValueMutations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useBusy.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useCategoryValueRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/hooks/useCategoryValueRequest.js [app-ssr] (ecmascript)");
;
;
;
const useCategoryValue = (id, options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])(id ? `/api/admin/product/category-value/${id}` : null, options);
const useCategoryValueMutations = ()=>{
    const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useCategoryValueRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCategoryValueRequest"])();
    const [isCreating, createCategoryValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ data, setErrors })=>{
        await request.createCategoryValue({
            ...data,
            setErrors
        });
    });
    const [isUpdating, updateCategoryValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id, data, setErrors })=>{
        await request.updateCategoryValue({
            categoryValueId: id,
            ...data,
            setErrors
        });
    });
    const [isDeleting, deleteCategoryValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id })=>{
        await request.deleteCategoryValue({
            id
        });
    });
    return {
        createCategoryValue,
        updateCategoryValue,
        deleteCategoryValue,
        isCreating,
        isUpdating,
        isDeleting
    };
};
}),
"[project]/app/admin/hooks/useColorRequest.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useColorRequest",
    ()=>useColorRequest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-ssr] (ecmascript)");
;
;
;
const useColorRequest = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/sanctum/csrf-cookie');
    const createColor = async ({ setErrors, ...props })=>{
        await csrf();
        setErrors(null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post('/api/admin/product/colors', props).then((res)=>{
            if (res.status === 201) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].success(`رنگ با موفقیت ساخته شد`);
                router.push('/admin/color');
                router.refresh();
            }
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
        });
    };
    const updateColor = async ({ setErrors, colorId, ...props })=>{
        await csrf();
        setErrors(null);
        const updatePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].put(`/api/admin/product/colors/${colorId}`, props).then((res)=>{
            if (res.status === 200) {
                router.push('/admin/color');
                router.refresh();
                return;
            }
            throw new Error();
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
            throw new Error();
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(updatePromise, {
            loading: 'در حال بروزرسانی...',
            success: 'رنگ با موفقیت بروزرسانی شد',
            error: 'خطا در انجام عملیات'
        });
    };
    const deleteColor = async ({ id })=>{
        await csrf();
        const deletePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/admin/product/colors/${id}`).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return res.data.message;
            }
            throw new Error('مشکلی پیش امده');
        }).catch((error)=>{
            const message = error.response?.data?.message || 'An error occurred';
            throw new Error(message);
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(deletePromise, {
            loading: 'در حال حذف...',
            success: (message)=>message,
            error: (err)=>err.message
        });
    };
    return {
        createColor,
        updateColor,
        deleteColor
    };
};
}),
"[project]/app/hooks/admin/useColorHooks.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useColor",
    ()=>useColor,
    "useColorMutations",
    ()=>useColorMutations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useBusy.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useColorRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/hooks/useColorRequest.js [app-ssr] (ecmascript)");
;
;
;
const useColor = (id, options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])(id ? `/api/admin/product/colors/${id}` : null, options);
const useColorMutations = ()=>{
    const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useColorRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useColorRequest"])();
    const [isCreating, createColor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ data, setErrors })=>{
        await request.createColor({
            ...data,
            setErrors
        });
    });
    const [isUpdating, updateColor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id, data, setErrors })=>{
        await request.updateColor({
            colorId: id,
            ...data,
            setErrors
        });
    });
    const [isDeleting, deleteColor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id })=>{
        await request.deleteColor({
            id
        });
    });
    return {
        createColor,
        updateColor,
        deleteColor,
        isCreating,
        isUpdating,
        isDeleting
    };
};
}),
"[project]/app/admin/hooks/useDiscountRequest.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useDiscountRequest",
    ()=>useDiscountRequest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-ssr] (ecmascript)");
;
;
;
const useDiscountRequest = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/sanctum/csrf-cookie');
    const createDiscount = async ({ setErrors, ...props })=>{
        await csrf();
        setErrors(null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post('/api/admin/product/discounts', props).then((res)=>{
            if (res.status === 201) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].success(`دسته بندی با موفقیت ساخته شد`);
                router.push('/admin/discount');
                router.refresh();
            }
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
        });
    };
    const updateDiscount = async ({ setErrors, discountId, ...props })=>{
        await csrf();
        setErrors(null);
        const updatePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].put(`/api/admin/product/discounts/${discountId}`, props).then((res)=>{
            if (res.status === 200) {
                router.push('/admin/discount');
                router.refresh();
                return;
            }
            throw new Error();
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
            throw new Error();
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(updatePromise, {
            loading: 'در حال بروزرسانی...',
            success: 'دسته بندی با موفقیت بروزرسانی شد',
            error: 'خطا در انجام عملیات'
        });
    };
    const deleteDiscount = async ({ id })=>{
        await csrf();
        const deletePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/admin/product/discounts/${id}`).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return res.data.message;
            }
            throw new Error('مشکلی پیش امده');
        }).catch((error)=>{
            const message = error.response?.data?.message || 'An error occurred';
            throw new Error(message);
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(deletePromise, {
            loading: 'در حال حذف...',
            success: (message)=>message,
            error: (err)=>err.message
        });
    };
    return {
        createDiscount,
        updateDiscount,
        deleteDiscount
    };
};
}),
"[project]/app/hooks/admin/useDiscountHooks.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useDiscount",
    ()=>useDiscount,
    "useDiscountMutations",
    ()=>useDiscountMutations,
    "useDiscounts",
    ()=>useDiscounts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useBusy.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useDiscountRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/hooks/useDiscountRequest.js [app-ssr] (ecmascript)");
;
;
;
const useDiscounts = (options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])('/api/admin/product/discounts', options);
const useDiscount = (id, options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])(id ? `/api/admin/product/discounts/${id}` : null, options);
const useDiscountMutations = ()=>{
    const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useDiscountRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useDiscountRequest"])();
    const [isCreating, createDiscount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ data, setErrors })=>{
        await request.createDiscount({
            ...data,
            setErrors
        });
    });
    const [isUpdating, updateDiscount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id, data, setErrors })=>{
        await request.updateDiscount({
            discountId: id,
            ...data,
            setErrors
        });
    });
    const [isDeleting, deleteDiscount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id })=>{
        await request.deleteDiscount({
            id
        });
    });
    return {
        createDiscount,
        updateDiscount,
        deleteDiscount,
        isCreating,
        isUpdating,
        isDeleting
    };
};
}),
"[project]/app/admin/hooks/useFabricRequest.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useFabricRequest",
    ()=>useFabricRequest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-ssr] (ecmascript)");
;
;
;
const useFabricRequest = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get("/sanctum/csrf-cookie");
    const createFabric = async ({ setErrors, data })=>{
        await csrf();
        setErrors(null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/api/admin/product/fabrics", data, {
            headers: {
                "Content-Type": "multipart/form-data",
                Accept: "application/json"
            }
        }).then((res)=>{
            if (res.status === 201) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].success("پارچه با موفقیت ساخته شد");
                router.push("/admin/fabric");
                router.refresh();
                return true;
            }
            return false;
        }).catch((error)=>{
            if (error.response?.status !== 422) throw error;
            setErrors(error.response.data.errors);
            return false;
        });
    };
    const updateFabric = async ({ setErrors, fabricId, data })=>{
        await csrf();
        setErrors(null);
        data.append("_method", "PUT");
        const updatePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post(`/api/admin/product/fabrics/${fabricId}`, data).then((res)=>{
            if (res.status === 200) {
                router.push("/admin/fabric");
                router.refresh();
                return;
            }
            throw new Error();
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
            throw new Error();
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(updatePromise, {
            loading: "در حال بروزرسانی...",
            success: "پارچه با موفقیت بروزرسانی شد",
            error: "خطا در انجام عملیات"
        });
    };
    const deleteFabric = async ({ id })=>{
        await csrf();
        const deletePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/admin/product/fabrics/${id}`).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return res.data.message;
            }
            throw new Error("مشکلی پیش امده");
        }).catch((error)=>{
            const message = error.response?.data?.message || "An error occurred";
            throw new Error(message);
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(deletePromise, {
            loading: "در حال حذف...",
            success: (message)=>message,
            error: (err)=>err.message
        });
    };
    return {
        createFabric,
        updateFabric,
        deleteFabric
    };
};
}),
"[project]/app/hooks/admin/useFabricHooks.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useFabric",
    ()=>useFabric,
    "useFabricMutations",
    ()=>useFabricMutations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useBusy.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useFabricRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/hooks/useFabricRequest.js [app-ssr] (ecmascript)");
;
;
;
const useFabric = (id, options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])(id ? `/api/admin/product/fabrics/${id}` : null, options);
const useFabricMutations = ()=>{
    const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useFabricRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFabricRequest"])();
    const [isCreating, createFabric] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ data, setErrors })=>{
        await request.createFabric({
            data,
            setErrors
        });
    });
    const [isUpdating, updateFabric] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id, data, setErrors })=>{
        await request.updateFabric({
            fabricId: id,
            data,
            setErrors
        });
    });
    const [isDeleting, deleteFabric] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id })=>{
        await request.deleteFabric({
            id
        });
    });
    return {
        createFabric,
        updateFabric,
        deleteFabric,
        isCreating,
        isUpdating,
        isDeleting
    };
};
}),
"[project]/app/admin/hooks/useGalleryRequest.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useGalleryRequest",
    ()=>useGalleryRequest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-ssr] (ecmascript)");
;
;
;
const useGalleryRequest = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get("/sanctum/csrf-cookie");
    const createGallery = async ({ data, setErrors })=>{
        await csrf();
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/api/admin/product/gallery", data, {
            headers: {
                "Content-Type": "multipart/form-data",
                Accept: "application/json"
            }
        }).then((res)=>{
            if (res.status === 201) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].success(`گالری محصول با موفقیت ساخته شد`);
                router.push("/admin/product");
                router.refresh();
            }
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
        });
    };
    const updateGallery = async ({ galleryId, ...props })=>{
        await csrf();
        const updatePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].put(`/api/admin/product/gallery/${galleryId}`, props).then(()=>{
            router.refresh();
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            throw new Error();
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(updatePromise, {
            loading: "در حال بروزرسانی...",
            success: "با موفقیت بروزرسانی شد",
            error: "خطا در انجام عملیات"
        });
    };
    const deleteGallery = async ({ id, setState })=>{
        await csrf();
        const deletePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/admin/product/gallery/${id}`).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                if (setState) setState();
                return res.data.message;
            }
            throw new Error("مشکلی پیش امده");
        }).catch((error)=>{
            const message = error.response?.data?.message || "خطا در انجام عملیات";
            throw new Error(message);
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(deletePromise, {
            loading: "در حال حذف...",
            success: (message)=>message,
            error: (err)=>err.message
        });
    };
    return {
        createGallery,
        updateGallery,
        deleteGallery
    };
};
}),
"[project]/app/hooks/admin/useGalleryHooks.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useGalleryMutations",
    ()=>useGalleryMutations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useBusy.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useGalleryRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/hooks/useGalleryRequest.js [app-ssr] (ecmascript)");
;
;
const useGalleryMutations = ()=>{
    const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useGalleryRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useGalleryRequest"])();
    const [isCreating, createGallery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ data, setErrors })=>{
        await request.createGallery({
            data,
            setErrors
        });
    });
    const [isUpdating, updateGallery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id, data, setErrors })=>{
        await request.updateGallery({
            galleryId: id,
            ...data,
            setErrors
        });
    });
    const [isDeleting, deleteGallery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id, setState })=>{
        await request.deleteGallery({
            id,
            setState
        });
    });
    return {
        createGallery,
        updateGallery,
        deleteGallery,
        isCreating,
        isUpdating,
        isDeleting
    };
};
}),
"[project]/app/admin/hooks/usePageRequest.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "usePageRequest",
    ()=>usePageRequest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-ssr] (ecmascript)");
;
;
;
const usePageRequest = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get("/sanctum/csrf-cookie");
    const createPage = async ({ data, setErrors })=>{
        await csrf();
        setErrors(null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/api/admin/content/page", data).then((res)=>{
            if (res.status === 201) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].success(`صفحه با موفقیت ساخته شد`);
                router.push("/admin/pages");
            }
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
        });
    };
    const updatePage = async ({ setErrors, pageId, data })=>{
        await csrf();
        setErrors(null);
        const updatePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].put(`/api/admin/content/page/${pageId}`, data).then((res)=>{
            if (res.status === 200) {
                router.push("/admin/pages");
                router.refresh();
                return;
            }
            throw new Error();
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
            throw new Error();
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(updatePromise, {
            loading: "در حال بروزرسانی...",
            success: "صفحه با موفقیت بروزرسانی شد",
            error: "خطا در انجام عملیات"
        });
    };
    const deletePage = async ({ pageId })=>{
        await csrf();
        const deletePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/admin/content/page/${pageId}`).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return res.data.message;
            }
            throw new Error("مشکلی پیش امده");
        }).catch((error)=>{
            const message = error.response?.data?.message || "خطا در انجام عملیات";
            throw new Error(message);
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(deletePromise, {
            loading: "در حال حذف...",
            success: (message)=>message,
            error: (err)=>err.message
        });
    };
    return {
        createPage,
        updatePage,
        deletePage
    };
};
}),
"[project]/app/hooks/admin/usePageHooks.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "usePage",
    ()=>usePage,
    "usePageMutations",
    ()=>usePageMutations,
    "usePages",
    ()=>usePages
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useBusy.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$usePageRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/hooks/usePageRequest.js [app-ssr] (ecmascript)");
;
;
;
const usePages = (options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])('/api/admin/content/page', options);
const usePage = (id, options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])(id ? `/api/admin/content/page/${id}` : null, options);
const usePageMutations = ()=>{
    const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$usePageRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePageRequest"])();
    const [isCreating, createPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ data, setErrors })=>{
        await request.createPage({
            data,
            setErrors
        });
    });
    const [isUpdating, updatePage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id, data, setErrors })=>{
        await request.updatePage({
            pageId: id,
            data,
            setErrors
        });
    });
    const [isDeleting, deletePage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id })=>{
        await request.deletePage({
            pageId: id
        });
    });
    return {
        createPage,
        updatePage,
        deletePage,
        isCreating,
        isUpdating,
        isDeleting
    };
};
}),
"[project]/app/admin/hooks/useProductRequest.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useProductRequest",
    ()=>useProductRequest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-ssr] (ecmascript)");
;
;
;
const useProductRequest = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get("/sanctum/csrf-cookie");
    const createProduct = async ({ data, setErrors })=>{
        await csrf();
        setErrors(null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/api/admin/product/products", data, {
            headers: {
                Accept: "application/json"
            }
        }).then((res)=>{
            if (res.status === 201) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].success("محصول با موفقیت ساخته شد");
                router.push("/admin/product");
                router.refresh();
                return true;
            }
            return false;
        }).catch((error)=>{
            if (error.response?.status !== 422) throw error;
            setErrors(error.response.data.errors);
            return false;
        });
    };
    const updateProduct = async ({ setErrors, productId, data })=>{
        await csrf();
        setErrors(null);
        data.append("_method", "PUT");
        const updatePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post(`/api/admin/product/products/${productId}`, data, {
            headers: {
                Accept: "application/json"
            }
        }).then((res)=>{
            if (res.status === 200) {
                router.push("/admin/product");
                router.refresh();
                return;
            }
            throw new Error();
        }).catch((error)=>{
            if (error.response?.status !== 422) throw error;
            setErrors(error.response.data.errors);
            throw new Error();
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(updatePromise, {
            loading: "در حال بروزرسانی...",
            success: "محصول با موفقیت بروزرسانی شد",
            error: "خطا در انجام عملیات"
        });
    };
    const deleteProduct = async ({ productId })=>{
        await csrf();
        const deletePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/admin/product/products/${productId}`).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return res.data.message;
            }
            throw new Error("مشکلی پیش امده");
        }).catch((error)=>{
            const message = error.response?.data?.message || "خطا در انجام عملیات";
            throw new Error(message);
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(deletePromise, {
            loading: "در حال حذف...",
            success: (message)=>message,
            error: (err)=>err.message
        });
    };
    return {
        createProduct,
        updateProduct,
        deleteProduct
    };
};
}),
"[project]/app/hooks/admin/useProductHooks.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useProduct",
    ()=>useProduct,
    "useProductMutations",
    ()=>useProductMutations,
    "useProducts",
    ()=>useProducts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useBusy.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useProductRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/hooks/useProductRequest.js [app-ssr] (ecmascript)");
;
;
;
const useProducts = (options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])('/api/admin/product/products', options);
const useProduct = (id, options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])(id ? `/api/admin/product/products/${id}` : null, options);
const useProductMutations = ()=>{
    const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useProductRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useProductRequest"])();
    const [isCreating, createProduct] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ data, setErrors })=>{
        await request.createProduct({
            data,
            setErrors
        });
    });
    const [isUpdating, updateProduct] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id, data, setErrors })=>{
        await request.updateProduct({
            productId: id,
            data,
            setErrors
        });
    });
    const [isDeleting, deleteProduct] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id })=>{
        await request.deleteProduct({
            productId: id
        });
    });
    return {
        createProduct,
        updateProduct,
        deleteProduct,
        isCreating,
        isUpdating,
        isDeleting
    };
};
}),
"[project]/app/admin/hooks/useSizeRequest.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useSizeRequest",
    ()=>useSizeRequest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-ssr] (ecmascript)");
;
;
;
const useSizeRequest = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/sanctum/csrf-cookie');
    const createSize = async ({ setErrors, data, productId })=>{
        await csrf();
        setErrors(null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post('/api/admin/product/sizes', data, {
            headers: {
                'Content-Type': 'multipart/form-data',
                Accept: 'application/json'
            }
        }).then((res)=>{
            if (res.status === 201) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].success(`سایز با موفقیت ساخته شد`);
                router.push(productId ? `/admin/size?product_id=${productId}` : '/admin/size');
                router.refresh();
            }
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
        });
    };
    const updateSize = async ({ setErrors, sizeId, data })=>{
        await csrf();
        setErrors(null);
        data.append('_method', 'PUT');
        const updatePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post(`/api/admin/product/sizes/${sizeId}`, data).then((res)=>{
            if (res.status === 200) {
                router.push('/admin/size');
                router.refresh();
                return;
            }
            throw new Error();
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
            throw new Error();
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(updatePromise, {
            loading: 'در حال بروزرسانی...',
            success: 'سایز با موفقیت بروزرسانی شد',
            error: 'خطا در انجام عملیات'
        });
    };
    const deleteSize = async ({ id })=>{
        await csrf();
        const deletePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/admin/product/sizes/${id}`).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return res.data.message;
            }
            throw new Error('مشکلی پیش امده');
        }).catch((error)=>{
            const message = error.response?.data?.message || 'An error occurred';
            throw new Error(message);
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(deletePromise, {
            loading: 'در حال حذف...',
            success: (message)=>message,
            error: (err)=>err.message
        });
    };
    return {
        createSize,
        updateSize,
        deleteSize
    };
};
}),
"[project]/app/hooks/admin/useSizeHooks.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useSize",
    ()=>useSize,
    "useSizeMutations",
    ()=>useSizeMutations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useBusy.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useSizeRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/hooks/useSizeRequest.js [app-ssr] (ecmascript)");
;
;
;
const useSize = (id, options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])(id ? `/api/admin/product/sizes/${id}` : null, options);
const useSizeMutations = ()=>{
    const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useSizeRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSizeRequest"])();
    const [isCreating, createSize] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ data, setErrors, productId })=>{
        await request.createSize({
            data,
            setErrors,
            productId
        });
    });
    const [isUpdating, updateSize] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id, data, setErrors })=>{
        await request.updateSize({
            sizeId: id,
            data,
            setErrors
        });
    });
    const [isDeleting, deleteSize] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id })=>{
        await request.deleteSize({
            id
        });
    });
    return {
        createSize,
        updateSize,
        deleteSize,
        isCreating,
        isUpdating,
        isDeleting
    };
};
}),
"[project]/app/admin/hooks/useSliderRequest.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useSliderRequest",
    ()=>useSliderRequest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-ssr] (ecmascript)");
;
;
;
const useSliderRequest = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get("/sanctum/csrf-cookie");
    const createSlider = async ({ data, setErrors })=>{
        await csrf();
        setErrors(null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/api/admin/content/slider", data).then((res)=>{
            if (res.status === 201) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].success(`اسلایدر با موفقیت ساخته شد`);
                router.push("/admin/slider");
            }
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
        });
    };
    const updateSlider = async ({ setErrors, sliderId, data })=>{
        await csrf();
        setErrors(null);
        data.append("_method", "PUT");
        const updatePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post(`/api/admin/content/slider/${sliderId}`, data).then((res)=>{
            if (res.status === 200) {
                router.push("/admin/slider");
                router.refresh();
                return;
            }
            throw new Error();
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
            throw new Error();
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(updatePromise, {
            loading: "در حال بروزرسانی...",
            success: "اسلایدر با موفقیت بروزرسانی شد",
            error: "خطا در انجام عملیات"
        });
    };
    const deleteSlider = async ({ sliderId })=>{
        await csrf();
        const deletePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/admin/content/slider/${sliderId}`).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return res.data.message;
            }
            throw new Error("مشکلی پیش امده");
        }).catch((error)=>{
            const message = error.response?.data?.message || "خطا در انجام عملیات";
            throw new Error(message);
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(deletePromise, {
            loading: "در حال حذف...",
            success: (message)=>message,
            error: (err)=>err.message
        });
    };
    return {
        createSlider,
        updateSlider,
        deleteSlider
    };
};
}),
"[project]/app/hooks/admin/useSliderHooks.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useSlider",
    ()=>useSlider,
    "useSliderMutations",
    ()=>useSliderMutations,
    "useSliders",
    ()=>useSliders
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useBusy.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useSliderRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/hooks/useSliderRequest.js [app-ssr] (ecmascript)");
;
;
;
const useSliders = (options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])('/api/admin/content/slider', options);
const useSlider = (id, options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])(id ? `/api/admin/content/slider/${id}` : null, options);
const useSliderMutations = ()=>{
    const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useSliderRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSliderRequest"])();
    const [isCreating, createSlider] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ data, setErrors })=>{
        await request.createSlider({
            data,
            setErrors
        });
    });
    const [isUpdating, updateSlider] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id, data, setErrors })=>{
        await request.updateSlider({
            sliderId: id,
            data,
            setErrors
        });
    });
    const [isDeleting, deleteSlider] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id })=>{
        await request.deleteSlider({
            sliderId: id
        });
    });
    return {
        createSlider,
        updateSlider,
        deleteSlider,
        isCreating,
        isUpdating,
        isDeleting
    };
};
}),
"[project]/app/admin/hooks/useUserRequest.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useUserRequest",
    ()=>useUserRequest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-ssr] (ecmascript)");
;
;
;
const useUserRequest = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/sanctum/csrf-cookie');
    const createUser = async ({ setErrors, ...props })=>{
        await csrf();
        setErrors(null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post('/api/admin/users/user', props).then((res)=>{
            if (res.status === 201) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].success(`کاربر با موفقیت ساخته شد`);
                router.push('/admin/users');
            }
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
        });
    };
    const updateUser = async ({ setErrors, userId, ...props })=>{
        await csrf();
        setErrors(null);
        const updatePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].put(`/api/admin/users/user/${userId}`, props).then((res)=>{
            if (res.status === 200) {
                router.push('/admin/users');
                router.refresh();
                return 'کاربر با موفقیت بروزرسانی شد';
            }
            throw new Error();
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors(error.response.data.errors);
            throw new Error();
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(updatePromise, {
            loading: 'در حال بروزرسانی...',
            success: 'کاربر با موفقیت بروزرسانی شد',
            error: 'خطا در انجام عملیات'
        });
    };
    const deleteUser = async ({ userId })=>{
        await csrf();
        const deletePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/admin/users/user/${userId}`).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return res.data.message;
            }
            throw new Error('مشکلی پیش امده');
        }).catch((error)=>{
            const message = error.response?.data?.message || 'An error occurred';
            throw new Error(message);
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(deletePromise, {
            loading: 'در حال حذف...',
            success: (message)=>message,
            error: (err)=>err.message
        });
    };
    return {
        createUser,
        updateUser,
        deleteUser
    };
};
}),
"[project]/app/hooks/admin/useUserHooks.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useUser",
    ()=>useUser,
    "useUserMutations",
    ()=>useUserMutations,
    "useUsers",
    ()=>useUsers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useBusy.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useUserRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/hooks/useUserRequest.js [app-ssr] (ecmascript)");
;
;
;
const useUsers = (options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])('/api/admin/users/user', options);
const useUser = (id, options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])(id ? `/api/admin/users/user/${id}` : null, options);
const useUserMutations = ()=>{
    const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$hooks$2f$useUserRequest$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUserRequest"])();
    const [isCreating, createUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ data, setErrors })=>{
        await request.createUser({
            ...data,
            setErrors
        });
    });
    const [isUpdating, updateUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id, data, setErrors })=>{
        await request.updateUser({
            userId: id,
            ...data,
            setErrors
        });
    });
    const [isDeleting, deleteUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id })=>{
        await request.deleteUser({
            userId: id
        });
    });
    return {
        createUser,
        updateUser,
        deleteUser,
        isCreating,
        isUpdating,
        isDeleting
    };
};
}),
"[project]/app/hooks/admin/useRoleHooks.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "usePermissions",
    ()=>usePermissions,
    "useRole",
    ()=>useRole,
    "useRoleMutations",
    ()=>useRoleMutations,
    "useRoles",
    ()=>useRoles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useBusy.js [app-ssr] (ecmascript)");
;
;
;
;
;
const useRoles = (options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])('/api/admin/roles', options);
const useRole = (id, options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])(id ? `/api/admin/roles/${id}` : null, options);
const usePermissions = (options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])('/api/admin/permission', options);
const useRoleMutations = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/sanctum/csrf-cookie');
    const [isCreating, createRole] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ data, setErrors })=>{
        await csrf();
        setErrors?.(null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post('/api/admin/roles', data).then((res)=>{
            if (res.status === 201) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].success('نقش با موفقیت ساخته شد');
                router.push('/admin/roles');
                router.refresh();
            }
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors?.(error.response.data.errors);
        });
    });
    const [isUpdating, updateRole] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id, data, setErrors })=>{
        await csrf();
        setErrors?.(null);
        const updatePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].put(`/api/admin/roles/${id}`, data).then((res)=>{
            if (res.status === 200) {
                router.push('/admin/roles');
                router.refresh();
                return;
            }
            throw new Error();
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors?.(error.response.data.errors);
            throw new Error();
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(updatePromise, {
            loading: 'در حال بروزرسانی...',
            success: 'نقش با موفقیت بروزرسانی شد',
            error: 'خطا در انجام عملیات'
        });
    });
    const [isDeleting, deleteRole] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id })=>{
        await csrf();
        const deletePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/admin/roles/${id}`).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return res.data.message;
            }
            throw new Error('مشکلی پیش امده');
        }).catch((error)=>{
            const message = error.response?.data?.message || 'خطا در انجام عملیات';
            throw new Error(message);
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(deletePromise, {
            loading: 'در حال حذف...',
            success: (message)=>message,
            error: (err)=>err.message
        });
    });
    return {
        createRole,
        updateRole,
        deleteRole,
        isCreating,
        isUpdating,
        isDeleting
    };
};
}),
"[project]/app/hooks/admin/useCustomProductHooks.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useCustomProduct",
    ()=>useCustomProduct,
    "useCustomProductItem",
    ()=>useCustomProductItem,
    "useCustomProductItemMutations",
    ()=>useCustomProductItemMutations,
    "useCustomProductMutations",
    ()=>useCustomProductMutations,
    "useCustomProductRuleMutations",
    ()=>useCustomProductRuleMutations,
    "useCustomProductRules",
    ()=>useCustomProductRules,
    "useCustomProducts",
    ()=>useCustomProducts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useBusy.js [app-ssr] (ecmascript)");
;
;
;
;
;
const useCustomProducts = (options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])('/api/admin/custom-products', options);
const useCustomProduct = (id, options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])(id ? `/api/admin/custom-products/${id}` : null, options);
const useCustomProductItem = (productId, itemId, options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])(productId && itemId ? `/api/admin/custom-products/${productId}/custom-product-items/${itemId}` : null, options);
const useCustomProductRules = (productId, itemId, options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])(productId && itemId ? `/api/admin/custom-products/${productId}/custom-product-items/${itemId}/custom-product-rules` : null, options);
const useCustomProductMutations = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/sanctum/csrf-cookie');
    const [isCreating, createCustomProduct] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ data, setErrors })=>{
        await csrf();
        setErrors?.(null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post('/api/admin/custom-products', data).then((res)=>{
            if (res.status === 201) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].success('محصول اختصاصی با موفقیت ساخته شد');
                router.push('/admin/custom-product');
                router.refresh();
            }
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors?.(error.response.data.errors);
        });
    });
    const [isUpdating, updateCustomProduct] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id, data, setErrors })=>{
        await csrf();
        setErrors?.(null);
        const updatePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].put(`/api/admin/custom-products/${id}`, data).then((res)=>{
            if (res.status === 200) {
                router.push('/admin/custom-product');
                router.refresh();
                return;
            }
            throw new Error();
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors?.(error.response.data.errors);
            throw new Error();
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(updatePromise, {
            loading: 'در حال بروزرسانی...',
            success: 'محصول اختصاصی با موفقیت بروزرسانی شد',
            error: 'خطا در انجام عملیات'
        });
    });
    const [isDeleting, deleteCustomProduct] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id })=>{
        await csrf();
        const deletePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/admin/custom-products/${id}`).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return res.data.message;
            }
            throw new Error('مشکلی پیش امده');
        }).catch((error)=>{
            const message = error.response?.data?.message || 'خطا در انجام عملیات';
            throw new Error(message);
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(deletePromise, {
            loading: 'در حال حذف...',
            success: (message)=>message,
            error: (err)=>err.message
        });
    });
    return {
        createCustomProduct,
        updateCustomProduct,
        deleteCustomProduct,
        isCreating,
        isUpdating,
        isDeleting
    };
};
const useCustomProductItemMutations = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/sanctum/csrf-cookie');
    const [isCreating, createItem] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ productId, data, setErrors })=>{
        await csrf();
        setErrors?.(null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post(`/api/admin/custom-products/${productId}/custom-product-items`, data).then((res)=>{
            if (res.status === 201) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].success('آیتم با موفقیت ساخته شد');
                router.refresh();
            }
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors?.(error.response.data.errors);
        });
    });
    const [isUpdating, updateItem] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ productId, itemId, data, setErrors })=>{
        await csrf();
        setErrors?.(null);
        const updatePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].put(`/api/admin/custom-products/${productId}/custom-product-items/${itemId}`, data).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return;
            }
            throw new Error();
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors?.(error.response.data.errors);
            throw new Error();
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(updatePromise, {
            loading: 'در حال بروزرسانی...',
            success: 'آیتم با موفقیت بروزرسانی شد',
            error: 'خطا در انجام عملیات'
        });
    });
    const [isDeleting, deleteItem] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ productId, itemId })=>{
        await csrf();
        const deletePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/admin/custom-products/${productId}/custom-product-items/${itemId}`).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return res.data.message;
            }
            throw new Error('مشکلی پیش امده');
        }).catch((error)=>{
            const message = error.response?.data?.message || 'خطا در انجام عملیات';
            throw new Error(message);
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(deletePromise, {
            loading: 'در حال حذف...',
            success: (message)=>message,
            error: (err)=>err.message
        });
    });
    return {
        createItem,
        updateItem,
        deleteItem,
        isCreating,
        isUpdating,
        isDeleting
    };
};
const useCustomProductRuleMutations = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/sanctum/csrf-cookie');
    const [isCreating, createRule] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ productId, itemId, data, setErrors })=>{
        await csrf();
        setErrors?.(null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post(`/api/admin/custom-products/${productId}/custom-product-items/${itemId}/custom-product-rules`, data).then((res)=>{
            if (res.status === 201) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].success('قانون با موفقیت ساخته شد');
                router.refresh();
            }
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors?.(error.response.data.errors);
        });
    });
    const [isDeleting, deleteRule] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ productId, itemId, ruleId })=>{
        await csrf();
        const deletePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/admin/custom-products/${productId}/custom-product-items/${itemId}/custom-product-rules/${ruleId}`).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return res.data.message;
            }
            throw new Error('مشکلی پیش امده');
        }).catch((error)=>{
            const message = error.response?.data?.message || 'خطا در انجام عملیات';
            throw new Error(message);
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(deletePromise, {
            loading: 'در حال حذف...',
            success: (message)=>message,
            error: (err)=>err.message
        });
    });
    return {
        createRule,
        deleteRule,
        isCreating,
        isDeleting
    };
};
}),
"[project]/app/hooks/admin/useCalculationProfileHooks.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useCalculationProfile",
    ()=>useCalculationProfile,
    "useCalculationProfileMutations",
    ()=>useCalculationProfileMutations,
    "useCalculationProfiles",
    ()=>useCalculationProfiles,
    "useFormulaMutations",
    ()=>useFormulaMutations,
    "useFormulas",
    ()=>useFormulas
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useBusy.js [app-ssr] (ecmascript)");
;
;
;
;
;
const useCalculationProfiles = (options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])('/api/admin/calculation-profiles', options);
const useCalculationProfile = (id, options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])(id ? `/api/admin/calculation-profiles/${id}` : null, options);
const useFormulas = (profileId, options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])(profileId ? `/api/admin/calculation-profiles/${profileId}/formulas` : null, options);
const useCalculationProfileMutations = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/sanctum/csrf-cookie');
    const [isCreating, createProfile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ data, setErrors })=>{
        await csrf();
        setErrors?.(null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post('/api/admin/calculation-profiles', data).then((res)=>{
            if (res.status === 201) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].success('پروفایل محاسبه با موفقیت ساخته شد');
                router.push('/admin/calculation-profile');
                router.refresh();
            }
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors?.(error.response.data.errors);
        });
    });
    const [isUpdating, updateProfile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id, data, setErrors })=>{
        await csrf();
        setErrors?.(null);
        const updatePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].put(`/api/admin/calculation-profiles/${id}`, data).then((res)=>{
            if (res.status === 200) {
                router.push('/admin/calculation-profile');
                router.refresh();
                return;
            }
            throw new Error();
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors?.(error.response.data.errors);
            throw new Error();
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(updatePromise, {
            loading: 'در حال بروزرسانی...',
            success: 'پروفایل محاسبه با موفقیت بروزرسانی شد',
            error: 'خطا در انجام عملیات'
        });
    });
    const [isDeleting, deleteProfile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id })=>{
        await csrf();
        const deletePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/admin/calculation-profiles/${id}`).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return res.data.message;
            }
            throw new Error('مشکلی پیش امده');
        }).catch((error)=>{
            const message = error.response?.data?.message || 'خطا در انجام عملیات';
            throw new Error(message);
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(deletePromise, {
            loading: 'در حال حذف...',
            success: (message)=>message,
            error: (err)=>err.message
        });
    });
    return {
        createProfile,
        updateProfile,
        deleteProfile,
        isCreating,
        isUpdating,
        isDeleting
    };
};
const useFormulaMutations = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/sanctum/csrf-cookie');
    const [isCreating, createFormula] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ profileId, data, setErrors })=>{
        await csrf();
        setErrors?.(null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post(`/api/admin/calculation-profiles/${profileId}/formulas`, data).then((res)=>{
            if (res.status === 201) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].success('فرمول با موفقیت ساخته شد');
                router.refresh();
            }
        }).catch((error)=>{
            if (error.response.status !== 422) throw error;
            setErrors?.(error.response.data.errors);
        });
    });
    const [isDeleting, deleteFormula] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ profileId, id })=>{
        await csrf();
        const deletePromise = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/admin/calculation-profiles/${profileId}/formulas/${id}`).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return res.data.message;
            }
            throw new Error('مشکلی پیش امده');
        }).catch((error)=>{
            const message = error.response?.data?.message || 'خطا در انجام عملیات';
            throw new Error(message);
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].promise(deletePromise, {
            loading: 'در حال حذف...',
            success: (message)=>message,
            error: (err)=>err.message
        });
    });
    return {
        createFormula,
        deleteFormula,
        isCreating,
        isDeleting
    };
};
}),
"[project]/app/hooks/admin/useSettingHooks.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useSettingMutations",
    ()=>useSettingMutations,
    "useSettings",
    ()=>useSettings
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useBusy.js [app-ssr] (ecmascript)");
;
;
;
;
const useSettings = (options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFetch"])('/api/admin/setting', options);
const useSettingMutations = ()=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/sanctum/csrf-cookie');
    const [isUpdating, updateSetting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBusy"])(async ({ id, data, setErrors })=>{
        await csrf();
        return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].put(`/api/admin/setting/${id}`, data).then((res)=>{
            if (res.status === 200) {
                router.refresh();
                return res.data;
            }
            throw new Error('مشکلی پیش امده');
        }).catch((error)=>{
            if (error.response?.status !== 422) throw error;
            setErrors?.(error.response.data.errors);
            throw new Error();
        });
    });
    return {
        updateSetting,
        isUpdating
    };
};
}),
"[project]/app/hooks/admin/useAuthorization.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAuthorization",
    ()=>useAuthorization
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$swr$2f$dist$2f$use$2d$swr$2d$mgpzvfmo$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__u__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/swr/dist/use-swr-mgpzvfmo.mjs [app-ssr] (ecmascript) <export u as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
;
;
const useAuthorization = ()=>{
    const { data: user, isLoading, error, mutate } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$swr$2f$dist$2f$use$2d$swr$2d$mgpzvfmo$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__u__as__default$3e$__["default"])('/api/me', ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/api/me').then((res)=>res.data));
    const roles = user?.roles || [];
    const roleSlugs = roles.map((role)=>role.slug);
    const isSuperAdmin = roleSlugs.includes('super-admin');
    const permissions = Array.from(new Set(roles.flatMap((role)=>(role.permissions || []).map((permission)=>typeof permission === 'string' ? permission : permission.slug))));
    const hasRole = (role)=>roleSlugs.includes(role);
    const hasPermission = (permission)=>isSuperAdmin || permissions.includes(permission);
    const hasAnyPermission = (...required)=>isSuperAdmin || required.some((permission)=>permissions.includes(permission));
    const hasAllPermissions = (...required)=>isSuperAdmin || required.every((permission)=>permissions.includes(permission));
    return {
        user,
        roles,
        roleSlugs,
        permissions,
        isSuperAdmin,
        isLoading,
        error,
        mutate,
        hasRole,
        hasPermission,
        hasAnyPermission,
        hasAllPermissions
    };
};
}),
"[project]/app/hooks/admin/index.js [app-ssr] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useBusy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useBusy.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useCategoryHooks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useCategoryHooks.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useCategoryAttributeHooks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useCategoryAttributeHooks.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useCategoryValueHooks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useCategoryValueHooks.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useColorHooks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useColorHooks.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useDiscountHooks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useDiscountHooks.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useFabricHooks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useFabricHooks.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useGalleryHooks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useGalleryHooks.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$usePageHooks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/usePageHooks.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useProductHooks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useProductHooks.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useSizeHooks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useSizeHooks.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useSliderHooks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useSliderHooks.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useUserHooks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useUserHooks.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useRoleHooks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useRoleHooks.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useCustomProductHooks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useCustomProductHooks.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useCalculationProfileHooks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useCalculationProfileHooks.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useSettingHooks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useSettingHooks.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useAuthorization$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useAuthorization.js [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
}),
"[project]/app/(auth)/service/auth.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$swr$2f$dist$2f$use$2d$swr$2d$mgpzvfmo$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__u__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/swr/dist/use-swr-mgpzvfmo.mjs [app-ssr] (ecmascript) <export u as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const isVerifiedAdmin = (user)=>Boolean(user?.is_admin && user?.mobile_verified_at);
const useAuth = ({ middleware, redirectIfAuthenticated } = {})=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useParams"])();
    const { data: user, error, isLoading, mutate } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$swr$2f$dist$2f$use$2d$swr$2d$mgpzvfmo$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__u__as__default$3e$__["default"])("/api/me", async ()=>{
        try {
            const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get("/api/me");
            return data;
        } catch (error) {
            if (error.response?.status === 401) return null;
            throw error;
        }
    });
    const csrf = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get("/sanctum/csrf-cookie");
    const otp = async ({ setErrors, setMessage, setToken, ...props })=>{
        try {
            await csrf();
            setErrors([]);
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/otp", props);
            setMessage(res.data.message);
            setToken(res.data.token);
            await mutate();
        } catch (error) {
            if (error.response?.status !== 422) throw error;
            setErrors(error.response.data.errors);
        }
    };
    const register = async ({ setError, ...props })=>{
        try {
            await csrf();
            setError("");
            await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/register", props);
            await mutate();
        } catch (error) {
            if (error.response?.status === 422 || error.response?.status === 429) {
                setError(error.response.data.message);
                return;
            }
            throw error;
        }
    };
    const login = async ({ setErrors, setStatus, ...props })=>{
        try {
            await csrf();
            setErrors([]);
            setStatus(null);
            await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/login", props);
            await mutate();
        } catch (error) {
            if (error.response?.status !== 422) throw error;
            setErrors(error.response.data.errors);
        }
    };
    const forgotPassword = async ({ setErrors, setStatus, email })=>{
        try {
            await csrf();
            setErrors([]);
            setStatus(null);
            const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/forgot-password", {
                email
            });
            setStatus(data.status);
        } catch (error) {
            if (error.response?.status !== 422) throw error;
            setErrors(error.response.data.errors);
        }
    };
    const resetPassword = async ({ setErrors, setStatus, ...props })=>{
        try {
            await csrf();
            setErrors([]);
            setStatus(null);
            const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/reset-password", {
                token: params.token,
                ...props
            });
            router.push("/login?reset=" + btoa(data.status));
        } catch (error) {
            if (error.response?.status !== 422) throw error;
            setErrors(error.response.data.errors);
        }
    };
    const resendEmailVerification = async ({ setStatus })=>{
        const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/email/verification-notification");
        setStatus(data.status);
    };
    const logout = async ()=>{
        try {
            if (user) await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/logout");
        } finally{
            await mutate(null, false);
            router.replace("/");
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (isLoading) return;
        if (middleware === "guest" && user) {
            router.replace(isVerifiedAdmin(user) ? "/admin" : "/dashboard");
            return;
        }
        if (middleware === "auth" && !user) {
            router.replace("/login");
            return;
        }
        if (middleware === "auth" && error) {
            logout();
        }
    }, [
        user,
        error,
        isLoading,
        middleware,
        router
    ]);
    return {
        user,
        isLoading,
        register,
        login,
        forgotPassword,
        resetPassword,
        resendEmailVerification,
        logout,
        otp,
        mutate
    };
};
}),
"[project]/app/components/admin/Sidebar.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layout-dashboard.mjs [app-ssr] (ecmascript) <export default as LayoutDashboard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/package.mjs [app-ssr] (ecmascript) <export default as Package>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wand$2d$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Wand2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/wand-sparkles.mjs [app-ssr] (ecmascript) <export default as Wand2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$tree$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderTree$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/folder-tree.mjs [app-ssr] (ecmascript) <export default as FolderTree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shirt$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shirt$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shirt.mjs [app-ssr] (ecmascript) <export default as Shirt>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$palette$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Palette$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/palette.mjs [app-ssr] (ecmascript) <export default as Palette>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ruler$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Ruler$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/ruler.mjs [app-ssr] (ecmascript) <export default as Ruler>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/tag.mjs [app-ssr] (ecmascript) <export default as Tag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-text.mjs [app-ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$images$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Images$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/images.mjs [app-ssr] (ecmascript) <export default as Images>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sliders$2d$horizontal$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__SlidersHorizontal$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sliders-horizontal.mjs [app-ssr] (ecmascript) <export default as SlidersHorizontal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$checks$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ListChecks$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/list-checks.mjs [app-ssr] (ecmascript) <export default as ListChecks>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.mjs [app-ssr] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/settings.mjs [app-ssr] (ecmascript) <export default as Settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.mjs [app-ssr] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [app-ssr] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-out.mjs [app-ssr] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calculator$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calculator$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calculator.mjs [app-ssr] (ecmascript) <export default as Calculator>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/app/hooks/admin/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useAuthorization$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hooks/admin/useAuthorization.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f28$auth$292f$service$2f$auth$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/(auth)/service/auth.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
const menuGroups = [
    {
        title: " utama",
        items: [
            {
                title: "داشبورد",
                href: "/admin",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__["LayoutDashboard"],
                permission: "dashboard.view"
            }
        ]
    },
    {
        title: "محصولات",
        items: [
            {
                title: "محصولات",
                href: "/admin/product",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"],
                permission: "products.view"
            },
            {
                title: "محصولات اختصاصی",
                href: "/admin/custom-product",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wand$2d$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Wand2$3e$__["Wand2"],
                permission: "custom-products.view"
            },
            {
                title: "دسته‌بندی‌ها",
                href: "/admin/category",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$tree$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderTree$3e$__["FolderTree"],
                permission: "categories.view"
            },
            {
                title: "ویژگی‌های دسته‌بندی",
                href: "/admin/category-attribute",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sliders$2d$horizontal$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__SlidersHorizontal$3e$__["SlidersHorizontal"],
                permission: "category-attributes.view"
            },
            {
                title: "مقادیر ویژگی‌ها",
                href: "/admin/category-value",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$checks$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ListChecks$3e$__["ListChecks"],
                permission: "category-values.view"
            },
            {
                title: "پارچه‌ها",
                href: "/admin/fabric",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shirt$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shirt$3e$__["Shirt"],
                permission: "fabrics.view"
            },
            {
                title: "رنگ‌ها",
                href: "/admin/color",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$palette$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Palette$3e$__["Palette"],
                permission: "colors.view"
            },
            {
                title: "سایزها",
                href: "/admin/size",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ruler$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Ruler$3e$__["Ruler"],
                permission: "sizes.view"
            },
            {
                title: "تخفیف‌ها",
                href: "/admin/discount",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__["Tag"],
                permission: "discounts.view"
            },
            {
                title: "پروفایل محاسبه",
                href: "/admin/calculation-profile",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calculator$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calculator$3e$__["Calculator"],
                permission: "calculation-profiles.view"
            }
        ]
    },
    {
        title: "محتوا",
        items: [
            {
                title: "صفحات",
                href: "/admin/pages",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"],
                permission: "pages.view"
            },
            {
                title: "اسلایدرها",
                href: "/admin/slider",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$images$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Images$3e$__["Images"],
                permission: "sliders.view"
            }
        ]
    },
    {
        title: "مدیریت",
        items: [
            {
                title: "کاربران",
                href: "/admin/users",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
                permission: "users.view"
            },
            {
                title: "نقش‌ها",
                href: "/admin/roles",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"],
                permission: "roles.view"
            },
            {
                title: "تنظیمات",
                href: "/admin/setting",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"],
                permission: "settings.manage"
            }
        ]
    }
];
const Sidebar = ()=>{
    const [collapsed, setCollapsed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const { isLoading, hasPermission } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hooks$2f$admin$2f$useAuthorization$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAuthorization"])();
    const { logout } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f28$auth$292f$service$2f$auth$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAuth"])();
    const visibleGroups = isLoading ? menuGroups : menuGroups.map((group)=>({
            ...group,
            items: group.items.filter((item)=>!item.permission || hasPermission(item.permission))
        })).filter((group)=>group.items.length > 0);
    const isActive = (href)=>{
        if (href === "/admin") return pathname === "/admin";
        return pathname.startsWith(href);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].aside, {
        animate: {
            width: collapsed ? 72 : 260
        },
        transition: {
            duration: 0.3,
            ease: "easeInOut"
        },
        className: "h-dvh sticky top-0 bg-[#1a1a3e] flex flex-col overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between px-4 h-16 shrink-0 border-b border-white/10",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                        children: !collapsed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0
                            },
                            animate: {
                                opacity: 1
                            },
                            exit: {
                                opacity: 0
                            },
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-8 h-8 rounded-lg bg-secondary flex items-center justify-center",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-white font-bold text-sm",
                                        children: "B"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/admin/Sidebar.jsx",
                                        lineNumber: 190,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/app/components/admin/Sidebar.jsx",
                                    lineNumber: 189,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-white font-bold text-lg",
                                    children: "خوابینه"
                                }, void 0, false, {
                                    fileName: "[project]/app/components/admin/Sidebar.jsx",
                                    lineNumber: 192,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/admin/Sidebar.jsx",
                            lineNumber: 183,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/app/components/admin/Sidebar.jsx",
                        lineNumber: 181,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setCollapsed(!collapsed),
                        className: "p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors",
                        children: collapsed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                            size: 16
                        }, void 0, false, {
                            fileName: "[project]/app/components/admin/Sidebar.jsx",
                            lineNumber: 200,
                            columnNumber: 24
                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                            size: 16
                        }, void 0, false, {
                            fileName: "[project]/app/components/admin/Sidebar.jsx",
                            lineNumber: 200,
                            columnNumber: 52
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/app/components/admin/Sidebar.jsx",
                        lineNumber: 196,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/admin/Sidebar.jsx",
                lineNumber: 180,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "flex-1 overflow-y-auto px-2 py-4 space-y-6 scrollbar-thin",
                children: visibleGroups.map((group)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            !collapsed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "px-3 text-xs font-medium text-slate-500 uppercase tracking-wider mb-2",
                                children: group.title
                            }, void 0, false, {
                                fileName: "[project]/app/components/admin/Sidebar.jsx",
                                lineNumber: 208,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-0.5",
                                children: group.items.map((item)=>{
                                    const active = isActive(item.href);
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: item.href,
                                        className: `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-sm relative ${active ? "text-white bg-white/10" : "text-slate-400 hover:text-white hover:bg-white/5"}`,
                                        title: collapsed ? item.title : undefined,
                                        children: [
                                            active && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                layoutId: "activeTab",
                                                className: "absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-secondary rounded-full",
                                                transition: {
                                                    type: "spring",
                                                    stiffness: 300,
                                                    damping: 30
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/admin/Sidebar.jsx",
                                                lineNumber: 227,
                                                columnNumber: 23
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(item.icon, {
                                                size: 18,
                                                className: "shrink-0"
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/admin/Sidebar.jsx",
                                                lineNumber: 237,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            !collapsed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "truncate",
                                                children: item.title
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/admin/Sidebar.jsx",
                                                lineNumber: 239,
                                                columnNumber: 23
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, item.href, true, {
                                        fileName: "[project]/app/components/admin/Sidebar.jsx",
                                        lineNumber: 216,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0));
                                })
                            }, void 0, false, {
                                fileName: "[project]/app/components/admin/Sidebar.jsx",
                                lineNumber: 212,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, group.title, true, {
                        fileName: "[project]/app/components/admin/Sidebar.jsx",
                        lineNumber: 206,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/app/components/admin/Sidebar.jsx",
                lineNumber: 204,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "shrink-0 border-t border-white/10 p-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: ()=>logout(),
                    className: `flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-200 text-sm ${collapsed ? "justify-center" : ""}`,
                    title: "خروج",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                            size: 18,
                            className: "shrink-0"
                        }, void 0, false, {
                            fileName: "[project]/app/components/admin/Sidebar.jsx",
                            lineNumber: 257,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        !collapsed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "خروج به سایت"
                        }, void 0, false, {
                            fileName: "[project]/app/components/admin/Sidebar.jsx",
                            lineNumber: 258,
                            columnNumber: 26
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/components/admin/Sidebar.jsx",
                    lineNumber: 250,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/components/admin/Sidebar.jsx",
                lineNumber: 249,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/admin/Sidebar.jsx",
        lineNumber: 175,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = Sidebar;
}),
"[project]/app/components/admin/Header.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.mjs [app-ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bell.mjs [app-ssr] (ecmascript) <export default as Bell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-ssr] (ecmascript) <export default as Search>");
"use client";
;
;
;
const Header = ({ onMenuToggle })=>{
    const [showSearch, setShowSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between px-4 lg:px-6 h-16",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onMenuToggle,
                            className: "p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors lg:hidden",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                size: 20
                            }, void 0, false, {
                                fileName: "[project]/app/components/admin/Header.jsx",
                                lineNumber: 17,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/app/components/admin/Header.jsx",
                            lineNumber: 13,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hidden sm:flex items-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-lg font-semibold text-text-primary",
                                children: "پنل مدیریت"
                            }, void 0, false, {
                                fileName: "[project]/app/components/admin/Header.jsx",
                                lineNumber: 20,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/app/components/admin/Header.jsx",
                            lineNumber: 19,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/components/admin/Header.jsx",
                    lineNumber: 12,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setShowSearch(!showSearch),
                            className: "p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors lg:hidden",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/app/components/admin/Header.jsx",
                                lineNumber: 31,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/app/components/admin/Header.jsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors relative",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"], {
                                    size: 18
                                }, void 0, false, {
                                    fileName: "[project]/app/components/admin/Header.jsx",
                                    lineNumber: 34,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full"
                                }, void 0, false, {
                                    fileName: "[project]/app/components/admin/Header.jsx",
                                    lineNumber: 35,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/admin/Header.jsx",
                            lineNumber: 33,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2 pr-3 border-r border-slate-200 mr-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-medium text-primary",
                                        children: "مد"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/admin/Header.jsx",
                                        lineNumber: 39,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/app/components/admin/Header.jsx",
                                    lineNumber: 38,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "hidden sm:block",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm font-medium text-text-primary",
                                            children: "مدیر"
                                        }, void 0, false, {
                                            fileName: "[project]/app/components/admin/Header.jsx",
                                            lineNumber: 42,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs text-text-secondary",
                                            children: "admin@خوابینه.local"
                                        }, void 0, false, {
                                            fileName: "[project]/app/components/admin/Header.jsx",
                                            lineNumber: 43,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/components/admin/Header.jsx",
                                    lineNumber: 41,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/admin/Header.jsx",
                            lineNumber: 37,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/components/admin/Header.jsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/app/components/admin/Header.jsx",
            lineNumber: 11,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/app/components/admin/Header.jsx",
        lineNumber: 10,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = Header;
}),
"[project]/app/admin/layout.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$admin$2f$Sidebar$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/admin/Sidebar.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$admin$2f$Header$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/admin/Header.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f28$auth$292f$service$2f$auth$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/(auth)/service/auth.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
const AdminLayout = ({ children })=>{
    const [mobileSidebarOpen, setMobileSidebarOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const { isLoading, user } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f28$auth$292f$service$2f$auth$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAuth"])({
        middleware: "auth"
    });
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setMobileSidebarOpen(false);
    }, [
        pathname
    ]);
    if (isLoading, !user) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex min-h-dvh items-center justify-center animate-pulse text-text-secondary",
            children: "..."
        }, void 0, false, {
            fileName: "[project]/app/admin/layout.jsx",
            lineNumber: 22,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex min-h-dvh bg-slate-50 font-[Vazirmatn]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hidden lg:block",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$admin$2f$Sidebar$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                    fileName: "[project]/app/admin/layout.jsx",
                    lineNumber: 31,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/admin/layout.jsx",
                lineNumber: 30,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: mobileSidebarOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0
                            },
                            animate: {
                                opacity: 1
                            },
                            exit: {
                                opacity: 0
                            },
                            onClick: ()=>setMobileSidebarOpen(false),
                            className: "fixed inset-0 z-40 bg-black/50 lg:hidden"
                        }, void 0, false, {
                            fileName: "[project]/app/admin/layout.jsx",
                            lineNumber: 37,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                x: "100%"
                            },
                            animate: {
                                x: 0
                            },
                            exit: {
                                x: "100%"
                            },
                            transition: {
                                type: "spring",
                                stiffness: 300,
                                damping: 30
                            },
                            className: "fixed inset-y-0 right-0 z-50 lg:hidden",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$admin$2f$Sidebar$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                fileName: "[project]/app/admin/layout.jsx",
                                lineNumber: 51,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/app/admin/layout.jsx",
                            lineNumber: 44,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true)
            }, void 0, false, {
                fileName: "[project]/app/admin/layout.jsx",
                lineNumber: 34,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1 min-w-0 flex flex-col",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$admin$2f$Header$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        onMenuToggle: ()=>setMobileSidebarOpen(true)
                    }, void 0, false, {
                        fileName: "[project]/app/admin/layout.jsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 p-4 lg:p-6 overflow-auto",
                        children: children
                    }, void 0, false, {
                        fileName: "[project]/app/admin/layout.jsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/layout.jsx",
                lineNumber: 57,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Toaster"], {
                position: "top-center",
                toastOptions: {
                    duration: 3000,
                    style: {
                        fontFamily: "Vazirmatn, sans-serif",
                        direction: "rtl",
                        borderRadius: "16px",
                        padding: "12px 20px",
                        fontSize: "14px"
                    }
                }
            }, void 0, false, {
                fileName: "[project]/app/admin/layout.jsx",
                lineNumber: 62,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/layout.jsx",
        lineNumber: 29,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = AdminLayout;
}),
];

//# sourceMappingURL=app_15427qj._.js.map