import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import LiquidGlass from "liquid-glass-react";
import gsap from "gsap";
import {
  Airplay,
  AudioLines,
  Bell,
  Heart,
  Headphones,
  House,
  LibraryBig,
  LockKeyhole,
  MoonStar,
  MoreHorizontal,
  Pause,
  Play,
  Radio,
  Repeat,
  Search,
  Settings,
  Shuffle,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Volume2,
  Wifi,
  X,
} from "lucide-react";

const TRACKS = [
  {
    id: "velvet-orbit",
    title: "Velvet Orbit",
    artist: "Mira Voss",
    album: "Nocturne in Glass",
    duration: 214,
    cover: "assets/cover-velvet-orbit.svg",
  },
  {
    id: "tidal-memory",
    title: "Tidal Memory",
    artist: "Kiro & the Haze",
    album: "Blue Hour Stereo",
    duration: 187,
    cover: "assets/cover-tidal-memory.svg",
  },
  {
    id: "amber-static",
    title: "Amber Static",
    artist: "Nova Lune",
    album: "Daybreak Radio",
    duration: 241,
    cover: "assets/cover-amber-static.svg",
  },
];

const WALLPAPERS = [
  { id: "dusk", label: "Dusk" },
  { id: "tide", label: "Tide" },
];

const DOCK = [
  { id: "home", label: "Home", Icon: House },
  { id: "listen", label: "Listen", Icon: Headphones },
  { id: "radio", label: "Radio", Icon: Radio },
  { id: "library", label: "Library", Icon: LibraryBig },
  { id: "settings", label: "Settings", Icon: Settings },
];

function prefersReducedMotion() {
  return typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function fmt(seconds) {
  const total = Math.max(0, Math.round(seconds));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/**
 * Wraps liquid-glass-react (which centers itself with translate(-50%, -50%))
 * inside a sized slot so the glass can be laid out like a normal block.
 */
function GlassSlot({ className = "", cornerRadius = 30, children, ...rest }) {
  return (
    <div className={`glass-slot ${className}`}>
      <LiquidGlass
        {...rest}
        cornerRadius={cornerRadius}
        padding="0px"
        style={{ position: "absolute", top: "50%", left: "50%", width: "100%", height: "100%" }}
      >
        <div className="glass-content">{children}</div>
      </LiquidGlass>
    </div>
  );
}

function ToggleRow({ Icon, title, onText, offText, checked, onToggle }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={`toggle-row${checked ? " is-on" : ""}`}
      onClick={onToggle}
    >
      <span className="toggle-icon" aria-hidden="true">
        <Icon size={17} strokeWidth={1.9} />
      </span>
      <span className="toggle-text">
        <strong>{title}</strong>
        <span>{checked ? onText : offText}</span>
      </span>
      <span className="switch" aria-hidden="true">
        <span />
      </span>
    </button>
  );
}

function ControlCenter({
  toggles,
  onToggle,
  brightness,
  setBrightness,
  volume,
  setVolume,
  track,
  playing,
  onPlayPause,
  onClose,
}) {
  return (
    <div className="cc">
      <div className="panel-head">
        <h2>Control Centre</h2>
        <button
          type="button"
          className="icon-btn small"
          aria-label="Close Control Centre"
          onClick={onClose}
        >
          <X size={18} />
        </button>
      </div>

      <div className="cc-toggles">
        <ToggleRow
          Icon={Wifi}
          title="Wi-Fi"
          onText="Studio 5G"
          offText="Off"
          checked={toggles.wifi}
          onToggle={() => onToggle("wifi")}
        />
        <ToggleRow
          Icon={MoonStar}
          title="Focus"
          onText="Do Not Disturb"
          offText="Off"
          checked={toggles.focus}
          onToggle={() => onToggle("focus")}
        />
        <ToggleRow
          Icon={Airplay}
          title="AirPlay"
          onText="Living Room"
          offText="Off"
          checked={toggles.airplay}
          onToggle={() => onToggle("airplay")}
        />
      </div>

      <div className="cc-sliders">
        <label className="cc-slider">
          <Sun size={16} aria-hidden="true" />
          <input
            type="range"
            min="10"
            max="100"
            step="1"
            value={brightness}
            onChange={(e) => setBrightness(Number(e.target.value))}
            aria-label="Display brightness"
          />
          <span>{brightness}%</span>
        </label>
        <label className="cc-slider">
          <Volume2 size={16} aria-hidden="true" />
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label="Output volume"
          />
          <span>{volume}%</span>
        </label>
      </div>

      <div className="cc-now">
        <img src={track.cover} alt="" width="44" height="44" />
        <div className="cc-now-text">
          <strong>{track.title}</strong>
          <span>{track.artist}</span>
        </div>
        <button
          type="button"
          className="play-btn small"
          aria-label={playing ? "Pause" : "Play"}
          onClick={onPlayPause}
        >
          {playing ? (
            <Pause size={18} fill="currentColor" strokeWidth={0} />
          ) : (
            <Play size={18} fill="currentColor" strokeWidth={0} />
          )}
        </button>
      </div>

      <p className="cc-note">
        <LockKeyhole size={13} aria-hidden="true" />
        Glass controls stay legible over rich content.
      </p>
    </div>
  );
}

function App() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(46);
  const [liked, setLiked] = useState(false);

  const [refraction, setRefraction] = useState(78);
  const [frost, setFrost] = useState(32);
  const [wall, setWall] = useState("dusk");
  const [reduceGlass, setReduceGlass] = useState(false);
  const [dock, setDock] = useState("listen");

  const [ccOpen, setCcOpen] = useState(false);
  const [toggles, setToggles] = useState({ wifi: true, focus: false, airplay: true });
  const [brightness, setBrightness] = useState(64);
  const [volume, setVolume] = useState(72);
  const [theme, setTheme] = useState(() =>
    typeof document !== "undefined" && document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light"
  );

  const coverRef = useRef(null);
  const ccRef = useRef(null);
  const scrimRef = useRef(null);
  const track = TRACKS[trackIndex];

  const glass = useMemo(
    () => ({
      displacementScale: refraction,
      blurAmount: 0.015 + (frost / 100) * 0.14,
      saturation: 168,
      aberrationIntensity: 2.4,
      elasticity: 0.12,
    }),
    [refraction, frost]
  );

  const playPause = useCallback(() => setPlaying((p) => !p), []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("atlas-theme:liquid-glass", next);
      } catch (err) {
        /* storage unavailable on some file:// contexts */
      }
      return next;
    });
  }, []);

  const nextTrack = useCallback((auto = false) => {
    setTrackIndex((i) => (i + 1) % TRACKS.length);
    setPosition(0);
    if (!auto) setLiked(false);
  }, []);

  const prevTrack = useCallback(() => {
    setTrackIndex((i) => (i - 1 + TRACKS.length) % TRACKS.length);
    setPosition(0);
    setLiked(false);
  }, []);

  const selectTrack = useCallback(
    (i) => {
      if (i === trackIndex) {
        setPlaying((p) => !p);
        return;
      }
      setTrackIndex(i);
      setPosition(0);
      setLiked(false);
    },
    [trackIndex]
  );

  /* Playback clock */
  useEffect(() => {
    if (!playing) return undefined;
    const id = window.setInterval(() => {
      setPosition((p) => Math.min(p + 0.25, track.duration));
    }, 250);
    return () => window.clearInterval(id);
  }, [playing, track.duration]);

  /* Auto-advance at the end of a track */
  useEffect(() => {
    if (playing && position >= track.duration) nextTrack(true);
  }, [playing, position, track.duration, nextTrack]);

  /* Cover art reacts to track changes */
  useEffect(() => {
    if (!coverRef.current || prefersReducedMotion()) return;
    gsap.fromTo(
      coverRef.current,
      { scale: 0.92, rotate: -1.4, autoAlpha: 0.55 },
      { scale: 1, rotate: 0, autoAlpha: 1, duration: 0.65, ease: "power3.out" }
    );
  }, [trackIndex]);

  /* Control Centre enter / exit */
  useEffect(() => {
    if (!ccOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") closeControlCentre();
    };
    window.addEventListener("keydown", onKey);
    if (!prefersReducedMotion() && ccRef.current) {
      gsap.fromTo(
        ccRef.current,
        { x: 48, autoAlpha: 0, scale: 0.97 },
        { x: 0, autoAlpha: 1, scale: 1, duration: 0.4, ease: "power3.out" }
      );
      gsap.fromTo(
        scrimRef.current,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.3, ease: "power2.out" }
      );
    }
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ccOpen]);

  const closeControlCentre = useCallback(() => {
    if (!prefersReducedMotion() && ccRef.current) {
      gsap.to(ccRef.current, {
        x: 34,
        autoAlpha: 0,
        scale: 0.97,
        duration: 0.22,
        ease: "power2.in",
        onComplete: () => setCcOpen(false),
      });
      gsap.to(scrimRef.current, { autoAlpha: 0, duration: 0.2 });
      return;
    }
    setCcOpen(false);
  }, []);

  const pct = Math.min(100, (position / track.duration) * 100);
  const wallDusk = wall === "dusk";

  return (
    <div className={`stage${reduceGlass ? " is-reduced" : ""}`}>
      <div
        className="wallpaper wall-dusk"
        style={{ opacity: wallDusk ? 1 : 0 }}
        aria-hidden="true"
      />
      <div
        className="wallpaper wall-tide"
        style={{ opacity: wallDusk ? 0 : 1 }}
        aria-hidden="true"
      />
      <div className="scrim" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      {/* Top toolbar: brand, case label, actions */}
      <header className="topbar">
        <GlassSlot className="brand-slot" cornerRadius={999} {...glass}>
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              <Sparkles size={16} strokeWidth={2.1} />
            </span>
            <span className="brand-text">
              <strong>Prism</strong>
              <span>Spatial player</span>
            </span>
          </div>
        </GlassSlot>

        <GlassSlot className="case-slot" cornerRadius={999} {...glass}>
          <span className="case-tag">
            <span className="case-dot" aria-hidden="true" />
            <span>Liquid Glass</span>
            <span className="case-sep" aria-hidden="true">
              /
            </span>
            <span className="case-sub">Apple 2025 material</span>
          </span>
        </GlassSlot>

        <GlassSlot className="actions-slot" cornerRadius={999} {...glass}>
          <div className="actions">
            <button type="button" className="icon-btn" aria-label="Search">
              <Search size={18} />
            </button>
            <button type="button" className="icon-btn" aria-label="Notifications">
              <Bell size={18} />
              <span className="dot" aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`icon-btn${ccOpen ? " is-on" : ""}`}
              aria-label="Control Centre"
              aria-pressed={ccOpen}
              onClick={() => (ccOpen ? closeControlCentre() : setCcOpen(true))}
            >
              <SlidersHorizontal size={18} />
            </button>
            <button
              type="button"
              className="icon-btn"
              data-theme-toggle=""
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              onClick={toggleTheme}
            >
              {theme === "dark" ? (
                <Sun size={18} strokeWidth={1.9} />
              ) : (
                <MoonStar size={18} strokeWidth={1.9} />
              )}
            </button>
            <span className="avatar" aria-hidden="true">
              MV
            </span>
          </div>
        </GlassSlot>
      </header>

      <main className="main">
        {/* Now playing */}
        <GlassSlot className="player-slot" cornerRadius={40} {...glass}>
          <div className="player">
            <div className="player-head">
              <span className="eyebrow">
                <AudioLines size={14} aria-hidden="true" />
                Now playing · Spatial audio
              </span>
              <button
                type="button"
                className={`icon-btn small${liked ? " is-on" : ""}`}
                aria-label={liked ? "Remove from favourites" : "Add to favourites"}
                aria-pressed={liked}
                onClick={() => setLiked((v) => !v)}
              >
                <Heart size={17} fill={liked ? "currentColor" : "none"} />
              </button>
            </div>

            <div className="cover-wrap">
              <img
                ref={coverRef}
                className="cover"
                src={track.cover}
                alt={`${track.album} cover art`}
                width="280"
                height="280"
                draggable="false"
              />
              <span className="cover-gloss" aria-hidden="true" />
            </div>

            <div className="track-line">
              <div className="track-text">
                <h1>{track.title}</h1>
                <p>
                  {track.artist} · {track.album}
                </p>
              </div>
              <button type="button" className="icon-btn small" aria-label="More options">
                <MoreHorizontal size={20} />
              </button>
            </div>

            <div className="scrub">
              <div className="scrub-zone">
                <div className="scrub-rail">
                  <span className="scrub-fill" style={{ width: `${pct}%` }} />
                  <span className="scrub-knob" style={{ left: `${pct}%` }} />
                </div>
                <input
                  className="scrub-input"
                  type="range"
                  min="0"
                  max={track.duration}
                  step="1"
                  value={Math.round(position)}
                  onChange={(e) => setPosition(Number(e.target.value))}
                  aria-label="Seek position"
                />
              </div>
              <div className="times">
                <span>{fmt(position)}</span>
                <span>{fmt(track.duration)}</span>
              </div>
            </div>

            <div className="transport">
              <button type="button" className="t-btn" aria-label="Shuffle">
                <Shuffle size={19} />
              </button>
              <button type="button" className="t-btn" aria-label="Previous track" onClick={prevTrack}>
                <SkipBack size={22} fill="currentColor" />
              </button>
              <button
                type="button"
                className="play-btn"
                aria-label={playing ? "Pause" : "Play"}
                onClick={playPause}
              >
                {playing ? (
                  <Pause size={24} fill="currentColor" strokeWidth={0} />
                ) : (
                  <Play size={24} fill="currentColor" strokeWidth={0} />
                )}
              </button>
              <button type="button" className="t-btn" aria-label="Next track" onClick={() => nextTrack()}>
                <SkipForward size={22} fill="currentColor" />
              </button>
              <button type="button" className="t-btn" aria-label="Repeat">
                <Repeat size={19} />
              </button>
            </div>
          </div>
        </GlassSlot>

        <div className="side-col">
          {/* Material controls */}
          <GlassSlot className="appearance-slot" cornerRadius={34} {...glass}>
            <div className="panel-head">
              <h2>Appearance</h2>
              <span className="live">
                <span aria-hidden="true" />
                Live
              </span>
            </div>
            <p className="panel-sub">Tune the material. Every glass surface updates as you drag.</p>

            <label className="field">
              <span className="field-head">
                <span>Refraction</span>
                <em>{refraction}</em>
              </span>
              <input
                type="range"
                min="0"
                max="120"
                step="2"
                value={refraction}
                onChange={(e) => setRefraction(Number(e.target.value))}
                aria-label="Glass refraction strength"
              />
            </label>

            <label className="field">
              <span className="field-head">
                <span>Frost</span>
                <em>{frost}%</em>
              </span>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={frost}
                onChange={(e) => setFrost(Number(e.target.value))}
                aria-label="Glass frost amount"
              />
            </label>

            <div className="field">
              <span className="field-head">
                <span>Backdrop</span>
                <em>{WALLPAPERS.find((w) => w.id === wall)?.label}</em>
              </span>
              <div className="seg" role="group" aria-label="Backdrop wallpaper">
                {WALLPAPERS.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    className={wall === w.id ? "is-on" : ""}
                    aria-pressed={wall === w.id}
                    onClick={() => setWall(w.id)}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={reduceGlass}
              className={`pref-row${reduceGlass ? " is-on" : ""}`}
              onClick={() => setReduceGlass((v) => !v)}
            >
              <span>Reduce transparency</span>
              <span className="switch" aria-hidden="true">
                <span />
              </span>
            </button>
          </GlassSlot>

          {/* Queue */}
          <GlassSlot className="queue-slot" cornerRadius={34} {...glass}>
            <div className="panel-head">
              <h2>Up next</h2>
              <span className="count">{TRACKS.length} tracks</span>
            </div>
            <ul className="queue">
              {TRACKS.map((t, i) => (
                <li key={t.id}>
                  <button
                    type="button"
                    className={`queue-row${i === trackIndex ? " is-current" : ""}`}
                    aria-current={i === trackIndex ? "true" : undefined}
                    onClick={() => selectTrack(i)}
                  >
                    <img src={t.cover} alt="" width="42" height="42" />
                    <span className="queue-text">
                      <strong>{t.title}</strong>
                      <span>{t.artist}</span>
                    </span>
                    {i === trackIndex ? (
                      <span className={`eq${playing ? " is-playing" : ""}`} aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                    ) : (
                      <span className="queue-time">{fmt(t.duration)}</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </GlassSlot>
        </div>
      </main>

      {/* Floating dock */}
      <nav className="dock-wrap" aria-label="Primary">
        <GlassSlot className="dock-slot" cornerRadius={999} {...glass}>
          <div className="dock">
            {DOCK.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                className={`dock-btn${dock === id ? " is-on" : ""}`}
                aria-label={label}
                aria-pressed={dock === id}
                onClick={() => setDock(id)}
              >
                <Icon size={21} strokeWidth={1.9} />
              </button>
            ))}
          </div>
        </GlassSlot>
      </nav>

      {/* Control Centre */}
      {ccOpen && (
        <div className="cc-layer">
          <button
            ref={scrimRef}
            type="button"
            className="cc-scrim"
            aria-label="Close Control Centre"
            onClick={closeControlCentre}
          />
          <div className="cc-wrap" ref={ccRef}>
            <GlassSlot className="cc-slot" cornerRadius={38} {...glass}>
              <ControlCenter
                toggles={toggles}
                onToggle={(key) => setToggles((t) => ({ ...t, [key]: !t[key] }))}
                brightness={brightness}
                setBrightness={setBrightness}
                volume={volume}
                setVolume={setVolume}
                track={track}
                playing={playing}
                onPlayPause={playPause}
                onClose={closeControlCentre}
              />
            </GlassSlot>
          </div>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
