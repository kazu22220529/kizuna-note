import type { ComponentProps, ReactNode } from "react";

type AuthPageLayoutProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function BrandLogo() {
  return (
    <div className="inline-flex items-center gap-3">
      <span
        aria-hidden="true"
        className="flex size-11 items-center justify-center rounded-2xl bg-brand text-lg font-bold text-white shadow-sm shadow-brand/25"
      >
        K
      </span>
      <span className="text-xl font-bold tracking-tight text-slate-900">
        Kizuna<span className="text-brand">Note</span>
      </span>
    </div>
  );
}

export function AuthPageLayout({
  title,
  description,
  children,
}: AuthPageLayoutProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10 sm:px-6">
      <div className="w-full max-w-md">
        <div className="mb-7 flex justify-center">
          <BrandLogo />
        </div>

        <section className="rounded-3xl border border-border bg-surface p-6 shadow-[0_20px_60px_-32px_rgba(15,23,42,0.28)] sm:p-8">
          <header className="mb-7 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {title}
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {description}
            </p>
          </header>

          {children}
        </section>
      </div>
    </main>
  );
}

type AuthFieldProps = {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
};

export function AuthField({ id, label, error, children }: AuthFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-semibold text-slate-700">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-rose-600">
          {error}
        </p>
      )}
    </div>
  );
}

export const authInputClassName =
  "block w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-brand/10";

type AuthInputProps = ComponentProps<"input"> & {
  error?: string;
};

export function AuthInput({ error, ...props }: AuthInputProps) {
  return (
    <input
      {...props}
      aria-invalid={error ? true : undefined}
      aria-describedby={error && props.id ? `${props.id}-error` : undefined}
      className={authInputClassName}
    />
  );
}

type AuthSubmitButtonProps = {
  pending: boolean;
  pendingLabel: string;
  children: ReactNode;
};

export function AuthSubmitButton({
  pending,
  pendingLabel,
  children,
}: AuthSubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-xl bg-brand px-4 py-3.5 text-sm font-semibold text-white shadow-sm shadow-brand/20 transition hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/20 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? pendingLabel : children}
    </button>
  );
}
