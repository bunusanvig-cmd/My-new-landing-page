"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { FormEvent, ReactNode } from "react";

type FormState = {
  fullName: string;
  email: string;
  whatsapp: string;
  businessName: string;
  website: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  fullName: "",
  email: "",
  whatsapp: "",
  businessName: "",
  website: "",
  message: ""
};

export default function CTAForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function validate(values: FormState) {
    const nextErrors: FormErrors = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }

    if (!values.email.trim()) {
      nextErrors.email = "Active email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!values.whatsapp.trim()) {
      nextErrors.whatsapp = "WhatsApp number is required.";
    } else if (values.whatsapp.replace(/[^0-9+]/g, "").length < 7) {
      nextErrors.whatsapp = "Enter a valid WhatsApp number.";
    }

    if (!values.businessName.trim()) {
      nextErrors.businessName = "Business name is required.";
    }

    if (values.website.trim()) {
      try {
        // Accept website or Facebook URLs when provided.
        new URL(values.website.trim());
      } catch {
        nextErrors.website = "Enter a valid website or Facebook URL.";
      }
    }

    return nextErrors;
  }

  function handleChange<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    window.setTimeout(() => {
      router.push("/thank-you");
    }, 650);
  }

  const fieldClass =
    "mt-2 block w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-base text-text shadow-sm transition placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15";

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
          Book the call
        </p>
        <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-text sm:text-4xl">
          One-to-one AI Marketing Consultation
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          Receive a customized strategy for your business based on your current
          marketing, goals, and growth opportunities.
        </p>
      </div>

      <div
        id="booking-form"
        className="surface-card mx-auto mt-8 max-w-4xl rounded-[2rem] p-5 sm:p-8 lg:p-10"
      >
        <form className="space-y-5" onSubmit={handleSubmit} noValidate>
          <div className="grid gap-5 md:grid-cols-2">
            <Field
              label="Full Name"
              required
              error={errors.fullName}
              input={
                <input
                  id="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  className={fieldClass}
                  value={form.fullName}
                  onChange={(event) => handleChange("fullName", event.target.value)}
                />
              }
            />

            <Field
              label="Active Email"
              required
              error={errors.email}
              input={
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your active email address"
                  className={fieldClass}
                  value={form.email}
                  onChange={(event) => handleChange("email", event.target.value)}
                />
              }
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Field
              label="WhatsApp Number"
              required
              error={errors.whatsapp}
              input={
                <input
                  id="whatsapp"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Enter your WhatsApp number"
                  className={fieldClass}
                  value={form.whatsapp}
                  onChange={(event) => handleChange("whatsapp", event.target.value)}
                />
              }
            />

            <Field
              label="Business Name"
              required
              error={errors.businessName}
              input={
                <input
                  id="businessName"
                  type="text"
                  autoComplete="organization"
                  placeholder="Enter your business name"
                  className={fieldClass}
                  value={form.businessName}
                  onChange={(event) =>
                    handleChange("businessName", event.target.value)
                  }
                />
              }
            />
          </div>

          <Field
            label="Website or Facebook URL"
            required={false}
            error={errors.website}
            input={
              <input
                id="website"
                type="url"
                placeholder="Paste your website or Facebook page link"
                className={fieldClass}
                value={form.website}
                onChange={(event) => handleChange("website", event.target.value)}
              />
            }
          />

          <Field
            label="Anything You Want to Say"
            required={false}
            error={errors.message}
            input={
              <textarea
                id="message"
                rows={6}
                placeholder="Tell us about your business, your current marketing challenges, or what you'd like to achieve."
                className={fieldClass}
                value={form.message}
                onChange={(event) => handleChange("message", event.target.value)}
              />
            }
          />

          <div className="flex flex-col items-start gap-4 pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="focus-ring inline-flex min-h-14 items-center justify-center rounded-full bg-primary px-7 py-4 text-base font-semibold text-white shadow-glow transition duration-200 hover:-translate-y-0.5 hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Submitting..." : "Book Free Consultation"}
            </button>
            <p className="text-sm text-slate-500">
              We respect your privacy. No spam.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  error,
  input
}: {
  label: string;
  required: boolean;
  error?: string;
  input: ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">
        {label}
        {required ? " *" : ""}
      </span>
      {input}
      {error ? (
        <span className="mt-2 block text-sm font-medium text-red-600">
          {error}
        </span>
      ) : null}
    </label>
  );
}
