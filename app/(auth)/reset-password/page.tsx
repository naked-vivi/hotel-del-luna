import AuthShell from "@/app/_components/auth/auth-shell";
import ResetPasswordForm from "@/app/_components/auth/reset-password-form";

export const metadata = {
  title: "Choose a new password",
};

export default function Page() {
  return (
    <AuthShell image="/images/night-stars.jpg" quote="A new key, cut by the night porter, ready on the hook.">
      <ResetPasswordForm />
    </AuthShell>
  );
}
