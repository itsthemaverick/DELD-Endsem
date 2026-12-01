# DELD Endsem — University Exam Study Guide (Units II, III & IV)

<p align="left">
  <a href="https://itsthemaverick.github.io/DELD-Endsem/">
    <img src="https://img.shields.io/badge/Live_Site-GitHub_Pages-2563eb?style=for-the-badge&logo=github" alt="Live Site on GitHub Pages">
  </a>
  <img src="https://img.shields.io/badge/Units-II%20%7C%20III%20%7C%20IV-16a34a?style=for-the-badge" alt="Units II, III, IV">
  <img src="https://img.shields.io/badge/Modules-17_Complete-0f766e?style=for-the-badge" alt="17 Modules">
  <img src="https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20Vanilla%20JS-0ea5e9?style=for-the-badge" alt="Vanilla HTML CSS JS">
  <img src="https://img.shields.io/badge/Dependencies-Zero-7c3aed?style=for-the-badge" alt="Zero Dependencies">
</p>

An interactive, exam-focused static web guide for **Digital Electronics & Logic Design (DELD)** covering **Unit II (Combinational Logic Design)**, **Unit III (Sequential Logic Circuits)**, and **Unit IV (Microprocessors, ARM Cortex & NVIDIA Jetson Edge AI)**. Built with plain HTML, CSS, SVG diagrams, and HTML5 Canvas timing waveforms—no frameworks, no build step, and works offline directly in the browser.

**Live Site:** [https://itsthemaverick.github.io/DELD-Endsem/](https://itsthemaverick.github.io/DELD-Endsem/)

---

## Course Overview

- **[Unified Course Hub](index.html)** — Multi-unit landing page with unit progress cards, live module search & unit filtering, a **46-topic synced revision tracker** (`localStorage`), and a **multi-unit exam formula & architecture cheat sheet**.

### Unit II: Combinational Logic Design ([Unit II Hub](U2/index.html))

| Module | Topic | Interactive Lab & Key Content |
| :--- | :--- | :--- |
| **[Module 01](U2/01-codes-classification.html)** | Classification of Codes & Error Control | Weighted/non-weighted, self-complementary & reflective codes, Parity & **Hamming(7,4)** error correction simulator |
| **[Module 02](U2/02-code-conversions.html)** | Code Conversions | Binary &harr; Gray, BCD &harr; Excess-3 truth tables, K-maps & SVG gate circuits |
| **[Module 03](U2/03-adders-subtractors.html)** | Half & Full Adders / Subtractors | HA, FA (using 2 Half Adders), HS, FS (using 2 Half Subtractors), K-maps & live logic lab |
| **[Module 04](U2/04-parallel-bcd-adder.html)** | 4-Bit Parallel & BCD Adder | Ripple Carry Adder, **IC 7483**, 4-bit Adder/Subtractor & BCD `+6` correction (`K + Z8Z4 + Z8Z2`) animator |
| **[Module 05](U2/05-mux-demux.html)** | Multiplexers & Demultiplexers | 2:1–16:1 MUX, MUX Trees, **IC 74151**, 1:4 & 1:8 DEMUX, **IC 74138**, live signal router |
| **[Module 06](U2/06-sop-pos-mux.html)** | SOP & POS Implementation via MUX | 3- & 4-variable SOP (`Σm`) and POS (`ΠM`) realization using 4:1 / 8:1 MUX & Decoder/DEMUX generator |

### Unit III: Sequential Logic Circuits

| Module | Topic | Interactive Lab & Key Content |
| :--- | :--- | :--- |
| **[Module 01](01-flip-flops.html)** | Flip-Flops & Excitation Tables | Live SR, JK, D, T & Master-Slave JK simulator + Canvas timing diagram, race-around condition |
| **[Module 02](02-ff-conversion.html)** | Conversion of Flip-Flops | 5-step exam derivation procedure, K-maps, worked examples & 12-way conversion explorer |
| **[Module 03](03-shift-registers.html)** | Shift Registers, Ring & Johnson Counters | SISO, SIPO, PISO, PIPO, **IC 74194** Universal Shift Register, Ring & Twisted-Ring animator |
| **[Module 04](04-async-sync-counters.html)** | Asynchronous & Synchronous Counters | 4-bit Ripple vs Sync counter lab, propagation delay (`f_max`), excitation-table design & comparison |
| **[Module 05](05-bcd-mod-presettable.html)** | BCD, Modulus (IC 7490) & Presettable Counters | MOD-N / **IC 7490** pinout & presets (MOD-6, 10, 24, 60), **IC 74192 / 74193** presettable counters |
| **[Module 06](06-sequential-circuits.html)** | Moore, Mealy & FSM Minimization | Interactive `"101"` overlapping sequence detector with live SVG state highlighting, row-matching & state assignment |

### Unit IV: Microprocessors, ARM Cortex & Edge AI ([Unit IV Hub](U4/index.html))

| Module | Topic | Interactive Lab & Key Content |
| :--- | :--- | :--- |
| **[Module 01](U4/01-intel-evolution-mpu-mcu.html)** | Intel Evolution & MPU vs MCU | Intel 4004 &rarr; Core timeline slider, Von Neumann vs Harvard architecture, 8-point MPU vs MCU comparison |
| **[Module 02](U4/02-x86-pentium.html)** | Intel x86 (Pentium) Architecture | Superscalar U & V 5-stage pipelines, 16 KB split L1 cache, 256-entry BTB, IA-32 registers & bit-slicer |
| **[Module 03](U4/03-arm-cortex-mobile-ai.html)** | ARM Cortex & Mobile AI | Cortex-A/R/M profiles, RISC vs CISC, Load-Store model, NEON SIMD, big.LITTLE & Arm Ethos NPU simulator |
| **[Module 04](U4/04-nvidia-jetson-edge-ai.html)** | NVIDIA Jetson & Edge AI | Jetson Nano to AGX Orin (275 TOPS, 2048 CUDA & 64 Tensor Cores), JetPack / TensorRT / Isaac ROS & CPU vs GPU visualizer |
| **[Module 05](U4/05-assembly-c-examples.html)** | Assembly & C-Code Examples | x86 Assembly, ARM RISC Assembly, Embedded C (GPIO), Jetson CUDA C++ & live step-by-step CPU register simulator |

---

## Features

- **17 Interactive Modules & Simulators** — Step through clock pulses, test Hamming error correction, route MUX signals, trace x86/ARM assembly registers, and compare CPU vs GPU parallelism in real time.
- **Unified Course Portal + Per-Unit Hubs** — Filter and search all 17 modules from the root `index.html`, or jump into the dedicated Unit II and Unit IV hubs.
- **Synced Syllabus Revision Tracker** — 46 checkable topics across all three units (`16` in Unit II, `18` in Unit III, `12` in Unit IV) persisted in browser `localStorage` and synchronized between the main portal and unit hubs.
- **Exam-Oriented Layout** — Verified truth tables, excitation tables, K-map derivations, IC pinouts (`7483`, `7490`, `74138`, `74151`, `74193`, `74194`), architecture block diagrams, and expandable University Exam Q&A accordions with mark weights.
- **Light & Dark Themes + Print-Ready Notes** — Persistent theme switcher and `@media print` styling for clean PDF export.

---

## Project Structure

```text
.
├── index.html                        # Unified 3-unit hub, search/filter, 46-topic tracker & cheat sheet
├── 01-flip-flops.html                # Unit III M1: SR, JK, D, T, MSJK & excitation tables
├── 02-ff-conversion.html             # Unit III M2: Flip-flop conversion guide & 12-way explorer
├── 03-shift-registers.html           # Unit III M3: Shift registers, IC 74194, Ring & Johnson
├── 04-async-sync-counters.html       # Unit III M4: Async (ripple) vs Sync counters
├── 05-bcd-mod-presettable.html       # Unit III M5: BCD, IC 7490 & presettable IC 74193
├── 06-sequential-circuits.html       # Unit III M6: Moore/Mealy FSM, state reduction & assignment
├── assets/
│   ├── styles.css                    # Root & Unit III layout, unified hub styles, dark theme & print
│   ├── common.js                     # Theme toggle, accordions, multi-store tracker & Canvas renderer
│   └── simulators.js                 # Unit III interactive simulators
├── U2/                               # Unit II: Combinational Logic Design
│   ├── index.html                    # Unit II hub & 16-topic checklist
│   ├── 01-codes-classification.html  # Digital codes, parity & Hamming(7,4) lab
│   ├── 02-code-conversions.html      # Binary <-> Gray, BCD <-> Excess-3
│   ├── 03-adders-subtractors.html    # Half/Full Adders & Subtractors
│   ├── 04-parallel-bcd-adder.html    # 4-bit Parallel Adder (IC 7483) & BCD Adder
│   ├── 05-mux-demux.html             # Multiplexers (IC 74151) & Demultiplexers (IC 74138)
│   ├── 06-sop-pos-mux.html           # SOP & POS implementation using MUX
│   └── assets/                       # Unit II styles, common helpers & simulators
├── U4/                               # Unit IV: Microprocessors, ARM Cortex & Edge AI
│   ├── index.html                    # Unit IV hub, hardware gallery & 12-topic checklist
│   ├── 01-intel-evolution-mpu-mcu.html
│   ├── 02-x86-pentium.html
│   ├── 03-arm-cortex-mobile-ai.html
│   ├── 04-nvidia-jetson-edge-ai.html
│   ├── 05-assembly-c-examples.html
│   └── assets/                       # Unit IV styles, common helpers & simulators
├── DOC-20261004-WA0028.pdf           # Reference presentation PDF
├── .nojekyll                         # Disable Jekyll processing on GitHub Pages
└── .github/workflows/pages.yml       # GitHub Pages static deployment workflow
```

---

## Running Locally

Since this is a pure static site, no package installation or build step is required.

```bash
git clone https://github.com/itsthemaverick/DELD-Endsem.git
cd DELD-Endsem
```

Open `index.html` directly in any modern browser, or start a local static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
