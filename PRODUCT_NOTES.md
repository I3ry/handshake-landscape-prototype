# Product reasoning and submission preparation

## 1. Discovery log

| Candidate friction | Evidence status | Why it matters |
| --- | --- | --- |
| Mobile portrait-only layout | Student-reported observation; confirm the specific device and app version | Is inconvenient for a device mounted sideways or on a landscape keyboard case. |
| Repeated navigation between job results and details | Hypothesis to evaluate during real app exploration, not an asserted finding | Users comparing multiple jobs could benefit from persistent context. |
| Loss of context after an orientation change | Proposed risk to test, not an asserted existing bug | A student should retain their job selection, filters, and search when rotating. |

Before submitting, record a real session on your own account: enter a job search, select a listing, rotate the device after disabling orientation lock, then note what happens. Record the device model, OS/app version, date, and exact result. Explore at least one other student flow to document actual competing friction. Do not copy profile, employer messages, or account information. If you discover supported landscape in the app, revise the problem to better use landscape space, if supported by the evidence.

Official source: [About Handshake Mobile for iOS and Android](https://support.joinhandshake.com/hc/en-us/articles/360000857707-About-Handshake-Mobile-for-iOS-and-Android), which documents mobile browsing, job search, and applications but does not say whether the app supports landscape.

## 2. Problem statement (draft)

When I use Handshake on an iOS device positioned in landscape orientation, likely my iPad, the app remained in portrait in my observed session, making browsing and evaluating jobs less convenient. I want to explore a responsive job-discovery experience that preserves my search context and takes advantage of the wider screen, without removing the familiar portrait flow. The exact device and OS/app versions still need confirmation before submission.

## 3. Why this feature

I chose landscape adaptability because it improves an existing core student task rather than adding an unrelated feature. It can be demonstrated in a narrow job-discovery flow: search, select a role, rotate, compare, and save or apply. A side-by-side layout reduces the need to move between search results and details and can accommodate different device setups. The impact is a hypothesis, to be measured in a usability test.

## 4. Prototype behavior and acceptance criteria

- Auto mode responds to viewport orientation, and desktop reviewers can simulate both layouts.
- Portrait: browse a single list, open a role, and return to the list.
- Landscape: job results stay visible beside the selected role's detail; both panes scroll independently.
- Search query, job type filter, selected job, saved jobs and mock application state survive an orientation change.
- Saved and no-results states include a clear path back to available listings.
- The prototype contains a visible made-up-data label and fictional employers and student identity.
- Apply opens an explicit demo confirmation and sends no data.

## 5. Testing plan

| Test | Expected result |
| --- | --- |
| Open the prototype at a 390×844 portrait viewport | List is visible; clicking a job opens its detail. |
| Resize that viewport to 844×390 | List and detail appear together; chosen role remains selected. |
| Filter Remote and select a job, then rotate back | Same filter and selection remain; no horizontal overflow. |
| Save a job and navigate to Saved | Only saved jobs appear; saved status survives rotations. |
| Search for nonsense | No-results state appears. Clearing the query restores listings. |
| Apply (demo), cancel, then confirm | Cancel does nothing; confirmation updates the role and does not make a real application. |
| Open the published URL in a private window | No sign-in; the full flow works with fictional information. |

Measure task time, unnecessary navigation taps, selection retention and task completion across portrait and landscape. Ask participants whether the layout worked better for their device setup. At a minimum test a phone and a tablet, with both screen orientations and orientation lock disabled. These are proposed tests, not research results.

### Verified prototype checks (December 30, 2026)

- Eight automated model tests passed in Node.js 24.
- Opened the deployed Vercel production page, searched Python, selected Data Analytics Intern, switched to portrait, and returned to landscape. The same job and search remained selected, and the two landscape panes were visible.
- Saved the selected role, opened Saved, and confirmed the demo application. The UI displayed the locally simulated submission confirmation.
- Inspected both layouts through the desktop preview controls. Physical-device rotation, private-window testing, and the actual Handshake app's portrait limitation still need independent verification.

## 6. Screenshot and submission checklist

- [ ] Independently verify the mobile app's orientation limitation and document discovery observations.
- [ ] Capture your prototype in landscape for the submission cover.
- [ ] Compare the real student flow and prototype side by side without exporting or publishing any real student or recruiter information. If capturing the real screen, redact all data first and keep that reference private. The original prototype intentionally does not recreate the proprietary interface exactly.
- [x] Make the public [source repository](https://github.com/I3ry/handshake-landscape-prototype) available with the README.
- [x] Publish the [static prototype](https://handshake-landscape-prototype.vercel.app/) to Vercel production (GitHub Pages was configured but not serving the site at the time of verification).
- [ ] Open the final public URL in a private browser window and complete the flow.
- [ ] Supply the repository link, cover image, and short description.

## 7. Submission description (draft, under 500 characters with a typical live URL)

I chose to explore landscape support after noticing that Handshake's mobile app stayed in portrait on my device. My prototype adapts job discovery to a split-screen layout, so students can browse listings and review details without losing their place. I kept the scope focused on one student flow with search, saved jobs, and a mock application. Live: https://handshake-landscape-prototype.vercel.app/
