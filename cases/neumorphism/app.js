/* Halo dashboard behaviour. External libs: softui-css (components, theme,
   segmented indicator, radial + chart init), Phosphor icons, Inter. */
(function () {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  /* ------------------------------------------------------------------ *
   * Theme — html[data-theme] is the single source of truth
   * ------------------------------------------------------------------ */
  const THEME_KEY = 'atlas-theme:neumorphism';
  const themeToggle = $('[data-theme-toggle]');

  function renderTheme(theme) {
    const dark = theme === 'dark';
    if (themeToggle) {
      themeToggle.classList.toggle('active', dark);
      themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  function setTheme(theme, persist) {
    document.documentElement.setAttribute('data-theme', theme);
    renderTheme(theme);
    if (persist) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    }
  }

  renderTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next, true);
    });
  }

  if (window.matchMedia) {
    const scheme = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event) => {
      let stored = null;
      try { stored = localStorage.getItem(THEME_KEY); } catch (e) {}
      if (stored === 'light' || stored === 'dark') return;
      setTheme(event.matches ? 'dark' : 'light', false);
    };
    if (scheme.addEventListener) scheme.addEventListener('change', onChange);
    else if (scheme.addListener) scheme.addListener(onChange);
  }

  /* ------------------------------------------------------------------ *
   * Climate — 270° dial, slider, stepper buttons and mode control
   * ------------------------------------------------------------------ */
  const MIN = 16;
  const MAX = 28;
  const STEP = 0.5;
  const INDOOR = 21.5;
  const ARC = 188.4956; // 270° of the r=40 ring (full circumference 251.327)
  const SWEEP = 270;
  const START = 135; // degrees, CSS angle where the arc begins (bottom-left)

  const climate = $('#climate');
  const dial = $('#dial');
  const dialFill = $('#dial .sui-radial-fill');
  const knob = $('#dialKnob');
  const readout = $('#targetReadout');
  const tempRange = $('#tempRange');
  const statusEl = $('#climateStatus');
  const etaEl = $('#climateEta');
  const modeChipText = $('#modeChipText');
  const modeIcon = $('#modeIcon');
  const statusIcon = $('.statusline i');
  const modeInputs = $$('input[name="climate-mode"]', climate);

  const ACTIONS = {
    heat: { chip: 'Heating', icon: 'ph-thermometer-hot' },
    cool: { chip: 'Cooling', icon: 'ph-snowflake' },
    hold: { chip: 'Holding', icon: 'ph-thermometer' },
    fan: { chip: 'Fan only', icon: 'ph-fan' }
  };

  const initialMode = modeInputs.find((input) => input.checked);
  let mode = initialMode ? initialMode.value : 'heat';
  let target = 22;
  climate.dataset.mode = mode;

  function setTarget(value) {
    target = clamp(Math.round(value / STEP) * STEP, MIN, MAX);

    const text = target.toFixed(1);
    readout.textContent = text + '°';
    tempRange.value = String(target);
    tempRange.setAttribute('aria-valuetext', text + ' degrees Celsius');
    dial.setAttribute('aria-valuenow', text);
    dial.setAttribute('aria-valuetext', text + ' degrees Celsius');

    const fraction = (target - MIN) / (MAX - MIN);
    dialFill.style.strokeDasharray = ARC.toFixed(2);
    dialFill.style.strokeDashoffset = (ARC * (1 - fraction)).toFixed(2);

    const angle = (START + SWEEP * fraction) * Math.PI / 180;
    knob.style.left = (50 + 40 * Math.cos(angle)).toFixed(3) + '%';
    knob.style.top = (50 + 40 * Math.sin(angle)).toFixed(3) + '%';

    updateClimateStatus();
  }

  function updateClimateStatus() {
    const text = target.toFixed(1) + '°';
    let action;
    let status;
    let eta;

    if (mode === 'fan') {
      action = 'fan';
      status = 'Fan only · target ' + text;
      eta = 'continuous';
    } else if (mode === 'auto') {
      if (target > INDOOR + 0.25) {
        action = 'heat';
        status = 'Auto heating to ' + text;
        eta = '~30 min';
      } else if (target < INDOOR - 0.25) {
        action = 'cool';
        status = 'Auto cooling to ' + text;
        eta = '~26 min';
      } else {
        action = 'hold';
        status = 'Holding at ' + text;
        eta = 'stable';
      }
    } else if (mode === 'heat') {
      if (target > INDOOR + 0.25) {
        action = 'heat';
        status = 'Heating to ' + text;
        eta = '~34 min';
      } else {
        action = 'hold';
        status = 'Holding at ' + text;
        eta = 'stable';
      }
    } else {
      if (target < INDOOR - 0.25) {
        action = 'cool';
        status = 'Cooling to ' + text;
        eta = '~28 min';
      } else {
        action = 'hold';
        status = 'Holding at ' + text;
        eta = 'stable';
      }
    }

    statusEl.textContent = status;
    etaEl.textContent = eta;
    modeChipText.textContent = ACTIONS[action].chip;
    modeIcon.className = 'ph ' + ACTIONS[action].icon;
    if (statusIcon) statusIcon.className = 'ph ' + ACTIONS[action].icon;
  }

  function targetFromPointer(event) {
    const rect = dial.getBoundingClientRect();
    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);
    const angle = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
    const relative = (angle - START + 360) % 360;
    const fraction = relative <= SWEEP ? relative / SWEEP : (relative < 315 ? 1 : 0);
    return MIN + fraction * (MAX - MIN);
  }

  let dragging = false;

  dial.addEventListener('pointerdown', (event) => {
    dragging = true;
    dial.classList.add('is-dragging');
    if (dial.setPointerCapture) {
      try { dial.setPointerCapture(event.pointerId); } catch (_) { /* synthetic pointer */ }
    }
    setTarget(targetFromPointer(event));
    event.preventDefault();
  });

  dial.addEventListener('pointermove', (event) => {
    if (dragging) setTarget(targetFromPointer(event));
  });

  function endDrag(event) {
    if (!dragging) return;
    dragging = false;
    dial.classList.remove('is-dragging');
    if (event && dial.releasePointerCapture && event.pointerId != null) {
      try { dial.releasePointerCapture(event.pointerId); } catch (_) { /* already released */ }
    }
  }

  dial.addEventListener('pointerup', endDrag);
  dial.addEventListener('pointercancel', endDrag);
  dial.addEventListener('lostpointercapture', () => {
    dragging = false;
    dial.classList.remove('is-dragging');
  });

  dial.addEventListener('keydown', (event) => {
    let next = target;
    switch (event.key) {
      case 'ArrowUp':
      case 'ArrowRight': next += STEP; break;
      case 'ArrowDown':
      case 'ArrowLeft': next -= STEP; break;
      case 'PageUp': next += 1; break;
      case 'PageDown': next -= 1; break;
      case 'Home': next = MIN; break;
      case 'End': next = MAX; break;
      default: return;
    }
    event.preventDefault();
    setTarget(next);
  });

  tempRange.addEventListener('input', () => setTarget(Number(tempRange.value)));
  $('#tempMinus').addEventListener('click', () => setTarget(target - STEP));
  $('#tempPlus').addEventListener('click', () => setTarget(target + STEP));

  modeInputs.forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      mode = input.value;
      climate.dataset.mode = mode;
      updateClimateStatus();
    });
  });

  /* ------------------------------------------------------------------ *
   * Air — ventilation switch
   * ------------------------------------------------------------------ */
  const ventToggle = $('#ventToggle');
  const ventHint = $('#ventHint');
  ventToggle.addEventListener('change', () => {
    ventHint.textContent = ventToggle.checked ? 'Auto · 32% fan speed' : 'Off';
  });

  /* ------------------------------------------------------------------ *
   * Lighting — power, brightness and one-click colour presets
   * ------------------------------------------------------------------ */
  const lightCard = $('#lightCard');
  const lightToggle = $('#lightToggle');
  const lamp = $('#lamp');
  const brightnessRange = $('#brightnessRange');
  const brightnessValue = $('#brightnessValue');
  const lightHint = $('#lightHint');
  const swatches = $$('.swatch');
  let lightPreset = 'Warm';

  function applyLight() {
    const on = lightToggle.checked;
    const brightness = clamp(Number(brightnessRange.value), 0, 100);

    brightnessValue.textContent = brightness + '%';
    brightnessRange.setAttribute('aria-valuetext', brightness + ' percent' + (on ? '' : ', light off'));
    lightCard.style.setProperty('--lamp-opacity', on ? (brightness / 100 * 0.95).toFixed(2) : '0');
    lamp.classList.toggle('is-off', !on || brightness === 0);
    lightHint.textContent = on ? lightPreset + ' · ' + brightness + '%' : 'Lights off';
  }

  lightToggle.addEventListener('change', applyLight);

  brightnessRange.addEventListener('input', () => {
    if (lightPreset !== 'Custom') {
      lightPreset = 'Custom';
      swatches.forEach((button) => {
        button.classList.remove('is-active');
        button.setAttribute('aria-pressed', 'false');
      });
    }
    applyLight();
  });

  swatches.forEach((button) => {
    button.addEventListener('click', () => {
      lightPreset = button.dataset.name;
      lightCard.style.setProperty('--glow', button.dataset.color);
      brightnessRange.value = button.dataset.brightness;
      lightToggle.checked = true;
      swatches.forEach((other) => {
        const active = other === button;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', String(active));
      });
      applyLight();
    });
  });

  /* ------------------------------------------------------------------ *
   * Music — play state, track skip and volume feedback
   * ------------------------------------------------------------------ */
  const tracks = [
    { title: 'Tidal Drift', artist: 'Lumen Field' },
    { title: 'Paper Lanterns', artist: 'Mira Sol' },
    { title: 'Northbound', artist: 'Kite Season' }
  ];

  const cover = $('#cover');
  const wave = $('#wave');
  const playBtn = $('#playBtn');
  const playIcon = $('#playIcon');
  const trackTitle = $('#trackTitle');
  const trackArtist = $('#trackArtist');
  const volumeRange = $('#volumeRange');
  const volumePill = $('#volumePill');
  const volumeIcon = $('#volumeIcon');

  let trackIndex = 0;
  let playing = false;

  function renderTrack() {
    trackTitle.textContent = tracks[trackIndex].title;
    trackArtist.textContent = tracks[trackIndex].artist;
  }

  function setPlaying(next) {
    playing = next;
    playBtn.classList.toggle('is-playing', playing);
    playBtn.setAttribute('aria-pressed', String(playing));
    playBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    playIcon.className = 'ph ' + (playing ? 'ph-pause' : 'ph-play');
    cover.classList.toggle('is-playing', playing);
    wave.classList.toggle('is-playing', playing);
  }

  playBtn.addEventListener('click', () => setPlaying(!playing));
  $('#nextBtn').addEventListener('click', () => {
    trackIndex = (trackIndex + 1) % tracks.length;
    renderTrack();
  });
  $('#prevBtn').addEventListener('click', () => {
    trackIndex = (trackIndex - 1 + tracks.length) % tracks.length;
    renderTrack();
  });

  function applyVolume() {
    const volume = clamp(Number(volumeRange.value), 0, 100);
    volumePill.textContent = 'Vol ' + volume;
    volumeRange.setAttribute('aria-valuetext', volume + ' percent');
    volumeIcon.className = 'ph ' + (volume === 0 ? 'ph-speaker-none' : (volume < 50 ? 'ph-speaker-low' : 'ph-speaker-high'));
  }

  volumeRange.addEventListener('input', applyVolume);

  /* ------------------------------------------------------------------ *
   * Sidebar — active navigation state
   * ------------------------------------------------------------------ */
  const navButtons = $$('.side-link');
  navButtons.forEach((button) => {
    button.addEventListener('click', () => {
      navButtons.forEach((other) => {
        const active = other === button;
        other.classList.toggle('is-active', active);
        if (active) other.setAttribute('aria-current', 'page');
        else other.removeAttribute('aria-current');
      });
    });
  });

  /* Initial render (softui-css still enhances gauges, chart and theme) */
  setTarget(target);
  applyLight();
  applyVolume();
  setPlaying(false);
  renderTrack();
})();
