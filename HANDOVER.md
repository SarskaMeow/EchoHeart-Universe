# Shared source map and recovery

## Resume from GitHub

Choose SarskaMeow/EchoHeart-Universe and explicitly select development/shared. In a connected GitHub session read that ref's current SHA, progress, instructions and changed files. Compare the recorded implementation with the branch tip and inspect other development branches and open pull requests. In a checkout use these commands first.

    git status --short --branch
    git fetch origin --no-tags "+refs/heads/*:refs/remotes/origin/*"
    git branch -avv
    git log --left-right --oneline HEAD...origin/development/shared
    git diff --stat HEAD...origin/development/shared

Preserve dirty work separately. On a clean tracking branch use git merge --ff-only origin/development/shared. If histories diverge, review both sides and reconcile in a topic branch. Compare files before porting private changes. Never replace a newer shared tree with an older local snapshot.

## Source map

| Area | Shared paths and boundaries |
| --- | --- |
| Layout | Root HTML pages contain their own markup and inline CSS. style.css is the legacy stylesheet. phantom/system.css, home.css, district.css and station.css in phantom/ are approved design components. phantom/mark.svg is the mark. |
| Navigation | account.html embeds header.navbar and neko-fm.html embeds header.chat-navbar. phantom/gates.js handles dialogs and phantom/signals.js cycles landing signals. There is no global template include. |
| Radio | neko-fm.html contains RADIO_STATIONS and synthPresets. radio.js handles discovery. music-player.js handles shared playback and saved station state. PROTECTED_SYSTEMS.json anchors order, tiers and URL hashes. |
| Clock and export | live/world.mjs provides scheduling. library-export.html and library-export.js are the standalone local export pair. |
| Firebase | firebase-config.js is the legacy entry. account.html, chat.html, chat.js, site-dm-dock.js, dailyBonus.js and cosmetics.html are relevant consumers. Treat inherited clients and workflows as production-connected. Never execute them against live services. |

## Private implementation boundary

Shared phantom/index.html.in and phantom/home.js preserve the approved development source. The fuller local development/technical-directive branch at c49d78f has the approved index.html, phantom/home.js, phantom/preview.py for integration, release/build.py for static page templates and navigation, release/homepage.py for restricted output and release/verify_homepage.py for checks. It also contains firebase.json, firestore.rules, security/, release/maintenance.rules, release/PRODUCTION_REVIEW.md, the asset registry, licenses and roadmap. These paths describe the private checkpoint. Do not assume they exist on GitHub. Request only reviewed source slices when needed. Never recreate missing work from the legacy homepage or push the complete private history.

## Save a checkpoint

Run relevant tests and record exact results. Review git diff --cached and git log -p origin/development/shared..HEAD locally without sharing sensitive output. Check filenames, binary provenance, licenses and secrets across every outgoing commit. Fetch again, resolve overlap and push only reviewed work to the intended development ref. With the connector use the current SHA as parent and expected head. Compare the fetched tree and tip with the intended commit. On failure record unsynced work privately and keep a recoverable Git checkpoint. Commit IDs in progress refer to verified implementation commits. Read the branch tip for later documentation commits.
