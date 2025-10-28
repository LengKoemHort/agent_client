"use client";

import React, { useEffect, useState, useRef } from "react";
import { Search, Mic, MicOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { searchDocuments } from "@/services/documents/document.service";

interface DocumentSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface DocumentResult {
  id: string;
  title: string;
  document_type: string;
  department: string;
  published_date: string;
  code?: string;
}

export default function DocumentSearchModal({
  isOpen,
  onClose,
}: DocumentSearchModalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<DocumentResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Speech recognition setup
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (isOpen) {
      searchInputRef.current?.focus();
      initializeSpeechRecognition();
    }
  }, [isOpen]);

  const initializeSpeechRecognition = () => {
    if (typeof window !== "undefined" && "webkitSpeechRecognition" in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = "km-KH"; // Khmer language

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(transcript);
        performSearch(transcript);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  };

  const startVoiceSearch = () => {
    if (recognitionRef.current && !isListening) {
      recognitionRef.current.start();
    }
  };

  const stopVoiceSearch = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
  };

  // Debounced search effect
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery.trim()) {
        performSearch(searchQuery);
      } else {
        setSearchResults([]);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const performSearch = async (query: string) => {
    if (!query.trim()) return;

    setLoading(true);
    try {
      // This would need to be implemented in the backend
      // For now, we'll use a placeholder
      const results = await searchDocuments(query);
      setSearchResults(results);
    } catch (error) {
      console.error("Error searching documents:", error);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDocumentClick = (documentId: string) => {
    router.push(`/d/${documentId}`);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
    }
  };

  return (
    <dialog
      id="document_search_modal"
      className="modal z-[9999]"
      open={isOpen}
      onClose={onClose}
      onKeyDown={handleKeyDown}
    >
      <div className="modal-box max-w-2xl">
        <button
          className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          onClick={onClose}
        >
          ✕
        </button>
        <h3 className="font-bold mb-4 text-base">Search Documents</h3>

        {/* Search input box */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search documents in Khmer or English..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-12 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A53C6F] focus:border-transparent"
          />
          <button
            onClick={isListening ? stopVoiceSearch : startVoiceSearch}
            className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-full ${
              isListening ? "bg-red-100 text-red-600" : "hover:bg-gray-100"
            }`}
          >
            {isListening ? (
              <MicOff className="w-4 h-4" />
            ) : (
              <Mic className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Search Results */}
        <div className="max-h-96 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#A53C6F]"></div>
              <span className="ml-2 text-gray-600">Searching...</span>
            </div>
          ) : (
            <>
              {searchQuery.trim() ? (
                searchResults.length > 0 ? (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-600 mb-2">
                      Search Results ({searchResults.length})
                    </h4>
                    <div className="space-y-1">
                      {searchResults.map((doc) => (
                        <div
                          key={doc.id}
                          onClick={() => handleDocumentClick(doc.id)}
                          className="p-3 rounded-lg cursor-pointer transition-colors hover:bg-gray-100"
                        >
                          <div className="font-medium text-sm truncate">
                            {doc.title}
                          </div>
                          <div className="text-xs text-gray-500">
                            {doc.document_type} • {doc.department} •{" "}
                            {doc.code || "No Code"}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <div className="text-lg mb-2">🔍</div>
                    <div>No documents found for "{searchQuery}"</div>
                    <div className="text-sm mt-1">Try different keywords</div>
                  </div>
                )
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-lg mb-2">📄</div>
                  <div>Start typing to search documents</div>
                  <div className="text-sm mt-1">
                    Use voice search for Khmer input
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Backdrop closes modal */}
      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>close</button>
      </form>
    </dialog>
  );
}
