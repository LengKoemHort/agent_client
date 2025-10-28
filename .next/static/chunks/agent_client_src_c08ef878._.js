(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/agent_client/src/app/(main)/_chatbot/(components)/Pignation.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Pignation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function Pignation(param) {
    let { currentPage, hasNextPage, hasPreviousPage, onPageChange } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex space-x-2 justify-center my-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                disabled: !hasPreviousPage,
                className: "px-4 rounded-full bg-gray-300 dark:bg-gray-400 ".concat(hasPreviousPage ? "hover:bg-gray-400 dark:hover:bg-gray-500" : "opacity-50 cursor-not-allowed"),
                onClick: ()=>{
                    if (hasPreviousPage) onPageChange(currentPage - 1);
                },
                children: "Previous"
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/Pignation.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "px-4 py-2 font-semibold",
                children: currentPage
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/Pignation.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                disabled: !hasNextPage,
                className: "px-4 rounded-full bg-gray-300 dark:bg-gray-400 ".concat(hasNextPage ? "hover:bg-gray-400 dark:hover:bg-gray-500" : "opacity-50 cursor-not-allowed"),
                onClick: ()=>{
                    if (hasNextPage) onPageChange(currentPage + 1);
                },
                children: "Next"
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/Pignation.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/Pignation.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_c = Pignation;
var _c;
__turbopack_context__.k.register(_c, "Pignation");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/app/(main)/_document-management/(components)/loading.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Loading
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function Loading(param) {
    let { isVectorProcessed } = param;
    // const [loading, setLoading] = useState(true);
    // useEffect(() => {
    //   const timer = setTimeout(() => setLoading(false), 20200);
    //   return () => clearTimeout(timer);
    // }, []);
    // if (!loading) return null;
    if (isVectorProcessed) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col items-center justify-center",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "badge badge-soft badge-success px-2",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "tooltip",
                "data-tip": "Document is ready to ask question",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "",
                    children: "Ready"
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/loading.tsx",
                    lineNumber: 21,
                    columnNumber: 13
                }, this)
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/loading.tsx",
                lineNumber: 20,
                columnNumber: 11
            }, this)
        }, void 0, false, {
            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/loading.tsx",
            lineNumber: 19,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/loading.tsx",
        lineNumber: 18,
        columnNumber: 7
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col items-center justify-center",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col items-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "badge badge-soft badge-error px-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "tooltip",
                    "data-tip": "Document is processing in the server.",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "",
                        children: "Processing"
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/loading.tsx",
                        lineNumber: 35,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/loading.tsx",
                    lineNumber: 31,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/loading.tsx",
                lineNumber: 30,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/loading.tsx",
            lineNumber: 29,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/loading.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
_c = Loading;
var _c;
__turbopack_context__.k.register(_c, "Loading");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/types/document-type.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "departmentShortMap",
    ()=>departmentShortMap
]);
const departmentShortMap = {
    "Human Resources": "HR",
    Finance: "Finance",
    Marketing: "Marketing",
    Legal: "Legal",
    Sales: "Sales",
    "Information Technology": "IT"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/services/documents/document.service.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getAllDocuments",
    ()=>getAllDocuments,
    "getDocumentDetail",
    ()=>getDocumentDetail,
    "getDocumentsByPage",
    ()=>getDocumentsByPage,
    "getInactiveDocumentsByPage",
    ()=>getInactiveDocumentsByPage,
    "getUserProfile",
    ()=>getUserProfile,
    "restoreDocument",
    ()=>restoreDocument,
    "softDeleteDocument",
    ()=>softDeleteDocument,
    "softDeleteDocumentActive",
    ()=>softDeleteDocumentActive,
    "updateDocument",
    ()=>updateDocument,
    "updateDocumentById",
    ()=>updateDocumentById,
    "updateDocumentVersion",
    ()=>updateDocumentVersion,
    "uploadDocument",
    ()=>uploadDocument,
    "uploadDocumentNewVersion",
    ()=>uploadDocumentNewVersion,
    "viewDocument",
    ()=>viewDocument,
    "viewDocumentDownloadPrivilege",
    ()=>viewDocumentDownloadPrivilege
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/lib/axios.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$types$2f$document$2d$type$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/types/document-type.tsx [app-client] (ecmascript)");
;
;
const getUserProfile = async ()=>{
    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("/whoami/");
    console.log("whoami: " + JSON.stringify(res.data));
    return res.data;
};
async function getAllDocuments() {
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("/api/documents/list/");
        const docs = res.data.body.results;
        // map dept name to shortcut
        const normalizedDocs = docs.map((doc)=>({
                ...doc,
                department: __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$types$2f$document$2d$type$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["departmentShortMap"][doc.department] || doc.department
            }));
        // console.log("documents: " + JSON.stringify(normalizedDocs));
        return normalizedDocs;
    } catch (error) {
        console.error("Error fetching documents:", error);
        return [];
    }
}
async function getDocumentDetail(document_id) {
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("/api/documents/".concat(document_id, "/"));
        const docs = res.data.body;
        // console.log("docs: " + JSON.stringify(docs));
        return docs;
    } catch (error) {
        console.error("Error fetching documents:", error);
        return [];
    }
}
async function softDeleteDocument(document_id) {
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].delete("/api/documents/".concat(document_id, "/delete/"));
        console.log("delete Document: " + JSON.stringify(res));
        window.location.reload();
    } catch (error) {
        console.log("error delete Document", error);
    }
}
async function softDeleteDocumentActive(document_id) {
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].delete("/api/documents/".concat(document_id, "/delete/"));
    } catch (error) {
        console.log("error delete Document", error);
    }
}
async function uploadDocument(document) {
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/api/documents/upload/", document);
        console.log("Uploaded Document: " + JSON.stringify(res));
        return res.data;
    } catch (error) {
        console.log("error uploading Document", error);
        throw error;
    }
}
async function updateDocument(document, id) {
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/api/documents/".concat(id, "/upload-version/"), document);
        console.log("Updated Document: " + JSON.stringify(res));
        return res.data;
    } catch (error) {
        console.log("error updating Document", error);
        throw error;
    }
}
async function getDocumentsByPage(page) {
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("/api/documents/list/?page=".concat(page));
        const { results, next, previous } = res.data.body;
        // short form
        const normalizedDocs = results.map((doc)=>({
                ...doc,
                department: __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$types$2f$document$2d$type$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["departmentShortMap"][doc.department] || doc.department
            }));
        const hasNextPage = next !== null;
        const hasPreviousPage = previous !== null;
        return {
            documents: normalizedDocs,
            hasNextPage,
            hasPreviousPage
        };
    } catch (error) {
        console.error("Error fetching paginated documents:", error);
        return {
            documents: [],
            hasNextPage: false,
            hasPreviousPage: false
        };
    }
}
async function viewDocument(documentId) {
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("/api/documents/".concat(documentId, "/download/"), {
            responseType: "blob"
        });
        const buffer = await response.data.arrayBuffer();
        const uint8Array = new Uint8Array(buffer);
        return uint8Array;
    } catch (error) {
        console.error("rrror viewing document:", error);
    }
}
async function viewDocumentDownloadPrivilege(documentId) {
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("/api/documents/".concat(documentId, "/download/"), {
            responseType: "blob"
        });
        const url = URL.createObjectURL(response.data);
        window.open(url, "_tab");
    } catch (error) {
        console.error("rrror viewing document:", error);
    }
}
async function updateDocumentById(document_id) {
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].patch("/api/documents/".concat(document_id, "/update"));
    } catch (error) {
        console.log("error updating document");
    }
}
async function uploadDocumentNewVersion(document, document_id) {
    try {
        for (let [key, value] of document.entries()){
            console.log("".concat(key, ":"), value);
        }
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/api/documents/".concat(document_id, "/upload-version/"), document);
        console.log("Updated Document x: " + JSON.stringify(res));
        return res.data;
    } catch (error) {
        console.log("error updating Document", error);
        throw error;
    }
}
async function updateDocumentVersion(document, document_id) {
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].patch("/api/documents/".concat(document_id, "/update-version/"), document);
        console.log("Updated Document Version of Specific Version" + JSON.stringify(res.data.body));
        return res.data;
    } catch (error) {
        console.log("error updating Document", error);
        throw error;
    }
}
async function getInactiveDocumentsByPage(page) {
    const pageSize = 10;
    const currentPage = page;
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("/api/documents/list/?is_active=false&page_size=".concat(pageSize, "&page=").concat(currentPage));
        const { results, count, next, previous } = res.data.body;
        const normalizedDocs = results.map((doc)=>({
                ...doc,
                department: __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$types$2f$document$2d$type$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["departmentShortMap"][doc.department] || doc.department
            }));
        const hasNextPage = next !== null;
        const hasPreviousPage = previous !== null;
        return {
            documents: normalizedDocs,
            hasNextPage,
            hasPreviousPage,
            total: count,
            currentPage: page,
            totalPages: Math.ceil(count / pageSize)
        };
    } catch (error) {
        console.error("Error fetching inactive documents:", error);
        return {
            documents: [],
            hasNextPage: false,
            hasPreviousPage: false,
            total: 0,
            currentPage: page,
            totalPages: 0
        };
    }
}
async function restoreDocument(document_id) {
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/api/documents/".concat(document_id, "/restore/"));
        window.location.reload();
    } catch (error) {
        console.log("error restoring document", error);
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PDFModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$react$2d$pdf$2f$dist$2f$Document$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Document$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/react-pdf/dist/Document.js [app-client] (ecmascript) <export default as Document>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$react$2d$pdf$2f$dist$2f$Page$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Page$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/react-pdf/dist/Page.js [app-client] (ecmascript) <export default as Page>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$pdfjs$2d$dist$2f$build$2f$pdf$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__pdfjs$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/pdfjs-dist/build/pdf.mjs [app-client] (ecmascript) <export * as pdfjs>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/services/documents/document.service.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpenText$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/book-open-text.js [app-client] (ecmascript) <export default as BookOpenText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevrons$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronsDown$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/chevrons-down.js [app-client] (ecmascript) <export default as ChevronsDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
const __TURBOPACK__import$2e$meta__ = {
    get url () {
        return `file://${__turbopack_context__.P("agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx")}`;
    }
};
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
// Configure PDF.js worker
__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$pdfjs$2d$dist$2f$build$2f$pdf$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__pdfjs$3e$__["pdfjs"].GlobalWorkerOptions.workerSrc = new __turbopack_context__.U(__turbopack_context__.r("[project]/agent_client/node_modules/pdfjs-dist/build/pdf.worker.min.mjs (static in ecmascript)")).toString();
function PDFModal(param) {
    let { isOpen, onClose, documentId } = param;
    _s();
    const [numPages, setNumPages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [pdfData, setPdfData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [pageWidth, setPageWidth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("object" !== "undefined" && window.innerWidth <= 1024 ? window.innerWidth - 10 : 800);
    const [pageNumber, setPageNumber] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [scrollMode, setScrollMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Memoized copy of PDF data to avoid unnecessary reloads & DataCloneError
    const fileProp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PDFModal.useMemo[fileProp]": ()=>{
            if (!pdfData) return null;
            return {
                data: new Uint8Array(pdfData)
            };
        }
    }["PDFModal.useMemo[fileProp]"], [
        pdfData
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PDFModal.useEffect": ()=>{
            if (isOpen) {
                document.body.style.overflow = "hidden";
            } else {
                document.body.style.overflow = "";
            }
            return ({
                "PDFModal.useEffect": ()=>{
                    document.body.style.overflow = "";
                }
            })["PDFModal.useEffect"];
        }
    }["PDFModal.useEffect"], [
        isOpen
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PDFModal.useEffect": ()=>{
            const updateWidth = {
                "PDFModal.useEffect.updateWidth": ()=>{
                    if (window.innerWidth > 1024) {
                        setPageWidth(800);
                    } else {
                        setPageWidth(window.innerWidth - 10); // small padding
                    }
                }
            }["PDFModal.useEffect.updateWidth"];
            updateWidth(); // run on mount
            window.addEventListener("resize", updateWidth);
            return ({
                "PDFModal.useEffect": ()=>window.removeEventListener("resize", updateWidth)
            })["PDFModal.useEffect"];
        }
    }["PDFModal.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PDFModal.useEffect": ()=>{
            if (isOpen) {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["viewDocument"])(documentId).then({
                    "PDFModal.useEffect": (data)=>{
                        if (data) {
                            setPdfData(new Uint8Array(data));
                            setNumPages(0);
                        } else {
                            setPdfData(null);
                        }
                    }
                }["PDFModal.useEffect"]).catch({
                    "PDFModal.useEffect": ()=>setPdfData(null)
                }["PDFModal.useEffect"]);
            }
        }
    }["PDFModal.useEffect"], [
        isOpen,
        documentId
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PDFModal.useEffect": ()=>{
            if (!isOpen) {
                setPdfData(null);
                setNumPages(0);
            }
        }
    }["PDFModal.useEffect"], [
        isOpen
    ]);
    if (!isOpen) return null;
    const handleBackdropClick = (e)=>{
        if (e.target === e.currentTarget) {
            onClose();
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onClick: handleBackdropClick,
        className: "fixed inset-0 z-50 flex items-center justify-center bg-black m-0 w-screen",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "z-10 btn btn-ghost btn-circle btn-sm bg-black text-white absolute top-1 right-1",
                onClick: ()=>{
                    onClose();
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {}, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                    lineNumber: 108,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                lineNumber: 102,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "z-10 flex justify-center items-center px-2 pt-1 pb-0.5 absolute top-1/2 right-1 bg-gray-900 rounded-md",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: ()=>setScrollMode((prev)=>!prev),
                    children: scrollMode ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevrons$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronsDown$3e$__["ChevronsDown"], {}, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                        lineNumber: 113,
                        columnNumber: 25
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpenText$3e$__["BookOpenText"], {}, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                        lineNumber: 113,
                        columnNumber: 44
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                    lineNumber: 112,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                lineNumber: 111,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white rounded shadow-lg w-fit max-w-5xl h-[100%] overflow-auto",
                children: [
                    pdfData ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$react$2d$pdf$2f$dist$2f$Document$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Document$3e$__["Document"], {
                        file: fileProp,
                        onLoadSuccess: (param)=>{
                            let { numPages } = param;
                            return setNumPages(numPages);
                        },
                        loading: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "Loading PDF..."
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                            lineNumber: 123,
                            columnNumber: 22
                        }, void 0),
                        noData: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "No PDF data available"
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                            lineNumber: 124,
                            columnNumber: 21
                        }, void 0),
                        error: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "Failed to load PDF"
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                            lineNumber: 125,
                            columnNumber: 20
                        }, void 0),
                        children: scrollMode ? Array.from(new Array(numPages), (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$react$2d$pdf$2f$dist$2f$Page$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Page$3e$__["Page"], {
                                pageNumber: i + 1,
                                renderAnnotationLayer: false,
                                renderTextLayer: false,
                                width: pageWidth
                            }, "page_".concat(i + 1), false, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                                lineNumber: 129,
                                columnNumber: 17
                            }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$react$2d$pdf$2f$dist$2f$Page$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Page$3e$__["Page"], {
                            pageNumber: pageNumber,
                            renderAnnotationLayer: false,
                            renderTextLayer: false,
                            width: pageWidth
                        }, "page_".concat(pageNumber), false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                            lineNumber: 138,
                            columnNumber: 15
                        }, this)
                    }, documentId + (pdfData ? pdfData.byteLength : 0), false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                        lineNumber: 119,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Loading PDF..."
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                        lineNumber: 148,
                        columnNumber: 11
                    }, this),
                    !scrollMode && numPages > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-between items-center p-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "btn btn-sm",
                                onClick: ()=>setPageNumber((p)=>Math.max(p - 1, 1)),
                                disabled: pageNumber <= 1,
                                children: "Prev"
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                                lineNumber: 153,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-black",
                                children: [
                                    "Page ",
                                    pageNumber,
                                    " of ",
                                    numPages
                                ]
                            }, void 0, true, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                                lineNumber: 160,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "btn btn-sm",
                                onClick: ()=>setPageNumber((p)=>Math.min(p + 1, numPages)),
                                disabled: pageNumber >= numPages,
                                children: "Next"
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                                lineNumber: 163,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                        lineNumber: 152,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                lineNumber: 117,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
        lineNumber: 98,
        columnNumber: 5
    }, this);
}
_s(PDFModal, "kjCCeYT1hi5z0C9QIRveMyea+Tw=");
_c = PDFModal;
var _c;
__turbopack_context__.k.register(_c, "PDFModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/components/mobile/mobile-document-card.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MobileDocumentCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$loading$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/(components)/loading.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$pdf$2d$modal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function MobileDocumentCard(param) {
    let { id, title, code, onOptionsClick, disableViewFile, isVectorProcessed } = param;
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex gap-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between ml-4 p-3 bg-base-100 rounded shadow w-full max-w-[calc(100%-2rem)]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>{
                                    setOpen(true);
                                },
                                className: "hover:cursor-pointer",
                                disabled: disableViewFile,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    src: "/pdf-logo.png",
                                    alt: "PDF",
                                    width: 24,
                                    height: 32,
                                    sizes: "auto"
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/components/mobile/mobile-document-card.tsx",
                                    lineNumber: 36,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/components/mobile/mobile-document-card.tsx",
                                lineNumber: 29,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-medium",
                                        children: title
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/components/mobile/mobile-document-card.tsx",
                                        lineNumber: 45,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-gray-500",
                                        children: code
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/components/mobile/mobile-document-card.tsx",
                                        lineNumber: 46,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/agent_client/src/components/mobile/mobile-document-card.tsx",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/agent_client/src/components/mobile/mobile-document-card.tsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onOptionsClick,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-xl",
                            children: "⋮"
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-card.tsx",
                            lineNumber: 50,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/components/mobile/mobile-document-card.tsx",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$pdf$2d$modal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        isOpen: open,
                        onClose: ()=>setOpen(false),
                        documentId: id
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/components/mobile/mobile-document-card.tsx",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/agent_client/src/components/mobile/mobile-document-card.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$loading$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                isVectorProcessed: isVectorProcessed
            }, void 0, false, {
                fileName: "[project]/agent_client/src/components/mobile/mobile-document-card.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/agent_client/src/components/mobile/mobile-document-card.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
_s(MobileDocumentCard, "xG1TONbKtDWtdOTrXaTAsNhPg/Q=");
_c = MobileDocumentCard;
var _c;
__turbopack_context__.k.register(_c, "MobileDocumentCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/components/mobile/mobile-document-detail.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MobileDocumentDetail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/image.js [app-client] (ecmascript)");
"use client";
;
;
function MobileDocumentDetail(param) {
    let { isOpen, document, onClose } = param;
    if (!isOpen || !document) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50 flex items-center justify-center bg-black/30",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-base-100 rounded-xl max-w-sm w-full shadow-lg animate-fade-in",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex justify-between items-center bg-primary py-2 px-4 rounded-t-xl",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {}, void 0, false, {
                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                            lineNumber: 23,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-lg font-semibold text-base-content",
                            children: "Document Detail"
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                            lineNumber: 24,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onClose,
                            className: "text-base-content font-bold",
                            children: "X"
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                    lineNumber: 22,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-6 space-y-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-[1fr_2fr_4fr] space-y-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    className: "rounded-sm",
                                    src: "/pdf-logo.png",
                                    alt: "PDF",
                                    sizes: "auto",
                                    height: 42,
                                    width: 28
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                                    lineNumber: 35,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-rows-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-primary",
                                            children: "Title:"
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                                            lineNumber: 45,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-primary mt-0.5",
                                            children: "Version:"
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                                            lineNumber: 46,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                                    lineNumber: 44,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-rows-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: document.title
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                                            lineNumber: 50,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "w-fit text-center self-center text-xs text-base-content bg-red-600 px-2 rounded-xl mb-1",
                                            children: [
                                                "v",
                                                document.version
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                                            lineNumber: 51,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                                    lineNumber: 49,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                            lineNumber: 34,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-[3fr_4fr]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-rows-3 space-y-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-semibold text-primary",
                                            children: "DocType:"
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                                            lineNumber: 60,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-semibold text-primary",
                                            children: "Department:"
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                                            lineNumber: 61,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-semibold text-primary",
                                            children: "Issued Date:"
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                                            lineNumber: 62,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                                    lineNumber: 59,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-rows-3 space-y-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: document.document_type
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                                            lineNumber: 66,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: document.department
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                                            lineNumber: 67,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: new Date(document.published_date).toLocaleDateString("en-GB", {
                                                day: "2-digit",
                                                month: "long",
                                                year: "numeric"
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                                            lineNumber: 68,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                                    lineNumber: 65,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                            lineNumber: 58,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
                    lineNumber: 32,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
            lineNumber: 21,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/agent_client/src/components/mobile/mobile-document-detail.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_c = MobileDocumentDetail;
var _c;
__turbopack_context__.k.register(_c, "MobileDocumentDetail");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/app/(main)/_document-management/(components)/drop-down.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SelectDropdown
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function SelectDropdown(param) {
    let { options, onValueChange, value, placeholder, className } = param;
    var _options_find;
    _s();
    const dropdownRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const selectedLabel = value === "all" ? "All Departments" : ((_options_find = options.find((opt)=>opt.value === value)) === null || _options_find === void 0 ? void 0 : _options_find.label) || placeholder;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SelectDropdown.useEffect": ()=>{
            function handleClickOutside(event) {
                if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                    dropdownRef.current.removeAttribute("open");
                }
            }
            document.addEventListener("mousedown", handleClickOutside);
            return ({
                "SelectDropdown.useEffect": ()=>{
                    document.removeEventListener("mousedown", handleClickOutside);
                }
            })["SelectDropdown.useEffect"];
        }
    }["SelectDropdown.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
        className: "dropdown ".concat(className),
        ref: dropdownRef,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                className: "btn border-0 bg-base-100 font-normal text-base-content/50 w-full rounded-md drop-shadow-xs flex items-center justify-between",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: selectedLabel
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/drop-down.tsx",
                    lineNumber: 49,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/drop-down.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "menu dropdown-content bg-base-100 text-base-content rounded-box z-10 p-2 shadow-sm",
                children: options.map((option, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            onClick: ()=>{
                                var _dropdownRef_current;
                                onValueChange === null || onValueChange === void 0 ? void 0 : onValueChange(option.value);
                                (_dropdownRef_current = dropdownRef.current) === null || _dropdownRef_current === void 0 ? void 0 : _dropdownRef_current.removeAttribute("open");
                            },
                            children: option.label
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/drop-down.tsx",
                            lineNumber: 54,
                            columnNumber: 13
                        }, this)
                    }, "".concat(index), false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/drop-down.tsx",
                        lineNumber: 53,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/drop-down.tsx",
                lineNumber: 51,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/drop-down.tsx",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
_s(SelectDropdown, "lBksDI189chlgqHe47LAOFZSkUw=");
_c = SelectDropdown;
var _c;
__turbopack_context__.k.register(_c, "SelectDropdown");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn() {
    for(var _len = arguments.length, inputs = new Array(_len), _key = 0; _key < _len; _key++){
        inputs[_key] = arguments[_key];
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/components/ui/button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/@radix-ui/react-slot/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
            destructive: "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
            outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
            secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
            link: "text-primary underline-offset-4 hover:underline"
        },
        size: {
            default: "h-9 px-4 py-2 has-[>svg]:px-3",
            sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
            lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
            icon: "size-9"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
});
function Button(param) {
    let { className, variant, size, asChild = false, ...props } = param;
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Slot"] : "button";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        "data-slot": "button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        }), "hover:cursor-pointer"),
        ...props
    }, void 0, false, {
        fileName: "[project]/agent_client/src/components/ui/button.tsx",
        lineNumber: 51,
        columnNumber: 5
    }, this);
}
_c = Button;
;
var _c;
__turbopack_context__.k.register(_c, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/components/mobile/mobile-document-header.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MobileDocumentHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$drop$2d$down$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/(components)/drop-down.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$types$2f$document$2d$type$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/types/document-type.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
;
;
;
;
;
function MobileDocumentHeader(param) {
    let { setSearch, search, documentTypes, setDepartment, buildOptions, setPeriod, docType, setDocType } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-base-200",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "sticky top-0 z-10 bg-base-200 px-4 mr-2 pb-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex lg:justify-between gap-2 mb-6 mr-6 justify-start md:flex-row md:items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "text",
                            placeholder: "Search for document",
                            value: search,
                            onChange: (e)=>setSearch(e.target.value),
                            className: "w-full md:w-96 py-2 px-4 rounded-lg bg-base-100 drop-shadow-xs"
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-header.tsx",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/d/upload",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                className: "bg-primary w-full md:w-28",
                                children: "Upload"
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/components/mobile/mobile-document-header.tsx",
                                lineNumber: 49,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-header.tsx",
                            lineNumber: 48,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/agent_client/src/components/mobile/mobile-document-header.tsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col sm:flex sm:flex-row justify-start gap-2 mb-6 w-[95%]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$drop$2d$down$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            onValueChange: setDepartment,
                            options: buildOptions(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$types$2f$document$2d$type$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["departmentShortMap"]),
                            placeholder: "Departments"
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-header.tsx",
                            lineNumber: 55,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$drop$2d$down$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            onValueChange: setPeriod,
                            placeholder: "Period",
                            options: [
                                {
                                    label: "Latest to earliest",
                                    value: "latest"
                                },
                                {
                                    label: "Earliest to latest",
                                    value: "earliest"
                                }
                            ]
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-header.tsx",
                            lineNumber: 61,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$drop$2d$down$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            onValueChange: setDocType,
                            placeholder: "File type",
                            options: buildOptions(documentTypes)
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-header.tsx",
                            lineNumber: 70,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/agent_client/src/components/mobile/mobile-document-header.tsx",
                    lineNumber: 54,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/agent_client/src/components/mobile/mobile-document-header.tsx",
            lineNumber: 37,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/agent_client/src/components/mobile/mobile-document-header.tsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
_c = MobileDocumentHeader;
var _c;
__turbopack_context__.k.register(_c, "MobileDocumentHeader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/components/mobile/mobile-document-options.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MobileDocumentOptions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/services/documents/document.service.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function MobileDocumentOptions(param) {
    let { isOpen, selectedDocId, onClose, onView, showDeleteButton = true, showRestoreButton = false } = param;
    _s();
    const panelRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MobileDocumentOptions.useEffect": ()=>{
            const handleClickOutside = {
                "MobileDocumentOptions.useEffect.handleClickOutside": (event)=>{
                    if (panelRef.current && !panelRef.current.contains(event.target)) {
                        onClose();
                    }
                }
            }["MobileDocumentOptions.useEffect.handleClickOutside"];
            if (isOpen) {
                document.addEventListener("mousedown", handleClickOutside);
            }
            return ({
                "MobileDocumentOptions.useEffect": ()=>{
                    document.removeEventListener("mousedown", handleClickOutside);
                }
            })["MobileDocumentOptions.useEffect"];
        }
    }["MobileDocumentOptions.useEffect"], [
        isOpen,
        onClose
    ]);
    if (!isOpen || !selectedDocId) return null;
    const deleteDocument = async ()=>{
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["softDeleteDocument"])(selectedDocId);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50 flex items-end justify-center bg-gray-500/30",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: panelRef,
            className: "bg-base-100 w-full max-w-md p-4 rounded-t-2xl shadow-xl animate-slide-up",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-lg font-bold mb-2 ml-2",
                    children: "Options"
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/components/mobile/mobile-document-options.tsx",
                    lineNumber: 58,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "space-y-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            className: "w-fit",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "w-full text-left",
                                onClick: ()=>{
                                    onView(selectedDocId);
                                    onClose();
                                },
                                children: "View Details"
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/components/mobile/mobile-document-options.tsx",
                                lineNumber: 61,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-options.tsx",
                            lineNumber: 60,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            className: "w-fit",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/d/update/".concat(selectedDocId),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "w-full text-left",
                                    onClick: ()=>{
                                        onClose();
                                    },
                                    children: "Update"
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/components/mobile/mobile-document-options.tsx",
                                    lineNumber: 73,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/components/mobile/mobile-document-options.tsx",
                                lineNumber: 72,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-options.tsx",
                            lineNumber: 71,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            className: "w-fit",
                            children: [
                                showDeleteButton && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "w-full text-left text-red-600",
                                    onClick: ()=>{
                                        deleteDocument();
                                        onClose();
                                    },
                                    children: "Delete"
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/components/mobile/mobile-document-options.tsx",
                                    lineNumber: 86,
                                    columnNumber: 15
                                }, this),
                                showRestoreButton && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "w-full text-left text-green-600",
                                    onClick: ()=>{
                                        // deleteDocument();
                                        onClose();
                                    },
                                    children: "Restore"
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/components/mobile/mobile-document-options.tsx",
                                    lineNumber: 98,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/agent_client/src/components/mobile/mobile-document-options.tsx",
                            lineNumber: 84,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/agent_client/src/components/mobile/mobile-document-options.tsx",
                    lineNumber: 59,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: onClose,
                    className: "w-full text-base-content/50 mt-4",
                    children: "Cancel"
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/components/mobile/mobile-document-options.tsx",
                    lineNumber: 110,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/agent_client/src/components/mobile/mobile-document-options.tsx",
            lineNumber: 54,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/agent_client/src/components/mobile/mobile-document-options.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
_s(MobileDocumentOptions, "2Tru+9IeUxoEksoM8eA1LGy5uk8=");
_c = MobileDocumentOptions;
var _c;
__turbopack_context__.k.register(_c, "MobileDocumentOptions");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/services/documents/department.service.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>getDepartments
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/lib/axios.tsx [app-client] (ecmascript)");
;
async function getDepartments() {
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("/api/departments/");
        return res.data.body;
    } catch (error) {
        console.error("Error fetching departments:", error);
        return [];
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/services/documents/document-type.service.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>getDocumentTypes
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/lib/axios.tsx [app-client] (ecmascript)");
;
async function getDocumentTypes() {
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("/api/document-types/");
        return res.data.body;
    } catch (error) {
        console.error("Error fetching document types:", error);
        return [];
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/app/(main)/_document-management/(components)/confirm-delete.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ConfirmDialog
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function ConfirmDialog(param) {
    let { cls, title, prompt, btnLabel, isOpen, onClose, onDelete } = param;
    if (!isOpen) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
        className: "modal z-[60]",
        open: true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-box",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    className: "font-bold text-lg",
                    children: title
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/confirm-delete.tsx",
                    lineNumber: 25,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "py-2 text-sm",
                    children: prompt
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/confirm-delete.tsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "modal-action",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        method: "dialog",
                        className: "flex gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "btn bg-gray-200 hover:bg-gray-300 text-gray-800 border-gray-300 hover:cursor-pointer",
                                onClick: onClose,
                                children: "Cancel"
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/confirm-delete.tsx",
                                lineNumber: 29,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "".concat(cls, " hover:cursor-pointer"),
                                onClick: onDelete,
                                children: btnLabel
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/confirm-delete.tsx",
                                lineNumber: 36,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/confirm-delete.tsx",
                        lineNumber: 28,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/confirm-delete.tsx",
                    lineNumber: 27,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/confirm-delete.tsx",
            lineNumber: 24,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/confirm-delete.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
_c = ConfirmDialog;
var _c;
__turbopack_context__.k.register(_c, "ConfirmDialog");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/app/(main)/_document-management/(components)/table-grid.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "documentCardGrid",
    ()=>documentCardGrid
]);
const documentCardGrid = "xl:grid-cols-[14rem_3rem_4rem_12rem_9rem_6rem_auto] " + "lg:grid-cols-[minmax(10rem,14rem)_minmax(2rem,4rem)_minmax(3rem,6rem)_minmax(8rem,1fr)_minmax(6rem,1fr)_minmax(5rem,1fr)_auto] " + "md:grid-cols-3";
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ActionMenu
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ellipsis$2d$vertical$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MoreVertical$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/ellipsis-vertical.js [app-client] (ecmascript) <export default as MoreVertical>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$loading$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/(components)/loading.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function ActionMenu(param) {
    let { id, showUpdateButton = false, showDeleteButton = false, showRestoreButton = false, onDelete, onRestore, isVectorProcessed, showIsVectorProcessed = true } = param;
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [showActions, setShowActions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mode, setMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("buttons-right");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ActionMenu.useEffect": ()=>{
            const handleResize = {
                "ActionMenu.useEffect.handleResize": ()=>{
                    const width = window.innerWidth;
                    if (width >= 1100) {
                        setMode("buttons-right");
                    } else if (width >= 1024 && width < 1100) {
                        setMode("dropdown");
                    } else {
                        setMode("buttons-left");
                    }
                }
            }["ActionMenu.useEffect.handleResize"];
            handleResize();
            window.addEventListener("resize", handleResize);
            return ({
                "ActionMenu.useEffect": ()=>window.removeEventListener("resize", handleResize)
            })["ActionMenu.useEffect"];
        }
    }["ActionMenu.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative",
        children: [
            mode === "buttons-right" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-2 justify-end items-center",
                children: [
                    showUpdateButton && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                        onClick: ()=>router.push("/d/update/".concat(id)),
                        className: "bg-primary text-sm",
                        children: "Update"
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                        lineNumber: 57,
                        columnNumber: 13
                    }, this),
                    showDeleteButton && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                        onClick: onDelete,
                        className: "bg-red-600 hover:bg-red-800",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                            size: 16,
                            color: "white"
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                            lineNumber: 66,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                        lineNumber: 65,
                        columnNumber: 13
                    }, this),
                    showRestoreButton && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                        onClick: onRestore,
                        className: "bg-green-600 hover:bg-green-800",
                        children: "Restore"
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                        lineNumber: 70,
                        columnNumber: 13
                    }, this),
                    showIsVectorProcessed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$loading$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        isVectorProcessed: isVectorProcessed
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                        lineNumber: 78,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                lineNumber: 55,
                columnNumber: 9
            }, this),
            mode === "dropdown" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-end items-center gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                        size: "sm",
                        className: "bg-gray-400/75 dark:bg-gray-700 flex items-center justify-center w-8 h-8 p-0",
                        onClick: ()=>setShowActions(!showActions),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ellipsis$2d$vertical$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MoreVertical$3e$__["MoreVertical"], {
                            size: 20
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                            lineNumber: 90,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                        lineNumber: 85,
                        columnNumber: 11
                    }, this),
                    showActions && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute right-0 top-10 flex flex-col gap-2 bg-base-100 p-2 rounded shadow-lg z-20 w-28",
                        children: [
                            showUpdateButton && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/d/update/".concat(id),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    className: "bg-primary text-sm w-full",
                                    children: "Update"
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                                    lineNumber: 96,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                                lineNumber: 95,
                                columnNumber: 17
                            }, this),
                            showDeleteButton && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                onClick: onDelete,
                                className: "bg-red-600 hover:bg-red-800 w-full",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                    size: 16,
                                    color: "white"
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                                    lineNumber: 104,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                                lineNumber: 100,
                                columnNumber: 17
                            }, this),
                            showRestoreButton && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                onClick: onRestore,
                                className: "bg-green-600 hover:bg-green-800 w-full",
                                children: "Restore"
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                                lineNumber: 108,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                        lineNumber: 93,
                        columnNumber: 13
                    }, this),
                    showIsVectorProcessed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$loading$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        isVectorProcessed: isVectorProcessed
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                        lineNumber: 118,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                lineNumber: 84,
                columnNumber: 9
            }, this),
            mode === "buttons-left" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-2 justify-start items-center",
                children: [
                    showUpdateButton && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/d/update/".concat(id),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            className: "bg-primary text-sm",
                            children: "Update"
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                            lineNumber: 127,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                        lineNumber: 126,
                        columnNumber: 13
                    }, this),
                    showDeleteButton && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                        onClick: onDelete,
                        className: "bg-red-600 hover:bg-red-800",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                            size: 16,
                            color: "white"
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                            lineNumber: 132,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                        lineNumber: 131,
                        columnNumber: 13
                    }, this),
                    showRestoreButton && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                        onClick: onRestore,
                        className: "bg-green-600 hover:bg-green-800",
                        children: "Restore"
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                        lineNumber: 136,
                        columnNumber: 13
                    }, this),
                    showIsVectorProcessed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$loading$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        isVectorProcessed: isVectorProcessed
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                        lineNumber: 144,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
                lineNumber: 124,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
_s(ActionMenu, "5gdgOLR9OEiAUr41D4IStU/d84w=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = ActionMenu;
var _c;
__turbopack_context__.k.register(_c, "ActionMenu");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DocumentCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/services/documents/document.service.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$confirm$2d$delete$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/(components)/confirm-delete.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$table$2d$grid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/(components)/table-grid.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$action$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/(components)/action-menu.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$pdf$2d$modal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$UserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/context/UserContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
const formatDate = (dateString)=>{
    if (!dateString) return "";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "2-digit"
    });
};
const departmentColorMap = {
    HR: "bg-yellow-500",
    Finance: "bg-orange-500",
    IT: "bg-indigo-500",
    Marketing: "bg-green-500",
    Sales: "bg-blue-500",
    default: "bg-violet-500"
};
function DocumentCard(param) {
    let { id, title, code, version, file_size, publisher_name, published_date, department, document_type, showDeleteButton = true, showRestoreButton = false, showUpdateButton = false, disableViewFile = false, isVectorProcessed, showIsVectorProcessed } = param;
    _s();
    const { hasDownloadPrivilege } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$UserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUser"])();
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isRestoreDialogOpen, setIsRestoreDialogOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleDelete = async ()=>{
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["softDeleteDocument"])(id);
        } catch (error) {
            console.error("Failed to delete document", error);
        } finally{
            setIsDeleteDialogOpen(false);
        }
    };
    const handleRestore = async ()=>{
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["restoreDocument"])(id);
        } catch (error) {
            console.error("Failed to restore document", error);
        } finally{
            setIsRestoreDialogOpen(false);
        }
    };
    const handleOpenDocument = async ()=>{
        if (hasDownloadPrivilege) {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["viewDocumentDownloadPrivilege"])(id);
        } else {
            setOpen(true);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-base-100 rounded shadow p-4 w-full",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid gap-4 items-center ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$table$2d$grid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["documentCardGrid"]),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-[25px] h-[35px] flex-shrink-0",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleOpenDocument,
                                        disabled: disableViewFile,
                                        className: "hover:cursor-pointer",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            src: "/pdf-logo.png",
                                            alt: "PDF",
                                            width: 25,
                                            height: 35
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                                            lineNumber: 109,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                                        lineNumber: 104,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                                    lineNumber: 103,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "font-medium lg:w-[10rem] w-[8rem] truncate",
                                            title: title,
                                            children: title
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                                            lineNumber: 114,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-sm text-base-content/50",
                                            children: code
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                                            lineNumber: 120,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                                    lineNumber: 113,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                            lineNumber: 102,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-full flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-10 h-5 rounded-full flex justify-center items-center text-white text-xs bg-red-500",
                                children: [
                                    "v",
                                    version
                                ]
                            }, void 0, true, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                                lineNumber: 125,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                            lineNumber: 124,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-sm font-semibold w-full items-center justify-center flex",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: file_size
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                                lineNumber: 130,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                            lineNumber: 129,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2 justify-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-800 flex items-center justify-center font-semibold text-xs",
                                    children: publisher_name === null || publisher_name === void 0 ? void 0 : publisher_name.split(" ").map((n)=>n[0])
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                                    lineNumber: 134,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm font-medium",
                                            children: publisher_name
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                                            lineNumber: 138,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm",
                                            children: formatDate(published_date)
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                                            lineNumber: 139,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                                    lineNumber: 137,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                            lineNumber: 133,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-sm flex justify-center self-center items-center font-semibold w-full",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-gray-300 dark:bg-gray-800 px-1.5 ",
                                children: document_type
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                                lineNumber: 144,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                            lineNumber: 143,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "min-w-20 text-white text-sm px-2 py-1 rounded-full text-center w-full ".concat(departmentColorMap[department] || departmentColorMap.default),
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: department
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                                lineNumber: 154,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                            lineNumber: 149,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$action$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            id: id,
                            showUpdateButton: showUpdateButton,
                            showDeleteButton: showDeleteButton,
                            showRestoreButton: showRestoreButton,
                            onDelete: ()=>setIsDeleteDialogOpen(true),
                            onRestore: ()=>setIsRestoreDialogOpen(true),
                            isVectorProcessed: isVectorProcessed,
                            showIsVectorProcessed: showIsVectorProcessed
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                            lineNumber: 157,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                    lineNumber: 101,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                lineNumber: 100,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$confirm$2d$delete$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                cls: "btn btn-error text-white bg-red-500 hover:bg-red-600",
                isOpen: isDeleteDialogOpen,
                onClose: ()=>setIsDeleteDialogOpen(false),
                onDelete: handleDelete,
                title: "Delete Document?",
                prompt: "Are you sure you want to delete this document? This action cannot be undone!",
                btnLabel: "Delete"
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                lineNumber: 169,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$confirm$2d$delete$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                cls: "btn btn-warn text-white bg-green-700 hover:bg-green-800 rounded-sm",
                isOpen: isRestoreDialogOpen,
                onClose: ()=>setIsRestoreDialogOpen(false),
                onDelete: handleRestore,
                title: "Restore Document?",
                prompt: "Are you sure you want to restore this document?",
                btnLabel: "Restore"
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                lineNumber: 180,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$pdf$2d$modal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                isOpen: open,
                onClose: ()=>setOpen(false),
                documentId: id
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx",
                lineNumber: 191,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s(DocumentCard, "aSQce5npwqzKVCBKzRhraZrpXUQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$UserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUser"]
    ];
});
_c = DocumentCard;
var _c;
__turbopack_context__.k.register(_c, "DocumentCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/app/(main)/_document-management/(components)/table-header.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TableHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$table$2d$grid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/(components)/table-grid.tsx [app-client] (ecmascript)");
"use client";
;
;
function TableHeader(param) {
    let { headers } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "sticky top-0 pb-2 hidden lg:grid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$table$2d$grid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["documentCardGrid"], " \n      place-items-center items-center gap-4 font-semibold text-sm px-4 py-2 \n      rounded drop-shadow-xs z-10\n      "),
        children: headers.map((header, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: idx === headers.length - 1 ? "min-w-[2rem]" : "",
                children: header
            }, idx, false, {
                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/table-header.tsx",
                lineNumber: 18,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/table-header.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = TableHeader;
var _c;
__turbopack_context__.k.register(_c, "TableHeader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/app/(main)/_document-management/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DocumentManagement,
    "table_headers",
    ()=>table_headers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$document$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$drop$2d$down$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/(components)/drop-down.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$mobile$2f$mobile$2d$document$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/components/mobile/mobile-document-card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$mobile$2f$mobile$2d$document$2d$detail$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/components/mobile/mobile-document-detail.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$mobile$2f$mobile$2d$document$2d$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/components/mobile/mobile-document-header.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$mobile$2f$mobile$2d$document$2d$options$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/components/mobile/mobile-document-options.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$IsMobileContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/context/IsMobileContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$department$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/services/documents/department.service.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2d$type$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/services/documents/document-type.service.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/services/documents/document.service.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$types$2f$document$2d$type$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/types/document-type.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$table$2d$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/(components)/table-header.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$Pignation$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_chatbot/(components)/Pignation.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$UserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/context/UserContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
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
const table_headers = [
    "Title",
    "Version",
    "Size",
    "Effective Date",
    "Document Type",
    "Department",
    "\u00A0"
];
function DocumentManagement() {
    _s();
    const { user, hasDownloadPrivilege, hasAdminPrivilege } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$UserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUser"])();
    const [currentPage, setCurrentPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const { data, isLoading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            "documents",
            currentPage
        ],
        queryFn: {
            "DocumentManagement.useQuery": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocumentsByPage"])(currentPage)
        }["DocumentManagement.useQuery"]
    });
    const documents = (data === null || data === void 0 ? void 0 : data.documents) || [];
    var _data_hasNextPage;
    const hasNextPage = (_data_hasNextPage = data === null || data === void 0 ? void 0 : data.hasNextPage) !== null && _data_hasNextPage !== void 0 ? _data_hasNextPage : false;
    var _data_hasPreviousPage;
    const hasPreviousPage = (_data_hasPreviousPage = data === null || data === void 0 ? void 0 : data.hasPreviousPage) !== null && _data_hasPreviousPage !== void 0 ? _data_hasPreviousPage : false;
    const { data: departments = [] } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            "departments"
        ],
        queryFn: __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$department$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    });
    const { data: documentTypes = [] } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            "documentTypes"
        ],
        queryFn: __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2d$type$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    });
    const [search, setSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [department, setDepartment] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("all");
    const [docType, setDocType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("all");
    const [period, setPeriod] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("latest");
    const buildOptions = (source)=>{
        const baseOptions = Array.isArray(source) ? typeof source[0] === "string" ? source.map((item)=>({
                label: item,
                value: item
            })) : source.map((item)=>({
                label: item.name,
                value: item.name
            })) : Object.entries(source).map((param)=>{
            let [label, value] = param;
            return {
                label,
                value
            };
        });
        return [
            {
                label: "All",
                value: "all"
            },
            ...baseOptions
        ];
    };
    var _ref;
    const filteredDocs = ((_ref = documents) !== null && _ref !== void 0 ? _ref : []).filter((doc)=>(department === "all" || doc.department === department) && (docType === "all" || doc.document_type === docType) && doc.title.toLowerCase().includes(search.toLowerCase())).sort((a, b)=>{
        const dateA = new Date(a.effective_date);
        const dateB = new Date(b.effective_date);
        return period === "latest" ? dateB.getTime() - dateA.getTime() : dateA.getTime() - dateB.getTime();
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DocumentManagement.useEffect": ()=>{
            setCurrentPage(1);
        }
    }["DocumentManagement.useEffect"], [
        search,
        department,
        docType,
        period
    ]);
    // mobile
    const isMobile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$IsMobileContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])();
    const [selectedDocId, setSelectedDocId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showOptions, setShowOptions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedDocument, setSelectedDocument] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showDetailModal, setShowDetailModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleOpenOptions = (id)=>{
        setSelectedDocId(id);
        setShowOptions(true);
    };
    const handleCloseOptions = ()=>{
        setShowOptions(false);
        setSelectedDocId(null);
    };
    const handleView = (docId)=>{
        const doc = documents.find((d)=>d.id === docId);
        setSelectedDocument(doc || null);
        setShowDetailModal(true);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DocumentManagement.useEffect": ()=>{
            if (showOptions) {
                document.body.style.overflow = "hidden";
            } else {
                document.body.style.overflow = "";
            }
            return ({
                "DocumentManagement.useEffect": ()=>{
                    document.body.style.overflow = "";
                }
            })["DocumentManagement.useEffect"];
        }
    }["DocumentManagement.useEffect"], [
        showOptions
    ]);
    // hydration, remember mobile state
    const [isHydrated, setIsHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DocumentManagement.useEffect": ()=>{
            setIsHydrated(true);
        }
    }["DocumentManagement.useEffect"], []);
    if (!isHydrated) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: isMobile ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-full flex flex-col bg-base-200 pt-20 md:pt-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$mobile$2f$mobile$2d$document$2d$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    setSearch: setSearch,
                    search: search,
                    documentTypes: documentTypes,
                    setDepartment: setDepartment,
                    setDocType: setDocType,
                    docType: docType,
                    setPeriod: setPeriod,
                    buildOptions: buildOptions
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                    lineNumber: 159,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 overflow-y-auto space-y-4",
                    children: [
                        filteredDocs.map((document1)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$mobile$2f$mobile$2d$document$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                id: document1.id,
                                title: document1.title,
                                code: document1.code,
                                onOptionsClick: ()=>handleOpenOptions(document1.id),
                                disableViewFile: false,
                                isVectorProcessed: document1.is_vector_processed
                            }, document1.id, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                                lineNumber: 173,
                                columnNumber: 15
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$Pignation$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            currentPage: currentPage,
                            hasNextPage: hasNextPage,
                            hasPreviousPage: hasPreviousPage,
                            onPageChange: (page)=>setCurrentPage(page)
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                            lineNumber: 183,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                    lineNumber: 171,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$mobile$2f$mobile$2d$document$2d$options$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    isOpen: showOptions,
                    selectedDocId: selectedDocId,
                    onView: handleView,
                    onClose: handleCloseOptions,
                    showDeleteButton: true,
                    showRestoreButton: false
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                    lineNumber: 192,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$mobile$2f$mobile$2d$document$2d$detail$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    isOpen: showDetailModal,
                    document: selectedDocument,
                    onClose: ()=>setShowDetailModal(false)
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                    lineNumber: 200,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
            lineNumber: 157,
            columnNumber: 9
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-full flex flex-col bg-base-200",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-shrink-0",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-4 sm:p-6 max-w-7xl mx-auto",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col lg:justify-between gap-4 justify-start md:flex-row md:items-center sticky top-16 md:top-0 py-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        placeholder: "Search for document",
                                        value: search,
                                        onChange: (e)=>setSearch(e.target.value),
                                        className: "w-full md:w-96 py-2 px-4 rounded-lg drop-shadow-xs bg-base-100"
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                                        lineNumber: 213,
                                        columnNumber: 17
                                    }, this),
                                    hasAdminPrivilege && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/d/upload",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                            className: "bg-primary w-full md:w-28",
                                            children: "Upload"
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                                            lineNumber: 223,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                                        lineNumber: 222,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                                lineNumber: 212,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col sm:flex-row flex-wrap gap-4 sticky top-36 md:top-20 pb-4 z-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$drop$2d$down$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        onValueChange: setDepartment,
                                        options: buildOptions(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$types$2f$document$2d$type$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["departmentShortMap"]),
                                        value: department,
                                        placeholder: "Departments: All"
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                                        lineNumber: 232,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$drop$2d$down$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        onValueChange: setPeriod,
                                        placeholder: "Period: ".concat(period),
                                        options: [
                                            {
                                                label: "Latest to earliest",
                                                value: "latest"
                                            },
                                            {
                                                label: "Earliest to latest",
                                                value: "earliest"
                                            }
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                                        lineNumber: 239,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$drop$2d$down$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        onValueChange: setDocType,
                                        placeholder: "".concat(docType === "all" ? "All Document Type" : docType),
                                        options: buildOptions(documentTypes)
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                                        lineNumber: 248,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                                lineNumber: 231,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                        lineNumber: 210,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                    lineNumber: 209,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 min-h-0 overflow-y-auto",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-7xl mx-auto px-4 sm:px-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sticky top-0 bg-base-100 z-1",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$table$2d$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    headers: table_headers
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                                    lineNumber: 264,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                                lineNumber: 263,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-4 mt-4",
                                children: [
                                    filteredDocs.map((document1)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$document$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            id: document1.id,
                                            document_type: document1.document_type,
                                            title: document1.title,
                                            code: document1.code,
                                            version: document1.version,
                                            file_size: document1.file_size,
                                            publisher_name: document1.publisher_name,
                                            effective_date: document1.effective_date,
                                            expiry_date: document1.expiry_date,
                                            department: document1.department,
                                            total_versions: document1.total_versions,
                                            showDeleteButton: hasAdminPrivilege,
                                            showRestoreButton: false,
                                            showUpdateButton: hasAdminPrivilege,
                                            isVectorProcessed: document1.is_vector_processed
                                        }, document1.id, false, {
                                            fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                                            lineNumber: 270,
                                            columnNumber: 19
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$Pignation$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        currentPage: currentPage,
                                        hasNextPage: hasNextPage,
                                        hasPreviousPage: hasPreviousPage,
                                        onPageChange: (page)=>setCurrentPage(page)
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                                        lineNumber: 290,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                                lineNumber: 268,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                        lineNumber: 261,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
                    lineNumber: 260,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/agent_client/src/app/(main)/_document-management/page.tsx",
            lineNumber: 207,
            columnNumber: 9
        }, this)
    }, void 0, false);
}
_s(DocumentManagement, "JgWUXejuOHTMPwe4I4QVAINYMmM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$UserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUser"],
        __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$IsMobileContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = DocumentManagement;
var _c;
__turbopack_context__.k.register(_c, "DocumentManagement");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DocumentManagement
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$Pignation$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_chatbot/(components)/Pignation.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$mobile$2f$mobile$2d$document$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/components/mobile/mobile-document-card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$mobile$2f$mobile$2d$document$2d$detail$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/components/mobile/mobile-document-detail.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$mobile$2f$mobile$2d$document$2d$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/components/mobile/mobile-document-header.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$mobile$2f$mobile$2d$document$2d$options$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/components/mobile/mobile-document-options.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$IsMobileContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/context/IsMobileContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$department$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/services/documents/department.service.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2d$type$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/services/documents/document-type.service.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$types$2f$document$2d$type$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/types/document-type.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$drop$2d$down$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/(components)/drop-down.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$document$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/(components)/document-card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/services/documents/document.service.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$table$2d$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/(components)/table-header.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$UserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/context/UserContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f$page$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/page.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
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
function DocumentManagement() {
    _s();
    const { user, hasDownloadPrivilege, hasAdminPrivilege } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$UserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUser"])();
    const [currentPage, setCurrentPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const { data, isLoading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            "documents",
            currentPage
        ],
        queryFn: {
            "DocumentManagement.useQuery": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getInactiveDocumentsByPage"])(currentPage)
        }["DocumentManagement.useQuery"]
    });
    const documents = (data === null || data === void 0 ? void 0 : data.documents) || [];
    var _data_hasNextPage;
    const hasNextPage = (_data_hasNextPage = data === null || data === void 0 ? void 0 : data.hasNextPage) !== null && _data_hasNextPage !== void 0 ? _data_hasNextPage : false;
    var _data_hasPreviousPage;
    const hasPreviousPage = (_data_hasPreviousPage = data === null || data === void 0 ? void 0 : data.hasPreviousPage) !== null && _data_hasPreviousPage !== void 0 ? _data_hasPreviousPage : false;
    // const { data: documents } = useQuery({
    //   queryKey: ["documents"],
    //   queryFn: getAllDocuments,
    // });
    const { data: departments = [] } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            "departments"
        ],
        queryFn: __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$department$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    });
    const { data: documentTypes = [] } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            "documentTypes"
        ],
        queryFn: __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2d$type$2e$service$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    });
    const [search, setSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [department, setDepartment] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("all");
    const [docType, setDocType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("all");
    const [period, setPeriod] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("latest");
    const buildOptions = (source)=>{
        const baseOptions = Array.isArray(source) ? typeof source[0] === "string" ? source.map((item)=>({
                label: item,
                value: item
            })) : source.map((item)=>({
                label: item.name,
                value: item.name
            })) : Object.entries(source).map((param)=>{
            let [label, value] = param;
            return {
                label,
                value
            };
        });
        return [
            {
                label: "All",
                value: "all"
            },
            ...baseOptions
        ];
    };
    var _ref;
    const filteredDocs = ((_ref = documents) !== null && _ref !== void 0 ? _ref : []).filter((doc)=>(department === "all" || doc.department === department) && (docType === "all" || doc.document_type === docType) && doc.title.toLowerCase().includes(search.toLowerCase())).sort((a, b)=>{
        const dateA = new Date(a.published_date);
        const dateB = new Date(b.published_date);
        return period === "latest" ? dateB.getTime() - dateA.getTime() : dateA.getTime() - dateB.getTime();
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DocumentManagement.useEffect": ()=>{
            setCurrentPage(1);
        }
    }["DocumentManagement.useEffect"], [
        search,
        department,
        docType,
        period
    ]);
    // mobile
    const isMobile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$IsMobileContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])();
    const [sidebarOpen, setSidebarOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedDocId, setSelectedDocId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showOptions, setShowOptions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedDocument, setSelectedDocument] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showDetailModal, setShowDetailModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleOpenOptions = (id)=>{
        setSelectedDocId(id);
        setShowOptions(true);
    };
    const handleCloseOptions = ()=>{
        setShowOptions(false);
        setSelectedDocId(null);
    };
    const handleView = (docId)=>{
        const doc = documents.find((d)=>d.id === docId);
        setSelectedDocument(doc || null);
        setShowDetailModal(true);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DocumentManagement.useEffect": ()=>{
            if (showOptions) {
                document.body.style.overflow = "hidden";
            } else {
                document.body.style.overflow = "";
            }
            return ({
                "DocumentManagement.useEffect": ()=>{
                    document.body.style.overflow = "";
                }
            })["DocumentManagement.useEffect"];
        }
    }["DocumentManagement.useEffect"], [
        showOptions
    ]);
    // hydration, remember mobile state
    const [isHydrated, setIsHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DocumentManagement.useEffect": ()=>{
            setIsHydrated(true);
        }
    }["DocumentManagement.useEffect"], []);
    if (!isHydrated) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: isMobile ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-full flex flex-col bg-base-200 pt-20 md:pt-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$mobile$2f$mobile$2d$document$2d$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    setSearch: setSearch,
                    search: search,
                    documentTypes: documentTypes,
                    setDepartment: setDepartment,
                    setDocType: setDocType,
                    docType: docType,
                    setPeriod: setPeriod,
                    buildOptions: buildOptions
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                    lineNumber: 153,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 overflow-y-auto space-y-4",
                    children: [
                        filteredDocs.map((document1)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$mobile$2f$mobile$2d$document$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                id: document1.id,
                                title: document1.title,
                                code: document1.code,
                                onOptionsClick: ()=>handleOpenOptions(document1.id),
                                disableViewFile: true
                            }, document1.id, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                                lineNumber: 167,
                                columnNumber: 15
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$Pignation$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            currentPage: currentPage,
                            hasNextPage: hasNextPage,
                            hasPreviousPage: hasPreviousPage,
                            onPageChange: (page)=>setCurrentPage(page)
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                            lineNumber: 176,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                    lineNumber: 165,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$mobile$2f$mobile$2d$document$2d$options$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    isOpen: showOptions,
                    selectedDocId: selectedDocId,
                    onView: handleView,
                    onClose: handleCloseOptions,
                    showDeleteButton: true,
                    showRestoreButton: false
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                    lineNumber: 185,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$mobile$2f$mobile$2d$document$2d$detail$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    isOpen: showDetailModal,
                    document: selectedDocument,
                    onClose: ()=>setShowDetailModal(false)
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                    lineNumber: 193,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
            lineNumber: 151,
            columnNumber: 9
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-full flex flex-col bg-base-200",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-shrink-0",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-4 sm:p-6 max-w-7xl mx-auto",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col lg:justify-between gap-4 justify-start md:flex-row md:items-center bg-base-200 sticky top-16 md:top-0 z-5 py-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        placeholder: "Search for document",
                                        value: search,
                                        onChange: (e)=>setSearch(e.target.value),
                                        className: "w-full md:w-96 py-2 px-4 rounded-lg bg-base-100 drop-shadow-xs"
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                                        lineNumber: 206,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/d/upload",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                            className: "bg-primary w-full md:w-28",
                                            children: "Upload"
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                                            lineNumber: 215,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                                        lineNumber: 214,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                                lineNumber: 205,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col sm:flex-row flex-wrap gap-4 bg-base-200 sticky top-36 md:top-20 z-5 pb-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$drop$2d$down$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        onValueChange: setDepartment,
                                        options: buildOptions(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$types$2f$document$2d$type$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["departmentShortMap"]),
                                        value: department,
                                        placeholder: "Departments: All"
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                                        lineNumber: 221,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$drop$2d$down$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        onValueChange: setPeriod,
                                        placeholder: "Period: ".concat(period),
                                        options: [
                                            {
                                                label: "Latest to earliest",
                                                value: "latest"
                                            },
                                            {
                                                label: "Earliest to latest",
                                                value: "earliest"
                                            }
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                                        lineNumber: 228,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$drop$2d$down$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        onValueChange: setDocType,
                                        placeholder: "".concat(docType === "all" ? "All Document Type" : docType),
                                        options: buildOptions(documentTypes)
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                                        lineNumber: 237,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                                lineNumber: 220,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                        lineNumber: 203,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                    lineNumber: 202,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 min-h-0 overflow-y-auto",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-7xl mx-auto px-4 sm:px-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sticky top-0 bg-base-100 z-1",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$table$2d$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    headers: __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f$page$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["table_headers"]
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                                    lineNumber: 253,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                                lineNumber: 252,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-4 mt-4",
                                children: [
                                    filteredDocs.map((document1)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$document$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            id: document1.id,
                                            document_type: document1.document_type,
                                            title: document1.title,
                                            code: document1.code,
                                            version: document1.version,
                                            file_size: document1.file_size,
                                            publisher_name: document1.publisher_name,
                                            published_date: document1.published_date,
                                            department: document1.department,
                                            total_versions: document1.total_versions,
                                            showDeleteButton: false,
                                            showRestoreButton: hasAdminPrivilege,
                                            showUpdateButton: false,
                                            disableViewFile: true,
                                            showIsVectorProcessed: false
                                        }, document1.id, false, {
                                            fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                                            lineNumber: 259,
                                            columnNumber: 19
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$Pignation$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        currentPage: currentPage,
                                        hasNextPage: hasNextPage,
                                        hasPreviousPage: hasPreviousPage,
                                        onPageChange: (page)=>setCurrentPage(page)
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                                        lineNumber: 279,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                                lineNumber: 257,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                        lineNumber: 250,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
                    lineNumber: 249,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/agent_client/src/app/(main)/_document-management/archive/page.tsx",
            lineNumber: 200,
            columnNumber: 9
        }, this)
    }, void 0, false);
}
_s(DocumentManagement, "jMl/y4y2z1cJZ+dvacicyW10POw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$UserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUser"],
        __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$IsMobileContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = DocumentManagement;
var _c;
__turbopack_context__.k.register(_c, "DocumentManagement");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=agent_client_src_c08ef878._.js.map