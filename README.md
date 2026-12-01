# Digital Sequential Circuits — University Exam Guide

<p align="left">
  <a href="https://itsthemaverick.github.io/DELD-Endsem/">
    <img src="https://img.shields.io/badge/Live_Site-GitHub_Pages-2563eb?style=for-the-badge&logo=github" alt="Live Site on GitHub Pages">
  </a>
  <img src="https://img.shields.io/badge/Modules-6_Complete-16a34a?style=for-the-badge" alt="6 Modules">
  <img src="https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20Vanilla%20JS-0ea5e9?style=for-the-badge" alt="Vanilla HTML CSS JS">
  <img src="https://img.shields.io/badge/Dependencies-Zero-7c3aed?style=for-the-badge" alt="Zero Dependencies">
</p>

An interactive, exam-focused static web guide for **Digital Electronics & Logic Design (DELD)** sequential circuits. Built with plain HTML, CSS, SVG diagrams, and HTML5 Canvas timing waveforms—no frameworks, no build step, and works offline directly in the browser.

**Live Site:** [https://itsthemaverick.github.io/DELD-Endsem/](https://itsthemaverick.github.io/DELD-Endsem/)

---

## What's Inside

| Module | Topic | Interactive Lab & Key Content |
| :--- | :--- | :--- |
| **[Home](index.html)** | Syllabus Hub & Formula Cheat Sheet | 18-topic revision checklist (`localStorage` backed) & last-minute equations |
| **[Module 01](01-flip-flops.html)** | Flip-Flops & Excitation Tables | Live SR, JK, D, T & Master-Slave JK simulator + Canvas timing diagram, race-around condition |
| **[Module 02](02-ff-conversion.html)** | Conversion of Flip-Flops | 5-step exam derivation procedure, K-maps, worked examples & 12-way conversion explorer |
| **[Module 03](03-shift-registers.html)** | Shift Registers, Ring & Johnson Counters | SISO, SIPO, PISO, PIPO, IC 74194 Universal Shift Register, Ring & Twisted-Ring animator |
| **[Module 04](04-async-sync-counters.html)** | Asynchronous & Synchronous Counters | 4-bit Ripple vs Sync counter lab, propagation delay (`f_max`), excitation-table design & comparison |
| **[Module 05](05-bcd-mod-presettable.html)** | BCD, Modulus (IC 7490) & Presettable Counters | MOD-N / IC 7490 pinout & presets (MOD-6, 10, 24, 60), IC 74192 / 74193 presettable counters |
| **[Module 06](06-sequential-circuits.html)** | Moore, Mealy & FSM Minimization | Interactive `"101"` overlapping sequence detector with live SVG state highlighting, row-matching & state assignment |

---

## Features

- **6 Interactive Simulators** — Step through clock pulses, toggle inputs, inspect state transitions, and watch waveforms update in real time on HTML5 `<canvas>`.
- **Exam-Oriented Layout** — Verified truth tables, excitation tables, K-map derivations, IC pinouts (`7490`, `74193`, `74194`), and expandable University Exam Q&A accordions with mark weights.
- **Syllabus Revision Tracker** — 18 checkable syllabus items with a progress bar saved automatically in browser `localStorage`.
- **Light & Dark Themes** — Persistent theme switcher across all pages.
- **Print-Ready Notes** — Built-in `@media print` styling hides navigation and simulator controls and expands all Q&A answers for clean PDF export.

---

## Project Structure

```text
.
├── index.html                    # Syllabus hub, progress tracker & formula cheat sheet
├── 01-flip-flops.html            # Module 1: SR, JK, D, T, MSJK & excitation tables
├── 02-ff-conversion.html         # Module 2: Flip-flop conversion guide & 12-way explorer
├── 03-shift-registers.html       # Module 3: Shift registers, IC 74194, Ring & Johnson
├── 04-async-sync-counters.html   # Module 4: Async (ripple) vs Sync counters
├── 05-bcd-mod-presettable.html   # Module 5: BCD, IC 7490 & presettable IC 74193
├── 06-sequential-circuits.html   # Module 6: Moore/Mealy FSM, state reduction & assignment
├── assets/
│   ├── styles.css                # Layout, components, dark theme & print styles
│   ├── common.js                 # Theme persistence, accordions, tracker & Canvas renderer
│   └── simulators.js             # Logic & UI controllers for all 6 module simulators
├── DOC-20261004-WA0028.pdf       # Reference presentation PDF
└── .github/workflows/pages.yml   # GitHub Pages static deployment workflow
```

---

## Running Locally

Since this is a pure static site, no package installation is required.

```bash
git clone https://github.com/itsthemaverick/DELD-Endsem.git
cd DELD-Endsem
```

Open `index.html` directly in any modern browser, or start a local static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
