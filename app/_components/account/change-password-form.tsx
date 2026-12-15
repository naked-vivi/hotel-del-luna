"use client";

import { useActionState, useState } from "react";
import { toast } from "sonner";
import Field from "@/app/_components/field";
import FieldError from "@/app/_components/field-error";
import PasswordInput from "@/app/_components/password-input";
import SubmitButton from "@/app/_components/submit-button";
import { useFormSubmit } from "@/app/_hooks/shared/use-form-submit";
import { changePasswordAction } from "@/app/_lib/actions";

const EMPTY_PASSWORDS = { currentPassword: "", password: "", confirmPassword: "" };

function ChangePasswordForm({ hasPassword }: ChangePasswordFormProps) {
  const [values, setValues] = useState(EMPTY_PASSWORDS);
  const [state, formAction, isPending] = useActionState(async (previous: FormState, formData: FormData) => {
    const result = await changePasswordAction(previous, formData);
    if (result.notice) {
      setValues(EMPTY_PASSWORDS);
      toast.success(hasPassword ? "Password changed" : "Password set", { description: result.notice });
    }
    if (result.error) toast.error(result.error);
    return result;
  }, {});
  const handleSubmit = useFormSubmit(formAction);

  function bind(name: keyof typeof EMPTY_PASSWORDS) {
    return {
      id: name,
      name,
      value: values[name],
      onChange: (event: React.ChangeEvent<HTMLInputElement>) => setValues({ ...values, [name]: event.target.value }),
      "aria-invalid": Boolean(state.fieldErrors?.[name]),
      required: true,
    };
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {hasPassword && (
        <Field label="Current password" htmlFor="currentPassword" required>
          <PasswordInput autoComplete="current-password" {...bind("currentPassword")} />
          <FieldError errors={state.fieldErrors?.currentPassword} />
        </Field>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="New password" htmlFor="password" required>
          <PasswordInput autoComplete="new-password" {...bind("password")} />
          <FieldError errors={state.fieldErrors?.password} />
        </Field>
        <Field label="Confirm new password" htmlFor="confirmPassword" required>
          <PasswordInput autoComplete="new-password" {...bind("confirmPassword")} />
          <FieldError errors={state.fieldErrors?.confirmPassword} />
        </Field>
      </div>

      <div className="flex justify-end">
        <SubmitButton isPending={isPending} pendingLabel="Saving your password">
          {hasPassword ? "Change password" : "Set a password"}
        </SubmitButton>
      </div>
    </form>
  );
}

export default ChangePasswordForm;
