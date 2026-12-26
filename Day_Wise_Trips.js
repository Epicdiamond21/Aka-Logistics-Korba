(() => {
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const fmt = n => (Number(n)||0).toLocaleString("en-IN",{maximumFractionDigits:2});
  const dateObj = serial => new Date(Date.UTC(1899,11,30) + Number(serial)*86400000);
  const dateKey = serial => { const d=dateObj(serial); return d.getUTCFullYear()+"-"+String(d.getUTCMonth()+1).padStart(2,"0")+"-"+String(d.getUTCDate()).padStart(2,"0"); };
  const dateLabel = serial => { const d=dateObj(serial); return String(d.getUTCDate()).padStart(2,"0")+"-"+String(d.getUTCMonth()+1).padStart(2,"0")+"-"+d.getUTCFullYear(); };
  let selectedDO = "";
  let tripsPageOpened = false;

  function openTripsPage(){
    selectedDO="";
    showTrips();
  }

  function init() {
    const bar=document.querySelector(".bar");
    if(!Array.isArray(D.L) || !Array.isArray(D.O)) return;
    document.querySelectorAll('button[data-a="csv"],button[data-a="shimg"]').forEach(b=>b.remove());
    if(bar && !$("dayTripsBtn")) {
      const b=document.createElement("button");
      b.id="dayTripsBtn"; b.type="button"; b.textContent="📅 Day Wise Trips";
      b.style.cssText="background:#0f766e;font-weight:800";
      b.onclick=openTripsPage;
      const summary=$("doSummaryBtn");
      if(summary) summary.insertAdjacentElement("afterend",b); else bar.appendChild(b);
    }
    const summaryHead=document.querySelector("#res .dos-head");
    if(summaryHead && !$("dayTripsSummaryBtn")) {
      const b=document.createElement("button");
      b.id="dayTripsSummaryBtn"; b.type="button"; b.textContent="📅 Day Wise Trips";
      b.style.cssText="background:#0f766e;font-weight:800";
      b.onclick=openTripsPage;
      summaryHead.appendChild(b);
    }
    if(new URLSearchParams(window.location.search).get("page")==="day-wise-trips" && !tripsPageOpened){
      tripsPageOpened=true;
      showTrips();
    }
  }

  function closeTripsBox(){
    document.body.classList.remove("day-trips-page");
    $("res").innerHTML="";
    $("res").style.display="";
    selectedDO="";
  }

  function showTrips(){
    document.body.classList.remove("dos-only","doview");
    document.body.classList.add("day-trips-page");
    $("res").style.display="block";
    selectedDO="";
    if(selectedDO) renderSelectedPage(); else render();
    window.scrollTo(0,0);
  }

  function render(){
    const allL=D.L||[], allO=D.O||[];
    const years=[...new Set(allL.map(x=>dateObj(x[0]).getUTCFullYear()))].sort((a,b)=>b-a);
    const months=[...new Set(allL.map(x=>dateKey(x[0]).slice(0,7)))].sort().reverse();
    const mines=[...new Set(allO.map(x=>x[1]).concat(allL.map(x=>x[3])).filter(Boolean))].sort();
    const old=$("dayTripsFilters");
    const values=old?{
      q:$("dtSearch").value,day:$("dtDay").value,month:$("dtMonth").value,
      year:$("dtYear").value,mine:$("dtMine").value
    }:{q:"",day:"",month:"",year:"",mine:""};
    const rows=allO.filter(o=>{
      const q=values.q.trim().toLowerCase();
      const hit=!q || String(o[0]).toLowerCase().includes(q) || String(o[1]).toLowerCase().includes(q) || String(o[2]).toLowerCase().includes(q);
      const hasMatchingDate=allL.some(l=>String(l[1])===String(o[0])&&(!values.day||dateKey(l[0])===values.day)&&(!values.month||dateKey(l[0]).startsWith(values.month))&&(!values.year||dateObj(l[0]).getUTCFullYear()===Number(values.year))&&(!values.mine||l[3]===values.mine));
      const dateFilterActive=!!(values.day||values.month||values.year);
      return hit && (!values.mine||o[1]===values.mine) && (!dateFilterActive||hasMatchingDate);
    });
    const html=`
    <style>
      body.day-trips-page{overflow:hidden!important}body.day-trips-page #res{display:block!important;position:fixed!important;inset:0!important;z-index:99999!important;width:100%!important;max-width:none!important;margin:0!important;padding:24px!important;box-sizing:border-box!important;overflow-y:auto!important;background:#10243b99!important;backdrop-filter:blur(3px);font-size:14px!important}body.day-trips-page .dtrips{min-height:0;box-sizing:border-box;border:1px solid #d5dfeb;border-radius:16px;box-shadow:0 20px 70px #07172b55;margin:2vh auto;max-width:1500px;padding:clamp(14px,2vw,28px);background:#f1f5f9;color:#18324d;max-height:92vh;overflow-y:auto} .dtrips{font-family:Arial,sans-serif;max-width:1450px;margin:18px auto;padding:clamp(12px,2vw,24px);background:#f7fafc;border:1px solid #dce6ef;border-radius:16px;color:#18324d;box-shadow:0 8px 26px #18324d12}
      .dt-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
      .dt-head{position:sticky;top:0;z-index:5;background:#f1f5f9;padding:8px 0 14px;border-bottom:1px solid #dce6ef}.dt-head h2{margin:0;color:#12385e;font-size:28px}.dt-head p{margin:6px 0 0;color:#64748b;font-size:13px}
      .dt-back{background:#475569!important}
      .dt-filters{display:grid;grid-template-columns:repeat(6,minmax(130px,1fr));gap:9px;margin:18px 0;padding:14px;background:#edf3f8;border-radius:12px}
      .dt-filters label{font-size:11px;font-weight:700;color:#53677d}.dt-filters input,.dt-filters select{display:block;width:100%;box-sizing:border-box;margin-top:5px;padding:9px;border:1px solid #cbd7e3;border-radius:7px;background:white;color:#1e344d;font-size:13px}
      .dt-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:12px 0}
      .dt-stat{background:#fff;border:1px solid #e0e8f0;border-radius:10px;padding:13px}.dt-stat small{display:block;color:#64748b;font-size:11px;font-weight:700}.dt-stat strong{display:block;margin-top:6px;font-size:21px;color:#153b60}
      .dt-table-wrap{overflow:auto;background:#fff;border:1px solid #e0e8f0;border-radius:10px}
      .dt-table{width:100%;border-collapse:collapse;min-width:760px;font-size:12px}.dt-table th{background:#e8f0f7;color:#425a73;text-align:left;font-size:10px;letter-spacing:.4px;text-transform:uppercase;padding:11px;white-space:nowrap}.dt-table td{padding:10px 11px;border-top:1px solid #edf1f5;white-space:nowrap}
      .dt-open{background:#087a50!important;color:white!important;border-radius:7px;padding:7px 11px;font-weight:700}.dt-do{font-weight:800;color:#14518a}
      .dt-detail{margin-top:18px;background:white;border:1px solid #dce6ef;border-radius:12px;padding:16px}.dt-detail h3{margin:0 0 12px;color:#12385e}
      .dt-empty{padding:20px;text-align:center;color:#718096}
      .dt-suggestions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:-7px 0 16px}
      .dt-suggestion{display:flex;align-items:center;gap:10px;justify-content:space-between;text-align:left;background:#fff!important;color:#18324d!important;border:1px solid #d8e3ed!important;border-radius:9px;padding:11px 12px;cursor:pointer;min-width:0}
      .dt-suggestion strong{color:#14518a;font-size:13px;overflow-wrap:anywhere}
      .dt-suggestion span{color:#64748b;font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}
      .dt-suggestion b{color:#087a50;font-size:11px;white-space:nowrap}
      @media(max-width:560px){.dt-suggestions{grid-template-columns:1fr}}
      @media(max-width:900px){.dt-filters{grid-template-columns:repeat(3,minmax(0,1fr))}}
      @media(max-width:560px){.dt-filters{grid-template-columns:repeat(2,minmax(0,1fr))}.dt-stats{grid-template-columns:1fr}.dt-head h2{font-size:21px}}
    </style>
    <section class="dtrips">
      <div class="dt-head"><div><h2>Day Wise Trips</h2><p>Search any DO and view its complete date-wise trip and lifting record.</p></div><button class="dt-back" id="dtBack" type="button">← Back to Dashboard</button></div>
      <div class="dt-filters" id="dayTripsFilters">
        <label>Search DO / SO / Party<input id="dtSearch" type="search" placeholder="Enter DO number..." value="${esc(values.q)}"></label>
        <label>Day Wise Date<input id="dtDay" type="date" value="${esc(values.day)}"></label>
        <label>Month Wise<select id="dtMonth"><option value="">All Months</option>${months.map(m=>'<option value="'+m+'" '+(values.month===m?'selected':'')+'>'+new Date(m+"-02").toLocaleString("en-IN",{month:"long",year:"numeric"})+'</option>').join("")}</select></label>
        <label>Year Wise<select id="dtYear"><option value="">All Years</option>${years.map(y=>'<option '+(String(values.year)===String(y)?'selected':'')+'>'+y+'</option>').join("")}</select></label>
        <label>Mine Wise<select id="dtMine"><option value="">All Mines</option>${mines.map(m=>'<option '+(values.mine===m?'selected':'')+'>'+esc(m)+'</option>').join("")}</select></label>
        <label>&nbsp;<button id="dtClear" type="button" style="width:100%;background:#64748b">Clear Filters</button></label>
      </div>
      <div id="dtSuggestions" class="dt-suggestions" aria-live="polite">
        \${rows.length ? rows.slice(0,12).map(o=>'<button type="button" class="dt-suggestion" data-trip-do="'+esc(o[0])+'"><strong>'+esc(o[0])+'</strong><span>'+esc(o[1])+' · '+esc(o[2])+'</span><b>Open →</b></button>').join("") : '<div class="dt-empty">No matching DO number found. Check the number and try again.</div>'}
      </div>
      <div class="dt-stats">
        <div class="dt-stat"><small>DOs MATCHING SEARCH</small><strong>${rows.length}</strong></div>
        <div class="dt-stat"><small>TRIPS IN SELECTED DATE FILTER</small><strong>${allL.filter(l=>(!values.day||dateKey(l[0])===values.day)&&(!values.month||dateKey(l[0]).startsWith(values.month))&&(!values.year||dateObj(l[0]).getUTCFullYear()===Number(values.year))&&(!values.mine||l[3]===values.mine)).reduce((a,l)=>a+(Number(l[4])||0),0).toLocaleString("en-IN")}</strong></div>
        <div class="dt-stat"><small>LIFTED QUANTITY IN FILTER</small><strong>${fmt(allL.filter(l=>(!values.day||dateKey(l[0])===values.day)&&(!values.month||dateKey(l[0]).startsWith(values.month))&&(!values.year||dateObj(l[0]).getUTCFullYear()===Number(values.year))&&(!values.mine||l[3]===values.mine)).reduce((a,l)=>a+(Number(l[5])||0),0))} MT</strong></div>
      </div>
      <div class="dt-table-wrap"><table class="dt-table"><thead><tr><th>DO / SO Number</th><th>Mine</th><th>Destination</th><th>DO Qty (MT)</th><th>Total Trips</th><th>Lifted (MT)</th><th>Balance (MT)</th><th>Open Trips</th></tr></thead><tbody>
      ${rows.map(o=>{const lifts=allL.filter(l=>String(l[1])===String(o[0])&&(!values.day||dateKey(l[0])===values.day)&&(!values.month||dateKey(l[0]).startsWith(values.month))&&(!values.year||dateObj(l[0]).getUTCFullYear()===Number(values.year))&&(!values.mine||l[3]===values.mine));return '<tr><td class="dt-do">'+esc(o[0])+'</td><td>'+esc(o[1])+'</td><td>'+esc(o[2])+'</td><td>'+fmt(o[4])+'</td><td>'+fmt(lifts.reduce((a,l)=>a+(Number(l[4])||0),0))+'</td><td>'+fmt(lifts.reduce((a,l)=>a+(Number(l[5])||0),0))+'</td><td>'+fmt(o[7])+'</td><td><button class="dt-open" type="button" data-trip-do="'+esc(o[0])+'">View Day Wise Trips</button></td></tr>';}).join("") || '<tr><td colspan="8" class="dt-empty">No DO found for these filters.</td></tr>'}
      </tbody></table></div>
      <div id="dtSelectedDetail"></div>
    </section>`;
    $("res").innerHTML=html;
    $("dtBack").onclick=closeTripsBox;
    ["dtSearch","dtDay","dtMonth","dtYear","dtMine"].forEach(id=>$(id).addEventListener(id==="dtSearch"?"input":"change",render));
    $("dtClear").onclick=()=>{selectedDO="";render();};
    if(selectedDO) renderSelected();
  }

  function renderSelectedPage(){
    const o=D.O.find(x=>String(x[0])===String(selectedDO));
    if(!o){
      $("res").innerHTML='<section class="dtrips"><div class="dt-head"><h2>DO Details Not Found</h2><button class="dt-back" id="dtBack">← Back to Day Wise Trips</button></div><p class="dt-empty">Selected DO is not present in the loaded report.</p></section>';
      $("dtBack").onclick=()=>{selectedDO="";render();}; return;
    }
    const entries=(D.L||[]).filter(l=>String(l[1])===String(selectedDO)).sort((x,y)=>x[0]-y[0]);
    let running=0;
    const trips=entries.reduce((n,l)=>n+(Number(l[4])||0),0), lifted=entries.reduce((n,l)=>n+(Number(l[5])||0),0);
    const dlabel=s=>{const d=dateObj(s);return String(d.getUTCDate()).padStart(2,"0")+"-"+String(d.getUTCMonth()+1).padStart(2,"0")+"-"+d.getUTCFullYear();};
    const fields=[
      ["DO / SO Number",o[0]],["FSA Number",o[12]||"Not available in uploaded report"],["Mine / Source",o[1]],["Destination",o[2]],["Transporter",o[3]],
      ["DO Quantity",fmt(o[4])+" MT"],["Validity Date",o[5]?dlabel(o[5]):"-"],["Total Lifted (DO List)",fmt(o[6])+" MT"],
      ["Balance Quantity (DO List)",fmt(o[7])+" MT"],["Balance (Qty - Day-wise Lift)",fmt(Math.max(0,(Number(o[4])||0)-lifted))+" MT"],
      ["Balance Days",fmt(o[8])],["Asking Qty / Day",fmt(o[9])+" MT"],["DO Status",o[10]||"-"],["Asking Trips / Day",fmt(o[11])]
    ];
    const fieldHtml=fields.map(([k,v])=>'<div class="do-full-field"><small>'+esc(k)+'</small><strong>'+esc(v==null||v===""?"-":v)+'</strong></div>').join("");
    const rowHtml=entries.map(l=>{running+=Number(l[5])||0;return '<tr><td>'+dlabel(l[0])+'</td><td>'+esc(l[1])+'</td><td>'+esc(l[2])+'</td><td>'+esc(l[3])+'</td><td>'+fmt(l[4])+'</td><td>'+fmt(l[5])+'</td><td>'+fmt(running)+'</td><td>'+fmt(Math.max(0,(Number(o[4])||0)-running))+'</td></tr>';}).join("");
    $("res").innerHTML=
      '<style>body.day-trips-page{background:#f1f5f9!important;margin:0!important}.dtrips{max-width:1500px!important;min-height:0;max-height:92vh;overflow-y:auto;box-sizing:border-box;border:0;border-radius:16px;margin:2vh auto;padding:clamp(14px,2vw,30px);background:#f1f5f9;color:#18324d;font-family:Arial,sans-serif}.dt-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:8px 0 16px;border-bottom:1px solid #dce6ef}.dt-head h2{margin:0;color:#12385e;font-size:26px}.dt-back{background:#475569!important}.do-full-card{margin:18px 0;background:#fff;border:1px solid #dce6ef;border-radius:14px;padding:18px;box-shadow:0 6px 22px #18324d0d}.do-full-card h3{margin:0 0 14px;color:#12385e;font-size:18px}.do-full-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.do-full-field{background:#f5f8fc;border:1px solid #e2eaf2;border-radius:9px;padding:12px;min-width:0}.do-full-field small{display:block;color:#64748b;font-size:10px;font-weight:800;text-transform:uppercase;margin-bottom:7px}.do-full-field strong{display:block;color:#153b60;font-size:14px;overflow-wrap:anywhere}.dt-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:14px 0}.dt-stat{background:#fff;border:1px solid #e0e8f0;border-radius:10px;padding:13px}.dt-stat small{display:block;color:#64748b;font-size:11px;font-weight:700}.dt-stat strong{display:block;margin-top:6px;font-size:21px;color:#153b60}.dt-table-wrap{overflow:auto;background:#fff;border:1px solid #e0e8f0;border-radius:10px}.dt-table{width:100%;border-collapse:collapse;min-width:850px;font-size:12px}.dt-table th{background:#e8f0f7;color:#425a73;text-align:left;font-size:10px;text-transform:uppercase;padding:11px;white-space:nowrap}.dt-table td{padding:10px 11px;border-top:1px solid #edf1f5;white-space:nowrap}@media(max-width:900px){.do-full-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){.do-full-grid,.dt-stats{grid-template-columns:1fr}.dt-head h2{font-size:21px}}</style>'+
      '<section class="dtrips"><div class="dt-head"><div><h2>Complete DO / SO Details</h2><p>Full DO record with FSA number and date-wise trip / lifting details.</p></div><button class="dt-back" id="dtBack" type="button">← Back to Day Wise Trips</button></div>'+
      '<section class="do-full-card"><h3>DO Information — '+esc(o[0])+'</h3><div class="do-full-grid">'+fieldHtml+'</div></section>'+
      '<div class="dt-stats"><div class="dt-stat"><small>TOTAL TRIPS</small><strong>'+fmt(trips)+'</strong></div><div class="dt-stat"><small>TOTAL LIFTED</small><strong>'+fmt(lifted)+' MT</strong></div><div class="dt-stat"><small>REMAINING BALANCE</small><strong>'+fmt(o[7])+' MT</strong></div></div>'+
      '<section class="do-full-card"><h3>Complete Day-wise Trips & Lifting ('+entries.length+' records)</h3><div class="dt-table-wrap"><table class="dt-table"><thead><tr><th>Date</th><th>DO / SO No.</th><th>Plant / Destination</th><th>Mine</th><th>Trips</th><th>Lifted (MT)</th><th>Cumulative Lifted (MT)</th><th>Balance (MT)</th></tr></thead><tbody>'+
      (rowHtml||'<tr><td colspan="8" class="dt-empty">No day-wise lifting entries found for this DO.</td></tr>')+'</tbody></table></div></section></section>';
    $("dtBack").onclick=()=>{const u=new URL(location.href);u.searchParams.delete("do");location.href=u.pathname+u.search+u.hash;};
  }

  // Delegated click handling survives table re-renders.
  const resRoot=$("res");
  if(resRoot && !resRoot.dataset.dayTripsClickBound){
    resRoot.dataset.dayTripsClickBound="1";
    resRoot.addEventListener("click",ev=>{
      const btn=ev.target.closest("button[data-trip-do]");
      if(!btn || !resRoot.contains(btn)) return;
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();
      selectedDO=btn.getAttribute("data-trip-do") || "";
      renderSelectedPage();
    });
  }

  const observer=new MutationObserver(init);
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
  observer.observe(document.documentElement,{childList:true,subtree:true});
})();