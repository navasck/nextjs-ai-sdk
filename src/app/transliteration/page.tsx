"use client";
import { useState, useEffect } from "react";

export default function Translator() {
  const [english, setEnglish] = useState("");
  const [arabic, setArabic] = useState("");
  const [loading, setLoading] = useState(false);

  // Debounce state
  const [debouncedText, setDebouncedText] = useState("");

  // Update debounced text 500ms after user stops typing
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedText(english);
    }, 1000);
    return () => clearTimeout(handler);
  }, [english]);

  // Call API only when debouncedText changes
  useEffect(() => {
    const translate = async (text: string) => {
      if (!text.trim()) {
        setArabic("");
        return;
      }
      setLoading(true);
      try {
        const res = await fetch("/api/transliteration", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
        });
        const data = await res.json();
        setArabic(data.transliterated ?? "⚠️ Failed");
      } catch {
        setArabic("❌ Error");
      } finally {
        setLoading(false);
      }
    };

    translate(debouncedText);
  }, [debouncedText]);

  return (
    <>
     {/* <h2 className="text-xl md:text-2xl font-bold">Transliteration</h2> */}

    <div className="flex flex-col md:flex-column p-8 bg-gray-50 dark:bg-gray-900 min-h-screen items-center justify-center">
        <h2 className="text-xl md:text-2xl font-bold mb-10">Transliteration</h2>
      {/* Card Container */}
      <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl max-w-5xl w-full flex flex-col md:flex-row gap-8">

        {/* English Text Area */}

        <div className="flex-1">
          <label htmlFor="english-input" className="block mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">English</label>
          <div className="relative">
            <textarea
              id="english-input"
              value={english}
              onChange={(e) => setEnglish(e.target.value)}
              rows={10}
              className="w-full p-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none h-64 md:h-96 text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-700 placeholder-gray-400 dark:placeholder-gray-500"
              placeholder="Enter English text..."
            />
            {/* <div className="absolute top-2 right-2 text-xs font-medium text-gray-400 dark:text-gray-500">100/500</div> */}
          </div>
        </div>

        {/* Translation Arrow (Optional but nice) */}
        <div className="flex items-center justify-center py-4 md:py-0">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400 dark:text-gray-600 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>

        {/* Arabic Text Area */}
        <div dir="rtl" className="flex-1">
          <label htmlFor="arabic-output" className="block mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300 text-right">Arabic</label>
          <div className="relative">
            <textarea
              id="arabic-output"
              value={loading ? "⏳ Translating..." : arabic}
              rows={10}
              className="w-full p-4 border border-gray-300 dark:border-gray-600 rounded-lg text-right h-64 md:h-96 text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-700 placeholder-gray-400 dark:placeholder-gray-500"
              readOnly
              placeholder="Arabic translation appears here"
            />
            {/* Loading Indicator */}
            <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-gray-800 bg-opacity-70 dark:bg-opacity-70 rounded-lg transition-opacity duration-300 opacity-0 pointer-events-none">
              <svg className="animate-spin h-8 w-8 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
