import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mx-auto items-center justify-center w-70 sticky bottom-5 dark:bg-white/5 bg-black/5 z-50 backdrop-blur-sm rounded-full shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 justify-center">
          <div className="absolute flex items-center bg-gray-900/50 backdrop-blur-md border border-gray-700 p-1 rounded-full">
            <Link href="/">
            <button className="px-6 py-2 text-gray-400 text-sm font-medium hover:text-white transition hover:bg-gray-800 rounded-full">
              Overview
            </button>
            </Link>
            <Link href="/home">
            <button className="px-6 py-2 text-gray-400 text-sm font-medium hover:text-white transition hover:bg-gray-800 rounded-full">
              Try for Free
            </button>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
