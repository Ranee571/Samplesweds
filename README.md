# Invitation gallery

Use Node 22.12+ and run `npm ci`, then `npm run dev`. Open the local address shown in the terminal. The home page lists every sample invitation; choose one to preview it, including on a phone.

`npm test` checks countdown boundaries, map destinations and sharing. `npm run build` type-checks the Malabar app, creates `dist/`, and copies every invitation sample into that folder so a host can open them. `npm run preview` serves the production build locally.

The Malabar React source is available at `/malabar-app.html` during development. The shareable phone export remains `Malabar-Wedding.html`.

## Malabar wedding invitation

## Before sharing

1. Replace the fictional names, family details and location in [src/content/wedding.ts](src/content/wedding.ts). The three arguments to `text()` are English, Malayalam and Arabic. Review all translations with the families, including [src/content/translations.ts](src/content/translations.ts).
2. Confirm each event’s date, venue and entrance. Enter date and time together, e.g. `2027-12-18T11:00:00+05:30` for 11 am IST. The cover and countdown both use the Nikah time. Use a precise `mapQuery` (place or coordinates), and optionally set `directions` to a verified custom route URL.
3. Replace the generated sample photos in [public/media/](public/media/) with permission-cleared photos, or edit the paths and localized captions. The first gallery photo is the couple portrait; event images are configured separately. Keep faces centered for cropping. The original `jasmine.mp3` loop can be replaced with a licensed track. Audio only starts on request.
4. Run the tests and build. Publish the **contents** of `dist/` to a static HTTPS host. Everything in the invitation, including the original photo files, will be accessible to anyone with the public URL.
5. On a phone, check the hosted URL, all languages, `#mylanchi`, `#nikah` and `#walima`, the countdown and each map pin. Confirm the WhatsApp draft contains only the public invitation URL, without query parameters or event fragments. A localhost link will not work for guests.

There is no RSVP form, guest database or tracking. Map previews contact Google Maps only when requested. The WhatsApp button opens a draft and does not send a message automatically.
