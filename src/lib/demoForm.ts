export interface DemoRequestInput {
  firstName: string;
  lastName: string;
  email: string;
  companySize: string;
}

export interface DemoRequestErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  companySize?: string;
}

export interface DemoRequestValidationResult {
  valid: boolean;
  errors: DemoRequestErrors;
  sanitized: DemoRequestInput;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const COMPANY_SIZE_OPTIONS = [
  '1 – 20 seats',
  '21 – 100 seats',
  '101 – 500 seats',
  '500+ enterprise',
] as const;

export function validateDemoRequest(input: DemoRequestInput): DemoRequestValidationResult {
  const sanitized: DemoRequestInput = {
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
    email: input.email.trim().toLowerCase(),
    companySize: input.companySize.trim(),
  };

  const errors: DemoRequestErrors = {};

  if (!sanitized.firstName) {
    errors.firstName = 'Enter your first name.';
  } else if (sanitized.firstName.length < 2) {
    errors.firstName = 'First name must be at least 2 characters.';
  }

  if (!sanitized.lastName) {
    errors.lastName = 'Enter your last name.';
  } else if (sanitized.lastName.length < 2) {
    errors.lastName = 'Last name must be at least 2 characters.';
  }

  if (!sanitized.email) {
    errors.email = 'Enter your work email address.';
  } else if (!EMAIL_PATTERN.test(sanitized.email)) {
    errors.email = 'Enter a valid email address (for example, name@company.com).';
  }

  if (!sanitized.companySize) {
    errors.companySize = 'Select your team size.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}
