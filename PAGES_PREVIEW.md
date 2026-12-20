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
