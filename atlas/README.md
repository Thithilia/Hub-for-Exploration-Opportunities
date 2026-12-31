# Space-Verse Atlas on HEO

This directory contains the HEO-hosted interactive map and a source snapshot merged from [Space-Verse Atlas](https://github.com/luongdinhlinhchi-bot/Space-Verse-Atlas) (`bilingual` and `north-america` branches) with the repository owner's permission.

The snapshot merges upstream `bilingual` commit `79e3da5` (European updates, coverage reports, and Earth Sciences field) with upstream `north-america` commit `19f7d68` (North America map across `CAN`/`MEX`/`USA`, US state-level rendering, and `sat`/`rs`/`earth` datasets). The rebuilt app supports bilingual UI (`vi` / `en`, `?lang=vi|en`), six research fields (`?field=astro`, `?field=sat`, `?field=rs`, `?field=earth`, `?field=particle`, `?field=space`), and six global regions (`?region=eu`, `na`, `apac`, `latam`, `mena_af`, `world`).

## Wave 0 Architecture & Audit Standards

To support global expansion without bloating `index.html` or inflating counts, the HEO build adds:

- **Lazy-loaded static data (`data/`)**: `index.html` contains only the UI shell, SVG map geometry, and a compact `SUMMARY` object for instant rendering. Country rosters (`data/fields/<field>/<ISO3>.json`), US state polygons (`data/usa-states.json`), master's programmes (`data/programmes.json`), and English translations (`data/i18n-en.json`) are fetched on demand.
- **Strict region shading**: `.has-data` and `.has-prog` are only shaded for countries belonging to the active region (`SUMMARY.countryReg[code]`), keeping map colors aligned with the summary counters.
- **Country-aware role classification (`source/tools/roles.cjs`)**: splits researchers into **8 groups**, separating confirmed PhD/master's supervisors (`staff`, counted in `có thể hướng dẫn`) from unverified/contract research staff, teaching-only faculty, DACH `Wissenschaftliche/r Mitarbeiter/in` without habilitation, Japanese `Jokyo`, French `MCF`/`CR` without HDR, and POL-on dissertation reviewers (`researcher`, displayed openly but excluded from the supervisor counter).
- **Automated audit gate (`source/tools/audit.cjs`)**: runs on every build, fails on hard data corruption (unbalanced parentheses, malformed URLs, intra-unit duplicates, duplicate institution names in the same city, missing sources, invalid coordinates), and writes `source/coverage/AUDIT-REPORT.md`.
- **Master's programme accuracy**: separates `paused` programmes (`MASS Erasmus Mundus`) from active counts and adds a programme-scope filter (`All`, `Dedicated`, `Track`, `General physics`).

## Master's & PhD programme mode (HEO addition)

The HEO copy adds a second map mode, **Chương trình Thạc sĩ / PhD** (`index.html?mode=prog`), synchronized with the six-field switch (`astro`, `sat`, `rs`, `earth`, `particle`, `space`) and six-region switch (`eu`, `na`, `apac`, `latam`, `mena_af`, `world`). Currently populated programmes cover European institutions in astrophysics/astronomy/cosmology and remote sensing, particle physics master's and direct-entry PhD programmes (`scope: "phd"`, including GRE and English-requirement metadata) across 35 countries from PR #10 (`atlas-particle`), and space physics research (38 countries) plus Master/PhD programmes (47 entries) integrated from PR #11 (`atlas-space`). It is not part of the upstream Space-Verse Atlas, so `source/` diverges from the upstream branches in these files:

- `source/programmes.json`: the canonical programme list. Rows with `origin: "sheet"` come from the HEO sheet (tab *Master*); rows with `origin: "added"` were found on official university pages. Each row needs an official `url` and `sources`. `scope` is `programme` (a dedicated master's), `track` (a named track in a physics master's), `physics` (a general physics master's with subfield courses or labs), or `phd` (a direct-entry PhD from a bachelor's degree). Rows can include `atlasFields` to scope them cleanly to specific Atlas tabs (e.g. `["particle"]` or `["astro", "particle"]`), optional `gre` and `english` requirements, and `status: "paused"` with a `statusNote`. Joint programmes list one `sites` entry per partner university. `cityId` reuses an Atlas city's coordinates.
- `source/programmes.cjs`: validates the list, groups sites by country and city, and writes `source/PROGRAMMES-SOURCES.md`, a review report that keeps sheet rows and added rows separate and lists excluded programmes with reasons.
- `source/build.cjs`, `source/template.html`, `source/tools/roles.cjs`, and `source/tools/audit.cjs`: add the mode toggle, scope filter, lazy-loading splitter, 6-region projections, country-aware role classifier, and build-time audit gate.

To add or fix a programme, edit `source/programmes.json` and rebuild. To add a batch of researched rows, run `python3 tools/add_programmes.py <file.json>` from `source/`. It skips duplicates and clears matching rows from the excluded list. Unknown tuition fees or deadlines are written as `chưa rõ` and never guessed.

## Rebuild

From this directory, run:

```powershell
Set-Location source
New-Item -ItemType Directory -Path dist -Force | Out-Null
node build.cjs
Copy-Item dist/index.html ../index.html -Force
if (Test-Path ../data) { Remove-Item -Recurse -Force ../data }
Copy-Item dist/data ../data -Recurse -Force
Remove-Item -Recurse -Force dist
```

`index.html` and `data/` form the generated static app served by the HEO site. D3.js is used by the source build script; its ISC license is recorded in `../licenses/ISC-D3.txt` and in the HEO third-party notices.
