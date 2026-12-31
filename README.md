# Landscape job discovery — Handshake feature challenge

## Native mobile implementations

The challenge originated from my observation on an iOS device, likely an iPad. In addition to the browser-accessible prototype, the repository contains an iPhone/iPad **Swift + SwiftUI** Xcode project and an Android **Kotlin + Jetpack Compose** project. Both reuse the fictional job dataset and show a single pane in portrait or a list/detail split in sufficiently wide landscape windows. See [native setup, architecture, and verification](native/README.md). The public web demo remains the submission URL.

An independent, student-facing prototype exploring how the Handshake mobile job-search experience could adapt to landscape orientation. This is an original concept interface, not an official Handshake client. The student-supplied Handshake wordmarks and icons are used solely to identify the feature challenge; the app displays a prototype label throughout. Every listing and demo identity is fictional. The app never connects to Handshake or submits real applications.

**Live prototype:** [handshake-landscape-prototype.vercel.app](https://handshake-landscape-prototype.vercel.app/)

## Problem and scope

The student observation underlying this project is that the Handshake mobile app remains in portrait when the device is turned sideways. This can interrupt someone using a tablet on a keyboard stand or a phone mounted sideways. Instead of designing an entire career app, this prototype focuses on finding a job, reading its details, saving it, and submitting a mock application. The proposed landscape layout keeps results and the selected job side by side; portrait uses one pane at a time. Official mobile documentation confirms the job-search flow exists but does not establish orientation support; see `PRODUCT_NOTES.md` for the verification plan and other assumptions.

## Run and try it

No install or API key is required. Open `index.html` in a browser, or run `node server.js` from the project directory and visit `http://localhost:4187`. To choose another port, set the `PORT` environment variable.

1. Search for **Python** and open Software Engineering Intern or Data Analytics Intern.
2. On a desktop-sized screen, select Portrait, then Landscape. On a phone, physically rotate the device with orientation lock off. Auto follows the viewport.
3. Save a role, open Saved, and switch orientations again. The app preserves the selected role and search state when changing orientation.
4. Open a job and use **Apply (demo)**, then confirm. The confirmation changes local UI state only.
5. Use the app navigation rail in large landscape previews, or open the navigation drawer in portrait and compact landscape. Other requested student tabs include Home, Career center, Inbox, Events, People, Employers, Feed, AI Skills Studio, Showcase, and AI work (Projects, Payments, Referrals). These are lightweight fictional context screens rather than implementations of the real services. Returning to Jobs preserves its prior search and selection.
6. Select the **JE** student avatar to open the account menu. Profile, My jobs, Meetings, Documents, Career interests, Notification preferences, School connections, Settings, Support, Help center, Terms of Service and Log out all open a demo page. **My jobs** uses the current session's saved and applied job IDs. Account preferences are reversible local mock actions; documents, support, terms and log out do not access any real service or account.

7. The five primary mobile tabs remain available along the bottom in portrait and on a compact side strip in phone landscape. The reference recording informed data structures, not copied interface assets: Jobs has role/location/workplace and school-collection filters plus posting recency; Events has category, medium, date, host, search, bookmarks and simulated registration; Skills Studio has grouped topic missions and participant counts; Inbox has fictional contacts, a draft composer and conversation threads; Documents has file names, types, dates and visibility metadata; Feed has original sample posts, follow, like, bookmark and comment controls. Saved collects jobs, events and posts. Notifications and Resume optimizer are local illustrative screens.

Run `node --test model.test.js sections.test.js activity.test.js` for the model, navigation-content, icon-reference and activity-data tests.

## Implementation decision

The project uses plain HTML, CSS and JavaScript so anyone can inspect or host it without a build process. `model.js` contains a fictional dataset plus pure search, filter, selection and layout functions; `app.js` owns user interaction and state; `styles.css` handles layout and touch-friendly resizing. Orientation changes only update presentation, rather than reinitializing application state. The selected job, tab, query, filters, saves and mock applications live in memory and reset when the page is reloaded. This separation makes responsive behavior testable and avoids a backend, account permissions, and real student information.

## AI use and agent working rules

ChatGPT helped scope the idea, implement the responsive prototype, generate fictional listings, draft documentation, and create automated tests. The initial problem and motivation came from the student's own observation; the student should verify the device behavior and review the code before submitting. Rules for agent work: keep the scope to one student flow; never access or import account data; invent all people and listings; distinguish tested behavior from assumptions; do not impersonate Handshake or reproduce its proprietary interface; make changes small and inspectable; run tests before publishing.

One AI output changed: the initial notion of merely rotating the same portrait page was replaced by a split-view layout that uses the additional horizontal space. A side-by-side list and detail pane makes it easier to explore multiple roles without repeatedly leaving the results. This is a prototype decision to validate, not claimed user-research evidence.

## Assumptions and limitations

- The user's reported portrait restriction is specific to their observed mobile environment; mobile version, device, and exact steps still need to be recorded by the student.
- The prototype is a responsive web demonstration, not a modification of the native Handshake apps. It does not force device orientation or override OS rotation lock.
- Landscape provides two panes; portrait provides navigation from list to detail. This is a proposed improvement, not an existing Handshake behavior claim.
- Jobs and identities are invented. Applications, saved roles and searches are simulated entirely locally. There are no accounts, networking requests to employers, authentication, or production data.
- Search is case-insensitive, matches all keywords, and uses a small static set. Loading/network errors do not occur in this local-data design; empty results and empty saved states are represented.
- The interface intentionally remains visually distinct. Student job-search concepts are present without claiming a pixel-for-pixel product match.
- Navigation uses original outline vector illustrations of standard icon concepts (compass, building, graduation cap, envelope, calendar, people, badge, feed, ladder, and rocket). These are not copied proprietary icon files.
- The student-supplied December 30, 2026 mobile recording was reviewed to identify information types and navigation patterns. No actual accounts, personal names, messages, documents, job listings, screenshots, or posts from it were copied into the prototype. Event date filters use a fixed December 30, 2026 demo date so the results are reproducible. AI Work and some secondary pages did not finish loading in the reference and remain illustrative. Richer context screens are still simulated, not production implementations. Session edits remain in memory only.

For a release checklist, a draft submission and usability verification, see `PRODUCT_NOTES.md`.
