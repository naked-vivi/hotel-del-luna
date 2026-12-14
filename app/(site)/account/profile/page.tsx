import Image from "next/image";
import Field from "@/app/_components/field";
import PageHeader from "@/app/_components/page-header";
import SelectCountry from "@/app/_components/select-country";
import { Button } from "@/app/_components/ui/button";
import { Input } from "@/app/_components/ui/input";
import { FIELD_CLASS, LABEL_CLASS } from "@/app/_lib/constants";

export const metadata = {
  title: "Guest profile",
};

export default function Page() {
  const countryFlag = "https://flagcdn.com/w40/pt.png";
  const nationality = "Portugal";

  return (
    <>
      <PageHeader
        eyebrow="Guest area"
        title="Guest profile"
        description="A few details make check-in faster and smoother. We will see you soon."
      />

      <form className="flex max-w-3xl flex-col gap-6 border border-border bg-card p-6 sm:p-8">
        <Field label="Full name" htmlFor="fullName">
          <Input id="fullName" name="fullName" disabled />
        </Field>

        <Field label="Email address" htmlFor="email">
          <Input id="email" name="email" type="email" disabled />
        </Field>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label htmlFor="nationality" className={LABEL_CLASS}>
              Where are you from?
            </label>
            <Image src={countryFlag} width={40} height={27} alt={`${nationality} flag`} className="h-5 w-auto" />
          </div>
          <SelectCountry name="nationality" id="nationality" className={FIELD_CLASS} defaultCountry={nationality} />
        </div>

        <Field label="National ID number" htmlFor="nationalID">
          <Input id="nationalID" name="nationalID" />
        </Field>

        <div className="flex justify-end border-t border-border pt-6">
          <Button type="submit">Update profile</Button>
        </div>
      </form>
    </>
  );
}
