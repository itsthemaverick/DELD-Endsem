// Interactive Simulators for Digital Sequential Circuits Study Guide

// ============================================================
// 1. MODULE 1: FLIP-FLOP SIMULATOR (SR, JK, D, T, MSJK)
// ============================================================
function initFlipFlopSim() {
  const root = document.getElementById('ffSimRoot');
  if (!root) return;

  let ffType = 'JK';
  let inA = 0, inB = 0; // S/R or J/K or D or T
  let Q = 0, masterQ = 0;
  let invalid = false;
  let clkHistory = [0];
  let aHistory = [0];
  let bHistory = [0];
  let qHistory = [0];

  const typeSel = document.getElementById('ffTypeSelect');
  const btnA = document.getElementById('ffBtnA');
  const btnB = document.getElementById('ffBtnB');
  const btnClk = document.getElementById('ffBtnClk');
  const btnReset = document.getElementById('ffBtnReset');
  const statusEl = document.getElementById('ffStatusText');
  const qValEl = document.getElementById('ffQVal');
  const qBarEl = document.getElementById('ffQBarVal');
  const qLed = document.getElementById('ffQLed');
  const qBarLed = document.getElementById('ffQBarLed');
  const masterBox = document.getElementById('ffMasterBox');
  const masterValEl = document.getElementById('ffMasterVal');

  function updateUI(actionMsg) {
    const labels = {
      SR: ['S', 'R'],
      JK: ['J', 'K'],
      MSJK: ['J', 'K'],
      D: ['D', null],
      T: ['T', null]
    }[ffType];

    btnA.textContent = `${labels[0]} = ${inA}`;
    btnA.className = `btn btn-toggle ${inA ? 'on' : 'off'}`;

    if (labels[1]) {
      btnB.style.display = 'inline-block';
      btnB.textContent = `${labels[1]} = ${inB}`;
      btnB.className = `btn btn-toggle ${inB ? 'on' : 'off'}`;
    } else {
      btnB.style.display = 'none';
    }

    masterBox.style.display = ffType === 'MSJK' ? 'block' : 'none';
    masterValEl.textContent = masterQ;

    qValEl.textContent = invalid ? '?' : Q;
    qBarEl.textContent = invalid ? '?' : (1 - Q);
    qLed.className = invalid ? 'led red' : (Q ? 'led on' : 'led');
    qBarLed.className = invalid ? 'led red' : (!Q ? 'led on' : 'led');

    if (actionMsg) statusEl.innerHTML = actionMsg;

    const sigs = [
      { label: 'CLK', data: clkHistory, color: '#f59e0b', isClock: true },
      { label: labels[0], data: aHistory, color: '#38bdf8' }
    ];
    if (labels[1]) sigs.push({ label: labels[1], data: bHistory, color: '#a78bfa' });
    sigs.push({ label: 'Q', data: qHistory, color: '#22c55e' });

    window.drawTimingDiagram('ffWaveCanvas', sigs);
  }

  function pushWave() {
    clkHistory.push(1);
    aHistory.push(inA);
    bHistory.push(inB);
    qHistory.push(invalid ? 0 : Q);
    if (clkHistory.length > 14) {
      clkHistory.shift(); aHistory.shift(); bHistory.shift(); qHistory.shift();
    }
  }

  btnA.addEventListener('click', () => { inA = 1 - inA; updateUI(); });
  btnB.addEventListener('click', () => { inB = 1 - inB; updateUI(); });

  typeSel.addEventListener('change', () => {
    ffType = typeSel.value;
    inA = 0; inB = 0; Q = 0; masterQ = 0; invalid = false;
    clkHistory = [0]; aHistory = [0]; bHistory = [0]; qHistory = [0];
    updateUI(`Switched to <strong>${ffType} Flip-Flop</strong>. Toggle inputs and press Clock Pulse.`);
  });

  btnClk.addEventListener('click', () => {
    invalid = false;
    let msg = '';
    if (ffType === 'SR') {
      if (inA === 0 && inB === 0) msg = 'S=0, R=0 &rarr; <strong>No Change (Hold)</strong>: Q stays ' + Q;
      else if (inA === 0 && inB === 1) { Q = 0; msg = 'S=0, R=1 &rarr; <strong>Reset</strong>: Q = 0, Q\' = 1'; }
      else if (inA === 1 && inB === 0) { Q = 1; msg = 'S=1, R=0 &rarr; <strong>Set</strong>: Q = 1, Q\' = 0'; }
      else { invalid = true; msg = '<span style="color:var(--danger)">S=1, R=1 &rarr; <strong>INVALID / Forbidden State!</strong> Both Q and Q\' try to go same level.</span>'; }
    } else if (ffType === 'JK') {
      if (inA === 0 && inB === 0) msg = 'J=0, K=0 &rarr; <strong>No Change (Hold)</strong>: Q stays ' + Q;
      else if (inA === 0 && inB === 1) { Q = 0; msg = 'J=0, K=1 &rarr; <strong>Reset</strong>: Q = 0'; }
      else if (inA === 1 && inB === 0) { Q = 1; msg = 'J=1, K=0 &rarr; <strong>Set</strong>: Q = 1'; }
      else { Q = 1 - Q; msg = 'J=1, K=1 &rarr; <strong>Toggle!</strong> Q flipped to ' + Q + ' (Edge-triggered avoids race-around)'; }
    } else if (ffType === 'MSJK') {
      // Master latches on HIGH clock, Slave updates on falling edge
      if (inA === 0 && inB === 0) { masterQ = Q; msg = 'CLK=1: Master holds ' + masterQ + ' &rarr; CLK=0: Slave outputs Q = ' + Q; }
      else if (inA === 0 && inB === 1) { masterQ = 0; Q = masterQ; msg = 'CLK=1: Master resets to 0 &rarr; CLK=0: Slave copies Q = 0'; }
      else if (inA === 1 && inB === 0) { masterQ = 1; Q = masterQ; msg = 'CLK=1: Master sets to 1 &rarr; CLK=0: Slave copies Q = 1'; }
      else { masterQ = 1 - Q; Q = masterQ; msg = 'CLK=1: Master toggles to ' + masterQ + ' &rarr; CLK=0: Slave copies Q = ' + Q + ' (<strong>No Race-Around!</strong>)'; }
    } else if (ffType === 'D') {
      Q = inA;
      msg = `D=${inA} &rarr; <strong>Transparent / Delay</strong>: Q follows D (${Q}) at clock edge.`;
    } else if (ffType === 'T') {
      if (inA === 0) msg = 'T=0 &rarr; <strong>Hold</strong>: Q remains ' + Q;
      else { Q = 1 - Q; msg = 'T=1 &rarr; <strong>Toggle!</strong> Q flipped to ' + Q; }
    }
    pushWave();
    updateUI(msg);
  });

  btnReset.addEventListener('click', () => {
    inA = 0; inB = 0; Q = 0; masterQ = 0; invalid = false;
    clkHistory = [0]; aHistory = [0]; bHistory = [0]; qHistory = [0];
    updateUI('Flip-Flop cleared (Q = 0).');
  });

  updateUI('Select a Flip-Flop, set inputs, and click <strong>Trigger Clock</strong> to see live behavior and timing waveform.');
}

// ============================================================
// 2. MODULE 2: FLIP-FLOP CONVERSION EXPLORER
// ============================================================
function initConversionSim() {
  const fromSel = document.getElementById('convFrom');
  const toSel = document.getElementById('convTo');
  const outDiv = document.getElementById('convOutput');
  if (!fromSel || !toSel || !outDiv) return;

  const conversions = {
    'SR_JK': {
      eq: 'S = J &middot; Q&#772;<sub>n</sub> &nbsp;&nbsp;|&nbsp;&nbsp; R = K &middot; Q<sub>n</sub>',
      gates: 'Two 2-input AND gates: feed (J, Q\') to S and (K, Q) to R.',
      cols: ['J', 'K', 'Q<sub>n</sub>', 'Q<sub>n+1</sub>', 'S', 'R'],
      rows: [
        [0,0,0,0,0,'X'], [0,0,1,1,'X',0],
        [0,1,0,0,0,'X'], [0,1,1,0,0,1],
        [1,0,0,1,1,0],   [1,0,1,1,'X',0],
        [1,1,0,1,1,0],   [1,1,1,0,0,1]
      ]
    },
    'SR_D': {
      eq: 'S = D &nbsp;&nbsp;|&nbsp;&nbsp; R = D&#772;',
      gates: 'One NOT gate: connect D directly to S, and D\' via inverter to R.',
      cols: ['D', 'Q<sub>n</sub>', 'Q<sub>n+1</sub>', 'S', 'R'],
      rows: [
        [0,0,0,0,'X'], [0,1,0,0,1],
        [1,0,1,1,0],   [1,1,1,'X',0]
      ]
    },
    'SR_T': {
      eq: 'S = T &middot; Q&#772;<sub>n</sub> &nbsp;&nbsp;|&nbsp;&nbsp; R = T &middot; Q<sub>n</sub>',
      gates: 'Two 2-input AND gates: feed (T, Q\') to S and (T, Q) to R.',
      cols: ['T', 'Q<sub>n</sub>', 'Q<sub>n+1</sub>', 'S', 'R'],
      rows: [
        [0,0,0,0,'X'], [0,1,1,'X',0],
        [1,0,1,1,0],   [1,1,0,0,1]
      ]
    },
    'JK_SR': {
      eq: 'J = S &nbsp;&nbsp;|&nbsp;&nbsp; K = R &nbsp;&nbsp;(S=R=1 is don\'t care)',
      gates: 'Direct wire connection: S &rarr; J and R &rarr; K (no external gates needed!).',
      cols: ['S', 'R', 'Q<sub>n</sub>', 'Q<sub>n+1</sub>', 'J', 'K'],
      rows: [
        [0,0,0,0,0,'X'], [0,0,1,1,'X',0],
        [0,1,0,0,0,'X'], [0,1,1,0,'X',1],
        [1,0,0,1,1,'X'], [1,0,1,1,'X',0],
        [1,1,0,'X','X','X'], [1,1,1,'X','X','X']
      ]
    },
    'JK_D': {
      eq: 'J = D &nbsp;&nbsp;|&nbsp;&nbsp; K = D&#772;',
      gates: 'One NOT gate: connect D to J, and inverted D\' to K.',
      cols: ['D', 'Q<sub>n</sub>', 'Q<sub>n+1</sub>', 'J', 'K'],
      rows: [
        [0,0,0,0,'X'], [0,1,0,'X',1],
        [1,0,1,1,'X'], [1,1,1,'X',0]
      ]
    },
    'JK_T': {
      eq: 'J = T &nbsp;&nbsp;|&nbsp;&nbsp; K = T',
      gates: 'Short J and K together and connect to T (zero external gates!).',
      cols: ['T', 'Q<sub>n</sub>', 'Q<sub>n+1</sub>', 'J', 'K'],
      rows: [
        [0,0,0,0,'X'], [0,1,1,'X',0],
        [1,0,1,1,'X'], [1,1,0,'X',1]
      ]
    },
    'D_SR': {
      eq: 'D = S + R&#772; &middot; Q<sub>n</sub>',
      gates: 'One NOT gate (for R\'), one AND gate (R\'&middot;Q), and one OR gate.',
      cols: ['S', 'R', 'Q<sub>n</sub>', 'Q<sub>n+1</sub>', 'D'],
      rows: [
        [0,0,0,0,0], [0,0,1,1,1],
        [0,1,0,0,0], [0,1,1,0,0],
        [1,0,0,1,1], [1,0,1,1,1],
        [1,1,0,'X','X'], [1,1,1,'X','X']
      ]
    },
    'D_JK': {
      eq: 'D = J &middot; Q&#772;<sub>n</sub> + K&#772; &middot; Q<sub>n</sub>',
      gates: 'One NOT gate (K\'), two AND gates (J&middot;Q\', K\'&middot;Q), and one OR gate.',
      cols: ['J', 'K', 'Q<sub>n</sub>', 'Q<sub>n+1</sub>', 'D'],
      rows: [
        [0,0,0,0,0], [0,0,1,1,1],
        [0,1,0,0,0], [0,1,1,0,0],
        [1,0,0,1,1], [1,0,1,1,1],
        [1,1,0,1,1], [1,1,1,0,0]
      ]
    },
    'D_T': {
      eq: 'D = T &oplus; Q<sub>n</sub> = T&middot;Q&#772;<sub>n</sub> + T&#772;&middot;Q<sub>n</sub>',
      gates: 'One 2-input XOR gate with inputs T and Q feeding D.',
      cols: ['T', 'Q<sub>n</sub>', 'Q<sub>n+1</sub>', 'D'],
      rows: [
        [0,0,0,0], [0,1,1,1],
        [1,0,1,1], [1,1,0,0]
      ]
    },
    'T_SR': {
      eq: 'T = S &middot; Q&#772;<sub>n</sub> + R &middot; Q<sub>n</sub>',
      gates: 'Two AND gates (S&middot;Q\', R&middot;Q) feeding one OR gate into T.',
      cols: ['S', 'R', 'Q<sub>n</sub>', 'Q<sub>n+1</sub>', 'T'],
      rows: [
        [0,0,0,0,0], [0,0,1,1,0],
        [0,1,0,0,0], [0,1,1,0,1],
        [1,0,0,1,1], [1,0,1,1,0],
        [1,1,0,'X','X'], [1,1,1,'X','X']
      ]
    },
    'T_JK': {
      eq: 'T = J &middot; Q&#772;<sub>n</sub> + K &middot; Q<sub>n</sub>',
      gates: 'Two AND gates (J&middot;Q\', K&middot;Q) feeding one OR gate into T.',
      cols: ['J', 'K', 'Q<sub>n</sub>', 'Q<sub>n+1</sub>', 'T'],
      rows: [
        [0,0,0,0,0], [0,0,1,1,0],
        [0,1,0,0,0], [0,1,1,0,1],
        [1,0,0,1,1], [1,0,1,1,0],
        [1,1,0,1,1], [1,1,1,0,1]
      ]
    },
    'T_D': {
      eq: 'T = D &oplus; Q<sub>n</sub> = D&middot;Q&#772;<sub>n</sub> + D&#772;&middot;Q<sub>n</sub>',
      gates: 'One 2-input XOR gate with inputs D and Q feeding T.',
      cols: ['D', 'Q<sub>n</sub>', 'Q<sub>n+1</sub>', 'T'],
      rows: [
        [0,0,0,0], [0,1,0,1],
        [1,0,1,1], [1,1,1,0]
      ]
    }
  };

  function render() {
    const f = fromSel.value;
    const t = toSel.value;
    if (f === t) {
      outDiv.innerHTML = `<div class="callout callout-warn">Available FF and Required FF are both <strong>${f}</strong> — no conversion needed! Pick two different flip-flops.</div>`;
      return;
    }
    const data = conversions[`${f}_${t}`];
    let thead = '<tr>' + data.cols.map(c => `<th>${c}</th>`).join('') + '</tr>';
    let tbody = data.rows.map(r => '<tr>' + r.map(v => `<td>${v}</td>`).join('') + '</tr>').join('');

    outDiv.innerHTML = `
      <div class="eq-box"><strong>Simplified Excitation Equation(s) (${f} &rarr; ${t}):</strong><br>${data.eq}</div>
      <p><strong>Hardware Implementation:</strong> ${data.gates}</p>
      <div class="table-wrap"><table><thead>${thead}</thead><tbody>${tbody}</tbody></table></div>
    `;
  }

  fromSel.addEventListener('change', render);
  toSel.addEventListener('change', render);
  render();
}

// ============================================================
// 3. MODULE 3: SHIFT REGISTER / RING / JOHNSON SIMULATOR
// ============================================================
function initShiftRegSim() {
  const modeSel = document.getElementById('srModeSelect');
  if (!modeSel) return;

  let bits = [1, 0, 0, 0];
  let serialIn = 1;
  let clkCount = 0;
  let timer = null;
  let hist = { clk: [0], q0: [1], q1: [0], q2: [0], q3: [0] };

  const btnSerial = document.getElementById('srSerialBtn');
  const btnClk = document.getElementById('srClkBtn');
  const btnAuto = document.getElementById('srAutoBtn');
  const btnReset = document.getElementById('srResetBtn');
  const parallelInput = document.getElementById('srParallelInput');
  const parallelWrap = document.getElementById('srParallelWrap');
  const serialWrap = document.getElementById('srSerialWrap');
  const logEl = document.getElementById('srLog');

  function render(flash) {
    for (let i = 0; i < 4; i++) {
      const box = document.getElementById(`srBit${i}`);
      const val = document.getElementById(`srVal${i}`);
      if (!box || !val) continue;
      val.textContent = bits[i];
      box.className = 'ff-stage' + (bits[i] ? ' bit-1' : '') + (flash ? ' pulse' : '');
      if (flash) setTimeout(() => box.classList.remove('pulse'), 220);
    }
    btnSerial.textContent = `Serial In = ${serialIn}`;
    btnSerial.className = `btn btn-toggle ${serialIn ? 'on' : 'off'}`;

    const mode = modeSel.value;
    parallelWrap.style.display = mode === 'PLOAD' ? 'inline-flex' : 'none';
    serialWrap.style.display = (mode === 'S_RIGHT' || mode === 'S_LEFT') ? 'inline-flex' : 'none';

    window.drawTimingDiagram('srWaveCanvas', [
      { label: 'CLK', data: hist.clk, color: '#f59e0b', isClock: true },
      { label: 'Q0 (A)', data: hist.q0, color: '#38bdf8' },
      { label: 'Q1 (B)', data: hist.q1, color: '#22c55e' },
      { label: 'Q2 (C)', data: hist.q2, color: '#a78bfa' },
      { label: 'Q3 (D)', data: hist.q3, color: '#f472b6' }
    ]);
  }

  function step() {
    const mode = modeSel.value;
    clkCount++;
    if (mode === 'S_RIGHT') {
      bits = [serialIn, bits[0], bits[1], bits[2]];
      logEl.innerHTML = `CLK #${clkCount}: Shifted <strong>Right</strong> (Serial In = ${serialIn}) &rarr; [${bits.join('')}]`;
    } else if (mode === 'S_LEFT') {
      bits = [bits[1], bits[2], bits[3], serialIn];
      logEl.innerHTML = `CLK #${clkCount}: Shifted <strong>Left</strong> (Serial In = ${serialIn}) &rarr; [${bits.join('')}]`;
    } else if (mode === 'PLOAD') {
      const txt = (parallelInput.value || '1010').replace(/[^01]/g, '').padEnd(4, '0').slice(0, 4);
      bits = txt.split('').map(Number);
      logEl.innerHTML = `CLK #${clkCount}: <strong>Parallel Loaded</strong> [${bits.join('')}] simultaneously!`;
    } else if (mode === 'HOLD') {
      logEl.innerHTML = `CLK #${clkCount}: <strong>Hold / Inhibit</strong> (S1=0, S0=0) &rarr; Data retained [${bits.join('')}]`;
    } else if (mode === 'RING') {
      const fb = bits[3];
      bits = [fb, bits[0], bits[1], bits[2]];
      logEl.innerHTML = `CLK #${clkCount}: <strong>Ring Counter</strong> (Q3 &rarr; D0 feedback = ${fb}) &rarr; [${bits.join('')}] (4 unique states)`;
    } else if (mode === 'JOHNSON') {
      const fb = 1 - bits[3];
      bits = [fb, bits[0], bits[1], bits[2]];
      logEl.innerHTML = `CLK #${clkCount}: <strong>Johnson Counter</strong> (Q3' &rarr; D0 inverted feedback = ${fb}) &rarr; [${bits.join('')}] (8 unique states)`;
    }

    hist.clk.push(1);
    hist.q0.push(bits[0]); hist.q1.push(bits[1]); hist.q2.push(bits[2]); hist.q3.push(bits[3]);
    if (hist.clk.length > 14) {
      ['clk','q0','q1','q2','q3'].forEach(k => hist[k].shift());
    }
    render(true);
  }

  function resetReg() {
    if (timer) { clearInterval(timer); timer = null; btnAuto.textContent = 'Auto Run'; }
    clkCount = 0;
    const mode = modeSel.value;
    bits = mode === 'RING' ? [1, 0, 0, 0] : [0, 0, 0, 0];
    hist = { clk: [0], q0: [bits[0]], q1: [bits[1]], q2: [bits[2]], q3: [bits[3]] };
    logEl.innerHTML = `Reset for <strong>${modeSel.options[modeSel.selectedIndex].text}</strong> &rarr; Initial state [${bits.join('')}]`;
    render(false);
  }

  btnSerial.addEventListener('click', () => { serialIn = 1 - serialIn; render(false); });
  btnClk.addEventListener('click', step);
  btnReset.addEventListener('click', resetReg);
  modeSel.addEventListener('change', resetReg);
  btnAuto.addEventListener('click', () => {
    if (timer) {
      clearInterval(timer); timer = null; btnAuto.textContent = 'Auto Run';
    } else {
      timer = setInterval(step, 850);
      btnAuto.textContent = 'Pause';
    }
  });

  resetReg();
}

// ============================================================
// 4. MODULE 4: ASYNC RIPPLE vs SYNC COUNTER SIMULATOR
// ============================================================
function initCounterSim() {
  const typeSel = document.getElementById('cntTypeSelect');
  if (!typeSel) return;

  let count = 0;
  let timer = null;
  let hist = { clk: [0], q0: [0], q1: [0], q2: [0], q3: [0] };

  const dirSel = document.getElementById('cntDirSelect');
  const btnClk = document.getElementById('cntClkBtn');
  const btnAuto = document.getElementById('cntAutoBtn');
  const btnReset = document.getElementById('cntResetBtn');
  const decEl = document.getElementById('cntDecimal');
  const infoEl = document.getElementById('cntInfo');

  function showBits(val, rippleAnim) {
    const b = [val & 1, (val >> 1) & 1, (val >> 2) & 1, (val >> 3) & 1];
    decEl.textContent = `${val} (Binary: ${b[3]}${b[2]}${b[1]}${b[0]})`;

    if (rippleAnim) {
      // Visually cascade FF0 -> FF1 -> FF2 -> FF3 with 130ms propagation delay
      [0, 1, 2, 3].forEach(i => {
        setTimeout(() => {
          const box = document.getElementById(`cntBit${i}`);
          const vEl = document.getElementById(`cntVal${i}`);
          if (vEl) vEl.textContent = b[i];
          if (box) {
            box.className = 'ff-stage pulse' + (b[i] ? ' bit-1' : '');
            setTimeout(() => box.classList.remove('pulse'), 180);
          }
        }, i * 130);
      });
    } else {
      [0, 1, 2, 3].forEach(i => {
        const box = document.getElementById(`cntBit${i}`);
        const vEl = document.getElementById(`cntVal${i}`);
        if (vEl) vEl.textContent = b[i];
        if (box) {
          box.className = 'ff-stage pulse' + (b[i] ? ' bit-1' : '');
          setTimeout(() => box.classList.remove('pulse'), 180);
        }
      });
    }

    window.drawTimingDiagram('cntWaveCanvas', [
      { label: 'CLK', data: hist.clk, color: '#f59e0b', isClock: true },
      { label: 'Q0 (LSB)', data: hist.q0, color: '#38bdf8' },
      { label: 'Q1', data: hist.q1, color: '#22c55e' },
      { label: 'Q2', data: hist.q2, color: '#a78bfa' },
      { label: 'Q3 (MSB)', data: hist.q3, color: '#f472b6' }
    ]);
  }

  function step() {
    const isAsync = typeSel.value === 'ASYNC';
    const isUp = dirSel.value === 'UP';
    count = isUp ? (count + 1) % 16 : (count + 15) % 16;

    hist.clk.push(1);
    hist.q0.push(count & 1);
    hist.q1.push((count >> 1) & 1);
    hist.q2.push((count >> 2) & 1);
    hist.q3.push((count >> 3) & 1);
    if (hist.clk.length > 16) ['clk','q0','q1','q2','q3'].forEach(k => hist[k].shift());

    infoEl.innerHTML = isAsync
      ? `<strong>Asynchronous Ripple (${isUp ? 'UP' : 'DOWN'}):</strong> Watch FF0 &rarr; FF1 &rarr; FF2 &rarr; FF3 update sequentially with cumulative propagation delay (4 &times; t<sub>pd</sub>).`
      : `<strong>Synchronous (${isUp ? 'UP' : 'DOWN'}):</strong> All 4 Flip-Flops share a common clock and update <em>simultaneously</em> (delay = 1 &times; t<sub>pd</sub>).`;
    showBits(count, isAsync);
  }

  function reset() {
    if (timer) { clearInterval(timer); timer = null; btnAuto.textContent = 'Auto Run'; }
    count = 0;
    hist = { clk: [0], q0: [0], q1: [0], q2: [0], q3: [0] };
    infoEl.innerHTML = 'Counter reset to 0000. Click <strong>Clock Pulse</strong> to compare Asynchronous Ripple vs Synchronous clocking.';
    showBits(0, false);
  }

  btnClk.addEventListener('click', step);
  btnReset.addEventListener('click', reset);
  btnAuto.addEventListener('click', () => {
    if (timer) { clearInterval(timer); timer = null; btnAuto.textContent = 'Auto Run'; }
    else { timer = setInterval(step, 900); btnAuto.textContent = 'Pause'; }
  });
  reset();
}

// ============================================================
// 5. MODULE 5: MOD-N / IC 7490 / PRESETTABLE COUNTER SIMULATOR
// ============================================================
function initMod7490Sim() {
  const modSel = document.getElementById('modSelect');
  if (!modSel) return;

  let count = 0;
  let timer = null;
  const presetInput = document.getElementById('presetValInput');
  const presetBtn = document.getElementById('presetLoadBtn');
  const btnClk = document.getElementById('modClkBtn');
  const btnAuto = document.getElementById('modAutoBtn');
  const btnReset = document.getElementById('modResetBtn');
  const segDisplay = document.getElementById('mod7Seg');
  const statusEl = document.getElementById('modStatus');

  function updateView(flashedReset) {
    const bits = [count & 1, (count >> 1) & 1, (count >> 2) & 1, (count >> 3) & 1];
    ['A','B','C','D'].forEach((ch, idx) => {
      const box = document.getElementById(`modBox${ch}`);
      const val = document.getElementById(`modVal${ch}`);
      if (val) val.textContent = bits[idx];
      if (box) {
        box.className = 'ff-stage' + (bits[idx] ? ' bit-1' : '') + (flashedReset ? ' reset-flash' : '');
        if (flashedReset) setTimeout(() => box.classList.remove('reset-flash'), 400);
      }
    });
    if (segDisplay) segDisplay.textContent = count.toString(10);
  }

  function step() {
    const mod = parseInt(modSel.value, 10);
    const next = count + 1;
    if (next >= mod) {
      const resetBin = next.toString(2).padStart(4, '0');
      count = 0;
      statusEl.innerHTML = `<span style="color:var(--danger);font-weight:700;">RESET TRIGGERED!</span> Transient state <code>${resetBin}</code> (decimal ${next}) activated Reset Gate (R0(1)=R0(2)=1) &rarr; asynchronously cleared to <code>0000</code>!`;
      updateView(true);
    } else {
      count = next;
      statusEl.innerHTML = `Counting in <strong>MOD-${mod}</strong> mode (valid states: 0 to ${mod - 1}). Current: <strong>${count}</strong> (<code>${count.toString(2).padStart(4,'0')}</code>).`;
      updateView(false);
    }
  }

  presetBtn.addEventListener('click', () => {
    const mod = parseInt(modSel.value, 10);
    let p = parseInt(presetInput.value, 10);
    if (isNaN(p) || p < 0) p = 0;
    if (p >= mod) p = mod - 1;
    count = p;
    statusEl.innerHTML = `<strong>Asynchronous Parallel Load (PL' = 0):</strong> Counter preset to <strong>${count}</strong> (<code>${count.toString(2).padStart(4,'0')}</code>).`;
    updateView(false);
  });

  btnClk.addEventListener('click', step);
  btnReset.addEventListener('click', () => {
    if (timer) { clearInterval(timer); timer = null; btnAuto.textContent = 'Auto Run'; }
    count = 0;
    statusEl.innerHTML = 'Counter cleared to 0000.';
    updateView(false);
  });
  modSel.addEventListener('change', () => {
    count = 0;
    statusEl.innerHTML = `Configured as <strong>MOD-${modSel.value}</strong> counter.`;
    updateView(false);
  });
  btnAuto.addEventListener('click', () => {
    if (timer) { clearInterval(timer); timer = null; btnAuto.textContent = 'Auto Run'; }
    else { timer = setInterval(step, 850); btnAuto.textContent = 'Pause'; }
  });

  updateView(false);
}

// ============================================================
// 6. MODULE 6: MOORE vs MEALY "101" SEQUENCE DETECTOR SIMULATOR
// ============================================================
function initFsmSim() {
  const modelSel = document.getElementById('fsmModelSelect');
  if (!modelSel) return;

  const inputEl = document.getElementById('fsmBitStream');
  const btnStep = document.getElementById('fsmStepBtn');
  const btnReset = document.getElementById('fsmResetBtn');
  const logEl = document.getElementById('fsmLog');
  const stateBadge = document.getElementById('fsmCurState');
  const outBadge = document.getElementById('fsmCurOut');
  const traceEl = document.getElementById('fsmTrace');

  let state = 'S0';
  let idx = 0;
  let outputs = [];

  // Overlapping "101" detector transitions
  const mealy = {
    S0: { 0: ['S0', 0], 1: ['S1', 0] },
    S1: { 0: ['S2', 0], 1: ['S1', 0] },
    S2: { 0: ['S0', 0], 1: ['S1', 1] } // detects 101 -> output 1 immediately on transition!
  };
  const moore = {
    S0: { out: 0, 0: 'S0', 1: 'S1' },
    S1: { out: 0, 0: 'S2', 1: 'S1' },
    S2: { out: 0, 0: 'S0', 1: 'S3' },
    S3: { out: 1, 0: 'S2', 1: 'S1' } // output 1 belongs to state S3
  };

  function highlightSvg() {
    const model = modelSel.value;
    document.getElementById('svgMealyBox').style.display = model === 'MEALY' ? 'block' : 'none';
    document.getElementById('svgMooreBox').style.display = model === 'MOORE' ? 'block' : 'none';

    document.querySelectorAll('.fsm-node').forEach(el => {
      el.setAttribute('fill', '#1e293b');
      el.setAttribute('stroke', '#38bdf8');
      el.setAttribute('stroke-width', '2.5');
    });
    const active = document.getElementById(`${model === 'MEALY' ? 'mNode' : 'moNode'}_${state}`);
    if (active) {
      active.setAttribute('fill', '#16a34a');
      active.setAttribute('stroke', '#bbf7d0');
      active.setAttribute('stroke-width', '4');
    }
  }

  function reset() {
    state = 'S0';
    idx = 0;
    outputs = [];
    stateBadge.textContent = 'S0';
    outBadge.textContent = '0';
    traceEl.innerHTML = 'Input Stream: <em>ready</em>';
    logEl.innerHTML = `Reset <strong>${modelSel.value}</strong> "101" Overlapping Detector to state <strong>S0</strong>.`;
    highlightSvg();
  }

  function step() {
    const stream = (inputEl.value || '1011010').replace(/[^01]/g, '');
    if (!stream.length) return;
    if (idx >= stream.length) {
      logEl.innerHTML = 'End of bitstream reached! Click <strong>Reset</strong> to run again.';
      return;
    }
    const bit = parseInt(stream[idx], 10);
    const model = modelSel.value;
    const prev = state;
    let out = 0;

    if (model === 'MEALY') {
      const [nextS, y] = mealy[state][bit];
      state = nextS;
      out = y;
    } else {
      state = moore[state][bit];
      out = moore[state].out;
    }

    outputs.push(out);
    idx++;
    stateBadge.textContent = state;
    outBadge.textContent = out;
    outBadge.style.color = out === 1 ? 'var(--success)' : 'var(--text)';

    const highlightedStream = stream.split('').map((c, i) =>
      i === idx - 1 ? `<strong style="background:var(--primary);color:#fff;padding:0 4px;border-radius:4px;">${c}</strong>` : c
    ).join(' ');
    traceEl.innerHTML = `Input: ${highlightedStream}<br>Output: <code>${outputs.join(' ')}</code>`;

    logEl.innerHTML = `Step ${idx}: Read <code>${bit}</code> | Transition <strong>${prev} &rarr; ${state}</strong> | Output Y = <strong>${out}</strong>` +
      (out === 1 ? ' <span style="color:var(--success);font-weight:700;">(&#10004; "101" DETECTED!)</span>' : '');
    highlightSvg();
  }

  btnStep.addEventListener('click', step);
  btnReset.addEventListener('click', reset);
  modelSel.addEventListener('change', reset);
  reset();
}

document.addEventListener('DOMContentLoaded', () => {
  initFlipFlopSim();
  initConversionSim();
  initShiftRegSim();
  initCounterSim();
  initMod7490Sim();
  initFsmSim();
});
