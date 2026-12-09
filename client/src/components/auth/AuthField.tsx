'use client';

import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

interface AuthFieldProps {
  readonly id: string;
  readonly label: string;
  readonly type: 'text' | 'email' | 'password';
  readonly value: string;
  readonly placeholder: string;
  readonly autoComplete?: string;
  readonly error?: string | undefined;
  readonly onChange: (value: string) => void;
}

export function AuthField({
  id,
  label,
  type,
  value,
  placeholder,
  autoComplete,
  error,
  onChange,
}: AuthFieldProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordField = type === 'password';
  const resolvedType = isPasswordField && showPassword ? 'text' : type;
  const errorId = `${id}-error`;

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-slate-200"
      >
        {label}
      </label>
      <div className="relative mt-1.5">
        <input
          id={id}
          name={id}
          type={resolvedType}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.value)}
          className={`w-full rounded-xl border bg-[#0F172A] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition focus:outline-none ${
            isPasswordField ? 'pr-10' : ''
          } ${
            error
              ? 'border-rose-500/80 focus:border-rose-400'
              : 'border-slate-700 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/25'
          }`}
        />
        {isPasswordField ? (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 transition hover:text-slate-200"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        ) : null}
      </div>
      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-rose-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}
