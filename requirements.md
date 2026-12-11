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
- The live application alternatives are the supplied Google Form and WhatsApp/Facebook community links; use them exactly. Do not pretend a website-native submission is live until its secure backend is enabled and tested.
- Website-native registration and forum posting involve personal data, including phone, email, and age fields from the supplied form, and the form includes school-age categories. Before accepting submissions, confirm guardian/minor consent handling, a privacy notice and data-retention policy, and who may access/export/delete registrations.
- Admin access should use authenticated identities and an exact email allowlist; do not build a shared password or expose admin features to unauthenticated visitors. The identity provider must be confirmed; Manus OAuth is the platform default when no provider is specified.

## Launch content defaults

- Present book ideas as a shortlist, not as an already-approved Book of the Month. Suggested accessible starters: *The Little Prince* (*الأمير الصغير*), *The Alchemist* (*الخيميائي*), and *Atomic Habits* (*العادات الذرية*). Recommend *The Little Prince* as a friendly first-cycle option because it is short and discussion-rich, while making clear that the members can choose the final title.
- Show a sample four-week cadence: Week 1 opening and reading habit; Week 2 first discussion; Week 3 ideas-to-practice prompt; Week 4 closing meetup/review and next-book vote. Exact meeting dates, page counts, selected book, and actual application URL remain to be set by club management.

## Platform constraints

- The current public landing page is static, with server and managed database disabled. The requested internal registration, admin CMS, and forum require a server and persistent database. These managed capabilities are one-way enablements; development and publication share the same database, and the platform does not provide a separate staging database or point-in-time recovery. Enable them only after the owner confirms.
- Single route at `/`; route manifest must match implemented pages.
