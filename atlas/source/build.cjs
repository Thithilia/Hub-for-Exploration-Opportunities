const fs = require('fs');
const d3 = require('./d3.cjs');
const data = JSON.parse(fs.readFileSync('countries.geojson','utf8'));
// World views: 6 global regions (Europe default, North America, Asia-Pacific, Latin America, MENA & Africa, World).
const focusEu = {type:'MultiPoint',coordinates:[[-22,35],[40,35],[-22,70.5],[40,70.5],[10,71.5],[10,34]]};
const projEu = d3.geoConicConformal().parallels([40,65]).rotate([-12,0]).fitExtent([[20,16],[1180,744]],focusEu).clipExtent([[0,0],[1200,760]]);
const pathEu = d3.geoPath(projEu);
const focusNa = {type:'MultiPoint',coordinates:[[-168,14],[-52,14],[-168,72],[-52,72],[-100,74],[-100,13]]};
const projNa = d3.geoConicConformal().parallels([25,55]).rotate([98,0]).clipAngle(88).fitExtent([[20,16],[1180,744]],focusNa).clipExtent([[0,0],[1200,760]]);
const pathNa = d3.geoPath(projNa);
const focusApac = {type:'MultiPoint',coordinates:[[50,55],[180,55],[50,-48],[180,-48],[115,56],[115,-49]]};
const projApac = d3.geoNaturalEarth1().rotate([-115,0]).fitExtent([[20,16],[1180,744]],focusApac).clipExtent([[0,0],[1200,760]]);
const pathApac = d3.geoPath(projApac);
const focusLatam = {type:'MultiPoint',coordinates:[[-100,26],[-33,26],[-100,-56],[-33,-56],[-66,27],[-66,-57]]};
const projLatam = d3.geoNaturalEarth1().rotate([70,0]).fitExtent([[20,16],[1180,744]],focusLatam).clipExtent([[0,0],[1200,760]]);
const pathLatam = d3.geoPath(projLatam);
const focusMenaAf = {type:'MultiPoint',coordinates:[[-18,40],[64,40],[-18,-36],[64,-36],[20,41],[20,-37]]};
const projMenaAf = d3.geoNaturalEarth1().rotate([-20,0]).fitExtent([[20,16],[1180,744]],focusMenaAf).clipExtent([[0,0],[1200,760]]);
const pathMenaAf = d3.geoPath(projMenaAf);
const projWorld = d3.geoNaturalEarth1().fitExtent([[16,16],[1184,744]],{type:'Sphere'});
const pathWorld = d3.geoPath(projWorld);
const REGIONS = ['eu','na','apac','latam','mena_af','world'];
const REGION_PROJS = {eu:[projEu,pathEu],na:[projNa,pathNa],apac:[projApac,pathApac],latam:[projLatam,pathLatam],mena_af:[projMenaAf,pathMenaAf],world:[projWorld,pathWorld]};
const roundD = d => (d||'').replace(/-?\d+\.\d+/g, m => (+m).toFixed(1));
const EU_EXTRA = new Set(['ARM','AZE','CYP','CYN','GEO','TUR']);
const NA_ONLY = new Set(['CAN','USA','MEX','GRL']);
function regionOf(f){
 const code = f.properties.ADM0_A3, cont = f.properties.CONTINENT, sub = f.properties.SUBREGION;
 if(cont==='Europe' || EU_EXTRA.has(code)) return 'eu';
 if(NA_ONLY.has(code)) return 'na';
 if(cont==='South America' || (cont==='North America' && (sub==='Caribbean' || sub==='Central America'))) return 'latam';
 if(cont==='Africa' || (sub==='Western Asia' && !EU_EXTRA.has(code)) || code==='IRN') return 'mena_af';
 if(cont==='Oceania' || cont==='Asia') return 'apac';
 return 'other';
}
// label anchor: pole of inaccessibility (grid search) of the largest projected polygon of a country
function labelPoint(f, proj){
 const geom=f.geometry;const polys=geom.type==='Polygon'?[geom.coordinates]:geom.type==='MultiPolygon'?geom.coordinates:[];
 let best=null,bestA=0;
 for(const poly of polys){const rings=poly.map(r=>r.map(c=>proj(c)).filter(p=>p&&Number.isFinite(p[0])));if(!rings[0]||rings[0].length<3)continue;const a=Math.abs(d3.polygonArea(rings[0]));if(a>bestA){bestA=a;best=rings}}
 if(!best)return null;
 const outer=best[0];const xs=outer.map(p=>p[0]),ys=outer.map(p=>p[1]);
 const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
 const segDist=(px,py,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;let t=l?((px-a[0])*dx+(py-a[1])*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(px-a[0]-t*dx,py-a[1]-t*dy)};
 const edge=(px,py)=>{let m=Infinity;for(const r of best)for(let i=0;i<r.length;i++){const d=segDist(px,py,r[i],r[(i+1)%r.length]);if(d<m)m=d}return m};
 const inside=(px,py)=>d3.polygonContains(outer,[px,py])&&!best.slice(1).some(h=>d3.polygonContains(h,[px,py]));
 let bx=(x0+x1)/2,by=(y0+y1)/2,bd=-1;
 const N=28;for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){const px=x0+(x1-x0)*i/N,py=y0+(y1-y0)*j/N;if(!inside(px,py))continue;const d=edge(px,py);if(d>bd){bd=d;bx=px;by=py}}
 let step=Math.max(x1-x0,y1-y0)/N;for(let k=0;k<4;k++){step/=2;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const px=bx+i*step,py=by+j*step;if(!inside(px,py))continue;const d=edge(px,py);if(d>bd){bd=d;bx=px;by=py}}}
 return [+bx.toFixed(1),+by.toFixed(1),+Math.max(bd,0).toFixed(1)];
}

const esc = s => String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
// Unified loader: all 6 fields live under fields/<field>/countries/<ISO3>.json (produced by tools/merge_country.py / .cjs).
const FIELD_ORDER = ['astro', 'earth', 'rs', 'sat', 'particle', 'space'];
const fieldNames = fs.existsSync('fields') ? fs.readdirSync('fields').filter(f => fs.existsSync(`fields/${f}/countries`)) : [];
const orderedFields = [...FIELD_ORDER.filter(f => fieldNames.includes(f)), ...fieldNames.filter(f => !FIELD_ORDER.includes(f)).sort()];
const FIELDS = {};
for (const fld of orderedFields) {
 const d = {};
 FIELDS[fld] = d;
 for (const f of fs.readdirSync(`fields/${fld}/countries`).filter(f => /^[A-Z]{3}\.json$/.test(f)).sort()) {
  const c = JSON.parse(fs.readFileSync(`fields/${fld}/countries/${f}`, 'utf8'));
  c.autoView = !c.viewBox;
  d[c.country] = c;
 }
}
const countryData = FIELDS.astro || {};
// Link cá nhân: url chỉ dùng cho đúng một người (hoặc được đánh dấu profile:true). Link dùng chung là trang danh sách.
{const people=[];const walk=o=>{if(Array.isArray(o))o.forEach(walk);else if(o&&typeof o==='object'){for(const k of ['people','external'])if(Array.isArray(o[k]))o[k].forEach(p=>{if(p&&p.name&&p.url)people.push(p)});Object.values(o).forEach(walk)}};walk(FIELDS);
 const n={};people.forEach(p=>n[p.url]=(n[p.url]||0)+1);people.forEach(p=>{if(p.profile===undefined)p.profile=n[p.url]===1});
 const own=people.filter(p=>p.profile).length;console.log('Personal links: '+own+' / '+people.length);}
// Country-aware role classification + institution kind tagging (institution vs registry_bucket).
const {roleClass,normalizeRole}=require('./tools/roles.cjs');
const {auditAtlas,BUCKET_RE}=require('./tools/audit.cjs');
const {getFieldTopics,classifyUnitTopics}=require('./tools/topics.cjs');
const topicOverrides=fs.existsSync('topic-overrides.json')?JSON.parse(fs.readFileSync('topic-overrides.json','utf8')):{};
{const tcov={};
 for(const [fld,countries] of Object.entries(FIELDS)){
  let tot=0,hit=0;
  for(const c of Object.values(countries)){
   for(const city of c.cities||[]) for(const inst of city.institutions||[]) for(const u of inst.units||[]){
    u.tags=classifyUnitTopics(fld,u,inst,topicOverrides);
    tot++;if(u.tags.length)hit++;
   }
   for(const net of Object.values(c.networks||{})){
    net.tags=classifyUnitTopics(fld,net,{name:net.name,research:net.topics},topicOverrides);
   }
  }
  tcov[fld]=`${hit}/${tot} (${tot?((100*hit)/tot).toFixed(1):'0.0'}%)`;
 }
 console.log('Topics:',JSON.stringify(tcov));
}
{const cnt={};
 for(const countries of Object.values(FIELDS)){
  for(const [code,c] of Object.entries(countries)){
   for(const city of c.cities||[]){
    for(const inst of city.institutions||[]){
     inst.type = inst.type === 'university' ? 'university' : 'institute';
     inst.instKind = BUCKET_RE.test(inst.name) ? 'registry_bucket' : 'institution';
     for(const u of inst.units||[]){
      const r=u.researchers||{};
      for(const k of ['people','external']){
       for(const p of r[k]||[]){
        if(p&&p.name){
         const rc=roleClass(p.role,code);
         p.k=k==='external'&&rc!=='student'?'guest':rc;
         if(p.role) p.role=normalizeRole(p.role);
         cnt[p.k]=(cnt[p.k]||0)+1;
        }
       }
      }
     }
    }
   }
  }
 }
 console.log('Roles:',JSON.stringify(cnt));
}
const finlandGeometry = JSON.parse(fs.readFileSync('finland-geometry.json','utf8'));
const vietnamIslands = JSON.parse(fs.readFileSync('vietnam-islands.json','utf8'));
const usaStatesGeo = fs.existsSync('geometry/USA-states.json') ? JSON.parse(fs.readFileSync('geometry/USA-states.json','utf8')) : null;
const USA_CITY_STATE = {washington_dc:'DC',albuquerque:'NM',boulder:'CO',cambridge_ma:'MA',cleveland:'OH',el_segundo:'CA',greenbelt:'MD',hampton:'VA',houston:'TX',huntsville:'AL',laurel:'MD',lexington_ma:'MA',livermore:'CA',los_alamos:'NM',merritt_island:'FL',mountain_view:'CA',pasadena:'CA',san_antonio:'TX',silver_spring:'MD',wallops_island:'VA'};
const resolveUsaState = (city, statesGeo) => {
 const m = /\(([A-Z]{2})\)$/.exec(city.city) || /,\s*([A-Z]{2})$/.exec(city.city);
 if(m) return m[1];
 if(city.state && /^[A-Z]{2}$/.test(city.state)) return city.state;
 if(USA_CITY_STATE[city.id]) return USA_CITY_STATE[city.id];
 const hit = statesGeo.features.find(sf => d3.geoContains(sf, city.coordinates));
 if(hit) return hit.properties.code;
 throw new Error(`Cannot resolve US state for city: ${city.id} (${city.city})`);
};
let usaStates = [];
// Hoàng Sa & Trường Sa: bộ dữ liệu 110m không có đảo nhỏ, nên thêm ký hiệu (vẽ lớn hơn kích thước thật) vào hình Việt Nam.
const withIslands = (f, radius) => ({...f, geometry:{type:'MultiPolygon', coordinates:[
 ...(f.geometry.type==='Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates),
 ...vietnamIslands.groups.flatMap(g => g.islands.map(i => d3.geoCircle().center(i.coordinates).radius(radius).precision(20)().coordinates))
]}});
let vietnamLabels = [];
// Chế độ "Chương trình thạc sĩ / PhD": dữ liệu riêng, không trộn vào countryData (thống kê và danh sách nhà nghiên cứu giữ nguyên).
const progData = require('./programmes.cjs').loadProgrammes(FIELDS);
// Khung nhìn bám sát hình nước + các chấm thành phố; trả về undefined nếu khung quá ngang (dùng khung mặc định).
function autoViewBox(detailProjection, detailFeature, cities){
 const [[x0,y0],[x1,y1]]=d3.geoPath(detailProjection).bounds(detailFeature); const pad=20;
 const xs=[x0,x1,...cities.map(c=>c.point[0])], ys=[y0,y1,...cities.map(c=>c.point[1])];
 const L=Math.min(...xs)-pad, T=Math.min(...ys)-pad, W=Math.max(...xs)-L+pad, H=Math.max(...ys)-T+pad;
 return W/H<1.25 ? [L,T,W,H].map(v=>+v.toFixed(1)).join(' ') : undefined;
}
const countryReg = {};
const countries = data.features.map(f0 => {
 const isVietnam = f0.properties.ADM0_A3==='VNM';
 const isUsa = f0.properties.ADM0_A3==='USA';
 const f = isVietnam ? withIslands(f0, 0.4) : f0;
 const name = f.properties.NAME_VI || f.properties.NAME_EN;
 const hiRes = `geometry/${f.properties.ADM0_A3}.json`;
 const detailFeature = f.properties.ADM0_A3==='FIN' ? finlandGeometry : isVietnam ? withIslands(f0, 0.09) : (isUsa && usaStatesGeo) ? usaStatesGeo : fs.existsSync(hiRes) ? JSON.parse(fs.readFileSync(hiRes,'utf8')) : f;
 const bounds = d3.geoBounds(detailFeature);
 const west = bounds[0][0], east = bounds[1][0];
 const center = (west + (east < west ? east + 360 : east)) / 2;
 const detailProjection = isUsa ? d3.geoAlbersUsa().fitExtent([[32,20],[728,440]],detailFeature) : d3.geoNaturalEarth1().rotate([-center,0]).fitExtent([[32,28],[728,432]],detailFeature);
 const detailPath = d3.geoPath(detailProjection)(detailFeature);
 if(isUsa && usaStatesGeo){
  const spath = d3.geoPath(detailProjection);
  usaStates = usaStatesGeo.features.map(sf => {
   const lp = labelPoint(sf, detailProjection) || [...spath.centroid(sf).map(v=>+v.toFixed(1)), 4];
   return {code:sf.properties.code, name:sf.properties.name, d:roundD(spath(sf)), lp};
  });
 }
 if(isVietnam) vietnamLabels = vietnamIslands.groups.map(g => {
  const pts = g.islands.map(i => detailProjection(i.coordinates));
  return {name:g.name, x:+(pts.reduce((n,p)=>n+p[0],0)/pts.length).toFixed(1), y:+(Math.min(...pts.map(p=>p[1]))-10).toFixed(1)};
 });
 const cds = Object.values(FIELDS).map(F=>F[f.properties.ADM0_A3]).filter(Boolean);
 const cd = countryData[f.properties.ADM0_A3];
 if(isUsa && usaStatesGeo){
  const stMeta = new Map(usaStates.map(s=>[s.code,s]));
  for(const cd of cds){
   const bySt = new Map();
   for(const city of cd.cities){
    const sc = resolveUsaState(city, usaStatesGeo);
    const cityLabel = city.city.replace(/\s*\([A-Z]{2}\)$/,'').trim();
    if(!bySt.has(sc)) bySt.set(sc,{origCities:new Set(),institutions:[]});
    const bucket = bySt.get(sc);
    bucket.origCities.add(city.id);
    for(const inst of city.institutions) bucket.institutions.push({...inst, cityLabel});
   }
   cd.rawCityCount = cd.cities.length;
   cd.unitMode = 'state';
   cd.cities = [...bySt.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([sc,b])=>{
    const meta = stMeta.get(sc);
    b.institutions.sort((x,y)=>x.cityLabel.localeCompare(y.cityLabel,'en')||x.name.localeCompare(y.name,'en'));
    return {
     id: sc,
     stateCode: sc,
     city: sc==='DC' ? 'Washington, D.C.' : meta.name,
     cityCount: b.origCities.size,
     coordinates: [0,0],
     point: [meta.lp[0], meta.lp[1]],
     institutions: b.institutions
    };
   });
  }
 } else {
  for(const cd of cds){ cd.cities.forEach(city => {city.point=detailProjection(city.coordinates).map(v=>+v.toFixed(1));});
  if(cd && cd.autoView){ // khung nhìn bám sát hình nước + các chấm thành phố
   // Overseas sites outside the detail geometry remain searchable in the city list.
   const mappedCities=cd.cities.filter(city=>city.id!==cd.listOnlyCity);
   const viewBox=autoViewBox(detailProjection, detailFeature, mappedCities);
   if(viewBox) cd.viewBox=viewBox;
   delete cd.autoView;
  }
  }
 }
 const pc = progData.countries[f.properties.ADM0_A3];
 if(pc){
  pc.cities.forEach(city => {city.point=detailProjection(city.coordinates).map(v=>+v.toFixed(1));});
  if(!isUsa){
   const viewBox=autoViewBox(detailProjection, detailFeature, pc.cities);
   if(viewBox) pc.viewBox=viewBox;
  }
 }
 const code = f.properties.ADM0_A3;
 const reg = regionOf(f);
 countryReg[code] = reg;
 const dEu = pathEu(f) || '';
 const dWorld = roundD(pathWorld(f));
 if(!dWorld) return '';
 const LPO={RUS:[44,57]};
 const ds = {}, lpAttrs = [];
 for(const r of REGIONS){
  const [pj, pt] = REGION_PROJS[r];
  const dVal = r==='eu' ? dEu : r==='world' ? dWorld : roundD(pt(f));
  ds[r] = dVal;
  if(cds.length || pc){
   const lp = (r==='eu' && LPO[code]) ? [...pj(LPO[code]).map(v=>+v.toFixed(1)),40] : labelPoint(f, pj);
   if(lp) lpAttrs.push(`data-lp-${r}="${lp.join(',')}"`);
  }
 }
 const lpDefault = (lpAttrs.find(a=>a.startsWith('data-lp-eu="'))||'').replace('data-lp-eu=','data-lp=');
 return `<path class="country"${dEu?` d="${dEu}"`:' style="display:none"'}${REGIONS.map(r=>` data-d-${r}="${ds[r]}"`).join('')} data-code="${code}" data-reg="${reg}" data-detail="${detailPath}" tabindex="0" role="button" aria-label="${esc(name)}" aria-pressed="false" data-name="${esc(name)}" data-name-en="${esc(f.properties.NAME_EN||name)}"${lpDefault?' '+lpDefault:''}${lpAttrs.length?' '+lpAttrs.join(' '):''}><title>${esc(name)}</title></path>`;
}).join('\n');
const template = fs.readFileSync('template.html','utf8');
const I18N = fs.existsSync('i18n/en.json') ? JSON.parse(fs.readFileSync('i18n/en.json','utf8')) : {};
{ // báo các chuỗi tiếng Việt chưa có bản tiếng Anh
 const VI=/[ạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỷỹỵđĐơưƠƯ]/; const miss=new Set();
 const walk=o=>{if(Array.isArray(o))o.forEach(walk);else if(o&&typeof o==='object')Object.values(o).forEach(walk);else if(typeof o==='string'&&VI.test(o)&&!I18N[o])miss.add(o)};
 walk(FIELDS); walk(vietnamLabels.map(l=>l.name));
 console.log('I18N: '+Object.keys(I18N).length+' entries, '+miss.size+' Vietnamese strings without English');
 if(process.env.I18N_MISSING) fs.writeFileSync(process.env.I18N_MISSING, JSON.stringify([...miss].sort(),null,1));
}
for(const F of Object.values(FIELDS)) for(const [code,cd] of Object.entries(F)) if(!cd.cities.every(city => city.point?.every(Number.isFinite))) throw new Error('Missing map coordinates: '+code);
for(const [code,pc] of Object.entries(progData.countries)) if(!pc.cities.every(city => city.point?.every(Number.isFinite))) throw new Error('Missing programme map coordinates: '+code);
// Run automated audit gate before emitting dist/.
auditAtlas({ FIELDS, progData, countryReg, regions: REGIONS, reportPath: 'coverage/AUDIT-REPORT.md' });

// Build compact SUMMARY object for instant initial map & stats rendering (lazy-load full data from data/).
const nameKey = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().replace(/,?\s*\b(jr|sr|ii|iii|iv)\b\.?$/i,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const PROG_TAGS = {
 astro:['astrophysics','astronomy','cosmology','astroparticle','planetary','space-science'],
 sat:['satellite-technology'],
 rs:['remote-sensing'],
 earth:['earth-sciences','climate','geology','oceanography','meteorology','hydrology','geophysics'],
 particle:['particle-physics','hep-ex','hep-th','nuclear','accelerator'],
 space:['space-physics','solar','helio','magneto','iono','plasma','planetary-space']
};
const progInField = (p, fld) => Array.isArray(p.atlasFields)
 ? p.atlasFields.includes(fld)
 : (p.fields||[]).some(f=>(PROG_TAGS[fld]||[]).includes(f));
const SUMMARY = {
 fields: Object.keys(FIELDS),
 regions: REGIONS,
 countryReg,
 progTags: PROG_TAGS,
 hasData: {},
 stats: {},
 topics: Object.fromEntries(Object.keys(FIELDS).map(f=>[f,getFieldTopics(f)])),
 topicHasData: {},
 topicStats: {},
 prog: { checked: progData.checked, hasProg: {}, stats: {} }
};
for(const [fld, countriesObj] of Object.entries(FIELDS)){
 const activeCountries = [];
 for(const [code, c] of Object.entries(countriesObj)){
  let hasP = false;
  for(const city of c.cities||[]) for(const inst of city.institutions||[]) for(const u of inst.units||[]){
   const r = u.researchers||{};
   if([...(r.people||[]),...(r.external||[])].some(x=>x?.name&&x.k!=='student'&&x.k!=='tech')){ hasP = true; break; }
  }
  if(hasP) activeCountries.push(code);
 }
 SUMMARY.hasData[fld] = activeCountries.sort();
 SUMMARY.stats[fld] = {};
 for(const reg of REGIONS){
  let nc=0, ni=0, iEmpty=0;
  const people=new Set(), sup=new Set(), res=new Set();
  for(const [code, c] of Object.entries(countriesObj)){
   if(reg!=='world' && (countryReg[code]||'other')!==reg) continue;
   let cHasP=false;
   for(const city of c.cities||[]){
    for(const inst of city.institutions||[]){
     // Pre-pass inside institution to keep true homonyms with distinct personal URLs separate.
     const urlsByNk = new Map();
     for(const u of inst.units||[]){
      const r=u.researchers||{};
      for(const x of [...(r.people||[]),...(r.external||[])]){
       if(x?.name && x.profile && x.url){
        const nk=nameKey(x.name);
        if(!urlsByNk.has(nk)) urlsByNk.set(nk,new Set());
        urlsByNk.get(nk).add(x.url);
       }
      }
     }
     let instP=0;
     for(const u of inst.units||[]){
      const r=u.researchers||{};
      for(const x of [...(r.people||[]),...(r.external||[])]){
       if(!x?.name) continue;
       instP++; cHasP=true;
       const nk=nameKey(x.name);
       const pk=(x.profile && x.url && (urlsByNk.get(nk)?.size||0)>1) ? `${nk}|${x.url}` : nk;
       if(x.k!=='student'&&x.k!=='tech') people.add(pk);
       if(x.k==='staff') sup.add(pk);
       if(x.k==='researcher') res.add(pk);
      }
     }
     if(instP>0) ni++; else iEmpty++;
    }
   }
   if(cHasP) nc++;
  }
  SUMMARY.stats[fld][reg] = {c:nc, i:ni, iEmpty, p:people.size, s:sup.size, r:res.size};
 }
 const fldTopics = getFieldTopics(fld);
 SUMMARY.topicHasData[fld] = {};
 SUMMARY.topicStats[fld] = {};
 for(const tp of fldTopics){
  const tid = tp.id;
  const tCountries = [];
  for(const [code, c] of Object.entries(countriesObj)){
   let hasP = false;
   for(const city of c.cities||[]) for(const inst of city.institutions||[]) for(const u of inst.units||[]){
    if(!(u.tags||[]).includes(tid)) continue;
    const r = u.researchers||{};
    if([...(r.people||[]),...(r.external||[])].some(x=>x?.name&&x.k!=='student'&&x.k!=='tech')){ hasP = true; break; }
   }
   if(hasP) tCountries.push(code);
  }
  SUMMARY.topicHasData[fld][tid] = tCountries.sort();
  SUMMARY.topicStats[fld][tid] = {};
  for(const reg of REGIONS){
   let nc=0, ni=0, iEmpty=0;
   const people=new Set(), sup=new Set(), res=new Set();
   for(const [code, c] of Object.entries(countriesObj)){
    if(reg!=='world' && (countryReg[code]||'other')!==reg) continue;
    let cHasP=false;
    for(const city of c.cities||[]){
     for(const inst of city.institutions||[]){
      const matchUnits=(inst.units||[]).filter(u=>(u.tags||[]).includes(tid));
      if(!matchUnits.length) continue;
      const urlsByNk=new Map();
      for(const u of matchUnits){
       const r=u.researchers||{};
       for(const x of [...(r.people||[]),...(r.external||[])]){
        if(x?.name && x.profile && x.url){
         const nk=nameKey(x.name);
         if(!urlsByNk.has(nk)) urlsByNk.set(nk,new Set());
         urlsByNk.get(nk).add(x.url);
        }
       }
      }
      let instP=0;
      for(const u of matchUnits){
       const r=u.researchers||{};
       for(const x of [...(r.people||[]),...(r.external||[])]){
        if(!x?.name) continue;
        instP++; cHasP=true;
        const nk=nameKey(x.name);
        const pk=(x.profile && x.url && (urlsByNk.get(nk)?.size||0)>1) ? `${nk}|${x.url}` : nk;
        if(x.k!=='student'&&x.k!=='tech') people.add(pk);
        if(x.k==='staff') sup.add(pk);
        if(x.k==='researcher') res.add(pk);
       }
      }
      if(instP>0) ni++; else iEmpty++;
     }
    }
    if(cHasP) nc++;
   }
   SUMMARY.topicStats[fld][tid][reg] = {c:nc, i:ni, iEmpty, p:people.size, s:sup.size, r:res.size};
  }
 }
}
const normUni = s => s.replace(/\s*\(.*\)$/,'').replace(/[–—]/g,'—').trim();
for(const fld of Object.keys(PROG_TAGS)){
 const inFld = p => progInField(p, fld);
 const allFldProgs = Object.values(progData.programmes).filter(inFld);
 const pCountries = [...new Set(allFldProgs.flatMap(p=>p.sites.map(s=>s.country)))].sort();
 SUMMARY.prog.hasProg[fld] = pCountries;
 SUMMARY.prog.stats[fld] = {};
 for(const reg of REGIONS){
  const inReg = code => reg==='world' || (countryReg[code]||'other')===reg;
  const matched = allFldProgs.filter(p=>p.sites.some(s=>inReg(s.country)));
  const active = matched.filter(p=>p.status!=='paused');
  const paused = matched.filter(p=>p.status==='paused');
  const pc = new Set(active.flatMap(p=>p.sites.map(s=>s.country).filter(inReg))).size;
  const pu = new Set(active.flatMap(p=>p.sites.filter(s=>inReg(s.country)).map(s=>normUni(s.institution)))).size;
  const ps = active.filter(p=>p.scholarships?.length).length;
  SUMMARY.prog.stats[fld][reg] = {pp:active.length, ppPaused:paused.length, pc, pu, ps};
 }
}

if(process.env.DUMP_DATA) fs.writeFileSync(process.env.DUMP_DATA, JSON.stringify(countryData)); if(process.env.DUMP_FIELDS) fs.writeFileSync(process.env.DUMP_FIELDS, JSON.stringify(FIELDS));

// Write split static assets into dist/data/ for lazy loading.
fs.mkdirSync('dist/data/fields', {recursive:true});
for(const [fld, countriesObj] of Object.entries(FIELDS)){
 fs.mkdirSync(`dist/data/fields/${fld}`, {recursive:true});
 for(const [code, c] of Object.entries(countriesObj)){
  fs.writeFileSync(`dist/data/fields/${fld}/${code}.json`, JSON.stringify(c));
 }
}
fs.writeFileSync('dist/data/programmes.json', JSON.stringify(progData));
fs.writeFileSync('dist/data/i18n-en.json', JSON.stringify(I18N));
fs.writeFileSync('dist/data/usa-states.json', JSON.stringify(usaStates));

// Build compact lazy-loaded search index across countries, cities, institutions (+ group topics), researchers, and master's programmes.
const sFields = Object.keys(FIELDS);
const sCodeSet = new Set();
for (const countriesObj of Object.values(FIELDS)) for (const code of Object.keys(countriesObj)) sCodeSet.add(code);
for (const p of Object.values(progData.programmes)) for (const s of (p.sites || [])) sCodeSet.add(s.country);
const sCodes = [...sCodeSet].sort();
const sCodeIdx = Object.fromEntries(sCodes.map((c, idx) => [c, idx]));
// Label the appointment at this institution. A secondment mentioned in
// a home institution's role does not make that appointment a visit.
function searchAffiliation(person) {
 const role = (person.role || '').toLowerCase().trim();
 if (/^(cựu |nguyên |former )/.test(role)) return '';
 if (/thỉnh giảng|visiting|khách mời|nhà nghiên cứu khách|khách nghiên cứu|\bguest\b/.test(role)) {
  if (/giáo sư|professor/.test(role)) return 'visitingProfessor';
  if (/visiting scientist|nhà khoa học/.test(role)) return 'visitingScientist';
  if (/nghiên cứu viên|nhà nghiên cứu|researcher/.test(role)) return 'visitingResearcher';
  return 'visitor';
 }
 if (/\badjunct\b|giáo sư kiêm nhiệm|giảng viên kiêm nhiệm/.test(role)) return 'adjunct';
 if (person.k !== 'guest') return '';
 if (/cộng tác|collaborator/.test(role)) return 'collaborator';
 if (/liên kết|affiliated|affiliate member/.test(role)) return 'affiliate';
 if (/bên ngoài|ngoài trường|ngoài viện|\bexternal\b/.test(role)) return 'external';
 return '';
}
const sCities = [], sInsts = [], sPeople = [], sProgs = [];
for (let fi = 0; fi < sFields.length; fi++) {
 const fld = sFields[fi];
 const topicBit = Object.fromEntries(getFieldTopics(fld).map((tp, idx) => [tp.id, 1 << idx]));
 for (const [code, cObj] of Object.entries(FIELDS[fld])) {
  const ci = sCodeIdx[code];
  for (const city of (cObj.cities || [])) {
   sCities.push([fi, ci, city.id, city.city]);
   for (const inst of (city.institutions || [])) {
    const instIdx = sInsts.length;
    const tParts = new Set();
    for (const u of (inst.units || [])) {
     if (u.topics && u.topics.trim()) tParts.add(u.topics.trim());
    }
    if (!tParts.size && inst.research && inst.research.trim()) tParts.add(inst.research.trim());
    const tBlob = [...tParts].join(' · ').slice(0, 260);
    sInsts.push(tBlob ? [fi, ci, city.id, inst.name, tBlob] : [fi, ci, city.id, inst.name]);
    for (const u of (inst.units || [])) {
     const r = u.researchers;
     if (!r) continue;
     const tagMask = (u.tags || []).reduce((m, tid) => m | (topicBit[tid] || 0), 0);
     for (const person of [...(r.people || []), ...(r.external || [])]) {
      if (!person?.name || person.k === 'student' || person.k === 'tech') continue;
      const entry = [instIdx, person.name, tagMask];
      const affiliation = searchAffiliation(person);
      if (affiliation) entry.push(affiliation);
      sPeople.push(entry);
     }
    }
   }
  }
 }
}
for (const [progId, p] of Object.entries(progData.programmes)) {
 const matched = sFields.filter(fld => progInField(p, fld));
 const matchFlds = matched.length ? matched : [sFields[0]];
 for (const matchFld of matchFlds) {
  const fi = sFields.indexOf(matchFld);
  for (const s of (p.sites || [])) {
   if (!(s.country in sCodeIdx)) continue;
   sProgs.push([progId, p.name, fi, sCodeIdx[s.country], s.pin, s.institution || '']);
  }
 }
}
const searchIndexJson = JSON.stringify({f: sFields, c: sCodes, y: sCities, i: sInsts, p: sPeople, m: sProgs});
fs.writeFileSync('dist/data/search-index.json', searchIndexJson);
console.log(`Search index: ${(Buffer.byteLength(searchIndexJson,'utf8')/1024/1024).toFixed(2)} MB (countries=${sCodes.length}, cities=${sCities.length}, insts=${sInsts.length}, people=${sPeople.length}, progs=${sProgs.length})`);

const sphere = {type:'Sphere'}, grat = d3.geoGraticule10();
const oceanAttrs = REGIONS.map(r=>`data-d-${r}="${roundD(REGION_PROJS[r][1](sphere))}"`).join(' ');
const gridAttrs = REGIONS.map(r=>`data-d-${r}="${roundD(REGION_PROJS[r][1](grat))}"`).join(' ');
const outHtml = template
 .replace('/* VIETNAM LABELS */', JSON.stringify(vietnamLabels))
 .replace('/* DATA VERSION */', JSON.stringify(Date.now().toString(36)))
 .replace('/* SUMMARY DATA */', JSON.stringify(SUMMARY).replaceAll('<','\\u003c'))
 .replace('<!-- MAP -->', `<path id="ocean" class="ocean" d="${roundD(pathEu(sphere))}" ${oceanAttrs}/><path id="grid" class="grid" d="${roundD(pathEu(grat))}" ${gridAttrs}/>${countries}`);
fs.writeFileSync('dist/index.html', outHtml);
console.log(`Built ${data.features.length} country/territory shapes. index.html=${(Buffer.byteLength(outHtml,'utf8')/1024/1024).toFixed(2)} MB (data split into dist/data/).`);
if(process.argv.includes('--deploy')){
 fs.copyFileSync('dist/index.html','../index.html');
 fs.cpSync('dist/data','../data',{recursive:true,force:true});
 fs.rmSync('dist',{recursive:true,force:true});
 console.log('Deployed dist/ -> ../ and removed dist/.');
}
