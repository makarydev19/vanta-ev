import type { ChangeEventHandler, FocusEventHandler, Ref } from "react";

type Base = {
  id: string;
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  onBlur?: FocusEventHandler<HTMLElement>;
};

function ErrorText({ id, error }: { id: string; error?: string }) {
  return (
    <p id={`${id}-error`} className="mt-2 min-h-[1.3125rem] text-small text-silver" aria-live="polite">
      {error && (
        <>
          <span aria-hidden="true" className="mono mr-2 text-cyan">
            !
          </span>
          {error}
        </>
      )}
    </p>
  );
}

const fieldCls =
  "peer block h-12 w-full rounded-xs border border-steel bg-void px-4 text-body text-white transition-colors duration-200 ease-soft placeholder:text-mute focus:border-cyan focus-visible:outline-offset-2 aria-[invalid=true]:border-silver";

/** Cyan focus line that scales in under the field (CSS) */
function FocusLine() {
  return (
    <span
      aria-hidden="true"
      data-focus-line=""
      className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-cyan transition-transform duration-[400ms] ease-soft peer-focus:scale-x-100"
    />
  );
}

export function TextField({
  id,
  label,
  name,
  error,
  required,
  type = "text",
  autoComplete,
  value,
  onChange,
  onBlur,
  inputRef,
}: Base & {
  type?: "text" | "email";
  autoComplete?: string;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  inputRef?: Ref<HTMLInputElement>;
}) {
  return (
    <div data-field="">
      <label htmlFor={id} className="mb-2 block text-small font-medium text-silver">
        {label}
      </label>
      <div className="relative">
        <input
          ref={inputRef}
          id={id}
          name={name}
          type={type}
          autoComplete={autoComplete}
          required={required}
          aria-required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${id}-error`}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={fieldCls}
        />
        <FocusLine />
      </div>
      <ErrorText id={id} error={error} />
    </div>
  );
}

export function SelectField({
  id,
  label,
  name,
  error,
  required,
  options,
  autoComplete,
  value,
  onChange,
  onBlur,
}: Base & {
  options: string[];
  autoComplete?: string;
  value: string;
  onChange: ChangeEventHandler<HTMLSelectElement>;
}) {
  return (
    <div data-field="">
      <label htmlFor={id} className="mb-2 block text-small font-medium text-silver">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          name={name}
          required={required}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${id}-error`}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={`${fieldCls} appearance-none pr-10`}
        >
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <FocusLine />
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 12 12"
          className="pointer-events-none absolute right-4 top-1/2 size-3 -translate-y-1/2 text-mute"
        >
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
      <ErrorText id={id} error={error} />
    </div>
  );
}

export function Checkbox({
  id,
  label,
  name,
  error,
  required,
  checked,
  onChange,
  onBlur,
  inputRef,
}: Base & {
  checked: boolean;
  onChange: ChangeEventHandler<HTMLInputElement>;
  inputRef?: Ref<HTMLInputElement>;
}) {
  return (
    <div data-field="">
      <label htmlFor={id} className="flex min-h-12 cursor-pointer items-start gap-3 py-1 text-small text-silver">
        <span className="relative mt-0.5 grid size-5 shrink-0 place-items-center">
          <input
            ref={inputRef}
            id={id}
            name={name}
            type="checkbox"
            required={required}
            aria-required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={`${id}-error`}
            checked={checked}
            onChange={onChange}
            onBlur={onBlur}
            className="peer size-5 cursor-pointer appearance-none rounded-xs border border-steel bg-void transition-colors duration-200 checked:border-cyan checked:bg-cyan"
          />
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 12 12"
            className="pointer-events-none absolute size-3 text-void opacity-0 peer-checked:opacity-100"
          >
            <path d="M2 6.5l2.5 2.5L10 3.5" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </span>
        <span className="pt-px">{label}</span>
      </label>
      <ErrorText id={id} error={error} />
    </div>
  );
}
