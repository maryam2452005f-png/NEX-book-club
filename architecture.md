# New Book Club — Architecture & Design

## Product architecture

A bilingual (Arabic/English) React site served by Vite and an Express/tRPC server on port 3000. Managed MySQL stores private member applications, editable public content, and forum posts. Manus OAuth identifies signed-in users; admin procedures enforce a server-only exact email allowlist. Native applications are adult-only (18+); accepted members authenticate with the email on their application before accessing the text forum. Main routes are `/`, `/register`, `/forum`, and `/admin`, recorded in `client/public/manus-routes.json`. The landing page loads editable text, book shortlist and joining/support links from `site_content` with safe in-code defaults.

## Design direction

The confirmed brief asks for a clear purple brand cue and an encouraging youth community. Three possible treatments were considered: (1) editorial book-journal with lilac-paper textures and confident type (0.78); (2) playful sticker-led reading scrapbook (0.13); and (3) dark literary salon (0.09). The first is selected to balance youthful energy with trust and long-term readability.

- **Design movement:** Contemporary independent literary journal, interpreted with accessible digital community cues.
- **Core principles:** Make the next step obvious; make reading feel social, not academic; keep bilingual content equally expressive; distinguish proposed launch ideas from confirmed programming.
- **Color philosophy:** Deep aubergine anchors the identity and signals curiosity; vivid orchid lends optimism; warm ivory and pale lilac keep the page calm and readable. Brand signature: NEX violet `#6F3CC3`.
- **Layout paradigm:** Magazine-like left/right asymmetry, oversized hero copy, a floating chapter marker, and alternating wide editorial bands; responsive single-column reading flow on mobile.
- **Signature elements:** A simple N-shaped open-book monogram; chapter/reading-progress chips; fine lilac rules and short “margin note” callouts.
- **Interaction philosophy:** Low-friction anchor navigation, a clear Arabic/English toggle that updates direction, subtle hover feedback, and no false promise of a working application submission before an application URL exists.
- **Animation:** Short, restrained opacity/translate-in on visible blocks where supported; hover lift on cards; respect `prefers-reduced-motion`; no motion-dependent content.
- **Typography system:** `DM Sans` for English UI and body, `Cairo` for Arabic with a comfortably open line height. Use a bold display face for hero statements, compact uppercase-style eyebrow labels only in English.
- **Brand essence:** A welcoming online reading circle for young people in Egypt who want to read consistently, think critically, and grow together. Personality: curious, warm, thoughtful.
- **Brand voice:** Inviting and specific; never imply prior reading experience is required. Example lines: “A chapter at a time. A better conversation every week.” / “مش لازم تكون قارئ محترف—ابدأ من صفحة.”
- **Wordmark & logo:** A CSS-rendered open-book monogram paired with the New Book Club wordmark; NEX Egypt remains the parent organization, and no unsupplied official NEX logo is imitated.

## Key page sections

Sticky compact navigation; hero and bilingual CTA; club purpose/benefits; four-step monthly rhythm; first-cycle book shortlist and an example four-week plan; club activities; participant groups and management responsibilities; recognition; separate registration options; a member forum; and admin-only CMS/application/moderation views. Applications are never returned to public procedures. Database migration `0001_club_features.sql` adds tables for applications, CMS values and moderated forum posts.
