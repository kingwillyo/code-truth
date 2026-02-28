import React from "react";

export default function Footer() {
  return (
    <footer className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary dark:bg-white rounded flex items-center justify-center">
              <span className="material-symbols-outlined text-white dark:text-black text-[14px]">
                security
              </span>
            </div>
            <span className="text-lg font-bold tracking-tight text-gray-950 dark:text-white">
              CodeTruth
            </span>
          </div>
          <div className="flex gap-8 text-sm text-gray-500 dark:text-gray-400">
            <a
              className="hover:text-primary dark:hover:text-white transition-colors"
              href="#"
            >
              Twitter
            </a>
            <a
              className="hover:text-primary dark:hover:text-white transition-colors"
              href="#"
            >
              GitHub
            </a>
            <a
              className="hover:text-primary dark:hover:text-white transition-colors"
              href="#"
            >
              Contact
            </a>
          </div>
          <p className="text-sm text-gray-400 dark:text-gray-600">
            © 2024 CodeTruth Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
