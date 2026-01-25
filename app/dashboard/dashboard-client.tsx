"use client";

import { signOut } from "@/lib/actions/auth-actions";
import { SignOutIcon } from "@phosphor-icons/react/ssr";
import { useRouter } from "next/navigation";


export default function DashboardClient({ session }: { session: Session }) {
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <div className="bg-zinc-50 dark:bg-black">
      {/* Background GIF */}
      <div
        className="absolute inset-0 z-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: "url('/homeback.gif')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-20 min-h-screen items-center justify-center">
        <h1 className="text-7xl text-center leading-22">Dashboard</h1>
        <button
          onClick={handleSignOut}
          className="w-fit flex gap-2 items-center justify-center px-4 py-3 rounded-lg shadow-sm border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white duration-500 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Logout
          <SignOutIcon size={22} />
        </button>
      </div>
    </div>
  );
}
