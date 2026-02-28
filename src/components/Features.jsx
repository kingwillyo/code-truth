import React from "react";

export default function Features() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col gap-4">
            <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600">
              <span className="material-symbols-outlined">bolt</span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-950 dark:text-white mb-2">
                Instant analysis
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                Our ML engine scans thousands of files in parallel, returning
                results in seconds, not minutes.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600">
              <span className="material-symbols-outlined">
                bar_chart_4_bars
              </span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-950 dark:text-white mb-2">
                Detailed scoring
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                Get a comprehensive breakdown of AI likelihood scores per file,
                directory, and author.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="w-10 h-10 rounded-lg bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600">
              <span className="material-symbols-outlined">search_insights</span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-950 dark:text-white mb-2">
                Deep inspection
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                We analyze code structure, commit history, comments, and even
                emoji usage patterns.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
