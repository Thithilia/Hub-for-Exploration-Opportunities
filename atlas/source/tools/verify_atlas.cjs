/**
 * Fast (<2s) post-sync verifier for the built Space-Verse Atlas.
 * Checks dist/ cleanup, finite city coordinates across all field JSONs,
 * SVG country path presence in atlas/index.html, AUDIT-REPORT.md health,
 * and detailed metrics for requested --check field/ISO pairs.
 *
 * Usage:
 *   node tools/verify_atlas.cjs [--check astro/USA,earth/USA,rs/USA,sat/USA]
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ATLAS_DIR = path.resolve(__dirname, '..', '..');
const SOURCE_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(SOURCE_DIR, 'dist');
const INDEX_HTML = path.join(ATLAS_DIR, 'index.html');
const DATA_FIELDS_DIR = path.join(ATLAS_DIR, 'data', 'fields');
const AUDIT_MD = path.join(SOURCE_DIR, 'coverage', 'AUDIT-REPORT.md');

const isRootUrl = u => {
  if (!u) return false;
  try {
    return new URL(u).pathname.replace(/\/+$/, '') === '';
  } catch {
    return false;
  }
};

function parseArgs(argv) {
  const checks = [];
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--check' && argv[i + 1]) {
      checks.push(...argv[++i].split(',').map(s => s.trim()).filter(Boolean));
    }
  }
  return { checks };
}

function main() {
  const { checks } = parseArgs(process.argv);
  const errors = [];

  if (fs.existsSync(DIST_DIR)) {
    errors.push(`dist/ still exists at ${DIST_DIR}`);
  }
  if (!fs.existsSync(INDEX_HTML)) {
    errors.push(`Missing built index.html at ${INDEX_HTML}`);
  }
  if (!fs.existsSync(AUDIT_MD)) {
    errors.push(`Missing AUDIT-REPORT.md at ${AUDIT_MD}`);
  }
  if (errors.length) {
    errors.forEach(e => console.error('ERROR:', e));
    return 1;
  }

  const auditTxt = fs.readFileSync(AUDIT_MD, 'utf8');
  const hardErrMatch = auditTxt.match(/Hard errors:\s*\*\*(\d+)\*\*/);
  const hardErrors = hardErrMatch ? Number(hardErrMatch[1]) : -1;
  if (hardErrors !== 0) {
    errors.push(`AUDIT-REPORT.md reports Hard errors = ${hardErrors} (expected 0)`);
  }

  const html = fs.readFileSync(INDEX_HTML, 'utf8');
  const pathByCode = new Map();
  for (const m of html.matchAll(/<path class="country"[^>]*data-code="([A-Z0-9]+)"[^>]*>/g)) {
    pathByCode.set(m[1], m[0]);
  }

  // Verify every built country JSON has finite city.point coordinates.
  let checkedJsonFiles = 0;
  let badCoords = 0;
  for (const field of fs.readdirSync(DATA_FIELDS_DIR).sort()) {
    const fDir = path.join(DATA_FIELDS_DIR, field);
    if (!fs.statSync(fDir).isDirectory()) continue;
    for (const fn of fs.readdirSync(fDir)) {
      if (!fn.endsWith('.json')) continue;
      checkedJsonFiles++;
      const obj = JSON.parse(fs.readFileSync(path.join(fDir, fn), 'utf8'));
      for (const city of obj.cities || []) {
        if (!Array.isArray(city.point) || city.point.length !== 2 || !city.point.every(Number.isFinite)) {
          errors.push(`Non-finite city.point in ${field}/${fn} (${city.id})`);
          badCoords++;
        }
      }
    }
  }

  console.log(`Atlas index.html: ${(html.length / 1048576).toFixed(2)} MB | ${pathByCode.size} SVG country shapes`);
  console.log(`Verified ${checkedJsonFiles} field/country JSON files (${badCoords} invalid city coords)`);
  console.log(`AUDIT-REPORT.md hard errors: ${hardErrors}`);

  if (checks.length) {
    console.log('\nRequested target checks:');
    for (const spec of checks) {
      const [field, iso] = spec.split('/');
      const jsonPath = path.join(DATA_FIELDS_DIR, field, `${iso}.json`);
      if (!fs.existsSync(jsonPath)) {
        errors.push(`Missing built data file for ${spec}: ${jsonPath}`);
        continue;
      }
      const tag = pathByCode.get(iso);
      if (!tag) {
        errors.push(`Missing SVG <path data-code="${iso}"> in index.html`);
      } else {
        const regM = tag.match(/data-reg="([^"]+)"/);
        const reg = regM ? regM[1] : 'world';
        const dM = tag.match(new RegExp(`data-d-${reg}="([^"]*)"`));
        if (!dM || !dM[1]) {
          errors.push(`Empty data-d-${reg} SVG path for ${iso}`);
        }
      }
      const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
      let nInst = 0, nPeople = 0, nProf = 0, nRoot = 0;
      for (const ci of data.cities || []) {
        for (const inst of ci.institutions || []) {
          nInst++;
          for (const u of inst.units || []) {
            for (const pe of u.researchers?.people || []) {
              nPeople++;
              const uUrl = pe.url || u.url || inst.url || '';
              if (isRootUrl(uUrl)) nRoot++;
              if (pe.url && !isRootUrl(pe.url)) nProf++;
            }
          }
        }
      }
      const profPct = nPeople ? ((100 * nProf) / nPeople).toFixed(1) : '0.0';
      const rootPct = nPeople ? ((100 * nRoot) / nPeople).toFixed(1) : '0.0';
      console.log(
        `  ${spec.padEnd(11)} | ${String(nInst).padStart(3)} inst | ${String(nPeople).padStart(5)} people | prof ${profPct.padStart(5)}% | root ${rootPct.padStart(5)}%`
      );
    }
  }

  console.log('\nAUDIT-REPORT.md rows (na / eu / apac):');
  for (const line of auditTxt.split(/\r?\n/)) {
    if (/^\| `(astro|earth|rs|sat|particle|space)` \| `(na|eu|apac)` \|/.test(line)) {
      console.log(' ', line);
    }
  }

  if (errors.length) {
    console.error(`\nverify_atlas FAILED (${errors.length} error(s)):`);
    errors.forEach(e => console.error(' -', e));
    return 1;
  }
  console.log('\nverify_atlas PASSED.');
  return 0;
}

process.exit(main());
