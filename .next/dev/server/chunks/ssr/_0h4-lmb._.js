module.exports = [
"[project]/app/lib/fetchJson.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"60a299a2f6fe0efca6cfced23c727d2fae50bd7383":{"name":"fetchJson"}},"app/lib/fetchJson.js",""] */ __turbopack_context__.s([
    "fetchJson",
    ()=>fetchJson
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
async function fetchJson(url, init = {}) {
    const cookieStore = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
    const cookieHeader = cookieStore.toString();
    const xsrfToken = cookieStore.get("XSRF-TOKEN")?.value;
    const frontendUrl = ("TURBOPACK compile-time value", "https://khabine.ir") || "http://localhost:3000";
    try {
        const res = await fetch(`${("TURBOPACK compile-time value", "https://api.khabine.ir")}/api/${url}`, {
            method: "GET",
            cache: "no-store",
            ...init,
            headers: {
                Accept: "application/json",
                ...cookieHeader && {
                    Cookie: cookieHeader
                },
                ...xsrfToken && {
                    "X-XSRF-TOKEN": xsrfToken
                },
                Origin: frontendUrl,
                Referer: frontendUrl,
                ...init.headers
            }
        });
        const data = await res.json().catch(()=>null);
        if (!res.ok) {
            console.log("backend rejected:", res.status, data);
            throw new Error(data?.message || data?.error || `Request failed with status ${res.status}`);
        }
        return data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    fetchJson
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(fetchJson, "60a299a2f6fe0efca6cfced23c727d2fae50bd7383", null);
}),
"[project]/app/services/index.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"0058ad1c4a9d7fa04dab4c39ed04d41074a0036b42":{"name":"getHistory"},"0065c36ace604438b6b1fa0dd3dd0434b39bd80379":{"name":"getCities"},"006793da6cb11d2589b714b4b75b276dbc3343fad9":{"name":"getCategories"},"00a262773234d4c5876e49a485f069b9aac59f6687":{"name":"getFabrics"},"00be82dd9bb5a2c16e8a5ac2f20c81b9db00f98b08":{"name":"getMe"},"00ca56470f6324702ec265c5cef7beb6280a0ff5ee":{"name":"getCustomProducts"},"00d42e007ad1d843b4f2dc486acdfe8e6cba596a8d":{"name":"getWishlist"},"00df42ab4c0d3105fe6b3b97e7fbaa013cdbd0d222":{"name":"getWishlistIds"},"00eaa140de7927ac43e7201c04c5613310ba83cbab":{"name":"getProducts"},"00f4d5e1db68161a8326dd1f96d647fa5e37a4c161":{"name":"getAddresses"},"00f611e20b8fa72920ec61b06093fe599a65c2d7cf":{"name":"getPages"},"00ff202ed59e2fcaaa30e73762cd936c0a2f3939d6":{"name":"getSliders"},"40721b16ec869b6af312e6e47b2553fd99adebc4c4":{"name":"getProduct"},"408abe3f04f61dc66a23c3754a9dc4a8426eeb678a":{"name":"getCity"},"40c705605756b5d0950b9e8f26e9cba9ab6de00cf6":{"name":"getAddress"}},"app/services/index.js",""] */ __turbopack_context__.s([
    "getAddress",
    ()=>getAddress,
    "getAddresses",
    ()=>getAddresses,
    "getCategories",
    ()=>getCategories,
    "getCities",
    ()=>getCities,
    "getCity",
    ()=>getCity,
    "getCustomProducts",
    ()=>getCustomProducts,
    "getFabrics",
    ()=>getFabrics,
    "getHistory",
    ()=>getHistory,
    "getMe",
    ()=>getMe,
    "getPages",
    ()=>getPages,
    "getProduct",
    ()=>getProduct,
    "getProducts",
    ()=>getProducts,
    "getSliders",
    ()=>getSliders,
    "getWishlist",
    ()=>getWishlist,
    "getWishlistIds",
    ()=>getWishlistIds
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/fetchJson.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
async function getMe() {
    const res = await fetch(`${("TURBOPACK compile-time value", "https://api.khabine.ir")}/api/me`, {
        method: "GET",
        headers: {
            Accept: "application/json"
        },
        cache: "no-store"
    });
    const data = await res.json().catch(()=>null);
    if (!res.ok) {
        console.error(data?.message || data?.error || `Request failed with status ${res.status}`);
    }
    return data;
}
async function getProducts() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])("products");
}
async function getProduct(id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`products/${id}`);
}
async function getPages() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])("pages");
}
async function getCities() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])("cities");
}
async function getCity(id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`cities/${id}`);
}
async function getSliders() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])("sliders");
}
async function getCategories() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])("categories");
}
async function getFabrics() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])("fabrics");
}
async function getWishlistIds() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])("favorite/ids");
}
async function getWishlist() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])("favorite");
}
async function getCustomProducts() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])("custom-products");
}
async function getHistory() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])("panel/history");
}
async function getAddresses() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])("panel/addresses");
}
async function getAddress(id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`panel/addresses/${id}`);
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getMe,
    getProducts,
    getProduct,
    getPages,
    getCities,
    getCity,
    getSliders,
    getCategories,
    getFabrics,
    getWishlistIds,
    getWishlist,
    getCustomProducts,
    getHistory,
    getAddresses,
    getAddress
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getMe, "00be82dd9bb5a2c16e8a5ac2f20c81b9db00f98b08", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getProducts, "00eaa140de7927ac43e7201c04c5613310ba83cbab", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getProduct, "40721b16ec869b6af312e6e47b2553fd99adebc4c4", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getPages, "00f611e20b8fa72920ec61b06093fe599a65c2d7cf", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getCities, "0065c36ace604438b6b1fa0dd3dd0434b39bd80379", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getCity, "408abe3f04f61dc66a23c3754a9dc4a8426eeb678a", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getSliders, "00ff202ed59e2fcaaa30e73762cd936c0a2f3939d6", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getCategories, "006793da6cb11d2589b714b4b75b276dbc3343fad9", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getFabrics, "00a262773234d4c5876e49a485f069b9aac59f6687", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getWishlistIds, "00df42ab4c0d3105fe6b3b97e7fbaa013cdbd0d222", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getWishlist, "00d42e007ad1d843b4f2dc486acdfe8e6cba596a8d", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getCustomProducts, "00ca56470f6324702ec265c5cef7beb6280a0ff5ee", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getHistory, "0058ad1c4a9d7fa04dab4c39ed04d41074a0036b42", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getAddresses, "00f4d5e1db68161a8326dd1f96d647fa5e37a4c161", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getAddress, "40c705605756b5d0950b9e8f26e9cba9ab6de00cf6", null);
}),
"[project]/.next-internal/server/app/dashboard/wishlist/page/actions.js { ACTIONS_MODULE0 => \"[project]/app/services/index.js [app-rsc] (ecmascript)\", ACTIONS_MODULE1 => \"[project]/app/lib/fetchJson.js [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/services/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/fetchJson.js [app-rsc] (ecmascript)");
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
"[project]/.next-internal/server/app/dashboard/wishlist/page/actions.js { ACTIONS_MODULE0 => \"[project]/app/services/index.js [app-rsc] (ecmascript)\", ACTIONS_MODULE1 => \"[project]/app/lib/fetchJson.js [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "0058ad1c4a9d7fa04dab4c39ed04d41074a0036b42",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getHistory"],
    "0065c36ace604438b6b1fa0dd3dd0434b39bd80379",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCities"],
    "006793da6cb11d2589b714b4b75b276dbc3343fad9",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCategories"],
    "00a262773234d4c5876e49a485f069b9aac59f6687",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getFabrics"],
    "00be82dd9bb5a2c16e8a5ac2f20c81b9db00f98b08",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMe"],
    "00ca56470f6324702ec265c5cef7beb6280a0ff5ee",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCustomProducts"],
    "00d42e007ad1d843b4f2dc486acdfe8e6cba596a8d",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getWishlist"],
    "00df42ab4c0d3105fe6b3b97e7fbaa013cdbd0d222",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getWishlistIds"],
    "00eaa140de7927ac43e7201c04c5613310ba83cbab",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getProducts"],
    "00f4d5e1db68161a8326dd1f96d647fa5e37a4c161",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAddresses"],
    "00f611e20b8fa72920ec61b06093fe599a65c2d7cf",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPages"],
    "00ff202ed59e2fcaaa30e73762cd936c0a2f3939d6",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSliders"],
    "40721b16ec869b6af312e6e47b2553fd99adebc4c4",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getProduct"],
    "408abe3f04f61dc66a23c3754a9dc4a8426eeb678a",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCity"],
    "40c705605756b5d0950b9e8f26e9cba9ab6de00cf6",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAddress"],
    "60a299a2f6fe0efca6cfced23c727d2fae50bd7383",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$dashboard$2f$wishlist$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$app$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29222c$__ACTIONS_MODULE1__$3d3e$__$225b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.next-internal/server/app/dashboard/wishlist/page/actions.js { ACTIONS_MODULE0 => "[project]/app/services/index.js [app-rsc] (ecmascript)", ACTIONS_MODULE1 => "[project]/app/lib/fetchJson.js [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/services/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/fetchJson.js [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=_0h4-lmb._.js.map