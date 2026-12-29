// analytics.ts
// Google Analytics loads only after cookie consent, so gtag may not exist.
// Never pass names, emails or message text to an event.
type LeadSource = 'contact_form' | 'project_assistant';

export function trackLead(source: LeadSource): void {
  const { gtag } = window as Window & { gtag?: (...args: unknown[]) => void };
  gtag?.('event', 'generate_lead', { lead_source: source });
}
