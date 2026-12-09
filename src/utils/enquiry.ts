// Sends website enquiries to the business Gmail from the browser, using
// EmailJS. There is no backend in this project, so this is the delivery
// channel; WhatsApp remains the fallback and the instant channel.

export interface EnquiryFields {
  name: string;
  phone: string;
  service?: string;
  pickup?: string;
  destination?: string;
  date?: string;
  time?: string;
  message?: string;
  route?: string;
  /** Which page/form the enquiry came from, useful when reading the email. */
  source: string;
}

const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;

const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';

export const isEmailConfigured = Boolean(PUBLIC_KEY && SERVICE_ID && TEMPLATE_ID);

/**
 * Sends one enquiry email. Resolves to true when EmailJS accepted the request.
 * Never throws: a failure must not stop the visitor reaching WhatsApp.
 */
export async function sendEnquiryEmail(fields: EnquiryFields): Promise<boolean> {
  if (!isEmailConfigured) {
    if (import.meta.env.DEV) {
      console.warn(
        '[enquiry] EmailJS is not configured. Set VITE_EMAILJS_PUBLIC_KEY, VITE_EMAILJS_SERVICE_ID and VITE_EMAILJS_TEMPLATE_ID in .env.local.'
      );
    }
    return false;
  }

  try {
    const response = await fetch(EMAILJS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        service_id: SERVICE_ID,
        template_id: TEMPLATE_ID,
        user_id: PUBLIC_KEY,
        template_params: {
          name: fields.name || '-',
          phone: fields.phone || '-',
          service: fields.service || '-',
          pickup: fields.pickup || '-',
          destination: fields.destination || '-',
          date: fields.date || 'Immediate',
          time: fields.time || 'Anytime',
          message: fields.message || '-',
          route: fields.route || '-',
          source: fields.source,
          submitted_at: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
        }
      })
    });

    return response.ok;
  } catch {
    return false;
  }
}

/** Builds a wa.me link with the enquiry details pre-filled. */
export function buildWhatsAppUrl(lines: string[]): string {
  return `https://wa.me/916304935877?text=${encodeURIComponent(
    ['Hello Venkat Ambulance Service,', '', ...lines].join('\n')
  )}`;
}

/**
 * Opens WhatsApp in a new tab, falling back to the current tab when a pop-up
 * blocker steps in.
 */
export function openWhatsApp(url: string): void {
  const opened = window.open(url, '_blank', 'noopener,noreferrer');
  if (!opened) {
    window.location.href = url;
  }
}
