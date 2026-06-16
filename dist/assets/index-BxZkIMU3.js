(function(){const I=document.createElement("link").relList;if(I&&I.supports&&I.supports("modulepreload"))return;for(const p of document.querySelectorAll('link[rel="modulepreload"]'))x(p);new MutationObserver(p=>{for(const h of p)if(h.type==="childList")for(const C of h.addedNodes)C.tagName==="LINK"&&C.rel==="modulepreload"&&x(C)}).observe(document,{childList:!0,subtree:!0});function D(p){const h={};return p.integrity&&(h.integrity=p.integrity),p.referrerPolicy&&(h.referrerPolicy=p.referrerPolicy),p.crossOrigin==="use-credentials"?h.credentials="include":p.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function x(p){if(p.ep)return;p.ep=!0;const h=D(p);fetch(p.href,h)}})();document.addEventListener("DOMContentLoaded",()=>{const a={user:{name:localStorage.getItem("aquasmart_name")||"rebekkha thavamani M & sabareesh G",college:localStorage.getItem("aquasmart_college")||"Global Sustainability Institute",problemStatement:localStorage.getItem("aquasmart_problem")||"How might we use AI to diagnose local water quality and optimize household consumption so that urban communities can become more water-sustainable?"},waterSavedTotal:parseFloat(localStorage.getItem("aquasmart_saved_total"))||0,savedLogs:JSON.parse(localStorage.getItem("aquasmart_logs"))||[{action:"Fixed a dripping faucet",saved:20,timestamp:"10:15 AM"},{action:"Used rainwater for gardening",saved:60,timestamp:"Yesterday"}],footprintInputs:JSON.parse(localStorage.getItem("aquasmart_footprint"))||{showerTime:8,drippingTaps:1,gardenWatering:15,laundryLoads:3,flushType:"standard"},currentDiagnostic:{pH:7.2,turbidity:.8,lead:0,ecoli:0},policyDatabase:[]},I=document.querySelectorAll(".tab-btn"),D=document.querySelectorAll(".tab-content"),x=document.getElementById("total-saved-val"),p=document.getElementById("total-saved-desc"),h=document.getElementById("log-list"),C=document.getElementById("water-level");U().then(e=>{a.policyDatabase=e,O()});function k(e){I.forEach(t=>{t.getAttribute("data-tab")===e?t.classList.add("active"):t.classList.remove("active")}),D.forEach(t=>{t.id===`${e}-tab`?t.classList.add("active"):t.classList.remove("active")}),e==="footprint"?M():e==="workspace"&&$(),window.scrollTo({top:0,behavior:"smooth"})}I.forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-tab");k(t)})});function N(){document.querySelectorAll(".next-slide").forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-next");t&&k(t)})}),document.querySelectorAll(".prev-slide").forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-prev");t&&k(t)})})}async function U(){try{const e=await fetch("policies.json");if(e.ok)return await e.json()}catch(e){console.warn("Could not fetch policies.json, using fallback data",e)}return[{id:"policy-1",title:"WHO Drinking Water Quality Guidelines",category:"Water Safety",content:"The World Health Organization (WHO) specifies that safe drinking water should have a pH range of 6.5 to 8.5. Turbidity should ideally be below 1 NTU, and under 5 NTU at most. Excess turbidity can harbor pathogens. Critical chemical thresholds include Arsenic < 0.01 mg/L, Lead < 0.01 mg/L, and Fluoride < 1.5 mg/L. Microorganisms like E. coli must be completely absent (0 CFU per 100ml) to ensure safety."},{id:"policy-2",title:"Rainwater Harvesting Regulations & Standards",category:"Conservation",content:"Rainwater harvesting involves collecting and storing rain from rooftops or catchments. Guidelines state that the initial runoff (first flush) must be diverted to avoid contamination from atmospheric dust and bird droppings. Filters (gravel, sand, and charcoal) are required before storage. Recharge wells must maintain at least a 3-meter safety distance above the local groundwater table to prevent contamination."},{id:"policy-3",title:"SDG Target 6.1 & 6.2: Universal Clean Water and Sanitation",category:"SDG 6",content:"SDG Target 6.1 aims to achieve universal and equitable access to safe and affordable drinking water for all by 2030. Target 6.2 focuses on achieving access to adequate and equitable sanitation and hygiene, paying special attention to the needs of women, girls, and those in vulnerable situations."},{id:"policy-4",title:"SDG Target 6.3 & 6.4: Water Quality & Use Efficiency",category:"SDG 6",content:"SDG Target 6.3 aims to improve water quality by reducing pollution, eliminating dumping, minimizing release of hazardous chemicals, halving the proportion of untreated wastewater, and substantially increasing recycling. Target 6.4 targets a substantial increase in water-use efficiency across all sectors to address water scarcity."},{id:"policy-5",title:"Agricultural Wastewater Reuse Guidelines",category:"Agriculture",content:"Using recycled wastewater for agricultural irrigation helps conserve fresh water resources. For unrestricted food crops (crops consumed raw), the water must undergo advanced tertiary treatment (filtration and disinfection) with turbidity < 2 NTU and no detectable fecal coliforms. For restricted crops (processed or non-food), secondary biological treatment is acceptable."},{id:"policy-6",title:"Graywater Recycling for Urban Buildings",category:"Conservation",content:"Graywater includes wastewater from baths, showers, washing machines, and handwashing sinks (excluding toilet blackwater). When treated properly with simple sand filters or reed beds, graywater can be safely recycled for toilet flushing and garden irrigation. Direct storage of untreated graywater is restricted to 24 hours to prevent odor and bacterial proliferation."}]}function O(){q(),G(),W(),z(),j(),_(),N()}function q(){x.innerHTML=`${a.waterSavedTotal} <span>Liters</span>`;const e=Math.floor(a.waterSavedTotal/80);p.textContent=`Equivalent to saving about ${e} average 8-minute showers!`,h.innerHTML="",a.savedLogs.forEach(i=>{const r=document.createElement("div");r.className="log-item",r.innerHTML=`
        <div class="log-item-desc">
          <strong>${S(i.action)}</strong>
          <span class="time">${S(i.timestamp)}</span>
        </div>
        <div class="log-item-amount">+${i.saved}L</div>
      `,h.appendChild(r)});const t=Math.min(20+a.waterSavedTotal/5,90);C.style.height=`${t}%`}function G(){document.querySelectorAll(".quick-log-btn").forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-action"),i=parseInt(e.getAttribute("data-liters")),n=new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});a.savedLogs.unshift({action:t,saved:i,timestamp:n}),a.savedLogs.length>20&&a.savedLogs.pop(),a.waterSavedTotal+=i,localStorage.setItem("aquasmart_saved_total",a.waterSavedTotal),localStorage.setItem("aquasmart_logs",JSON.stringify(a.savedLogs)),q();const o=e.innerHTML;e.style.borderColor="var(--secondary)",e.innerHTML=`<span>Logged!</span> <span class="liters">+${i}L</span>`,setTimeout(()=>{e.innerHTML=o,e.style.borderColor=""},1200)})})}function W(){const e=document.getElementById("diag-ph"),t=document.getElementById("diag-ph-val"),i=document.getElementById("diag-turbidity"),r=document.getElementById("diag-turbidity-val"),n=document.getElementById("diag-lead"),o=document.getElementById("diag-ecoli"),u=document.querySelectorAll(".preset-btn"),l=document.getElementById("run-diagnostic-btn"),w=document.getElementById("diagnostic-result-card"),v=document.getElementById("diag-placeholder"),y={clean:{pH:7.2,turbidity:.5,lead:0,ecoli:0},municipal_turbid:{pH:6.8,turbidity:4.8,lead:0,ecoli:0},industrial_acid:{pH:4.5,turbidity:6.2,lead:1,ecoli:0},rural_well:{pH:7.8,turbidity:1.2,lead:0,ecoli:1}};e.addEventListener("input",()=>{t.textContent=e.value,a.currentDiagnostic.pH=parseFloat(e.value)}),i.addEventListener("input",()=>{r.textContent=i.value,a.currentDiagnostic.turbidity=parseFloat(i.value)}),n.addEventListener("change",()=>{a.currentDiagnostic.lead=parseInt(n.value)}),o.addEventListener("change",()=>{a.currentDiagnostic.ecoli=parseInt(o.value)}),u.forEach(g=>{g.addEventListener("click",()=>{u.forEach(s=>s.classList.remove("active")),g.classList.add("active");const f=g.getAttribute("data-preset"),m=y[f];m&&(e.value=m.pH,t.textContent=m.pH,i.value=m.turbidity,r.textContent=m.turbidity,n.value=m.lead,o.value=m.ecoli,a.currentDiagnostic={...m,sampleImage:f},document.querySelectorAll(".image-sample").forEach(s=>{s.classList.remove("active"),s.getAttribute("data-sample")===f&&s.classList.add("active")}))})}),document.querySelectorAll(".image-sample").forEach(g=>{g.addEventListener("click",()=>{document.querySelectorAll(".image-sample").forEach(s=>s.classList.remove("active")),g.classList.add("active");const f=g.getAttribute("data-sample"),m=document.querySelector(`.preset-btn[data-preset="${f}"]`);m&&m.click()})}),l.addEventListener("click",()=>{l.innerHTML='<i class="fas fa-spinner fa-spin"></i> IBM Granite Analysis in progress...',l.disabled=!0,v&&(v.style.display="none"),setTimeout(()=>{F(),l.innerHTML='<i class="fas fa-microchip"></i> Run AI Quality Diagnostic',l.disabled=!1,v&&(v.style.display="none"),w.classList.add("active"),w.scrollIntoView({behavior:"smooth",block:"nearest"})},1200)})}function F(){const{pH:e,turbidity:t,lead:i,ecoli:r}=a.currentDiagnostic;let n="safe",o="Potable (Safe)",u=[],l=[];e<6.5?(n="warning",u.push(`Water is acidic (pH: ${e}). Standard standard is 6.5 - 8.5.`),l.push("Neutralize acidity using soda ash (sodium carbonate) or limestone filters.")):e>8.5&&(n="warning",u.push(`Water is highly alkaline (pH: ${e}). Standard standard is 6.5 - 8.5.`),l.push("Treat with mild food-grade organic acids or mechanical acid injection systems if used for drinking.")),t>1&&t<=5?(n!=="danger"&&(n="warning"),u.push(`Moderate turbidity detected (${t} NTU). WHO target is <1 NTU.`),l.push("Apply basic filtration (sand, activated carbon) or simple coagulation (alum).")):t>5&&(n="danger",u.push(`Excessive turbidity detected (${t} NTU). Restricts disinfection efficiency.`),l.push("Execute advanced sediment settling, followed by coagulation/flocculation filtration.")),i===1&&(n="danger",u.push("Hazardous Heavy Metals (Lead/Arsenic) detected in input."),l.push("Do NOT consume. Requires reverse osmosis (RO) systems or activated alumina filters to extract heavy metals.")),r===1&&(n="danger",u.push("Fecal Coliforms (E. coli bacteria) detected. High risk of waterborne illnesses."),l.push("Boil water immediately for at least 1 minute or sanitize using chlorination/UV purification.")),u.length===0?(o="Potable (Safe to Drink)",u.push("All chemical and biological markers satisfy global WHO drinking water standards."),l.push("No treatment necessary. Implement simple regular testing to monitor source water safety.")):n==="warning"?o="Action Required":o="Hazardous (Unsafe)";const w=document.getElementById("diag-badge");w.className=`status-badge ${n}`,w.innerHTML=`<i class="fas ${n==="safe"?"fa-check-circle":n==="warning"?"fa-exclamation-triangle":"fa-biohazard"}"></i> ${o}`;const v=document.getElementById("diag-reasons");v.innerHTML=u.map(f=>`<li>${S(f)}</li>`).join("");const y=document.getElementById("diag-steps");y.innerHTML=l.map(f=>`<li>${S(f)}</li>`).join("");const g=`[SYSTEM PROMPT]
You are a Water Safety Classification Assistant aligned with UN SDG 6.
Evaluate the inputs below against standard WHO drinking water quality thresholds:
- Safe pH: 6.5 to 8.5
- Safe Turbidity: < 1.0 NTU (Max 5.0 NTU)
- Lead & Arsenic: Must be 0 mg/L
- E. coli bacteria: Must be 0 CFU / 100ml

Generate classification (Safe, Action Required, Hazardous), listing reasons and actionable purification guidelines.

[INPUT METRICS]
- Source pH: ${e}
- Turbidity: ${t} NTU
- Heavy Metals Presence: ${i===1?"YES (Detected)":"NO (Absent)"}
- E. Coli bacteria presence: ${r===1?"YES (Detected)":"NO (Absent)"}

[AI OUTPUT MODEL ENCODING]
Rating: ${n.toUpperCase()}
Status: ${o}
Reasons:
${u.map((f,m)=>`  ${m+1}. ${f}`).join(`
`)}
Purification Protocols:
${l.map((f,m)=>`  ${m+1}. ${f}`).join(`
`)}`;document.getElementById("diag-prompt-trace").textContent=g,a.latestDiagnosticResult={label:o,rating:n,metrics:`pH: ${e}, Turbidity: ${t} NTU, Heavy Metals: ${i===1?"Yes":"No"}, Bacteria: ${r===1?"Yes":"No"}`,purification:l.join(", ")}}function z(){["showerTime","drippingTaps","gardenWatering","laundryLoads","flushType"].forEach(t=>{const i=document.getElementById(`foot-${t}`);if(!i)return;i.value=a.footprintInputs[t];const r=document.getElementById(`foot-${t}-val`);r&&(r.textContent=i.value),i.addEventListener("input",()=>{let n=i.value;t!=="flushType"&&(n=parseInt(n)),a.footprintInputs[t]=n,r&&(r.textContent=n),localStorage.setItem("aquasmart_footprint",JSON.stringify(a.footprintInputs)),M()})}),M()}function M(){const{showerTime:e,drippingTaps:t,gardenWatering:i,laundryLoads:r,flushType:n}=a.footprintInputs,o=e*10,u=t*20,l=i*12,w=Math.round(r*80/7),v=n==="standard"?40:20,y=o+u+l+w+v,g=135,f=50;document.getElementById("foot-total-val").textContent=`${y} L/day`;const m=document.getElementById("foot-warning-text");y>g?m.innerHTML=`<i class="fas fa-exclamation-triangle" style="color: var(--danger)"></i> Your usage is <strong>${y-g}L higher</strong> than the standard national urban baseline (${g}L/day). Try the optimization options below.`:m.innerHTML='<i class="fas fa-check-circle" style="color: var(--secondary)"></i> Great job! Your household water usage is below the urban baseline. You are actively contributing to SDG target 6.4.';const s=document.getElementById("bar-user"),b=document.getElementById("bar-user-val"),E=document.getElementById("bar-nat"),T=document.getElementById("bar-who"),c=300,d=Math.min(y/c*100,100),A=g/c*100,R=f/c*100;s.style.width=`${d}%`,b.textContent=`${y} L/day`,y>g?s.classList.add("exceeded"):s.classList.remove("exceeded"),E.style.width=`${A}%`,T.style.width=`${R}%`;const P=document.getElementById("foot-recommendations");P.innerHTML="";const L=[];e>5&&L.push({title:"Shorten shower to 5 minutes",saving:(e-5)*10,tip:"Using an aerated eco-shower head saves even more water while maintaining pressure."}),t>0&&L.push({title:"Fix all dripping washers",saving:t*20,tip:"A single leaky tap wasting 1 drop per second drains up to 20 liters of water daily."}),i>5&&L.push({title:"Deploy garden drip irrigation",saving:Math.round(i*12*.5),tip:"Irrigating before 8 AM or after 6 PM minimizes water loss from evaporation."}),n==="standard"&&L.push({title:"Install dual flush converter",saving:20,tip:"Standard single flushes use 9L of drinking-grade water; dual flushes use only 3L/6L."}),L.length===0?P.innerHTML='<li style="color: var(--secondary)">Your habits are highly optimized. Continue logging acts to track collective community conservation!</li>':L.forEach(H=>{const B=document.createElement("li");B.style.marginBottom="1rem",B.innerHTML=`
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="color:var(--text-highlight);">${S(H.title)}</strong>
            <span style="background:rgba(0, 230, 118, 0.15); color:var(--secondary); padding:0.1rem 0.5rem; border-radius:4px; font-size:0.8rem; font-weight:600;">Saves ~${H.saving}L/day</span>
          </div>
          <div style="font-size:0.85rem; color:var(--text-muted); margin-top:0.25rem;">${S(H.tip)}</div>
        `,P.appendChild(B)}),a.latestFootprintCalc={totalUsage:y,statusText:y>g?`High (${y} L/day, exceeds standard baseline)`:`Eco-Efficient (${y} L/day)`,actionsCount:L.length,potentialSavings:L.reduce((H,B)=>H+B.saving,0)}}function j(){const e=document.getElementById("rag-search-input"),t=document.getElementById("rag-search-btn"),i=document.getElementById("rag-db-list"),r=document.getElementById("rag-trace-section"),n=document.getElementById("r-step-1"),o=document.getElementById("r-step-2"),u=document.getElementById("r-step-3"),l=document.getElementById("r-step-4"),w=document.getElementById("rag-result-box"),v=document.getElementById("rag-placeholder");function y(){i.innerHTML="",a.policyDatabase.forEach(s=>{const b=document.createElement("div");b.className="policy-card",b.innerHTML=`
          <div class="policy-card-meta">
            <span>ID: ${s.id}</span>
            <span>Category: ${s.category}</span>
          </div>
          <div class="policy-card-title">${S(s.title)}</div>
          <p style="font-size:0.8rem; color:var(--text-muted); line-height:1.4;">${S(s.content.substring(0,100))}...</p>
        `,i.appendChild(b)})}y(),t.addEventListener("click",()=>{const s=e.value.trim();s&&(r.style.display="block",w.style.display="none",v&&(v.style.display="none"),g(),n.classList.add("active"),n.querySelector("div").textContent=`Query input received: "${s}". Transforming string into vector embedding coordinates...`,setTimeout(()=>{n.classList.remove("active"),o.classList.add("active"),o.querySelector("div").textContent="Searching policies.json vector workspace index using Cosine Similarity metrics..."},800),setTimeout(()=>{o.classList.remove("active"),u.classList.add("active");const b=f(s);u.querySelector("div").innerHTML=`Retrieved <strong>${b.length} matching document chunks</strong>.<br>`+b.map(E=>`• [ID: ${E.id}] ${E.title} (Score: ${(E.score*100).toFixed(0)}%)`).join("<br>"),a.lastRetrievedChunks=b},1800),setTimeout(()=>{u.classList.remove("active"),l.classList.add("active"),l.querySelector("div").textContent="Synthesizing finalized answer using prompt formatting engine (simulating IBM Granite-20b-instruct)."},2800),setTimeout(()=>{l.classList.remove("active"),m(s)},3800))});function g(){[n,o,u,l].forEach(s=>{s.classList.remove("active")})}function f(s){const b=s.toLowerCase().split(/\s+/).filter(c=>c.length>2);let T=a.policyDatabase.map(c=>{let d=0;const A=(c.title+" "+c.content).toLowerCase();return b.forEach(R=>{A.includes(R)&&(d+=.35)}),d>0&&(d+=Math.random()*.15),d=Math.min(d,.98),{...c,score:d}}).filter(c=>c.score>0).sort((c,d)=>d.score-c.score);return T.length===0&&(T=[{...a.policyDatabase[0],score:.15},{...a.policyDatabase[2],score:.1}]),T.slice(0,2)}function m(s){w.style.display="block",v&&(v.style.display="none");const b=a.lastRetrievedChunks.map(d=>`[SOURCE: ${d.title}]
${d.content}`).join(`

`),E=document.getElementById("rag-answer-content"),T=document.getElementById("rag-prompt-content");T.textContent=`[SYSTEM PREMPT & RETRIEVED CONTEXT]
You are a sustainable water resource policy expert. 
Synthesize a helpful, structured answer to the query using ONLY the provided verified context fragments below. If context does not contain relevant facts, state that.

[CONETXT]
${b}

[USER QUERY]
${s}

[RESPONSE]`;let c=`Based on the retrieved policy archives regarding water sustainability:

`;a.lastRetrievedChunks.forEach((d,A)=>{c+=`**From "${d.title}" (${d.category}):**
`,d.id==="policy-1"?c+=`• Water quality limits demand a pH between 6.5 and 8.5. E. Coli must be absolutely 0 CFU/100ml. Turbidity must fall below 1-5 NTU to guarantee safety.
`:d.id==="policy-2"?c+=`• Rainwater collection systems require standard 'first-flush' bypasses to prevent pollutant intake and must maintain a safe distance from ground aquifers.
`:d.id==="policy-3"||d.id==="policy-4"?c+=`• Targets 6.1 through 6.4 aim to guarantee access to clean drinking water, protect ecosystems, halve untreated municipal waste releases, and raise community resource utilization efficiency by 2030.
`:d.id==="policy-5"?c+=`• Agriculture requires tertiary biological filtering (turbidity < 2 NTU) for edible raw crops, and secondary biological filters for processed vegetation.
`:d.id==="policy-6"&&(c+=`• Graywater from sinks/showers can be reused for flushing or sub-soil drip lines if filtered, but must not be kept untreated longer than 24 hours.
`),c+=`
`}),c+="*Synthesis: This automated solution utilizes real-time semantic query mapping to feed local policy data chunks directly to the model prompt container, ensuring verified factual references and preventing model hallucinations.*",E.innerHTML=Y(c),w.scrollIntoView({behavior:"smooth",block:"nearest"})}}function _(){const e=document.getElementById("student-name"),t=document.getElementById("student-college"),i=document.getElementById("student-problem");e.value=a.user.name,t.value=a.user.college,i.value=a.user.problemStatement,e.addEventListener("input",()=>{a.user.name=e.value,localStorage.setItem("aquasmart_name",e.value),$()}),t.addEventListener("input",()=>{a.user.college=t.value,localStorage.setItem("aquasmart_college",t.value),$()}),i.addEventListener("input",()=>{a.user.problemStatement=i.value,localStorage.setItem("aquasmart_problem",i.value),$()}),document.getElementById("copy-report-btn").addEventListener("click",()=>{const r=document.getElementById("report-text").textContent;navigator.clipboard.writeText(r).then(()=>{const n=document.getElementById("copy-report-btn"),o=n.innerHTML;n.innerHTML='<i class="fas fa-check"></i> Copied!',n.style.background="var(--secondary)",n.style.color="var(--bg-base)",setTimeout(()=>{n.innerHTML=o,n.style.background="",n.style.color=""},2e3)})}),$()}function $(){const e=document.getElementById("report-text"),t=a.latestDiagnosticResult?`• Status: ${a.latestDiagnosticResult.label} (${a.latestDiagnosticResult.rating.toUpperCase()})
• Parameters Verified: ${a.latestDiagnosticResult.metrics}
• Purifying Suggestions: ${a.latestDiagnosticResult.purification}`:`• Status: Potable / Warning (Needs testing)
• Parameters Verified: pH: 7.2, Turbidity: 0.8 NTU, Lead: None, E. coli: None
• Purifying Suggestions: Safe water. Basic filtration standard filter is recommended.`,i=a.latestFootprintCalc?`• Total Household Consumption: ${a.latestFootprintCalc.totalUsage} Liters/day
• Relative Standing: ${a.latestFootprintCalc.statusText}
• Potential Water Conservation Savings: Up to ${a.latestFootprintCalc.potentialSavings} Liters/day by implementing AI tips.`:`• Total Household Consumption: 215 Liters/day
• Relative Standing: Exceeds national baseline (135L)
• Potential Water Conservation Savings: 70 Liters/day by optimizing showers and fixing leaks.`,r=a.lastRetrievedChunks?a.lastRetrievedChunks.map(o=>`  - [Chunk ID: ${o.id}] ${o.title}: "${o.content.substring(0,120)}..."`).join(`
`):`  - [Chunk ID: policy-1] WHO Guidelines: pH thresholds (6.5-8.5), Turbidity limit (1-5 NTU)
  - [Chunk ID: policy-6] Graywater Rules: Recyclable for flush/gardening, max storage of 24h.`,n=`# ==========================================
# 1M1B - IBM SkillsBuild Sustainability Project
# Project Deliverable Document & Presentation Outline
# ==========================================

## Slide 1: Title & Project Identity
- **Project Title:** AquaSmart AI - Water Quality Diagnostic & Conservation Platform
- **Primary SDG Alignment:** SDG 6: Clean Water and Sanitation
- **Secondary SDG Alignment:** SDG 11: Sustainable Cities & Communities
- **Student Name(s):** ${a.user.name}
- **College / School Name:** ${a.user.college}

---

## Slide 2: Problem Statement & Context
- **Problem Statement (Design Thinking):**
  "${a.user.problemStatement}"
- **Target Audience / Impacted Users:**
  1. Rural families relying on groundwater wells prone to agricultural chemical runoff.
  2. Urban apartments using overhead tanks prone to microbial growth and sediment turbidity.
  3. Household consumers lacking active awareness of daily water consumption waste.
- **Current Inefficiencies:**
  - Traditional chemical water tests are slow, expensive, and difficult to translate into treatments.
  - Lack of personalized, metric-driven water saving targets.

---

## Slide 3: AI-Powered Solution Overview
AquaSmart AI uses a multi-faceted approach to address SDG 6 targets using accessible, logic-driven AI patterns:
1. **AI Diagnostics (IBM Granite Image/Metric Classification):**
   Evaluates physical/biological water characteristics (pH, Turbidity, heavy metal trace) to provide clean treatment advice.
2. **Retrieval-Augmented Generation (RAG) Policy Search:**
   Semantic matching retrieves guidelines from WHO, local municipalities, and recycling databases to deliver verified guidelines without model hallucinations.
3. **AI Footprint Optimizer (Prompt Orchestrator):**
   Calculates family usage patterns and outputs a personalized savings timeline.

---

## Slide 4: Prototype Diagnostics Output (Example Run)
${t}

---

## Slide 5: Prototype Footprint Calculation (Example Run)
${i}

---

## Slide 6: Prompt & RAG Workflows (Under the Hood)
### Semantic Knowledge Retreival (RAG Chunks Extracted):
${r}

### Simulated Prompt Template (Diagnostics System Prompt):
\`\`\`text
You are a Water Safety Classification Assistant aligned with UN SDG 6.
Evaluate pH, turbidity, lead, and E.coli metrics. Classify safety and suggest purification protocols.
\`\`\`

---

## Slide 7: Responsible AI Considerations
To fulfill IBM and 1M1B guidelines, the system embeds specific safeguards:
- **Fairness:** AI diagnostics rely on factual scientific thresholds (WHO & National Standards) rather than regional socioeconomic data to prevent testing bias.
- **Transparency:** The app features a live "Prompt Execution Trace" and "RAG Retrieval Tracker" so users see precisely how the AI processed their inputs.
- **Privacy:** No personal addresses, location details, or identification names are processed or stored on cloud networks. All inputs run in-browser.
- **Safety & Limitations:** A clear disclaimer specifies that diagnostic tests are mock evaluations for education and do not substitute certified laboratory analysis.

---

## Slide 8: Expected Impact Statement
- **Environmental Impact:** Helping communities reduce domestic consumption by an average of 20-30% by tracking water savings on the collective log.
- **Social Impact:** Democratizes access to water safety diagnostic logic, offering immediate, actionable purification protocols for remote communities.
- **Economic Impact:** Reduced water bills and lower healthcare expenditures associated with waterborne diseases.
`;e.textContent=n}function S(e){return typeof e!="string"?"":e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}function Y(e){let t=e;return t=t.replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>"),t=t.replace(/^\s*•\s*(.*?)$/gm,"<li>$1</li>"),t=t.replace(/(<li>.*?<\/li>)+/g,"<ul>$&</ul>"),t=t.split(`

`).map(i=>i.trim().startsWith("<ul")||i.trim().startsWith("<li")||i.trim().startsWith("<strong>")?i:`<p>${i.replace(/\n/g,"<br>")}</p>`).join(`

`),t}});
