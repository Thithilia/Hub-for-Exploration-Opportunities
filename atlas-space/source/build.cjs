const fs = require('fs');
const d3 = require('./d3.cjs');
const data = JSON.parse(fs.readFileSync('countries.geojson','utf8'));
// Bản đồ tổng quan: bỏ lãnh thổ hải ngoại khỏi hình chính quốc (vd. Guyane thuộc Pháp ở Nam Mỹ),
// để khi chọn/tô sáng một nước không lan sang châu lục khác.
const KEEP_BOX={FRA:[-10,41,10,52],NLD:[2,50,8,54],NOR:[3,57,32,72],PRT:[-10,36,-6,43],ESP:[-10,35,5,44.5],DNK:[7,54,16,58]};
for(const f of data.features){const box=KEEP_BOX[f.properties.ADM0_A3];if(!box||f.geometry.type!=='MultiPolygon')continue;
 f.geometry.coordinates=f.geometry.coordinates.filter(poly=>{const r=poly[0];const cx=r.reduce((n,p)=>n+p[0],0)/r.length,cy=r.reduce((n,p)=>n+p[1],0)/r.length;return cx>=box[0]&&cx<=box[2]&&cy>=box[1]&&cy<=box[3]});}
// Các vùng: mỗi vùng là một trang riêng, cùng giao diện, có thanh chuyển vùng.
const EU=['ARM','AUT','BEL','BGR','BIH','BLR','CHE','CYP','CZE','DEU','DNK','ESP','EST','FIN','FRA','GBR','GEO','GRC','HRV','HUN','IRL','ISL','ITA','LTU','LVA','MNE','NLD','NOR','POL','PRT','ROU','RUS','SRB','SVK','SVN','SWE','TUR','UKR','ALB','MKD','MDA','LUX','MLT','KOS','AND','MCO','LIE','SMR'];
const NA=['USA','CAN','MEX'];
const REGIONS=[
 {key:'eu',file:'index.html',label:'Châu Âu',title:'châu Âu',codes:EU,
  proj:()=>d3.geoConicConformal().parallels([40,65]).rotate([-12,0]),frame:{type:'MultiPoint',coordinates:[[-22,35],[40,35],[-22,70.5],[40,70.5],[10,71.5],[10,34]]}},
 {key:'na',file:'bac-my.html',label:'Bắc Mỹ',title:'Bắc Mỹ',codes:NA,
  proj:()=>d3.geoConicConformal().parallels([30,60]).rotate([100,0]),frame:{type:'MultiPoint',coordinates:[[-128,22],[-66,22],[-140,62],[-60,58],[-100,72],[-100,17]]}},
 {key:'asia',file:'chau-a.html',label:'Châu Á',title:'châu Á',codes:['JPN','CHN','KOR','PRK','TWN','MNG','IND','PAK','BGD','LKA','NPL','BTN','THA','VNM','LAO','KHM','MMR','MYS','SGP','IDN','PHL','BRN','TLS','IRN','IRQ','ISR','PSE','JOR','LBN','SYR','SAU','ARE','QAT','KWT','OMN','YEM','BHR','KAZ','UZB','TKM','KGZ','TJK','AFG'],
  proj:()=>d3.geoConicConformal().parallels([15,45]).rotate([-100,0]),frame:{type:'MultiPoint',coordinates:[[60,5],[150,5],[45,45],[155,50],[100,-8],[100,55]]}},
 {key:'world',file:'the-gioi.html',label:'Thế giới',title:'thế giới',codes:null,
  proj:()=>d3.geoNaturalEarth1(),frame:{type:'Sphere'}},
];
let projection,path;
function setRegion(r){projection=r.proj().fitExtent([[20,16],[1180,744]],r.frame).clipExtent([[0,0],[1200,760]]);path=d3.geoPath(projection);}
setRegion(REGIONS[0]);
// label anchor: pole of inaccessibility (grid search) of the largest projected polygon of a country
function labelPoint(f){
 const geom=f.geometry;const polys=geom.type==='Polygon'?[geom.coordinates]:geom.type==='MultiPolygon'?geom.coordinates:[];
 let best=null,bestA=0;
 for(const poly of polys){const rings=poly.map(r=>r.map(c=>projection(c)).filter(p=>p&&Number.isFinite(p[0])));if(!rings[0]||rings[0].length<3)continue;const a=Math.abs(d3.polygonArea(rings[0]));if(a>bestA){bestA=a;best=rings}}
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
const countryData = {};
for(const f of fs.readdirSync('countries').filter(f=>/^[A-Z]{3}\.json$/.test(f))){
 const c=JSON.parse(fs.readFileSync('countries/'+f,'utf8'));
 if(!c.cities.length) continue;
 c.autoView=!c.viewBox; countryData[c.country]=c;
}
const progData = require('./programmes.cjs').loadProgrammes(countryData);
// Báo cáo Markdown cho từng nước
const report=['# Bản đồ Vật lý hạt — đơn vị và nhà nghiên cứu\n'];
for(const [code,c] of Object.entries(countryData)){
 report.push(`## ${code} (kiểm tra nguồn: ${c.checked||''})\n`);
 for(const city of c.cities) for(const inst of city.institutions){
  report.push(`### ${inst.name} — ${city.city}\n\n[Cơ cấu](${inst.structureUrl}): ${inst.structure}\n\n${inst.scopeNote||''}\n`);
  for(const u of inst.units){
   report.push(`#### [${u.name}](${u.url})\n\n${u.topics}\n`);
   for(const p of u.researchers.people) report.push(`- ${p.name}${p.role?' — '+p.role:''}`);
   if(u.researchers.external.length){report.push('\nKhách mời / liên kết:\n');for(const p of u.researchers.external) report.push(`- ${p.name}${p.role?' — '+p.role:''}`);}
   report.push(`\nNguồn: ${u.researchers.sources.map((x,i)=>`[${i+1}](${x})`).join(', ')}.\n`);
  }
 }
}
fs.writeFileSync('RESEARCHERS.md',report.join('\n'));
// Link cá nhân: url chỉ dùng cho đúng một người (hoặc được đánh dấu profile:true). Link dùng chung là trang danh sách.
{const people=[];const walk=o=>{if(Array.isArray(o))o.forEach(walk);else if(o&&typeof o==='object'){for(const k of ['people','external'])if(Array.isArray(o[k]))o[k].forEach(p=>{if(p&&p.name&&p.url)people.push(p)});Object.values(o).forEach(walk)}};walk(countryData);
 const n={};people.forEach(p=>n[p.url]=(n[p.url]||0)+1);people.forEach(p=>{if(p.profile===undefined)p.profile=n[p.url]===1});
 const own=people.filter(p=>p.profile).length;console.log('Personal links: '+own+' / '+people.length);}
// Gắn nhóm vai trò cho từng người (k) để giao diện tách người có thể hướng dẫn khỏi nghiên cứu sinh.
{const {roleClass}=require('./tools/roles.cjs');const cnt={};const walk=o=>{if(Array.isArray(o))o.forEach(walk);else if(o&&typeof o==='object'){for(const k of ['people','external'])if(Array.isArray(o[k]))o[k].forEach(p=>{if(p&&p.name){p.k=k==='external'&&roleClass(p.role)!=='student'?'guest':roleClass(p.role);cnt[p.k]=(cnt[p.k]||0)+1}});Object.values(o).forEach(walk)}};walk(countryData);console.log('Roles:',JSON.stringify(cnt));}
const finlandGeometry = JSON.parse(fs.readFileSync('finland-geometry.json','utf8'));
const vietnamIslands = JSON.parse(fs.readFileSync('vietnam-islands.json','utf8'));
// Hoàng Sa & Trường Sa: bộ dữ liệu 110m không có đảo nhỏ, nên thêm ký hiệu (vẽ lớn hơn kích thước thật) vào hình Việt Nam.
const withIslands = (f, radius) => ({...f, geometry:{type:'MultiPolygon', coordinates:[
 ...(f.geometry.type==='Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates),
 ...vietnamIslands.groups.flatMap(g => g.islands.map(i => d3.geoCircle().center(i.coordinates).radius(radius).precision(20)().coordinates))
]}});
let vietnamLabels = [];
// Nước chia theo bang/tỉnh: ranh giới đơn vị hành chính cấp 1 + phép chiếu riêng cho bản đồ chi tiết.
const SUB = {
 USA:{units:JSON.parse(fs.readFileSync('us-states.json','utf8')),outline:JSON.parse(fs.readFileSync('us-nation.json','utf8')),proj:()=>d3.geoAlbersUsa()},
 CAN:{units:JSON.parse(fs.readFileSync('ca-provinces.json','utf8')),outline:null,proj:()=>d3.geoConicConformal().parallels([49,77]).rotate([96,0])},
 JPN:{units:JSON.parse(fs.readFileSync('jp-prefectures.json','utf8')),outline:null,proj:()=>d3.geoConicConformal().parallels([33,43]).rotate([-137,0])},
 CHN:{units:JSON.parse(fs.readFileSync('cn-provinces.json','utf8')),outline:null,proj:()=>d3.geoConicConformal().parallels([25,47]).rotate([-105,0])},
 KOR:{units:JSON.parse(fs.readFileSync('kr-provinces.json','utf8')),outline:null,proj:()=>d3.geoConicConformal().parallels([34,38]).rotate([-127.8,0])},
};
const stateShapes = {};
// Nước cần hình đầy đủ + phép chiếu riêng (geometry/ chỉ có phần châu Âu của Nga).
const OVR = {RUS:{feature:JSON.parse(fs.readFileSync('rus-full.json','utf8')),proj:()=>d3.geoConicConformal().parallels([52,70]).rotate([-100,0])}};
const detailCache = {};
data.features.forEach(f0 => {
 const isVietnam = f0.properties.ADM0_A3==='VNM';
 const f = isVietnam ? withIslands(f0, 0.4) : f0;
 const name = f.properties.NAME_VI || f.properties.NAME_EN;
 const hiRes = `geometry/${f.properties.ADM0_A3}.json`;
 const detailFeature = OVR[f.properties.ADM0_A3] ? OVR[f.properties.ADM0_A3].feature : f.properties.ADM0_A3==='FIN' ? finlandGeometry : isVietnam ? withIslands(fs.existsSync(hiRes) ? JSON.parse(fs.readFileSync(hiRes,'utf8')) : f0, 0.09) : fs.existsSync(hiRes) ? JSON.parse(fs.readFileSync(hiRes,'utf8')) : f;
 const bounds = d3.geoBounds(detailFeature);
 const west = bounds[0][0], east = bounds[1][0];
 const center = (west + (east < west ? east + 360 : east)) / 2;
 const sub = SUB[f.properties.ADM0_A3];
 const ovr = OVR[f.properties.ADM0_A3];
 const detailProjection = sub ? sub.proj().fitExtent([[32,28],[728,432]],sub.units) : ovr ? ovr.proj().fitExtent([[32,28],[728,432]],ovr.feature) : d3.geoNaturalEarth1().rotate([-center,0]).fitExtent([[32,28],[728,432]],detailFeature);
 const detailPath = sub ? d3.geoPath(detailProjection)(sub.outline||sub.units) : d3.geoPath(detailProjection)(ovr ? ovr.feature : detailFeature);
 if(sub){const gp=d3.geoPath(detailProjection);stateShapes[f.properties.ADM0_A3]=sub.units.features.map(s=>{const c=gp.centroid(s);const a=gp.area(s);return {n:s.properties.name,a:s.properties.abbr,d:gp(s),c:c.map(v=>+v.toFixed(1)),big:a>900}});}
 if(isVietnam) vietnamLabels = vietnamIslands.groups.map(g => {
  const pts = g.islands.map(i => detailProjection(i.coordinates));
  return {name:g.name, x:+(pts.reduce((n,p)=>n+p[0],0)/pts.length).toFixed(1), y:+(Math.min(...pts.map(p=>p[1]))-10).toFixed(1)};
 });
 const cd = countryData[f.properties.ADM0_A3];
 if(cd) cd.cities.forEach(city => {city.point=detailProjection(city.coordinates).map(v=>+v.toFixed(1));});
 if(cd && sub){ // tách các chấm quá sát nhau (vd. Cambridge–Boston) bằng offset + đường dẫn
  let kb=1;if(cd.autoView){const [[x0,y0],[x1,y1]]=d3.geoPath(detailProjection).bounds(detailFeature);const xs=[x0,x1,...cd.cities.map(c=>c.point[0])],ys=[y0,y1,...cd.cities.map(c=>c.point[1])];const W=Math.max(...xs)-Math.min(...xs)+40,H=Math.max(...ys)-Math.min(...ys)+40;if(W/H<1.25)kb=Math.min(1,W/620*1.13)}
  const R=((cd.pin||6)*2+3)*kb, P=cd.cities.map(c=>({c,x:c.point[0]+(c.offset?c.offset[0]:0),y:c.point[1]+(c.offset?c.offset[1]:0),fixed:!!c.offset}));
  for(let it=0;it<60;it++){let moved=false;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j];let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>=R)continue;if(d<0.01){dx=1;dy=0.3;d=1.04}const push=(R-d)/2+0.1,ux=dx/d,uy=dy/d;if(!a.fixed){a.x-=ux*push;a.y-=uy*push}if(!b.fixed){b.x+=ux*push;b.y+=uy*push}moved=true}if(!moved)break}
  P.forEach(p=>{if(p.fixed)return;const ox=+(p.x-p.c.point[0]).toFixed(1),oy=+(p.y-p.c.point[1]).toFixed(1);if(Math.hypot(ox,oy)>0.5)p.c.offset=[ox,oy]});
 }
 if(cd && cd.autoView){ // khung nhìn bám sát hình nước + các chấm thành phố
  const [[x0,y0],[x1,y1]]=d3.geoPath(detailProjection).bounds(detailFeature); const pad=20;
  const xs=[x0,x1,...cd.cities.map(c=>c.point[0])], ys=[y0,y1,...cd.cities.map(c=>c.point[1])];
  const L=Math.min(...xs)-pad, T=Math.min(...ys)-pad, W=Math.max(...xs)-L+pad, H=Math.max(...ys)-T+pad;
  if(W/H<1.25) cd.viewBox=[L,T,W,H].map(v=>+v.toFixed(1)).join(' ');
  delete cd.autoView;
 }
 {const pc=progData.countries[f.properties.ADM0_A3];if(pc)pc.cities.forEach(c=>{const rc=cd&&cd.cities.find(x=>x.id===c.id);c.point=rc?rc.point:detailProjection(c.coordinates).map(v=>+v.toFixed(1));if(rc&&rc.offset)c.offset=rc.offset;if(rc&&rc.state)c.state=rc.state;});}
 detailCache[f.properties.ADM0_A3]={detailPath,name,f};
});
const template = fs.readFileSync('template.html','utf8');
for(const [code,cd] of Object.entries(countryData)) if(!cd.cities.every(city => city.point?.every(Number.isFinite))) throw new Error('Missing map coordinates: '+code);
if(process.env.DUMP_DATA) fs.writeFileSync(process.env.DUMP_DATA, JSON.stringify(countryData));
for(const R of REGIONS){
 setRegion(R);
 const inR=c=>!R.codes||R.codes.includes(c);
 const cdR=Object.fromEntries(Object.entries(countryData).filter(([c])=>inR(c)));
 const shapes=data.features.map(f=>{const code=f.properties.ADM0_A3,dc=detailCache[code];const worldD=path(f);if(!worldD)return '';
  const cd=cdR[code];const LPO={RUS:[44,57],USA:[-98,39],CAN:[-100,57]};const lp=cd?(LPO[code]?[...projection(LPO[code]).map(v=>+v.toFixed(1)),40]:labelPoint(f)):null;
  return `<path class="country${cd?' has-data':''}" d="${worldD}" data-code="${code}" data-detail="${dc.detailPath}" tabindex="0" role="button" aria-label="${esc(dc.name)}" aria-pressed="false" data-name="${esc(dc.name)}"${lp?` data-lp="${lp.join(',')}"`:''}><title>${esc(dc.name)}</title></path>`}).join('\n');
 const nav='<nav class="region-nav" aria-label="Chọn vùng">'+REGIONS.map(x=>`<a href="${x.file}"${x.key===R.key?' aria-current="page"':''}>${x.label}</a>`).join('')+'</nav>';
 const html=template.replaceAll('{{REGION}}',R.title).replace('<!-- REGION NAV -->',nav).replace('/* STATE SHAPES */',JSON.stringify(stateShapes)).replace('/* WORLD FLAG */false',R.key==='world'?'true':'false').replace('/* VIETNAM LABELS */',JSON.stringify(vietnamLabels)).replace('/* COUNTRY DATA */',JSON.stringify(cdR).replaceAll('<','\\u003c')).replace('/* PROGRAMME DATA */',JSON.stringify({checked:progData.checked,programmes:progData.programmes,countries:Object.fromEntries(Object.entries(progData.countries).filter(([c])=>inR(c)))}).replaceAll('<','\\u003c')).replace('<!-- MAP -->',`<path class="ocean" d="${path({type:'Sphere'})}"/><path class="grid" d="${path(d3.geoGraticule10())}"/>${shapes}`);
 fs.writeFileSync('dist/'+R.file,html);
 console.log(`Built ${R.file}: ${Object.keys(cdR).length} countries with data.`);
}
