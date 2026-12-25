import { SITE_CONFIG } from '../data/config';

export interface ReservationDetails {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  experience?: string;
  seating?: string;
  notes?: string;
}

export interface ContactDetails {
  name: string;
  email: string;
  phone?: string;
  topic: string;
  message: string;
}

export function buildChatUrl(message: string, chatNumber: string = SITE_CONFIG.chatNumber): string {
  const cleanNumber = chatNumber.replace(/[^0-9]/g, '') || '91XXXXXXXXXX';
  const target = cleanNumber.length >= 6 ? cleanNumber : chatNumber;
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}

export function buildDishOrderUrl(
  dishName: string,
  price: number,
  quantity: number = 1,
  chatNumber: string = SITE_CONFIG.chatNumber
): string {
  const qtyText = quantity > 1 ? ` (x${quantity})` : '';
  const total = price * quantity;
  const message = `Hello Kumo, I would like to order: ${dishName}${qtyText} — ₹${total.toLocaleString('en-IN')}. Please confirm availability and preparation time.`;
  return buildChatUrl(message, chatNumber);
}

export function buildExperienceBookingUrl(
  experienceName: string,
  price: number,
  chatNumber: string = SITE_CONFIG.chatNumber
): string {
  const message = `Hello Kumo, I would like to book the ${experienceName} (₹${price.toLocaleString('en-IN')}). Please share available dates and seating times.`;
  return buildChatUrl(message, chatNumber);
}

export function buildReservationUrl(
  details: ReservationDetails,
  chatNumber: string = SITE_CONFIG.chatNumber
): string {
  const lines = [
    'Hello Kumo, I would like to request a table reservation:',
    `Name: ${details.name.trim()}`,
    `Phone: ${details.phone.trim()}`,
    `Email: ${details.email.trim()}`,
    `Date: ${details.date}`,
    `Time: ${details.time}`,
    `Guests: ${details.guests}`,
  ];
  if (details.experience && details.experience !== 'Regular Dining') {
    lines.push(`Experience: ${details.experience}`);
  }
  if (details.seating) {
    lines.push(`Seating: ${details.seating}`);
  }
  if (details.notes?.trim()) {
    lines.push(`Notes: ${details.notes.trim()}`);
  }
  return buildChatUrl(lines.join('\n'), chatNumber);
}

export function buildContactUrl(
  details: ContactDetails,
  chatNumber: string = SITE_CONFIG.chatNumber
): string {
  const lines = [
    `Hello Kumo — ${details.topic}`,
    `From: ${details.name.trim()}`,
    `Email: ${details.email.trim()}`,
  ];
  if (details.phone?.trim()) {
    lines.push(`Phone: ${details.phone.trim()}`);
  }
  lines.push(`Message: ${details.message.trim()}`);
  return buildChatUrl(lines.join('\n'), chatNumber);
}
