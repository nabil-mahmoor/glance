import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import HomeClient from "./home-client";

export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() });

  return <HomeClient session={session} />;
}
