# Requirements — New Book Club

## Product goal

Build a responsive public landing site for New Book Club, an online youth reading community under NEX Egypt, with the positioning “Read More. Think Deeper. Grow Together.” It should communicate that beginners are welcome and show how reading leads into thoughtful conversation and shared growth. Use “New Book Club” as the public website name and keep NEX Egypt as the parent organization.

## User-requested content

- Explain the mission: spread reading culture; encourage consistent reading; develop critical thinking, analysis, discussion, and expression; exchange knowledge; form a youth community focused on learning and growth.
- Explain the fully online operating model: one book each month, a reading plan, weekly discussions, quote/idea sharing, online meetups, and future author/specialist guests.
- Present activities: Book of the Month, Quote of the Week, Reader of the Month, Meet the Author, Monthly Reading Challenge, NEX Book Review, and From Pages to Practice.
- Present participant groups: Management Team, Active Members, Guest Speakers, and Book Reviewers.
- Describe management roles: Club Leader, Vice Leader, Reading Coordinator, Discussion Moderator, Community Manager, Content Creator, Graphic Designer, PR Coordinator, and Event Organizer.
- Outline a first-month plan, recommend suitable first-cycle titles, and distinguish proposed recommendations from a final member-approved selection.
- Mention certificates/recognition for active members and the management team based on contributions and completed responsibilities.
- Include a prominent route toward membership/application information. The owner supplied the live Google Form, Facebook group, WhatsApp community, and technical-support WhatsApp number; show each destination separately.
- Add a website-native registration form matching the supplied Google Form, plus the Google Form as an alternate registration route.
- Add a scientific/learning discussion forum and an admin area that lets authorized admins edit site content and manage registrations/forum posts without code changes.
- The intended website admin email allowlist is muhammedeldesouki@gmail.com, nex.egypt@gmail.com, and auvenza1egypt@gmail.com. Do not expose these addresses publicly.

## Experience requirements

- Bilingual Arabic and English with a visible language toggle.
- Arabic uses correct RTL direction; English uses LTR. Layout remains responsive and readable on phone and desktop.
- Purple is the signature identity cue, with accessible contrast, warm editorial styling, and a distinct club wordmark/mark.
- Navigation links scroll to meaningful sections; buttons communicate their destination.
- Keep the supplied Google Form as a separate alternative, alongside separate Facebook and WhatsApp community links and WhatsApp support.
- Website-native registration is enabled only for adults aged 18 or older. The form mirrors the supplied questions, accepts submissions through server-side validation, and records applications as pending review.
- Application data is private to the exact server-checked admin allowlist. Rejected/incomplete applications are scheduled for deletion 90 days after decision; accepted records are scheduled for deletion 90 days after membership end. Admins can delete records immediately. Expired records are purged on subsequent registration/admin requests.
- Admin authentication uses Manus OAuth. The only authorized addresses are the three values in the server-only allowlist; addresses are not published on the site. Admins can review applications, manage member status, edit public page text/books/links through the CMS, and moderate/delete forum posts.
- Forum access requires Manus sign-in with the same email on an accepted, active application. New posts are held pending moderation and are not public until approved. Text-only posts; no uploads, comments, or member directory are enabled.

## Launch content defaults

- Present book ideas as a shortlist, not as an already-approved Book of the Month. Suggested accessible starters: *The Little Prince* (*الأمير الصغير*), *The Alchemist* (*الخيميائي*), and *Atomic Habits* (*العادات الذرية*). Recommend *The Little Prince* as a friendly first-cycle option because it is short and discussion-rich, while making clear that the members can choose the final title.
- Show a sample four-week cadence: Week 1 opening and reading habit; Week 2 first discussion; Week 3 ideas-to-practice prompt; Week 4 closing meetup/review and next-book vote. Exact meeting dates, page counts, selected book, and actual application URL remain to be set by club management.

## Platform constraints

- Managed server and database are enabled with the owner's explicit approval. Development and publication share the same database; there is no separate staging database or point-in-time recovery.
- Implemented routes: `/`, `/register`, `/forum`, `/admin`.
