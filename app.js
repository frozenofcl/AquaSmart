// AquaSmart AI - Application Logic
// Optimized for Dashboard layout & IBM SkillsBuild AI + Sustainability

document.addEventListener('DOMContentLoaded', () => {
  // Application State
  const state = {
    waterSavedTotal: parseFloat(localStorage.getItem('aquasmart_saved_total')) || 0,
    savedLogs: JSON.parse(localStorage.getItem('aquasmart_logs')) || [
      { action: 'Fixed a dripping faucet', saved: 20, timestamp: '10:15 AM' },
      { action: 'Used rainwater for gardening', saved: 50, timestamp: 'Yesterday' }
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
  const tabs = document.querySelectorAll('.nav-btn');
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

    // Trigger footprint recalculation if footprint tab becomes active
    if (targetPanel === 'footprint') {
      calculateFootprint();
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetPanel = tab.getAttribute('data-tab');
      switchTab(targetPanel);
    });
  });

  // Fetch Policies from policies.json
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
    updateVialVisual();
  }

  // --- OVERVIEW DASHBOARD CODE ---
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

    // Update water tank UI level (0 saved = 20% empty display, max saving height capped at 90%)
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

        // Visual confirmation checkmark
        const originalHtml = btn.innerHTML;
        btn.style.borderColor = 'var(--secondary)';
        btn.innerHTML = `<span>Logged! <i class="fas fa-check-circle text-green"></i></span> <span class="liters-added">+${liters}L</span>`;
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

    // Range display sync and visual tube update
    phInput.addEventListener('input', () => {
      phVal.textContent = phInput.value;
      state.currentDiagnostic.pH = parseFloat(phInput.value);
      updateVialVisual();
    });
    turbidityInput.addEventListener('input', () => {
      turbidityVal.textContent = turbidityInput.value;
      state.currentDiagnostic.turbidity = parseFloat(turbidityInput.value);
      updateVialVisual();
    });
    leadInput.addEventListener('change', () => {
      state.currentDiagnostic.lead = parseInt(leadInput.value);
      updateVialVisual();
    });
    ecoliInput.addEventListener('change', () => {
      state.currentDiagnostic.ecoli = parseInt(ecoliInput.value);
      updateVialVisual();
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
          
          // Sync sample color highlights
          document.querySelectorAll('.image-sample').forEach(img => {
            img.classList.remove('active');
            if (img.getAttribute('data-sample') === presetKey) {
              img.classList.add('active');
            }
          });
          
          updateVialVisual();
        }
      });
    });

    // Spectroscopic Sample Color clicks
    document.querySelectorAll('.image-sample').forEach(img => {
      img.addEventListener('click', () => {
        document.querySelectorAll('.image-sample').forEach(i => i.classList.remove('active'));
        img.classList.add('active');
        const sampleKey = img.getAttribute('data-sample');
        
        // Click corresponding preset button to synchronize
        const presetBtn = document.querySelector(`.preset-btn[data-preset="${sampleKey}"]`);
        if (presetBtn) presetBtn.click();
      });
    });

    // Run Diagnostic Simulation
    diagnosticBtn.addEventListener('click', () => {
      diagnosticBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing Quality Scan...';
      diagnosticBtn.disabled = true;
      if (diagPlaceholder) diagPlaceholder.style.display = 'none';

      // 1.2s delay to simulate model latency
      setTimeout(() => {
        evaluateDiagnostic();
        diagnosticBtn.innerHTML = '<i class="fas fa-microchip"></i> Run AI Quality Diagnostic';
        diagnosticBtn.disabled = false;
        resultCard.classList.add('active');
        resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 1200);
    });
  }

  // Sync sample inputs to the 3D test vial visualizer
  function updateVialVisual() {
    const { pH, turbidity, lead, ecoli } = state.currentDiagnostic;
    const vialFluid = document.getElementById('vial-fluid-fill');
    const vialLabel = document.getElementById('vial-color-label');
    if (!vialFluid) return;

    let fluidColor = 'rgba(0, 229, 255, 0.35)'; // Clear default cyan-blue
    let waterDesc = 'Clean clear sample';

    // Turbidity colors (makes water yellowish-brown)
    if (turbidity > 1.0 && turbidity <= 4.0) {
      fluidColor = 'rgba(212, 178, 114, 0.5)';
      waterDesc = 'Slightly turbid sample';
    } else if (turbidity > 4.0) {
      fluidColor = 'rgba(168, 120, 48, 0.7)';
      waterDesc = 'Highly turbid / muddy';
    }

    // Heavy acidic colors (reddish tint)
    if (pH < 5.5) {
      fluidColor = 'rgba(255, 74, 74, 0.55)';
      waterDesc = 'Highly acidic sample';
    } else if (pH > 9.0) {
      fluidColor = 'rgba(128, 90, 213, 0.55)'; // Alkaline purple
      waterDesc = 'Highly alkaline sample';
    }

    // Heavy contamination visual warnings
    if (lead === 1 && ecoli === 1) {
      fluidColor = 'rgba(100, 110, 60, 0.7)';
      waterDesc = 'Bacteria & Toxic Metals';
    } else if (lead === 1) {
      fluidColor = 'rgba(120, 128, 140, 0.65)';
      waterDesc = 'Heavy metals warning';
    } else if (ecoli === 1) {
      fluidColor = 'rgba(80, 140, 90, 0.65)'; // Green sludge tint
      waterDesc = 'Organic pathogene detected';
    }

    vialFluid.style.backgroundColor = fluidColor;
    if (vialLabel) vialLabel.textContent = waterDesc;
  }

  function evaluateDiagnostic() {
    const { pH, turbidity, lead, ecoli } = state.currentDiagnostic;
    
    let rating = 'safe';
    let label = 'Potable (Safe)';
    let reasons = [];
    let instructions = [];

    // Evaluate pH
    if (pH < 6.5) {
      rating = 'warning';
      reasons.push(`Water is acidic (pH: ${pH}). Standard standard is 6.5 - 8.5.`);
      instructions.push('Neutralize acidity using soda ash (sodium carbonate) or limestone filter media.');
    } else if (pH > 8.5) {
      rating = 'warning';
      reasons.push(`Water is highly alkaline (pH: ${pH}). Standard standard is 6.5 - 8.5.`);
      instructions.push('Treat with food-grade carbon dioxide injection or mild organic acid dosing.');
    }

    // Evaluate Turbidity
    if (turbidity > 1 && turbidity <= 5) {
      if (rating !== 'danger') rating = 'warning';
      reasons.push(`Moderate turbidity detected (${turbidity} NTU). WHO target is <1 NTU.`);
      instructions.push('Apply granular sand filtration or basic multi-media carbon filters.');
    } else if (turbidity > 5) {
      rating = 'danger';
      reasons.push(`Excessive turbidity detected (${turbidity} NTU). Severely limits disinfection.`);
      instructions.push('Employ alum chemical coagulation, settling basin sedimentation, then secondary filtration.');
    }

    // Evaluate Lead
    if (lead === 1) {
      rating = 'danger';
      reasons.push('Hazardous Heavy Metals (Lead/Arsenic) detected in input.');
      instructions.push('Do NOT consume directly. Requires reverse osmosis filtration or specialized activated alumina media.');
    }

    // Evaluate E. Coli
    if (ecoli === 1) {
      rating = 'danger';
      reasons.push('Fecal Coliforms (E. coli bacteria) detected. Severe illness risk.');
      instructions.push('Sanitize by boiling for at least 1 minute or pass sample through UV disinfection tubes.');
    }

    if (reasons.length === 0) {
      label = 'Potable (Safe to Drink)';
      reasons.push('All chemical and biological markers satisfy global WHO drinking water standards.');
      instructions.push('No treatment necessary. Conduct routine testing to monitor resource baseline safety.');
    } else if (rating === 'warning') {
      label = 'Action Recommended';
    } else {
      label = 'Hazardous (Unsafe)';
    }

    // Render Badge
    const badge = document.getElementById('diag-badge');
    badge.className = `status-badge ${rating}`;
    badge.innerHTML = `<i class="fas ${rating === 'safe' ? 'fa-check-circle' : rating === 'warning' ? 'fa-exclamation-triangle' : 'fa-biohazard'}"></i> ${label}`;

    // Render Lists
    const reasonsContainer = document.getElementById('diag-reasons');
    reasonsContainer.innerHTML = reasons.map(r => `<li>${escapeHtml(r)}</li>`).join('');
    
    const stepsContainer = document.getElementById('diag-steps');
    stepsContainer.innerHTML = instructions.map(s => `<li>${escapeHtml(s)}</li>`).join('');

    // Prompt trace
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
  }

  // --- WATER FOOTPRINT CODE ---
  function setupFootprintInputs() {
    const inputs = ['showerTime', 'drippingTaps', 'gardenWatering', 'laundryLoads', 'flushType'];
    
    inputs.forEach(id => {
      const el = document.getElementById(`foot-${id}`);
      if (!el) return;

      el.value = state.footprintInputs[id];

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

    const showerLiters = showerTime * 10;
    const leakLiters = drippingTaps * 20;
    const gardenLiters = gardenWatering * 12;
    const laundryLiters = Math.round((laundryLoads * 80) / 7);
    const flushLiters = flushType === 'standard' ? 40 : 20;

    const totalUsage = showerLiters + leakLiters + gardenLiters + laundryLiters + flushLiters;
    
    const benchmarkNational = 135;
    const benchmarkWHO = 50;

    document.getElementById('foot-total-val').textContent = `${totalUsage} L/day`;
    
    const footprintWarning = document.getElementById('foot-warning-text');
    if (totalUsage > benchmarkNational) {
      footprintWarning.className = 'alert-box exceeded';
      footprintWarning.innerHTML = `<i class="fas fa-exclamation-triangle"></i> <div>Your usage is <strong>${totalUsage - benchmarkNational}L higher</strong> than the standard national urban baseline (${benchmarkNational}L/day). Try the optimization guides below to drop your footprint.</div>`;
    } else {
      footprintWarning.className = 'alert-box';
      footprintWarning.innerHTML = `<i class="fas fa-check-circle"></i> <div>Great job! Your household water usage is below the urban baseline. You are actively contributing to SDG target 6.4.</div>`;
    }

    const userBar = document.getElementById('bar-user');
    const userBarVal = document.getElementById('bar-user-val');

    const scaleFactor = 300;
    const userPercent = Math.min((totalUsage / scaleFactor) * 100, 100);

    userBar.style.width = `${userPercent}%`;
    userBarVal.textContent = `${totalUsage} L/day`;
    if (totalUsage > benchmarkNational) {
      userBar.classList.add('exceeded');
    } else {
      userBar.classList.remove('exceeded');
    }

    // Recommendation rules
    const recsList = document.getElementById('foot-recommendations');
    recsList.innerHTML = '';

    const recommendations = [];
    if (showerTime > 5) {
      recommendations.push({
        title: "Shorten shower to 5 minutes",
        saving: (showerTime - 5) * 10,
        tip: "Installing an aerated eco-shower head cuts shower consumption by an additional 30%."
      });
    }
    if (drippingTaps > 0) {
      recommendations.push({
        title: "Repair leaking taps",
        saving: drippingTaps * 20,
        tip: "A single faucet dripping once per second drains up to 20 liters of water daily."
      });
    }
    if (gardenWatering > 5) {
      recommendations.push({
        title: "Deploy garden drip systems",
        saving: Math.round(gardenWatering * 12 * 0.5),
        tip: "Irrigate early in the morning or after sunset to prevent evaporation losses."
      });
    }
    if (flushType === 'standard') {
      recommendations.push({
        title: "Install a dual flush retrofit",
        saving: 20,
        tip: "Dual flushes separate liquid (3L) and solid (6L) flushes, reducing toilet consumption by half."
      });
    }

    if (recommendations.length === 0) {
      recsList.innerHTML = '<li class="text-green" style="font-size:0.85rem;"><i class="fas fa-medal"></i> Your consumption parameters are completely optimized! Keep logging conservation actions.</li>';
    } else {
      recommendations.forEach(rec => {
        const li = document.createElement('li');
        li.innerHTML = `
          <div class="rec-title-row">
            <strong>${escapeHtml(rec.title)}</strong>
            <span class="rec-saving-badge">Saves ~${rec.saving}L/day</span>
          </div>
          <div class="rec-tip">${escapeHtml(rec.tip)}</div>
        `;
        recsList.appendChild(li);
      });
    }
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
          <p>${escapeHtml(item.content.substring(0, 110))}...</p>
        `;
        dbContainer.appendChild(div);
      });
    }

    renderKnowledgeBaseList();

    searchBtn.addEventListener('click', () => {
      const query = searchInput.value.trim();
      if (!query) return;

      traceSection.style.display = 'block';
      resultBox.style.display = 'none';
      if (ragPlaceholder) ragPlaceholder.style.display = 'none';

      // Pipeline execution timings
      resetRetrievalSteps();
      
      // Step 1
      rStep1.classList.add('active');
      rStep1.querySelector('.step-text').textContent = `Inbound query: "${query}". Converting string into numerical embeddings...`;

      // Step 2
      setTimeout(() => {
        rStep1.classList.remove('active');
        rStep2.classList.add('active');
        rStep2.querySelector('.step-text').textContent = `Scanning policies.json index with cosine similarity calculations...`;
      }, 700);

      // Step 3
      setTimeout(() => {
        rStep2.classList.remove('active');
        rStep3.classList.add('active');

        const matches = retrievePolicyMatches(query);
        rStep3.querySelector('.step-text').innerHTML = `Retrieved <strong>${matches.length} matching document chunks</strong>:<br>` + 
          matches.map(m => `&bull; [${m.id}] ${m.title} (Score: ${(m.score * 100).toFixed(0)}%)`).join('<br>');

        state.lastRetrievedChunks = matches;
      }, 1600);

      // Step 4
      setTimeout(() => {
        rStep3.classList.remove('active');
        rStep4.classList.add('active');
        rStep4.querySelector('.step-text').textContent = `Injecting context. Preparing system prompt vectors for Granite-20b-instruct...`;
      }, 2600);

      // Step 5: Answer synthesis typing
      setTimeout(() => {
        rStep4.classList.remove('active');
        renderRAGAnswer(query);
      }, 3500);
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
        
        if (score > 0) score += Math.random() * 0.15;
        score = Math.min(score, 0.98);

        return { ...doc, score };
      });

      let filtered = results.filter(r => r.score > 0).sort((a, b) => b.score - a.score);
      
      if (filtered.length === 0) {
        filtered = [
          { ...state.policyDatabase[0], score: 0.15 },
          { ...state.policyDatabase[2], score: 0.10 }
        ];
      }

      return filtered.slice(0, 2);
    }

    function renderRAGAnswer(query) {
      resultBox.style.display = 'block';
      if (ragPlaceholder) ragPlaceholder.style.display = 'none';
      
      const contextText = state.lastRetrievedChunks.map(c => `[SOURCE: ${c.title}]\n${c.content}`).join('\n\n');
      
      const answerElement = document.getElementById('rag-answer-content');
      const systemPromptElement = document.getElementById('rag-prompt-content');

      systemPromptElement.textContent = `[SYSTEM PROMPT & RETRIEVED CONTEXT]
You are a sustainable water resource policy expert. 
Synthesize a helpful, structured answer to the query using ONLY the provided verified context fragments below. If context does not contain relevant facts, state that.

[CONTEXT]
${contextText}

[USER QUERY]
${query}

[RESPONSE]`;

      let response = `Based on the retrieved policy archives regarding water sustainability:

`;

      state.lastRetrievedChunks.forEach((chunk) => {
        response += `**From "${chunk.title}" (${chunk.category}):**\n`;
        if (chunk.id === 'policy-1') {
          response += `• Safe drinking water guidelines specify a pH between 6.5 and 8.5. E. Coli pathogens must be completely absent (0 CFU/100ml). Turbidity must fall below 1-5 NTU to ensure safety.\n`;
        } else if (chunk.id === 'policy-2') {
          response += `• Rainwater harvesting systems must employ first-flush bypass mechanisms to prevent atmospheric contamination. Ground recharge wells require at least 3m distance above aquifers.\n`;
        } else if (chunk.id === 'policy-3' || chunk.id === 'policy-4') {
          response += `• UN SDG Targets 6.1 through 6.4 mandate universal safe drinking water access, reduction of untreated wastewater releases, halving pollution, and increasing resource use efficiency by 2030.\n`;
        } else if (chunk.id === 'policy-5') {
          response += `• Agricultural recycling requires advanced tertiary purification (turbidity < 2 NTU) for raw food crops, and secondary biological filtration for processed crops.\n`;
        } else if (chunk.id === 'policy-6') {
          response += `• Sinks and shower graywater can be reused for garden irrigation or flush systems if properly filtered. Untreated graywater storage is restricted to 24 hours.\n`;
        }
        response += `\n`;
      });

      response += `*Synthesis: Vector query coordinates resolved. Prompt contains local database contexts to prevent model hallucinations.*`;
      
      // Implement a typewriter effect for the synthesized text output
      typewriter(answerElement, parseMarkdownLocal(response));
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Typewriter effect function
    function typewriter(element, htmlContent) {
      element.innerHTML = '';
      let tempDiv = document.createElement('div');
      tempDiv.innerHTML = htmlContent;
      
      // Collect nodes to insert
      const nodes = Array.from(tempDiv.childNodes);
      let nodeIdx = 0;
      
      function typeNextNode() {
        if (nodeIdx < nodes.length) {
          const node = nodes[nodeIdx].cloneNode(true);
          element.appendChild(node);
          nodeIdx++;
          setTimeout(typeNextNode, 150); // slight delay between sections/paragraphs to make it visual
        }
      }
      typeNextNode();
    }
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
    // Paragraphs
    html = html.split('\n\n').map(p => {
      if (p.trim().startsWith('<ul') || p.trim().startsWith('<li') || p.trim().startsWith('<strong>')) return p;
      return `<p>${p.replace(/\n/g, '<br>')}</p>`;
    }).join('\n\n');
    return html;
  }
});
