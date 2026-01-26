"use client";

import Image from "next/image";
import Link from "next/link";

export default function Navigation({ session }: { session: Session | null }) {
  const user = session?.user;

   if (session) {
     console.log("Nav: Session exist --> ", session);
   } else {
     console.log("Nav: Session not exist");
   }

  return (
    <header className="border-b-1 border-white/20 sticky top-0 dark:bg-white/5 bg-[#0a0c10]/5 z-50 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <Link href="/" className="text-3xl font-bold">
            Glance
          </Link>
          {user ? (
            <div className="flex items-center space-x-3">
              <Image
                className="h-10 w-10 rounded-full"
                width={10}
                height={10}
                src={user.image || ""}
                alt="Profile image"
              />
              <div className="text-sm">
                <p className="text-white font-medium">{user.name}</p>
                <p className="text-white/60">{user.email}</p>
              </div>
            </div>
          ) : (
            <div></div>
          )}
        </div>
      </div>
    </header>
  );
}
