# Space-Verse Atlas on HEO

This directory contains the HEO-hosted interactive map and a source snapshot copied from [Space-Verse Atlas](https://github.com/luongdinhlinhchi-bot/Space-Verse-Atlas/tree/bilingual) with the repository owner's permission.

The snapshot is based on upstream `bilingual` branch commit `5207bc8` from 2026-12-17. The rebuilt app supports bilingual UI (`vi` / `en`, `?lang=vi|en`) and three research fields (`?field=astro`, `?field=sat`, `?field=rs`). The original repository README, country data, field datasets, translations, source notes, geometry, build script, and tools are preserved in `source/`. The nested `.git` directory is omitted.

## Rebuild

From this directory, run:

```powershell
Set-Location source
New-Item -ItemType Directory -Path dist -Force | Out-Null
node build.cjs
Copy-Item dist/index.html ../index.html -Force
```

`index.html` is the generated, self-contained app served by the HEO site. D3.js is used by the source build script; its ISC license is recorded in `../licenses/ISC-D3.txt` and in the HEO third-party notices.
