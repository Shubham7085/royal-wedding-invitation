# Royal Wedding Invitation — Next.js

A mobile-first, pastel royal Indian wedding invitation website with an interactive jhumka/ribbon opening, wedding scenes, countdown, events, gallery, venue, RSVP and share functionality.

## Quick start

1. Install Node.js 20.9+.
2. Extract this project.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Run `npm run dev`.
6. Open `http://localhost:3000`.

## Personalise your wedding

Edit `config/wedding.ts`:
- Names, date, city and venue
- Invitation wording and family labels
- Event schedule
- Gallery images
- Music file path

Replace the SVG placeholder gallery images in `public/images/` with your own photographs. Keep the same filenames or update `config/wedding.ts`.

Add your licensed music file at `public/music/wedding-melody.mp3`.

## RSVP modes

Without Firebase credentials, RSVP submissions are saved only in the current browser's localStorage demo mode. This is not a shared guest database.

To enable shared RSVP storage:
1. Create a Firebase project.
2. Enable Cloud Firestore.
3. Copy the web app configuration into `.env.local`.
4. Configure Firestore security rules before collecting real guest data.

Suggested starter Firestore rules (review and tighten before production):

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /wedding-rsvps/{document} {
      allow create: if request.resource.data.name is string
        && request.resource.data.name.size() > 0
        && request.resource.data.name.size() <= 100
        && request.resource.data.guests is int
        && request.resource.data.guests >= 1
        && request.resource.data.guests <= 6;
      allow read, update, delete: if false;
    }
  }
}
```

For a public production site, consider a server-side API with rate limiting and CAPTCHA/anti-spam protection. Do not expose admin access or guest data publicly.

## Deploy to Vercel

Push the project to GitHub, import the repository in Vercel, add the environment variables if Firebase is enabled, then deploy.

## Important content checklist

Before sharing the invitation:
- Confirm the actual wedding date and timezone.
- Replace venue and map link.
- Replace family placeholders.
- Replace sample gallery art with real photos.
- Add licensed music.
- Test RSVP on a second device.
- Configure Firebase rules if shared RSVP collection is required.

## Notes

- The cover includes a touch-friendly jhumka interaction and an accessible skip button.
- Music starts only after the guest enables it.
- The supplied artwork is decorative placeholder SVG artwork, not real couple photography or custom painted wedding illustrations.
- The Google Fonts import requires an internet connection; local font files can be added for offline hosting.
