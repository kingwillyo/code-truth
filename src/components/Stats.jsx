import React from "react";

export default function Stats() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-gray-950 dark:text-white mb-1">
              99.8%
            </div>
            <div className="text-sm text-gray-500 uppercase tracking-widest font-medium">
              Accuracy
            </div>
          </div>
          <div>
            <div className="text-4xl font-bold text-gray-950 dark:text-white mb-1">
              10M+
            </div>
            <div className="text-sm text-gray-500 uppercase tracking-widest font-medium">
              Repos Indexed
            </div>
          </div>
          <div>
            <div className="text-4xl font-bold text-gray-950 dark:text-white mb-1">
              &lt; 3s
            </div>
            <div className="text-sm text-gray-500 uppercase tracking-widest font-medium">
              Analysis Time
            </div>
          </div>
          <div>
            <div className="text-4xl font-bold text-gray-950 dark:text-white mb-1">
              24/7
            </div>
            <div className="text-sm text-gray-500 uppercase tracking-widest font-medium">
              Monitoring
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
