// Interactive Simulators for Unit II: Combinational Logic Design

// ============================================================
// 1. MODULE 1: CODE INSPECTOR & HAMMING(7,4) SIMULATOR
// ============================================================
function initCodeHammingSim() {
  const decInput = document.getElementById('codeDecInput');
  if (!decInput) return;

  const codeOut = document.getElementById('codeTableOut');
  const hamDataEl = document.getElementById('hamDataInput');
  const hamParitySel = document.getElementById('hamParityType');
  const hamBitsRow = document.getElementById('hamBitsRow');
  const hamStatus = document.getElementById('hamStatus');
  const hamFixBtn = document.getElementById('hamFixBtn');

  const c2421 = ['0000','0001','0010','0011','0100','1011','1100','1101','1110','1111'];

  function updateCodeInspector() {
    let n = parseInt(decInput.value, 10);
    if (isNaN(n) || n < 0) n = 0;
    if (n > 15) n = 15;
    decInput.value = n;

    const bin = n.toString(2).padStart(4, '0');
    const grayVal = n ^ (n >> 1);
    const gray = grayVal.toString(2).padStart(4, '0');
    const isBcd = n <= 9;
    const bcd = isBcd ? bin : 'Invalid (>9)';
    const xs3 = isBcd ? (n + 3).toString(2).padStart(4, '0') : 'Invalid (>9)';
    const w2421 = isBcd ? c2421[n] : 'N/A';
    const ones = bin.split('').filter(x => x === '1').length;
    const evenP = ones % 2 === 0 ? 0 : 1;
    const oddP = 1 - evenP;

    codeOut.innerHTML = `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Decimal</th><th>Binary (8421)</th><th>BCD</th><th>Gray Code</th><th>Excess-3</th><th>2421 Code</th><th>Even Parity Bit</th><th>Odd Parity Bit</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>${n}</strong></td>
              <td><code>${bin}</code></td>
              <td><code>${bcd}</code></td>
              <td><code>${gray}</code></td>
              <td><code>${xs3}</code></td>
              <td><code>${w2421}</code></td>
              <td><code>${evenP}</code></td>
              <td><code>${oddP}</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }

  decInput.addEventListener('input', updateCodeInspector);
  updateCodeInspector();

  // Hamming (7,4) Codeword: Positions 7..1 -> D7 D6 D5 P4 D3 P2 P1
  let cw = [0, 0, 0, 0, 0, 0, 0]; // index 0 = pos 1 (P1) .. index 6 = pos 7 (D7)
  let corruptedPos = 0; // 1..7 or 0

  function encodeHamming() {
    const txt = (hamDataEl.value || '1011').replace(/[^01]/g, '').padEnd(4, '0').slice(0, 4);
    const d7 = +txt[0], d6 = +txt[1], d5 = +txt[2], d3 = +txt[3];
    const isOdd = hamParitySel.value === 'ODD';
    let p1 = d3 ^ d5 ^ d7;
    let p2 = d3 ^ d6 ^ d7;
    let p4 = d5 ^ d6 ^ d7;
    if (isOdd) { p1 ^= 1; p2 ^= 1; p4 ^= 1; }
    cw = [p1, p2, d3, p4, d5, d6, d7];
    corruptedPos = 0;
    renderHamming();
  }

  function renderHamming() {
    const labels = ['P1 (1)', 'P2 (2)', 'D3 (3)', 'P4 (4)', 'D5 (5)', 'D6 (6)', 'D7 (7)'];
    const isOdd = hamParitySel.value === 'ODD';

    // Calculate syndrome C4 C2 C1
    let c1 = cw[0] ^ cw[2] ^ cw[4] ^ cw[6];
    let c2 = cw[1] ^ cw[2] ^ cw[5] ^ cw[6];
    let c4 = cw[3] ^ cw[4] ^ cw[5] ^ cw[6];
    if (isOdd) { c1 ^= 1; c2 ^= 1; c4 ^= 1; }
    const errPos = (c4 << 2) | (c2 << 1) | c1;

    // Render MSB (pos 7) to LSB (pos 1)
    let html = '';
    for (let pos = 7; pos >= 1; pos--) {
      const idx = pos - 1;
      const isErr = errPos === pos;
      const isParity = (pos === 1 || pos === 2 || pos === 4);
      html += `
        <div class="bit-box ${isErr ? 'err' : (cw[idx] ? 'bit-1' : '')}" style="cursor:pointer; ${isParity ? 'border-style:dashed;' : ''}" onclick="window._flipHamBit(${idx})" title="Click to inject/flip bit at position ${pos}">
          <div class="bit-lbl">${labels[idx]}</div>
          <div class="bit-val">${cw[idx]}</div>
          <div class="bit-lbl">${isParity ? 'Parity' : 'Data'}</div>
        </div>
      `;
    }
    hamBitsRow.innerHTML = html;

    if (errPos === 0) {
      hamStatus.innerHTML = `<span style="color:var(--success);font-weight:700;">Syndrome (C4 C2 C1) = 000 &rarr; No Error Detected!</span> Click any bit box above to inject a single-bit error.`;
    } else {
      hamStatus.innerHTML = `<span style="color:var(--danger);font-weight:700;">ERROR DETECTED!</span> Syndrome (C4 C2 C1) = <code>${c4}${c2}${c1}</code> = <strong>Position ${errPos}</strong>! Click <strong>Auto-Correct Error</strong> to flip bit ${errPos} back.`;
    }
  }

  window._flipHamBit = function (idx) {
    cw[idx] ^= 1;
    renderHamming();
  };

  hamDataEl.addEventListener('input', encodeHamming);
  hamParitySel.addEventListener('change', encodeHamming);
  hamFixBtn.addEventListener('click', () => {
    const isOdd = hamParitySel.value === 'ODD';
    let c1 = cw[0] ^ cw[2] ^ cw[4] ^ cw[6];
    let c2 = cw[1] ^ cw[2] ^ cw[5] ^ cw[6];
    let c4 = cw[3] ^ cw[4] ^ cw[5] ^ cw[6];
    if (isOdd) { c1 ^= 1; c2 ^= 1; c4 ^= 1; }
    const errPos = (c4 << 2) | (c2 << 1) | c1;
    if (errPos >= 1 && errPos <= 7) {
      cw[errPos - 1] ^= 1;
      renderHamming();
    }
  });

  encodeHamming();
}

// ============================================================
// 2. MODULE 2: LIVE CODE CONVERTER & STEP TRACER
// ============================================================
function initCodeConverterSim() {
  const modeSel = document.getElementById('convModeSel');
  if (!modeSel) return;

  const bitsIn = document.getElementById('convBitsInput');
  const outDiv = document.getElementById('convSimOutput');

  function update() {
    const mode = modeSel.value;
    const raw = (bitsIn.value || '1010').replace(/[^01]/g, '').padStart(4, '0').slice(-4);
    const b = raw.split('').map(Number);

    if (mode === 'BIN_GRAY') {
      const g3 = b[0], g2 = b[0] ^ b[1], g1 = b[1] ^ b[2], g0 = b[2] ^ b[3];
      outDiv.innerHTML = `
        <div class="bit-row">
          <div class="bit-box ${g3?'bit-1':''}"><div class="bit-lbl">G3 = B3</div><div class="bit-val">${g3}</div></div>
          <div class="bit-box ${g2?'bit-1':''}"><div class="bit-lbl">G2 = B3&oplus;B2</div><div class="bit-val">${g2}</div></div>
          <div class="bit-box ${g1?'bit-1':''}"><div class="bit-lbl">G1 = B2&oplus;B1</div><div class="bit-val">${g1}</div></div>
          <div class="bit-box ${g0?'bit-1':''}"><div class="bit-lbl">G0 = B1&oplus;B0</div><div class="bit-val">${g0}</div></div>
        </div>
        <div class="eq-box">Binary <code>${raw}</code> &rarr; Gray <strong><code>${g3}${g2}${g1}${g0}</code></strong><br>
        G3 = ${b[0]} &nbsp;|&nbsp; G2 = ${b[0]}&oplus;${b[1]} = ${g2} &nbsp;|&nbsp; G1 = ${b[1]}&oplus;${b[2]} = ${g1} &nbsp;|&nbsp; G0 = ${b[2]}&oplus;${b[3]} = ${g0}</div>
      `;
    } else if (mode === 'GRAY_BIN') {
      const b3 = b[0], b2 = b3 ^ b[1], b1 = b2 ^ b[2], b0 = b1 ^ b[3];
      outDiv.innerHTML = `
        <div class="bit-row">
          <div class="bit-box ${b3?'bit-1':''}"><div class="bit-lbl">B3 = G3</div><div class="bit-val">${b3}</div></div>
          <div class="bit-box ${b2?'bit-1':''}"><div class="bit-lbl">B2 = B3&oplus;G2</div><div class="bit-val">${b2}</div></div>
          <div class="bit-box ${b1?'bit-1':''}"><div class="bit-lbl">B1 = B2&oplus;G1</div><div class="bit-val">${b1}</div></div>
          <div class="bit-box ${b0?'bit-1':''}"><div class="bit-lbl">B0 = B1&oplus;G0</div><div class="bit-val">${b0}</div></div>
        </div>
        <div class="eq-box">Gray <code>${raw}</code> &rarr; Binary <strong><code>${b3}${b2}${b1}${b0}</code></strong> (Decimal ${(b3<<3)|(b2<<2)|(b1<<1)|b0})<br>
        B3 = ${b[0]} &nbsp;|&nbsp; B2 = ${b3}&oplus;${b[1]} = ${b2} &nbsp;|&nbsp; B1 = ${b2}&oplus;${b[2]} = ${b1} &nbsp;|&nbsp; B0 = ${b1}&oplus;${b[3]} = ${b0}</div>
      `;
    } else {
      const dec = parseInt(raw, 2);
      if (dec > 9) {
        outDiv.innerHTML = `<div class="callout callout-danger"><strong>Invalid BCD Input (${raw} = ${dec}):</strong> Valid 8421 BCD digits are 0000 (0) through 1001 (9). States 1010–1111 are Don't Cares (X).</div>`;
      } else {
        const xs = (dec + 3).toString(2).padStart(4, '0').split('').map(Number);
        outDiv.innerHTML = `
          <div class="bit-row">
            <div class="bit-box ${xs[0]?'bit-1':''}"><div class="bit-lbl">E3</div><div class="bit-val">${xs[0]}</div></div>
            <div class="bit-box ${xs[1]?'bit-1':''}"><div class="bit-lbl">E2</div><div class="bit-val">${xs[1]}</div></div>
            <div class="bit-box ${xs[2]?'bit-1':''}"><div class="bit-lbl">E1</div><div class="bit-val">${xs[2]}</div></div>
            <div class="bit-box ${xs[3]?'bit-1':''}"><div class="bit-lbl">E0</div><div class="bit-val">${xs[3]}</div></div>
          </div>
          <div class="eq-box">BCD <code>${raw}</code> (${dec}) + 0011 (3) = Excess-3 <strong><code>${xs.join('')}</code></strong> (${dec + 3})</div>
        `;
      }
    }
  }

  modeSel.addEventListener('change', update);
  bitsIn.addEventListener('input', update);
  update();
}

// ============================================================
// 3. MODULE 3: HALF/FULL ADDER & SUBTRACTOR SIMULATOR
// ============================================================
function initAdderSubSim() {
  const modeSel = document.getElementById('asModeSel');
  if (!modeSel) return;

  let A = 0, B = 0, C = 0;
  const btnA = document.getElementById('asBtnA');
  const btnB = document.getElementById('asBtnB');
  const btnC = document.getElementById('asBtnC');
  const out1Lbl = document.getElementById('asOut1Lbl');
  const out1Val = document.getElementById('asOut1Val');
  const out1Led = document.getElementById('asOut1Led');
  const out2Lbl = document.getElementById('asOut2Lbl');
  const out2Val = document.getElementById('asOut2Val');
  const out2Led = document.getElementById('asOut2Led');
  const eqEl = document.getElementById('asEqText');

  function update() {
    const mode = modeSel.value;
    const isFull = mode === 'FA' || mode === 'FS';
    const isSub = mode === 'HS' || mode === 'FS';

    btnA.textContent = `A = ${A}`; btnA.className = `btn btn-toggle ${A ? 'on' : 'off'}`;
    btnB.textContent = `B = ${B}`; btnB.className = `btn btn-toggle ${B ? 'on' : 'off'}`;
    btnC.style.display = isFull ? 'inline-block' : 'none';
    btnC.textContent = `${isSub ? 'Bin' : 'Cin'} = ${C}`;
    btnC.className = `btn btn-toggle ${C ? 'on' : 'off'}`;

    let r1 = 0, r2 = 0, eq = '';
    if (mode === 'HA') {
      r1 = A ^ B; r2 = A & B;
      out1Lbl.textContent = 'SUM (S)'; out2Lbl.textContent = 'CARRY (C)';
      eq = `S = A &oplus; B = ${A}&oplus;${B} = <strong>${r1}</strong> &nbsp;|&nbsp; C = A&middot;B = ${A}&middot;${B} = <strong>${r2}</strong>`;
    } else if (mode === 'FA') {
      r1 = A ^ B ^ C; r2 = (A & B) | (B & C) | (A & C);
      out1Lbl.textContent = 'SUM (S)'; out2Lbl.textContent = 'CARRY OUT (Cout)';
      eq = `S = A&oplus;B&oplus;Cin = <strong>${r1}</strong> &nbsp;|&nbsp; Cout = AB + Cin(A&oplus;B) = <strong>${r2}</strong> &nbsp;(Decimal: ${A}+${B}+${C} = ${A+B+C})`;
    } else if (mode === 'HS') {
      r1 = A ^ B; r2 = (1 - A) & B;
      out1Lbl.textContent = 'DIFF (D)'; out2Lbl.textContent = 'BORROW (Bout)';
      eq = `D = A &oplus; B = <strong>${r1}</strong> &nbsp;|&nbsp; Bout = A&#772;&middot;B = <strong>${r2}</strong>`;
    } else {
      r1 = A ^ B ^ C; r2 = ((1 - A) & B) | ((1 - (A ^ B)) & C);
      out1Lbl.textContent = 'DIFF (D)'; out2Lbl.textContent = 'BORROW OUT (Bout)';
      eq = `D = A&oplus;B&oplus;Bin = <strong>${r1}</strong> &nbsp;|&nbsp; Bout = A&#772;B + Bin(A&oplus;B)&#772; = <strong>${r2}</strong> &nbsp;(A&minus;B&minus;Bin = ${A - B - C})`;
    }

    out1Val.textContent = r1; out1Led.className = r1 ? 'led on' : 'led';
    out2Val.textContent = r2; out2Led.className = r2 ? 'led on' : 'led';
    eqEl.innerHTML = eq;
  }

  btnA.addEventListener('click', () => { A ^= 1; update(); });
  btnB.addEventListener('click', () => { B ^= 1; update(); });
  btnC.addEventListener('click', () => { C ^= 1; update(); });
  modeSel.addEventListener('change', update);
  update();
}

// ============================================================
// 4. MODULE 4: 4-BIT PARALLEL & BCD ADDER SIMULATOR
// ============================================================
function initParallelBcdSim() {
  const modeSel = document.getElementById('pbModeSel');
  if (!modeSel) return;

  const inA = document.getElementById('pbInputA');
  const inB = document.getElementById('pbInputB');
  const inCin = document.getElementById('pbCinBtn');
  const runBtn = document.getElementById('pbRunBtn');
  const resDiv = document.getElementById('pbResultDiv');

  let cin = 0;

  function compute() {
    const mode = modeSel.value;
    let a = parseInt(inA.value, 10) || 0;
    let b = parseInt(inB.value, 10) || 0;
    const maxV = mode === 'BCD' ? 9 : 15;
    if (a < 0) a = 0; if (a > maxV) a = maxV;
    if (b < 0) b = 0; if (b > maxV) b = maxV;
    inA.value = a; inB.value = b;

    inCin.textContent = `Cin = ${cin}`;
    inCin.className = `btn btn-toggle ${cin ? 'on' : 'off'}`;

    const rawSum = a + b + cin;
    const zBin = (rawSum & 15).toString(2).padStart(4, '0');
    const kCarry = rawSum >> 4; // K = C4

    // Ripple carries stage-by-stage
    let c = cin, carries = [cin];
    for (let i = 0; i < 4; i++) {
      const ai = (a >> i) & 1, bi = (b >> i) & 1;
      c = (ai & bi) | (c & (ai ^ bi));
      carries.push(c);
    }

    if (mode === 'BIN') {
      resDiv.innerHTML = `
        <div class="bit-row">
          <div class="bit-box ${kCarry?'bit-1':''}"><div class="bit-lbl">C4 (Cout)</div><div class="bit-val">${kCarry}</div></div>
          <div class="bit-box ${+zBin[0]?'bit-1':''}"><div class="bit-lbl">S3 (8)</div><div class="bit-val">${zBin[0]}</div></div>
          <div class="bit-box ${+zBin[1]?'bit-1':''}"><div class="bit-lbl">S2 (4)</div><div class="bit-val">${zBin[1]}</div></div>
          <div class="bit-box ${+zBin[2]?'bit-1':''}"><div class="bit-lbl">S1 (2)</div><div class="bit-val">${zBin[2]}</div></div>
          <div class="bit-box ${+zBin[3]?'bit-1':''}"><div class="bit-lbl">S0 (1)</div><div class="bit-val">${zBin[3]}</div></div>
        </div>
        <div class="eq-box">
          A = <code>${a.toString(2).padStart(4,'0')}</code> (${a}) &nbsp;+&nbsp; B = <code>${b.toString(2).padStart(4,'0')}</code> (${b}) &nbsp;+&nbsp; Cin (${cin}) = <strong><code>${kCarry}${zBin}</code> (${rawSum})</strong><br>
          Ripple Carries: C0=${carries[0]} &rarr; C1=${carries[1]} &rarr; C2=${carries[2]} &rarr; C3=${carries[3]} &rarr; C4=${carries[4]}
        </div>
      `;
    } else {
      const z8 = (rawSum >> 3) & 1, z4 = (rawSum >> 2) & 1, z2 = (rawSum >> 1) & 1;
      const needCorr = kCarry || (z8 && z4) || (z8 && z2);
      const corrAdd = needCorr ? 6 : 0;
      const finalSum = (rawSum + corrAdd) & 15;
      const fBin = finalSum.toString(2).padStart(4, '0');
      const bcdOutCarry = needCorr ? 1 : 0;

      resDiv.innerHTML = `
        <div class="eq-box">
          <strong>Stage 1 (4-Bit Binary Adder):</strong> ${a} (<code>${a.toString(2).padStart(4,'0')}</code>) + ${b} (<code>${b.toString(2).padStart(4,'0')}</code>) + Cin(${cin}) = Binary <code>${kCarry} ${zBin}</code> (Decimal <strong>${rawSum}</strong>)<br>
          <strong>Correction Logic:</strong> <code>C<sub>out</sub> = K + Z<sub>8</sub>&middot;Z<sub>4</sub> + Z<sub>8</sub>&middot;Z<sub>2</sub> = ${kCarry} + (${z8}&middot;${z4}) + (${z8}&middot;${z2}) = <strong>${bcdOutCarry}</strong></code>
          ${needCorr ? '<span style="color:var(--danger);font-weight:700;"> &rarr; Sum &gt; 9! Add +6 (0110) in Stage 2!</span>' : '<span style="color:var(--success);font-weight:700;"> &rarr; Valid BCD (&le; 9). Add 0000 (No correction needed).</span>'}
        </div>
        <div class="bit-row">
          <div class="bit-box ${bcdOutCarry?'bit-1':''}" style="border-color:var(--primary);"><div class="bit-lbl">BCD Carry (Tens)</div><div class="bit-val">${bcdOutCarry}</div></div>
          <div class="bit-box ${+fBin[0]?'bit-1':''}"><div class="bit-lbl">S3 (8)</div><div class="bit-val">${fBin[0]}</div></div>
          <div class="bit-box ${+fBin[1]?'bit-1':''}"><div class="bit-lbl">S2 (4)</div><div class="bit-val">${fBin[1]}</div></div>
          <div class="bit-box ${+fBin[2]?'bit-1':''}"><div class="bit-lbl">S1 (2)</div><div class="bit-val">${fBin[2]}</div></div>
          <div class="bit-box ${+fBin[3]?'bit-1':''}"><div class="bit-lbl">S0 (1)</div><div class="bit-val">${fBin[3]}</div></div>
        </div>
        <p style="text-align:center; font-weight:700; color:var(--primary-dark);">Final Valid BCD Output = <code>${bcdOutCarry ? '0001' : '0000'} ${fBin}</code> (Decimal ${rawSum})</p>
      `;
    }
  }

  inCin.addEventListener('click', () => { cin ^= 1; compute(); });
  modeSel.addEventListener('change', compute);
  inA.addEventListener('input', compute);
  inB.addEventListener('input', compute);
  runBtn.addEventListener('click', compute);
  compute();
}

// ============================================================
// 5. MODULE 5: 8:1 MUX & 1:8 DEMUX LIVE SIGNAL ROUTER
// ============================================================
function initMuxDemuxSim() {
  const muxGrid = document.getElementById('muxDataBtns');
  if (!muxGrid) return;

  let dIn = [0, 1, 0, 1, 1, 0, 1, 0];
  let s = [0, 0, 0]; // S2, S1, S0
  let demuxData = 1;

  const sBtns = [document.getElementById('s2Btn'), document.getElementById('s1Btn'), document.getElementById('s0Btn')];
  const demuxDataBtn = document.getElementById('demuxInBtn');
  const muxOutVal = document.getElementById('muxYVal');
  const muxOutLed = document.getElementById('muxYLed');
  const demuxRow = document.getElementById('demuxOutRow');
  const routerInfo = document.getElementById('routerInfo');

  function render() {
    const selIdx = (s[0] << 2) | (s[1] << 1) | s[2];
    sBtns.forEach((b, i) => {
      b.textContent = `S${2 - i} = ${s[i]}`;
      b.className = `btn btn-toggle ${s[i] ? 'on' : 'off'}`;
    });
    demuxDataBtn.textContent = `DEMUX Data In = ${demuxData}`;
    demuxDataBtn.className = `btn btn-toggle ${demuxData ? 'on' : 'off'}`;

    muxGrid.innerHTML = dIn.map((v, i) => `
      <button class="btn ${i === selIdx ? 'btn-primary' : (v ? 'btn-toggle on' : '')}" style="min-width:68px; ${i === selIdx ? 'outline:3px solid var(--warning);' : ''}" onclick="window._toggleMuxD(${i})">
        D${i} = ${v}
      </button>
    `).join('');

    const y = dIn[selIdx];
    muxOutVal.textContent = y;
    muxOutLed.className = y ? 'led on' : 'led';

    demuxRow.innerHTML = Array.from({ length: 8 }, (_, i) => {
      const active = i === selIdx;
      const val = active ? demuxData : 0;
      return `
        <div class="bit-box ${active ? (val ? 'bit-1' : 'pulse') : ''}" style="min-width:64px; ${active ? 'border-color:var(--warning);' : 'opacity:0.65;'}">
          <div class="bit-lbl">Y${i}</div>
          <div class="bit-val">${val}</div>
        </div>
      `;
    }).join('');

    routerInfo.innerHTML = `Select Lines <code>S2 S1 S0 = ${s.join('')}</code> (Decimal <strong>${selIdx}</strong>) &rarr; <strong>8:1 MUX</strong> routes <code>D${selIdx} (${y})</code> to output <strong>Y</strong> &nbsp;|&nbsp; <strong>1:8 DEMUX</strong> routes Data Input (<code>${demuxData}</code>) to output <strong>Y${selIdx}</strong>.`;
  }

  window._toggleMuxD = function (i) { dIn[i] ^= 1; render(); };
  sBtns.forEach((b, i) => b.addEventListener('click', () => { s[i] ^= 1; render(); }));
  demuxDataBtn.addEventListener('click', () => { demuxData ^= 1; render(); });
  render();
}

// ============================================================
// 6. MODULE 6: SOP / POS TO MUX IMPLEMENTATION GENERATOR
// ============================================================
function initSopPosMuxSim() {
  const formSel = document.getElementById('muxFormSel');
  if (!formSel) return;

  const sizeSel = document.getElementById('muxSizeSel');
  const termsIn = document.getElementById('muxTermsInput');
  const genBtn = document.getElementById('muxGenBtn');
  const outDiv = document.getElementById('muxImplOutput');

  function generate() {
    const form = formSel.value; // SOP or POS
    const size = parseInt(sizeSel.value, 10); // 4 (3-var using 4:1) or 8 (4-var using 8:1)
    const maxTerm = size === 4 ? 7 : 15;
    const varNames = size === 4 ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D'];
    const lsb = varNames[varNames.length - 1];

    const parsed = new Set(
      (termsIn.value || '')
        .split(/[^0-9]+/)
        .filter(Boolean)
        .map(Number)
        .filter(n => n >= 0 && n <= maxTerm)
    );

    // Truth table output f(m) for m = 0..maxTerm
    const f = [];
    for (let m = 0; m <= maxTerm; m++) {
      f[m] = form === 'SOP' ? (parsed.has(m) ? 1 : 0) : (parsed.has(m) ? 0 : 1);
    }

    // Implementation table columns I0 .. I(size-1)
    let hdr = '<tr><th>LSB Variable</th>';
    let row0 = `<tr><td><strong>${lsb}&#772; (${lsb}=0)</strong></td>`;
    let row1 = `<tr><td><strong>${lsb} (${lsb}=1)</strong></td>`;
    let rowConn = '<tr><td><strong>MUX Input</strong></td>';

    const conns = [];
    for (let i = 0; i < size; i++) {
      const m0 = 2 * i;
      const m1 = 2 * i + 1;
      const v0 = f[m0], v1 = f[m1];
      let conn = '0';
      if (v0 === 0 && v1 === 0) conn = '0 (GND)';
      else if (v0 === 1 && v1 === 1) conn = '1 (VCC)';
      else if (v0 === 1 && v1 === 0) conn = `${lsb}&#772;`;
      else conn = lsb;

      conns.push(`I<sub>${i}</sub> = ${conn}`);
      hdr += `<th>I<sub>${i}</sub></th>`;
      row0 += `<td class="${v0 ? 'hl-active' : ''}">${v0 ? '<strong>(' + m0 + ')</strong>' : m0}</td>`;
      row1 += `<td class="${v1 ? 'hl-active' : ''}">${v1 ? '<strong>(' + m1 + ')</strong>' : m1}</td>`;
      rowConn += `<td class="hl-toggle"><strong>${conn}</strong></td>`;
    }
    hdr += '</tr>'; row0 += '</tr>'; row1 += '</tr>'; rowConn += '</tr>';

    const mintermList = f.map((v, i) => v === 1 ? i : -1).filter(i => i >= 0);
    const maxtermList = f.map((v, i) => v === 0 ? i : -1).filter(i => i >= 0);

    outDiv.innerHTML = `
      <div class="eq-box">
        <strong>Function:</strong> F(${varNames.join(',')}) = &Sigma;m(${mintermList.join(', ')}) = &Pi;M(${maxtermList.join(', ')})<br>
        <strong>Select Lines:</strong> ${size === 4 ? 'S<sub>1</sub>=A, S<sub>0</sub>=B' : 'S<sub>2</sub>=A, S<sub>1</sub>=B, S<sub>0</sub>=C'} &nbsp;|&nbsp; <strong>Data Variable:</strong> ${lsb}
      </div>
      <p style="font-size:0.88rem; color:var(--text-muted);">Green circled cells = Minterms where F = 1 (in POS, these are all terms NOT listed in &Pi;M).</p>
      <div class="table-wrap">
        <table>
          <thead>${hdr}</thead>
          <tbody>${row0}${row1}${rowConn}</tbody>
        </table>
      </div>
      <div class="callout callout-success"><strong>Final ${size}:1 MUX Connections:</strong> ${conns.join(' &nbsp;|&nbsp; ')}</div>
    `;
  }

  formSel.addEventListener('change', generate);
  sizeSel.addEventListener('change', () => {
    termsIn.value = sizeSel.value === '4' ? '1, 2, 5, 7' : '0, 1, 3, 4, 8, 9, 15';
    generate();
  });
  genBtn.addEventListener('click', generate);
  termsIn.addEventListener('input', generate);
  generate();
}

document.addEventListener('DOMContentLoaded', () => {
  initCodeHammingSim();
  initCodeConverterSim();
  initAdderSubSim();
  initParallelBcdSim();
  initMuxDemuxSim();
  initSopPosMuxSim();
});
