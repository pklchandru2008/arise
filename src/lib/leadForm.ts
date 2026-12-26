import { APPS_SCRIPT_URL } from '../config';

export interface LeadFields {
  name: string;
  email: string;
  phone: string;
}

/**
 * Sends a lead to Google Sheets via Apps Script.
 * Uses the GET + no-cors approach so it works from file:// and localhost.
 * The response is opaque, so the caller only knows whether the request was sent.
 */
export function submitLead(fields: LeadFields): Promise<Response> {
  const url =
    APPS_SCRIPT_URL +
    '?' +
    new URLSearchParams({ name: fields.name, email: fields.email, phone: fields.phone });

  return fetch(url, { method: 'GET', mode: 'no-cors' });
}
