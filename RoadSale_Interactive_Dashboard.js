(()=>{'use strict';
const css=`
#akaDash{max-width:1600px;margin:14px auto 18px;padding:0 16px;color:#20364d;font:13px/1.45 Arial,sans-serif}
#akaDash *{box-sizing:border-box}
.ad-head{display:flex;justify-content:space-between;align-items:end;gap:12px;margin:0 0 12px}
.ad-head h1{font-size:22px;letter-spacing:-.4px;margin:0;color:#173b5e;font-weight:700}.ad-head p{margin:3px 0 0;color:#718096;font-size:11px}
.ad-status{font-size:10px;color:#64748b;background:#f1f5f9;border:1px solid #e2e8f0;border-radius:20px;padding:5px 9px}
.ad-filters{display:grid;grid-template-columns:repeat(6,minmax(115px,1fr)) auto;gap:8px;padding:11px;background:#fff;border:1px solid #e3e9f0;border-radius:10px;margin-bottom:11px;box-shadow:0 2px 8px #173b5e08}
.ad-field label{display:block;font-size:9px;font-weight:700;color:#77869a;margin:0 0 4px;text-transform:uppercase;letter-spacing:.45px}
.ad-field select,.ad-field input{width:100%;height:32px;border:1px solid #dce4ec;border-radius:6px;background:#fbfcfe;padding:0 8px;color:#34495e;font-size:11px;outline:none}
.ad-field select:focus,.ad-field input:focus{border-color:#7e9dbb;box-shadow:0 0 0 2px #dceaf6}
.ad-reset{height:32px;align-self:end;border:1px solid #dce4ec;background:#f8fafc;color:#53677c;border-radius:6px;padding:0 11px;font-size:11px;font-weight:700;cursor:pointer}
.ad-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:11px}
.ad-kpi{background:#fff;border:1px solid #e4eaf1;border-radius:10px;padding:13px 15px;box-shadow:0 2px 8px #173b5e08;position:relative;overflow:hidden}
.ad-kpi:before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:#7b9bb8}
.ad-kpi:nth-child(2):before{background:#6faaa2}.ad-kpi:nth-child(3):before{background:#9b91bd}.ad-kpi:nth-child(4):before{background:#c2a16d}
.ad-kpi small{display:block;color:#7a899b;font-size:10px;font-weight:700;letter-spacing:.4px;text-transform:uppercase}
.ad-kpi strong{display:block;color:#203b57;font-size:23px;line-height:1.3;margin-top:4px;font-weight:700}
.ad-kpi em{font-style:normal;color:#91a0af;font-size:10px}
.ad-grid{display:grid;grid-template-columns:1.35fr 1fr;gap:11px;margin-bottom:11px}
.ad-panel{background:#fff;border:1px solid #e4eaf1;border-radius:10px;padding:13px 15px;box-shadow:0 2px 8px #173b5e08;min-width:0}
.ad-panel h3{font-size:12px;color:#344e68;margin:0 0 3px;font-weight:700}
.ad-panel p{font-size:10px;color:#93a0ae;margin:0 0 10px}
.ad-chart{width:100%;height:205px;display:block}
.ad-bars{display:flex;flex-direction:column;gap:10px;min-height:180px}
.ad-barrow{display:grid;grid-template-columns:92px 1fr 70px;gap:8px;align-items:center;font-size:10px;color:#61758a}
.ad-track{height:9px;background:#edf2f6;border-radius:10px;overflow:hidden}
.ad-fill{height:100%;border-radius:10px;background:linear-gradient(90deg,#7395b3,#9db7c9)}
.ad-barrow b{text-align:right;color:#3d566e;font-size:10px}
.ad-table-wrap{overflow:auto;max-height:290px}
.ad-table{border-collapse:collapse;width:100%;font-size:10.5px;white-space:nowrap}
.ad-table th{position:sticky;top:0;background:#f4f7fa;color:#60758b;text-align:left;padding:8px;border-bottom:1px solid #e3eaf1}
.ad-table td{padding:7px 8px;border-bottom:1px solid #eef2f6;color:#455d74}
.ad-table tr:hover td{background:#f8fbfd}
.ad-empty{padding:25px;text-align:center;color:#8291a1;font-size:12px}
@media(max-width:1050px){.ad-filters{grid-template-columns:repeat(3,minmax(0,1fr))}.ad-grid{grid-template-columns:1fr}}
@media(max-width:620px){#akaDash{padding:0 8px;margin:9px auto}.ad-head h1{font-size:18px}.ad-kpis{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.ad-kpi{padding:10px}.ad-kpi strong{font-size:19px}.ad-filters{grid-template-columns:repeat(2,minmax(0,1fr));padding:8px}.ad-barrow{grid-template-columns:75px 1fr 58px}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const anchor=document.getElementById('updateBanner');if(!anchor||document.getElementById('akaDash'))return;
const root=document.createElement('section');root.id='akaDash';
root.innerHTML=`<div class="ad-head"><div><h1>Road Sale Performance</h1><p>Executive overview · Lifting, trips and DO performance</p></div><span class="ad-status" id="adAsOf">Live report data</span></div>
<div class="ad-filters">
<div class="ad-field"><label>Month</label><select id="adMonth"><option value="">All months</option></select></div>
<div class="ad-field"><label>Mine / Plant</label><select id="adMine"><option value="">All mines</option></select></div>
<div class="ad-field"><label>Destination</label><select id="adDest"><option value="">All destinations</option></select></div>
<div class="ad-field"><label>From date</label><input id="adFrom" type="date"></div>
<div class="ad-field"><label>To date</label><input id="adTo" type="date"></div>
<div class="ad-field"><label>DO status</label><select id="adStatus"><option value="">All statuses</option><option>Running</option><option>Not Yet Started</option><option>Lapsed</option><option>Completed</option></select></div>
<button class="ad-reset" id="adReset">Reset filters</button></div>
<div class="ad-kpis">
<div class="ad-kpi"><small>Total lifted</small><strong id="adLifted">—</strong><em>MT in selected period</em></div>
<div class="ad-kpi"><small>Total trips</small><strong id="adTrips">—</strong><em>Recorded trips</em></div>
<div class="ad-kpi"><small>DOs in selection</small><strong id="adDos">—</strong><em>Unique DO / SO numbers</em></div>
<div class="ad-kpi"><small>Outstanding balance</small><strong id="adBalance">—</strong><em>MT for matching DOs</em></div>
</div>
<div class="ad-grid">
<div class="ad-panel"><h3>Daily lifting trend</h3><p>Lifted quantity by date · MT</p><svg class="ad-chart" id="adTrend" viewBox="0 0 720 205" role="img" aria-label="Daily lifting trend"></svg></div>
<div class="ad-panel"><h3>Mine-wise lifting</h3><p>Contribution by mine / plant · MT</p><div class="ad-bars" id="adMineBars"></div></div>
</div>
<div class="ad-grid">
<div class="ad-panel"><h3>Top DO / SO by lifting</h3><p>Highest lifted quantity in current selection</p><div class="ad-bars" id="adDoBars"></div></div>
<div class="ad-panel"><h3>DO status overview</h3><p>Number of DOs by current status</p><div class="ad-bars" id="adStatusBars"></div></div>
</div>
<div class="ad-panel"><h3>Filtered lifting records</h3><p id="adRecordCount">Showing selected data</p><div class="ad-table-wrap"><table class="ad-table"><thead><tr><th>Date</th><th>DO / SO</th><th>Destination</th><th>Mine</th><th>Trips</th><th>Lifted (MT)</th></tr></thead><tbody id="adRows"></tbody></table></div></div>`;
anchor.insertAdjacentElement('afterend',root);
const $=id=>document.getElementById(id),fmt=n=>(Number(n)||0).toLocaleString('en-IN',{maximumFractionDigits:2}),dateVal=serial=>{const d=new Date(Date.UTC(1899,11,30)+Number(serial)*86400000);return d.toISOString().slice(0,10)},dateLabel=serial=>new Date(Date.UTC(1899,11,30)+Number(serial)*86400000).toLocaleDateString('en-IN',{day:'2-digit',month:'short'});
let ready=false;
function rows(){return Array.isArray(D?.L)?D.L:[]}function dos(){return Array.isArray(D?.O)?D.O:[]}
function fill(id,values,first){const el=$(id),old=el.value;el.innerHTML='<option value="">'+first+'</option>'+values.map(v=>'<option value="'+String(v).replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'">'+v+'</option>').join('');if(values.includes(old))el.value=old}
function initFilters(){const L=rows();fill('adMonth',[...new Set(L.map(r=>dateVal(r[0]).slice(0,7)))].sort().reverse(),'All months');fill('adMine',[...new Set(L.map(r=>r[3]).filter(Boolean))].sort(),'All mines');fill('adDest',[...new Set(L.map(r=>r[2]).filter(Boolean))].sort(),'All destinations');ready=true}
function filtered(){const status=$('adStatus').value,byDo=new Map(dos().map(o=>[o[0],o[10]]));return rows().filter(r=>{const d=dateVal(r[0]);return(!$('adMonth').value||d.startsWith($('adMonth').value))&&(!$('adMine').value||r[3]===$('adMine').value)&&(!$('adDest').value||r[2]===$('adDest').value)&&(!$('adFrom').value||d>=$('adFrom').value)&&(!$('adTo').value||d<=$('adTo').value)&&(!status||byDo.get(r[1])===status)})}
function svgTrend(data){const svg=$('adTrend'),w=720,h=205,p={l:42,r:12,t:12,b:34};if(!data.length){svg.innerHTML='';return}const max=Math.max(1,...data.map(x=>x.v)),step=(w-p.l-p.r)/Math.max(1,data.length-1),pts=data.map((x,i)=>[p.l+i*step,p.t+(h-p.t-p.b)*(1-x.v/max)]);let out='';for(let i=0;i<4;i++){const y=p.t+i*(h-p.t-p.b)/3;out+='<line x1="'+p.l+'" y1="'+y+'" x2="'+(w-p.r)+'" y2="'+y+'" stroke="#edf1f5"/><text x="'+(p.l-7)+'" y="'+(y+3)+'" text-anchor="end" font-size="9" fill="#91a0af">'+fmt(max*(1-i/3))+'</text>'}const path=pts.map((p,i)=>(i?'L':'M')+p[0]+','+p[1]).join(' ');out+='<path d="'+path+'" fill="none" stroke="#6e91b0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';pts.forEach((p,i)=>{out+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.2" fill="#6e91b0"><title>'+dateLabel(data[i].d)+': '+fmt(data[i].v)+' MT</title></circle>';if(data.length<12||i%Math.ceil(data.length/8)===0||i===data.length-1)out+='<text x="'+p[0]+'" y="'+(h-9)+'" text-anchor="middle" font-size="9" fill="#8292a3">'+dateLabel(data[i].d)+'</text>'});svg.innerHTML=out}
function bars(id,items,suffix){const el=$(id),max=Math.max(1,...items.map(x=>x.v));el.innerHTML=items.length?items.map(x=>'<div class="ad-barrow"><span title="'+x.n+'">'+x.n+'</span><div class="ad-track"><div class="ad-fill" style="width:'+Math.max(1,x.v/max*100)+'%"></div></div><b>'+fmt(x.v)+suffix+'</b></div>').join(''):'<div class="ad-empty">No records for selected filters</div>'}
function render(){if(!ready)initFilters();const L=filtered(),O=dos(),byDo=new Map(),mine=new Map(),dest=new Map(),day=new Map(),trips=L.reduce((a,r)=>a+(+r[4]||0),0),lift=L.reduce((a,r)=>a+(+r[5]||0),0);L.forEach(r=>{byDo.set(r[1],(byDo.get(r[1])||0)+(+r[5]||0));mine.set(r[3],(mine.get(r[3])||0)+(+r[5]||0));dest.set(r[2],(dest.get(r[2])||0)+(+r[5]||0));day.set(r[0],(day.get(r[0])||0)+(+r[5]||0))});
const selected=new Set(byDo.keys()),matching=O.filter(o=>selected.has(o[0])&&(!$('adStatus').value||o[10]===$('adStatus').value)),bal=matching.reduce((a,o)=>a+(+o[7]||0),0);
$('adLifted').textContent=fmt(lift);$('adTrips').textContent=fmt(trips);$('adDos').textContent=fmt(selected.size);$('adBalance').textContent=fmt(bal);
const trend=[...day].sort((a,b)=>a[0]-b[0]).slice(-30).map(([d,v])=>({d,v}));svgTrend(trend);
bars('adMineBars',[...mine].map(([n,v])=>({n,v})).sort((a,b)=>b.v-a.v).slice(0,7),' MT');
bars('adDoBars',[...byDo].map(([n,v])=>({n,v})).sort((a,b)=>b.v-a.v).slice(0,7),' MT');
const statuses=['Running','Not Yet Started','Lapsed','Completed'].map(n=>({n,v:matching.filter(o=>o[10]===n).length}));bars('adStatusBars',statuses,'');
$('adRows').innerHTML=L.slice().sort((a,b)=>b[0]-a[0]).slice(0,500).map(r=>'<tr><td>'+dateLabel(r[0])+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td><td>'+fmt(r[4])+'</td><td>'+fmt(r[5])+'</td></tr>').join('')||'<tr><td colspan="6" class="ad-empty">No lifting records match these filters</td></tr>';
$('adRecordCount').textContent='Showing '+fmt(L.length)+' records'+(L.length>500?' · first 500 displayed':'');
const max=rows().reduce((a,r)=>Math.max(a,r[0]),0);$('adAsOf').textContent=max?'Data through '+dateLabel(max):'Report data';
}
['adMonth','adMine','adDest','adFrom','adTo','adStatus'].forEach(id=>$(id).addEventListener('change',render));
$('adReset').addEventListener('click',()=>{['adMonth','adMine','adDest','adFrom','adTo','adStatus'].forEach(id=>$(id).value='');render()});
let tries=0;const timer=setInterval(()=>{tries++;if(typeof D!=='undefined'&&D&&Array.isArray(D.L)){initFilters();render();clearInterval(timer)}else if(tries>80)clearInterval(timer)},250);setInterval(()=>{if(typeof D!=='undefined'&&D&&Array.isArray(D.L)){initFilters();render()}},3000);
})();
