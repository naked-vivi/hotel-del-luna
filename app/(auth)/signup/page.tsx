import AuthShell from "@/app/_components/auth/auth-shell";
import SignupPanel from "@/app/_components/auth/signup-panel";
import { firstParam, safeCallbackUrl } from "@/app/_lib/helpers";

export const metadata = {
  title: "Create an account",
};

export default async function Page({ searchParams }: AuthPageProps) {
  const params = await searchParams;
  const callbackUrl = safeCallbackUrl(firstParam(params.callbackUrl));

  return (
    <AuthShell image="/images/night-tea.jpg" quote="Tea by the window, made the way you asked for it last time.">
      <SignupPanel callbackUrl={callbackUrl} />
    </AuthShell>
  );
}
