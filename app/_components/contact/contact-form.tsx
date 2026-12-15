"use client";

import { useActionState, useEffect, useState } from "react";
import { toast } from "sonner";
import ContactSent from "@/app/_components/contact/contact-sent";
import Field from "@/app/_components/field";
import FieldError from "@/app/_components/field-error";
import SubmitButton from "@/app/_components/submit-button";
import { Input } from "@/app/_components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/_components/ui/select";
import { useFormSubmit } from "@/app/_hooks/shared/use-form-submit";
import { sendMessageAction } from "@/app/_lib/actions";
import { CONTACT_BODY_MAX, CONTACT_TOPICS, NO_STAY_VALUE, TEXTAREA_CLASS } from "@/app/_lib/constants";

function ContactForm({ name, email, stays, onRestart }: ContactFormWithRestartProps) {
  const [state, formAction, isPending] = useActionState(sendMessageAction, {});
  const handleSubmit = useFormSubmit(formAction);
  const [topic, setTopic] = useState("");
  const [bookingId, setBookingId] = useState("");
  const [body, setBody] = useState("");
  const errors = state.fieldErrors;

  useEffect(() => {
    if (state.error) toast.error("Your note wasn't sent", { description: state.error });
  }, [state]);

  if (state.notice) return <ContactSent email={state.notice} onRestart={onRestart} />;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-7 border border-border bg-card p-6 sm:p-8">
      <div className="grid gap-7 sm:grid-cols-2">
        <Field label="Your name" htmlFor="name" required>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            defaultValue={state.values?.name ?? name}
            aria-invalid={Boolean(errors?.name)}
            required
          />
          <FieldError errors={errors?.name} />
        </Field>
        <Field label="Email address" htmlFor="email" required>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={state.values?.email ?? email}
            aria-invalid={Boolean(errors?.email)}
            required
          />
          <FieldError errors={errors?.email} />
        </Field>
      </div>

      <div className={stays.length ? "grid gap-7 sm:grid-cols-2" : "grid gap-7"}>
        <Field label="What is it about?" htmlFor="topic" required>
          <Select name="topic" value={topic} onValueChange={setTopic}>
            <SelectTrigger id="topic" className="w-full" aria-invalid={Boolean(errors?.topic)}>
              <SelectValue placeholder="Choose a topic" />
            </SelectTrigger>
            <SelectContent>
              {CONTACT_TOPICS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError errors={errors?.topic} />
        </Field>

        {stays.length > 0 && (
          <Field label="Which stay?" htmlFor="bookingId">
            <Select name="bookingId" value={bookingId} onValueChange={setBookingId}>
              <SelectTrigger id="bookingId" className="w-full">
                <SelectValue placeholder="Not about a stay" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NO_STAY_VALUE}>Not about a stay</SelectItem>
                {stays.map((stay) => (
                  <SelectItem key={stay.value} value={stay.value}>
                    {stay.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        )}
      </div>

      <Field label="Your message" htmlFor="body" required>
        <textarea
          id="body"
          name="body"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          maxLength={CONTACT_BODY_MAX}
          placeholder="A late arrival, an allergy, a celebration..."
          aria-invalid={Boolean(errors?.body)}
          className={`${TEXTAREA_CLASS} min-h-44`}
        />
        <div className="flex items-start justify-between gap-4">
          <FieldError errors={errors?.body} />
          <p className="ml-auto text-xs text-muted-foreground tabular-nums">
            {body.length} / {CONTACT_BODY_MAX}
          </p>
        </div>
      </Field>

      <div aria-hidden="true" className="sr-only">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">We only use your email to reply to this note.</p>
        <SubmitButton isPending={isPending} pendingLabel="Sending your note">
          Send to the front desk
        </SubmitButton>
      </div>
    </form>
  );
}

export default ContactForm;
