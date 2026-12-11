import type { ContactFormData, ContactValidationErrors } from '../types/lcac';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(data: ContactFormData): {
  isValid: boolean;
  errors: ContactValidationErrors;
} {
  const errors: ContactValidationErrors = {};

  const fullName = data.fullName.trim();
  const email = data.email.trim();
  const phone = data.phone.trim();
  const programmeSlug = data.programmeSlug.trim();
  const message = data.message.trim();

  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  } else if (fullName.length > 120) {
    errors.fullName = 'Full name must be 120 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (email.length > 320) {
    errors.email = 'Email address must be 320 characters or fewer.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (phone.length > 40) {
    errors.phone = 'Phone number must be 40 characters or fewer.';
  }

  if (!data.category) {
    errors.category = 'Please select an enquiry type.';
  }

  if (programmeSlug.length > 100) {
    errors.programmeSlug = 'Programme selection must be 100 characters or fewer.';
  }

  if (!message) {
    errors.message = 'Please enter your message.';
  } else if (message.length < 15) {
    errors.message = 'Please provide a brief message of at least 15 characters.';
  } else if (message.length > 5000) {
    errors.message = 'Message must be 5000 characters or fewer.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
