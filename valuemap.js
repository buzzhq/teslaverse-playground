// Value map: Tesla (left), joint links (middle), SpaceX incl. xAI (right). Values come from the site's own models at STARTER settings.
// Joint items are LINKS between the two companies; neither model values them separately, so they add no extra value to the shares.
(function(){
const root=document.getElementById("vmApp"); if(!root) return;
const D=window.TV_DATA, M=window.TVModel, B=window.TVBeyond, S=B.BD.sx;
const t=M.run(D.starter).ps, tShares=D.starter.shares, tTot=t.total;
const sm=B.sxModel(S.starter), sSh=S.sharesBn, sTot=sm.total, L=sm.ai.lines;
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const bn=v=>"US$"+v.toFixed(1)+"bn";
const aiOpt=L.agents.ev+L.orbital.ev;
// tag: core = earning today, growth = growing line with revenue, option = unproven / chance-weighted
const TES=[
 {id:"t_cars",name:"Cars",tag:"core",v:t.cars,d:"About "+(D.actuals.deliveries2025/1e6).toFixed(2)+"m cars delivered in 2025. Model: 5% growth for 5 years, then 3%."},
 {id:"t_energy",name:"Energy storage",tag:"core",v:t.energy,d:D.actuals.gwh2025+" GWh of Megapack-type storage in 2025. Model: 12% growth for 5 years, then 6%."},
 {id:"t_cash",name:"Net cash",tag:"core",v:t.cash,d:"Cash and investments minus debt: "+bn((D.actuals.cash-D.actuals.debt)/1000)+" at 30 Sep 2026."},
 {id:"t_fsd",name:"FSD software",tag:"growth",v:t.fsd,d:D.fsd.paidCustomers/1e6+"m paying FSD customers at 30 Sep 2026. Model counts only subscribers above today's base."},
 {id:"t_robotaxi",name:"Robotaxi",tag:"option",v:t.robotaxi,d:"Rides in 8 cities (Tesla, 3 Dec 2026) but no revenue disclosed. Model weights bear 45% / base 40% / bull 15%."},
 {id:"t_optimus",name:"Optimus robots",tag:"option",v:t.optimus,d:"No price, orders or release date. Every number is an assumption."}
];
const SPX=[
 {id:"s_starlink",name:"Starlink",tag:"core",v:sm.parts.starlink/sSh,d:S.subs+"m consumer subscribers, US$"+S.arpu+"/month (Q3 2026). Consumer is "+bn(sm.segV.consumer)+" of the "+bn(sm.parts.starlink)+"; the rest is split in equal thirds as our estimate."},
 {id:"s_launch",name:"Launch (Falcon)",tag:"core",v:sm.parts.launch/sSh,d:"Space segment revenue US$"+(S.launchRevAnn/4).toFixed(2)+"bn in Q3 2026."},
 {id:"s_xai",name:"xAI (Grok, X, compute)",tag:"growth",v:sm.parts.xai/sSh,d:"AI segment revenue US$"+(S.aiRevAnn/4).toFixed(2)+"bn in Q3 2026. Compute rental is the biggest line ("+bn(L.compute.ev)+"); shared training cost subtracts "+bn(-L.shared.ev)+". The line split is our estimate."},
 {id:"s_starship",name:"Starship and other",tag:"option",v:sm.parts.starship/sSh,d:"A chance-weighted bet: "+S.starter.shipP+"% chance of a "+bn(S.starter.shipVal)+" payoff (assumptions)."},
 {id:"s_cash",name:"Net cash",tag:"core",v:sm.netCash/sSh,d:"Cash and securities minus debt: "+bn(sm.netCash)+" at 30 Sep 2026."}
];
TES.forEach(b=>{b.pct=b.v/tTot*100;b.usd=b.v}); SPX.forEach(b=>{b.pct=b.v/(sTot/sSh)*100;b.usd=b.v});
// Joint items: only links with a public source. st = live | ann (announced) | spec (speculative)
const J=[
 {n:1,name:"Grok in Tesla cars",st:"live",t:["t_cars"],s:["s_xai"],d:"Tesla's own support page says you can talk to Grok, built by SpaceXSI, hands-free in the car: navigation, calls, music, climate, plus email and calendar through Connectors and Grok Bot.",src:[["Tesla Support: Grok","https://www.tesla.com/support/grok"]]},
 {n:2,name:"Grok in Optimus",st:"live",t:["t_optimus"],s:["s_xai"],d:"Musk said on X in June 2025 that Optimus V3 'already' uses Grok voice. This is Musk's own statement; we found no Tesla filing on it.",src:[["Teslarati (quoting Musk's X post)","https://www.teslarati.com/elon-musk-confirms-tesla-optimus-v3-uses-grok-voice-ai/"]]},
 {n:3,name:"Tesla Megapacks power xAI's data centres",st:"live",t:["t_energy"],s:["s_xai"],d:"Tesla sold US$430m of energy storage to xAI in 2025 (about 3.4% of its energy revenue) and about US$295m in Q2 2026 alone. Tesla books it as related-party revenue.",src:[["CNBC, 29 Jan 2026 (Tesla 10-K)","https://www.cnbc.com/2026/01/29/tesla-sold-430-million-worth-of-its-megapack-batteries-to-xai-in-2025.html"],["Tesla Q2 2026 10-Q, related parties","https://www.sec.gov/Archives/edgar/data/1318605/000162828026049270/R21.htm"]]},
 {n:4,name:"Tesla owns a small piece of SpaceX",st:"live",t:["t_cash"],s:["s_xai"],d:"On 16 Jan 2026 Tesla agreed to invest about US$2bn in xAI. xAI then merged into SpaceX and Tesla's stake became SpaceX shares (US filings, Mar 2026). Bloomberg says it is under 1%. This stake is not valued in either model.",src:[["Electrek (quotes Tesla's Q4 2025 update)","https://electrek.co/2026/01/28/tesla-invests-2-billion-in-elon-musk-xai-cash-furnace/"],["Sherwood News, 12 Mar 2026","https://sherwood.news/business/how-tesla-quietly-wound-up-owning-a-small-piece-of-spacex/"]]},
 {n:5,name:"Starlink inside Teslas",st:"ann",t:["t_cars","t_robotaxi"],s:["s_starlink"],d:"Tesla showed the first Cybercab with a Starlink dish in Aug 2026. Musk: 'All cars will have Starlink in the future.' Tesla's AI chief says it is for navigation, support and fleet management, not essential to driving.",src:[["TechSpot, 11 Aug 2026","https://www.techspot.com/news/113429-elon-musk-every-future-tesla-have-starlink-starting.html"]]},
 {n:6,name:"Terafab chip factory (Texas)",st:"ann",t:["t_optimus","t_robotaxi"],s:["s_xai","s_starship"],d:"A joint chip plant: US$16.8bn initial investment, in Grimes County. SpaceX says it will make chips for Optimus and Cybercab plus chips for SpaceX's space data centres. Test production is targeted for mid-2027 and a key ASML tool is already delayed (The Information, via Electrek).",src:[["TechCrunch, 6 Aug 2026","https://techcrunch.com/2026/08/06/tesla-and-spacex-will-invest-16-8b-to-start-building-terafab-chip-factory-in-texas/"],["Electrek, 2 Dec 2026","https://electrek.co/2026/12/02/tesla-spacex-terafab-merger-delay-asml-intel/"]]},
 {n:7,name:"Possible Tesla-SpaceX merger",st:"ann",all:true,t:[],s:[],d:"Special committees at both companies are discussing it; Musk called it 'a good idea'. No terms or agreement. Tesla would need a majority of all its shares to approve.",src:[["The Verge, 20 Oct 2026","https://www.theverge.com/science/1014984/spacex-tesla-merger-elon-musk-special-committees"],["Euronews via Yahoo Finance, 22 Oct 2026","https://finance.yahoo.com/markets/stocks/articles/teslas-profit-drops-explores-possible-055300634.html"]]},
 {n:8,name:"Optimus to Mars on Starship",st:"spec",t:["t_optimus"],s:["s_starship"],d:"Musk said in Mar 2025 Starship would carry Optimus to Mars at the end of 2026. By Jan 2026 reporting said progress had stalled, and Musk called a Mars trip this year a 'distraction'. No new date.",src:[["Reuters, 15 Mar 2025","https://www.reuters.com/technology/space/starship-carrying-teslas-bot-set-mars-by-end-2026-elon-musk-2025-03-15/"],["MarketWatch, Jan 2026","https://www.marketwatch.com/story/why-elon-musk-now-says-it-would-be-a-distraction-for-spacex-to-go-to-mars-this-year-932e8f45"]]}
];
const ST={live:["Live","vm-live"],ann:["Announced","vm-ann"],spec:["Speculative","vm-spec"]};
const TAG={core:"Core",growth:"Growth",option:"Option"};
const badgesFor=(id)=>J.filter(j=>j.t.includes(id)||j.s.includes(id)).map(j=>'<span class="vm-n" data-j="'+j.n+'" title="'+esc(j.name)+'">'+j.n+'</span>').join("");
const block=b=>'<div class="vm-b" id="'+b.id+'" data-tag="'+b.tag+'"><div class="vm-bh"><span class="vm-bn">'+esc(b.name)+'</span><span class="vm-tag vm-'+b.tag+'">'+TAG[b.tag]+'</span></div>'+
 '<div class="vm-bar"><i style="width:'+Math.max(2,b.pct).toFixed(1)+'%"></i></div>'+
 '<div class="vm-bv"><b>'+b.pct.toFixed(0)+'%</b> of value <span class="vm-mu">· US$'+b.usd.toFixed(2)+' a share</span></div>'+
 '<div class="vm-bd">'+esc(b.d)+'</div><div class="vm-bj">'+badgesFor(b.id)+'</div></div>';
const stack=arr=>{ const w={core:0,growth:0,option:0}; arr.forEach(b=>w[b.tag]+=b.pct); return w; };
const stackHtml=w=>'<div class="vm-stack">'+["core","growth","option"].map(k=>w[k]>0?'<i class="vm-'+k+'" style="width:'+w[k].toFixed(1)+'%">'+(w[k]>=9?w[k].toFixed(0)+"%":"")+'</i>':"").join("")+'</div><div class="vm-leg"><span class="vm-tag vm-core">Core</span> earning today <span class="vm-tag vm-growth">Growth</span> growing, with revenue <span class="vm-tag vm-option">Option</span> unproven, chance-weighted</div>';
const tw=stack(TES), sw=stack(SPX);
// SpaceX option = Starship/other + xAI agents + orbital (inside the xAI block); shown in takeaways
const sOptPct=(sm.parts.starship+aiOpt)/sTot*100, tOptPct=tw.option;
const joint=j=>'<div class="vm-j" data-j="'+j.n+'"><div class="vm-jh"><span class="vm-n big">'+j.n+'</span><span class="vm-jn">'+esc(j.name)+'</span><span class="vm-st '+ST[j.st][1]+'">'+ST[j.st][0]+'</span></div>'+
 '<div class="vm-jl">'+(j.all?'<span class="vm-lk">Both whole companies</span>':j.t.map(id=>'<span class="vm-lk t">'+esc(TES.find(b=>b.id===id).name)+'</span>').join("")+'<span class="vm-arr">⇄</span>'+j.s.map(id=>'<span class="vm-lk s">'+esc(SPX.find(b=>b.id===id).name)+'</span>').join(""))+'</div>'+
 '<div class="vm-jd">'+esc(j.d)+'</div><div class="vm-src">'+j.src.map(s=>'<a href="'+s[1]+'" target="_blank" rel="noopener">'+esc(s[0])+'</a>').join("")+'</div></div>';
const tesTot=(tTot).toFixed(2), spxPs=(sTot/sSh).toFixed(2);
const meg=430/12771*100;
root.innerHTML=
 '<p class="gi">Two separate companies, one chief executive. Left: what Tesla is worth in our model. Right: what SpaceX (with xAI) is worth. Middle: the real links between them, each with a source. Numbers are the site\'s <b>starter settings</b>, so moving sliders on other tabs does not change this map.</p>'+
 '<div class="vm-grid">'+
 '<div class="vm-z vm-tz"><h3>Tesla <span class="vm-zv">US$'+tesTot+' a share</span></h3>'+stackHtml(tw)+TES.map(block).join("")+'</div>'+
 '<div class="vm-z vm-jz"><h3>Joint links <span class="vm-zv">'+J.length+' sourced</span></h3><p class="note vm-jnote">Tap a link to light up the blocks it touches. These are links, not extra value: neither model values them separately.</p>'+J.map(joint).join("")+'</div>'+
 '<div class="vm-z vm-sz"><h3>SpaceX incl. xAI <span class="vm-zv">US$'+spxPs+' a share</span></h3>'+stackHtml(sw)+SPX.map(block).join("")+'</div>'+
 '</div>'+
 '<div class="takeaways"><b>What this shows</b><ul>'+
 '<li><b>Most of the value is not joint.</b> Only one live link is a real cash flow: Tesla sold US$430m of storage to xAI in 2025, about '+meg.toFixed(1)+'% of its energy revenue (Tesla\'s 10-K, via CNBC). Everything in the model is valued on its own side.</li>'+
 '<li><b>The bigger links sit in the bets.</b> Terafab chips, Starlink in cars and Mars all feed the unproven blocks: Tesla\'s Robotaxi and Optimus are '+tOptPct.toFixed(0)+'% of its value, and SpaceX\'s Starship and other bets (plus xAI agents and orbital) are about '+sOptPct.toFixed(0)+'% of its value. If those links slip, as Terafab already has, the bets look weaker.</li>'+
 '<li><b>A merger would redraw the map.</b> Talks are confirmed but there is no deal. If it happened, the left and right columns would become one company and the middle would turn into inside-company projects.</li></ul></div>'+
 '<p class="note">Estimates: the xAI line split, Starlink segment split, Starship payoff and all robotaxi, Optimus and FSD values are model assumptions, not company figures. Tags (Core, Growth, Option) are our own judgement. Tesla\'s stake in SpaceX is not in either model.</p>';
// tap a joint link to highlight its blocks
root.addEventListener("click",e=>{ const j=e.target.closest(".vm-j,.vm-n[data-j]"); if(!j||e.target.closest("a")) return; const n=+j.dataset.j; const it=J.find(x=>x.n===n);
 const was=root.classList.contains("vm-hl")&&root.dataset.sel==String(n);
 root.querySelectorAll(".vm-b,.vm-j").forEach(x=>x.classList.remove("hl"));
 if(was){ root.classList.remove("vm-hl"); delete root.dataset.sel; return; }
 root.classList.add("vm-hl"); root.dataset.sel=String(n);
 it.t.concat(it.s).forEach(id=>document.getElementById(id).classList.add("hl")); root.querySelector('.vm-j[data-j="'+n+'"]').classList.add("hl"); });
window.TVValueMap={TES,SPX,J,tTot,sTot};
})();
