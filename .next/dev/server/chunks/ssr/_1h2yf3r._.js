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
"[project]/app/admin/services/index.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"0001388c6a03c9cf9a8eb1b239c0e76a2df6ad9bb4":{"name":"getCategories"},"000726bcf1f44d6144f0942be0462a535da5cef8be":{"name":"getProducts"},"001646972fac2f7ec66dea5db09f381cb7eece08c0":{"name":"getCustomProducts"},"001c9cc0b899b3999560c052bf9ef35963bd251e2d":{"name":"getSettings"},"001eefb652b9c8ccc29911a9c864d006c0da188b8b":{"name":"getSliders"},"002d65f2721703ca4d49327eb102367af8d483bd82":{"name":"getUsers"},"003bc73321d38393cca25cf928b1bcc18243037f56":{"name":"getCalculationProfiles"},"00455b41661b69afd23d34ede824d5f3e8cc76b247":{"name":"getFabrics"},"0054ebeb84c4ce48881f30749f0afcb9370e04901d":{"name":"getSizes"},"0062e8501a87fbee7a54c9c1eabed583e7330bfa75":{"name":"getColors"},"0088babecaf2f3917c495bef3c1d66a247289056db":{"name":"getDiscounts"},"009e1880dad7b6ba26e9e697a7960f092afc30058a":{"name":"getCities"},"00afcd42e36bbcf1af70860847c97cb43abb371b17":{"name":"getCategoryValues"},"00b8aff9453ee7ed358e44e7115a14f2cdc7ea87fb":{"name":"getRoles"},"00f20a65237a522ef3cdc03bb2e566a3ea3986961a":{"name":"getAttributes"},"00f6c888e639cc91156e43dbb1586d5efcd5a662c4":{"name":"getPages"},"00ff458cf8d0c569dd0fd8f942204e15c29a740ba8":{"name":"getPermissions"},"40015bfbc053d14900a0deb8b32cf24179026dde0e":{"name":"getCategory"},"405faba6aa607a338a3ae2fe77bfa500958524e2b6":{"name":"getCategoryValue"},"4067f0ab8467221ff9db3084298a46938506b61997":{"name":"getAttribute"},"4081990e77899c5a159f2d44c4fa7f75b6711ffaa5":{"name":"getUser"},"408f1f67fc0fe417fac8ebbed1f32d63a601ff6fcf":{"name":"getProduct"},"409b296305dd32e582252d4909ef8f906ec071442f":{"name":"getFabric"},"40a1e9bc659cca63d80f5fada2ae4f8f50ae2b00b3":{"name":"getRole"},"40afa4c448f93b44d4098cb51b344c594b740a2f9b":{"name":"getColor"},"40c2bdcc08472da16a70ca5a17322e8d4650a74fa5":{"name":"getSize"},"40c45642a7f27ce4a87848670d5a386f04d8893ae8":{"name":"getDiscount"},"40cb1669220552ac1f9d851b170abe2d4cd8060f24":{"name":"getPage"},"40e9a72ceb509f824b0c7c572de0c17106bd8121d1":{"name":"getSlider"}},"app/admin/services/index.js",""] */ __turbopack_context__.s([
    "getAttribute",
    ()=>getAttribute,
    "getAttributes",
    ()=>getAttributes,
    "getCalculationProfiles",
    ()=>getCalculationProfiles,
    "getCategories",
    ()=>getCategories,
    "getCategory",
    ()=>getCategory,
    "getCategoryValue",
    ()=>getCategoryValue,
    "getCategoryValues",
    ()=>getCategoryValues,
    "getCities",
    ()=>getCities,
    "getColor",
    ()=>getColor,
    "getColors",
    ()=>getColors,
    "getCustomProducts",
    ()=>getCustomProducts,
    "getDiscount",
    ()=>getDiscount,
    "getDiscounts",
    ()=>getDiscounts,
    "getFabric",
    ()=>getFabric,
    "getFabrics",
    ()=>getFabrics,
    "getPage",
    ()=>getPage,
    "getPages",
    ()=>getPages,
    "getPermissions",
    ()=>getPermissions,
    "getProduct",
    ()=>getProduct,
    "getProducts",
    ()=>getProducts,
    "getRole",
    ()=>getRole,
    "getRoles",
    ()=>getRoles,
    "getSettings",
    ()=>getSettings,
    "getSize",
    ()=>getSize,
    "getSizes",
    ()=>getSizes,
    "getSlider",
    ()=>getSlider,
    "getSliders",
    ()=>getSliders,
    "getUser",
    ()=>getUser,
    "getUsers",
    ()=>getUsers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/fetchJson.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
async function getUser(id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/users/user/${id}`);
}
async function getUsers() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/users/user`);
}
async function getRoles() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/roles`);
}
async function getRole(id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/roles/${id}`);
}
async function getPermissions() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/permission`);
}
async function getSliders() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/content/slider`);
}
async function getSlider(id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/content/slider/${id}`);
}
async function getAttribute(id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/product/category-attribute/${id}`);
}
async function getAttributes() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/product/category-attribute`);
}
async function getCategories() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/product/category`);
}
async function getCategory(id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/product/category/${id}`);
}
async function getCategoryValues() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/product/category-value`);
}
async function getCategoryValue(id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/product/category-value/${id}`);
}
async function getPages() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/content/page`);
}
async function getPage(id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/content/page/${id}`);
}
async function getProducts() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/product/products`);
}
async function getProduct(id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/product/products/${id}`);
}
async function getFabrics() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/product/fabrics`);
}
async function getFabric(id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/product/fabrics/${id}`);
}
async function getColors() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/product/colors`);
}
async function getColor(id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/product/colors/${id}`);
}
async function getDiscounts() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/product/discounts`);
}
async function getDiscount(id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/product/discounts/${id}`);
}
async function getSizes() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/product/sizes`);
}
async function getSize(id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/product/sizes/${id}`);
}
async function getCities() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`cities`);
}
async function getSettings() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/setting`);
}
async function getCustomProducts() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/custom-products`);
}
async function getCalculationProfiles() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`admin/calculation-profiles`);
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getUser,
    getUsers,
    getRoles,
    getRole,
    getPermissions,
    getSliders,
    getSlider,
    getAttribute,
    getAttributes,
    getCategories,
    getCategory,
    getCategoryValues,
    getCategoryValue,
    getPages,
    getPage,
    getProducts,
    getProduct,
    getFabrics,
    getFabric,
    getColors,
    getColor,
    getDiscounts,
    getDiscount,
    getSizes,
    getSize,
    getCities,
    getSettings,
    getCustomProducts,
    getCalculationProfiles
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getUser, "4081990e77899c5a159f2d44c4fa7f75b6711ffaa5", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getUsers, "002d65f2721703ca4d49327eb102367af8d483bd82", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getRoles, "00b8aff9453ee7ed358e44e7115a14f2cdc7ea87fb", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getRole, "40a1e9bc659cca63d80f5fada2ae4f8f50ae2b00b3", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getPermissions, "00ff458cf8d0c569dd0fd8f942204e15c29a740ba8", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getSliders, "001eefb652b9c8ccc29911a9c864d006c0da188b8b", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getSlider, "40e9a72ceb509f824b0c7c572de0c17106bd8121d1", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getAttribute, "4067f0ab8467221ff9db3084298a46938506b61997", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getAttributes, "00f20a65237a522ef3cdc03bb2e566a3ea3986961a", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getCategories, "0001388c6a03c9cf9a8eb1b239c0e76a2df6ad9bb4", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getCategory, "40015bfbc053d14900a0deb8b32cf24179026dde0e", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getCategoryValues, "00afcd42e36bbcf1af70860847c97cb43abb371b17", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getCategoryValue, "405faba6aa607a338a3ae2fe77bfa500958524e2b6", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getPages, "00f6c888e639cc91156e43dbb1586d5efcd5a662c4", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getPage, "40cb1669220552ac1f9d851b170abe2d4cd8060f24", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getProducts, "000726bcf1f44d6144f0942be0462a535da5cef8be", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getProduct, "408f1f67fc0fe417fac8ebbed1f32d63a601ff6fcf", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getFabrics, "00455b41661b69afd23d34ede824d5f3e8cc76b247", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getFabric, "409b296305dd32e582252d4909ef8f906ec071442f", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getColors, "0062e8501a87fbee7a54c9c1eabed583e7330bfa75", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getColor, "40afa4c448f93b44d4098cb51b344c594b740a2f9b", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getDiscounts, "0088babecaf2f3917c495bef3c1d66a247289056db", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getDiscount, "40c45642a7f27ce4a87848670d5a386f04d8893ae8", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getSizes, "0054ebeb84c4ce48881f30749f0afcb9370e04901d", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getSize, "40c2bdcc08472da16a70ca5a17322e8d4650a74fa5", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getCities, "009e1880dad7b6ba26e9e697a7960f092afc30058a", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getSettings, "001c9cc0b899b3999560c052bf9ef35963bd251e2d", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getCustomProducts, "001646972fac2f7ec66dea5db09f381cb7eece08c0", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getCalculationProfiles, "003bc73321d38393cca25cf928b1bcc18243037f56", null);
}),
"[project]/.next-internal/server/app/admin/category-attribute/create/page/actions.js { ACTIONS_MODULE0 => \"[project]/app/admin/services/index.js [app-rsc] (ecmascript)\", ACTIONS_MODULE1 => \"[project]/app/lib/fetchJson.js [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/services/index.js [app-rsc] (ecmascript)");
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
"[project]/.next-internal/server/app/admin/category-attribute/create/page/actions.js { ACTIONS_MODULE0 => \"[project]/app/admin/services/index.js [app-rsc] (ecmascript)\", ACTIONS_MODULE1 => \"[project]/app/lib/fetchJson.js [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "0001388c6a03c9cf9a8eb1b239c0e76a2df6ad9bb4",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCategories"],
    "000726bcf1f44d6144f0942be0462a535da5cef8be",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getProducts"],
    "001646972fac2f7ec66dea5db09f381cb7eece08c0",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCustomProducts"],
    "001c9cc0b899b3999560c052bf9ef35963bd251e2d",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSettings"],
    "001eefb652b9c8ccc29911a9c864d006c0da188b8b",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSliders"],
    "002d65f2721703ca4d49327eb102367af8d483bd82",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getUsers"],
    "003bc73321d38393cca25cf928b1bcc18243037f56",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCalculationProfiles"],
    "00455b41661b69afd23d34ede824d5f3e8cc76b247",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getFabrics"],
    "0054ebeb84c4ce48881f30749f0afcb9370e04901d",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSizes"],
    "0062e8501a87fbee7a54c9c1eabed583e7330bfa75",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getColors"],
    "0088babecaf2f3917c495bef3c1d66a247289056db",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDiscounts"],
    "009e1880dad7b6ba26e9e697a7960f092afc30058a",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCities"],
    "00afcd42e36bbcf1af70860847c97cb43abb371b17",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCategoryValues"],
    "00b8aff9453ee7ed358e44e7115a14f2cdc7ea87fb",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRoles"],
    "00f20a65237a522ef3cdc03bb2e566a3ea3986961a",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAttributes"],
    "00f6c888e639cc91156e43dbb1586d5efcd5a662c4",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPages"],
    "00ff458cf8d0c569dd0fd8f942204e15c29a740ba8",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPermissions"],
    "40015bfbc053d14900a0deb8b32cf24179026dde0e",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCategory"],
    "405faba6aa607a338a3ae2fe77bfa500958524e2b6",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCategoryValue"],
    "4067f0ab8467221ff9db3084298a46938506b61997",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAttribute"],
    "4081990e77899c5a159f2d44c4fa7f75b6711ffaa5",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getUser"],
    "408f1f67fc0fe417fac8ebbed1f32d63a601ff6fcf",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getProduct"],
    "409b296305dd32e582252d4909ef8f906ec071442f",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getFabric"],
    "40a1e9bc659cca63d80f5fada2ae4f8f50ae2b00b3",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRole"],
    "40afa4c448f93b44d4098cb51b344c594b740a2f9b",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getColor"],
    "40c2bdcc08472da16a70ca5a17322e8d4650a74fa5",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSize"],
    "40c45642a7f27ce4a87848670d5a386f04d8893ae8",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDiscount"],
    "40cb1669220552ac1f9d851b170abe2d4cd8060f24",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPage"],
    "40e9a72ceb509f824b0c7c572de0c17106bd8121d1",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSlider"],
    "60a299a2f6fe0efca6cfced23c727d2fae50bd7383",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$admin$2f$category$2d$attribute$2f$create$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29222c$__ACTIONS_MODULE1__$3d3e$__$225b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.next-internal/server/app/admin/category-attribute/create/page/actions.js { ACTIONS_MODULE0 => "[project]/app/admin/services/index.js [app-rsc] (ecmascript)", ACTIONS_MODULE1 => "[project]/app/lib/fetchJson.js [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$services$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/services/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/fetchJson.js [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=_1h2yf3r._.js.map