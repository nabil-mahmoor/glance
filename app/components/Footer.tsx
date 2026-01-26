import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mx-auto flex flex-col items-center justify-center w-full sticky bottom-5 z-50 shadow-xl">
      <div className="w-full max-w-[1200px] h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mb-4" />

      {/* put glass effect to container and make separator line as a border */}
      <div className="relative flex items-center bg-gray-900/50 backdrop-blur-md border border-gray-700/50 p-1 rounded-full shadow-2xl overflow-hidden">
        {/* Modern Separator Effect - small glow line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

        <div className="flex justify-between items-center h-12 justify-center px-2 py-1">
          <Link
            href="/"
            className="px-6 py-2 text-gray-400 text-sm font-medium hover:text-white transition hover:bg-gray-800 rounded-full"
          >
            Overview
          </Link>

          <div className="w-[1px] h-4 bg-gray-700 mx-1"></div>

          <Link
            href="/home"
            className="px-6 py-2 text-gray-400 text-sm font-medium hover:text-white transition hover:bg-gray-800 rounded-full"
          >
            Try for Free
          </Link>
        </div>
      </div>
    </footer>
  );
}
