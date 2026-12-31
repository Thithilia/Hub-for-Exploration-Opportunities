// Chương trình thạc sĩ: đọc programmes.json, kiểm tra, gom theo nước / thành phố cho chế độ "Chương trình thạc sĩ"
// và sinh PROGRAMMES-SOURCES.md. Thành phố có cityId dùng lại đúng toạ độ của Atlas để chấm hai chế độ trùng nhau.
const fs = require('fs');
const isUrl = u => /^https?:\/\//.test(u || '');
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const TEXT_FIELDS = ['name', 'degree', 'summary', 'duration', 'language', 'tuition', 'deadline'];

/** Validate programmes.json and index its sites by country → city. `fieldsOrCountries` can be the FIELDS map or a flat country map. */
function loadProgrammes(fieldsOrCountries, file = 'programmes.json') {
 const src = JSON.parse(fs.readFileSync(file, 'utf8'));
 const atlasCities = new Map();
 const isFieldsMap = fieldsOrCountries && typeof fieldsOrCountries === 'object' && fieldsOrCountries.astro && fieldsOrCountries.astro.cities === undefined;
 if (isFieldsMap) {
  const order = ['astro', 'particle', ...Object.keys(fieldsOrCountries).filter(k => k !== 'astro' && k !== 'particle')];
  for (const fld of order) {
   const cmap = fieldsOrCountries[fld];
   if (!cmap) continue;
   for (const [iso, c] of Object.entries(cmap)) {
    for (const city of c.cities || []) {
     const k = iso + '/' + city.id;
     if (!atlasCities.has(k)) atlasCities.set(k, city);
    }
   }
  }
 } else {
  for (const [iso, c] of Object.entries(fieldsOrCountries || {})) {
   for (const city of c.cities || []) atlasCities.set(iso + '/' + city.id, city);
  }
 }
 const ids = new Set(), countries = {};
 for (const p of src.programmes) {
  const fail = msg => { throw new Error(`Programme ${p.id}: ${msg}`); };
  if (!/^[a-z0-9-]+$/.test(p.id || '') || ids.has(p.id)) fail('bad or duplicate id');
  ids.add(p.id);
  for (const k of TEXT_FIELDS) if (!p[k]?.trim()) fail('missing ' + k);
  if (!['sheet', 'added'].includes(p.origin)) fail('origin must be sheet|added');
  if (!['programme', 'track', 'physics', 'phd'].includes(p.scope)) fail('scope must be programme|track|physics|phd');
  if (p.scope === 'track' && !p.track?.trim()) fail('track name missing');
  if (!p.fields?.length) fail('missing fields');
  if (p.status && (!['open', 'paused'].includes(p.status) || !p.statusNote?.trim())) fail('status must be open|paused with statusNote');
  if (!isUrl(p.url)) fail('official url missing');
  if (!p.sources?.length || !p.sources.every(isUrl)) fail('sources missing or invalid');
  for (const s of p.scholarships || []) if (!s.name?.trim() || !isUrl(s.url)) fail('invalid scholarship ' + s.name);
  if (!p.sites?.length) fail('no sites');
  for (const site of p.sites) {
   if (!/^[A-Z]{3}$/.test(site.country || '')) fail('bad country ' + site.country);
   if (!site.institution?.trim() || !site.city?.trim()) fail('site needs institution and city');
   const atlas = site.cityId && atlasCities.get(site.country + '/' + site.cityId);
   if (site.cityId && !atlas) {
    if (!(site.coordinates?.length === 2 && site.coordinates.every(Number.isFinite))) fail(`unknown Atlas city ${site.country}/${site.cityId}`);
    delete site.cityId;
   }
   const coordinates = atlas ? atlas.coordinates : site.coordinates;
   if (!(coordinates?.length === 2 && coordinates.every(Number.isFinite))) fail('bad coordinates for ' + site.city);
   const id = site.cityId || slug(site.city);
   site.pin = id; // id chấm thành phố trên bản đồ, để giao diện nhảy tới trường liên kết
   const country = countries[site.country] ??= { cities: [] };
   let city = country.cities.find(c => c.id === id);
   if (!city) country.cities.push(city = { id, city: atlas ? atlas.city : site.city, coordinates, programmes: [] });
   city.programmes.push({ id: p.id, institution: site.institution, role: site.role || 'host' });
  }
 }
 for (const c of Object.values(countries)) c.cities.sort((a, b) => a.id.localeCompare(b.id));
 writeReport(src);
 const programmes = {};
 for (const { evidence, ...p } of src.programmes) programmes[p.id] = p; // ghi chú kiểm tra chỉ để trong báo cáo, không đưa lên trang
 return { checked: src.checked, sheet: src.sheet, programmes, countries };
}

function writeReport(src) {
 const out = ['# Chương trình thạc sĩ — nguồn và ghi chú kiểm tra', `\nNgày kiểm tra: ${src.checked}. Bảng gốc: ${src.sheet}\n`, src.scope ? src.scope + '\n' : ''];
 const section = (title, list) => {
  out.push(`## ${title} (${list.length})\n`);
  for (const p of list) {
   out.push(`### [${p.name}](${p.url})${p.scope === 'track' ? ' — chuyên ngành ' + p.track : p.scope === 'physics' ? ' — chương trình vật lý tổng quát' : p.scope === 'phd' ? ' — PhD vào thẳng' : ''}\n`);
   out.push(`${p.sites.map(s => `${s.institution} (${s.city}, ${s.country}${s.role && s.role !== 'host' ? ', ' + s.role : ''})`).join('; ')}.\n`);
   if (p.status === 'paused') out.push(`> Tạm ngừng tuyển sinh: ${p.statusNote}\n`);
   out.push(`- Bằng: ${p.degree} · ${p.duration} · ${p.language}\n- Học phí: ${p.tuition}\n- Hạn nộp: ${p.deadline}`);
   if (p.gre) out.push(`- GRE: ${p.gre}`);
   if (p.english) out.push(`- Tiếng Anh: ${p.english}`);
   for (const s of p.scholarships || []) out.push(`- Học bổng: [${s.name}](${s.url}) — ${s.amount || 'chưa rõ'}`);
   out.push(`- Nguồn: ${p.sources.map((u, i) => `[${i + 1}](${u})`).join(', ')}`);
   if (p.evidence) out.push(`- Ghi chú kiểm tra: ${p.evidence}`);
   out.push('');
  }
 };
 section('Từ bảng HEO', src.programmes.filter(p => p.origin === 'sheet'));
 section('Bổ sung', src.programmes.filter(p => p.origin === 'added'));
 if (src.excluded?.length) {
  out.push(`## Không đưa lên bản đồ (${src.excluded.length})\n`);
  for (const x of src.excluded) out.push(`- ${x.url ? `[${x.name}](${x.url})` : x.name} — ${x.reason}`);
 }
 fs.writeFileSync('PROGRAMMES-SOURCES.md', out.join('\n') + '\n');
}

module.exports = { loadProgrammes };
