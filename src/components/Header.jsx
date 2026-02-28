import React from "react";

export default function Header() {
  return (
    <nav className="sticky top-0 z-50 w-full h-16 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary dark:bg-white rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-white dark:text-black text-xl">
              security
            </span>
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-950 dark:text-white">
            CodeTruth
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600 dark:text-gray-400">
          <a
            className="hover:text-primary dark:hover:text-white transition-colors"
            href="#"
          >
            Pricing
          </a>
          <a
            className="hover:text-primary dark:hover:text-white transition-colors"
            href="#"
          >
            Sign in
          </a>
        </div>
        <div className="md:hidden">
          <span className="material-symbols-outlined cursor-pointer">menu</span>
        </div>
      </div>
    </nav>
  );
}
