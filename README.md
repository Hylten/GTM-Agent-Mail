# GTM Agent Mail

Svensk webbplats för GTM Engineering, outbound och AI-personaliserad lead generation.

Byggd som en kopia av Hyltén Venture Studio — samma design, struktur, animationer och blogg. Enda skillnaden: landningssidans branding och copy är anpassad till GTM Agent Mail, och bloggens webbplatsnamn är bytt till GTM Agent Mail (artikelinnehållet är identiskt).

## Key Features
- **Institutional Design**: Dark mode (#050505) with Titanium Gold (#C5A059) accents.
- **Outbound-modellen**: Hitta → Researcha → Personalisera → Kontakta → Följ upp → Boka möte.
- **Powered by Roials Alpha OS**: Proprietär agentbaserad GTM-infrastruktur.
- **Stack**: Vite + React + Framer Motion + Lucide React.

## Konfiguration

Alla kontaktpunkter styrs från `src/config.ts`:

- `CALENDAR_URL` — kalenderlänk för "Boka 5 min" (zcal/calendly). **Placeholder — byt till riktig länk.**
- `WHATSAPP_NUMBER` — WhatsApp-nummer för alla wa.me-länkar.

## Getting Started

1. `npm install`
2. `npm run dev`

## Bygge & deploy

- `npm run build` → `dist/`
- GitHub Actions deployar till GitHub Pages: https://hylten.github.io/GTM-Agent-Mail/

## Blogg (Intelligence)

- Artiklar: `content/intelligence/*.md` (sv) + `content/intelligence_en/*.md` (en)
- Decap CMS: `public/admin/` — pekar på repot `Hylten/GTM-Agent-Mail`
