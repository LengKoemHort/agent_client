module.exports = [
"[project]/agent_client/src/services/documents/document-type.service.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>getDocumentTypes
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/lib/axios.tsx [app-ssr] (ecmascript)");
;
async function getDocumentTypes() {
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get("/api/document-types/");
        return res.data.body;
    } catch (error) {
        console.error("Error fetching document types:", error);
        return [];
    }
}
}),
"[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ChatInput
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/mic.js [app-ssr] (ecmascript) <export default as Mic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/upload.js [app-ssr] (ecmascript) <export default as Upload>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-ssr] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2d$type$2e$service$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/services/documents/document-type.service.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function ChatInput({ onSendMessage }) {
    const [value, setValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [isRecording, setIsRecording] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [audioLevel, setAudioLevel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [duration, setDuration] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [showDocTypes, setShowDocTypes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedDocType, setSelectedDocType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [documentTypes, setDocumentTypes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [filteredDocTypes, setFilteredDocTypes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [atPosition, setAtPosition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(-1);
    const [isLoadingDocTypes, setIsLoadingDocTypes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const textareaRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const docTypesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const mediaRecorderRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const audioContextRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const analyserRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const animationRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(undefined);
    const recordStartTimeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const audioChunksRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    // Fetch document types from backend using your service
    const fetchDocumentTypes = async ()=>{
        setIsLoadingDocTypes(true);
        try {
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2d$type$2e$service$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])();
            // Format the data from your Django API
            const formattedTypes = data.map((item)=>{
                const typedItem = item;
                return {
                    key: typedItem.key || typedItem.name?.toLowerCase().replace(/\s+/g, "_"),
                    label: `@${typedItem.name || typedItem.label}`
                };
            });
            setDocumentTypes(formattedTypes);
            setFilteredDocTypes(formattedTypes);
        } catch (error) {
            console.error("Error fetching document types:", error);
            // Fallback to default types if API fails
            const defaultTypes = [
                {
                    key: "contract",
                    label: "@Contract"
                },
                {
                    key: "guideline",
                    label: "@Guideline"
                },
                {
                    key: "report",
                    label: "@Report"
                },
                {
                    key: "policy_document",
                    label: "@Policy Document"
                },
                {
                    key: "procedure_manual",
                    label: "@Procedure Manual"
                },
                {
                    key: "training_material",
                    label: "@Training Material"
                },
                {
                    key: "invoice",
                    label: "@Invoice"
                },
                {
                    key: "certificate",
                    label: "@Certificate"
                }
            ];
            setDocumentTypes(defaultTypes);
            setFilteredDocTypes(defaultTypes);
        } finally{
            setIsLoadingDocTypes(false);
        }
    };
    // Fetch document types on component mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        fetchDocumentTypes();
    }, []);
    const closeAudioContext = async ()=>{
        if (audioContextRef.current && audioContextRef.current.state !== "closed") {
            await audioContextRef.current.close();
            audioContextRef.current = null;
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        return ()=>{
            if (animationRef.current) cancelAnimationFrame(animationRef.current);
            closeAudioContext();
        };
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = "auto";
            textarea.style.height = Math.min(textarea.scrollHeight, 264) + "px";
        }
    }, [
        value
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const handleClickOutside = (event)=>{
            if (docTypesRef.current && !docTypesRef.current.contains(event.target)) {
                setShowDocTypes(false);
            }
        };
        if (showDocTypes) {
            document.addEventListener("mousedown", handleClickOutside);
            return ()=>document.removeEventListener("mousedown", handleClickOutside);
        }
    }, [
        showDocTypes
    ]);
    const handleInputChange = (e)=>{
        const newValue = e.target.value;
        const cursorPos = e.target.selectionStart;
        setValue(newValue);
        // Check for @ symbol
        const lastAtIndex = newValue.lastIndexOf("@", cursorPos - 1);
        const nextSpaceIndex = newValue.indexOf(" ", lastAtIndex);
        if (lastAtIndex !== -1 && (nextSpaceIndex === -1 || cursorPos <= nextSpaceIndex)) {
            const searchTerm = newValue.substring(lastAtIndex + 1, cursorPos).toLowerCase();
            const filtered = documentTypes.filter((doc)=>doc.label.toLowerCase().includes(searchTerm));
            setFilteredDocTypes(filtered);
            setShowDocTypes(true);
            setAtPosition(lastAtIndex);
        } else {
            setShowDocTypes(false);
            setAtPosition(-1);
        }
    };
    const selectDocType = (docType)=>{
        if (atPosition !== -1) {
            const beforeAt = value.substring(0, atPosition);
            const afterAt = value.substring(textareaRef.current?.selectionStart || atPosition);
            const newValue = beforeAt + docType.label + " " + afterAt;
            setValue(newValue);
            setSelectedDocType(docType.key);
            setShowDocTypes(false);
            setAtPosition(-1);
            // Focus back to textarea
            setTimeout(()=>{
                textareaRef.current?.focus();
                const newPos = beforeAt.length + docType.label.length + 1;
                textareaRef.current?.setSelectionRange(newPos, newPos);
            }, 0);
        }
    };
    const updateAudioLevel = ()=>{
        if (analyserRef.current) {
            const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
            analyserRef.current.getByteFrequencyData(dataArray);
            const average = dataArray.reduce((a, b)=>a + b) / dataArray.length;
            setAudioLevel(Math.min(average / 128, 1));
            setDuration((Date.now() - recordStartTimeRef.current) / 1000);
            animationRef.current = requestAnimationFrame(updateAudioLevel);
        }
    };
    const startRecording = async ()=>{
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                audio: true
            });
            recordStartTimeRef.current = Date.now();
            audioChunksRef.current = [];
            if (!audioContextRef.current || audioContextRef.current.state === "closed") {
                audioContextRef.current = new AudioContext();
            }
            analyserRef.current = audioContextRef.current.createAnalyser();
            const source = audioContextRef.current.createMediaStreamSource(stream);
            source.connect(analyserRef.current);
            analyserRef.current.fftSize = 256;
            mediaRecorderRef.current = new MediaRecorder(stream);
            mediaRecorderRef.current.ondataavailable = (event)=>{
                if (event.data.size > 0) audioChunksRef.current.push(event.data);
            };
            mediaRecorderRef.current.start();
            setIsRecording(true);
            updateAudioLevel();
        } catch (error) {
            console.error("Error accessing microphone:", error);
            alert("Could not access microphone. Please check permissions.");
        }
    };
    const stopRecording = async ()=>{
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            setAudioLevel(0);
            setDuration(0);
            if (animationRef.current) cancelAnimationFrame(animationRef.current);
            if (mediaRecorderRef.current.stream) {
                mediaRecorderRef.current.stream.getTracks().forEach((track)=>track.stop());
            }
            await closeAudioContext();
        }
    };
    const confirmVoiceRecording = ()=>{
        if (mediaRecorderRef.current && isRecording) {
            const recordedDuration = duration;
            mediaRecorderRef.current.onstop = ()=>{
                const audioBlob = new Blob(audioChunksRef.current, {
                    type: "audio/webm"
                });
                const file = new File([
                    audioBlob
                ], "recording.webm", {
                    type: "audio/webm"
                });
                onSendMessage("", file, recordedDuration, selectedDocType || undefined);
            };
            stopRecording();
        }
    };
    // Function to extract document type from message and remove it from text
    const extractDocumentType = (text)=>{
        let cleanText = text;
        let docType = selectedDocType;
        // Check for any of the dynamic document types in the message
        for (const dt of documentTypes){
            const regex = new RegExp(`${dt.label}\\s*`, "gi");
            if (regex.test(text)) {
                // Extract the label without the @ symbol (e.g., "@Guideline" becomes "Guideline")
                docType = dt.label.replace("@", "");
                // Remove the @DocumentType from the text
                cleanText = text.replace(regex, "").trim();
                break;
            }
        }
        return {
            cleanText,
            docType
        };
    };
    const handleSubmit = ()=>{
        if (value.trim()) {
            // Extract document type from message and get clean text
            const { cleanText, docType } = extractDocumentType(value);
            console.log("=== ChatInput Debug ===");
            console.log("Original value:", value);
            console.log("Clean text:", cleanText);
            console.log("Document type:", docType);
            console.log("Selected doc type:", selectedDocType);
            console.log("Document types available:", documentTypes);
            console.log("======================");
            // Send the clean text (without @DocumentType) and document type separately
            onSendMessage(cleanText, undefined, undefined, docType || undefined);
            setValue("");
            setSelectedDocType("");
        }
    };
    const handleKeyDown = (e)=>{
        if (showDocTypes && (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter")) {
            e.preventDefault();
            return;
        }
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
        if (e.key === "Escape") {
            setShowDocTypes(false);
        }
    };
    const formatDuration = (seconds)=>{
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, "0")}`;
    };
    // Function to refresh document types (can be called when needed)
    // Removed unused refreshDocumentTypes
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full bg-transparent border-primary border-2 rounded-2xl overflow-hidden bg-clip-padding shadow-lg mx-auto transition-all duration-300",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col gap-2 px-3 py-2 rounded-2xl overflow-hidden",
                    children: isRecording ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between p-2 min-h-[40px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3 flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__["Mic"], {
                                        className: "w-5 h-5 text-red-500"
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                                        lineNumber: 335,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-1 flex-1",
                                        children: [
                                            ...Array(15)
                                        ].map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: `w-1 bg-black rounded-full transition-all duration-150 ${i < audioLevel * 15 ? "h-6" : "h-2"}`
                                            }, i, false, {
                                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                                                lineNumber: 338,
                                                columnNumber: 21
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                                        lineNumber: 336,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-red-500 text-sm",
                                        children: formatDuration(duration)
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                                        lineNumber: 346,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                                lineNumber: 334,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: stopRecording,
                                        className: "p-2 hover:bg-red-100 rounded-full transition-colors duration-200",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                            className: "w-5 h-5 text-red-500"
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                                            lineNumber: 355,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                                        lineNumber: 351,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: confirmVoiceRecording,
                                        className: "p-2 hover:bg-green-100 rounded-full transition-colors duration-200",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                            className: "w-5 h-5 text-green-600"
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                                            lineNumber: 361,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                                        lineNumber: 357,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                                lineNumber: 350,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                        lineNumber: 333,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                ref: textareaRef,
                                className: "resize-none border-none outline-none bg-transparent text-sm sm:text-base p-2 max-h-[264px] min-h-[40px] overflow-y-auto placeholder:text-gray-400 focus:placeholder:text-gray-300",
                                placeholder: "Ask something... (Type @ for document types)",
                                value: value,
                                onChange: handleInputChange,
                                onKeyDown: handleKeyDown,
                                rows: 1,
                                style: {
                                    minHeight: 40
                                }
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                                lineNumber: 367,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-row justify-end items-center gap-2 relative",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `cursor-pointer hover:opacity-70 transition-all duration-300 ${value.trim() ? "translate-x-0" : "translate-x-10"}`,
                                        onClick: startRecording,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__["Mic"], {
                                            className: "w-5 h-5 sm:w-6 sm:h-6 text-gray-600 hover:text-primary transition-colors duration-200"
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                                            lineNumber: 384,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                                        lineNumber: 378,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: handleSubmit,
                                        className: `rounded-full bg-primary p-2 transition-all duration-300 hover:bg-[#8B3159] hover:scale-105 ${value.trim() ? "opacity-100 translate-x-0 pointer-events-auto" : "opacity-0 translate-x-4 pointer-events-none"}`,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                                            color: "white",
                                            className: "w-4 h-4 sm:w-5 sm:h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                                            lineNumber: 395,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                                        lineNumber: 386,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                                lineNumber: 377,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true)
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                    lineNumber: 331,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                lineNumber: 330,
                columnNumber: 7
            }, this),
            showDocTypes && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: docTypesRef,
                className: "absolute top-full left-0 right-0 mt-2 bg-base-100/90 backdrop-blur-md border-2 border-primary/30 rounded-2xl shadow-xl max-h-48 overflow-y-auto z-50",
                children: isLoadingDocTypes ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "px-4 py-3 text-sm text-gray-400 flex items-center gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                            className: "w-4 h-4 animate-spin"
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                            lineNumber: 411,
                            columnNumber: 15
                        }, this),
                        "Loading document types..."
                    ]
                }, void 0, true, {
                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                    lineNumber: 410,
                    columnNumber: 13
                }, this) : filteredDocTypes.length > 0 ? filteredDocTypes.map((docType)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "px-4 py-3 hover:bg-primary/10 cursor-pointer text-sm transition-colors duration-200 border-b border-primary/10 last:border-b-0 first:rounded-t-2xl last:rounded-b-2xl",
                        onClick: ()=>selectDocType(docType),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-medium text-primary",
                            children: docType.label
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                            lineNumber: 421,
                            columnNumber: 17
                        }, this)
                    }, docType.key, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                        lineNumber: 416,
                        columnNumber: 15
                    }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "px-4 py-3 text-sm text-gray-400",
                    children: documentTypes.length === 0 ? "No document types available" : "No document types found"
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                    lineNumber: 427,
                    columnNumber: 13
                }, this)
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
                lineNumber: 405,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx",
        lineNumber: 328,
        columnNumber: 5
    }, this);
}
}),
"[project]/agent_client/src/components/PDFViewer/PDFViewer.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// This has been depreciated and use the PDFViewerBlob.tsx instead
__turbopack_context__.s([
    "default",
    ()=>PDFViewer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
;
function PDFViewer({ isOpen, onClose, pdfUrl, fileName }) {
    const [rotation, setRotation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    // Close modal on Escape key
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const handleEscape = (event)=>{
            if (event.key === 'Escape') {
                onClose();
            }
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
        return ()=>{
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [
        isOpen,
        onClose
    ]);
    // ...existing code...
    if (!isOpen) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-60 backdrop-blur-sm",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative w-full h-full flex flex-col max-w-full max-h-screen shadow-xl overflow-hidden",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between py-2 pr-4 pl-6 border-b bg-primary flex-shrink-0",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-4",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-lg font-semibold text-white truncate",
                                children: fileName
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/components/PDFViewer/PDFViewer.tsx",
                                lineNumber: 52,
                                columnNumber: 25
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/components/PDFViewer/PDFViewer.tsx",
                            lineNumber: 51,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onClose,
                                className: "p-2 rounded-md text-white hover:text-black hover:bg-gray-200 transition-colors",
                                title: "Close",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    className: "w-5 h-5"
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/components/PDFViewer/PDFViewer.tsx",
                                    lineNumber: 64,
                                    columnNumber: 29
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/components/PDFViewer/PDFViewer.tsx",
                                lineNumber: 59,
                                columnNumber: 25
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/components/PDFViewer/PDFViewer.tsx",
                            lineNumber: 58,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/agent_client/src/components/PDFViewer/PDFViewer.tsx",
                    lineNumber: 50,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 overflow-hidden",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                        src: `${pdfUrl}#toolbar=1&navpanes=1&scrollbar=1&page=1&view=FitH`,
                        className: "w-full h-full border-0",
                        style: {
                            transform: `rotate(${rotation}deg)`,
                            transition: 'transform 0.3s ease'
                        },
                        title: fileName
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/components/PDFViewer/PDFViewer.tsx",
                        lineNumber: 71,
                        columnNumber: 21
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/components/PDFViewer/PDFViewer.tsx",
                    lineNumber: 70,
                    columnNumber: 17
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/agent_client/src/components/PDFViewer/PDFViewer.tsx",
            lineNumber: 48,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "[project]/agent_client/src/components/PDFViewer/PDFViewer.tsx",
        lineNumber: 47,
        columnNumber: 9
    }, this);
}
}),
"[project]/agent_client/src/types/document-type.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/agent_client/src/services/documents/document.service.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/lib/axios.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$types$2f$document$2d$type$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/types/document-type.tsx [app-ssr] (ecmascript)");
;
;
const getUserProfile = async ()=>{
    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get("/whoami/");
    console.log("whoami: " + JSON.stringify(res.data));
    return res.data;
};
async function getAllDocuments() {
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get("/api/documents/list/");
        const docs = res.data.body.results;
        // map dept name to shortcut
        const normalizedDocs = docs.map((doc)=>({
                ...doc,
                department: __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$types$2f$document$2d$type$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["departmentShortMap"][doc.department] || doc.department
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
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get(`/api/documents/${document_id}/`);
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
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/documents/${document_id}/delete/`);
        console.log("delete Document: " + JSON.stringify(res));
        window.location.reload();
    } catch (error) {
        console.log("error delete Document", error);
    }
}
async function softDeleteDocumentActive(document_id) {
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/documents/${document_id}/delete/`);
    } catch (error) {
        console.log("error delete Document", error);
    }
}
async function uploadDocument(document) {
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/api/documents/upload/", document);
        console.log("Uploaded Document: " + JSON.stringify(res));
        return res.data;
    } catch (error) {
        console.log("error uploading Document", error);
        throw error;
    }
}
async function updateDocument(document, id) {
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post(`/api/documents/${id}/upload-version/`, document);
        console.log("Updated Document: " + JSON.stringify(res));
        return res.data;
    } catch (error) {
        console.log("error updating Document", error);
        throw error;
    }
}
async function getDocumentsByPage(page) {
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get(`/api/documents/list/?page=${page}`);
        const { results, next, previous } = res.data.body;
        // short form
        const normalizedDocs = results.map((doc)=>({
                ...doc,
                department: __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$types$2f$document$2d$type$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["departmentShortMap"][doc.department] || doc.department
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
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get(`/api/documents/${documentId}/download/`, {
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
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get(`/api/documents/${documentId}/download/`, {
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
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].patch(`/api/documents/${document_id}/update`);
    } catch (error) {
        console.log("error updating document");
    }
}
async function uploadDocumentNewVersion(document, document_id) {
    try {
        for (let [key, value] of document.entries()){
            console.log(`${key}:`, value);
        }
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post(`/api/documents/${document_id}/upload-version/`, document);
        console.log("Updated Document x: " + JSON.stringify(res));
        return res.data;
    } catch (error) {
        console.log("error updating Document", error);
        throw error;
    }
}
async function updateDocumentVersion(document, document_id) {
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].patch(`/api/documents/${document_id}/update-version/`, document);
        console.log(`Updated Document Version of Specific Version` + JSON.stringify(res.data.body));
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
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get(`/api/documents/list/?is_active=false&page_size=${pageSize}&page=${currentPage}`);
        const { results, count, next, previous } = res.data.body;
        const normalizedDocs = results.map((doc)=>({
                ...doc,
                department: __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$types$2f$document$2d$type$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["departmentShortMap"][doc.department] || doc.department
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
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$axios$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post(`/api/documents/${document_id}/restore/`);
        window.location.reload();
    } catch (error) {
        console.log("error restoring document", error);
    }
}
}),
"[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PDFModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$react$2d$pdf$2f$dist$2f$Document$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Document$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/react-pdf/dist/Document.js [app-ssr] (ecmascript) <export default as Document>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$react$2d$pdf$2f$dist$2f$Page$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Page$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/react-pdf/dist/Page.js [app-ssr] (ecmascript) <export default as Page>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$pdfjs$2d$dist$2f$build$2f$pdf$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__pdfjs$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/pdfjs-dist/build/pdf.mjs [app-ssr] (ecmascript) <export * as pdfjs>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/services/documents/document.service.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpenText$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/book-open-text.js [app-ssr] (ecmascript) <export default as BookOpenText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevrons$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronsDown$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/chevrons-down.js [app-ssr] (ecmascript) <export default as ChevronsDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
const __TURBOPACK__import$2e$meta__ = {
    get url () {
        return `file://${__turbopack_context__.P("agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx")}`;
    }
};
"use client";
;
;
;
;
;
// Configure PDF.js worker
__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$pdfjs$2d$dist$2f$build$2f$pdf$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__pdfjs$3e$__["pdfjs"].GlobalWorkerOptions.workerSrc = new __turbopack_context__.U(__turbopack_context__.r("[project]/agent_client/node_modules/pdfjs-dist/build/pdf.worker.min.mjs (static in ecmascript)")).toString();
function PDFModal({ isOpen, onClose, documentId }) {
    const [numPages, setNumPages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [pdfData, setPdfData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [pageWidth, setPageWidth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("undefined" !== "undefined" && window.innerWidth <= 1024 ? "TURBOPACK unreachable" : 800);
    const [pageNumber, setPageNumber] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const [scrollMode, setScrollMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // Memoized copy of PDF data to avoid unnecessary reloads & DataCloneError
    const fileProp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!pdfData) return null;
        return {
            data: new Uint8Array(pdfData)
        };
    }, [
        pdfData
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return ()=>{
            document.body.style.overflow = "";
        };
    }, [
        isOpen
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const updateWidth = ()=>{
            if (window.innerWidth > 1024) {
                setPageWidth(800);
            } else {
                setPageWidth(window.innerWidth - 10); // small padding
            }
        };
        updateWidth(); // run on mount
        window.addEventListener("resize", updateWidth);
        return ()=>window.removeEventListener("resize", updateWidth);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (isOpen) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["viewDocument"])(documentId).then((data)=>{
                if (data) {
                    setPdfData(new Uint8Array(data));
                    setNumPages(0);
                } else {
                    setPdfData(null);
                }
            }).catch(()=>setPdfData(null));
        }
    }, [
        isOpen,
        documentId
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!isOpen) {
            setPdfData(null);
            setNumPages(0);
        }
    }, [
        isOpen
    ]);
    if (!isOpen) return null;
    const handleBackdropClick = (e)=>{
        if (e.target === e.currentTarget) {
            onClose();
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onClick: handleBackdropClick,
        className: "fixed inset-0 z-50 flex items-center justify-center bg-black m-0 w-screen",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "z-10 btn btn-ghost btn-circle btn-sm bg-black text-white absolute top-1 right-1",
                onClick: ()=>{
                    onClose();
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {}, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                    lineNumber: 108,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                lineNumber: 102,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "z-10 flex justify-center items-center px-2 pt-1 pb-0.5 absolute top-1/2 right-1 bg-gray-900 rounded-md",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: ()=>setScrollMode((prev)=>!prev),
                    children: scrollMode ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevrons$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronsDown$3e$__["ChevronsDown"], {}, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                        lineNumber: 113,
                        columnNumber: 25
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpenText$3e$__["BookOpenText"], {}, void 0, false, {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white rounded shadow-lg w-fit max-w-5xl h-[100%] overflow-auto",
                children: [
                    pdfData ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$react$2d$pdf$2f$dist$2f$Document$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Document$3e$__["Document"], {
                        file: fileProp,
                        onLoadSuccess: ({ numPages })=>setNumPages(numPages),
                        loading: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "Loading PDF..."
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                            lineNumber: 123,
                            columnNumber: 22
                        }, void 0),
                        noData: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "No PDF data available"
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                            lineNumber: 124,
                            columnNumber: 21
                        }, void 0),
                        error: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "Failed to load PDF"
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                            lineNumber: 125,
                            columnNumber: 20
                        }, void 0),
                        children: scrollMode ? Array.from(new Array(numPages), (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$react$2d$pdf$2f$dist$2f$Page$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Page$3e$__["Page"], {
                                pageNumber: i + 1,
                                renderAnnotationLayer: false,
                                renderTextLayer: false,
                                width: pageWidth
                            }, `page_${i + 1}`, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                                lineNumber: 129,
                                columnNumber: 17
                            }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$react$2d$pdf$2f$dist$2f$Page$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Page$3e$__["Page"], {
                            pageNumber: pageNumber,
                            renderAnnotationLayer: false,
                            renderTextLayer: false,
                            width: pageWidth
                        }, `page_${pageNumber}`, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                            lineNumber: 138,
                            columnNumber: 15
                        }, this)
                    }, documentId + (pdfData ? pdfData.byteLength : 0), false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                        lineNumber: 119,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Loading PDF..."
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                        lineNumber: 148,
                        columnNumber: 11
                    }, this),
                    !scrollMode && numPages > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-between items-center p-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "btn btn-sm",
                                onClick: ()=>setPageNumber((p)=>Math.max(p - 1, 1)),
                                disabled: pageNumber <= 1,
                                children: "Prev"
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx",
                                lineNumber: 153,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
}),
"[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MessageCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/bot.js [app-ssr] (ecmascript) <export default as Bot>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/copy.js [app-ssr] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thumbs$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ThumbsUp$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/thumbs-up.js [app-ssr] (ecmascript) <export default as ThumbsUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thumbs$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ThumbsDown$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/thumbs-down.js [app-ssr] (ecmascript) <export default as ThumbsDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Share$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/share.js [app-ssr] (ecmascript) <export default as Share>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/play.js [app-ssr] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/pause.js [app-ssr] (ecmascript) <export default as Pause>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$PDFViewer$2f$PDFViewer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/components/PDFViewer/PDFViewer.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$pdf$2d$modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/services/documents/document.service.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$UserContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/context/UserContext.tsx [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
;
function MessageCard({ message }) {
    const { user, hasDownloadPrivilege } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$UserContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUser"])();
    const [copiedMessage, setCopiedMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isPlaying, setIsPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [currentTime, setCurrentTime] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const audioRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [selectedPdf, setSelectedPdf] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isPDFModalOpen, setIsPDFModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedDocumentId, setSelectedDocumentId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const parsedAnswerData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (message.answer) {
            try {
                const parsed = JSON.parse(message.answer);
                if (parsed && parsed.answers && parsed.answers.length > 0) {
                    return parsed.answers[0];
                }
            } catch (error) {
                console.error("Failed to parse message answer JSON:", error);
            }
        }
        return null;
    }, [
        message.answer
    ]);
    const referenceName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        return parsedAnswerData?.reference_name || parsedAnswerData?.file_name?.replace('.pdf', '') || null;
    }, [
        parsedAnswerData
    ]);
    const docId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        return parsedAnswerData?.doc_id || null;
    }, [
        parsedAnswerData
    ]);
    const handleCopyMessage = async (content, messageId)=>{
        if (navigator.clipboard && navigator.clipboard.writeText) {
            try {
                await navigator.clipboard.writeText(content);
                setCopiedMessage(messageId);
                setTimeout(()=>setCopiedMessage(null), 2000);
            } catch (err) {
                console.error("Failed to copy message using Clipboard API:", err);
                alert("Failed to copy message. Please try again or copy manually.");
            }
        } else {
            // Fallback for browsers that do not support the Clipboard API
            // This method is deprecated but can be used as a last resort
            const textArea = document.createElement("textarea");
            textArea.value = content;
            textArea.style.position = "fixed"; // Avoid scrolling to bottom
            textArea.style.left = "-9999px"; // Move off-screen
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            try {
                document.execCommand('copy');
                setCopiedMessage(messageId);
                setTimeout(()=>setCopiedMessage(null), 2000);
            } catch (err) {
                console.error("Fallback: Failed to copy message using execCommand:", err);
                alert("Copy to clipboard is not supported in this browser. Please copy the text manually.");
            } finally{
                document.body.removeChild(textArea);
            }
        }
    };
    const handleViewPdf = async (fileUrl, fileName, documentId)=>{
        if (hasDownloadPrivilege) {
            if (documentId) {
                try {
                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["viewDocumentDownloadPrivilege"])(documentId);
                } catch (error) {
                    console.error("Failed to access document:", error);
                }
            }
            setSelectedPdf({
                url: fileUrl,
                name: fileName
            });
        } else {
            if (documentId) {
                setSelectedDocumentId(documentId);
                setIsPDFModalOpen(true);
            } else {
                console.warn("Document ID required for view-only access");
                alert("Document viewing requires proper authentication. Please contact your administrator.");
            }
        }
    };
    const togglePlayback = ()=>{
        let audioSrc = null;
        let useBlob = false;
        if (message.voiceUrl) {
            audioSrc = message.voiceUrl;
        } else if (message.voiceBlob) {
            audioSrc = URL.createObjectURL(message.voiceBlob);
            useBlob = true;
        }
        if (!audioSrc) {
            console.error("No audio source available");
            return;
        }
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
                setIsPlaying(false);
            } else {
                audioRef.current.play().catch((error)=>{
                    console.error("Failed to resume audio:", error);
                    setIsPlaying(false);
                });
                setIsPlaying(true);
            }
        } else {
            const audio = new Audio(audioSrc);
            audioRef.current = audio;
            audio.onended = ()=>{
                setIsPlaying(false);
                setCurrentTime(0);
                if (useBlob && audioSrc) {
                    URL.revokeObjectURL(audioSrc);
                }
            };
            audio.ontimeupdate = ()=>{
                setCurrentTime(audio.currentTime);
            };
            audio.onerror = (error)=>{
                console.error("Error loading/playing audio:", error);
                if (!useBlob && message.voiceBlob) {
                    console.log("Server audio failed, trying blob fallback");
                    setIsPlaying(false);
                    audioRef.current = null;
                    setTimeout(()=>{
                        const blobUrl = URL.createObjectURL(message.voiceBlob);
                        const fallbackAudio = new Audio(blobUrl);
                        audioRef.current = fallbackAudio;
                        fallbackAudio.onended = ()=>{
                            setIsPlaying(false);
                            setCurrentTime(0);
                            URL.revokeObjectURL(blobUrl);
                        };
                        fallbackAudio.ontimeupdate = ()=>{
                            setCurrentTime(fallbackAudio.currentTime);
                        };
                        fallbackAudio.play().then(()=>{
                            setIsPlaying(true);
                        }).catch((err)=>{
                            console.error("Fallback blob audio also failed:", err);
                            setIsPlaying(false);
                            URL.revokeObjectURL(blobUrl);
                        });
                    }, 100);
                    return;
                }
                setIsPlaying(false);
                if (useBlob && audioSrc) {
                    URL.revokeObjectURL(audioSrc);
                }
            };
            audio.play().then(()=>{
                setIsPlaying(true);
            }).catch((error)=>{
                console.error("Failed to play audio:", error);
                setIsPlaying(false);
            });
        }
    };
    const formatTime = (seconds)=>{
        if (!seconds || isNaN(seconds) || !isFinite(seconds)) {
            return "0:00";
        }
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, "0")}`;
    };
    const getAudioDuration = ()=>{
        if (audioRef.current && audioRef.current.duration && !isNaN(audioRef.current.duration)) {
            return audioRef.current.duration;
        }
        if (message.voiceDuration && message.voiceDuration > 0) {
            return message.voiceDuration;
        }
        return 0;
    };
    const progress = (()=>{
        const duration = getAudioDuration();
        return duration > 0 ? currentTime / duration * 100 : 0;
    })();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full mb-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `max-w-[90%] md:max-w-[80%] flex items-end gap-2 sm:gap-3 py-1 sm:py-2
                ${message.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto flex-row"}`,
                        children: [
                            message.sender === "bot" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-accent rounded-full flex items-center justify-center shadow-sm",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__["Bot"], {
                                    className: "text-primary w-5 h-5 sm:w-7 sm:h-7"
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                    lineNumber: 262,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                lineNumber: 261,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col max-w-full min-w-0",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `flex flex-col px-3 py-2 sm:px-4 sm:py-3 shadow-xs
                        ${message.sender === "user" ? "bg-primary text-white rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-none" : "font-normal border-gray-100 border-2 rounded-tl-2xl rounded-tr-2xl rounded-bl-none rounded-br-2xl"}`,
                                    children: [
                                        message.isVoice && (message.voiceBlob || message.voiceUrl) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col gap-2 min-w-[200px] max-w-[240px] w-full",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: togglePlayback,
                                                            className: "flex-shrink-0",
                                                            children: isPlaying ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__["Pause"], {
                                                                className: `w-5 h-5 ${message.sender === "user" ? "text-white" : "text-gray-700"}`
                                                            }, void 0, false, {
                                                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                                lineNumber: 280,
                                                                columnNumber: 25
                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                                                className: `w-5 h-5 ${message.sender === "user" ? "text-white" : "text-gray-700"}`
                                                            }, void 0, false, {
                                                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                                lineNumber: 288,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                            lineNumber: 278,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-px flex-1",
                                                            children: [
                                                                ...Array(45)
                                                            ].map((_, i)=>{
                                                                const height = Math.random() * 0.6 + 0.4;
                                                                const isActive = progress > i / 45 * 100;
                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: `w-px rounded-full transition-all duration-300 ${message.sender === "user" ? isActive ? "bg-white" : "bg-white bg-opacity-40" : isActive ? "bg-primary" : "bg-gray-300"}`,
                                                                    style: {
                                                                        height: `${height * 16}px`
                                                                    }
                                                                }, i, false, {
                                                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                                    lineNumber: 303,
                                                                    columnNumber: 27
                                                                }, this);
                                                            })
                                                        }, void 0, false, {
                                                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                            lineNumber: 298,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                    lineNumber: 277,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-between items-center text-xs",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: message.sender === "user" ? "text-white text-opacity-80" : "text-gray-500",
                                                            children: (()=>{
                                                                const duration = getAudioDuration();
                                                                return isPlaying && duration > 0 ? formatTime(duration - currentTime) : formatTime(duration);
                                                            })()
                                                        }, void 0, false, {
                                                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                            lineNumber: 322,
                                                            columnNumber: 21
                                                        }, this),
                                                        message.sender === "user" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-xs opacity-75 mt-1 text-right",
                                                            children: message.timestamp
                                                        }, void 0, false, {
                                                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                            lineNumber: 337,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                    lineNumber: 321,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                            lineNumber: 276,
                                            columnNumber: 17
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "break-words text-sm sm:text-base leading-relaxed",
                                            children: message.isTyping ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "italic text-gray-500 animate-pulse",
                                                children: "Bot is typing..."
                                            }, void 0, false, {
                                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                lineNumber: 346,
                                                columnNumber: 21
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: `whitespace-pre-wrap font-sans ${message.sender === "user" ? "text-white" : "text-black"}`,
                                                children: parsedAnswerData?.text || message.content
                                            }, void 0, false, {
                                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                lineNumber: 350,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                            lineNumber: 344,
                                            columnNumber: 17
                                        }, this),
                                        message.sender === "user" && !message.isVoice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs opacity-75 mt-1 text-right",
                                            children: message.timestamp
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                            lineNumber: 362,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                    lineNumber: 267,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                lineNumber: 266,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                        lineNumber: 252,
                        columnNumber: 9
                    }, this),
                    message.sender === "bot" && message.fileUrl && message.hasReferences && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mr-auto flex",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 mr-2 sm:mr-3"
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                lineNumber: 372,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2 max-w-sm sm:max-w-md",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 p-1 pr-3 rounded-2xl border border-gray-200 hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 cursor-pointer",
                                        onClick: ()=>handleViewPdf(message.fileUrl, parsedAnswerData?.title || message.fileName || "PDF Document", message.docId),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-shrink-0",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    src: "/PDFicon.svg",
                                                    alt: "PDF",
                                                    width: 40,
                                                    height: 40,
                                                    className: "w-10 h-10 sm:w-12 sm:h-12"
                                                }, void 0, false, {
                                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                    lineNumber: 385,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                lineNumber: 384,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1 min-w-0",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm sm:text-base font-medium text-gray-900 truncate mb-1 hover:text-primary transition-colors",
                                                    children: parsedAnswerData?.title || message.fileName || "PDF Document"
                                                }, void 0, false, {
                                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                    lineNumber: 394,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                lineNumber: 393,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                        lineNumber: 374,
                                        columnNumber: 15
                                    }, this),
                                    message.published_date?.trim() && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-primary",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-primary text-sm m-1",
                                            children: [
                                                "Published:",
                                                " ",
                                                message.published_date ? new Date(message.published_date).toLocaleDateString("en-GB", {
                                                    day: "2-digit",
                                                    month: "2-digit",
                                                    year: "numeric"
                                                }) : ""
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                            lineNumber: 402,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                        lineNumber: 401,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                lineNumber: 373,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                        lineNumber: 371,
                        columnNumber: 11
                    }, this),
                    message.sender === "bot" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mr-auto flex mt-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 mr-2 sm:mr-3"
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                lineNumber: 423,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>handleCopyMessage(message.content, message.id),
                                                className: "text-gray-600 hover:text-gray-800 transition-all duration-200 hover:scale-125",
                                                title: "Copy message",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                                                    className: "w-3 h-3 sm:w-4 sm:h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                    lineNumber: 431,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                lineNumber: 426,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "text-gray-600 hover:text-green-600 transition-all duration-200 hover:scale-125",
                                                title: "Good response",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thumbs$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ThumbsUp$3e$__["ThumbsUp"], {
                                                    className: "w-3 h-3 sm:w-4 sm:h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                    lineNumber: 437,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                lineNumber: 433,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "text-gray-600 hover:text-red-600 transition-all duration-200 hover:scale-125",
                                                title: "Poor response",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thumbs$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ThumbsDown$3e$__["ThumbsDown"], {
                                                    className: "w-3 h-3 sm:w-4 sm:h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                    lineNumber: 443,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                lineNumber: 439,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "text-gray-600 hover:text-blue-600 transition-all duration-200 hover:scale-125",
                                                title: "Share message",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Share$3e$__["Share"], {
                                                    className: "w-3 h-3 sm:w-4 sm:h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                    lineNumber: 449,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                                lineNumber: 445,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                        lineNumber: 425,
                                        columnNumber: 15
                                    }, this),
                                    copiedMessage === message.id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-xs sm:text-sm text-green-600 mt-2 font-medium",
                                        children: "✓ Copied to clipboard"
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                        lineNumber: 454,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                                lineNumber: 424,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                        lineNumber: 422,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                lineNumber: 251,
                columnNumber: 7
            }, this),
            selectedPdf && hasDownloadPrivilege && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$PDFViewer$2f$PDFViewer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                isOpen: !!selectedPdf,
                onClose: ()=>setSelectedPdf(null),
                pdfUrl: selectedPdf.url,
                fileName: selectedPdf.name
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                lineNumber: 464,
                columnNumber: 9
            }, this),
            !hasDownloadPrivilege && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$pdf$2d$modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                isOpen: isPDFModalOpen,
                onClose: ()=>{
                    setIsPDFModalOpen(false);
                    setSelectedDocumentId("");
                },
                documentId: selectedDocumentId
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx",
                lineNumber: 473,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}
}),
"[project]/agent_client/src/lib/chat-message-transform.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>transformBackendMessage
]);
function transformBackendMessage(msg, existingUserMessage) {
    const API_BASE_URL = ("TURBOPACK compile-time value", "http://172.27.48.1:8000");
    const isVoiceInput = msg.input_data?.input_type === "voice";
    const voiceFileUrl = msg.input_data?.voice_file;
    const transcribedText = msg.input_data?.content || msg.question;
    // Only define if voice input exists
    let constructedVoiceUrl = undefined;
    if (isVoiceInput && voiceFileUrl) {
        // Add /media/protected prefix to the voice file path
        constructedVoiceUrl = `${API_BASE_URL}/${voiceFileUrl}`;
    }
    // Debug logging for voice (including transcribed text)
    if (isVoiceInput) {
        console.log("Voice input detected:", {
            originalPath: voiceFileUrl,
            constructedUrl: constructedVoiceUrl,
            voiceDuration: msg.input_data?.voice_duration,
            transcribedText: transcribedText,
            hasExistingMessage: !!existingUserMessage
        });
        console.log("🎤 Transcribed Text:", transcribedText);
    }
    // Build user message
    const userMsg = {
        id: `${msg.id}-q`,
        sender: "user",
        content: isVoiceInput ? "" : msg.question,
        timestamp: new Date(msg.created_at).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        }),
        isVoice: isVoiceInput,
        // For voice messages: use server URL but keep frontend duration
        voiceUrl: constructedVoiceUrl,
        voiceDuration: existingUserMessage?.voiceDuration || msg.input_data?.voice_duration || undefined
    };
    const answer = msg.answer;
    const NO_DOCUMENT_MESSAGE = "No relevant information found. Please try again.";
    // If bot sends multiple chunks/files
    if (answer && Array.isArray(answer)) {
        const botMsgs = answer.map((item, idx)=>{
            const fileName = item.file_name;
            const fileExtension = fileName ? fileName.split('.').pop()?.toLowerCase() : undefined;
            return {
                id: `${msg.id}-a-${idx}`,
                sender: "bot",
                content: (item.text || item.answer || "").replace(/ - /g, "\n- "),
                timestamp: userMsg.timestamp,
                fileName: fileName,
                fileUrl: fileName ? `${API_BASE_URL}/media/protected/documents/${fileName}` : undefined,
                docId: item.file_id || item.doc_id,
                published_date: item.published_date || undefined,
                fileType: fileExtension,
                hasReferences: true
            };
        });
        return [
            userMsg,
            ...botMsgs
        ];
    }
    // If bot sends single string
    if (typeof answer === "string" && answer.trim() !== "") {
        const hasReferences = answer !== NO_DOCUMENT_MESSAGE;
        const botMsg = {
            id: `${msg.id}-a`,
            sender: "bot",
            content: answer,
            timestamp: userMsg.timestamp,
            hasReferences: hasReferences
        };
        return [
            userMsg,
            botMsg
        ];
    }
    // Only user message (e.g., waiting for bot)
    return [
        userMsg
    ];
}
}),
"[externals]/node:path [external] (node:path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),
"[externals]/node:path [external] (node:path, cjs) <export default as minpath>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "minpath",
    ()=>__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
}),
"[externals]/node:process [external] (node:process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:process", () => require("node:process"));

module.exports = mod;
}),
"[externals]/node:process [external] (node:process, cjs) <export default as minproc>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "minproc",
    ()=>__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$process__$5b$external$5d$__$28$node$3a$process$2c$__cjs$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$process__$5b$external$5d$__$28$node$3a$process$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:process [external] (node:process, cjs)");
}),
"[externals]/node:url [external] (node:url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:url", () => require("node:url"));

module.exports = mod;
}),
"[externals]/node:url [external] (node:url, cjs) <export fileURLToPath as urlToPath>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "urlToPath",
    ()=>__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$url__$5b$external$5d$__$28$node$3a$url$2c$__cjs$29$__["fileURLToPath"]
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$url__$5b$external$5d$__$28$node$3a$url$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:url [external] (node:url, cjs)");
}),
"[project]/agent_client/src/app/(main)/_chatbot/(components)/message-actions.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MessageActions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/copy.js [app-ssr] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thumbs$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ThumbsUp$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/thumbs-up.js [app-ssr] (ecmascript) <export default as ThumbsUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thumbs$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ThumbsDown$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/thumbs-down.js [app-ssr] (ecmascript) <export default as ThumbsDown>");
"use client";
;
;
function MessageActions({ msgId, content, copiedMessage, onCopy }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-5 mt-3 pt-2 px-2 border-t border-base-content/10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>onCopy(content, msgId),
                className: "text-gray-600 hover:text-gray-800 transition-all duration-200 hover:scale-110",
                title: "Copy message",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                    className: "w-3 h-3 sm:w-4 sm:h-4"
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-actions.tsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-actions.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "text-gray-600 hover:text-green-600 transition-all duration-200 hover:scale-110",
                title: "Good response",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thumbs$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ThumbsUp$3e$__["ThumbsUp"], {
                    className: "w-3 h-3 sm:w-4 sm:h-4"
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-actions.tsx",
                    lineNumber: 32,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-actions.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "text-gray-600 hover:text-red-600 transition-all duration-200 hover:scale-110",
                title: "Poor response",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thumbs$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ThumbsDown$3e$__["ThumbsDown"], {
                    className: "w-3 h-3 sm:w-4 sm:h-4"
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-actions.tsx",
                    lineNumber: 38,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-actions.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            copiedMessage === msgId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-xs sm:text-sm text-green-600 animate-fade-in",
                children: "✓ Copied to clipboard"
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-actions.tsx",
                lineNumber: 46,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/message-actions.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
}),
"[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FullResponseBox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/react-markdown/lib/index.js [app-ssr] (ecmascript) <export Markdown as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$message$2d$actions$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_chatbot/(components)/message-actions.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$PDFViewer$2f$PDFViewer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/components/PDFViewer/PDFViewer.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$pdf$2d$modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/services/documents/document.service.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$UserContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/context/UserContext.tsx [app-ssr] (ecmascript)");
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
function FullResponseBox({ msg, copiedMessage, onCopy, onClose }) {
    const { user, hasDownloadPrivilege } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$UserContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUser"])();
    // PDF Modal states
    const [selectedPdf, setSelectedPdf] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isPDFModalOpen, setIsPDFModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedDocumentId, setSelectedDocumentId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const handleViewPdf = async (url, name, documentId)=>{
        if (hasDownloadPrivilege) {
            setSelectedPdf({
                url,
                name
            });
        } else {
            if (documentId) {
                try {
                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["viewDocumentDownloadPrivilege"])(documentId);
                    setSelectedDocumentId(documentId);
                    setIsPDFModalOpen(true);
                } catch (error) {
                    console.error("Error accessing document:", error);
                }
            }
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4",
                onClick: (e)=>{
                    if (e.target === e.currentTarget) onClose();
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-base-100 rounded-xl shadow-lg w-full max-w-2xl max-h-[80vh] flex flex-col",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-between items-center border-b border-base-content/30 px-4 py-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-lg md:text-xl font-semibold text-primary",
                                    children: "Full Response"
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                                    lineNumber: 69,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: onClose,
                                    className: "text-gray-600 hover:text-gray-900",
                                    "aria-label": "Close modal",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        className: "w-5 h-5"
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                                        lineNumber: 77,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                                    lineNumber: 72,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                            lineNumber: 68,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-4 text-sm md:text-lg overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                                    children: msg.content
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                                    lineNumber: 82,
                                    columnNumber: 13
                                }, this),
                                msg.published_date?.trim() && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-primary",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-primary text-sm m-1",
                                        children: [
                                            "Published:",
                                            " ",
                                            msg.published_date ? new Date(msg.published_date).toLocaleDateString("en-GB", {
                                                day: "2-digit",
                                                month: "2-digit",
                                                year: "numeric"
                                            }) : ""
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                                        lineNumber: 85,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                                    lineNumber: 84,
                                    columnNumber: 15
                                }, this),
                                msg.fileUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-3 flex items-center gap-2 p-2 pr-3 rounded-2xl border border-base-content/10 hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 cursor-pointer",
                                    onClick: ()=>handleViewPdf(msg.fileUrl, msg.fileName || "PDF Document", msg.docId),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-shrink-0",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                src: "/PDFicon.svg",
                                                alt: "PDF",
                                                width: 40,
                                                height: 40,
                                                className: "w-10 h-10 sm:w-12 sm:h-12"
                                            }, void 0, false, {
                                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                                                lineNumber: 110,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                                            lineNumber: 109,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1 min-w-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm sm:text-base font-medium truncate mb-1 hover:text-primary transition-colors",
                                                    children: msg.fileName || "PDF Document"
                                                }, void 0, false, {
                                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                                                    lineNumber: 119,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-base-content/60",
                                                    children: hasDownloadPrivilege ? "Download Available" : "View Only"
                                                }, void 0, false, {
                                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                                                    lineNumber: 123,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                                            lineNumber: 118,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                                    lineNumber: 99,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$message$2d$actions$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    msgId: msg.id,
                                    content: msg.content,
                                    copiedMessage: copiedMessage,
                                    onCopy: onCopy
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                                    lineNumber: 130,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                            lineNumber: 81,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                    lineNumber: 66,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, this),
            selectedPdf && hasDownloadPrivilege && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$components$2f$PDFViewer$2f$PDFViewer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                pdfUrl: selectedPdf.url,
                fileName: selectedPdf.name,
                isOpen: true,
                onClose: ()=>setSelectedPdf(null)
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                lineNumber: 142,
                columnNumber: 9
            }, this),
            isPDFModalOpen && selectedDocumentId && !hasDownloadPrivilege && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$pdf$2d$modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                documentId: selectedDocumentId,
                isOpen: isPDFModalOpen,
                onClose: ()=>{
                    setIsPDFModalOpen(false);
                    setSelectedDocumentId("");
                }
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx",
                lineNumber: 152,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}
}),
"[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/react-markdown/lib/index.js [app-ssr] (ecmascript) <export Markdown as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$message$2d$actions$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_chatbot/(components)/message-actions.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$full$2d$response$2d$box$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_chatbot/(components)/full-response-box.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$pdf$2d$modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_document-management/(components)/pdf-modal.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/services/documents/document.service.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$UserContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/context/UserContext.tsx [app-ssr] (ecmascript)");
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
function ResponseCard({ msg, idx, isInGrid = true, userRole }) {
    const { user, hasDownloadPrivilege } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$UserContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUser"])();
    const [copiedMessage, setCopiedMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isModalOpen, setIsModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // Removed unused 'selectedPdf' variable
    const [isPDFModalOpen, setIsPDFModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedDocumentId, setSelectedDocumentId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const handleCopyMessage = async (content, messageId)=>{
        try {
            await navigator.clipboard.writeText(content);
            setCopiedMessage(messageId);
            setTimeout(()=>setCopiedMessage(null), 2000);
        } catch (err) {
            console.error("Failed to copy message:", err);
        }
    };
    const handleViewPdf = async (fileUrl, fileName, documentId)=>{
        console.log("res-card: " + JSON.stringify(user));
        if (user && hasDownloadPrivilege) {
            if (documentId) {
                try {
                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$documents$2f$document$2e$service$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["viewDocumentDownloadPrivilege"])(documentId);
                } catch (error) {
                    console.error("Failed to access document:", error);
                }
            }
        // Removed unused 'selectedPdf' variable assignment
        } else {
            if (documentId) {
                setSelectedDocumentId(documentId);
                setIsPDFModalOpen(true);
            } else {
                console.warn("Document ID required for view-only access");
                alert("Document viewing requires proper authentication. Please contact your administrator.");
            }
        }
    };
    const needsTruncation = isInGrid && (msg.content.split("\n").length > 10 || msg.content.length > 600);
    const showReferences = msg.fileUrl && msg.hasReferences && !msg.content.includes("No relevant information found") && !msg.content.includes("ឯកសារមិនមានព័ត៌មានពាក់ព័ន្ធនឹងចម្លើយសំណួររបស់អ្នក");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-base-100 flex flex-col h-fit text-base-content rounded-2xl px-4 py-3 shadow-sm hover:shadow-md transition-all duration-200",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-primary font-semibold mb-2 flex-shrink-0",
                        children: [
                            "Response #",
                            idx + 1
                        ]
                    }, void 0, true, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                        lineNumber: 85,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-sm sm:text-base leading-relaxed",
                        children: needsTruncation ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative flex flex-col",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "break-words transition-all duration-300 max-h-[240px] overflow-y-auto pr-2",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                                        children: msg.content
                                    }, void 0, false, {
                                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                                        lineNumber: 93,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                                    lineNumber: 92,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setIsModalOpen(true),
                                    className: "hover:cursor-pointer text-primary hover:text-primary/80 text-right text-sm font-medium mt-2 transition-colors duration-200 self-start flex-shrink-0",
                                    children: "See more"
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                                    lineNumber: 95,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                            lineNumber: 91,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "break-words",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                                children: msg.content
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                                lineNumber: 104,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                            lineNumber: 103,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                        lineNumber: 89,
                        columnNumber: 9
                    }, this),
                    showReferences && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-3 flex items-center gap-2 p-2 pr-3 rounded-2xl border border-base-content/10 hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 cursor-pointer flex-shrink-0",
                        onClick: ()=>handleViewPdf(msg.fileUrl, msg.fileName || "PDF Document", msg.docId),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-shrink-0",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    src: "/PDFicon.svg",
                                    alt: "PDF",
                                    width: 40,
                                    height: 40,
                                    className: "w-8 h-8 sm:w-10 sm:h-10 md:w-8 md:h-8 lg:w-10 lg:h-10"
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                                    lineNumber: 121,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                                lineNumber: 120,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 min-w-0",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs sm:text-sm md:text-xs lg:text-sm font-medium truncate hover:text-primary transition-colors",
                                    children: (()=>{
                                        try {
                                            if (!msg.fileName) return "PDF Document";
                                            const newFileName = msg.fileName.replace(/_\d+(?=\.pdf$)/, "");
                                            return newFileName || msg.fileName;
                                        } catch  {
                                            return msg.fileName || "PDF Document";
                                        }
                                    })()
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                                    lineNumber: 130,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                                lineNumber: 129,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                        lineNumber: 110,
                        columnNumber: 11
                    }, this),
                    msg.published_date?.trim() && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-primary",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-primary text-sm m-1",
                            children: [
                                'Published: "',
                                msg.published_date ? new Date(msg.published_date).toLocaleDateString("en-GB", {
                                    day: "2-digit",
                                    month: "2-digit",
                                    year: "numeric"
                                }) : ""
                            ]
                        }, void 0, true, {
                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                            lineNumber: 150,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                        lineNumber: 149,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-shrink-0 mt-3",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$message$2d$actions$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            msgId: msg.id,
                            content: msg.content,
                            copiedMessage: copiedMessage,
                            onCopy: handleCopyMessage
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                            lineNumber: 164,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                        lineNumber: 163,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, this),
            isModalOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$full$2d$response$2d$box$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                msg: msg,
                copiedMessage: copiedMessage,
                onCopy: handleCopyMessage,
                onClose: ()=>setIsModalOpen(false),
                userRole: userRole
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                lineNumber: 174,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_document$2d$management$2f28$components$292f$pdf$2d$modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                isOpen: isPDFModalOpen,
                onClose: ()=>{
                    setIsPDFModalOpen(false);
                    setSelectedDocumentId("");
                },
                documentId: selectedDocumentId
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx",
                lineNumber: 183,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
const __TURBOPACK__default__export__ = ResponseCard;
}),
"[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BotMultiMessageCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/bot.js [app-ssr] (ecmascript) <export default as Bot>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__ = __turbopack_context__.i("[project]/agent_client/node_modules/lucide-react/dist/esm/icons/chevron-up.js [app-ssr] (ecmascript) <export default as ChevronUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$response$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_chatbot/(components)/response-card.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function BotMultiMessageCard({ messages, userRole }) {
    const [showAll, setShowAll] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    if (!messages.length) return null;
    const isSingleResponse = messages.length === 1;
    const isManyResponses = messages.length >= 5;
    const displayedMessages = isManyResponses && !showAll ? messages.slice(0, 4) : messages;
    const getColumnDistribution = (msgs)=>{
        const leftColumn = [];
        const rightColumn = [];
        msgs.forEach((msg, idx)=>{
            if (idx % 2 === 0) {
                leftColumn.push(msg);
            } else {
                rightColumn.push(msg);
            }
        });
        return {
            leftColumn,
            rightColumn
        };
    };
    const renderSingleResponse = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$response$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                msg: messages[0],
                idx: 0,
                isInGrid: false,
                userRole: userRole
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this)
        }, void 0, false, {
            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
            lineNumber: 43,
            columnNumber: 5
        }, this);
    const renderTwoResponses = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 md:items-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$response$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    msg: displayedMessages[0],
                    idx: 0,
                    isInGrid: true,
                    userRole: userRole
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                    lineNumber: 55,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$response$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    msg: displayedMessages[1],
                    idx: 1,
                    isInGrid: true,
                    userRole: userRole
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                    lineNumber: 61,
                    columnNumber: 7
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
            lineNumber: 54,
            columnNumber: 5
        }, this);
    const renderThreeResponses = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 md:items-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full flex items-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$response$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        msg: displayedMessages[0],
                        idx: 0,
                        isInGrid: true,
                        userRole: userRole
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                    lineNumber: 72,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col gap-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$response$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            msg: displayedMessages[1],
                            idx: 1,
                            isInGrid: true,
                            userRole: userRole
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                            lineNumber: 81,
                            columnNumber: 9
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$response$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            msg: displayedMessages[2],
                            idx: 2,
                            isInGrid: true,
                            userRole: userRole
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                            lineNumber: 87,
                            columnNumber: 9
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                    lineNumber: 80,
                    columnNumber: 7
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
            lineNumber: 71,
            columnNumber: 5
        }, this);
    const renderOddResponses = ()=>{
        const totalResponses = displayedMessages.length;
        const leftColumnCount = Math.floor(totalResponses / 2);
        const leftColumnResponses = displayedMessages.slice(0, leftColumnCount);
        const rightColumnResponses = displayedMessages.slice(leftColumnCount);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 md:items-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col gap-4 items-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-4 w-full",
                        children: leftColumnResponses.map((msg, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$response$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                msg: msg,
                                idx: idx,
                                isInGrid: true,
                                userRole: userRole
                            }, msg.id, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                                lineNumber: 109,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                        lineNumber: 107,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                    lineNumber: 106,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col gap-4",
                    children: rightColumnResponses.map((msg, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$response$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            msg: msg,
                            idx: leftColumnCount + idx,
                            isInGrid: true,
                            userRole: userRole
                        }, msg.id, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                            lineNumber: 121,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                    lineNumber: 119,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
            lineNumber: 105,
            columnNumber: 7
        }, this);
    };
    const renderEvenResponses = ()=>{
        if (displayedMessages.length === 4) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 md:items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$response$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                msg: displayedMessages[0],
                                idx: 0,
                                isInGrid: true,
                                userRole: userRole
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                                lineNumber: 139,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$response$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                msg: displayedMessages[2],
                                idx: 2,
                                isInGrid: true,
                                userRole: userRole
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                                lineNumber: 145,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                        lineNumber: 138,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$response$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                msg: displayedMessages[1],
                                idx: 1,
                                isInGrid: true,
                                userRole: userRole
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                                lineNumber: 153,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$response$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                msg: displayedMessages[3],
                                idx: 3,
                                isInGrid: true,
                                userRole: userRole
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                                lineNumber: 159,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                        lineNumber: 152,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                lineNumber: 137,
                columnNumber: 9
            }, this);
        } else {
            const { leftColumn, rightColumn } = getColumnDistribution(displayedMessages);
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 md:items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-4",
                        children: leftColumn.map((msg)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$response$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                msg: msg,
                                idx: messages.indexOf(msg),
                                isInGrid: true,
                                userRole: userRole
                            }, msg.id, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                                lineNumber: 175,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                        lineNumber: 173,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-4",
                        children: rightColumn.map((msg)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$response$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                msg: msg,
                                idx: messages.indexOf(msg),
                                isInGrid: true,
                                userRole: userRole
                            }, msg.id, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                                lineNumber: 186,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                        lineNumber: 184,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                lineNumber: 172,
                columnNumber: 9
            }, this);
        }
    };
    const renderResponses = ()=>{
        if (isSingleResponse) {
            return renderSingleResponse();
        } else if (displayedMessages.length === 2) {
            return renderTwoResponses();
        } else if (displayedMessages.length === 3) {
            return renderThreeResponses();
        } else if (displayedMessages.length % 2 === 1) {
            return renderOddResponses();
        } else {
            return renderEvenResponses();
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full mb-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-[90%] md:max-w-[80%] mr-auto flex flex-col gap-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2 mb-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-[#EDD8E2] rounded-full flex items-center justify-center shadow-sm",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__["Bot"], {
                                className: "text-primary w-5 h-5 sm:w-7 sm:h-7"
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                                lineNumber: 219,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                            lineNumber: 218,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-primary font-semibold",
                            children: [
                                messages.length,
                                " Response",
                                messages.length > 1 ? "s" : "",
                                "."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                            lineNumber: 221,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                    lineNumber: 217,
                    columnNumber: 9
                }, this),
                renderResponses(),
                isManyResponses && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex justify-center mt-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setShowAll(!showAll),
                        className: "flex items-center gap-2 px-4 py-2 bg-[#EDD8E2] text-[#A53C6F] rounded-lg hover:bg-[#A53C6F] hover:text-white transition-all duration-200 font-medium cursor-pointer",
                        children: showAll ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                                    lineNumber: 236,
                                    columnNumber: 19
                                }, this),
                                "Show Less"
                            ]
                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                                    lineNumber: 241,
                                    columnNumber: 19
                                }, this),
                                "See More (",
                                messages.length - 4,
                                " more)"
                            ]
                        }, void 0, true)
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                        lineNumber: 230,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
                    lineNumber: 229,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
            lineNumber: 216,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx",
        lineNumber: 215,
        columnNumber: 5
    }, this);
}
}),
"[project]/agent_client/src/app/(main)/_chatbot/[[...id]]/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Chatbot
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$ChatInput$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_chatbot/(components)/ChatInput.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$message$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_chatbot/(components)/message-card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$chat$2d$message$2d$transform$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/lib/chat-message-transform.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$bot$2d$multi$2d$message$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/app/(main)/_chatbot/(components)/bot-multi-message-card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/node_modules/@tanstack/react-query/build/modern/useMutation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$chats$2f$chat$2e$service$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/services/chats/chat.service.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$ChatContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/context/ChatContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$UserContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/agent_client/src/context/UserContext.tsx [app-ssr] (ecmascript)");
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
const useSidebarState = ()=>{
    const [sidebarOpen, setSidebarOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const checkSidebarState = ()=>{
            const sidebarElement = document.querySelector('[class*="w-[240px]"]');
            if (sidebarElement) {
                setSidebarOpen(sidebarElement.classList.contains("w-[240px]"));
            }
        };
        checkSidebarState();
        const observer = new MutationObserver(checkSidebarState);
        const sidebarContainer = document.querySelector(".flex.h-screen > div:first-child");
        if (sidebarContainer) {
            observer.observe(sidebarContainer, {
                attributes: true,
                attributeFilter: [
                    "class"
                ]
            });
        }
        return ()=>observer.disconnect();
    }, []);
    return sidebarOpen;
};
function Chatbot() {
    const { messages, setMessages, isChatStarted, setIsChatStarted, currentSessionId, setCurrentSessionId } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$ChatContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useChatContext"])();
    const { user: currentUser, hasDownloadPrivilege } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$context$2f$UserContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUser"])();
    const [windowWidth, setWindowWidth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const messagesEndRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const sidebarOpen = useSidebarState();
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useParams"])();
    const sessionId = params.id;
    const sendMessageMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: ({ text, formData })=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$chats$2f$chat$2e$service$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["askBot"])(sessionId, text, formData),
        onSuccess: (data)=>{
            const backendMessages = data.body;
            setMessages((prev)=>{
                const withoutTyping = prev.filter((msg)=>msg.id !== "bot-typing");
                const existingUserMessage = withoutTyping.find((msg)=>msg.id === "user-input");
                const chatMessages = (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$chat$2d$message$2d$transform$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])(backendMessages, existingUserMessage);
                const withoutUserInput = withoutTyping.filter((msg)=>msg.id !== "user-input");
                return [
                    ...withoutUserInput,
                    ...chatMessages
                ];
            });
        },
        onError: ()=>{
            setMessages((prev)=>prev.filter((msg)=>![
                        "bot-typing",
                        "user-input"
                    ].includes(msg.id)));
            alert("Failed to send message");
        }
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const loadSession = async ()=>{
            if (!params.id || currentSessionId === params.id) return;
            try {
                const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$services$2f$chats$2f$chat$2e$service$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getChatSessionMessages"])(params.id);
                const backendMessages = data?.body?.messages || [];
                const chatMessages = backendMessages.flatMap(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$lib$2f$chat$2d$message$2d$transform$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]);
                setMessages(chatMessages);
                setIsChatStarted(chatMessages.length > 0);
                setCurrentSessionId(params.id);
            } catch (err) {
                console.error("Error loading session:", err);
                setMessages([]);
                setIsChatStarted(false);
                setCurrentSessionId(params.id);
            }
        };
        loadSession();
    }, [
        params.id,
        currentSessionId,
        setMessages,
        setIsChatStarted,
        setCurrentSessionId
    ]);
    const handleSendMessage = async (text, voiceBlob, voiceDuration, documentType)=>{
        console.log("=== Chatbot handleSendMessage Debug ===");
        console.log("Text received:", text);
        console.log("Voice blob:", voiceBlob);
        console.log("Voice duration:", voiceDuration);
        console.log("Document type received:", documentType);
        const timestamp = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });
        const newUserMessage = {
            id: "user-input",
            sender: "user",
            content: text,
            timestamp,
            voiceBlob,
            isVoice: !!voiceBlob,
            voiceDuration: voiceDuration || 0
        };
        const typingMessage = {
            id: "bot-typing",
            sender: "bot",
            content: "...",
            timestamp,
            isTyping: true
        };
        setMessages((prev)=>[
                ...prev,
                newUserMessage,
                typingMessage
            ]);
        setIsChatStarted(true);
        const formData = new FormData();
        formData.append("question", text);
        formData.append("input_type", voiceBlob ? "voice" : "text");
        if (voiceBlob) formData.append("voice_file", voiceBlob);
        if (documentType) {
            formData.append("document_type", documentType);
            console.log("Added document_type to formData:", documentType);
        }
        console.log("=== FormData contents ===");
        for (const [key, value] of formData.entries()){
            if (value instanceof File) {
                console.log(`${key}: File(${value.name}, ${value.size} bytes)`);
            } else {
                console.log(`${key}: ${value}`);
            }
        }
        console.log("========================");
        await sendMessageMutation.mutateAsync({
            text,
            formData
        });
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [
        messages
    ]);
    const groupedMessages = [];
    let i = 0;
    while(i < messages.length){
        if (messages[i].sender === "user") {
            const user = messages[i];
            const bots = [];
            let j = i + 1;
            while(j < messages.length && messages[j].sender === "bot"){
                bots.push(messages[j]);
                j++;
            }
            groupedMessages.push({
                user,
                bots
            });
            i = j;
        } else {
            i++;
        }
    }
    const getContentWidth = ()=>{
        const isMobile = windowWidth < 768;
        const isTablet = windowWidth >= 768 && windowWidth < 1024;
        if (isMobile) return "w-full px-6 sm:px-8";
        if (isTablet) return "w-full max-w-3xl mx-auto px-16";
        return "w-full max-w-4xl mx-auto px-20 xl:px-24";
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col h-full relative bg-base-200 pt-16 md:pt-0",
        children: [
            !isChatStarted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 flex items-center justify-center px-6 sm:px-8 md:px-16 lg:px-20 xl:px-24 py-4 sm:py-6",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full max-w-2xl mx-auto text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-2xl md:text-3xl lg:text-4xl font-semibold mb-8 text-base-content leading-tight",
                            children: "What do you want to know?"
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/[[...id]]/page.tsx",
                            lineNumber: 218,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-full",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$ChatInput$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                onSendMessage: handleSendMessage
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/[[...id]]/page.tsx",
                                lineNumber: 222,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/[[...id]]/page.tsx",
                            lineNumber: 221,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/[[...id]]/page.tsx",
                    lineNumber: 217,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/agent_client/src/app/(main)/_chatbot/[[...id]]/page.tsx",
                lineNumber: 216,
                columnNumber: 9
            }, this),
            isChatStarted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 overflow-y-auto bg-gradient-to-b from-base-100 to-transparent",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `${getContentWidth()} py-12 md:py-16 space-y-12`,
                            children: [
                                groupedMessages.map(({ user, bots })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].Fragment, {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$message$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                message: user,
                                                hasDownloadPrivilege: hasDownloadPrivilege
                                            }, void 0, false, {
                                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/[[...id]]/page.tsx",
                                                lineNumber: 234,
                                                columnNumber: 19
                                            }, this),
                                            bots.length > 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$bot$2d$multi$2d$message$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                messages: bots
                                            }, void 0, false, {
                                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/[[...id]]/page.tsx",
                                                lineNumber: 239,
                                                columnNumber: 21
                                            }, this) : bots.length === 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$message$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                message: bots[0],
                                                hasDownloadPrivilege: hasDownloadPrivilege
                                            }, void 0, false, {
                                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/[[...id]]/page.tsx",
                                                lineNumber: 241,
                                                columnNumber: 21
                                            }, this) : null
                                        ]
                                    }, user.id, true, {
                                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/[[...id]]/page.tsx",
                                        lineNumber: 233,
                                        columnNumber: 17
                                    }, this)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: messagesEndRef
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/[[...id]]/page.tsx",
                                    lineNumber: 248,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-8"
                                }, void 0, false, {
                                    fileName: "[project]/agent_client/src/app/(main)/_chatbot/[[...id]]/page.tsx",
                                    lineNumber: 249,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/[[...id]]/page.tsx",
                            lineNumber: 231,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/[[...id]]/page.tsx",
                        lineNumber: 230,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border-none shadow-lg bg-transparent",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `${getContentWidth()} pb-4 md:pb-6`,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$agent_client$2f$src$2f$app$2f28$main$292f$_chatbot$2f28$components$292f$ChatInput$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                onSendMessage: handleSendMessage
                            }, void 0, false, {
                                fileName: "[project]/agent_client/src/app/(main)/_chatbot/[[...id]]/page.tsx",
                                lineNumber: 255,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/agent_client/src/app/(main)/_chatbot/[[...id]]/page.tsx",
                            lineNumber: 254,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/agent_client/src/app/(main)/_chatbot/[[...id]]/page.tsx",
                        lineNumber: 253,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true)
        ]
    }, void 0, true, {
        fileName: "[project]/agent_client/src/app/(main)/_chatbot/[[...id]]/page.tsx",
        lineNumber: 214,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__d2ff8f5f._.js.map