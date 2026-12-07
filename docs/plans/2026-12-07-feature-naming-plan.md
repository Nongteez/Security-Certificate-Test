# ISC2 CC feature naming and version distinction

The owner supplied the exact design and approved restoring the previously authorized Reading Notes promotion, which is absent from the clean `main` working tree at entry (`02c103a4`). No conflicting uncommitted work was present.

1. Capture the current selection screen before edits.
2. Restore only the approved reversible legacy-reading visibility flag, promoted label/description and reader badge. Preserve internal routes and stores.
3. Rename the two practice cards and Learning Slides in display metadata. Put requested Thai/English labels in `UI_STRINGS`, rendered through the selection screen's existing bilingual helper. Use display-only legacy/current presentation metadata.
4. Add scoped styles in `css/versions.css`: gray history badge/outline action versus green check badge/blue date/border/solid action. Keep grid and other feature descriptions unchanged. Align badge/title/description/date/count/footer rows of the two exam cards.
5. Verify real Chrome at320,390,768,1024,1440,1920, light/dark and EN/TH/EN+TH; dialogs, all five actions, reader resume, and existing bank sessions. Run relevant loader, session, navigation and packaging regressions. Record protected-file checks and screenshots.

No content, config, count logic, internal identifier, route, storage key or acceptance status changes. No commits or pushes.
