# Premium Animated Wedding Invitation

A mobile-first, single-page Next.js wedding invitation with 8 scroll scenes, Framer Motion reveal animations, floating petals, a live countdown, calendar link, Google Maps directions, and an RSVP form.

## Run locally
1. Install Node.js 18.17+.
2. Run `npm install`
3. Run `npm run dev`
4. Open http://localhost:3000

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Keep the default Next.js settings and deploy.

## Customize
Edit the `wedding` object and `events` array near the top of `app/page.tsx`.
Replace the sample couple names, date, venue, address, and event details with confirmed information.

## Important RSVP note
This starter stores RSVP submissions in the visitor's browser localStorage only. It is a visual/functional front-end demo, not a shared database. Connect Supabase or another backend before using it for real guest responses.
