'use client';

import Link from 'next/link';
import { CheckCircle2, UserPlus } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { AuthField } from '@/components/auth/AuthField';
import {
  validateRegisterForm,
  type FieldErrors,
  type RegisterFormValues,
  type RegisterRoleOption,
} from '@/lib/validation';

const ROLE_OPTIONS: ReadonlyArray<{
  readonly value: RegisterRoleOption;
  readonly title: string;
  readonly description: string;
}> = [
  {
    value: 'PLAYER',
    title: 'Player / Captain',
    description: 'Create squads, enter tournaments, submit match proof.',
  },
  {
    value: 'ORGANIZER',
    title: 'Tournament Organizer',
    description: 'Host brackets, verify eSewa/Khalti slips, manage streams.',
  },
];

export function RegisterForm() {
  const [values, setValues] = useState<RegisterFormValues>({
    fullName: '',
    email: '',
    role: 'PLAYER',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });
  const [errors, setErrors] = useState<
    FieldErrors<
      'fullName' | 'email' | 'password' | 'confirmPassword' | 'acceptTerms'
    >
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registeredPreview, setRegisteredPreview] = useState<{
    readonly email: string;
    readonly role: RegisterRoleOption;
  } | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setRegisteredPreview(null);

    const validationErrors = validateRegisterForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setRegisteredPreview({
        email: values.email.trim(),
        role: values.role,
      });
    }, 300);
  };

  return (
    <div className="mx-auto w-full max-w-lg rounded-2xl border border-slate-800 bg-[#131F38]/95 p-6 shadow-2xl shadow-slate-950/60 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D9488]/20 text-[#2DD4BF] ring-1 ring-[#0D9488]/40">
          <UserPlus className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-xl font-bold text-slate-50">
            Create NexTourney Account
          </h1>
          <p className="text-xs text-slate-400">
            Join competitive brackets or launch your own esports circuit
          </p>
        </div>
      </div>

      {registeredPreview ? (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#0D9488]/40 bg-[#0D9488]/15 p-3.5 text-xs text-[#2DD4BF]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">Registration payload validated</p>
            <p className="mt-0.5 text-slate-200">
              Account for <span className="font-mono">{registeredPreview.email}</span>{' '}
              ({registeredPreview.role}) is ready to wire to Sprint 2{' '}
              <span className="font-mono">POST /api/auth/register</span>.
            </p>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <AuthField
          id="register-fullname"
          label="Full Name"
          type="text"
          value={values.fullName}
          placeholder="Anmol Poudel"
          autoComplete="name"
          error={errors.fullName}
          onChange={(fullName) => {
            setValues((prev) => ({ ...prev, fullName }));
            if (errors.fullName) {
              setErrors((prev) => ({ ...prev, fullName: undefined }));
            }
          }}
        />

        <AuthField
          id="register-email"
          label="Email Address"
          type="email"
          value={values.email}
          placeholder="player@nextourney.gg"
          autoComplete="email"
          error={errors.email}
          onChange={(email) => {
            setValues((prev) => ({ ...prev, email }));
            if (errors.email) {
              setErrors((prev) => ({ ...prev, email: undefined }));
            }
          }}
        />

        <fieldset>
          <legend className="text-sm font-medium text-slate-200">
            Account Role
          </legend>
          <div className="mt-1.5 grid gap-2.5 sm:grid-cols-2">
            {ROLE_OPTIONS.map((option) => {
              const selected = values.role === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    setValues((prev) => ({ ...prev, role: option.value }))
                  }
                  className={`rounded-xl border p-3 text-left transition ${
                    selected
                      ? 'border-[#2563EB] bg-[#2563EB]/15 ring-1 ring-[#2563EB]/40'
                      : 'border-slate-700/90 bg-[#0F172A] hover:border-slate-600'
                  }`}
                >
                  <p className="text-xs font-semibold text-slate-100">
                    {option.title}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                    {option.description}
                  </p>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <AuthField
            id="register-password"
            label="Password"
            type="password"
            value={values.password}
            placeholder="Min 8 chars, letter + number"
            autoComplete="new-password"
            error={errors.password}
            onChange={(password) => {
              setValues((prev) => ({ ...prev, password }));
              if (errors.password) {
                setErrors((prev) => ({ ...prev, password: undefined }));
              }
            }}
          />

          <AuthField
            id="register-confirm-password"
            label="Confirm Password"
            type="password"
            value={values.confirmPassword}
            placeholder="Re-enter password"
            autoComplete="new-password"
            error={errors.confirmPassword}
            onChange={(confirmPassword) => {
              setValues((prev) => ({ ...prev, confirmPassword }));
              if (errors.confirmPassword) {
                setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
              }
            }}
          />
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={values.acceptTerms}
              onChange={(event) => {
                setValues((prev) => ({
                  ...prev,
                  acceptTerms: event.target.checked,
                }));
                if (errors.acceptTerms) {
                  setErrors((prev) => ({ ...prev, acceptTerms: undefined }));
                }
              }}
              className="mt-0.5 h-4 w-4 rounded border-slate-700 bg-[#0F172A] accent-[#2563EB]"
            />
            <span>
              I agree to abide by tournament fair-play rules, anti-smurf
              verification, and dispute resolution policies.
            </span>
          </label>
          {errors.acceptTerms ? (
            <p role="alert" className="mt-1.5 text-xs text-rose-400">
              {errors.acceptTerms}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#2563EB]/25 transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Validating account...' : 'Create Account'}
        </button>
      </form>

      <p className="mt-6 border-t border-slate-800 pt-5 text-center text-xs text-slate-400">
        Already registered?{' '}
        <Link
          href="/login"
          className="font-semibold text-[#60A5FA] transition hover:text-[#93C5FD]"
        >
          Sign in instead
        </Link>
      </p>
    </div>
  );
}
