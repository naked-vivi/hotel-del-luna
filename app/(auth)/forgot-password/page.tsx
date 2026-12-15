import AuthShell from "@/app/_components/auth/auth-shell";
import ForgotPasswordPanel from "@/app/_components/auth/forgot-password-panel";

export const metadata = {
  title: "Forgot password",
};

export default function Page() {
  return (
    <AuthShell image="/images/about-path.jpg" quote="Lost your key? The night porter keeps a spare for every door.">
      <ForgotPasswordPanel />
    </AuthShell>
  );
}
