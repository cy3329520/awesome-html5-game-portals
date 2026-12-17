# Contributing

This directory is only useful if every fact can be checked. The rules are strict on purpose.

## Adding or correcting a portal

1. Edit `data/portals.json` (the README table is generated — run `npm run render` after).
2. **Every factual field needs a source.** Add an entry to the portal's `sources` with the URL and `supports` naming the field it backs (e.g. `"supports": "adsAndRevenueShare, payout"`). Official developer docs are preferred; reputable secondary sources are accepted if marked as such in `supports`.
3. **Unknown beats guessed.** If you cannot find an official figure for revenue share, size limits or payout thresholds, set the field to `null`. It renders as _unknown_. Entries with unsourced numbers will not be merged.
4. Set `verifiedDate` to the date you actually checked the sources (YYYY-MM-DD).
5. Keep descriptions original and neutral — no marketing copy, no copying other lists.
6. Run `npm test` and `npm run validate` before opening the PR.

## What gets rejected

- Revenue-share or limit figures without a source URL
- Affiliate/referral links in `developerUrl`
- Portals with no public developer submission path
- Stale entries: if a portal shuts down, open an issue with a source instead of silently deleting

## Data corrections

Use the "Data correction" issue template: portal, field, current value, correct value, source URL, date checked.
