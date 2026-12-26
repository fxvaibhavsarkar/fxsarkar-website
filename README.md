# FXSarKar — Professional Trading Portfolio

A dark, premium trading portfolio and education website for **Vaibhav SarKar**, Founder of FXSarKar. Built with Next.js (App Router), TypeScript and Tailwind CSS v4.

## Run locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

> This project runs with Webpack (`next dev --webpack` / `next build --webpack`) because Turbopack native bindings are not available in the current Android environment.

## Production build

```bash
pnpm build
pnpm start
```

## Pages

| Route | Content |
| --- | --- |
| `/` | Home — professional trader profile, **Live Gold (XAUUSD) Market Chart**, **Latest XAUUSD Market Analysis**, trader philosophy |
| `/about` | About Me — the trader behind FXSarKar, personal profile, trading journey, philosophy and markets |
| `/expertise` | Trading Expertise — 14 skills across SMC/ICT, structure & price action, zones & risk; primary and other markets |
| `/strategy` | Trading Strategy — 1H / 5M / 1M multi-timeframe model, risk management (1:3 R:R objective), core principles |
| `/analysis` | Market Analysis — live XAUUSD chart, analysis framework and educational observations |
| `/portfolio` | Trade Screenshots — documentation framework with honest placeholders (no fabricated results) |
| `/journal` | Trade Journal — 9-field trade review structure |
| `/contact` | Connect — Instagram `@itsvaibhav__555` and trading interests |
| `/course` | Forex Mastery Program — full 48-class course page |

## Key components

- `src/components/LiveGoldChart.tsx` — embedded TradingView live `OANDA:XAUUSD` chart with branded fallback
- `src/components/SiteHeader.tsx` — responsive navigation across all pages
- `src/components/SiteFooter.tsx` — shared footer with full educational risk disclaimer
- `src/components/FloatingConnect.tsx` — floating connect CTA
- `src/components/PageHero.tsx`, `SectionHeading.tsx`, `InstagramIcon.tsx`, `Logo.tsx` — shared UI
- `src/lib/portfolio-data.ts`, `src/lib/content.ts` — structured content
- `public/images/` — portrait, bull emblem and chart artwork curated from the supplied FXSarKar PDFs

## Brand

- Midnight Black `#0A0A0A`
- Royal Gold `#EBBC4F`
- Pearl White `#F2F2F2`
- Playfair Display (headlines) + Montserrat (body)

## Content integrity

No account size, verified profitability, simulated trade screenshots or guaranteed results are claimed. All analysis and journal material is educational and informational only. Contact channel is Instagram `@itsvaibhav__555` — replace placeholder details only if real ones are provided.

## Record Enquiries in Google Sheets

1. Create a Google Sheet with columns: `Timestamp`, `Name`, `Contact`, `Topic`, `Message`.
2. Open **Extensions → Apps Script**, paste the script below, then click **Deploy → New deployment → Web app** (Execute as: **Me**, Who has access: **Anyone**):

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.name || "",
    data.contact || "",
    data.topic || "",
    data.message || "",
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Copy the Web App URL into `.env.local`:

```env
GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

## SEO & Google Search Indexing

This project includes `sitemap.xml`, `robots.txt`, Web App `manifest.webmanifest`, Open Graph / Twitter metadata, and Schema.org JSON-LD (`WebSite`, `Organization`, `Person` for **Vaibhav SarKar / FXSarKar**, and `Course` on `/course`).

To appear on Google Search for **"FXSarKar"** and **"Vaibhav SarKar"**:
1. Deploy the site to a public URL (e.g. `https://fxsarkar.com` or your Vercel production domain) and set `NEXT_PUBLIC_SITE_URL` in your environment variables if not using `fxsarkar.com`.
2. Open [Google Search Console](https://search.google.com/search-console), add your site property, and verify ownership (you can set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in `.env.local` / Vercel env vars).
3. Submit `sitemap.xml` (`https://your-domain/sitemap.xml`) and use **URL Inspection → Request Indexing** on `/` and `/course`.
