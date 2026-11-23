"use client";

import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { easeOut } from "@/animations/motion";
import type { ReserveContent } from "@/types/content";
import { Button } from "@/components/ui/Button";
import { Checkbox, SelectField, TextField } from "@/components/ui/fields";
import { useConfigSummary } from "@/lib/config-context";

type Props = { content: ReserveContent };
type Values = { name: string; email: string; market: string; consent: boolean };
type Errors = Partial<Record<"name" | "email" | "consent", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Reservation form (§3.7). Errors on blur, cleared as soon as the value is
 * valid; on submit with errors focus moves to the first invalid field.
 * Simulated 900ms send. Hooks: [data-reserve-form], [data-field] (reveal
 * stagger), [data-form-state=idle|loading|success], [data-success-check].
 */
export function ReserveForm({ content }: Props) {
  const { summary } = useConfigSummary();
  const [values, setValues] = useState<Values>({ name: "", email: "", market: content.markets[0], consent: false });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const validate = (v: Values): Errors => {
    const e: Errors = {};
    if (v.name.trim().length < 2) e.name = content.errors.name;
    if (!EMAIL_RE.test(v.email.trim())) e.email = content.errors.email;
    if (!v.consent) e.consent = content.errors.consent;
    return e;
  };

  const update = <K extends keyof Values>(key: K, value: Values[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    // instantly clear an error once the field becomes valid
    if (key in errors) {
      const e = validate(next);
      setErrors((prev) => ({ ...prev, [key]: e[key as keyof Errors] }));
    }
  };

  const blur = (key: keyof Errors) => () => {
    setTouched((t) => ({ ...t, [key]: true }));
    const e = validate(values);
    setErrors((prev) => ({ ...prev, [key]: e[key] }));
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(values);
    setErrors(e);
    setTouched({ name: true, email: true, consent: true });
    if (e.name) return nameRef.current?.focus();
    if (e.email) return emailRef.current?.focus();
    if (e.consent) return consentRef.current?.focus();
    setStatus("loading");
    window.setTimeout(() => {
      setStatus("success");
      requestAnimationFrame(() => successRef.current?.focus());
    }, 900);
  };

  const firstName = values.name.trim().split(/\s+/)[0] ?? "";

  const panel = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
    exit: { opacity: 0, y: -12, transition: { duration: 0.3, ease: easeOut } },
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "success" ? (
      <motion.div key="success" {...panel} data-form-state="success" className="py-4">
        <svg aria-hidden="true" focusable="false" viewBox="0 0 48 48" className="size-12 text-cyan">
          <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4" />
          <motion.path
            data-success-check=""
            d="M15 24.5l6 6 12-13"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.25, ease: easeOut }}
          />
        </svg>
        <h3 ref={successRef} tabIndex={-1} className="mt-6 text-h3">
          {content.success.title}
        </h3>
        <p className="mt-4 text-body text-silver" role="status">
          {content.success.body.replace("{firstName}", firstName)}
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            requestAnimationFrame(() => nameRef.current?.focus());
          }}
          className="link-underline mt-6 inline-flex min-h-11 items-center text-sm font-medium text-white"
        >
          {content.success.edit}
        </button>
      </motion.div>
      ) : (
    <motion.form key="form" {...panel} data-reserve-form="" data-form-state={status} noValidate onSubmit={onSubmit} className="flex flex-col gap-2">
      <TextField
        id="reserve-name"
        name="name"
        label={content.fields.name}
        autoComplete="name"
        required
        value={values.name}
        onChange={(e) => update("name", e.target.value)}
        onBlur={blur("name")}
        error={touched.name ? errors.name : undefined}
        inputRef={nameRef}
      />
      <TextField
        id="reserve-email"
        name="email"
        type="email"
        label={content.fields.email}
        autoComplete="email"
        required
        value={values.email}
        onChange={(e) => update("email", e.target.value)}
        onBlur={blur("email")}
        error={touched.email ? errors.email : undefined}
        inputRef={emailRef}
      />
      <SelectField
        id="reserve-market"
        name="market"
        label={content.fields.market}
        autoComplete="country-name"
        options={content.markets}
        value={values.market}
        onChange={(e) => update("market", e.target.value)}
      />
      <Checkbox
        id="reserve-consent"
        name="consent"
        label={content.fields.consent}
        required
        checked={values.consent}
        onChange={(e) => update("consent", e.target.checked)}
        onBlur={blur("consent")}
        error={touched.consent ? errors.consent : undefined}
        inputRef={consentRef}
      />
      <input type="hidden" name="config" value={summary} data-config-field="" />
      {summary && (
        <p className="mono -mt-2 mb-2 text-mute normal-case tracking-[0.06em]" data-config-summary="">
          Build: {summary}
        </p>
      )}
      <div className="mt-2">
        <Button variant="primary" type="submit" fullWidth magnetic>
          <span aria-live="polite" className="relative inline-grid">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={status}
                className="col-start-1 row-start-1 inline-flex items-center gap-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {status === "loading" ? (
                  <>
                    {content.sending.replace(/…$|\.\.\.$/, "")}
                    <span aria-hidden="true" className="inline-flex">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          animate={{ opacity: [0.2, 1, 0.2] }}
                          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                        >
                          .
                        </motion.span>
                      ))}
                    </span>
                  </>
                ) : (
                  content.submit
                )}
              </motion.span>
            </AnimatePresence>
          </span>
        </Button>
      </div>
    </motion.form>
      )}
    </AnimatePresence>
  );
}
