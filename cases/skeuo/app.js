/* ==========================================================================
   Aurelia Hi-Fi — The Listening Desk
   Vanilla JS: player, brass volume knob, liner notes, calculator, windows,
   menu bar, clock. No audio assets are loaded; transport state is simulated.
   ========================================================================== */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pad = (n) => String(n).padStart(2, '0');
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const fmtTime = (sec) => {
    const s = Math.max(0, Math.floor(sec));
    return Math.floor(s / 60) + ':' + pad(s % 60);
  };

  const TRACKS = [
    { no: '01', title: 'Amber Dusk', artist: 'The Marlowe Quartet', album: 'Nocturnes for a Long Drive', dur: 222 },
    { no: '02', title: 'Brass & Rain', artist: 'The Marlowe Quartet', album: 'Nocturnes for a Long Drive', dur: 198 },
    { no: '03', title: 'Midnight Ledger', artist: 'The Marlowe Quartet', album: 'Nocturnes for a Long Drive', dur: 245 },
    { no: '04', title: 'Slow Turntable', artist: 'The Marlowe Quartet', album: 'Nocturnes for a Long Drive', dur: 176 },
    { no: '05', title: 'Last Light on Walnut', artist: 'The Marlowe Quartet', album: 'Nocturnes for a Long Drive', dur: 260 },
  ];

  /* ------------------------------------------------------------------------
     Toast
     ------------------------------------------------------------------------ */
  const toastEl = $('#toast');
  let toastTimer = 0;
  function toast(message, ms = 2200) {
    toastEl.textContent = message;
    toastEl.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('is-on'), ms);
  }

  /* ------------------------------------------------------------------------
     Windows (98.css chrome): drag, minimize, maximize, close, taskbar
     ------------------------------------------------------------------------ */
  const desktop = $('#desktop');
  const allWindows = $$('.window');
  const taskBtns = $$('.task-btn');
  let zTick = 0;

  const canDrag = () => window.matchMedia('(min-width: 761px)').matches;

  function raise(win) {
    zTick = (zTick + 1) % 70;
    win.style.zIndex = String(10 + zTick);
  }

  function syncTaskbar() {
    taskBtns.forEach((btn) => {
      const win = document.getElementById(btn.dataset.window);
      const visible = !!win && !win.classList.contains('is-closed') && !win.classList.contains('is-minimized');
      btn.classList.toggle('is-active', visible);
    });
  }

  function showWindow(win) {
    if (!win) return;
    win.classList.remove('is-closed');
    win.classList.remove('is-minimized');
    raise(win);
    syncTaskbar();
  }

  function restoreAllWindows() {
    allWindows.forEach((win) => {
      win.classList.remove('is-closed', 'is-minimized', 'is-max');
      win.style.transform = '';
      delete win._tx;
      delete win._ty;
      const maxBtn = $('[data-win="maximize"]', win);
      if (maxBtn) maxBtn.setAttribute('aria-label', 'Maximize');
    });
    syncTaskbar();
    toast('All windows restored to the desk');
  }

  allWindows.forEach((win) => {
    win.addEventListener('pointerdown', () => raise(win));
    $$('.title-bar-controls button', win).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = btn.dataset.win;
        if (action === 'close') {
          win.classList.add('is-closed');
          win.classList.remove('is-max', 'is-minimized');
        } else if (action === 'minimize') {
          win.classList.toggle('is-minimized');
        } else if (action === 'maximize') {
          const on = win.classList.toggle('is-max');
          btn.setAttribute('aria-label', on ? 'Restore' : 'Maximize');
          if (!on) {
            win.style.transform = '';
            delete win._tx;
            delete win._ty;
          }
        }
        syncTaskbar();
      });
    });
  });

  taskBtns.forEach((btn) => {
    btn.addEventListener('click', () => showWindow(document.getElementById(btn.dataset.window)));
  });

  /* title-bar dragging (desktop only) */
  $$('.window [data-drag]').forEach((bar) => {
    bar.addEventListener('pointerdown', (e) => {
      if (!canDrag() || e.button !== 0 || e.target.closest('button')) return;
      const win = bar.closest('.window');
      if (win.classList.contains('is-max')) return;

      raise(win);
      const startX = e.clientX;
      const startY = e.clientY;
      const baseX = win._tx || 0;
      const baseY = win._ty || 0;
      const rect = win.getBoundingClientRect();
      const untransformedLeft = rect.left - baseX;
      const untransformedTop = rect.top - baseY;
      const deskRect = desktop.getBoundingClientRect();
      const maxX = deskRect.right - (untransformedLeft + rect.width) - 100;
      const minX = deskRect.left - untransformedLeft + 100;
      const maxY = deskRect.bottom - (untransformedTop + 44) - 12;
      const minY = deskRect.top - untransformedTop;

      bar.setPointerCapture(e.pointerId);
      win.classList.add('is-dragging');

      const onMove = (ev) => {
        let nx = baseX + (ev.clientX - startX);
        let ny = baseY + (ev.clientY - startY);
        nx = clamp(nx, Math.min(minX, baseX), Math.max(maxX, baseX));
        ny = clamp(ny, Math.min(minY, baseY), Math.max(maxY, baseY));
        win._tx = nx;
        win._ty = ny;
        win.style.transform = 'translate(' + nx + 'px, ' + ny + 'px)';
      };
      const onUp = (ev) => {
        bar.removeEventListener('pointermove', onMove);
        bar.removeEventListener('pointerup', onUp);
        bar.removeEventListener('pointercancel', onUp);
        try { bar.releasePointerCapture(ev.pointerId); } catch (err) { /* noop */ }
        win.classList.remove('is-dragging');
      };
      bar.addEventListener('pointermove', onMove);
      bar.addEventListener('pointerup', onUp);
      bar.addEventListener('pointercancel', onUp);
      e.preventDefault();
    });
  });

  window.addEventListener('resize', () => {
    if (canDrag()) return;
    allWindows.forEach((win) => {
      win.style.transform = '';
      delete win._tx;
      delete win._ty;
    });
  });

  /* ------------------------------------------------------------------------
     Menu bar
     ------------------------------------------------------------------------ */
  const menus = $$('.menu');

  function closeMenus(except) {
    menus.forEach((menu) => {
      if (menu === except) return;
      menu.classList.remove('is-open');
      const btn = $('.menu-btn', menu);
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  menus.forEach((menu) => {
    const btn = $('.menu-btn', menu);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = menu.classList.contains('is-open');
      closeMenus();
      if (!open) {
        menu.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown') return;
      e.preventDefault();
      closeMenus(menu);
      menu.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      const first = $('.menu-cmd', menu);
      if (first) first.focus();
    });
    menu.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      closeMenus();
      btn.focus();
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.menu')) closeMenus();
  });

  /* ------------------------------------------------------------------------
     Player
     ------------------------------------------------------------------------ */
  const playerWin = $('#win-player');
  const playerState = { index: 0, playing: false, pos: 0, vol: 6 };

  const el = {
    title: $('#track-title'),
    no: $('#track-no'),
    artist: $('#track-artist'),
    album: $('#track-album'),
    timeNow: $('#time-now'),
    timeDur: $('#time-dur'),
    seek: $('#seek'),
    btnPlay: $('#btn-play'),
    playIcon: $('#play-icon'),
    btnPrev: $('#btn-prev'),
    btnNext: $('#btn-next'),
    rows: $$('.track-row'),
    status: $('#status-main'),
    power: $('#power-dot'),
    knob: $('#knob'),
    volVal: $('#vol-val'),
    volDb: $('#vol-db'),
    meter: $('#meter'),
    leds: $$('#leds .led'),
  };

  const currentTrack = () => TRACKS[playerState.index];
  const currentDur = () => currentTrack().dur;

  function updateStatus() {
    if (playerState.playing) {
      el.status.textContent = 'PLAYING · TRACK ' + pad(playerState.index + 1) + ' OF 05';
    } else if (playerState.pos > 0) {
      el.status.textContent = 'PAUSED · TRACK ' + pad(playerState.index + 1) + ' OF 05';
    } else {
      el.status.textContent = 'READY · PRESS PLAY';
    }
  }

  function updateProgress(forceSeek) {
    const dur = currentDur();
    const pct = dur > 0 ? clamp((playerState.pos / dur) * 100, 0, 100) : 0;
    if (forceSeek || document.activeElement !== el.seek) {
      el.seek.value = pct.toFixed(1);
    }
    const shown = forceSeek ? parseFloat(el.seek.value) || 0 : pct;
    el.seek.style.setProperty('--pct', shown.toFixed(1) + '%');
    el.timeNow.textContent = fmtTime(playerState.pos);
    el.timeDur.textContent = fmtTime(dur);
  }

  function renderTrack() {
    const t = currentTrack();
    el.title.textContent = t.title;
    el.no.textContent = t.no;
    el.artist.textContent = t.artist;
    el.album.textContent = t.album;
    el.rows.forEach((row, i) => {
      if (i === playerState.index) row.setAttribute('aria-current', 'true');
      else row.removeAttribute('aria-current');
    });
    updateProgress(true);
  }

  function refreshMeter() {
    el.leds.forEach((led, i) => led.classList.toggle('on', i < playerState.vol));
  }

  function setPlaying(on) {
    playerState.playing = on;
    playerWin.classList.toggle('is-playing', on);
    el.btnPlay.setAttribute('aria-pressed', String(on));
    el.btnPlay.setAttribute('aria-label', on ? 'Pause' : 'Play');
    el.playIcon.className = 'ph-fill ' + (on ? 'ph-pause' : 'ph-play');
    el.power.classList.toggle('is-on', on);
    el.power.title = on ? 'Playing' : 'Standby';
    el.meter.classList.toggle('is-live', on);
    updateStatus();
  }

  function togglePlay() {
    if (!playerState.playing && playerState.pos >= currentDur() - 0.05) {
      playerState.pos = 0;
      updateProgress(true);
    }
    setPlaying(!playerState.playing);
  }

  function goToTrack(index, autoplay) {
    playerState.index = ((index % TRACKS.length) + TRACKS.length) % TRACKS.length;
    playerState.pos = 0;
    el.rows.forEach((row, i) => row.setAttribute('aria-current', i === playerState.index ? 'true' : 'false'));
    renderTrack();
    if (autoplay && !playerState.playing) setPlaying(true);
    updateStatus();
  }

  function stepTrack(dir) {
    goToTrack(playerState.index + dir, false);
    updateStatus();
  }

  function seekTo(seconds) {
    playerState.pos = clamp(seconds, 0, currentDur());
    updateProgress(true);
    if (!playerState.playing) updateStatus();
  }

  el.btnPlay.addEventListener('click', togglePlay);
  el.btnPrev.addEventListener('click', () => stepTrack(-1));
  el.btnNext.addEventListener('click', () => stepTrack(1));
  el.rows.forEach((row) => {
    row.addEventListener('click', () => goToTrack(Number(row.dataset.index), true));
  });
  el.seek.addEventListener('input', () => {
    const pct = parseFloat(el.seek.value) || 0;
    playerState.pos = (pct / 100) * currentDur();
    el.seek.style.setProperty('--pct', pct.toFixed(1) + '%');
    el.timeNow.textContent = fmtTime(playerState.pos);
    if (!playerState.playing) updateStatus();
  });

  window.setInterval(() => {
    if (!playerState.playing) return;
    playerState.pos += 0.25;
    if (playerState.pos >= currentDur()) {
      if (playerState.index === TRACKS.length - 1) {
        playerState.pos = 0;
        setPlaying(false);
        updateProgress(true);
        toast('End of Side A — flip the record');
      } else {
        goToTrack(playerState.index + 1, false);
      }
    } else {
      updateProgress(false);
    }
  }, 250);

  /* ------------------------------------------------------------------------
     Volume knob (0–11)
     ------------------------------------------------------------------------ */
  function updateKnobReadout() {
    const v = playerState.vol;
    el.knob.style.setProperty('--angle', ((v / 11) * 270).toFixed(1) + 'deg');
    el.knob.setAttribute('aria-valuenow', String(v));
    el.knob.setAttribute('aria-valuetext', 'Volume ' + v + ' of 11');
    el.volVal.textContent = String(v);
    el.volDb.textContent = v === 0 ? '-\u221e dB' : '-' + (11 - v) * 6 + ' dB';
    refreshMeter();
  }

  function setVolume(v) {
    playerState.vol = clamp(Math.round(v), 0, 11);
    updateKnobReadout();
  }

  let knobDrag = null;
  el.knob.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    knobDrag = { x: e.clientX, y: e.clientY, start: playerState.vol, id: e.pointerId };
    try { el.knob.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
    el.knob.classList.add('is-drag');
    el.knob.focus({ preventScroll: true });
    e.preventDefault();
  });
  el.knob.addEventListener('pointermove', (e) => {
    if (!knobDrag) return;
    const delta = (knobDrag.y - e.clientY) + (e.clientX - knobDrag.x) * 0.8;
    setVolume(knobDrag.start + delta / 12);
  });
  const endKnobDrag = () => {
    knobDrag = null;
    el.knob.classList.remove('is-drag');
  };
  el.knob.addEventListener('pointerup', endKnobDrag);
  el.knob.addEventListener('pointercancel', endKnobDrag);
  el.knob.addEventListener('lostpointercapture', endKnobDrag);
  el.knob.addEventListener('keydown', (e) => {
    let delta = 0;
    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') delta = 1;
    else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') delta = -1;
    else if (e.key === 'Home') { setVolume(0); e.preventDefault(); return; }
    else if (e.key === 'End') { setVolume(11); e.preventDefault(); return; }
    if (delta) {
      setVolume(playerState.vol + delta);
      e.preventDefault();
      e.stopPropagation();
    }
  });
  el.knob.addEventListener('wheel', (e) => {
    e.preventDefault();
    setVolume(playerState.vol + (e.deltaY < 0 ? 1 : -1));
  }, { passive: false });

  /* ------------------------------------------------------------------------
     Liner notes
     ------------------------------------------------------------------------ */
  const noteEl = $('#note');
  const noteCountEl = $('#note-count');
  const noteStatusEl = $('#note-status');
  const NOTE_KEY = 'aurelia-skeuo-liner-notes-v1';
  const DEFAULT_NOTE = noteEl.value;

  function updateNoteCount() {
    const text = noteEl.value.trim();
    const words = text ? text.split(/\s+/).length : 0;
    noteCountEl.textContent = words + (words === 1 ? ' word' : ' words') + ' · ' + noteEl.value.length + ' chars';
  }

  function loadNote() {
    let restored = false;
    try {
      const saved = window.localStorage.getItem(NOTE_KEY);
      if (typeof saved === 'string' && saved.length) {
        noteEl.value = saved;
        restored = true;
      }
    } catch (err) { /* storage unavailable: keep the printed default */ }
    updateNoteCount();
    noteStatusEl.textContent = restored ? 'SAVED · RESTORED FROM THIS BROWSER' : 'UNSAVED DRAFT';
  }

  function saveNote() {
    updateNoteCount();
    try {
      window.localStorage.setItem(NOTE_KEY, noteEl.value);
      const now = new Date();
      noteStatusEl.textContent = 'SAVED · ' + pad(now.getHours()) + ':' + pad(now.getMinutes());
      showWindow($('#win-notes'));
      toast('Liner notes saved to this browser');
    } catch (err) {
      noteStatusEl.textContent = 'SAVE FAILED · STORAGE UNAVAILABLE';
      toast('Could not save: browser storage is unavailable');
    }
  }

  function newPage() {
    noteEl.value = DEFAULT_NOTE;
    updateNoteCount();
    noteStatusEl.textContent = 'UNSAVED DRAFT · NEW PAGE';
    showWindow($('#win-notes'));
    noteEl.focus();
    toast('Started a fresh page from the printed notes');
  }

  noteEl.addEventListener('input', () => {
    updateNoteCount();
    noteStatusEl.textContent = 'UNSAVED DRAFT · ' + noteEl.value.length + ' CHARS';
  });
  $('#save-note').addEventListener('click', saveNote);

  /* ------------------------------------------------------------------------
     Desk calculator
     ------------------------------------------------------------------------ */
  const calcDisplay = $('#calc-display');
  const calcGrid = $('#calc-grid');
  const CALC_OPS = {
    '÷': (a, b) => a / b,
    '×': (a, b) => a * b,
    '−': (a, b) => a - b,
    '+': (a, b) => a + b,
  };
  const calc = { cur: '0', acc: null, op: null, overwrite: false };

  function formatCalcNumber(n) {
    if (!Number.isFinite(n)) return null;
    let s = String(parseFloat(n.toPrecision(12)));
    if (s.includes('e') || s.length > 14) s = n.toExponential(6);
    return s;
  }

  function calcShow(text) {
    calcDisplay.textContent = text;
    calcDisplay.classList.toggle('is-error', text === 'Error');
  }

  function calcMarkOp(key) {
    $$('.calc-key', calcGrid).forEach((btn) => {
      btn.classList.toggle('is-active', key !== null && btn.dataset.key === key);
    });
  }

  function calcReset() {
    calc.cur = '0';
    calc.acc = null;
    calc.op = null;
    calc.overwrite = false;
    calcMarkOp(null);
    calcShow('0');
  }

  function calcSetResult(n) {
    const s = formatCalcNumber(n);
    if (s === null) {
      calc.cur = 'Error';
      calc.acc = null;
      calc.op = null;
      calc.overwrite = true;
      calcMarkOp(null);
      calcShow('Error');
      return false;
    }
    calc.cur = s;
    calcShow(s);
    return true;
  }

  function calcEvaluate() {
    if (calc.op === null || calc.acc === null) return true;
    const a = parseFloat(calc.acc);
    const b = parseFloat(calc.cur);
    if (calc.op === '÷' && b === 0) {
      calc.cur = 'Error';
      calc.acc = null;
      calc.op = null;
      calc.overwrite = true;
      calcMarkOp(null);
      calcShow('Error');
      return false;
    }
    return calcSetResult(CALC_OPS[calc.op](a, b));
  }

  function calcInput(key) {
    if (key === 'C') {
      calcReset();
      return;
    }
    if (calc.cur === 'Error') {
      calc.cur = '0';
      calc.acc = null;
      calc.op = null;
      calc.overwrite = true;
      calcDisplay.classList.remove('is-error');
    }
    if (/^[0-9]$/.test(key)) {
      if (calc.overwrite) {
        calc.cur = key;
        calc.overwrite = false;
      } else if (calc.cur === '0') {
        calc.cur = key;
      } else if (calc.cur.replace('-', '').replace('.', '').length < 12) {
        calc.cur += key;
      }
      calcShow(calc.cur);
      return;
    }
    if (key === '.') {
      if (calc.overwrite) {
        calc.cur = '0.';
        calc.overwrite = false;
      } else if (!calc.cur.includes('.')) {
        calc.cur += '.';
      }
      calcShow(calc.cur);
      return;
    }
    if (key === '±') {
      calc.cur = calc.cur.startsWith('-') ? calc.cur.slice(1) : (calc.cur === '0' ? '0' : '-' + calc.cur);
      calcShow(calc.cur);
      return;
    }
    if (key === '%') {
      if (calcSetResult(parseFloat(calc.cur) / 100)) calc.overwrite = true;
      return;
    }
    if (key === '=') {
      if (calcEvaluate()) calc.overwrite = true;
      calcMarkOp(null);
      return;
    }
    if (Object.prototype.hasOwnProperty.call(CALC_OPS, key)) {
      if (calc.op !== null && !calc.overwrite) {
        if (!calcEvaluate()) return;
      }
      calc.acc = calc.cur;
      calc.op = key;
      calc.overwrite = true;
      calcMarkOp(key);
      calcShow(calc.cur);
    }
  }

  function calcBackspace() {
    if (calc.cur === 'Error') { calcReset(); return; }
    if (calc.overwrite) return;
    let next = calc.cur.slice(0, -1);
    if (next === '' || next === '-') next = '0';
    calc.cur = next;
    calcShow(calc.cur);
  }

  $$('.calc-key', calcGrid).forEach((btn) => {
    btn.addEventListener('click', () => calcInput(btn.dataset.key));
  });

  /* ------------------------------------------------------------------------
     Menu commands
     ------------------------------------------------------------------------ */
  function openAbout() {
    const dialog = $('#about-dialog');
    if (dialog && typeof dialog.showModal === 'function' && !dialog.open) dialog.showModal();
  }

  const aboutDialog = $('#about-dialog');
  if (aboutDialog) {
    $('#about-close').addEventListener('click', () => aboutDialog.close());
    aboutDialog.addEventListener('click', (e) => {
      if (e.target === aboutDialog) aboutDialog.close();
    });
  }

  function runCommand(cmd) {
    switch (cmd) {
      case 'new-note': newPage(); break;
      case 'save-note': saveNote(); break;
      case 'close-side':
        allWindows.forEach((win) => {
          if (win.id === 'win-notes' || win.id === 'win-calc') {
            win.classList.add('is-closed');
            win.classList.remove('is-max', 'is-minimized');
          }
        });
        syncTaskbar();
        toast('Side windows closed — restore them from the taskbar');
        break;
      case 'hints':
        toast('Space: play/pause  ·  ← →: seek 5 s  ·  ↑ ↓: volume  ·  Ctrl/⌘+S: save note', 4200);
        break;
      case 'about': openAbout(); break;
      case 'toggle-play': togglePlay(); break;
      case 'next': stepTrack(1); break;
      case 'prev': stepTrack(-1); break;
      case 'vol-up': setVolume(playerState.vol + 1); break;
      case 'vol-down': setVolume(playerState.vol - 1); break;
      case 'win-player': showWindow($('#win-player')); break;
      case 'win-notes': showWindow($('#win-notes')); break;
      case 'win-calc': showWindow($('#win-calc')); break;
      case 'restore-all': restoreAllWindows(); break;
      default: break;
    }
  }

  $$('[data-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeMenus();
      runCommand(btn.dataset.cmd);
    });
  });

  /* ------------------------------------------------------------------------
     Global keyboard shortcuts
     ------------------------------------------------------------------------ */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenus();
      return;
    }
    const target = e.target;
    const typing = target instanceof HTMLElement && (
      target.matches('input, textarea, select') || target.isContentEditable
    );

    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 's') {
      e.preventDefault();
      saveNote();
      return;
    }
    if (typing) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const onKnob = target instanceof Element && target.closest('#knob');
    const onButton = target instanceof Element && target.closest('button, a, [role="slider"]');

    if (e.key === ' ' && !onButton) {
      e.preventDefault();
      togglePlay();
      return;
    }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      if (onKnob) return;
      e.preventDefault();
      seekTo(playerState.pos + (e.key === 'ArrowRight' ? 5 : -5));
      return;
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      if (onKnob || onButton) return;
      e.preventDefault();
      setVolume(playerState.vol + (e.key === 'ArrowUp' ? 1 : -1));
      return;
    }

    /* Calculator digits when its window is alive and focused / nothing focused */
    const calcWin = $('#win-calc');
    const calcAlive = calcWin && !calcWin.classList.contains('is-closed') && !calcWin.classList.contains('is-minimized');
    if (!calcAlive) return;
    const active = document.activeElement;
    const calcOwnsKeyboard = calcWin.contains(active) || active === document.body || active === document.documentElement;
    if (!calcOwnsKeyboard) return;

    let key = null;
    if (/^[0-9]$/.test(e.key)) key = e.key;
    else if (e.key === '.') key = '.';
    else if (e.key === '%') key = '%';
    else if (e.key === '+') key = '+';
    else if (e.key === '-') key = '−';
    else if (e.key === '*') key = '×';
    else if (e.key === '/') key = '÷';
    else if (e.key === 'Enter' || e.key === '=') key = '=';
    if (e.key === 'Backspace') {
      e.preventDefault();
      calcBackspace();
      return;
    }
    if (key) {
      e.preventDefault();
      calcInput(key);
    }
  });

  /* ------------------------------------------------------------------------
     Clock
     ------------------------------------------------------------------------ */
  const clockTime = $('#clock-time');
  const clockDate = $('#clock-date');
  const taskClock = $('#task-clock');
  function tickClock() {
    const now = new Date();
    const hhmm = pad(now.getHours()) + ':' + pad(now.getMinutes());
    clockTime.textContent = hhmm;
    taskClock.textContent = hhmm;
    clockDate.textContent = now.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  }
  tickClock();
  window.setInterval(tickClock, 15000);

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  loadNote();
  updateKnobReadout();
  renderTrack();
  setPlaying(false);
  updateProgress(true);
  syncTaskbar();
})();
