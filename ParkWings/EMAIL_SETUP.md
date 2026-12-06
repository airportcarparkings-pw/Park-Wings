# Booking confirmation email

The site accepts any syntactically valid recipient email address. Confirming a booking sends its reference, airport, drop-off, and return details through the Resend API.

Email delivery requires deploying the site with its included `api/send-booking-confirmation.js` serverless function. For example, deploy either the project root or the nested `ParkWings` directory as the site root on Vercel. Opening `index.html` directly from disk will not provide the API route.

Before deployment:

1. Verify a sender domain in Resend. The sender must be an address on that verified domain; a customer's Gmail/Yahoo/Outlook address is accepted as the recipient, but is not the sender identity.
2. Set these server-side environment variables in the hosting project:
   - `RESEND_API_KEY` — Resend API key. Keep it out of browser code and source control.
   - `RESEND_FROM_EMAIL` — sender, for example `ParkWings <bookings@your-verified-domain.example>`.
3. Redeploy the site and test using an address you control.

The endpoint applies a small per-instance rate limit. Configure a persistent hosting-provider rate limit before relying on it for high-volume production traffic.
