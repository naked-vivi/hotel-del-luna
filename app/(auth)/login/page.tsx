import Link from "next/link";
import AuthDivider from "@/app/_components/auth/auth-divider";
import AuthHeader from "@/app/_components/auth/auth-header";
import AuthShell from "@/app/_components/auth/auth-shell";
import AuthUrlToast from "@/app/_components/auth/auth-url-toast";
import GoogleButton from "@/app/_components/auth/google-button";
import LoginForm from "@/app/_components/auth/login-form";
import { ACCOUNT_CLOSED_MESSAGE, EMAIL_CONFIRMED_MESSAGE } from "@/app/_lib/constants";
import { authErrorMessage, firstParam, safeCallbackUrl } from "@/app/_lib/helpers";

export const metadata = {
  title: "Sign in",
};

export default async function Page({ searchParams }: AuthPageProps) {
  const params = await searchParams;
  const callbackUrl = safeCallbackUrl(firstParam(params.callbackUrl));
  const error = firstParam(params.error);
  const signupHref = `/signup?callbackUrl=${encodeURIComponent(callbackUrl)}`;

  return (
    <AuthShell image="/images/about-path.jpg" quote="The lantern by the path is already lit. Come in from the cold.">
      <AuthUrlToast tone="success" message={firstParam(params.confirmed) ? EMAIL_CONFIRMED_MESSAGE : undefined} />
      <AuthUrlToast tone="error" message={error ? authErrorMessage(error) : undefined} />
      <AuthUrlToast tone="success" message={firstParam(params.closed) ? ACCOUNT_CLOSED_MESSAGE : undefined} />
      <AuthHeader
        eyebrow="Guest area"
        title="Welcome back"
        description="Sign in to reserve a cabin, change your dates and keep your details in one place."
      />
      <div className="space-y-6">
        <LoginForm callbackUrl={callbackUrl} />
        <AuthDivider />
        <GoogleButton callbackUrl={callbackUrl} />
      </div>
      <p className="text-center text-sm text-muted-foreground">
        New to the house?{" "}
        <Link href={signupHref} className="text-foreground underline-offset-4 transition-colors hover:text-gold hover:underline">
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}
