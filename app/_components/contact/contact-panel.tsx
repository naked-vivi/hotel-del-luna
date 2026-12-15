"use client";

import { useState } from "react";
import ContactForm from "@/app/_components/contact/contact-form";

function ContactPanel(props: ContactFormProps) {
  const [attempt, setAttempt] = useState(0);
  return <ContactForm key={attempt} {...props} onRestart={() => setAttempt((count) => count + 1)} />;
}

export default ContactPanel;
