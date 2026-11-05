"use client";

import { ChangeEvent, FocusEvent, FormEvent, useMemo, useState } from "react";

import type { Dictionary } from "@/i18n/dictionaries";

type FieldName = "name" | "email" | "subject" | "message";

type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;
type TouchedState = Partial<Record<FieldName, boolean>>;

type ContactFormProps = {
  copy: Dictionary["contact"]["form"];
};

const initialValues: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const initialErrors: FormErrors = {};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getFieldError(field: FieldName, value: string, copy: ContactFormProps["copy"]) {
  if (field === "name") {
    return value ? "" : copy.errors.nameRequired;
  }

  if (field === "email") {
    if (!value) return copy.errors.emailRequired;
    if (!isValidEmail(value)) return copy.errors.emailInvalid;
    return "";
  }

  if (field === "subject") {
    return value ? "" : copy.errors.subjectRequired;
  }

  if (!value) return copy.errors.messageRequired;
  if (value.length < 10) return copy.errors.messageTooShort;
  return "";
}

function validateAll(values: FormValues, copy: ContactFormProps["copy"]) {
  return {
    name: getFieldError("name", values.name, copy),
    email: getFieldError("email", values.email, copy),
    subject: getFieldError("subject", values.subject, copy),
    message: getFieldError("message", values.message, copy),
  };
}

export function ContactForm({ copy }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>(initialErrors);
  const [touched, setTouched] = useState<TouchedState>({});
  const [submitted, setSubmitted] = useState(false);

  const isFormValid = useMemo(() => {
    const nextErrors = validateAll(values, copy);
    return Object.values(nextErrors).every((error) => !error);
  }, [copy, values]);

  function updateField(field: FieldName, rawValue: string) {
    const value = rawValue;
    setValues((current) => ({ ...current, [field]: value }));

    if (touched[field]) {
      setErrors((current) => ({
        ...current,
        [field]: getFieldError(field, value.trim(), copy),
      }));
    }
  }

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;
    updateField(name as FieldName, value);
  }

  function handleBlur(
    event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const field = event.target.name as FieldName;
    const trimmedValue = event.target.value.trim();

    setTouched((current) => ({ ...current, [field]: true }));
    setValues((current) => ({ ...current, [field]: trimmedValue }));
    setErrors((current) => ({
      ...current,
      [field]: getFieldError(field, trimmedValue, copy),
    }));
  }

  function inputClass(field: FieldName) {
    const hasError = touched[field] && errors[field];

    return [
      "w-full bg-surface-container-low border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 transition-colors text-on-surface font-body text-[14px] leading-[20px]",
      hasError
        ? "border-error focus:border-error focus:ring-error/50"
        : "border-surface-variant focus:ring-primary/50 focus:border-primary",
    ].join(" ");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    const nextErrors = validateAll(trimmedValues, copy);
    setValues(trimmedValues);
    setErrors(nextErrors);
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    });

    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    const bodyText = [
      `${copy.emailBodyLabels.name}: ${trimmedValues.name}`,
      `${copy.emailBodyLabels.email}: ${trimmedValues.email}`,
      "",
      `${copy.emailBodyLabels.message}:`,
      trimmedValues.message,
    ].join("\n");

    const encodedSubject = encodeURIComponent(
      `${copy.emailSubjectPrefix}: ${trimmedValues.subject}`,
    );
    const encodedBody = encodeURIComponent(bodyText);

    setSubmitted(true);
    window.location.href = `mailto:brunoguimaraes.dev@gmail.com?subject=${encodedSubject}&body=${encodedBody}`;

    window.setTimeout(() => {
      setValues(initialValues);
      setErrors(initialErrors);
      setTouched({});
      setSubmitted(false);
    }, 3000);
  }

  return (
    <form id="contact-form" noValidate className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="font-body text-[12px] leading-[16px] tracking-[0.5px] font-medium text-on-surface" htmlFor="name">
            {copy.labels.name}
          </label>
          <input
            className={inputClass("name")}
            id="name"
            name="name"
            placeholder={copy.placeholders.name}
            type="text"
            value={values.name}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          <p className={["font-body text-[12px] leading-[16px] tracking-[0.5px] text-error mt-1", touched.name && errors.name ? "" : "hidden"].join(" ")}>
            {errors.name}
          </p>
        </div>
        <div className="space-y-2">
          <label className="font-body text-[12px] leading-[16px] tracking-[0.5px] font-medium text-on-surface" htmlFor="email">
            {copy.labels.email}
          </label>
          <input
            className={inputClass("email")}
            id="email"
            name="email"
            placeholder={copy.placeholders.email}
            type="email"
            value={values.email}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          <p className={["font-body text-[12px] leading-[16px] tracking-[0.5px] text-error mt-1", touched.email && errors.email ? "" : "hidden"].join(" ")}>
            {errors.email}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <label className="font-body text-[12px] leading-[16px] tracking-[0.5px] font-medium text-on-surface" htmlFor="subject">
          {copy.labels.subject}
        </label>
        <input
          className={inputClass("subject")}
          id="subject"
          name="subject"
          placeholder={copy.placeholders.subject}
          type="text"
          value={values.subject}
          onBlur={handleBlur}
          onChange={handleChange}
        />
        <p className={["font-body text-[12px] leading-[16px] tracking-[0.5px] text-error mt-1", touched.subject && errors.subject ? "" : "hidden"].join(" ")}>
          {errors.subject}
        </p>
      </div>

      <div className="space-y-2">
        <label className="font-body text-[12px] leading-[16px] tracking-[0.5px] font-medium text-on-surface" htmlFor="message">
          {copy.labels.message}
        </label>
        <textarea
          className={[inputClass("message"), "resize-none"].join(" ")}
          id="message"
          name="message"
          placeholder={copy.placeholders.message}
          rows={5}
          value={values.message}
          onBlur={handleBlur}
          onChange={handleChange}
        />
        <p className={["font-body text-[12px] leading-[16px] tracking-[0.5px] text-error mt-1", touched.message && errors.message ? "" : "hidden"].join(" ")}>
          {errors.message}
        </p>
      </div>

      <button
        id="submit-btn"
        className={[
          "font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold px-8 py-3.5 rounded-full shadow-sm hover:shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 w-full md:w-auto",
          submitted
            ? "bg-primary-container text-on-primary-container"
            : "bg-primary text-on-primary hover:bg-surface-tint",
          isFormValid ? "opacity-100 cursor-pointer" : "opacity-50 cursor-not-allowed",
        ].join(" ")}
        type="submit"
        disabled={!isFormValid}
      >
        <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
          {submitted ? "check" : "send"}
        </span>
        {submitted ? copy.submitted : copy.submit}
      </button>
    </form>
  );
}
