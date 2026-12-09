export type RegisterRoleOption = 'PLAYER' | 'ORGANIZER';

export interface LoginFormValues {
  readonly email: string;
  readonly password: string;
  readonly rememberMe: boolean;
}

export interface RegisterFormValues {
  readonly fullName: string;
  readonly email: string;
  readonly role: RegisterRoleOption;
  readonly password: string;
  readonly confirmPassword: string;
  readonly acceptTerms: boolean;
}

export type FieldErrors<T extends string> = Partial<Record<T, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const HAS_LETTER_AND_NUMBER = /^(?=.*[A-Za-z])(?=.*\d).+$/;

export function validateEmail(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Email address is required.';
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return 'Enter a valid email address (e.g. captain@team.gg).';
  }
  return undefined;
}

export function validateLoginForm(
  values: LoginFormValues,
): FieldErrors<'email' | 'password'> {
  const errors: FieldErrors<'email' | 'password'> = {};

  const emailError = validateEmail(values.email);
  if (emailError) {
    errors.email = emailError;
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters long.';
  }

  return errors;
}

export function validateRegisterForm(
  values: RegisterFormValues,
): FieldErrors<
  'fullName' | 'email' | 'password' | 'confirmPassword' | 'acceptTerms'
> {
  const errors: FieldErrors<
    'fullName' | 'email' | 'password' | 'confirmPassword' | 'acceptTerms'
  > = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Full name is required.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const emailError = validateEmail(values.email);
  if (emailError) {
    errors.email = emailError;
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  } else if (!HAS_LETTER_AND_NUMBER.test(values.password)) {
    errors.password = 'Password must include both letters and numbers.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Confirm your password.';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  if (!values.acceptTerms) {
    errors.acceptTerms =
      'Please accept the NexTourney fair-play and tournament terms.';
  }

  return errors;
}
