// GTM Agent Mail — Sajtkonfiguration
// Alla kontaktpunkter (kalender + WhatsApp) styrs härifrån.

export const SITE_CONFIG = {
  SITE_NAME: "GTM Agent Mail",
  // ⚠️ PLACEHOLDER — byt till riktig kalenderlänk (zcal/calendly) när den finns.
  // Exempel: "https://zcal.co/jonashylten/5min"
  CALENDAR_URL: "https://cal.com/jonashylten/5min",
  WHATSAPP_NUMBER: "46701619978",
} as const;

export function waLink(message: string): string {
  return `https://wa.me/${SITE_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
