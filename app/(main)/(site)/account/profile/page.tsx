import ChangePasswordForm from "@/app/_components/account/change-password-form";
import DeleteAccount from "@/app/_components/account/delete-account";
import ProfileForm from "@/app/_components/account/profile-form";
import SettingsSection from "@/app/_components/account/settings-section";
import PageHeader from "@/app/_components/page-header";
import { getGuestProfile, hasPasswordSignIn } from "@/app/_lib/data-service";
import { requireSessionUser } from "@/app/_lib/session";

export const metadata = {
  title: "Guest profile",
};

export default async function Page() {
  const user = await requireSessionUser("/account/profile");
  const [guest, hasPassword] = await Promise.all([
    getGuestProfile(user.accessToken, user.id),
    hasPasswordSignIn(user.accessToken),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Guest area"
        title="Guest profile"
        description="A few details make check-in faster. We keep them only for your stays at the house."
      />
      <div className="space-y-8">
        <SettingsSection title="Your details" description="What the front desk needs to check you in.">
          <ProfileForm guest={guest} name={user.name} email={user.email} />
        </SettingsSection>

        <SettingsSection
          title="Password"
          description={
            hasPassword
              ? "Change the password you sign in with. You need the one you use now."
              : "You sign in with Google. Set a password to sign in with your email too."
          }
        >
          <ChangePasswordForm hasPassword={hasPassword} />
        </SettingsSection>

        <SettingsSection title="Close your account" description="Leaving the house for good?" tone="destructive">
          <DeleteAccount />
        </SettingsSection>
      </div>
    </>
  );
}
