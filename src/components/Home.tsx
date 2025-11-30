"use client";


import Link from "next/link";

export default function HomePage() {
  return (
      <main className="flex flex-col items-center justify-center gap-10 md:gap-16">

        <div className="flex flex-col md:flex-row gap-8 md:gap-12">

          <Link href="/transliteration">
            <div className="flex flex-col items-center justify-center space-y-4 p-8 md:p-10 rounded-3xl shadow-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl bg-white dark:bg-gray-800 border-2 border-transparent hover:border-blue-500 cursor-pointer">
              <div className="p-4 rounded-full bg-blue-500 text-white shadow-md">

                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 6.1H3" />
                  <path d="M20 12.1H3" />
                  <path d="M19 18.1H3" />
                </svg>
              </div>
              <h2 className="text-xl md:text-2xl font-bold">Transliteration</h2>
              <p className="text-center text-gray-500 dark:text-gray-400 max-w-xs">Convert text from one script to another phonetically.</p>
            </div>
          </Link>


          <Link href="/translate">
            <div className="flex flex-col items-center justify-center space-y-4 p-8 md:p-10 rounded-3xl shadow-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl bg-white dark:bg-gray-800 border-2 border-transparent hover:border-purple-500 cursor-pointer">
              <div className="p-4 rounded-full bg-purple-500 text-white shadow-md">

                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 8 6 6" />
                  <path d="m4 14 6-6" />
                  <path d="M2 5h10" />
                  <path d="M12 2v20" />
                  <path d="M10 14h12" />
                  <path d="M18 14v8" />
                </svg>
              </div>
              <h2 className="text-xl md:text-2xl font-bold">Translation</h2>
              <p className="text-center text-gray-500 dark:text-gray-400 max-w-xs">Translate text from one language to another.</p>
            </div>
          </Link>
        </div>
      </main>
  );
}

