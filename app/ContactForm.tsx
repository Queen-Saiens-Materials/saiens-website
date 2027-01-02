"use client";

import { FormEvent, ReactNode, useState } from "react";
import { submitContactForm } from "@/lib/contact/submit";
import { SUPPORT_EMAIL } from "@/lib/contact/supportEmail";
import { CONTACT_HONEYPOT_FIELD } from "@/lib/contact/honeypot";

type ContactFormProps = {
  formId: string;
  children: ReactNode;
  className: string;
  buttonClassName: string;
  buttonLabel?: string;
  fallbackEmail?: string;
};

const SUCCESS_MESSAGE = "已收到您的訊息，我們會盡快與您聯繫";

export default function ContactForm({
  formId,
  children,
  className,
  buttonClassName,
  buttonLabel = "Submit",
  fallbackEmail,
}: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error" | "rate_limited">(
    "idle",
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    event.preventDefault();
    const formData = new FormData(form);
    setStatus("submitting");
    setStatus(await submitContactForm({ form, formData, formId, fallbackEmail }));
  }

  return (
    <form className={className} onSubmit={handleSubmit} aria-busy={status === "submitting"}>
      {children}
      <div aria-hidden="true" className="absolute h-px w-px overflow-hidden opacity-0">
        <input name={CONTACT_HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className={buttonClassName}
      >
        {status === "submitting" ? "送出中" : buttonLabel}
      </button>
      {status === "success" ? (
        <p role="status" className="text-center text-sm text-(--accent)">
          {SUCCESS_MESSAGE}
        </p>
      ) : null}
      {status === "error" ? (
        <p role="alert" className="text-center text-sm text-red-300">
          送出時發生問題，請稍後再試，或來信{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="underline">
            {SUPPORT_EMAIL}
          </a>
          。
        </p>
      ) : null}
      {status === "rate_limited" ? (
        <p role="alert" className="text-center text-sm text-red-300">
          送出次數過多，請稍後再試，或來信{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="underline">
            {SUPPORT_EMAIL}
          </a>
          。
        </p>
      ) : null}
    </form>
  );
}
