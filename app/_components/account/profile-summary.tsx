import Image from "next/image";
import Link from "next/link";
import { Button } from "@/app/_components/ui/button";
import { EYEBROW_CLASS, LABEL_CLASS } from "@/app/_lib/constants";
import { countryCodeFrom, flagImageUrl } from "@/app/_lib/helpers";

function ProfileSummary({ guest, name, email }: ProfileFormProps) {
  const code = countryCodeFrom(guest);
  const isComplete = Boolean(code && guest?.nationalID);

  return (
    <section aria-label="Your details" className="flex flex-col gap-6 border border-border bg-card p-6 sm:p-8">
      <p className={EYEBROW_CLASS}>Your details</p>
      <dl className="space-y-4">
        <div className="space-y-1">
          <dt className={LABEL_CLASS}>Name</dt>
          <dd className="text-[15px] text-foreground">{guest?.fullName ?? name}</dd>
        </div>
        <div className="space-y-1">
          <dt className={LABEL_CLASS}>Email</dt>
          <dd className="truncate text-[15px] text-foreground">{guest?.email ?? email}</dd>
        </div>
        <div className="space-y-1">
          <dt className={LABEL_CLASS}>From</dt>
          <dd className="flex items-center gap-3 text-[15px] text-foreground">
            {code && <Image src={flagImageUrl(code)} alt="" width={20} height={14} className="h-3.5 w-5 object-cover" />}
            {guest?.nationality ?? "Not added yet"}
          </dd>
        </div>
      </dl>
      <p className="text-sm text-muted-foreground">
        {isComplete
          ? "Everything is ready for a quick check-in."
          : "Add where you are from and your ID, and check-in takes a minute."}
      </p>
      <Button asChild variant="outline" className="mt-auto self-start">
        <Link href="/account/profile">{isComplete ? "Edit profile" : "Complete profile"}</Link>
      </Button>
    </section>
  );
}

export default ProfileSummary;
