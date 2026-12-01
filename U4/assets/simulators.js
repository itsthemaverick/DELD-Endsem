// Interactive Simulators for Microprocessors, ARM Cortex & NVIDIA Jetson Edge AI

// ============================================================
// 1. MODULE 1: INTEL EVOLUTION TIMELINE EXPLORER
// ============================================================
function initIntelTimeline() {
  const slider = document.getElementById('intelSlider');
  if (!slider) return;

  const cpus = [
    { name: 'Intel 4004', year: 1971, bits: '4-bit', dataBus: '4-bit', addrBus: '12-bit (4 KB)', clock: '740 kHz', trans: '2,300', note: 'World\'s first commercial single-chip microprocessor; built for Busicom calculator.' },
    { name: 'Intel 8085', year: 1976, bits: '8-bit', dataBus: '8-bit', addrBus: '16-bit (64 KB)', clock: '3 MHz', trans: '6,500', note: 'Single +5V supply, multiplexed AD0-AD7 bus, 5 hardware interrupts (TRAP to INTR).' },
    { name: 'Intel 8086', year: 1978, bits: '16-bit', dataBus: '16-bit', addrBus: '20-bit (1 MB)', clock: '5–10 MHz', trans: '29,000', note: 'Birth of the x86 ISA! Introduced segmented memory (CS, DS, SS, ES) & 6-byte prefetch queue.' },
    { name: 'Intel 80286', year: 1982, bits: '16-bit', dataBus: '16-bit', addrBus: '24-bit (16 MB)', clock: '6–12.5 MHz', trans: '134,000', note: 'Introduced Protected Mode, hardware multitasking, and virtual memory up to 1 GB.' },
    { name: 'Intel 80386', year: 1985, bits: '32-bit', dataBus: '32-bit', addrBus: '32-bit (4 GB)', clock: '16–33 MHz', trans: '275,000', note: 'First 32-bit x86 (IA-32) CPU; added paging unit, 32-bit registers (EAX..EDI), Virtual 8086 mode.' },
    { name: 'Intel 80486', year: 1989, bits: '32-bit', dataBus: '32-bit', addrBus: '32-bit (4 GB)', clock: '25–100 MHz', trans: '1.2 Million', note: 'First x86 with on-chip 8 KB unified L1 cache, integrated x87 FPU, and 5-stage RISC-like pipeline.' },
    { name: 'Intel Pentium (P5)', year: 1993, bits: '32-bit', dataBus: '64-bit', addrBus: '32-bit (4 GB)', clock: '60–200 MHz', trans: '3.1 Million', note: 'First superscalar x86! Dual U & V integer pipelines, 16 KB split L1 cache (8KB Code + 8KB Data), dynamic branch prediction.' },
    { name: 'Intel Core (Multi-Core)', year: '2006–Present', bits: '64-bit (x86-64)', dataBus: '64/128-bit', addrBus: '48/52-bit', clock: '3.0–6.0 GHz', trans: '10+ Billion', note: 'Multi-core hybrid P-cores & E-cores, AVX-512 / AI NPU accelerators, out-of-order superscalar execution.' }
  ];

  const out = document.getElementById('intelCardOut');
  function render() {
    const c = cpus[parseInt(slider.value, 10)];
    out.innerHTML = `
      <div class="reg-grid">
        <div class="reg-box changed"><div class="reg-lbl">PROCESSOR</div><div class="reg-val">${c.name}</div></div>
        <div class="reg-box"><div class="reg-lbl">YEAR</div><div class="reg-val">${c.year}</div></div>
        <div class="reg-box"><div class="reg-lbl">WORD SIZE</div><div class="reg-val">${c.bits}</div></div>
        <div class="reg-box"><div class="reg-lbl">DATA BUS</div><div class="reg-val">${c.dataBus}</div></div>
        <div class="reg-box"><div class="reg-lbl">ADDRESS BUS</div><div class="reg-val">${c.addrBus}</div></div>
        <div class="reg-box"><div class="reg-lbl">TRANSISTORS</div><div class="reg-val">${c.trans}</div></div>
      </div>
      <div class="callout callout-tip" style="margin-bottom:0;"><strong>Key Architectural Milestone (${c.clock}):</strong> ${c.note}</div>
    `;
  }
  slider.addEventListener('input', render);
  render();
}

// ============================================================
// 2. MODULE 2: PENTIUM REGISTER SLICER & U/V PIPELINE ANIMATOR
// ============================================================
function initPentiumSim() {
  const hexIn = document.getElementById('regHexInput');
  if (!hexIn) return;

  const eaxEl = document.getElementById('valEAX');
  const axEl = document.getElementById('valAX');
  const ahEl = document.getElementById('valAH');
  const alEl = document.getElementById('valAL');

  function updateReg() {
    let raw = (hexIn.value || '1234ABCD').replace(/[^0-9a-fA-F]/g, '').toUpperCase().padStart(8, '0').slice(-8);
    eaxEl.textContent = '0x' + raw;
    axEl.textContent = '0x' + raw.slice(4, 8);
    ahEl.textContent = '0x' + raw.slice(4, 6);
    alEl.textContent = '0x' + raw.slice(6, 8);
  }
  hexIn.addEventListener('input', updateReg);
  updateReg();

  // Superscalar U & V Pipeline Animator
  const btnStep = document.getElementById('pipeStepBtn');
  const btnReset = document.getElementById('pipeResetBtn');
  const pipeBody = document.getElementById('pipeTableBody');
  const pipeMsg = document.getElementById('pipeStatus');
  if (!btnStep) return;

  const stages = ['PF (Prefetch)', 'D1 (Decode 1)', 'D2 (Addr Gen)', 'EX (Execute)', 'WB (Writeback)'];
  let clk = 0;

  function renderPipe() {
    const insts = [
      { id: 'I1 (U-Pipe): ADD EAX, EBX', start: 1 },
      { id: 'I2 (V-Pipe): MOV ECX, EDX', start: 1 },
      { id: 'I3 (U-Pipe): SUB ESI, 4', start: 2 },
      { id: 'I4 (V-Pipe): INC EDI', start: 2 }
    ];
    let html = '';
    insts.forEach(inst => {
      html += `<tr><td class="left"><code>${inst.id}</code></td>`;
      for (let c = 1; c <= 6; c++) {
        const sIdx = c - inst.start;
        if (c <= clk && sIdx >= 0 && sIdx < 5) {
          const isCur = c === clk;
          html += `<td class="${isCur ? 'hl-active' : 'hl-toggle'}">${stages[sIdx].split(' ')[0]}</td>`;
        } else {
          html += '<td>-</td>';
        }
      }
      html += '</tr>';
    });
    pipeBody.innerHTML = html;
    if (clk === 0) pipeMsg.innerHTML = 'Click <strong>Next Clock Cycle</strong> to see Pentium issue <strong>2 instructions per clock</strong> into U and V pipes simultaneously!';
    else if (clk < 5) pipeMsg.innerHTML = `Clock Cycle <strong>#${clk}</strong>: Notice I1 (U-Pipe) and I2 (V-Pipe) advance in lockstep — true <strong>Superscalar</strong> execution!`;
    else if (clk === 5) pipeMsg.innerHTML = `Clock Cycle <strong>#5</strong>: Both I1 &amp; I2 complete Writeback simultaneously (<strong>CPI = 0.5</strong> vs 1.0 in 486)!`;
    else pipeMsg.innerHTML = `Clock Cycle <strong>#6</strong>: All 4 instructions completed in just 6 clock cycles!`;
  }

  btnStep.addEventListener('click', () => { clk = clk < 6 ? clk + 1 : 6; renderPipe(); });
  btnReset.addEventListener('click', () => { clk = 0; renderPipe(); });
  renderPipe();
}

// ============================================================
// 3. MODULE 3: ARM MOBILE AI WORKLOAD SIMULATOR
// ============================================================
function initArmAiSim() {
  const modelSel = document.getElementById('armModelSel');
  if (!modelSel) return;

  const outDiv = document.getElementById('armAiOut');
  const workloads = {
    VISION: { name: 'MobileNetV3 (Image Classification)', cpuMs: 42, neonMs: 14, npuMs: 1.8, cpuW: 3.2, npuW: 0.45 },
    VOICE: { name: 'Keyword Spotting / Speech Denoise', cpuMs: 28, neonMs: 9.5, npuMs: 1.1, cpuW: 2.1, npuW: 0.25 },
    CAMERA: { name: 'Real-Time Night-Mode HDR / Bokeh', cpuMs: 185, neonMs: 52, npuMs: 8.5, cpuW: 4.8, npuW: 0.9 }
  };

  function render() {
    const w = workloads[modelSel.value];
    const speedup = (w.cpuMs / w.npuMs).toFixed(1);
    const bar = (val, max, col) => `<div style="height:14px;width:${Math.max(6, Math.round((val/max)*100))}%;background:${col};border-radius:6px;"></div>`;
    outDiv.innerHTML = `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Execution Unit on ARM SoC</th><th>Latency (ms)</th><th>Visual Latency Bar (Shorter = Better)</th><th>Power Draw</th></tr></thead>
          <tbody>
            <tr><td class="left"><strong>Scalar Cortex-A CPU</strong></td><td>${w.cpuMs} ms</td><td class="left">${bar(w.cpuMs, w.cpuMs, '#ef4444')}</td><td>~${w.cpuW} W</td></tr>
            <tr><td class="left"><strong>Cortex-A + NEON SIMD (128-bit)</strong></td><td>${w.neonMs} ms</td><td class="left">${bar(w.neonMs, w.cpuMs, '#f59e0b')}</td><td>~${(w.cpuW*0.7).toFixed(1)} W</td></tr>
            <tr class="hl-active"><td class="left"><strong>Dedicated Arm Ethos NPU (INT8)</strong></td><td><strong>${w.npuMs} ms</strong></td><td class="left">${bar(w.npuMs, w.cpuMs, '#16a34a')}</td><td><strong>~${w.npuW} W</strong></td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout callout-success" style="margin-bottom:0;"><strong>Result for ${w.name}:</strong> Offloading INT8 matrix ops to the NPU achieves <strong>${speedup}&times; lower latency</strong> while drastically extending smartphone battery life!</div>
    `;
  }
  modelSel.addEventListener('change', render);
  render();
}

// ============================================================
// 4. MODULE 4: NVIDIA JETSON CPU vs GPU PARALLEL ANIMATOR
// ============================================================
function initJetsonSim() {
  const btnRun = document.getElementById('gpuRunBtn');
  if (!btnRun) return;

  const btnReset = document.getElementById('gpuResetBtn');
  const cpuGrid = document.getElementById('cpuTaskGrid');
  const gpuGrid = document.getElementById('gpuTaskGrid');
  const statEl = document.getElementById('gpuStatText');
  let timer = null;

  function drawCells(el, doneCount, total, activeIdx) {
    let html = '';
    for (let i = 0; i < total; i++) {
      const cls = i < doneCount ? 'background:#16a34a;color:#fff;' : (i === activeIdx ? 'background:#f59e0b;color:#fff;' : 'background:var(--surface);color:var(--text-muted);');
      html += `<div style="width:36px;height:36px;border:1px solid var(--border);border-radius:6px;display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:0.75rem;font-weight:700;${cls}">M${i}</div>`;
    }
    el.innerHTML = html;
  }

  function reset() {
    if (timer) { clearInterval(timer); timer = null; }
    drawCells(cpuGrid, 0, 16, -1);
    drawCells(gpuGrid, 0, 16, -1);
    statEl.innerHTML = 'Click <strong>Run 16 Neural MAC Ops</strong> to compare Sequential CPU execution vs Parallel CUDA/Tensor Core execution on NVIDIA Jetson.';
  }

  btnRun.addEventListener('click', () => {
    reset();
    let step = 0;
    timer = setInterval(() => {
      step++;
      // GPU finishes all 16 in parallel in 1-2 cycles; CPU takes 16 sequential steps
      const gpuDone = Math.min(16, step * 16);
      const cpuDone = Math.min(16, step);
      drawCells(gpuGrid, gpuDone, 16, -1);
      drawCells(cpuGrid, cpuDone, 16, cpuDone < 16 ? cpuDone : -1);
      if (step === 1) {
        statEl.innerHTML = `Cycle <strong>1</strong>: <span style="color:var(--success);font-weight:700;">Jetson GPU finished ALL 16 matrix ops in parallel!</span> CPU is still on op #1 of 16...`;
      } else if (step < 16) {
        statEl.innerHTML = `Cycle <strong>${step}</strong>: Jetson GPU already done (waiting for next camera frame) | CPU completed ${cpuDone}/16 ops...`;
      } else {
        statEl.innerHTML = `Cycle <strong>16</strong>: CPU finally finished! <strong>Parallel Speedup = 16&times;</strong> (On real Jetson AGX Orin with 2048 CUDA + 64 Tensor Cores, speedups exceed 50–100&times; for CNN/Transformer inference).`;
        clearInterval(timer); timer = null;
      }
    }, 240);
  });

  btnReset.addEventListener('click', reset);
  reset();
}

// ============================================================
// 5. MODULE 5: LIVE STEP-BY-STEP x86 & ARM ASSEMBLY SIMULATOR
// ============================================================
function initAsmSim() {
  const progSel = document.getElementById('asmProgSel');
  if (!progSel) return;

  const btnStep = document.getElementById('asmStepBtn');
  const btnReset = document.getElementById('asmResetBtn');
  const codeBox = document.getElementById('asmCodeDisplay');
  const regBox = document.getElementById('asmRegDisplay');
  const logEl = document.getElementById('asmStepLog');

  const programs = {
    X86_SUM: {
      arch: 'x86',
      lines: [
        'MOV EAX, 0      ; Sum accumulator = 0',
        'MOV ECX, 4      ; Loop counter = 4',
        'ADD EAX, ECX    ; EAX = EAX + ECX',
        'DEC ECX         ; ECX = ECX - 1',
        'JNZ LOOP (line 3) ; Jump if ECX != 0',
        'HLT             ; Final Sum in EAX = 10'
      ],
      init: () => ({ pc: 0, regs: { EAX: 0, ECX: 0, ZF: 0 }, done: false }),
      step: (s) => {
        const p = s.pc;
        let msg = '';
        if (p === 0) { s.regs.EAX = 0; s.pc = 1; msg = 'Loaded 0 into EAX (accumulator).'; }
        else if (p === 1) { s.regs.ECX = 4; s.pc = 2; msg = 'Loaded loop counter 4 into ECX.'; }
        else if (p === 2) { s.regs.EAX += s.regs.ECX; s.pc = 3; msg = `Added ECX (${s.regs.ECX}) to EAX &rarr; EAX = ${s.regs.EAX}.`; }
        else if (p === 3) { s.regs.ECX -= 1; s.regs.ZF = s.regs.ECX === 0 ? 1 : 0; s.pc = 4; msg = `Decremented ECX to ${s.regs.ECX}. Zero Flag ZF = ${s.regs.ZF}.`; }
        else if (p === 4) {
          if (s.regs.ZF === 0) { s.pc = 2; msg = 'ZF = 0 (not zero) &rarr; Branch taken back to ADD instruction!'; }
          else { s.pc = 5; msg = 'ZF = 1 (zero reached) &rarr; Loop terminates!'; }
        } else { s.done = true; msg = `Program Halted! Final Sum (4+3+2+1) = <strong>${s.regs.EAX}</strong> in EAX.`; }
        return msg;
      }
    },
    ARM_ADD: {
      arch: 'ARM',
      lines: [
        'MOV R0, #15     ; R0 = 15 (Immediate)',
        'MOV R1, #27     ; R1 = 27 (Immediate)',
        'ADD R2, R0, R1  ; 3-Operand RISC: R2 = R0 + R1',
        'SUB R3, R2, #10 ; R3 = R2 - 10',
        'LSL R4, R3, #1  ; Barrel Shifter: R4 = R3 * 2',
        'B .             ; Halt (Result R4 = 64)'
      ],
      init: () => ({ pc: 0, regs: { R0: 0, R1: 0, R2: 0, R3: 0, R4: 0 }, done: false }),
      step: (s) => {
        const p = s.pc;
        let msg = '';
        if (p === 0) { s.regs.R0 = 15; s.pc = 1; msg = 'MOV R0, #15 &rarr; R0 = 15.'; }
        else if (p === 1) { s.regs.R1 = 27; s.pc = 2; msg = 'MOV R1, #27 &rarr; R1 = 27.'; }
        else if (p === 2) { s.regs.R2 = s.regs.R0 + s.regs.R1; s.pc = 3; msg = '3-Operand ADD: R2 = 15 + 27 = 42 (R0 & R1 preserved!).'; }
        else if (p === 3) { s.regs.R3 = s.regs.R2 - 10; s.pc = 4; msg = 'SUB R3, R2, #10 &rarr; R3 = 32.'; }
        else if (p === 4) { s.regs.R4 = s.regs.R3 << 1; s.pc = 5; msg = 'Logical Shift Left by 1 (Multiply by 2) &rarr; R4 = 64.'; }
        else { s.done = true; msg = 'Execution complete! Notice ARM 3-operand RISC instructions keep source registers intact.'; }
        return msg;
      }
    }
  };

  let state = null;
  let prevRegs = {};

  function render(msg) {
    const prog = programs[progSel.value];
    codeBox.innerHTML = prog.lines.map((ln, idx) =>
      `<span class="${idx === state.pc ? 'line-hl' : ''}">${idx + 1}. ${ln}</span>`
    ).join('\n');

    regBox.innerHTML = Object.entries(state.regs).map(([k, v]) => {
      const chg = prevRegs[k] !== undefined && prevRegs[k] !== v;
      return `<div class="reg-box ${chg ? 'changed' : ''}"><div class="reg-lbl">${k}</div><div class="reg-val">${v} <span style="font-size:0.74rem;color:var(--text-muted);">(0x${v.toString(16).toUpperCase()})</span></div></div>`;
    }).join('');
    if (msg) logEl.innerHTML = msg;
  }

  function reset() {
    state = programs[progSel.value].init();
    prevRegs = { ...state.regs };
    render('Ready! Click <strong>Step Instruction</strong> to execute one instruction at a time.');
  }

  btnStep.addEventListener('click', () => {
    if (state.done) return;
    prevRegs = { ...state.regs };
    const msg = programs[progSel.value].step(state);
    render(msg);
  });
  btnReset.addEventListener('click', reset);
  progSel.addEventListener('change', reset);
  reset();
}

document.addEventListener('DOMContentLoaded', () => {
  initIntelTimeline();
  initPentiumSim();
  initArmAiSim();
  initJetsonSim();
  initAsmSim();
});
