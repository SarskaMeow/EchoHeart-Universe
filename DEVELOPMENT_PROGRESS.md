## Renaissance / private eight-destination review

See [navigation, functionality inventory, test results and next assignment](RENAISSANCE.md). Shared branch development/shared. Preview code development/renaissance at 0d6438d, private packaging 1fe0301. The eight-tab shell supersedes the seven-tab proposal. No deployment. Review the private gallery before deciding on character animation layers. Current limitations include emulated device testing, private distribution restrictions and incomplete environment motion. Keep security holds intact.

## Global navigation and homepage / awaiting visual approval

Shared branch development/shared. Code-only review in SarskaMeow/otaku-overload-preview development/global-experience at a1c8c1463ad027ef5077a2b380368d692c179025. Pages main remains 7e8cb78. Private builder and Edge tests on development/global-experience a87218d. Retrieve changes from both repositories before resuming. Open the private GlobalReview/site/index.html for the illustrated proposal. GitHub deliberately omits private art. Use frequencies.html#home on the code branch. Keep the deployed branch separate.

Implemented seven global destinations, native disclosure menus, mobile drawer, disabled Sanctuary dialog, district links, editorial home, daily picks and the venue clock. Otaku, EchoHeart and Community pages are introductory studies. Existing department interiors await visual approval. No album release, live broadcast or community access implied.

Tested the local package in Edge at 1440, 390 and 320 px. Checked radio to archive to home with demo playback continuing, Sanctuary dismissal and Otaku route. Physical devices, screen readers and full department regression on the new shell remain pending. No Firebase, auth, schema, ownership, moderation, age, rules, storage, migration, billing or production changes. No private assets on the code branch.

Next obtain creator feedback on hierarchy, artwork framing and mobile navigation before applying departmental layouts. Extend the release inventory and navigation tests before any promotion. Do not publish private assets.

## Art direction / permanent correction

[Inventory](ARTWORK_INVENTORY.md) · [Design guide](MUSIC_DESIGN.md) · [Preview](https://sarskameow.github.io/otaku-overload-preview/frequencies.html#home) · [Workflow](https://github.com/SarskaMeow/otaku-overload-preview/actions/runs/51612376995)

Shared branch development/shared. Preview 7e8cb7887a4c5bbd2d981159a91c387972b1e87f. Private test branch development/art-direction bfab32d. Fetch both upstreams before resuming. Recovery is a preview-only revert to 736fb94.

Audited five public SVGs and the CSS substitutes. Separately inventoried 44 tracked shared images by file, dimensions and digest in the private review package. Existing detailed artwork remains intact. Added visible placeholder labels and responsive CSS hooks with no new public images. Two original supporting cast proposals remain private pending creator review.

Full local shared regression passed at widths 320, 390, 768 and 1440. A prior intermittent moonShow initialization error at 320 did not reproduce after increasing the local server queue. Cause unconfirmed. Retest repeated cold loads on physical phones. Checked responsive fallback and test crop selection at 320, 390 and 1440 in Edge locally and on Pages. Published file hashes matched and restricted paths returned 404. No new server, Firebase dependency, credentials, storage, account, moderation, age, authorization, rule, index, migration, payment or cost changes. Production hold remains.

Next review the private lighting technician and archivist concepts, then verify public source redistribution for the preserved studio master before activating the first two crops. No automatic clearance. Keep station and band restrictions intact.

## Midnight Resonance Lounge / preview handover

[Enter the lounge](https://sarskameow.github.io/otaku-overload-preview/frequencies.html#lounge) · [Pages build](https://github.com/SarskaMeow/otaku-overload-preview/actions/runs/51610433267)

Shared branch development/shared. Separate otaku-overload-preview main at 736fb94191a321ec3a6db3dceaf787bb31b1a8bd. Private regression checkpoint development/midnight-rooms b072295. Fetch upstream changes before resuming. To roll back use a reviewed preview-only revert to d41188f.

Four provisional rooms now offer a local mix, ambient-only mode, desk timer, motion preferences, fullscreen and opt-in synchronized demo listening. The sole bundled music selection is Last Train in Violet. No album is booked. Only levels, blend selection and motion preference persist per room in phantom.rooms.v1.*. Clear site storage to reset. Timer deadlines and audio sources stay in memory.

### Verification

Edge tests on the deployed preview exercised navigation, all four ambient presets, standalone music, mixer pause and resume, saved levels and motion, fullscreen entry and exit, provider handoff, venue replay, record takeover and accelerated timer expiry. Party entry at 25 seconds used a simulated device clock. Absolute media drift after 700 ms was 65 ms at 1440 px, 59 ms at 390 px and 61 ms at 320 px. File hashes matched and protected paths returned 404. Local shared regression covered radio, venue, profiles and collections at 1440, 768, 390 and 320 pixels.

No known blocking regression. External provider playback is outside desk control. Tests simulate the link handler without streaming station content. Phone widths are emulated. Next check physical Android and iOS audio resumption, background timer throttling, volume and fullscreen. Confirm room names and public redistribution rights before adding new music.

Static changes only. No accounts, Firebase access, permission, moderation, age, schema, rules, index, migration, cost or production changes. Keep the existing production security hold, radio restrictions and public asset clearance requirements.

## Neon Cat Moon / Preview verification

[Open the venue](https://sarskameow.github.io/otaku-overload-preview/frequencies.html#stage) · [Pages build](https://github.com/SarskaMeow/otaku-overload-preview/actions/runs/51607758874)

Shared branch development/shared. Preview repository otaku-overload-preview main verified at d41188fced54acbc43793f6d976023bcda528fa2. Local development/neon-cat-moon tests at 94978fd. Use a reviewed preview-only revert to b85cd4f if required. Fetch both repositories before further work.

Delivered the concert floor, artist spotlight, three upcoming slots, recent scheduled slots and independent replay. The schedule repeats every two minutes. Try Join in sync during the 64-second instrumental or Replay from start anytime. The archive contains repeats of one demo, with no Girls of Phantom recording or booking.

### Test report

Headless Edge on the deployed preview with simulated browser clocks and user-initiated playback. Absolute difference between audio position and browser clock after joining at 35 seconds, sampled about 950 ms after activation.

|Viewport|Local zone|Drift|
|---|---|---|
|1440 × 960|America/New_York|93 ms|
|390 × 844|Asia/Tokyo|78 ms|
|320 × 640|Europe/London|85 ms|

Passed all seven phase boundaries, visitor zone label, horizontal fit, OS reduced motion, fullscreen mode entry and exit, end stop, replay through a clock jump and simulated missing media. Pages build and byte comparison passed. Restricted path probes returned 404. Local shared-player regression passed at widths 1440, 768, 390 and 320 including Neko FM, artist profiles, lounge and records. Original station references remain protected.

No known blocking browser issue. Device clock error affects scheduled sync. Automated viewport tests do not verify hardware audio latency, physical phone fullscreen, assistive technology or actual cross-device sync. Next step is a paired Android and iPhone test on the same scheduled slot, including background recovery and VoiceOver or TalkBack. Recheck replay across the next start.

Static preview only. No Firebase reads or writes, auth changes, account exposure, billing or paid service. Keep production on hold pending administrator containment and production security verification. No private art or recordings, direct radio streams or new artist canon. Require documented public repository distribution rights before adding media.

## Neko FM / Gothic Rock studio

[Open Neko FM](https://sarskameow.github.io/otaku-overload-preview/frequencies.html#radio). Public preview repository otaku-overload-preview at b85cd4fc56fb25d20b3dd3f1b66fa27aaf6b37c6. [GitHub build](https://github.com/SarskaMeow/otaku-overload-preview/actions/runs/50745374215). Shared handover development/shared, private tests development/neko-studio at 5199f18. Revert through a reviewed preview-only corrective commit using 8899388 as the prior version. Never merge the preview into production.

Four Twilight entries are listed in original order with original labels and genre strings. Basement and Backstage remain private. All twelve source slots and four synth presets matched the production-history guard. Four provider pages responded, with no evidence of direct audio or metadata permission. Keep listening external. The persistent desk controls local and preview audio only. Browser network status does not verify stations. Opened links and listener-confirmed plays are separate. Only known station IDs persist in namespaced local storage, with a clear option. No Firebase or account access, new API, server polling, moderation changes, age changes, migration or paid service.

New studio visuals, genre and dial search, studio picks, favorites, history and mute. Stage progress and section labels, listening-room sleep timer, band member search and queue reordering are available. See MUSIC_DESIGN.md on the shared branch and phantom/DESIGN.md privately. Use the private NekoStudio folder for the full illustrated review. Keep original Gothic Rock entrance and generated studio art out of the public repository.

Private commands from the development checkout include python release/neko_audit.py, python release/neko_test.py OUTPUT --local, python release/neko_test.py OUTPUT --private, python release/check_pages.py and python release/neko_test.py OUTPUT. Requires local Playwright and Edge. Recheck the protected system guard and playback after changes. External visits are simulated during automated interaction checks. Physical device and audible quality remain unverified.

Live and isolated Edge checks passed at widths 1440, 390, 768 and 320. Simulated late joins on the hosted site measured 86, 101, 92 and 102 ms of media-time difference respectively. These figures do not measure physical device or acoustic synchronization.

Next focused assignment is the Neon Cat Moon performance schedule and verified media catalogue, subject to creator direction. Require independent station embedding and metadata permission before bringing provider playback into the desk. Keep the separate production hold for HTTPS, privileged controls, cache handling and final authorization.

## Prior checkpoints

## Approved Phantom Frequencies direction

The creator selected the Gothic Rock entrance for Phantom Frequencies / Beyond the Sound. Use the private GothRock build as the visual baseline. Retain the original all-women live-house concept, restrained editorial type, black and crimson palette, blue stage lights and five illustrated entrances. These concept musicians have no assigned EchoHeart identity. Preserve the separately approved Otaku Overload homepage.

Visual approval supersedes earlier design review requests. Public redistribution is still unconfirmed. Keep the artwork private. Public preview 8899388 remains unchanged. Next document the public rights decision for the exact artwork before any preview update. Retest navigation, player continuity and mobile crops before publishing. Production remains on hold.

## Previous checkpoint

## Phantom Frequencies Phase 2 | Visual approval pending

The public [music district](https://sarskameow.github.io/otaku-overload-preview/frequencies.html) runs from SarskaMeow/otaku-overload-preview at 8899388494b3739f02da175790a08ca27d0689f7. Development handover is development/shared. The private test branch is development/frequencies-2 at 8c88116. Production 0940f78 remains separate. The previous preview checkpoint is 7aa1e3d. Use a corrective commit for preview rollback.

The first Phase 2 release shipped before the new visual direction. See [the successful build](https://github.com/SarskaMeow/otaku-overload-preview/actions/runs/50739172526). The new Phantom Frequencies / Beyond the Sound. live-house entrance is a separate local approval build. Do not publish the review artwork, copy its anonymous vocalist into band canon, redesign the approved homepage or restore the striped sunset in the new concept. Next review the desktop and phone entrance with the creator and resolve public repository rights or replace the private art sheet with approved artwork before updating the public preview.

### Implementation and limits

- frequencies.html, frequencies.css and frequencies.js contain the persistent desk, hash navigation, search, favorite filter, local playlist management, room sounds, venue and profiles. Navigation keeps audio alive within the document. Reload clears session data. Local record sleeves are placeholders.
- Four public-tier catalogue names. Gensokyo Radio and R/a/dio link to their provider sites. No direct streams cleared. No live provider telemetry or outside player control. Preserve the original 12 entries and tiers privately.
- score.js renders Last Train in Violet from a fixed original note sequence. It is an independent preview soundcheck, never a Girls of Phantom release. Clock slots every 120 seconds, 64 seconds of playback. Late joins and resumed scheduled playback follow device time. Replay is independent. Device clock skew and output latency can differ. No synchronization server, recording uploads or AI service.
- No confirmed individual releases or band album files in scope. Keep future releases undated. The approved homepage and podcast retain their previous domain-only restrictions.

### Verification and Firebase review

Private release/check_pages.py compared all seven served files to Git and checked blocked paths. release/phase2_test.py exercised the live Edge site at 1440, 390, 768 and 320 pixels. Simulated 30-second joins gave absolute media-time errors of 97, 102, 83 and 102 ms after 1.25 seconds. Search, favorite filtering, member routes, cross-room playback, countdown transition, replay, ambient switches, silent file playback and playlist reset passed. These are emulated screens and playback positions, not hardware or audible sync measurements. Recheck all after visual approval.

No Firebase dependency, accounts, membership, payment, user posts, moderation endpoint, collection access, age gate changes, migration, billing or rules changes. Files remain in memory. No storage or tracking. No premium station exposure. Static hosting and local browser processing only. Production still needs HTTPS enforcement, privileged review, cache handling and final approval.

## Previous verification history

## Active public preview | 20 December 2026

[Preview](https://sarskameow.github.io/otaku-overload-preview/) and [Phantom Frequencies](https://sarskameow.github.io/otaku-overload-preview/frequencies.html) are live from the separate SarskaMeow/otaku-overload-preview repository at 7aa1e3d338a473beb0eb9abf0ed9ad7bd108ae03. Shared branch development/shared. Private development/pages-preview test code 46d98ea. The earlier 34-file illustrated build remains local only. Never publish that folder until explicit public repository rights cover every file.

Verified four new text files plus the static marker. Soundcheck is a temporary entry page. The approved homepage stays unchanged. No reused images, logo, audio, records, SDK, external fonts or streams. New HTML, CSS and JS were authored for public preview. Direct provider links only. No account, input sharing, persistent storage, authorization, moderation, backend, schema, billing, rules or migration changes. Keep the protected original catalogue separate. Temporary record selections stay session-local. Test changes against this separate preview and retain prior safe commits for corrective rollbacks. No automatic promotion.

Live Edge checks passed at 1440x960, 390x844, 768x1024 and 320x640 including room navigation, stage lighting, artist disclosures, lounge activation, pause, stop and local silent WAV progression and queue reset. No unexpected external browser requests. Hash checks matched the public files and restricted routes returned 404. Physical hardware and audible quality remain unverified. Next confirm public redistribution scope for the approved assets, then integrate only authorized material and retest. Until then keep original art and episodes private. Production HTTPS redirect, privileged review, cache plan and final approval remain open.

## Historical planning record (superseded)

## GitHub Pages testing environment | Awaiting approval

Private development/pages-preview implementation 699dd1e. Shared handover on development/shared. The isolated project-path build passed five Edge viewport checks and file verification locally. No public repository or Pages site yet. No known blocking local rendering bug. Keep production main, domain, DNS and Cloudflare untouched. No Firebase, library storage, restricted streams or paid services. Next obtain explicit permission for repository distribution of the cleared derivatives and separate preview publication. Then publish only the 34 reviewed files, verify HTTPS and file hashes and test on a phone before starting Phantom Frequencies. See PAGES_PREVIEW.md in shared or release/PAGES_PREVIEW.md privately.

## 2026-12-20 | Restricted launch on hold

Shared development/shared handover. Private development/launch-verification verified implementation 506b095. Rebuilt candidate ac9280d from unchanged main 0940f78. Exact manifest, 107 references, five viewport runs, seven dialogs, signal controls, local podcast and export, retired paths, radio guard and both Firestore suites passed. No deployment. Administrator reports published maintenance policy. GitHub bot disabled with no active jobs on final check. HTTP still serves 200. Verify HTTPS redirection, privileged containment, cache handling and temporary radio restriction before requesting final approval. Recheck main, release hashes, browser and emulator tests after any changes. Keep previous licensing limits and backend restrictions. Next action is read-only HTTP redirect retesting after administrator remediation. Defer Phantom Frequencies until launch.

## Prior checkpoint history

# Development progress

**Shared branch** development/shared
**Verified implementation** 7338224ffc48b35fb9f75a7db7349c9f44e2bbbe
**Production base at handover** 0940f78a92a52145ade2db2749a9551515cd5e1e

## Assignment and results

Establish a safe Codex and ChatGPT handover. The first checkpoint e56c6a9 contains 12 reviewed files covering Phantom styles, mark, destination scripts, local library export, world clock and radio guard. The fetched tree matched the local selection. The offline radio guard passed against history for 12 entries and four presets including five drift tests. Node syntax checks passed for the clock, export, gates and signals.

## Known gaps and restrictions

- The shared index and Firebase clients are legacy. The approved integrated homepage, emulator hardening and release tools remain in the private checkpoint mapped in HANDOVER.md. Do not redesign or publish this branch.
- The legacy shared player fallback asset is missing. Browser playback and provider permissions remain unverified. Two provider links cannot replace the catalogue.
- Release remains on hold for administrator review. The freeze is unapplied. Keep accounts, community, economy and checkout out of public releases until backend controls are verified. No live data, payment, billing, rule or privileged changes.
- Creator-controlled web delivery permission does not clear third-party streams or private source assets for GitHub. Keep protected media and private records outside commits.

## Required checks and next step

Run python scripts/check_protected.py --history and node --check on each changed script. Use synthetic fixtures for playback, isolation and export tests. For integration require isolated Auth and Firestore regression tests, exact static asset validation, desktop and mobile navigation and administrator evidence before considering release.

The approved template phantom/index.html.in and phantom/home.js are now shared. Both Git blob IDs match the private sources. Node syntax passed and local Phantom dependencies resolved. Seven dialogs cover six entrances plus Sanctuary. See phantom/README.md for 17 private image dependencies. The template is intentionally inactive.

Next, compare the restricted navigation and playback transformations from private release/homepage.py with the shared template. Prepare a synthetic offline test for all six entrances, Sanctuary and disabled station playback. Keep the legacy entry unchanged until reviewed integration is ready. Security and release tooling still require separate review before transfer. Follow HANDOVER.md.
