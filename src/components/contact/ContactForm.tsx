import { useId, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactReasons, createContactSchema, type ContactInput } from "@/lib/contact";

export interface ContactFormCopy {
  name: string;
  email: string;
  reason: string;
  reasons: string[];
  message: string;
  submit: string;
  sending: string;
  success: string;
  error: string;
  errors: { name: string; email: string; message: string };
}

interface Props {
  copy: ContactFormCopy;
  endpoint?: string;
}

type Status = "idle" | "success" | "error";

const fieldClass =
  "mt-2 w-full border-0 border-b border-ink/40 bg-transparent px-0 py-2 text-xl text-ink transition-colors duration-300 placeholder:text-ink-soft/70 focus:border-claret focus:ring-0 focus:outline-none aria-[invalid=true]:border-claret";
const labelClass = "smallcaps block text-base text-claret";
const errorClass = "mt-2 text-base text-claret italic";

export default function ContactForm({ copy, endpoint = "/api/contact" }: Props) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const schema = useMemo(() => createContactSchema(copy.errors), [copy.errors]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", reason: "lessons", message: "", website: "" },
    mode: "onTouched",
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatus("idle");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  });

  const fieldId = (name: string) => `${id}-${name}`;
  const describedBy = (name: keyof ContactInput) => (errors[name] ? `${fieldId(name)}-error` : undefined);

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor={fieldId("name")} className={labelClass}>
            {copy.name}
          </label>
          <input
            id={fieldId("name")}
            type="text"
            autoComplete="name"
            className={fieldClass}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            {...register("name")}
          />
          {errors.name && (
            <p id={`${fieldId("name")}-error`} className={errorClass}>
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={fieldId("email")} className={labelClass}>
            {copy.email}
          </label>
          <input
            id={fieldId("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            className={fieldClass}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            {...register("email")}
          />
          {errors.email && (
            <p id={`${fieldId("email")}-error`} className={errorClass}>
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <fieldset>
        <legend className={labelClass}>{copy.reason}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {contactReasons.map((reason, index) => (
            <label key={reason} className="cursor-pointer">
              <input type="radio" value={reason} className="peer sr-only" {...register("reason")} />
              <span className="inline-flex min-h-11 items-center border border-ink/30 px-4 py-2 text-lg text-ink transition-colors duration-300 peer-checked:border-claret peer-checked:bg-claret peer-checked:text-vellum peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-claret hover:border-claret">
                {copy.reasons[index]}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor={fieldId("message")} className={labelClass}>
          {copy.message}
        </label>
        <textarea
          id={fieldId("message")}
          rows={5}
          className={`${fieldClass} resize-y`}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy("message")}
          {...register("message")}
        />
        {errors.message && (
          <p id={`${fieldId("message")}-error`} className={errorClass}>
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={fieldId("website")}>Website</label>
        <input id={fieldId("website")} type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <button type="submit" className="btn btn-claret" disabled={isSubmitting} aria-busy={isSubmitting}>
          {isSubmitting ? copy.sending : copy.submit}
        </button>
        <p role="status" aria-live="polite" className="text-lg italic">
          {status === "success" && <span className="text-ink">{copy.success}</span>}
          {status === "error" && <span className="text-claret">{copy.error}</span>}
        </p>
      </div>
    </form>
  );
}
