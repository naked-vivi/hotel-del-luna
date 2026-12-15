"use client";

import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import CountrySelect from "@/app/_components/account/country-select";
import Field from "@/app/_components/field";
import FieldError from "@/app/_components/field-error";
import FormMessage from "@/app/_components/form-message";
import SubmitButton from "@/app/_components/submit-button";
import { Input } from "@/app/_components/ui/input";
import { useFormSubmit } from "@/app/_hooks/shared/use-form-submit";
import { updateProfileAction } from "@/app/_lib/actions";
import { countryCodeFrom } from "@/app/_lib/helpers";

function ProfileForm({ guest, name, email }: ProfileFormProps) {
  const [state, formAction, isPending] = useActionState(updateProfileAction, {});
  const handleSubmit = useFormSubmit(formAction);

  useEffect(() => {
    if (state.notice) toast.success("Profile saved", { description: state.notice });
  }, [state]);

  return (
    <form onSubmit={handleSubmit} noValidate className="flex max-w-3xl flex-col gap-7 border border-border bg-card p-6 sm:p-8">
      {state.error && <FormMessage>{state.error}</FormMessage>}

      <div className="grid gap-7 sm:grid-cols-2">
        <Field label="Full name" htmlFor="fullName">
          <Input id="fullName" value={guest?.fullName ?? name} disabled readOnly />
        </Field>
        <Field label="Email address" htmlFor="email">
          <Input id="email" type="email" value={guest?.email ?? email} disabled readOnly />
        </Field>
      </div>

      <Field label="Where are you from?" htmlFor="countryCode" required>
        <CountrySelect id="countryCode" name="countryCode" defaultCode={countryCodeFrom(guest)} />
        <FieldError errors={state.fieldErrors?.countryCode} />
      </Field>

      <Field label="National ID or passport number" htmlFor="nationalID">
        <Input
          id="nationalID"
          name="nationalID"
          defaultValue={guest?.nationalID ?? ""}
          autoComplete="off"
          aria-invalid={Boolean(state.fieldErrors?.nationalID)}
        />
        <FieldError errors={state.fieldErrors?.nationalID} />
        <p className="text-xs text-muted-foreground">We only use it to check you in faster at the front desk.</p>
      </Field>

      <div className="flex justify-end border-t border-border pt-6">
        <SubmitButton isPending={isPending} pendingLabel="Saving your profile">
          Save profile
        </SubmitButton>
      </div>
    </form>
  );
}

export default ProfileForm;
