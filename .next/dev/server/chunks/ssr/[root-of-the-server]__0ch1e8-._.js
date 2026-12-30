module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/app/favicon.ico (static in ecmascript, tag client)", ((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/favicon.2vob68tjqpejf.ico" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),
"[project]/app/favicon.ico.mjs { IMAGE => \"[project]/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/app/favicon.ico (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 256,
    height: 256
};
}),
"[project]/app/(main)/services.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getCategories",
    ()=>getCategories,
    "getCities",
    ()=>getCities,
    "getColors",
    ()=>getColors,
    "getCustomProduct",
    ()=>getCustomProduct,
    "getCustomProducts",
    ()=>getCustomProducts,
    "getFabrics",
    ()=>getFabrics,
    "getOrder",
    ()=>getOrder,
    "getOrders",
    ()=>getOrders,
    "getProduct",
    ()=>getProduct,
    "getProductFilters",
    ()=>getProductFilters,
    "getProducts",
    ()=>getProducts,
    "getSizes",
    ()=>getSizes,
    "getSliders",
    ()=>getSliders
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/fetchJson.js [app-rsc] (ecmascript)");
;
async function getProducts(params = '') {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`products${params ? `?${params}` : ''}`);
}
async function getProduct(slug) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`products/${slug}`);
}
async function getProductFilters() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])('products/filters');
}
async function getCategories() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])('categories');
}
async function getFabrics() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])('fabrics');
}
async function getColors() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])('colors');
}
async function getSizes() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])('sizes');
}
async function getCustomProducts() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])('custom-products');
}
async function getCustomProduct(slug) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`custom-products/${slug}`);
}
async function getOrders() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])('orders');
}
async function getOrder(id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`orders/${id}`);
}
async function getCities(stateId) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])(`cities${stateId ? `?state_id=${stateId}` : ''}`);
}
async function getSliders() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"])('home/sliders');
}
}),
"[project]/app/(main)/products/components/ProductDetails.jsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/app/(main)/products/components/ProductDetails.jsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/app/(main)/products/components/ProductDetails.jsx <module evaluation>", "default");
}),
"[project]/app/(main)/products/components/ProductDetails.jsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/app/(main)/products/components/ProductDetails.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/app/(main)/products/components/ProductDetails.jsx", "default");
}),
"[project]/app/(main)/products/components/ProductDetails.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f28$main$292f$products$2f$components$2f$ProductDetails$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/app/(main)/products/components/ProductDetails.jsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f28$main$292f$products$2f$components$2f$ProductDetails$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/app/(main)/products/components/ProductDetails.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f28$main$292f$products$2f$components$2f$ProductDetails$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/app/(main)/products/[...slug]/page.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f28$main$292f$services$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/(main)/services.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f28$main$292f$products$2f$components$2f$ProductDetails$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/(main)/products/components/ProductDetails.jsx [app-rsc] (ecmascript)");
;
const dynamic = "force-dynamic";
;
;
;
const page = async ({ params })=>{
    const { slug } = await params;
    const product = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f28$main$292f$services$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getProduct"])(slug[1]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "md:container",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f28$main$292f$products$2f$components$2f$ProductDetails$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
            product: product.data
        }, void 0, false, {
            fileName: "[project]/app/(main)/products/[...slug]/page.jsx",
            lineNumber: 11,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/app/(main)/products/[...slug]/page.jsx",
        lineNumber: 10,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = page;
}),
"[project]/app/(main)/products/[...slug]/page.jsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/(main)/products/[...slug]/page.jsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0ch1e8-._.js.map