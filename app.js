const __yieldToMain = () => (globalThis.scheduler && typeof globalThis.scheduler.yield === "function") ? globalThis.scheduler.yield() : new Promise((r) => setTimeout(r, 0));
(() => {
  'use strict';

  const SKUS = [
    // CAT 09: RARE SUGARS & SWEETENERS (6)
    { id: '09-F1', cat: 'SWEET', name: 'D-Allulose Crystalline Powder', spec: 'CAS 551-68-8 · >=99.0% Pure Non-GMO Corn', packLabel: '25 kg/bag or drum', kg: 25, moq: '10 packs | 1 kg sample', def: 40 },
    { id: '09-F2', cat: 'SWEET', name: 'D-Allulose Liquid Syrup (70% Brix)', spec: 'CAS 551-68-8 · Crystal-Clear Beverage & Bakery Grade', packLabel: '25 kg/drum', kg: 25, moq: '10 drums | 1 kg sample', def: 1 },
    { id: '09-30', cat: 'SWEET', name: 'Monk Fruit Sweetener (MV25-50%)', spec: 'CAS 88901-36-4 · Luo Han Guo Botanical Extract', packLabel: '25 kg/drum', kg: 25, moq: '4 drums | 500 g sample', def: 0 },
    { id: '09-21', cat: 'SWEET', name: 'Erythritol Crystalline (18-60 Mesh)', spec: 'CAS 149-32-6 · >=99.5% Fermented Non-GMO', packLabel: '20 kg/carton', kg: 20, moq: '25 ctns | 1 kg sample', def: 0 },
    { id: '09-24', cat: 'SWEET', name: 'Steviol Glycosides (Reb A 98% / Reb M)', spec: 'CAS 58543-16-1 · Clean-Taste Zero-Calorie Leaf Extract', packLabel: '25 kg/drum', kg: 25, moq: '4 drums | 500 g sample', def: 0 },
    { id: '09-17', cat: 'SWEET', name: 'Trehalose Food-Grade Crystalline', spec: 'CAS 6138-23-4 · Moisture & Texture Stabilizer', packLabel: '25 kg/bag', kg: 25, moq: '20 bags | 1 kg sample', def: 0 },

    // CAT 05: CLEAN-LABEL NATURAL COLORS (6)
    { id: '05-19A', cat: 'COLOR', name: 'Phycocyanin E18 (Spirulina Blue)', spec: 'CAS 11016-15-2 · E10% (618nm) >= 180 · 80 Mesh', packLabel: '5 kg/carton (foil)', kg: 5, moq: '2 ctns | 500 g sample', def: 10 },
    { id: '05-19B', cat: 'COLOR', name: 'Phycocyanin E25 / E40 High-Intensity Blue', spec: 'CAS 11016-15-2 · E10% (618nm) 250-400 · Water-Soluble', packLabel: '5 kg/carton (foil)', kg: 5, moq: '2 ctns | 500 g sample', def: 0 },
    { id: '05-06', cat: 'COLOR', name: 'Gardenia Blue Natural Pigment', spec: 'CAS 106441-42-3 · Acid & Heat-Stable Botanical Blue', packLabel: '20 kg/carton', kg: 20, moq: '2 ctns | 500 g sample', def: 0 },
    { id: '05-01', cat: 'COLOR', name: 'Beetroot Red (Betanin) Powder', spec: 'CAS 7659-95-2 · Clean-Label Ruby Beverage & Dairy Color', packLabel: '20 kg/carton', kg: 20, moq: '5 ctns | 500 g sample', def: 0 },
    { id: '05-15', cat: 'COLOR', name: 'Turmeric Extract (Curcumin Water-Soluble)', spec: 'CAS 458-37-7 · Vibrant Golden-Yellow Natural Color', packLabel: '20 kg/carton', kg: 20, moq: '5 ctns | 500 g sample', def: 0 },
    { id: '05-04', cat: 'COLOR', name: 'Beta-Carotene 1% / 10% CWS Powder', spec: 'CAS 7235-40-7 · Cold-Water Dispersible Orange-Gold', packLabel: '20 kg/carton', kg: 20, moq: '5 ctns | 500 g sample', def: 0 },

    // CAT 12 & 14: BIO-ACTIVE PEPTIDES & DAIRY PROTEINS (6)
    { id: '14-03', cat: 'PROTEIN', name: 'Fish Collagen Peptide (Hydrolyzed)', spec: 'CAS 9064-67-9 · Protein >=90% · Low Odor Neutral Taste', packLabel: '25 kg/bag', kg: 25, moq: '4 bags | 1 kg sample', def: 0 },
    { id: '14-02', cat: 'PROTEIN', name: 'Sodium Hyaluronate (Food Grade)', spec: 'CAS 9067-32-7 · Bio-Fermented >=95% · Multi-MW', packLabel: '25 kg/bag or 1 kg foil', kg: 25, moq: '1 bag | 500 g sample', def: 0 },
    { id: '12-04', cat: 'PROTEIN', name: 'WPI 90 Instantized (Whey Protein Isolate)', spec: 'Protein >=90% · Cold-Water Instant Dispersion · Neutral', packLabel: '25 kg/bag', kg: 25, moq: '10 bags | 1 kg sample', def: 0 },
    { id: '14-04', cat: 'PROTEIN', name: 'Bovine Bone Collagen Peptide', spec: 'Protein >=90% · 2,000-3,000 Da · Clear Solubility', packLabel: '25 kg/bag', kg: 25, moq: '10 bags | 1 kg sample', def: 0 },
    { id: '12-02', cat: 'PROTEIN', name: 'WPC 80 Instantized Whey Concentrate', spec: 'Protein >=80% · Sports Nutrition & RTD Shake Grade', packLabel: '25 kg/bag', kg: 25, moq: '20 bags | 1 kg sample', def: 0 },
    { id: '01-03', cat: 'PROTEIN', name: 'L-Theanine & Functional Amino Acids', spec: 'CAS 3081-61-6 · >=99.0% · 29 Amino Acids Available', packLabel: '25 kg/drum', kg: 25, moq: '4 drums | 500 g sample', def: 0 },

    // CAT 03, 07 & 08: PREBIOTIC FIBERS, HYDROCOLLOIDS & ENZYMES (6)
    { id: '07-02', cat: 'SYSTEM', name: 'Resistant Dextrin (Soluble Prebiotic Fiber)', spec: 'CAS 9004-53-9 · 85-90% Soluble Fiber · Clear Viscosity', packLabel: '25 kg/bag', kg: 25, moq: '20 bags | 1 kg sample', def: 0 },
    { id: '03-03', cat: 'SYSTEM', name: 'High Acyl Gellan Gum (Suspension Grade)', spec: 'CAS 71010-52-1 · Plant-Based Milk & Beverage Stabilizer', packLabel: '25 kg/drum', kg: 25, moq: '4 drums | 500 g sample', def: 0 },
    { id: '03-04', cat: 'SYSTEM', name: 'Low Acyl Gellan Gum (Clear Gel Grade)', spec: 'CAS 71010-52-1 · Fluid Gel & Confectionery Clarity', packLabel: '25 kg/drum', kg: 25, moq: '4 drums | 500 g sample', def: 0 },
    { id: '08-05', cat: 'SYSTEM', name: 'Transglutaminase (TG) Food Enzyme', spec: 'CAS 80146-85-6 · 100 U/g Protein Cross-Linking System', packLabel: '20 kg/carton', kg: 20, moq: '5 ctns | 500 g sample', def: 0 },
    { id: '03-07', cat: 'SYSTEM', name: 'High Methoxyl Pectin (Beverage & Jam)', spec: 'CAS 9000-69-5 · Acidified Dairy & Fruit Gummy Grade', packLabel: '25 kg/bag', kg: 25, moq: '10 bags | 1 kg sample', def: 0 },
    { id: '03-10', cat: 'SYSTEM', name: 'Xanthan Gum 80 / 200 Mesh Transparent', spec: 'CAS 11138-66-2 · Clean Suspension & Sauce Viscosity', packLabel: '25 kg/bag', kg: 25, moq: '20 bags | 1 kg sample', def: 0 }
  ];

  const PRESETS = {
    flagship: { '09-F1': 40, '05-19A': 10, '09-F2': 1 },
    beverage: { '09-F1': 120, '09-F2': 40, '05-19A': 20, '07-02': 40, '03-03': 12 },
    fcl20: { '09-F1': 300, '09-21': 130, '07-02': 150, '14-03': 75, '12-04': 40, '05-19A': 40, '03-03': 20 },
    clear: {}
  };

  const state = {
    qty: {},
    mode: 'pallet',
    cat: 'ALL',
    search: ''
  };
  SKUS.forEach(s => { state.qty[s.id] = s.def; });

  const scenes = [1, 2, 3, 4, 5].map(i => document.getElementById('scene-' + i));
  const beats = [1, 2, 3, 4, 5].map(i => document.getElementById('beat-' + i));
  const dots = Array.from(document.querySelectorAll('.rail-dots .dot'));
  const msegs = Array.from(document.querySelectorAll('.mobile-progress .mseg'));
  const t12 = document.getElementById('trans-12');
  const t23 = document.getElementById('trans-23');
  const t34 = document.getElementById('trans-34');
  const t45 = document.getElementById('trans-45');
  const doorL = t45.querySelector('.door-left');
  const doorR = t45.querySelector('.door-right');
  const coverTitle = document.getElementById('coverTitle');
  const s1Mid = scenes[0].querySelector('.z-mid');
  const s1Near = scenes[0].querySelector('.z-near');

  const CHAPTER_P = [0, 0.25, 0.50, 0.75, 1.0];
  let currentP = 0;
  let animId = null;
  let animStart = 0;
  let animFrom = 0;
  let animTo = 0;
  const TRANS_MS = 1550;
  let activeChapter = 0;
  let wheelLockUntil = 0;
  let touchStartY = 0;
  let mobileSnapTimer = null;

  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  const isMobilePortrait = () => window.matchMedia('(max-width: 900px) and (orientation: portrait)').matches;
  let pointerX = 0, pointerY = 0, curPX = 0, curPY = 0;
  let anyDialogOpen = false;

  function hydrateLazyMedia() {
    const mobile = isMobilePortrait();
    const els = Array.from(document.querySelectorAll('img[data-src], source[data-srcset]'));
    let chain = Promise.resolve();
    els.forEach(el => {
      chain = chain.then(() => new Promise(res => {
        if (el.tagName === 'SOURCE' && el.dataset.srcset) {
          el.setAttribute('srcset', el.dataset.srcset);
          el.removeAttribute('data-srcset');
          return res();
        }
        const target = mobile && el.dataset.msrc ? el.dataset.msrc : el.dataset.src;
        if (!target || el.getAttribute('src') === target) return res();
        el.setAttribute('src', target);
        el.removeAttribute('data-src');
        const done = () => { if (el.decode) el.decode().then(res).catch(res); else res(); };
        if (el.complete && el.naturalWidth > 0) done();
        else { el.addEventListener('load', () => { if (typeof el.decode === 'function') el.decode().then(done).catch(done); else done(); }, { once: true }); el.addEventListener('error', res, { once: true }); }
      }));
    });
  }
  window.addEventListener('load', () => {
    if ('requestIdleCallback' in window) requestIdleCallback(() => hydrateLazyMedia(), { timeout: 1200 });
    else setTimeout(hydrateLazyMedia, 400);
  }, { once: true });
  window.addEventListener('resize', hydrateLazyMedia);

  function easeTheatrical(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function maxScrollY() {
    return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }

  function syncNativeScroll(p) {
    const y = Math.round(p * maxScrollY());
    if (Math.abs(window.scrollY - y) > 4) {
      window.scrollTo({ top: y, behavior: 'auto' });
    }
  }

  function goToChapter(idx) {
    const clamped = Math.max(0, Math.min(4, idx));
    activeChapter = clamped;
    animFrom = currentP;
    animTo = CHAPTER_P[clamped];
    if (Math.abs(animTo - animFrom) < 0.0005) {
      currentP = animTo;
      renderStage(currentP);
      return;
    }
    animStart = performance.now();
    if (animId) cancelAnimationFrame(animId);
    const step = (now) => {
      const raw = Math.min(1, (now - animStart) / TRANS_MS);
      currentP = animFrom + (animTo - animFrom) * easeTheatrical(raw);
      renderStage(currentP);
      syncNativeScroll(currentP);
      if (raw < 1) {
        animId = requestAnimationFrame(step);
      } else {
        animId = null;
        currentP = animTo;
        renderStage(currentP);
        syncNativeScroll(currentP);
      }
    };
    animId = requestAnimationFrame(step);
  }

  function setActiveIndicators(idx) {
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    msegs.forEach((m, i) => m.classList.toggle('active', i <= idx));
  }

  function renderStage(p) {
    const seg = p * 4;
    const nearest = Math.round(seg);
    setActiveIndicators(nearest);

    scenes.forEach((sc, i) => {
      let visible = false;
      let clip = 'none';
      if (i === 0) {
        visible = seg < 1.0;
      } else if (i === 1) {
        if (seg >= 0 && seg < 2.0) {
          visible = true;
          if (seg < 1.0) {
            const pct = Math.max(0, Math.min(100, (1 - seg) * 100));
            clip = `inset(0 0 0 ${pct.toFixed(2)}%)`;
          }
        }
      } else if (i === 2) {
        if (seg >= 1.0 && seg < 3.0) {
          visible = true;
          if (seg < 2.0) {
            const u = seg - 1.0;
            const r = Math.max(0, Math.min(145, u * 145));
            clip = `circle(${r.toFixed(2)}% at 50% 50%)`;
          }
        }
      } else if (i === 3) {
        if (seg >= 2.0 && seg < 4.0) {
          visible = true;
          if (seg < 3.0) {
            const u = seg - 2.0;
            const pct = Math.max(0, Math.min(100, (1 - u) * 100));
            clip = `inset(0 ${pct.toFixed(2)}% 0 0)`;
          }
        }
      } else if (i === 4) {
        if (seg >= 3.0) {
          visible = true;
          if (seg < 4.0) {
            const u = seg - 3.0;
            const edge = Math.max(0, 50 - u * 50);
            clip = `inset(0 ${edge.toFixed(2)}% 0 ${edge.toFixed(2)}%)`;
          }
        }
      }
      sc.style.visibility = visible ? 'visible' : 'hidden';
      sc.style.clipPath = clip;
      sc.style.pointerEvents = (i === nearest) ? 'auto' : 'none';
    });

    beats.forEach((b, i) => {
      const dist = Math.abs(seg - i);
      const op = Math.max(0, Math.min(1, 1 - dist * 2.6));
      b.style.opacity = op.toFixed(3);
      b.style.pointerEvents = op > 0.55 ? 'auto' : 'none';
    });

    if (seg > 0.01 && seg < 0.99) {
      t12.style.visibility = 'visible';
      const tx = 50 - seg * 100;
      t12.style.transform = `translate3d(${tx.toFixed(2)}vw, 0, 0)`;
    } else {
      t12.style.visibility = 'hidden';
    }

    if (seg > 1.01 && seg < 1.99) {
      const u = seg - 1.0;
      const sc = 0.22 + u * 2.15;
      const rot = u * 135;
      const op = u < 0.14 ? u / 0.14 : (u > 0.84 ? (1 - u) / 0.16 : 1);
      t23.style.visibility = 'visible';
      t23.style.opacity = op.toFixed(3);
      t23.style.transform = `scale(${sc.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
    } else {
      t23.style.visibility = 'hidden';
    }

    if (seg > 2.01 && seg < 2.99) {
      const u = seg - 2.0;
      t34.style.visibility = 'visible';
      const tx = -50 + u * 100;
      t34.style.transform = `translate3d(${tx.toFixed(2)}vw, 0, 0)`;
    } else {
      t34.style.visibility = 'hidden';
    }

    if (seg > 3.01 && seg < 3.99) {
      const u = seg - 3.0;
      t45.style.visibility = 'visible';
      const shift = u * 100;
      doorL.style.transform = `translate3d(${(-shift).toFixed(2)}%, 0, 0)`;
      doorR.style.transform = `translate3d(${shift.toFixed(2)}%, 0, 0)`;
    } else {
      t45.style.visibility = 'hidden';
    }
  }

  function tickParallax() {
    const rest = !isFinePointer || anyDialogOpen || currentP > 0.02;
    const tx = rest ? 0 : pointerX;
    const ty = rest ? 0 : pointerY;
    curPX += (tx - curPX) * 0.06;
    curPY += (ty - curPY) * 0.06;

    if (Math.abs(curPX) < 0.002 && Math.abs(curPY) < 0.002) {
      curPX = 0; curPY = 0;
      coverTitle.style.transform = 'matrix(1, 0, 0, 1, 0, 0)';
      s1Mid.style.transform = 'matrix(1, 0, 0, 1, 0, 0)';
      s1Near.style.transform = 'matrix(1, 0, 0, 1, 0, 0)';
    } else {
      coverTitle.style.transform = `translate3d(${(curPX * 1.8).toFixed(2)}px, ${(curPY * 0.8).toFixed(2)}px, 0)`;
      s1Mid.style.transform = `translate3d(${(curPX * 2.5).toFixed(2)}px, ${(curPY * 1.0).toFixed(2)}px, 0)`;
      s1Near.style.transform = `translate3d(${(curPX * 5.0).toFixed(2)}px, ${(curPY * 2.0).toFixed(2)}px, 0)`;
    }
    requestAnimationFrame(tickParallax);
  }
  requestAnimationFrame(tickParallax);

  if (isFinePointer) {
    window.addEventListener('pointermove', (e) => {
      if (anyDialogOpen) return;
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });
    document.addEventListener('mouseleave', () => { pointerX = 0; pointerY = 0; });
  }

  window.addEventListener('wheel', (e) => {
    if (anyDialogOpen) return;
    if (Math.abs(e.deltaY) < 6) return;
    e.preventDefault();
    const now = performance.now();
    if (now < wheelLockUntil) return;
    wheelLockUntil = now + 520;
    const dir = e.deltaY > 0 ? 1 : -1;
    goToChapter(activeChapter + dir);
  }, { passive: false });

  window.addEventListener('keydown', (e) => {
    if (anyDialogOpen) return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      goToChapter(activeChapter + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      goToChapter(activeChapter - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToChapter(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToChapter(4);
    }
  });

  window.addEventListener('scroll', () => {
    if (anyDialogOpen || animId) return;
    const p = Math.max(0, Math.min(1, window.scrollY / maxScrollY()));
    currentP = p;
    activeChapter = Math.round(p * 4);
    renderStage(currentP);
    if (isMobilePortrait()) {
      clearTimeout(mobileSnapTimer);
      mobileSnapTimer = setTimeout(() => goToChapter(Math.round(currentP * 4)), 140);
    }
  }, { passive: true });

  window.addEventListener('touchstart', (e) => {
    if (anyDialogOpen || !e.touches.length) return;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener('touchend', (e) => {
    if (anyDialogOpen || !e.changedTouches.length) return;
    const dy = touchStartY - e.changedTouches[0].clientY;
    if (Math.abs(dy) > 42) goToChapter(activeChapter + (dy > 0 ? 1 : -1));
  }, { passive: true });

  dots.forEach(d => d.addEventListener('click', () => goToChapter(Number(d.dataset.chapter))));
  document.querySelectorAll('[data-next-chapter]').forEach(btn => {
    btn.addEventListener('click', () => goToChapter(Number(btn.dataset.nextChapter)));
  });
  document.getElementById('brandHome').addEventListener('click', (e) => {
    e.preventDefault();
    goToChapter(0);
  });

  const dialogs = Array.from(document.querySelectorAll('dialog.workbench-dialog'));
  function updateDialogLock() {
    anyDialogOpen = dialogs.some(d => d.open);
    document.documentElement.style.overflow = anyDialogOpen ? 'hidden' : '';
    document.body.style.overflow = anyDialogOpen ? 'hidden' : '';
    document.documentElement.classList.toggle('modal-open', anyDialogOpen);
    document.body.classList.toggle('modal-open', anyDialogOpen);
    if (anyDialogOpen) { pointerX = 0; pointerY = 0; }
  }
  updateDialogLock();
  window.addEventListener('load', () => setTimeout(updateDialogLock, 180), { once: true });
  document.querySelectorAll('[data-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      const dlg = document.getElementById(btn.dataset.open);
      if (dlg && !dlg.open) {
        dlg.showModal();
        updateDialogLock();
        renderAllData();
      }
    });
  });
  dialogs.forEach(dlg => {
    dlg.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => dlg.close()));
    let _od = false;
    const _out = (ev) => { const r = dlg.getBoundingClientRect(); return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom; };
    dlg.addEventListener('pointerdown', (e) => { _od = (e.target === dlg) && _out(e); });
    dlg.addEventListener('pointerup', (e) => { if (_od && e.target === dlg && _out(e)) dlg.close(); _od = false; });
    dlg.addEventListener('close', updateDialogLock);
  });
  document.getElementById('jumpToBom').addEventListener('click', () => {
    document.getElementById('dlgCatalog').close();
    document.getElementById('dlgBom').showModal();
    updateDialogLock();
    renderAllData();
  });

  document.querySelectorAll('.mbtn[data-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.mode = btn.dataset.mode;
      document.querySelectorAll('.mbtn[data-mode]').forEach(b => b.classList.toggle('active', b.dataset.mode === state.mode));
      renderAllData();
    });
  });
  document.querySelectorAll('#catFilters .fpill').forEach(btn => {
    btn.addEventListener('click', () => {
      state.cat = btn.dataset.cat;
      document.querySelectorAll('#catFilters .fpill').forEach(b => b.classList.toggle('active', b === btn));
      renderSkuTable();
    });
  });
  document.getElementById('skuSearch').addEventListener('input', (e) => {
    state.search = e.target.value.trim().toLowerCase();
    renderSkuTable();
  });
  document.querySelectorAll('[data-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = PRESETS[btn.dataset.preset] || {};
      SKUS.forEach(s => { state.qty[s.id] = p[s.id] || 0; });
      renderAllData();
    });
  });
  ['rfqBuyer', 'rfqPort', 'rfqTerms', 'rfqNotes'].forEach(id => {
    document.getElementById(id).addEventListener('input', renderBomAndRfq);
  });

  function calcTotals() {
    let packs = 0, kg = 0;
    SKUS.forEach(s => {
      const q = state.qty[s.id] || 0;
      if (q > 0) {
        packs += q;
        kg += q * s.kg;
      }
    });
    const mt = kg / 1000;
    const pallets = mt / 0.90;
    return { packs, kg, mt, pallets };
  }

  function renderSkuTable() {
    const tbody = document.getElementById('skuTableBody');
    const filtered = SKUS.filter(s => {
      if (state.cat !== 'ALL' && s.cat !== state.cat) return false;
      if (state.search) {
        const hay = `${s.id} ${s.name} ${s.spec}`.toLowerCase();
        if (!hay.includes(state.search)) return false;
      }
      return true;
    });
    tbody.innerHTML = filtered.map(s => {
      const q = state.qty[s.id] || 0;
      return `<tr>
        <th scope="row"><code>${s.id}</code></th>
        <td><strong>${s.name}</strong><div class="sku-sub">${s.spec}</div></td>
        <td>${s.packLabel}</td>
        <td>${s.kg} kg</td>
        <td>${s.moq}</td>
        <td>
          <div class="qty-ctrl">
            <button type="button" data-step="-5" data-sku="${s.id}" aria-label="Decrease ${s.id} packs">-</button>
            <input type="number" min="0" step="1" value="${q}" data-qty="${s.id}" aria-label="Packs for ${s.id}" />
            <button type="button" data-step="5" data-sku="${s.id}" aria-label="Increase ${s.id} packs">+</button>
          </div>
        </td>
      </tr>`;
    }).join('');

    tbody.querySelectorAll('[data-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.sku;
        const delta = Number(btn.dataset.step);
        state.qty[id] = Math.max(0, (state.qty[id] || 0) + delta);
        renderAllData();
      });
    });
    tbody.querySelectorAll('[data-qty]').forEach(inp => {
      inp.addEventListener('change', () => {
        const id = inp.dataset.qty;
        state.qty[id] = Math.max(0, parseInt(inp.value, 10) || 0);
        renderAllData();
      });
    });
  }

  function renderBomAndRfq() {
    const t = calcTotals();
    document.getElementById('navCtnCount').textContent = t.packs.toLocaleString();
    document.getElementById('mobCtnCount').textContent = t.packs.toLocaleString();
    document.getElementById('catSummaryCtns').textContent = t.packs.toLocaleString();
    document.getElementById('catSummaryCbm').textContent = t.kg.toFixed(1);
    document.getElementById('catSummaryKg').textContent = t.mt.toFixed(3);

    document.getElementById('bomCtns').textContent = t.packs.toLocaleString();
    document.getElementById('bomUnits').textContent = Math.round(t.kg).toLocaleString();
    document.getElementById('bomCbm').textContent = t.mt.toFixed(3);
    document.getElementById('bomMt').textContent = t.pallets.toFixed(1);

    const pPal = Math.round((t.mt / 1.0) * 100);
    const p18 = Math.round((t.mt / 18.0) * 100);
    const p20 = Math.round((t.mt / 20.0) * 100);
    document.getElementById('fill20Txt').textContent = pPal + '%';
    document.getElementById('fill40Txt').textContent = (state.mode === 'slipsheet' ? p20 : p18) + '%';
    document.getElementById('fillHqTxt').textContent = p20 + '%';
    document.getElementById('fill20Bar').style.width = Math.min(100, pPal) + '%';
    document.getElementById('fill40Bar').style.width = Math.min(100, p18) + '%';
    document.getElementById('fillHqBar').style.width = Math.min(100, p20) + '%';

    const active = SKUS.filter(s => (state.qty[s.id] || 0) > 0);
    const listEl = document.getElementById('bomSelectedList');
    listEl.innerHTML = active.length
      ? active.map(s => {
          const q = state.qty[s.id];
          return `<div class="bom-row"><span><strong>${s.id}</strong> ${s.name}</span><span>${q} packs (${(q * s.kg).toLocaleString()} kg)</span></div>`;
        }).join('')
      : '<p class="empty-note">No packs selected. Choose a preset above or add SKUs in the catalog.</p>';

    const buyer = document.getElementById('rfqBuyer').value.trim() || 'TBD';
    const port = document.getElementById('rfqPort').value.trim() || 'TBD';
    const terms = document.getElementById('rfqTerms').value;
    const notes = document.getElementById('rfqNotes').value.trim() || 'Batch COA, Non-GMO & Allergen Dossier';
    const modeLabel = state.mode === 'slipsheet'
      ? 'Slip-Sheet Max Payload (20.0 MT / 20GP)'
      : 'Shrink-Wrapped Heat-Treated Euro Pallets (18.0 MT / 20GP)';
    const tier = t.mt < 0.25 ? 'Tier 1: R&D Foil Sample Express' : (t.mt < 10 ? 'Tier 2: LCL Moisture-Barrier Consolidated Pallets' : 'Tier 3: 20GP Weight-Governed Heavy FCL');

    const lines = [
      'SASUPPLY Co., Ltd. | QD-06 FUNCTIONAL & BULK FOOD INGREDIENTS RFQ',
      'Attn: Wade Zuo (Sales Director) | WhatsApp: +86 15376737107 | Email: wade@sasupply.cn',
      'Portal: https://ingredients.sasupply.cn/ | Settlement: 30% Deposit / 40% AQL 2.5 QC / 30% B/L',
      '----------------------------------------------------------------',
      `Buyer / Company : ${buyer}`,
      `Incoterms / Port: ${terms} -> ${port}`,
      `Fulfillment Tier: ${tier}`,
      `Loading Spec    : ${modeLabel}`,
      `Dossier / Notes : ${notes}`,
      '----------------------------------------------------------------',
      ...active.map((s, idx) => {
        const q = state.qty[s.id];
        return `${idx + 1}. [${s.id}] ${s.name} | ${q} packs (${s.packLabel}) | ${(q * s.kg).toLocaleString()} kg`;
      }),
      '----------------------------------------------------------------',
      `TOTAL: ${t.packs.toLocaleString()} packs | ${t.kg.toLocaleString()} kg (${t.mt.toFixed(3)} MT) | Est. ${t.pallets.toFixed(1)} Euro Pallets`,
      `20GP UTILIZATION: Palletized 18 MT ${p18}% | Slip-Sheet 20 MT ${p20}%`
    ];
    const rfqText = lines.join('\n');
    document.getElementById('rfqOutput').value = rfqText;
    document.getElementById('waRfqLink').href = 'https://wa.me/8615376737107?text=' + encodeURIComponent(rfqText);
    document.getElementById('mailRfqLink').href = 'mailto:wade@sasupply.cn?subject=' + encodeURIComponent('QD-06 Food Ingredients RFQ (' + t.mt.toFixed(2) + ' MT)') + '&body=' + encodeURIComponent(rfqText);
  }

  document.getElementById('copyRfqBtn').addEventListener('click', async () => {
    const txt = document.getElementById('rfqOutput').value;
    try {
      await navigator.clipboard.writeText(txt);
      const b = document.getElementById('copyRfqBtn');
      b.textContent = 'Copied to Clipboard';
      setTimeout(() => { b.textContent = 'Copy Formatted RFQ'; }, 1600);
    } catch (_) {}
  });

  function renderAllData() {
    renderSkuTable();
    renderBomAndRfq();
  }

  renderAllData();
  renderStage(0);
})();

;(function(){if('onscrollend' in window){window.addEventListener('scrollend',function(){document.documentElement.dataset.scrollState='idle';},{passive:true});}})();
