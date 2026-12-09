'use client';

import Link from 'next/link';
import { CheckCircle2, Lock } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { AuthField } from '@/components/auth/AuthField';
import {
  validateLoginForm,
  type FieldErrors,
  type LoginFormValues,
} from '@/lib/validation';

export function LoginForm() {
  const [values, setValues] = useState<LoginFormValues>({
    email: '',
    password: '',
    rememberMe: true,
  });
  const [errors, setErrors] = useState<FieldErrors<'email' | 'password'>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewSuccessEmail, setPreviewSuccessEmail] = useState<string | null>(
    null,
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPreviewSuccessEmail(null);

    const validationErrors = validateLoginForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setPreviewSuccessEmail(values.email.trim());
    }, 300);
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-800 bg-[#131F38]/95 p-6 shadow-2xl shadow-slate-950/60 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB]/20 text-[#60A5FA] ring-1 ring-[#2563EB]/40">
          <Lock className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-xl font-bold text-slate-50">
            Sign in to NexTourney
          </h1>
          <p className="text-xs text-slate-400">
            Access team rosters, match rooms, and brackets
          </p>
        </div>
      </div>

      {previewSuccessEmail ? (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#0D9488]/40 bg-[#0D9488]/15 p-3.5 text-xs text-[#2DD4BF]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">Client validation passed</p>
            <p className="mt-0.5 text-slate-200">
              Ready for Sprint 2 JWT login endpoint (`POST /api/auth/login`) for{' '}
              <span className="font-mono">{previewSuccessEmail}</span>.
            </p>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <AuthField
          id="login-email"
          label="Email Address"
          type="email"
          value={values.email}
          placeholder="captain@nextourney.gg"
          autoComplete="email"
          error={errors.email}
          onChange={(email) => {
            setValues((prev) => ({ ...prev, email }));
            if (errors.email) {
              setErrors((prev) => ({ ...prev, email: undefined }));
            }
          }}
        />

        <AuthField
          id="login-password"
          label="Password"
          type="password"
          value={values.password}
          placeholder="Enter your password"
          autoComplete="current-password"
          error={errors.password}
          onChange={(password) => {
            setValues((prev) => ({ ...prev, password }));
            if (errors.password) {
              setErrors((prev) => ({ ...prev, password: undefined }));
            }
          }}
        />

        <div className="flex items-center justify-between text-xs">
          <label className="inline-flex cursor-pointer items-center gap-2 text-slate-300">
            <input
              type="checkbox"
              checked={values.rememberMe}
              onChange={(event) =>
                setValues((prev) => ({
                  ...prev,
                  rememberMe: event.target.checked,
                }))
              }
              className="h-4 w-4 rounded border-slate-700 bg-[#0F172A] accent-[#2563EB]"
            />
            Keep session active
          </label>
          <span className="text-slate-500">HttpOnly JWT (Sprint 2)</span>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#2563EB]/25 transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Validating credentials...' : 'Sign In'}
        </button>
      </form>

      <p className="mt-6 border-t border-slate-800 pt-5 text-center text-xs text-slate-400">
        New to NexTourney?{' '}
        <Link
          href="/register"
          className="font-semibold text-[#60A5FA] transition hover:text-[#93C5FD]"
        >
          Create a player or organizer account
        </Link>
      </p>
    </div>
  );
}
