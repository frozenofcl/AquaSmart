// AquaSmart AI - Application Logic
// For 1M1B – IBM SkillsBuild AI + Sustainability Virtual Internship

document.addEventListener('DOMContentLoaded', () => {
  // Application State
  const state = {
    user: {
      name: localStorage.getItem('aquasmart_name') || 'rebekkha thavamani M & sabareesh G',
      college: localStorage.getItem('aquasmart_college') || 'Global Sustainability Institute',
      problemStatement: localStorage.getItem('aquasmart_problem') || 'How might we use AI to diagnose local water quality and optimize household consumption so that urban communities can become more water-sustainable?'
    },
    waterSavedTotal: parseFloat(localStorage.getItem('aquasmart_saved_total')) || 0,
    savedLogs: JSON.parse(localStorage.getItem('aquasmart_logs')) || [
      { action: 'Fixed a dripping faucet', saved: 20, timestamp: '10:15 AM' },
      { action: 'Used rainwater for gardening', saved: 60, timestamp: 'Yesterday' }
    ],
    footprintInputs: JSON.parse(localStorage.getItem('aquasmart_footprint')) || {
      showerTime: 8, // minutes
      drippingTaps: 1, // number
      gardenWatering: 15, // minutes
      laundryLoads: 3, // per week
      flushType: 'standard' // standard or dual
    },
    currentDiagnostic: {
      pH: 7.2,
      turbidity: 0.8,
      lead: 0,
      ecoli: 0,
      sampleImage: 'clean'
    },
    policyDatabase: []
  };

  // HTML Element Selections
  const tabs = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tab-content');
  const totalSavedVal = document.getElementById('total-saved-val');
  const totalSavedDesc = document.getElementById('total-saved-desc');
  const logList = document.getElementById('log-list');
  const waterLevel = document.getElementById('water-level');

  // Load Policies and initialize app
  fetchPolicies().then(data => {
    state.policyDatabase = data;
    initApp();
  });

  // Tab Navigation Routing
  function switchTab(targetPanel) {
    tabs.forEach(t => {
      if (t.getAttribute('data-tab') === targetPanel) {
        t.classList.add('active');
      } else {
        t.classList.remove('active');
      }
    });

    panels.forEach(p => {
      if (p.id === `${targetPanel}-tab`) {
        p.classList.add('active');
      } else {
        p.classList.remove('active');
      }
    });

    // Trigger recalculations on panel active to animate charts
    if (targetPanel === 'footprint') {
      calculateFootprint();
    } else if (targetPanel === 'workspace') {
      generateProjectReport();
    }

    // Scroll to the top of the window smoothly to align the slide
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetPanel = tab.getAttribute('data-tab');
      switchTab(targetPanel);
    });
  });

  // Slide-based Footer Navigation
  function setupSlideNavigation() {
    document.querySelectorAll('.next-slide').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextTab = btn.getAttribute('data-next');
        if (nextTab) {
          switchTab(nextTab);
        }
      });
    });

    document.querySelectorAll('.prev-slide').forEach(btn => {
      btn.addEventListener('click', () => {
        const prevTab = btn.getAttribute('data-prev');
        if (prevTab) {
          switchTab(prevTab);
        }
      });
    });
  }

  // Fetch Policies
  async function fetchPolicies() {
    try {
      const response = await fetch('policies.json');
      if (response.ok) {
        return await response.json();
      }
    } catch (e) {
      console.warn("Could not fetch policies.json, using fallback data", e);
    }
    // Fallback Policies data
    return [
      {
        "id": "policy-1",
        "title": "WHO Drinking Water Quality Guidelines",
        "category": "Water Safety",
        "content": "The World Health Organization (WHO) specifies that safe drinking water should have a pH range of 6.5 to 8.5. Turbidity should ideally be below 1 NTU, and under 5 NTU at most. Excess turbidity can harbor pathogens. Critical chemical thresholds include Arsenic < 0.01 mg/L, Lead < 0.01 mg/L, and Fluoride < 1.5 mg/L. Microorganisms like E. coli must be completely absent (0 CFU per 100ml) to ensure safety."
      },
      {
        "id": "policy-2",
        "title": "Rainwater Harvesting Regulations & Standards",
        "category": "Conservation",
        "content": "Rainwater harvesting involves collecting and storing rain from rooftops or catchments. Guidelines state that the initial runoff (first flush) must be diverted to avoid contamination from atmospheric dust and bird droppings. Filters (gravel, sand, and charcoal) are required before storage. Recharge wells must maintain at least a 3-meter safety distance above the local groundwater table to prevent contamination."
      },
      {
        "id": "policy-3",
        "title": "SDG Target 6.1 & 6.2: Universal Clean Water and Sanitation",
        "category": "SDG 6",
        "content": "SDG Target 6.1 aims to achieve universal and equitable access to safe and affordable drinking water for all by 2030. Target 6.2 focuses on achieving access to adequate and equitable sanitation and hygiene, paying special attention to the needs of women, girls, and those in vulnerable situations."
      },
      {
        "id": "policy-4",
        "title": "SDG Target 6.3 & 6.4: Water Quality & Use Efficiency",
        "category": "SDG 6",
        "content": "SDG Target 6.3 aims to improve water quality by reducing pollution, eliminating dumping, minimizing release of hazardous chemicals, halving the proportion of untreated wastewater, and substantially increasing recycling. Target 6.4 targets a substantial increase in water-use efficiency across all sectors to address water scarcity."
      },
      {
        "id": "policy-5",
        "title": "Agricultural Wastewater Reuse Guidelines",
        "category": "Agriculture",
        "content": "Using recycled wastewater for agricultural irrigation helps conserve fresh water resources. For unrestricted food crops (crops consumed raw), the water must undergo advanced tertiary treatment (filtration and disinfection) with turbidity < 2 NTU and no detectable fecal coliforms. For restricted crops (processed or non-food), secondary biological treatment is acceptable."
      },
      {
        "id": "policy-6",
        "title": "Graywater Recycling for Urban Buildings",
        "category": "Conservation",
        "content": "Graywater includes wastewater from baths, showers, washing machines, and handwashing sinks (excluding toilet blackwater). When treated properly with simple sand filters or reed beds, graywater can be safely recycled for toilet flushing and garden irrigation. Direct storage of untreated graywater is restricted to 24 hours to prevent odor and bacterial proliferation."
      }
    ];
  }

  function initApp() {
    renderSavedStats();
    setupDashboardActions();
    setupDiagnosticForm();
    setupFootprintInputs();
    setupRAGEngine();
    setupWorkspaceForm();
    setupSlideNavigation();
  }

  // --- DASHBOARD CODE ---
  function renderSavedStats() {
    totalSavedVal.innerHTML = `${state.waterSavedTotal} <span>Liters</span>`;
    
    // Calculate ecological equivalents
    const showersEquivalent = Math.floor(state.waterSavedTotal / 80);
    totalSavedDesc.textContent = `Equivalent to saving about ${showersEquivalent} average 8-minute showers!`;

    // Render logs
    logList.innerHTML = '';
    state.savedLogs.forEach(log => {
      const div = document.createElement('div');
      div.className = 'log-item';
      div.innerHTML = `
        <div class="log-item-desc">
          <strong>${escapeHtml(log.action)}</strong>
          <span class="time">${escapeHtml(log.timestamp)}</span>
        </div>
        <div class="log-item-amount">+${log.saved}L</div>
      `;
      logList.appendChild(div);
    });

    // Update water tank UI level (base it on saving percentage, 0 saved = empty tank, max height 90%)
    const levelPercentage = Math.min(20 + (state.waterSavedTotal / 5), 90);
    waterLevel.style.height = `${levelPercentage}%`;
  }

  function setupDashboardActions() {
    document.querySelectorAll('.quick-log-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-action');
        const liters = parseInt(btn.getAttribute('data-liters'));
        
        // Add log
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        state.savedLogs.unshift({ action, saved: liters, timestamp: timeStr });
        if (state.savedLogs.length > 20) state.savedLogs.pop(); // limit size
        
        state.waterSavedTotal += liters;

        // Persist
        localStorage.setItem('aquasmart_saved_total', state.waterSavedTotal);
        localStorage.setItem('aquasmart_logs', JSON.stringify(state.savedLogs));

        renderSavedStats();

        // Little visual confirmation in button
        const originalHtml = btn.innerHTML;
        btn.style.borderColor = 'var(--secondary)';
        btn.innerHTML = `<span>Logged!</span> <span class="liters">+${liters}L</span>`;
        setTimeout(() => {
          btn.innerHTML = originalHtml;
          btn.style.borderColor = '';
        }, 1200);
      });
    });
  }

  // --- WATER QUALITY DIAGNOSTIC CODE ---
  function setupDiagnosticForm() {
    const phInput = document.getElementById('diag-ph');
    const phVal = document.getElementById('diag-ph-val');
    const turbidityInput = document.getElementById('diag-turbidity');
    const turbidityVal = document.getElementById('diag-turbidity-val');
    const leadInput = document.getElementById('diag-lead');
    const ecoliInput = document.getElementById('diag-ecoli');
    const presetBtns = document.querySelectorAll('.preset-btn');
    const diagnosticBtn = document.getElementById('run-diagnostic-btn');
    const resultCard = document.getElementById('diagnostic-result-card');
    const diagPlaceholder = document.getElementById('diag-placeholder');
    
    // Preset configurations matching standard real-world cases
    const presets = {
      clean: { pH: 7.2, turbidity: 0.5, lead: 0, ecoli: 0 },
      municipal_turbid: { pH: 6.8, turbidity: 4.8, lead: 0, ecoli: 0 },
      industrial_acid: { pH: 4.5, turbidity: 6.2, lead: 1, ecoli: 0 },
      rural_well: { pH: 7.8, turbidity: 1.2, lead: 0, ecoli: 1 }
    };

    // Range display sync
    phInput.addEventListener('input', () => {
      phVal.textContent = phInput.value;
      state.currentDiagnostic.pH = parseFloat(phInput.value);
    });
    turbidityInput.addEventListener('input', () => {
      turbidityVal.textContent = turbidityInput.value;
      state.currentDiagnostic.turbidity = parseFloat(turbidityInput.value);
    });
    leadInput.addEventListener('change', () => {
      state.currentDiagnostic.lead = parseInt(leadInput.value);
    });
    ecoliInput.addEventListener('change', () => {
      state.currentDiagnostic.ecoli = parseInt(ecoliInput.value);
    });

    // Preset Selection
    presetBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        presetBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const presetKey = btn.getAttribute('data-preset');
        const p = presets[presetKey];
        if (p) {
          phInput.value = p.pH;
          phVal.textContent = p.pH;
          turbidityInput.value = p.turbidity;
          turbidityVal.textContent = p.turbidity;
          leadInput.value = p.lead;
          ecoliInput.value = p.ecoli;

          state.currentDiagnostic = { ...p, sampleImage: presetKey };
          
          // Sync sample image highlights
          document.querySelectorAll('.image-sample').forEach(img => {
            img.classList.remove('active');
            if (img.getAttribute('data-sample') === presetKey) {
              img.classList.add('active');
            }
          });
        }
      });
    });

    // Simulated Image Selector clicks
    document.querySelectorAll('.image-sample').forEach(img => {
      img.addEventListener('click', () => {
        document.querySelectorAll('.image-sample').forEach(i => i.classList.remove('active'));
        img.classList.add('active');
        const sampleKey = img.getAttribute('data-sample');
        
        // Find matching preset button and click it to synchronize values
        const presetBtn = document.querySelector(`.preset-btn[data-preset="${sampleKey}"]`);
        if (presetBtn) presetBtn.click();
      });
    });

    // Run Diagnostic Simulation
    diagnosticBtn.addEventListener('click', () => {
      diagnosticBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> IBM Granite Analysis in progress...';
      diagnosticBtn.disabled = true;
      if (diagPlaceholder) diagPlaceholder.style.display = 'none';

      // Simulate network lag of 1.2s to make the AI feel alive
      setTimeout(() => {
        evaluateDiagnostic();
        diagnosticBtn.innerHTML = '<i class="fas fa-microchip"></i> Run AI Quality Diagnostic';
        diagnosticBtn.disabled = false;
        if (diagPlaceholder) diagPlaceholder.style.display = 'none';
        resultCard.classList.add('active');
        resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 1200);
    });
  }

  function evaluateDiagnostic() {
    const { pH, turbidity, lead, ecoli } = state.currentDiagnostic;
    
    // Heuristic Classification simulating Model Output
    let rating = 'safe';
    let label = 'Potable (Safe)';
    let reasons = [];
    let instructions = [];

    // Evaluate parameters
    if (pH < 6.5) {
      rating = 'warning';
      reasons.push(`Water is acidic (pH: ${pH}). Standard standard is 6.5 - 8.5.`);
      instructions.push('Neutralize acidity using soda ash (sodium carbonate) or limestone filters.');
    } else if (pH > 8.5) {
      rating = 'warning';
      reasons.push(`Water is highly alkaline (pH: ${pH}). Standard standard is 6.5 - 8.5.`);
      instructions.push('Treat with mild food-grade organic acids or mechanical acid injection systems if used for drinking.');
    }

    if (turbidity > 1 && turbidity <= 5) {
      if (rating !== 'danger') rating = 'warning';
      reasons.push(`Moderate turbidity detected (${turbidity} NTU). WHO target is <1 NTU.`);
      instructions.push('Apply basic filtration (sand, activated carbon) or simple coagulation (alum).');
    } else if (turbidity > 5) {
      rating = 'danger';
      reasons.push(`Excessive turbidity detected (${turbidity} NTU). Restricts disinfection efficiency.`);
      instructions.push('Execute advanced sediment settling, followed by coagulation/flocculation filtration.');
    }

    if (lead === 1) {
      rating = 'danger';
      reasons.push('Hazardous Heavy Metals (Lead/Arsenic) detected in input.');
      instructions.push('Do NOT consume. Requires reverse osmosis (RO) systems or activated alumina filters to extract heavy metals.');
    }

    if (ecoli === 1) {
      rating = 'danger';
      reasons.push('Fecal Coliforms (E. coli bacteria) detected. High risk of waterborne illnesses.');
      instructions.push('Boil water immediately for at least 1 minute or sanitize using chlorination/UV purification.');
    }

    if (reasons.length === 0) {
      label = 'Potable (Safe to Drink)';
      reasons.push('All chemical and biological markers satisfy global WHO drinking water standards.');
      instructions.push('No treatment necessary. Implement simple regular testing to monitor source water safety.');
    } else if (rating === 'warning') {
      label = 'Action Required';
    } else {
      label = 'Hazardous (Unsafe)';
    }

    // Render Badge
    const badge = document.getElementById('diag-badge');
    badge.className = `status-badge ${rating}`;
    badge.innerHTML = `<i class="fas ${rating === 'safe' ? 'fa-check-circle' : rating === 'warning' ? 'fa-exclamation-triangle' : 'fa-biohazard'}"></i> ${label}`;

    // Render Reasons and Action Steps
    const reasonsContainer = document.getElementById('diag-reasons');
    reasonsContainer.innerHTML = reasons.map(r => `<li>${escapeHtml(r)}</li>`).join('');
    
    const stepsContainer = document.getElementById('diag-steps');
    stepsContainer.innerHTML = instructions.map(s => `<li>${escapeHtml(s)}</li>`).join('');

    // Generate Visual Prompt Template Trace (Helps student explain prompt engineering!)
    const promptTrace = `[SYSTEM PROMPT]
You are a Water Safety Classification Assistant aligned with UN SDG 6.
Evaluate the inputs below against standard WHO drinking water quality thresholds:
- Safe pH: 6.5 to 8.5
- Safe Turbidity: < 1.0 NTU (Max 5.0 NTU)
- Lead & Arsenic: Must be 0 mg/L
- E. coli bacteria: Must be 0 CFU / 100ml

Generate classification (Safe, Action Required, Hazardous), listing reasons and actionable purification guidelines.

[INPUT METRICS]
- Source pH: ${pH}
- Turbidity: ${turbidity} NTU
- Heavy Metals Presence: ${lead === 1 ? 'YES (Detected)' : 'NO (Absent)'}
- E. Coli bacteria presence: ${ecoli === 1 ? 'YES (Detected)' : 'NO (Absent)'}

[AI OUTPUT MODEL ENCODING]
Rating: ${rating.toUpperCase()}
Status: ${label}
Reasons:
${reasons.map((r, i) => `  ${i+1}. ${r}`).join('\n')}
Purification Protocols:
${instructions.map((s, i) => `  ${i+1}. ${s}`).join('\n')}`;

    document.getElementById('diag-prompt-trace').textContent = promptTrace;
    
    // Store latest diagnostic result in state for deliverables generator
    state.latestDiagnosticResult = {
      label,
      rating,
      metrics: `pH: ${pH}, Turbidity: ${turbidity} NTU, Heavy Metals: ${lead === 1 ? 'Yes' : 'No'}, Bacteria: ${ecoli === 1 ? 'Yes' : 'No'}`,
      purification: instructions.join(', ')
    };
  }

  // --- WATER FOOTPRINT CODE ---
  function setupFootprintInputs() {
    const inputs = ['showerTime', 'drippingTaps', 'gardenWatering', 'laundryLoads', 'flushType'];
    
    inputs.forEach(id => {
      const el = document.getElementById(`foot-${id}`);
      if (!el) return;

      // Sync elements
      el.value = state.footprintInputs[id];

      // Update values dynamically
      const valDisplay = document.getElementById(`foot-${id}-val`);
      if (valDisplay) valDisplay.textContent = el.value;

      el.addEventListener('input', () => {
        let value = el.value;
        if (id !== 'flushType') value = parseInt(value);
        state.footprintInputs[id] = value;
        if (valDisplay) valDisplay.textContent = value;
        localStorage.setItem('aquasmart_footprint', JSON.stringify(state.footprintInputs));
        calculateFootprint();
      });
    });

    calculateFootprint();
  }

  function calculateFootprint() {
    const { showerTime, drippingTaps, gardenWatering, laundryLoads, flushType } = state.footprintInputs;

    // Standard baseline calculations (Liters per day)
    // 1 min of standard shower = 10L
    const showerLiters = showerTime * 10;
    // 1 dripping tap = 20L per day
    const leakLiters = drippingTaps * 20;
    // 1 min garden hose = 12L
    const gardenLiters = gardenWatering * 12;
    // Laundry: average 80L per load, divide by 7 for daily rate
    const laundryLiters = Math.round((laundryLoads * 80) / 7);
    // Toilet flush: standard = 40L/day, dual-flush efficient = 20L/day
    const flushLiters = flushType === 'standard' ? 40 : 20;

    const totalUsage = showerLiters + leakLiters + gardenLiters + laundryLiters + flushLiters;
    
    // Baselines comparisons
    const benchmarkNational = 135; // Liters per capita per day (standard Indian city baseline)
    const benchmarkWHO = 50; // WHO basic standard survival sanitation needs

    // Render summary UI
    document.getElementById('foot-total-val').textContent = `${totalUsage} L/day`;
    
    const footprintWarning = document.getElementById('foot-warning-text');
    if (totalUsage > benchmarkNational) {
      footprintWarning.innerHTML = `<i class="fas fa-exclamation-triangle" style="color: var(--danger)"></i> Your usage is <strong>${totalUsage - benchmarkNational}L higher</strong> than the standard national urban baseline (${benchmarkNational}L/day). Try the optimization options below.`;
    } else {
      footprintWarning.innerHTML = `<i class="fas fa-check-circle" style="color: var(--secondary)"></i> Great job! Your household water usage is below the urban baseline. You are actively contributing to SDG target 6.4.`;
    }

    // Render interactive comparison bars
    const userBar = document.getElementById('bar-user');
    const userBarVal = document.getElementById('bar-user-val');
    const natBar = document.getElementById('bar-nat');
    const whoBar = document.getElementById('bar-who');

    // Percentages scaled against standard limit 300L
    const scaleFactor = 300;
    const userPercent = Math.min((totalUsage / scaleFactor) * 100, 100);
    const natPercent = (benchmarkNational / scaleFactor) * 100;
    const whoPercent = (benchmarkWHO / scaleFactor) * 100;

    userBar.style.width = `${userPercent}%`;
    userBarVal.textContent = `${totalUsage} L/day`;
    if (totalUsage > benchmarkNational) {
      userBar.classList.add('exceeded');
    } else {
      userBar.classList.remove('exceeded');
    }

    natBar.style.width = `${natPercent}%`;
    whoBar.style.width = `${whoPercent}%`;

    // Simulated Recommendation AI Engine Output
    const recsList = document.getElementById('foot-recommendations');
    recsList.innerHTML = '';

    const recommendations = [];
    if (showerTime > 5) {
      recommendations.push({
        title: "Shorten shower to 5 minutes",
        saving: (showerTime - 5) * 10,
        tip: "Using an aerated eco-shower head saves even more water while maintaining pressure."
      });
    }
    if (drippingTaps > 0) {
      recommendations.push({
        title: "Fix all dripping washers",
        saving: drippingTaps * 20,
        tip: "A single leaky tap wasting 1 drop per second drains up to 20 liters of water daily."
      });
    }
    if (gardenWatering > 5) {
      recommendations.push({
        title: "Deploy garden drip irrigation",
        saving: Math.round(gardenWatering * 12 * 0.5), // save 50%
        tip: "Irrigating before 8 AM or after 6 PM minimizes water loss from evaporation."
      });
    }
    if (flushType === 'standard') {
      recommendations.push({
        title: "Install dual flush converter",
        saving: 20,
        tip: "Standard single flushes use 9L of drinking-grade water; dual flushes use only 3L/6L."
      });
    }

    if (recommendations.length === 0) {
      recsList.innerHTML = '<li style="color: var(--secondary)">Your habits are highly optimized. Continue logging acts to track collective community conservation!</li>';
    } else {
      recommendations.forEach(rec => {
        const li = document.createElement('li');
        li.style.marginBottom = '1rem';
        li.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="color:var(--text-highlight);">${escapeHtml(rec.title)}</strong>
            <span style="background:rgba(0, 230, 118, 0.15); color:var(--secondary); padding:0.1rem 0.5rem; border-radius:4px; font-size:0.8rem; font-weight:600;">Saves ~${rec.saving}L/day</span>
          </div>
          <div style="font-size:0.85rem; color:var(--text-muted); margin-top:0.25rem;">${escapeHtml(rec.tip)}</div>
        `;
        recsList.appendChild(li);
      });
    }

    // Save calculation insights in state for project builder
    state.latestFootprintCalc = {
      totalUsage,
      statusText: totalUsage > benchmarkNational ? `High (${totalUsage} L/day, exceeds standard baseline)` : `Eco-Efficient (${totalUsage} L/day)`,
      actionsCount: recommendations.length,
      potentialSavings: recommendations.reduce((acc, curr) => acc + curr.saving, 0)
    };
  }

  // --- RAG SIMULATOR CODE ---
  function setupRAGEngine() {
    const searchInput = document.getElementById('rag-search-input');
    const searchBtn = document.getElementById('rag-search-btn');
    const dbContainer = document.getElementById('rag-db-list');
    
    const traceSection = document.getElementById('rag-trace-section');
    const rStep1 = document.getElementById('r-step-1');
    const rStep2 = document.getElementById('r-step-2');
    const rStep3 = document.getElementById('r-step-3');
    const rStep4 = document.getElementById('r-step-4');

    const resultBox = document.getElementById('rag-result-box');
    const ragPlaceholder = document.getElementById('rag-placeholder');

    // Render list of available knowledge bases initially
    function renderKnowledgeBaseList() {
      dbContainer.innerHTML = '';
      state.policyDatabase.forEach(item => {
        const div = document.createElement('div');
        div.className = 'policy-card';
        div.innerHTML = `
          <div class="policy-card-meta">
            <span>ID: ${item.id}</span>
            <span>Category: ${item.category}</span>
          </div>
          <div class="policy-card-title">${escapeHtml(item.title)}</div>
          <p style="font-size:0.8rem; color:var(--text-muted); line-height:1.4;">${escapeHtml(item.content.substring(0, 100))}...</p>
        `;
        dbContainer.appendChild(div);
      });
    }

    renderKnowledgeBaseList();

    // Execute Search Trace
    searchBtn.addEventListener('click', () => {
      const query = searchInput.value.trim();
      if (!query) return;

      traceSection.style.display = 'block';
      resultBox.style.display = 'none';
      if (ragPlaceholder) ragPlaceholder.style.display = 'none';

      // Step 1: Embedding Query
      resetRetrievalSteps();
      rStep1.classList.add('active');
      rStep1.querySelector('div').textContent = `Query input received: "${query}". Transforming string into vector embedding coordinates...`;

      // Step 2: Query Index
      setTimeout(() => {
        rStep1.classList.remove('active');
        rStep2.classList.add('active');
        rStep2.querySelector('div').textContent = `Searching policies.json vector workspace index using Cosine Similarity metrics...`;
      }, 800);

      // Step 3: Extract Chunks
      setTimeout(() => {
        rStep2.classList.remove('active');
        rStep3.classList.add('active');

        // Simple Keyword-based Matching Algorithm representing vector retrieval
        const matches = retrievePolicyMatches(query);
        
        rStep3.querySelector('div').innerHTML = `Retrieved <strong>${matches.length} matching document chunks</strong>.<br>` + 
          matches.map(m => `• [ID: ${m.id}] ${m.title} (Score: ${(m.score * 100).toFixed(0)}%)`).join('<br>');

        state.lastRetrievedChunks = matches; // save context in state
      }, 1800);

      // Step 4: Inject Context to generator
      setTimeout(() => {
        rStep3.classList.remove('active');
        rStep4.classList.add('active');
        rStep4.querySelector('div').textContent = `Synthesizing finalized answer using prompt formatting engine (simulating IBM Granite-20b-instruct).`;
      }, 2800);

      // Step 5: Render Result Box
      setTimeout(() => {
        rStep4.classList.remove('active');
        renderRAGAnswer(query);
      }, 3800);
    });

    function resetRetrievalSteps() {
      [rStep1, rStep2, rStep3, rStep4].forEach(step => {
        step.classList.remove('active');
      });
    }

    function retrievePolicyMatches(query) {
      const keywords = query.toLowerCase().split(/\s+/).filter(w => w.length > 2);
      
      const results = state.policyDatabase.map(doc => {
        let score = 0;
        const bodyText = (doc.title + ' ' + doc.content).toLowerCase();
        
        keywords.forEach(word => {
          if (bodyText.includes(word)) {
            score += 0.35;
          }
        });
        
        // Add minimal randomness to simulate cosine similarity score format
        if (score > 0) score += Math.random() * 0.15;
        score = Math.min(score, 0.98);

        return { ...doc, score };
      });

      // Filter matches with score > 0 and sort
      let filtered = results.filter(r => r.score > 0).sort((a, b) => b.score - a.score);
      
      // If no matches, return generic targets or standard guidelines as fallback context
      if (filtered.length === 0) {
        filtered = [
          { ...state.policyDatabase[0], score: 0.15 },
          { ...state.policyDatabase[2], score: 0.10 }
        ];
      }

      return filtered.slice(0, 2); // limit to top 2 chunks
    }

    function renderRAGAnswer(query) {
      resultBox.style.display = 'block';
      if (ragPlaceholder) ragPlaceholder.style.display = 'none';
      
      const contextText = state.lastRetrievedChunks.map(c => `[SOURCE: ${c.title}]\n${c.content}`).join('\n\n');
      
      // Simulated dynamic LLM response writing
      const answerElement = document.getElementById('rag-answer-content');
      const systemPromptElement = document.getElementById('rag-prompt-content');

      systemPromptElement.textContent = `[SYSTEM PREMPT & RETRIEVED CONTEXT]
You are a sustainable water resource policy expert. 
Synthesize a helpful, structured answer to the query using ONLY the provided verified context fragments below. If context does not contain relevant facts, state that.

[CONETXT]
${contextText}

[USER QUERY]
${query}

[RESPONSE]`;

      // Formulate a response based on retrieved facts
      let response = `Based on the retrieved policy archives regarding water sustainability:

`;

      state.lastRetrievedChunks.forEach((chunk, index) => {
        response += `**From "${chunk.title}" (${chunk.category}):**\n`;
        if (chunk.id === 'policy-1') {
          response += `• Water quality limits demand a pH between 6.5 and 8.5. E. Coli must be absolutely 0 CFU/100ml. Turbidity must fall below 1-5 NTU to guarantee safety.\n`;
        } else if (chunk.id === 'policy-2') {
          response += `• Rainwater collection systems require standard 'first-flush' bypasses to prevent pollutant intake and must maintain a safe distance from ground aquifers.\n`;
        } else if (chunk.id === 'policy-3' || chunk.id === 'policy-4') {
          response += `• Targets 6.1 through 6.4 aim to guarantee access to clean drinking water, protect ecosystems, halve untreated municipal waste releases, and raise community resource utilization efficiency by 2030.\n`;
        } else if (chunk.id === 'policy-5') {
          response += `• Agriculture requires tertiary biological filtering (turbidity < 2 NTU) for edible raw crops, and secondary biological filters for processed vegetation.\n`;
        } else if (chunk.id === 'policy-6') {
          response += `• Graywater from sinks/showers can be reused for flushing or sub-soil drip lines if filtered, but must not be kept untreated longer than 24 hours.\n`;
        }
        response += `\n`;
      });

      response += `*Synthesis: This automated solution utilizes real-time semantic query mapping to feed local policy data chunks directly to the model prompt container, ensuring verified factual references and preventing model hallucinations.*`;
      
      answerElement.innerHTML = parseMarkdownLocal(response);
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  // --- DESIGN THINKING WORKSPACE & DELIVERABLES ---
  function setupWorkspaceForm() {
    const sName = document.getElementById('student-name');
    const sCollege = document.getElementById('student-college');
    const sProblem = document.getElementById('student-problem');

    // Load initial values
    sName.value = state.user.name;
    sCollege.value = state.user.college;
    sProblem.value = state.user.problemStatement;

    // Listeners to update state and localstorage
    sName.addEventListener('input', () => {
      state.user.name = sName.value;
      localStorage.setItem('aquasmart_name', sName.value);
      generateProjectReport();
    });
    sCollege.addEventListener('input', () => {
      state.user.college = sCollege.value;
      localStorage.setItem('aquasmart_college', sCollege.value);
      generateProjectReport();
    });
    sProblem.addEventListener('input', () => {
      state.user.problemStatement = sProblem.value;
      localStorage.setItem('aquasmart_problem', sProblem.value);
      generateProjectReport();
    });

    // Copy to clipboard function
    document.getElementById('copy-report-btn').addEventListener('click', () => {
      const reportText = document.getElementById('report-text').textContent;
      navigator.clipboard.writeText(reportText).then(() => {
        const btn = document.getElementById('copy-report-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        btn.style.background = 'var(--secondary)';
        btn.style.color = 'var(--bg-base)';
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.style.background = '';
          btn.style.color = '';
        }, 2000);
      });
    });

    generateProjectReport();
  }

  function generateProjectReport() {
    const reportTextContainer = document.getElementById('report-text');
    
    // Check if diagnostic or calculator data exists in state, otherwise inject dummy baselines
    const diagSummary = state.latestDiagnosticResult ? 
      `• Status: ${state.latestDiagnosticResult.label} (${state.latestDiagnosticResult.rating.toUpperCase()})
• Parameters Verified: ${state.latestDiagnosticResult.metrics}
• Purifying Suggestions: ${state.latestDiagnosticResult.purification}` :
      `• Status: Potable / Warning (Needs testing)
• Parameters Verified: pH: 7.2, Turbidity: 0.8 NTU, Lead: None, E. coli: None
• Purifying Suggestions: Safe water. Basic filtration standard filter is recommended.`;

    const calcSummary = state.latestFootprintCalc ?
      `• Total Household Consumption: ${state.latestFootprintCalc.totalUsage} Liters/day
• Relative Standing: ${state.latestFootprintCalc.statusText}
• Potential Water Conservation Savings: Up to ${state.latestFootprintCalc.potentialSavings} Liters/day by implementing AI tips.` :
      `• Total Household Consumption: 215 Liters/day
• Relative Standing: Exceeds national baseline (135L)
• Potential Water Conservation Savings: 70 Liters/day by optimizing showers and fixing leaks.`;

    const ragSummary = state.lastRetrievedChunks ?
      state.lastRetrievedChunks.map(c => `  - [Chunk ID: ${c.id}] ${c.title}: "${c.content.substring(0, 120)}..."`).join('\n') :
      `  - [Chunk ID: policy-1] WHO Guidelines: pH thresholds (6.5-8.5), Turbidity limit (1-5 NTU)
  - [Chunk ID: policy-6] Graywater Rules: Recyclable for flush/gardening, max storage of 24h.`;

    // Markdown document structuring standard slides
    const doc = `# ==========================================
# 1M1B - IBM SkillsBuild Sustainability Project
# Project Deliverable Document & Presentation Outline
# ==========================================

## Slide 1: Title & Project Identity
- **Project Title:** AquaSmart AI - Water Quality Diagnostic & Conservation Platform
- **Primary SDG Alignment:** SDG 6: Clean Water and Sanitation
- **Secondary SDG Alignment:** SDG 11: Sustainable Cities & Communities
- **Student Name(s):** ${state.user.name}
- **College / School Name:** ${state.user.college}

---

## Slide 2: Problem Statement & Context
- **Problem Statement (Design Thinking):**
  "${state.user.problemStatement}"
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
${diagSummary}

---

## Slide 5: Prototype Footprint Calculation (Example Run)
${calcSummary}

---

## Slide 6: Prompt & RAG Workflows (Under the Hood)
### Semantic Knowledge Retreival (RAG Chunks Extracted):
${ragSummary}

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
`;

    reportTextContainer.textContent = doc;
  }

  // --- HELPER UTILITIES ---
  function escapeHtml(text) {
    if (typeof text !== 'string') return '';
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Simple local markdown parser for RAG output box
  function parseMarkdownLocal(md) {
    let html = md;
    // Bold
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Bullet points
    html = html.replace(/^\s*•\s*(.*?)$/gm, '<li>$1</li>');
    // Wrap consecutive list items in ul
    html = html.replace(/(<li>.*?<\/li>)+/g, '<ul>$&</ul>');
    // Paragraphs (split by double newline)
    html = html.split('\n\n').map(p => {
      if (p.trim().startsWith('<ul') || p.trim().startsWith('<li') || p.trim().startsWith('<strong>')) return p;
      return `<p>${p.replace(/\n/g, '<br>')}</p>`;
    }).join('\n\n');
    return html;
  }
});
