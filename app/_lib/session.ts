import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/app/_lib/auth";

export const getSessionUser = cache(async function getSessionUser() {
  const session = await auth();
  if (!session?.user?.email || !session.supabaseAccessToken || session.error) return null;

  return {
    id: session.user.id ?? "",
    name: session.user.name ?? session.user.email,
    email: session.user.email,
    image: session.user.image ?? null,
    accessToken: session.supabaseAccessToken,
  };
});

export async function requireSessionUser(callbackUrl = "/account") {
  const user = await getSessionUser();
  if (!user) redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  return user;
}
