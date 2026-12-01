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
"[project]/.next-internal/server/app/dashboard/orders/page/actions.js { ACTIONS_MODULE0 => \"[project]/app/lib/fetchJson.js [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/fetchJson.js [app-rsc] (ecmascript)");
;
}),
"[project]/.next-internal/server/app/dashboard/orders/page/actions.js { ACTIONS_MODULE0 => \"[project]/app/lib/fetchJson.js [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "60a299a2f6fe0efca6cfced23c727d2fae50bd7383",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchJson"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$dashboard$2f$orders$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.next-internal/server/app/dashboard/orders/page/actions.js { ACTIONS_MODULE0 => "[project]/app/lib/fetchJson.js [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$fetchJson$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/fetchJson.js [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=_1u7iilt._.js.map