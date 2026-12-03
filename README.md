# Jesil's Baby Shower Invitation

A mobile-first Next.js invitation website with an animated curtain-opening entry, invitation details, countdown, RSVP form, and email notifications via Resend.

## Event details
- Jesil's Baby Shower
- February 14, 2027
- Venue: To be announced
- Hosts: Niraj & Jesil
- RSVP notifications: nirajjani22@gmail.com

## Run locally
1. Install Node.js 20 or newer.
2. In this folder, run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Fill in `RESEND_API_KEY` and `RESEND_FROM_EMAIL`.
5. Run `npm run dev` and open http://localhost:3000.

## Enable email RSVP notifications
1. Create an account at https://resend.com.
2. Create an API key.
3. Verify a sending domain in Resend and choose a sender address on that domain.
4. Set these environment variables in `.env.local`:
   - `RESEND_API_KEY`
   - `RESEND_FROM_EMAIL` (example: `Jesil's Baby Shower <rsvp@your-verified-domain.com>`)
   - `RSVP_TO_EMAIL` (already defaults to `nirajjani22@gmail.com`)
5. Restart the local server and submit a test RSVP.

The API key must only exist in server-side environment variables. Never put it in browser code or commit `.env.local`.

## Deploy
Deploy this folder to Vercel (recommended) or another Node.js host:
1. Push the project to a private GitHub repository.
2. Import the repository into Vercel.
3. Add the three environment variables in the Vercel project settings.
4. Deploy and test an RSVP from a phone.
5. Share the resulting HTTPS URL.

## Optional background music
The music control is included and starts OFF. To enable playback:
1. Obtain a royalty-free/licensed instrumental track that you have permission to use.
2. Save it as `public/indian-instrumental.mp3`.
3. Deploy again. The existing music toggle will play/pause the track after the guest taps it. Keep music OFF by default.

## Change venue later
Edit the venue text in `app/page.tsx` (`Venue details coming soon`) when the location is confirmed. The date and other invitation copy are in the same file.

## RSVP data and privacy
Each valid submission triggers an email to `RSVP_TO_EMAIL`. This starter does not retain a database copy of responses; keep the notification emails as your RSVP record. If you want a searchable guest list/export, add a database such as Supabase before launch. Add rate limiting and bot protection (e.g. Turnstile) before sharing the public URL widely.

## Important production checks
- Verify the sender domain with Resend.
- Test both accept and decline responses.
- Test on iPhone and Android.
- Add a privacy notice appropriate to your use.
- Keep secrets out of source control.
