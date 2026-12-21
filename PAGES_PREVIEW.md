## Neko FM / Gothic Rock studio

[Open Neko FM](https://sarskameow.github.io/otaku-overload-preview/frequencies.html#radio). Public preview repository otaku-overload-preview at b85cd4fc56fb25d20b3dd3f1b66fa27aaf6b37c6. [GitHub build](https://github.com/SarskaMeow/otaku-overload-preview/actions/runs/50745374215). Shared handover development/shared, private tests development/neko-studio at 5199f18. Revert through a reviewed preview-only corrective commit using 8899388 as the prior version. Never merge the preview into production.

Four Twilight entries are listed in original order with original labels and genre strings. Basement and Backstage remain private. All twelve source slots and four synth presets matched the production-history guard. Four provider pages responded, with no evidence of direct audio or metadata permission. Keep listening external. The persistent desk controls local and preview audio only. Browser network status does not verify stations. Opened links and listener-confirmed plays are separate. Only known station IDs persist in namespaced local storage, with a clear option. No Firebase or account access, new API, server polling, moderation changes, age changes, migration or paid service.

New studio visuals, genre and dial search, studio picks, favorites, history and mute. Stage progress and section labels, listening-room sleep timer, band member search and queue reordering are available. See MUSIC_DESIGN.md on the shared branch and phantom/DESIGN.md privately. Use the private NekoStudio folder for the full illustrated review. Keep original Gothic Rock entrance and generated studio art out of the public repository.

Private commands from the development checkout include python release/neko_audit.py, python release/neko_test.py OUTPUT --local, python release/neko_test.py OUTPUT --private, python release/check_pages.py and python release/neko_test.py OUTPUT. Requires local Playwright and Edge. Recheck the protected system guard and playback after changes. External visits are simulated during automated interaction checks. Physical device and audible quality remain unverified.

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

## Historical record

## Active public preview | 20 December 2026

[Preview](https://sarskameow.github.io/otaku-overload-preview/) and [Phantom Frequencies](https://sarskameow.github.io/otaku-overload-preview/frequencies.html) are live from the separate SarskaMeow/otaku-overload-preview repository at 7aa1e3d338a473beb0eb9abf0ed9ad7bd108ae03. Shared branch development/shared. Private development/pages-preview test code 46d98ea. The earlier 34-file illustrated build remains local only. Never publish that folder until explicit public repository rights cover every file.

Verified four new text files plus the static marker. Soundcheck is a temporary entry page. The approved homepage stays unchanged. No reused images, logo, audio, records, SDK, external fonts or streams. New HTML, CSS and JS were authored for public preview. Direct provider links only. No account, input sharing, persistent storage, authorization, moderation, backend, schema, billing, rules or migration changes. Keep the protected original catalogue separate. Temporary record selections stay session-local. Test changes against this separate preview and retain prior safe commits for corrective rollbacks. No automatic promotion.

Live Edge checks passed at 1440x960, 390x844, 768x1024 and 320x640 including room navigation, stage lighting, artist disclosures, lounge activation, pause, stop and local silent WAV progression and queue reset. No unexpected external browser requests. Hash checks matched the public files and restricted routes returned 404. Physical hardware and audible quality remain unverified. Next confirm public redistribution scope for the approved assets, then integrate only authorized material and retest. Until then keep original art and episodes private. Production HTTPS redirect, privileged review, cache plan and final approval remain open.

## Historical planning record (superseded)

# Isolated Pages preview

Private source branch development/pages-preview at 699dd1e. Local build only. Creation, publication and public redistribution permission are pending. The production clearance does not extend automatically to public repository history. Never upload the development checkout, reports, manifest, test code, original masters or Git history.

## Reproduce

From the private checkout use fresh directories. Edge and Python Playwright are required for browser checks.

    python release/pages_preview.py ../preview-build
    python release/launch_test.py ../preview-build/otaku-overload-preview ../preview-results --pages

The source is the approved restricted Git archive. The builder checks its release hashes, removes CNAME and both library export files, updates preview notices and page titles, applies noindex and adds .nojekyll. The reduced about and privacy pages apply only to testing. Noindex does not provide confidentiality. Project sites can share storage origins. Do not connect a backend or access personal browser storage.

Local verification covered 34 files (7,101,817 bytes), six pages, six entrances plus Sanctuary, direct links, reloads, console controls, muted podcast progress, image decoding, restricted URLs, accessibility basics and five Edge sizes from 320 to 1440 pixels. No unexpected external requests or browser errors. One loopback socket closed early during navigation. The independent response check matched every served file and confirmed retired routes return 404. Physical device and public hosting checks remain pending.

## Publication gate

Only after explicit permission create SarskaMeow/otaku-overload-preview as a separate public repository with fresh history. Use only the contents of the generated slug folder at its root. Never include CNAME, a custom domain, workflows, LFS, paid runners, credentials, trackers or private content. Enable Pages from the new repository's branch root. Confirm HTTPS at https://sarskameow.github.io/otaku-overload-preview/ without redirects to production. Run python release/check_pages.py after publication. Confirm phone and desktop navigation, refresh and podcast playback over HTTPS. Keep the previous verified preview commit for rollback.

Use this independent repository only for noncommercial public testing. For each update inspect the remote head, review the exact diff and permissions, regenerate the allowlist for intentional additions, rerun tests and publish only approved files. Never automatically promote to production. Restore an earlier safe preview with a corrective commit. Keep private browser testing local.

GitHub Free supports public Pages. Current limits include 1 GB published size, 100 GB soft monthly bandwidth and 10 builds per hour soft limit. Avoid repeated builds and large media history. No paid subscription or custom infrastructure needed. See https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

Production remains separate with HTTPS redirect, privileged containment, cache controls and final approval pending. Begin Phantom Frequencies only after the preview is approved and available. Preserve the protected radio catalogue and verify rights before streaming. Scope the first increment to Neko FM, Neon Cat Moon, Midnight Resonance Lounge, Artist Archives and Record Collections.
