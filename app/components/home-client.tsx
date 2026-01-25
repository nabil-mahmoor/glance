"use client";

import { signInGoogle } from "@/lib/actions/auth-actions";
import { ArrowCircleRightIcon } from "@phosphor-icons/react/ssr";
import { useRouter } from "next/navigation";

export default function HomeClient({ session }: { session: Session | null }) {
  const router = useRouter();

  const handleSignInGoogle = async () => {
    await signInGoogle();
  };

  const handleDashboard = () => {
    router.push("/dashboard");
  };

  if (session) {
    console.log("Session exist");
  } else {
    console.log("Session not exist");
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-zinc-50 dark:bg-black flex items-start justify-center pt-15">

      {/* Background Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[60%] bg-blue-900/20 blur-[120px] rounded-full animate-glow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[60%] bg-indigo-900/20 blur-[120px] rounded-full animate-glow" />
      </div>
      
      {/* Background GIF */}
      <div
        className="absolute inset-0 z-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: "url('/homeback.gif')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-20 items-center justify-center">
        <h1 className="text-7xl text-center leading-22">
          Your schedule, upgraded with intelligence
        </h1>
        {session ? (
          <button
            onClick={handleDashboard}
            className="w-fit flex gap-2 items-center justify-center px-4 py-3 rounded-lg shadow-sm bg-white text-black hover:scale-[1.05] duration-500 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Go to Dashboard
            <ArrowCircleRightIcon size={22} />
          </button>
        ) : (
          <button
            onClick={handleSignInGoogle}
            className="w-fit flex items-center justify-center px-4 py-3 border-2 border-white/20 rounded-lg shadow-sm bg-black text-white/80 hover:scale-[1.05] hover:border-white/70 hover:text-white/90 duration-500 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </button>
        )}
      </div>
    </div>
  );
}
