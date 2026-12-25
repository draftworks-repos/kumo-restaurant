import type { ContactDetails, ReservationDetails } from './chat';

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_MIN = 8;

export function validateReservationForm(values: ReservationDetails): FieldErrors<ReservationDetails> {
  const errors: FieldErrors<ReservationDetails> = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const digits = values.phone.replace(/[^0-9]/g, '');
  if (!digits || digits.length < PHONE_DIGITS_MIN) {
    errors.phone = 'Please enter a valid contact phone number.';
  }

  if (!values.email.trim() || !EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.date.trim()) {
    errors.date = 'Please choose a dining date.';
  }

  if (!values.time.trim()) {
    errors.time = 'Please select a seating time.';
  }

  if (!values.guests.trim()) {
    errors.guests = 'Please select the number of guests.';
  }

  return errors;
}

export function validateQuickReservation(date: string, time: string, guests: string): {
  date?: string;
  time?: string;
  guests?: string;
} {
  const errors: { date?: string; time?: string; guests?: string } = {};
  if (!date.trim()) errors.date = 'Select a date';
  if (!time.trim()) errors.time = 'Select a time';
  if (!guests.trim()) errors.guests = 'Select guests';
  return errors;
}

export function validateContactForm(values: ContactDetails): FieldErrors<ContactDetails> {
  const errors: FieldErrors<ContactDetails> = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!values.email.trim() || !EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.phone && values.phone.trim().length > 0) {
    const digits = values.phone.replace(/[^0-9]/g, '');
    if (digits.length < PHONE_DIGITS_MIN) {
      errors.phone = 'Phone number looks too short.';
    }
  }

  if (!values.topic.trim()) {
    errors.topic = 'Please select a topic.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a short message (at least 10 characters).';
  }

  return errors;
}
