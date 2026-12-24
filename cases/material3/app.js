/* Morrow — Material 3 notes app behaviour (vanilla JS, works from file://). */
(() => {
  'use strict';

  const html = document.documentElement;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const SEEDS = { violet: 'Violet', ocean: 'Ocean', garden: 'Garden', sunset: 'Sunset' };
  const THEME_KEY = 'atlas-theme:material3';
  const LABEL_ICONS = { Work: 'work', Ideas: 'lightbulb', Personal: 'person', Travel: 'flight' };
  const LABEL_TONES = { Work: 'primary', Ideas: 'secondary', Personal: 'tertiary', Travel: 'tertiary' };
  const VIEWS = {
    home: 'All notes',
    starred: 'Starred',
    archive: 'Archive',
    trash: 'Trash',
  };

  // Seed data for the demo product.
  const notes = [
    {
      id: 1, title: 'Weekly review — week 42', label: 'Work', tone: 'primary', starred: true,
      body: 'What moved, what stalled, and the three things that deserve a quieter week. Keep the list short enough to actually finish.',
      time: 'Today, 09:15', checklist: { done: 3, total: 5 }, archived: false, trashed: false,
    },
    {
      id: 2, title: 'Studio moodboard', label: 'Ideas', tone: 'secondary', starred: false,
      body: 'Warm paper tones, rounded shapes, one saturated accent. Pull references for the brand refresh before Thursday.',
      time: 'Today, 08:40', media: true, archived: false, trashed: false,
    },
    {
      id: 3, title: 'Farmers market run', label: 'Personal', tone: 'tertiary', starred: false,
      body: 'Saturday morning list — the earlier the better for the good tomatoes and the last of the stone fruit.',
      time: 'Tomorrow, 08:00', checklist: { done: 1, total: 6 }, archived: false, trashed: false,
    },
    {
      id: 4, title: 'Lisbon, slowly', label: 'Travel', tone: 'primary', starred: true,
      body: 'Three days, no rush: morning pastries in Alfama, the ferry to Cacilhas, and a long walk along the river at sunset.',
      time: 'Mon, 18:22', archived: false, trashed: false,
    },
    {
      id: 5, title: 'Reading queue', label: 'Ideas', tone: 'secondary', starred: false,
      body: 'Short fiction for the commute, one long essay for Sunday, and that design-systems book I keep starting over.',
      time: 'Sun, 21:05', archived: false, trashed: false,
    },
    {
      id: 6, title: '1:1 talking points', label: 'Work', tone: 'tertiary', starred: false,
      body: 'Growth plan, the handoff for the onboarding project, and what “calm software” means for the next release.',
      time: 'Fri, 16:30', archived: true, trashed: false,
    },
    {
      id: 7, title: 'Gift ideas for Mom', label: 'Personal', tone: 'primary', starred: false,
      body: 'Ceramic pour-over set, the illustrated bird guide, or a weekend at the coast in spring.',
      time: 'Thu, 12:10', archived: false, trashed: false,
    },
    {
      id: 8, title: 'Old grocery list', label: 'Personal', tone: 'secondary', starred: false,
      body: 'Oat milk, lemons, the good bread, something green for the weekend.',
      time: 'Dec 12', archived: false, trashed: true,
    },
  ];

  let seq = 100;
  let dialogLabel = 'Ideas';
  let snackbarTimer = 0;

  const state = { view: 'home', label: 'All', query: '', seed: 'violet', mode: 'light' };

  const el = {
    grid: $('#noteGrid'),
    empty: $('#emptyState'),
    sectionTitle: $('#sectionTitle'),
    sectionMeta: $('#sectionMeta'),
    clearFilters: $('#clearFilters'),
    search: $('#search'),
    searchClear: $('#searchClear'),
    labelChips: $('#labelChips'),
    dialogChips: $('#dialogChips'),
    dialog: $('#noteDialog'),
    noteTitle: $('#noteTitle'),
    noteBody: $('#noteBody'),
    cancelNote: $('#cancelNote'),
    saveNote: $('#saveNote'),
    modeSwitch: $('#modeSwitch'),
    themeToggle: $('#themeToggle'),
    appearancePanel: $('#appearancePanel'),
    appearanceBtn: $('#appearanceBtn'),
    snackbar: $('#snackbar'),
    snackbarText: $('#snackbarText'),
    snackbarAction: $('#snackbarAction'),
    dueCount: $('#dueCount'),
    emptyReset: $('#emptyReset'),
    manageLabels: $('#manageLabels'),
  };

  /* ---------- storage ---------- */

  function storeGet(key) {
    try { return window.localStorage.getItem(key); } catch (err) { return null; }
  }
  function storeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (err) { /* file:// without storage */ }
  }

  /* ---------- helpers ---------- */

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (ch) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
  }

  /* ---------- rendering ---------- */

  function visibleNotes() {
    const q = state.query.toLowerCase();
    return notes
      .filter((n) => {
        if (state.view === 'home' && (n.archived || n.trashed)) return false;
        if (state.view === 'starred' && (!n.starred || n.archived || n.trashed)) return false;
        if (state.view === 'archive' && (!n.archived || n.trashed)) return false;
        if (state.view === 'trash' && !n.trashed) return false;
        if (state.label !== 'All' && n.label !== state.label) return false;
        if (q && !`${n.title} ${n.body} ${n.label}`.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => Number(b.starred) - Number(a.starred));
  }

  function cardHTML(note, index) {
    const icon = LABEL_ICONS[note.label] || 'label';
    const title = esc(note.title);
    let extra = '';

    if (note.checklist) {
      const { done, total } = note.checklist;
      const pct = Math.round((done / total) * 100);
      extra += `
        <div class="note-progress">
          <span class="note-progress-head"><md-icon>check</md-icon>${done} of ${total} done</span>
          <div class="progress-track" role="progressbar" aria-label="Checklist progress" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}">
            <span style="width:${pct}%"></span>
          </div>
        </div>`;
    }
    if (note.media) {
      extra += '<div class="note-media" aria-hidden="true"><span class="m1"></span><span class="m2"></span><span class="m3"></span></div>';
    }

    let action;
    if (state.view === 'archive') {
      action = { name: 'unarchive', icon: 'unarchive', label: 'Move back to notes' };
    } else if (state.view === 'trash') {
      action = { name: 'restore', icon: 'restore_from_trash', label: 'Restore note' };
    } else {
      action = { name: 'archive', icon: 'archive', label: 'Archive note' };
    }

    return `
      <article class="note" data-tone="${note.tone}" data-id="${note.id}" style="--i:${index}">
        <div class="note-top">
          <span class="note-label"><md-icon>${icon}</md-icon>${esc(note.label)}</span>
          <md-icon-button class="note-star ${note.starred ? 'is-on' : ''}" data-action="star" title="${note.starred ? 'Starred' : 'Star'}" aria-label="${note.starred ? 'Remove star from' : 'Star'} ${title}">
            <md-icon>star</md-icon>
          </md-icon-button>
        </div>
        <h3>${title}</h3>
        <p class="note-text">${esc(note.body)}</p>
        ${extra}
        <div class="note-foot">
          <span class="note-time"><md-icon>schedule</md-icon>${esc(note.time)}</span>
          <div class="note-actions">
            <md-icon-button data-action="${action.name}" title="${action.label}" aria-label="${action.label}: ${title}">
              <md-icon>${action.icon}</md-icon>
            </md-icon-button>
          </div>
        </div>
      </article>`;
  }

  function syncChips() {
    $$('md-filter-chip', el.labelChips).forEach((chip) => {
      chip.selected = chip.dataset.label === state.label;
    });
  }

  function syncViewButtons() {
    $$('[data-view]').forEach((btn) => {
      const active = btn.dataset.view === state.view;
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
  }

  function render() {
    syncChips();
    syncViewButtons();

    const list = visibleNotes();
    el.grid.innerHTML = list.map(cardHTML).join('');
    el.empty.hidden = list.length !== 0;

    el.sectionTitle.textContent = state.label === 'All' ? VIEWS[state.view] : `${state.label} · ${VIEWS[state.view]}`;
    const meta = [`${list.length} ${list.length === 1 ? 'note' : 'notes'}`];
    if (state.query) meta.push(`matching “${state.query}”`);
    el.sectionMeta.textContent = meta.join(' · ');

    el.clearFilters.hidden = !(state.label !== 'All' || state.query);
    el.searchClear.hidden = state.query === '';
  }

  /* ---------- appearance ---------- */

  function applyTheme() {
    html.dataset.theme = state.mode;
    html.dataset.seed = state.seed;
    $$('.swatch').forEach((btn) => {
      btn.setAttribute('aria-checked', String(btn.dataset.seed === state.seed));
    });
    if (el.modeSwitch.selected !== (state.mode === 'dark')) {
      el.modeSwitch.selected = state.mode === 'dark';
    }
    if (el.themeToggle) {
      const dark = state.mode === 'dark';
      el.themeToggle.setAttribute('aria-pressed', String(dark));
      el.themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      const icon = $('#themeToggleIcon');
      if (icon) icon.textContent = dark ? 'light_mode' : 'dark_mode';
    }
  }

  function setSeed(name, announce = true) {
    if (!SEEDS[name] || name === state.seed) {
      closeAppearance();
      return;
    }
    state.seed = name;
    applyTheme();
    storeSet('morrow.seed', name);
    if (announce) {
      showSnackbar(`Dynamic color: ${SEEDS[name]}`, { action: 'Surprise me', onAction: () => surprise() });
    }
    closeAppearance();
  }

  function surprise() {
    const names = Object.keys(SEEDS).filter((name) => name !== state.seed);
    setSeed(names[Math.floor(Math.random() * names.length)], true);
  }

  function setMode(next, announce = true) {
    if (next !== 'dark' && next !== 'light') return;
    if (next === state.mode) return;
    state.mode = next;
    applyTheme();
    storeSet(THEME_KEY, next);
    if (announce) showSnackbar(next === 'dark' ? 'Dark theme on' : 'Light theme on');
  }

  function syncMode() {
    setMode(el.modeSwitch.selected ? 'dark' : 'light');
  }

  function openAppearance() {
    el.appearancePanel.classList.add('is-open');
    el.appearanceBtn.setAttribute('aria-expanded', 'true');
  }
  function closeAppearance() {
    el.appearancePanel.classList.remove('is-open');
    el.appearanceBtn.setAttribute('aria-expanded', 'false');
  }

  /* ---------- snackbar ---------- */

  function showSnackbar(message, { action, onAction } = {}) {
    window.clearTimeout(snackbarTimer);
    el.snackbarText.textContent = message;
    if (action && typeof onAction === 'function') {
      el.snackbarAction.textContent = action;
      el.snackbarAction.hidden = false;
      el.snackbarAction.onclick = () => {
        el.snackbar.classList.remove('is-open');
        onAction();
      };
    } else {
      el.snackbarAction.hidden = true;
      el.snackbarAction.onclick = null;
    }
    el.snackbar.classList.add('is-open');
    snackbarTimer = window.setTimeout(() => el.snackbar.classList.remove('is-open'), 4200);
  }

  /* ---------- notes ---------- */

  function setView(view) {
    if (!VIEWS[view] || view === state.view) return;
    state.view = view;
    syncViewButtons();
    render();
  }

  function resetFilters() {
    state.label = 'All';
    state.query = '';
    el.search.value = '';
    render();
  }

  function onSearch() {
    const value = (el.search.value || '').trim();
    if (value === state.query) return;
    state.query = value;
    render();
  }

  function syncDialogChips() {
    $$('md-filter-chip', el.dialogChips).forEach((chip) => {
      chip.selected = chip.dataset.label === dialogLabel;
    });
  }

  function openDialog() {
    el.noteTitle.value = '';
    el.noteBody.value = '';
    el.noteTitle.error = false;
    el.noteTitle.errorText = '';
    dialogLabel = state.label !== 'All' ? state.label : 'Ideas';
    syncDialogChips();
    window.clearTimeout(snackbarTimer);
    el.snackbar.classList.remove('is-open');
    el.dialog.show();
    window.setTimeout(() => {
      try { el.noteTitle.focus(); } catch (err) { /* focus is optional */ }
    }, 80);
  }

  function saveNote() {
    const title = (el.noteTitle.value || '').trim();
    const body = (el.noteBody.value || '').trim();
    if (!title && !body) {
      el.noteTitle.error = true;
      el.noteTitle.errorText = 'Add a title or a few words to save this note.';
      try { el.noteTitle.focus(); } catch (err) { /* focus is optional */ }
      return;
    }

    const note = {
      id: ++seq,
      title: title || 'Untitled note',
      body: body || 'No extra details yet.',
      label: dialogLabel,
      tone: LABEL_TONES[dialogLabel] || 'primary',
      starred: false,
      archived: false,
      trashed: false,
      time: 'Just now',
    };
    notes.unshift(note);
    el.dialog.close();

    state.query = '';
    el.search.value = '';
    if (state.view !== 'home') state.view = 'home';
    if (state.label !== 'All' && state.label !== note.label) state.label = 'All';
    render();
    showSnackbar(`Saved to ${note.label}`);
  }

  /* ---------- events ---------- */

  el.grid.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-action]');
    if (!trigger) return;
    const card = trigger.closest('.note');
    const note = card && notes.find((n) => n.id === Number(card.dataset.id));
    if (!note) return;

    const action = trigger.dataset.action;
    if (action === 'star') {
      note.starred = !note.starred;
      render();
      showSnackbar(note.starred ? `Starred “${note.title}”` : `Removed star from “${note.title}”`);
    } else if (action === 'archive') {
      note.archived = true;
      render();
      showSnackbar(`Archived “${note.title}”`, {
        action: 'Undo',
        onAction: () => { note.archived = false; render(); },
      });
    } else if (action === 'unarchive') {
      note.archived = false;
      render();
      showSnackbar(`Moved “${note.title}” back to notes`);
    } else if (action === 'restore') {
      note.trashed = false;
      note.archived = false;
      render();
      showSnackbar(`Restored “${note.title}”`);
    }
  });

  el.labelChips.addEventListener('click', (event) => {
    const chip = event.target.closest('md-filter-chip');
    if (!chip || !chip.dataset.label) return;
    state.label = chip.dataset.label;
    render();
  });

  el.dialogChips.addEventListener('click', (event) => {
    const chip = event.target.closest('md-filter-chip');
    if (!chip || !chip.dataset.label) return;
    dialogLabel = chip.dataset.label;
    syncDialogChips();
  });

  $$('[data-view]').forEach((btn) => btn.addEventListener('click', () => setView(btn.dataset.view)));

  $$('.swatch').forEach((btn) => btn.addEventListener('click', () => setSeed(btn.dataset.seed)));

  if (el.themeToggle) {
    el.themeToggle.addEventListener('click', () => setMode(state.mode === 'dark' ? 'light' : 'dark'));
  }

  $$('[data-action="surprise"]').forEach((btn) => btn.addEventListener('click', () => surprise()));
  $('#heroSurprise').addEventListener('click', () => surprise());

  el.modeSwitch.addEventListener('change', syncMode);
  el.modeSwitch.addEventListener('click', () => window.requestAnimationFrame(syncMode));

  el.appearanceBtn.addEventListener('click', () => {
    if (el.appearancePanel.classList.contains('is-open')) closeAppearance();
    else openAppearance();
  });
  document.addEventListener('click', (event) => {
    if (!el.appearancePanel.classList.contains('is-open')) return;
    if (event.target.closest('#appearancePanel') || event.target.closest('#appearanceBtn')) return;
    closeAppearance();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeAppearance();
  });

  el.search.addEventListener('input', onSearch);
  el.search.addEventListener('change', onSearch);
  el.searchClear.addEventListener('click', () => {
    el.search.value = '';
    state.query = '';
    render();
  });

  el.clearFilters.addEventListener('click', resetFilters);
  el.emptyReset.addEventListener('click', resetFilters);

  $('#heroNew').addEventListener('click', openDialog);
  $('#fabExtended').addEventListener('click', openDialog);
  $('#fabMobile').addEventListener('click', openDialog);
  el.cancelNote.addEventListener('click', () => el.dialog.close());
  el.saveNote.addEventListener('click', saveNote);

  el.manageLabels.addEventListener('click', () => {
    showSnackbar('4 labels · Work, Ideas, Personal and Travel');
  });

  /* ---------- boot ---------- */

  const storedSeed = storeGet('morrow.seed') || storeGet('morrow.theme');
  // The inline <head> script already resolved the polarity before first paint.
  state.seed = SEEDS[storedSeed] ? storedSeed : 'violet';
  state.mode = html.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  el.dueCount.textContent = String(
    notes.filter((n) => n.checklist && !n.archived && !n.trashed && n.checklist.done < n.checklist.total).length
  );
  applyTheme();
  render();
})();
