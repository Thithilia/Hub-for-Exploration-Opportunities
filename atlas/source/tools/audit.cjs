// Automated build-time audit gate for Space-Verse Atlas.
// Fails the build on hard data corruption and writes coverage/AUDIT-REPORT.md.
const fs = require('fs');
const path = require('path');

const PARTICLE_RE = /^(de |van |von |der |den |ter |da |di |del |du |la |le |al-|el-|d'|l'|y |ten |op |in |af |av |zu |zum |zur |im |am |bin |binti |ibn )/i;
const BUCKET_RE = /(theses\.fr|theses\.cz|\bEKT\b|\bRCAAP\b|\bPOL-on\b|\bRAD-on\b|\bDiVA\b|DFG GEPRIS|\bSNSF\b|\bUKRI\b|người hướng dẫn luận án|phản biện luận án|chủ nhiệm dự án)/i;
const IS_URL = u => /^https?:\/\//.test(u || '');
const normFuzzy = s => s
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[đĐ]/g, 'd')
  .toLowerCase()
  .replace(/,?\s*\b(jr|sr|ii|iii|iv)\b\.?$/i, '')
  .replace(/[^\p{L}\p{N}]+/gu, ' ')
  .trim();
const normTokens = s => s
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[đĐ]/g, 'd')
  .toLowerCase()
  .replace(/[^\p{L}\s]/gu, ' ')
  .replace(/\s+/g, ' ')
  .trim()
  .split(' ')
  .filter(t => t.length >= 2);
const isRootUrl = u => {
  try {
    const p = new URL(u).pathname;
    return p === '' || p === '/';
  } catch {
    return false;
  }
};

/**
 * Audit all compiled fields, regions, and master's programmes.
 * Throws if any hard data integrity rule fails.
 */
function auditAtlas({ FIELDS, progData, countryReg, regions = ['eu', 'na', 'apac', 'latam', 'mena_af', 'world'], reportPath = 'coverage/AUDIT-REPORT.md' }) {
  const errors = [];
  const warnings = [];
  const subsetDups = [];
  const singleWords = [];
  const rows = [];

  for (const [fld, countries] of Object.entries(FIELDS)) {
    for (const [code, c] of Object.entries(countries)) {
      for (const city of c.cities || []) {
        if (!Array.isArray(city.coordinates) || city.coordinates.length !== 2 || !city.coordinates.every(Number.isFinite)) {
          errors.push(`[COORD] ${fld}/${code}/${city.id || city.city}: invalid city coordinates ${JSON.stringify(city.coordinates)}`);
        }
        const seenInst = new Map();
        for (const inst of city.institutions || []) {
          const ik = (inst.name || '').trim().toLowerCase();
          if (seenInst.has(ik)) {
            errors.push(`[DUP_INST] ${fld}/${code}/${city.city}: duplicate institution "${inst.name}"`);
          } else {
            seenInst.set(ik, true);
          }
          const instSeen = new Map();
          for (const u of inst.units || []) {
            if (u.url && !IS_URL(u.url)) {
              errors.push(`[BAD_URL] ${fld}/${code}/${inst.name}/${u.name}: invalid unit url "${u.url}"`);
            }
            const r = u.researchers || {};
            const all = [...(r.people || []), ...(r.external || [])];
            if (all.length && (!Array.isArray(r.sources) || !r.sources.length || !r.sources.every(IS_URL))) {
              errors.push(`[NO_SRC] ${fld}/${code}/${inst.name}/${u.name}: unit has ${all.length} people but missing/invalid sources`);
            }
            const unitNames = new Set();
            for (const x of all) {
              if (!x || !x.name?.trim()) {
                errors.push(`[EMPTY_NAME] ${fld}/${code}/${inst.name}/${u.name}`);
                continue;
              }
              const nm = x.name.trim();
              const openP = (nm.match(/\(/g) || []).length;
              const closeP = (nm.match(/\)/g) || []).length;
              if (openP !== closeP) {
                errors.push(`[UNBALANCED_PAREN] ${fld}/${code}/${inst.name}: "${nm}"`);
              }
              if (/^[a-z]/.test(nm) && !PARTICLE_RE.test(nm)) {
                errors.push(`[LOWERCASE_NAME] ${fld}/${code}/${inst.name}: "${nm}"`);
              }
              if (!IS_URL(x.url)) {
                errors.push(`[BAD_URL] ${fld}/${code}/${inst.name}: bad researcher url "${x.url}" for "${nm}"`);
              }
              const exact = nm.normalize('NFC').toLowerCase();
              if (unitNames.has(exact)) {
                errors.push(`[INTRA_UNIT_DUP] ${fld}/${code}/${inst.name}/${u.name}: "${nm}"`);
              }
              unitNames.add(exact);
              const fz = normFuzzy(nm);
              if (!instSeen.has(fz)) instSeen.set(fz, { raw: nm, toks: normTokens(nm) });
              if (nm.split(/\s+/).length < 2) {
                singleWords.push(`${fld}/${code}: ${inst.name} — "${nm}"`);
              }
            }
          }
          // Check intra-institution token-subset near-duplicates
          const arr = [...instSeen.values()];
          for (let i = 0; i < arr.length; i++) {
            for (let j = i + 1; j < arr.length; j++) {
              const a = arr[i], b = arr[j];
              if (a.toks.length < 2 || b.toks.length < 2 || a.toks.length === b.toks.length) continue;
              const [sh, lo] = a.toks.length < b.toks.length ? [a, b] : [b, a];
              if (sh.toks[sh.toks.length - 1] !== lo.toks[lo.toks.length - 1]) continue;
              let idx = 0;
              for (const tok of lo.toks) if (idx < sh.toks.length && tok === sh.toks[idx]) idx++;
              if (idx === sh.toks.length) {
                subsetDups.push(`${fld}/${code}: ${inst.name} — "${sh.raw}" vs "${lo.raw}"`);
              }
            }
          }
        }
      }
    }

    // Aggregate regional metrics for report
    for (const reg of regions) {
      let cCount = 0, activeInst = 0, zeroInst = 0, buckets = 0, entries = 0, profileN = 0, rootN = 0;
      const exactUniq = new Set(), fuzzyUniq = new Set(), supUniq = new Set(), resUniq = new Set();
      for (const [code, c] of Object.entries(countries)) {
        if (reg !== 'world' && (countryReg[code] || 'other') !== reg) continue;
        let cPeople = 0;
        for (const city of c.cities || []) {
          for (const inst of city.institutions || []) {
            if (inst.instKind === 'registry_bucket' || BUCKET_RE.test(inst.name)) buckets++;
            let iPeople = 0;
            for (const u of inst.units || []) {
              const r = u.researchers || {};
              for (const x of [...(r.people || []), ...(r.external || [])]) {
                if (!x?.name) continue;
                entries++; iPeople++; cPeople++;
                if (x.profile) profileN++;
                if (isRootUrl(x.url)) rootN++;
                const ex = x.name.normalize('NFC').toLowerCase();
                const fz = normFuzzy(x.name);
                exactUniq.add(ex);
                fuzzyUniq.add(fz);
                if (x.k === 'staff') supUniq.add(ex);
                if (x.k === 'researcher') resUniq.add(ex);
              }
            }
            if (iPeople > 0) activeInst++;
            else zeroInst++;
          }
        }
        if (cPeople > 0) cCount++;
      }
      if (entries === 0 && activeInst === 0 && zeroInst === 0) continue;
      rows.push({
        fld, reg, cCount, activeInst, zeroInst, buckets,
        uniq: exactUniq.size, fuzzy: fuzzyUniq.size,
        sup: supUniq.size, res: resUniq.size,
        profilePct: entries ? (100 * profileN / entries).toFixed(1) : '0.0',
        rootPct: entries ? (100 * rootN / entries).toFixed(1) : '0.0',
      });
    }
  }

  // Audit master's programmes
  const progs = Object.values(progData.programmes || {});
  let pActive = 0, pPaused = 0, pUnkTuition = 0, pUnkDeadline = 0;
  const pScope = {};
  const instVariantsMap = new Map();
  for (const p of progs) {
    if (!IS_URL(p.url)) errors.push(`[PROG_BAD_URL] ${p.id}: "${p.url}"`);
    if (p.status === 'paused') pPaused++; else pActive++;
    pScope[p.scope] = (pScope[p.scope] || 0) + 1;
    if (/chưa rõ/i.test(p.tuition || '')) pUnkTuition++;
    if (/chưa rõ/i.test(p.deadline || '')) pUnkDeadline++;
    for (const s of p.sites || []) {
      const coords = s.coordinates;
      if (coords && (!Array.isArray(coords) || coords.length !== 2 || !coords.every(Number.isFinite))) {
        errors.push(`[PROG_COORD] ${p.id}/${s.city}: invalid coordinates`);
      }
      const normInst = s.institution.replace(/\s*\(.*\)$/, '').trim();
      const key = normInst.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
      if (!instVariantsMap.has(key)) instVariantsMap.set(key, new Set());
      instVariantsMap.get(key).add(normInst);
    }
  }
  const progVariants = [...instVariantsMap.values()].filter(s => s.size > 1).map(s => [...s]);
  if (progVariants.length) warnings.push(`Programme institution name variants: ${progVariants.map(v => v.join(' <> ')).join('; ')}`);

  // Write coverage/AUDIT-REPORT.md
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });
  const md = [
    '# Space-Verse Atlas — Automated Audit Report',
    '',
    `Generated automatically by \`tools/audit.cjs\` during \`node build.cjs\` on ${new Date().toISOString().slice(0, 10)}.`,
    '',
    `- Hard errors: **${errors.length}**`,
    `- Programme institution name variants: **${progVariants.length}**`,
    `- Intra-institution subset near-duplicates (review): **${subsetDups.length}**`,
    `- Single-word names (review): **${singleWords.length}**`,
    '',
    '## Researcher Coverage & Quality Metrics',
    '',
    '| Field | Region | Countries | Active inst. | Empty inst. | Registry buckets | Unique people | Fuzzy unique | Confirmed supervisors (`staff`) | Unverified research staff (`researcher`) | `profile` % | Root URL % |',
    '|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|',
    ...rows.map(r => `| \`${r.fld}\` | \`${r.reg}\` | ${r.cCount} | ${r.activeInst} | ${r.zeroInst} | ${r.buckets} | ${r.uniq} | ${r.fuzzy} | ${r.sup} | ${r.res} | ${r.profilePct}% | ${r.rootPct}% |`),
    '',
    '## Master\'s Programmes Summary',
    '',
    `- Total entries: **${progs.length}** (**${pActive}** active, **${pPaused}** paused)`,
    `- Scopes: ${Object.entries(pScope).map(([k, v]) => `\`${k}\`: ${v}`).join(', ')}`,
    `- Unknown tuition: **${pUnkTuition}/${progs.length}** · Unknown deadline: **${pUnkDeadline}/${progs.length}**`,
    '',
  ];
  if (progVariants.length) {
    md.push('### Programme Institution Variants', '', ...progVariants.map(v => `- ${v.join(' <> ')}`), '');
  }
  if (subsetDups.length) {
    md.push('### Intra-Institution Subset Near-Duplicates (Review)', '', ...subsetDups.map(s => `- ${s}`), '');
  }
  if (singleWords.length) {
    md.push('### Single-Word Names (Review)', '', ...singleWords.map(s => `- ${s}`), '');
  }
  fs.writeFileSync(reportPath, md.join('\n') + '\n', 'utf8');

  console.log(`Audit: ${errors.length} errors, ${subsetDups.length} subset near-dups, ${singleWords.length} single-word names, ${progVariants.length} prog inst variants`);
  for (const w of warnings) console.warn('AUDIT WARN:', w);
  if (errors.length) {
    for (const e of errors) console.error('AUDIT ERROR:', e);
    throw new Error(`Atlas audit failed with ${errors.length} error(s).`);
  }
  return { errors, warnings, rows, subsetDups, singleWords, progVariants };
}

module.exports = { auditAtlas, BUCKET_RE, normFuzzy };
