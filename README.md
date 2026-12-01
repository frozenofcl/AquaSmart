# AquaSmart AI - Sustainable Water Control Center

AquaSmart AI is a high-fidelity sustainable water advisor and conservation platform designed for the **1M1B & IBM SkillsBuild AI + Sustainability Virtual Internship**.

The application helps communities track water conservation actions, run quality diagnostics against World Health Organization (WHO) standards, audit daily household water footprints, and search water preservation policies using a Retrieval-Augmented Generation (RAG) vector simulation workflow.

---

## 🚀 Key Features

### 📊 1. Overview Dashboard & Reservoir
- **Live Conservation Reservoir**: Visualizes community water savings dynamically with CSS-animated wave fluid mechanics.
- **Action Log Console**: Log daily acts such as shortening shower times, repairing dripping taps, reusing graywater, or harvesting rainwater.
- **Demographics Mapping**: Targets rural households, urban apartments, and domestic consumers with tailored action tracks.

### 🧪 2. AI Quality Diagnostics
- **Water sample visual scanner**: A simulated chemical vial built with CSS that dynamically shifts colors (clear blue, muddy gold, acidic red, bacterial green) based on inputs.
- **Compliance testing**: Evaluates pH, Turbidity (NTU), heavy metals, and E. Coli pathogens against WHO drinking water thresholds.
- **Granite Prompt Engineering Trace**: Displays the raw system prompt templates and variables fed to the simulated IBM Granite model.

### 🧮 3. Footprint Optimizer
- **Household Audits**: Calculates daily consumption based on shower duration, active leaks, gardening times, laundry cycles, and toilet flush types.
- **Bar Benchmarking**: Compares personal daily footprint directly to the National Urban Baseline (135L) and WHO Survival Minimum (50L).
- **Custom Efficiency Guidelines**: Recommends dual-flush retrofits, eco-nozzles, or graywater bypass options dynamically.

### 🔍 4. Semantic Policy Search (RAG)
- **Local Knowledge Indexing**: Scans policy databases (`policies.json`) containing WHO targets, agriculture water recycle guidelines, and urban recycling standards.
- **Workflow Visualization**: Animates each step of the RAG pipeline: Query Embeddings, Cosine Similarity matching, Chunk Extraction, and Context injection.
- **Typewriter Synthesis**: Formulates context-injected LLM outputs via a terminal typewriter style.

---

## 🛠️ Technology Stack
- **Structure**: Semantic HTML5 with responsive layouts
- **Styling**: Vanilla CSS utilizing premium neon glassmorphism and keyframe animations
- **Logic**: Vanilla ES6 JavaScript (client-first, zero server latency)
- **Compiler**: Vite asset compiler

---

## ⚙️ Development & Build Guide

First, install the development dependencies:
```bash
npm install
```

To run the local server for active development (defaulting to port `3000`):
```bash
npm run dev
```

To compile assets into high-performance, minified code bundles for production:
```bash
npm run build
```

The build targets are written automatically to the `./dist` directory.

<hr>

<p align="center">
  <a href="https://frozenn.in">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/frozenofcl/Archive/main/frozen-dark.svg">
      <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/frozenofcl/Archive/main/frozen-light.svg">
      <img alt="Frozen" src="https://raw.githubusercontent.com/frozenofcl/Archive/main/frozen-light.svg">
    </picture>
  </a>
</p>

<hr>
