import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Button,
  Glass,
  Menu,
  ScrollArea,
  SearchField,
  SegmentedControl,
  Sheet,
  Slider,
  Switch,
  TabBar,
  Toolbar,
} from "glisse";
import {
  Airplay,
  ArrowUpRight,
  Bell,
  ChevronRight,
  Code2,
  FolderCheck,
  HardDrive,
  Heart,
  Hourglass,
  House,
  Info,
  Layers3,
  LibraryBig,
  ListMusic,
  MoonStar,
  Music2,
  Package,
  Palette,
  Pause,
  Plane,
  Play,
  Radio,
  RadioTower,
  RefreshCw,
  Repeat,
  Search,
  SearchX,
  Settings,
  Shuffle,
  SignalHigh,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Type,
  UserRound,
  Volume1,
  Volume2,
  Wifi,
  X,
} from "lucide-react";

const THEME_KEY = "atlas-theme:ios";

const TRACKS = [
  {
    id: "night-flight",
    title: "夜航西飞",
    artist: "林间信号",
    album: "夜航",
    genre: "独立流行",
    duration: 214,
    cover: "assets/cover-night-flight.svg",
  },
  {
    id: "sea-4am",
    title: "凌晨四点的海",
    artist: "周晚晴",
    album: "潮汐",
    genre: "梦幻流行",
    duration: 238,
    cover: "assets/cover-dawn-sea.svg",
  },
  {
    id: "glass-garden",
    title: "Glass Garden",
    artist: "Nova Kite",
    album: "Greenhouse",
    genre: "电子",
    duration: 186,
    cover: "assets/cover-glass-garden.svg",
  },
  {
    id: "city-bloom",
    title: "City in Bloom",
    artist: "Mono Lake",
    album: "Field Notes",
    genre: "City Pop",
    duration: 202,
    cover: "assets/cover-city-bloom.svg",
  },
  {
    id: "southbound",
    title: "慢车去南方",
    artist: "陈屿",
    album: "慢车",
    genre: "民谣",
    duration: 245,
    cover: "assets/cover-slow-train.svg",
  },
];

const MIXES = [
  { name: "夜航歌单", sub: "林间信号、周晚晴", trackIndex: 0, cover: "assets/cover-night-flight.svg" },
  { name: "晨间聚焦", sub: "Glass Garden、City in Bloom", trackIndex: 2, cover: "assets/cover-glass-garden.svg" },
  { name: "City Pop 漫游", sub: "Mono Lake 等 3 首", trackIndex: 3, cover: "assets/cover-city-bloom.svg" },
  { name: "海边慢车", sub: "陈屿、周晚晴", trackIndex: 4, cover: "assets/cover-slow-train.svg" },
];

const STATIONS = [
  {
    id: "tempo-one",
    name: "Tempo One",
    tagline: "流行 · 全天候直播",
    cover: "assets/cover-glass-garden.svg",
    trackIndex: 2,
    live: true,
  },
  {
    id: "deep-focus",
    name: "Deep Focus",
    tagline: "专注 · 极简电子",
    cover: "assets/cover-city-bloom.svg",
    trackIndex: 3,
  },
  {
    id: "night-drive",
    name: "Night Drive",
    tagline: "夜间 · 合成器浪潮",
    cover: "assets/cover-night-flight.svg",
    trackIndex: 0,
  },
  {
    id: "dawn-radio",
    name: "Dawn Radio",
    tagline: "清晨 · 木吉他",
    cover: "assets/cover-slow-train.svg",
    trackIndex: 4,
  },
];

const ARTISTS = [
  { name: "林间信号", count: "12 首歌曲", trackIndex: 0, cover: "assets/cover-night-flight.svg" },
  { name: "周晚晴", count: "8 首歌曲", trackIndex: 1, cover: "assets/cover-dawn-sea.svg" },
  { name: "Nova Kite", count: "15 首歌曲", trackIndex: 2, cover: "assets/cover-glass-garden.svg" },
  { name: "Mono Lake", count: "9 首歌曲", trackIndex: 3, cover: "assets/cover-city-bloom.svg" },
];

const SEARCH_SUGGESTIONS = ["夜航", "海", "Glass", "City", "慢车"];
const GENRES = [
  { label: "独立流行", cover: "assets/cover-night-flight.svg" },
  { label: "梦幻流行", cover: "assets/cover-dawn-sea.svg" },
  { label: "电子", cover: "assets/cover-glass-garden.svg" },
  { label: "City Pop", cover: "assets/cover-city-bloom.svg" },
];

const WALLPAPERS = {
  music: {
    base: ["#13153a", "#4b2b9e", "#ff6b5e"],
    blobs: [
      [0.12, 0.14, 0.66, "rgba(85, 214, 255, .88)"],
      [0.88, 0.25, 0.58, "rgba(255, 79, 163, .82)"],
      [0.72, 0.66, 0.62, "rgba(255, 178, 77, .8)"],
      [0.16, 0.62, 0.52, "rgba(109, 242, 176, .55)"],
      [0.45, 0.98, 0.72, "rgba(11, 15, 56, .8)"],
    ],
    ribbons: [
      [0, 0.27, 0.22, 0.13, 0.42, 0.5, 0.75, 0.28, "rgba(255,255,255,.28)", 0.05],
      [0, 0.8, 0.28, 0.69, 0.5, 0.9, 1, 0.68, "rgba(167, 227, 255, .22)", 0.035],
    ],
  },
  settings: {
    base: ["#0d3b66", "#3f6fd8", "#f2a7c3"],
    blobs: [
      [0.84, 0.18, 0.58, "rgba(69, 224, 208, .8)"],
      [0.2, 0.38, 0.6, "rgba(181, 155, 255, .8)"],
      [0.82, 0.84, 0.6, "rgba(255, 168, 112, .8)"],
      [0.22, 0.88, 0.56, "rgba(255, 215, 119, .65)"],
      [0.5, 0.55, 0.72, "rgba(16, 39, 103, .45)"],
    ],
    ribbons: [
      [0, 0.55, 0.25, 0.42, 0.62, 0.66, 1, 0.48, "rgba(255,255,255,.24)", 0.045],
      [0, 0.17, 0.32, 0.26, 0.6, 0.05, 1, 0.2, "rgba(214, 248, 255, .2)", 0.03],
    ],
  },
  sunset: {
    base: ["#ffb86b", "#ff5f7a", "#6d2bd9"],
    blobs: [
      [0.16, 0.2, 0.62, "rgba(255, 236, 179, .85)"],
      [0.88, 0.32, 0.55, "rgba(255, 79, 129, .72)"],
      [0.62, 0.9, 0.58, "rgba(98, 46, 214, .75)"],
    ],
    ribbons: [
      [0, 0.72, 0.28, 0.48, 0.58, 0.94, 1, 0.62, "rgba(255,255,255,.3)", 0.06],
    ],
  },
  meadow: {
    base: ["#084a5b", "#0fa36b", "#c1f28f"],
    blobs: [
      [0.82, 0.16, 0.55, "rgba(139, 240, 255, .8)"],
      [0.18, 0.48, 0.58, "rgba(67, 255, 197, .72)"],
      [0.78, 0.84, 0.58, "rgba(255, 238, 156, .6)"],
    ],
    ribbons: [
      [0, 0.32, 0.3, 0.16, 0.62, 0.56, 1, 0.3, "rgba(239,255,235,.28)", 0.055],
    ],
  },
  indigo: {
    base: ["#1b1b72", "#5b45e0", "#ff77c8"],
    blobs: [
      [0.15, 0.15, 0.6, "rgba(97, 228, 255, .8)"],
      [0.86, 0.28, 0.55, "rgba(255, 116, 207, .75)"],
      [0.68, 0.86, 0.58, "rgba(255, 204, 117, .65)"],
    ],
    ribbons: [
      [0, 0.66, 0.25, 0.42, 0.62, 0.82, 1, 0.5, "rgba(255,255,255,.26)", 0.05],
    ],
  },
  dusk: {
    base: ["#7b2ff7", "#ff5e7e", "#ffb347"],
    blobs: [
      [0.18, 0.22, 0.6, "rgba(110, 226, 255, .75)"],
      [0.84, 0.24, 0.55, "rgba(255, 96, 152, .78)"],
      [0.6, 0.88, 0.62, "rgba(255, 226, 138, .78)"],
    ],
    ribbons: [
      [0, 0.5, 0.3, 0.18, 0.6, 0.74, 1, 0.36, "rgba(255,255,255,.28)", 0.055],
    ],
  },
};

function fmt(seconds) {
  const total = Math.max(0, Math.round(seconds));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function svgColor(value) {
  const match = /^rgba?\(([^)]+)\)$/.exec(String(value).trim());
  if (!match) return { color: value, opacity: 1 };
  const [r, g, b, a = "1"] = match[1].split(/[,\s/]+/).filter(Boolean);
  return { color: `rgb(${r}, ${g}, ${b})`, opacity: a };
}

function svgStop(value) {
  const { color, opacity } = svgColor(value);
  return `stop-color="${color}" stop-opacity="${opacity}"`;
}

// Each backdrop is painted once as an SVG data URL and rendered as a static
// <img>. glisse treats every canvas as a live frame source, re-uploading it as
// a WebGL texture every frame; a still image is uploaded once and its glass
// redraws only when it moves. A data URL (not a relative asset) keeps the
// image same-origin under file:// so WebGL can sample it.
const BACKDROP_URLS = new Map();

function backdropImage(name, w, h) {
  const key = `${name}:${w}x${h}`;
  const cached = BACKDROP_URLS.get(key);
  if (cached) return cached;
  const palette = WALLPAPERS[name] || WALLPAPERS.music;
  // The earlier portrait canvases scaled blob radii by the long edge; on a
  // wide stage the same proportion keeps glows from swallowing each other.
  const radiusBase = w > h ? Math.min(w, h) * 1.15 : Math.max(w, h);
  const blobDefs = palette.blobs
    .map(
      ([x, y, r, color], index) =>
        `<radialGradient id="b${index}" gradientUnits="userSpaceOnUse" cx="${(x * w).toFixed(1)}" cy="${(y * h).toFixed(1)}" r="${(r * radiusBase).toFixed(1)}"><stop offset="0" ${svgStop(color)}/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>`,
    )
    .join("");
  const blobShapes = palette.blobs
    .map((_, index) => `<rect width="${w}" height="${h}" fill="url(#b${index})"/>`)
    .join("");
  const ribbons = palette.ribbons
    .map(([x0, y0, c1x, c1y, c2x, c2y, x1, y1, color, width]) => {
      const { color: stroke, opacity } = svgColor(color);
      return `<path d="M ${(x0 * w).toFixed(1)} ${(y0 * h).toFixed(1)} C ${(c1x * w).toFixed(1)} ${(c1y * h).toFixed(1)}, ${(c2x * w).toFixed(1)} ${(c2y * h).toFixed(1)}, ${(x1 * w).toFixed(1)} ${(y1 * h).toFixed(1)}" fill="none" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="${Math.max(1, width * Math.min(w, h)).toFixed(1)}" stroke-linecap="round"/>`;
    })
    .join("");
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">` +
    `<defs><linearGradient id="base" x1="0" y1="0" x2="0.85" y2="1">` +
    `<stop offset="0" ${svgStop(palette.base[0])}/>` +
    `<stop offset="0.52" ${svgStop(palette.base[1])}/>` +
    `<stop offset="1" ${svgStop(palette.base[2])}/>` +
    `</linearGradient>${blobDefs}</defs>` +
    `<rect width="${w}" height="${h}" fill="url(#base)"/>${blobShapes}${ribbons}</svg>`;
  const url = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  BACKDROP_URLS.set(key, url);
  return url;
}

/* ---------------------------------------------------------------------------
 * Shared app chrome
 * ------------------------------------------------------------------------- */

function EqIndicator({ playing = true }) {
  return (
    <span className={`eq${playing ? " is-on" : ""}`} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

/* ---------------------------------------------------------------------------
 * Music app
 * ------------------------------------------------------------------------- */

function SongRow({ track, index, active, playing, onPlay }) {
  return (
    <button
      type="button"
      className={`song-row${active ? " is-current" : ""}`}
      aria-current={active ? "true" : undefined}
      onClick={() => onPlay(index)}
    >
      <img className="song-cover" src={track.cover} alt="" width="44" height="44" />
      <span className="song-text">
        <strong>{track.title}</strong>
        <span>
          {track.artist} · {track.album}
        </span>
      </span>
      <span className="song-after">
        {active ? <EqIndicator playing={playing} /> : fmt(track.duration)}
      </span>
    </button>
  );
}

function HomeView({ onPlay }) {
  return (
    <div className="view">
      <header className="large-head">
        <div>
          <h2 className="large-title">主页</h2>
          <p className="large-sub">下午好，知夏</p>
        </div>
      </header>

      <h3 className="section-title">最近播放</h3>
      <div className="rail">
        {TRACKS.map((track, index) => (
          <button key={track.id} type="button" className="cover-card" onClick={() => onPlay(index)}>
            <img src={track.cover} alt="" width="132" height="132" />
            <span className="cover-name">{track.title}</span>
            <span className="cover-meta">{track.artist}</span>
          </button>
        ))}
      </div>

      <h3 className="section-title">为你推荐</h3>
      <div className="mix-grid">
        {MIXES.map((mix) => (
          <button
            key={mix.name}
            type="button"
            className="mix-card"
            onClick={() => onPlay(mix.trackIndex)}
            aria-label={`播放 ${mix.name}`}
          >
            <img src={mix.cover} alt="" />
            <span className="mix-veil" aria-hidden="true" />
            <span className="mix-text">
              <strong>{mix.name}</strong>
              <span>{mix.sub}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function LibraryView({
  category,
  setCategory,
  sortedTracks,
  filteredAlbums,
  currentIndex,
  playing,
  onPlay,
}) {
  return (
    <div className="view">
      <header className="large-head">
        <div>
          <h2 className="large-title">资料库</h2>
          <p className="large-sub">128 首歌曲 · 5 张专辑</p>
        </div>
      </header>

      <div className="seg-wrap">
        <SegmentedControl
          aria-label="资料库视图"
          items={[
            { value: "songs", label: "歌曲" },
            { value: "albums", label: "专辑" },
            { value: "artists", label: "艺人" },
          ]}
          value={category}
          onValueChange={setCategory}
        />
      </div>

      {category === "songs" && (
        <div className="material-panel list-panel">
          {sortedTracks.map((track) => (
            <SongRow
              key={track.id}
              track={track}
              index={track.index}
              active={track.index === currentIndex}
              playing={playing}
              onPlay={onPlay}
            />
          ))}
        </div>
      )}

      {category === "albums" && (
        <div className="album-grid">
          {filteredAlbums.map((album) => (
            <button
              key={album.id}
              type="button"
              className="album-card"
              onClick={() => onPlay(album.trackIndex)}
            >
              <img src={album.cover} alt="" />
              <strong>{album.title}</strong>
              <span>{album.artist}</span>
            </button>
          ))}
        </div>
      )}

      {category === "artists" && (
        <div className="material-panel list-panel">
          {ARTISTS.map((artist) => (
            <button
              key={artist.name}
              type="button"
              className="artist-row"
              onClick={() => onPlay(artist.trackIndex)}
            >
              <img className="artist-cover" src={artist.cover} alt="" width="40" height="40" />
              <span className="song-text">
                <strong>{artist.name}</strong>
                <span>{artist.count}</span>
              </span>
              <ChevronRight size={17} className="row-chevron" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function SearchView({ query, setQuery, results, currentIndex, playing, onPlay }) {
  const trimmed = query.trim();
  return (
    <div className="view">
      <header className="large-head">
        <div>
          <h2 className="large-title">搜索</h2>
        </div>
      </header>

      <div className="search-box">
        <SearchField
          aria-label="搜索歌曲、艺人、专辑或曲风"
          placeholder="歌曲、艺人、专辑"
          value={query}
          onValueChange={setQuery}
          style={{ width: "100%" }}
        />
      </div>

      {trimmed === "" && (
        <div className="search-idle">
          <h3 className="section-title">热门搜索</h3>
          <div className="chip-row">
            {SEARCH_SUGGESTIONS.map((word) => (
              <Button key={word} size="sm" onClick={() => setQuery(word)}>
                {word}
              </Button>
            ))}
          </div>

          <h3 className="section-title">浏览曲风</h3>
          <div className="genre-grid">
            {GENRES.map((genre) => (
              <button
                key={genre.label}
                type="button"
                className="genre-card"
                onClick={() => setQuery(genre.label)}
              >
                <img src={genre.cover} alt="" />
                <span>{genre.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {trimmed !== "" && results.length > 0 && (
        <div>
          <p className="result-count">{results.length} 个结果</p>
          <div className="material-panel list-panel">
            {results.map((track) => (
              <SongRow
                key={track.id}
                track={track}
                index={track.index}
                active={track.index === currentIndex}
                playing={playing}
                onPlay={onPlay}
              />
            ))}
          </div>
        </div>
      )}

      {trimmed !== "" && results.length === 0 && (
        <div className="empty-state material-panel">
          <SearchX size={34} strokeWidth={1.6} />
          <strong>没有找到“{trimmed}”</strong>
          <span>试试歌曲名、艺人、专辑或曲风</span>
          <Button size="sm" onClick={() => setQuery("")}>
            清除搜索
          </Button>
        </div>
      )}
    </div>
  );
}

function RadioView({ currentIndex, playing, onPlay, onTogglePlay }) {
  const hero = STATIONS[0];
  const heroActive = currentIndex === hero.trackIndex;
  return (
    <div className="view">
      <header className="large-head">
        <div>
          <h2 className="large-title">广播</h2>
        </div>
      </header>

      <div className="radio-hero">
        <img src={hero.cover} alt="" />
        <span className="radio-hero-veil" aria-hidden="true" />
        <span className="radio-live">
          <span aria-hidden="true" />
          正在直播
        </span>
        <span className="radio-hero-text">
          <strong>{hero.name}</strong>
          <span>{hero.tagline}</span>
        </span>
        <Button
          className="radio-hero-play"
          size="lg"
          aria-label={heroActive && playing ? "暂停 Tempo One" : "播放 Tempo One"}
          icon={
            heroActive && playing ? <Pause size={18} /> : <Play size={18} />
          }
          onClick={() => {
            if (heroActive) onTogglePlay();
            else onPlay(hero.trackIndex);
          }}
        />
      </div>

      <h3 className="section-title">更多电台</h3>
      <div className="material-panel list-panel">
        {STATIONS.slice(1).map((station) => (
          <button
            key={station.id}
            type="button"
            className="station-row"
            onClick={() => onPlay(station.trackIndex)}
          >
            <img src={station.cover} alt="" width="44" height="44" />
            <span className="song-text">
              <strong>{station.name}</strong>
              <span>{station.tagline}</span>
            </span>
            <Play size={16} className="row-play" />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * App showcase: Now Playing aside + Tempo app shell
 * ------------------------------------------------------------------------- */

function NowPlayingAside({ track, elapsed, playing, currentIndex, onPlay, onOpenSheet }) {
  const pct = Math.max(0, Math.min(100, (elapsed / track.duration) * 100));
  const upcoming = [1, 2, 3].map((step) => {
    const index = (currentIndex + step) % TRACKS.length;
    return { ...TRACKS[index], index };
  });

  return (
    <aside className="app-aside" aria-label="正在播放与接下来播放">
      <div className="material-panel now-card">
        <div className="now-head">
          <span className="now-eyebrow">正在播放</span>
          <EqIndicator playing={playing} />
        </div>
        <img className="now-cover" src={track.cover} alt="" width="240" height="240" />
        <div className="now-meta">
          <strong>{track.title}</strong>
          <span>
            {track.artist} · {track.album}
          </span>
        </div>
        <div className="now-progress" aria-hidden="true">
          <span style={{ width: `${pct}%` }} />
        </div>
        <div className="now-times">
          <span>{fmt(elapsed)}</span>
          <span>{fmt(Math.max(0, track.duration - elapsed))}</span>
        </div>
        <Button className="aside-open-btn" variant="filled" icon={<Play size={15} />} onClick={onOpenSheet}>
          打开播放面板
        </Button>
      </div>

      <div className="material-panel queue-panel">
        <h3>接下来播放</h3>
        {upcoming.map((item) => (
          <button
            key={item.id}
            type="button"
            className="queue-row"
            onClick={() => onPlay(item.index)}
          >
            <img src={item.cover} alt="" width="40" height="40" />
            <span className="queue-text">
              <strong>{item.title}</strong>
              <span>{item.artist}</span>
            </span>
            <Play size={14} className="row-play" />
          </button>
        ))}
      </div>
    </aside>
  );
}

function TempoApp({
  currentIndex,
  elapsed,
  playing,
  onPlay,
  onTogglePlay,
  onOpenSheet,
  theme,
  onToggleTheme,
  onThemeChange,
}) {
  const [tab, setTab] = useState("home");
  const [category, setCategory] = useState("songs");
  const [sortAz, setSortAz] = useState(false);
  const [query, setQuery] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [tab]);

  const track = TRACKS[currentIndex];

  const sortedTracks = useMemo(() => {
    const list = TRACKS.map((item, index) => ({ ...item, index }));
    if (sortAz) list.sort((a, b) => a.title.localeCompare(b.title, "zh-Hans-CN"));
    return list;
  }, [sortAz]);

  const filteredAlbums = useMemo(() => {
    return TRACKS.slice(0, 4).map((item, index) => ({
      id: item.id,
      title: item.album,
      artist: item.artist,
      cover: item.cover,
      trackIndex: index,
    }));
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return TRACKS.map((item, index) => ({ ...item, index })).filter((item) =>
      `${item.title} ${item.artist} ${item.album} ${item.genre}`.toLowerCase().includes(q),
    );
  }, [query]);

  const toolbarItems = [
    [
      {
        label: "搜索",
        icon: <Search size={17} />,
        pressed: tab === "search",
        onSelect: () => setTab("search"),
      },
      {
        label: "打开播放面板",
        icon: <ListMusic size={17} />,
        onSelect: onOpenSheet,
      },
    ],
    ...(tab === "library"
      ? [
          <Menu
            key="library-options"
            aria-label="资料库选项"
            align="end"
            items={[
              { label: "按最近添加排序", onSelect: () => setSortAz(false) },
              { label: "按名称排序", onSelect: () => setSortAz(true) },
              "separator",
              { label: "新建播放列表" },
            ]}
          />,
        ]
      : []),
    <Menu
      key="account"
      aria-label="账户"
      icon={<UserRound size={17} />}
      align="end"
      items={[
        { label: "林知夏 · Tempo 账户" },
        {
          label: theme === "dark" ? "切换到浅色外观" : "切换到深色外观",
          onSelect: onToggleTheme,
        },
        "separator",
        { label: "设置", onSelect: () => setTab("settings") },
      ]}
    />,
  ];

  const tabItems = [
    { value: "home", label: "主页", icon: <House size={19} strokeWidth={1.9} /> },
    { value: "library", label: "资料库", icon: <LibraryBig size={19} strokeWidth={1.9} /> },
    { value: "search", label: "搜索", icon: <Search size={19} strokeWidth={1.9} /> },
    { value: "radio", label: "广播", icon: <Radio size={19} strokeWidth={1.9} /> },
    { value: "settings", label: "设置", icon: <Settings size={19} strokeWidth={1.9} /> },
  ];

  const wallpaper = tab === "settings" ? "settings" : "music";

  return (
    <div className={`tempo-app app-music${tab === "settings" ? " app-settings" : ""}`}>
      <img
        className="app-wallpaper"
        src={backdropImage(wallpaper, 1440, 900)}
        data-glisse-backdrop=""
        aria-hidden="true"
        alt=""
      />
      <div className="app-veil" aria-hidden="true" />

      <header className="app-topbar">
        <div className="app-brand">
          <span className="app-brand-mark">
            <Music2 size={18} strokeWidth={2.2} />
          </span>
          <span className="app-brand-name">Tempo</span>
          <span className="app-brand-tag">音乐</span>
        </div>
        <div className="app-topbar-actions">
          <Toolbar aria-label="Tempo 音乐工具栏" items={toolbarItems} />
        </div>
      </header>

      <ScrollArea ref={scrollRef} className="app-scroll" bar={0} foot={132}>
        <div className="app-content">
          {tab === "settings" ? (
            <SettingsView theme={theme} onThemeChange={onThemeChange} />
          ) : (
            <div className="app-page">
              <div className="app-main">
                {tab === "home" && <HomeView onPlay={onPlay} />}
                {tab === "library" && (
                  <LibraryView
                    category={category}
                    setCategory={setCategory}
                    sortedTracks={sortedTracks}
                    filteredAlbums={filteredAlbums}
                    currentIndex={currentIndex}
                    playing={playing}
                    onPlay={onPlay}
                  />
                )}
                {tab === "search" && (
                  <SearchView
                    query={query}
                    setQuery={setQuery}
                    results={results}
                    currentIndex={currentIndex}
                    playing={playing}
                    onPlay={onPlay}
                  />
                )}
                {tab === "radio" && (
                  <RadioView
                    currentIndex={currentIndex}
                    playing={playing}
                    onPlay={onPlay}
                    onTogglePlay={onTogglePlay}
                  />
                )}
              </div>
              <NowPlayingAside
                track={track}
                elapsed={elapsed}
                playing={playing}
                currentIndex={currentIndex}
                onPlay={onPlay}
                onOpenSheet={onOpenSheet}
              />
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="app-dock">
        <div className="mini-row">
          <Glass
            interactive
            role="button"
            tabIndex={0}
            className="mini-pill"
            aria-label={`正在播放：${track.title}，${track.artist}。打开播放面板`}
            onClick={onOpenSheet}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onOpenSheet();
              }
            }}
          >
            <img className="mini-cover" src={track.cover} alt="" width="32" height="32" />
            <span className="mini-text">
              <strong>{track.title}</strong>
              <span>{track.artist}</span>
            </span>
            <EqIndicator playing={playing} />
          </Glass>
          <Button
            className="mini-play"
            size="lg"
            aria-label={playing ? "暂停" : "播放"}
            icon={playing ? <Pause size={17} /> : <Play size={17} />}
            onClick={onTogglePlay}
          />
        </div>

        <TabBar aria-label="App 导航" items={tabItems} value={tab} onValueChange={setTab} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Settings view
 * ------------------------------------------------------------------------- */

function SettingRow({ tint, icon, label, trailing, children }) {
  return (
    <div className="setting-row">
      <span className={`tile tint-${tint}`}>{icon}</span>
      <span className="setting-label">{label}</span>
      <span className="setting-trailing">{trailing ?? children}</span>
    </div>
  );
}

function SettingsView({ theme, onThemeChange }) {
  const [airplane, setAirplane] = useState(false);
  const [hotspot, setHotspot] = useState(true);
  const [focus, setFocus] = useState(true);
  const [brightness, setBrightness] = useState(78);

  const setAirplaneMode = (on) => {
    setAirplane(on);
    if (on) setHotspot(false);
  };

  const networkSummary = airplane
    ? "飞行模式已开启 · 无线局域网与个人热点已关闭"
    : `无线局域网已连接 Studio 5G · 个人热点${hotspot ? "已开启" : "已关闭"}`;

  return (
    <div className="settings-page app-settings">
      <header className="large-head">
        <div>
          <h2 className="large-title">设置</h2>
          <p className="large-sub">账户、网络、外观与设备</p>
        </div>
      </header>

      <div className="material-panel account-row">
        <span className="account-avatar" aria-hidden="true">
          林
        </span>
        <span className="song-text">
          <strong>林知夏</strong>
          <span>Tempo 账户、云同步与订阅</span>
        </span>
        <ChevronRight size={17} className="row-chevron" />
      </div>

      <div className="settings-cols">
        <div className="settings-col">
          <h3 className="group-label">网络与连接</h3>
          <div className="material-panel setting-group">
            <SettingRow
              tint="orange"
              icon={<Plane size={16} />}
              label="飞行模式"
              trailing={
                <Switch
                  aria-label="飞行模式"
                  checked={airplane}
                  onCheckedChange={setAirplaneMode}
                />
              }
            />
            <SettingRow
              tint="blue"
              icon={<Wifi size={16} />}
              label="无线局域网"
              trailing={
                <>
                  <span className="setting-value">{airplane ? "已关闭" : "Studio 5G"}</span>
                  <ChevronRight size={16} className="row-chevron" />
                </>
              }
            />
            <SettingRow
              tint="green"
              icon={<SignalHigh size={16} />}
              label="蜂窝网络"
              trailing={
                <>
                  <span className="setting-value">{airplane ? "已关闭" : "已启用"}</span>
                  <ChevronRight size={16} className="row-chevron" />
                </>
              }
            />
            <SettingRow
              tint="green"
              icon={<RadioTower size={16} />}
              label="个人热点"
              trailing={
                <Switch
                  aria-label="个人热点"
                  checked={hotspot}
                  disabled={airplane}
                  onCheckedChange={setHotspot}
                />
              }
            />
          </div>
          <p className="group-footer" aria-live="polite">
            {networkSummary}
          </p>

          <h3 className="group-label">通知与专注</h3>
          <div className="material-panel setting-group">
            <SettingRow
              tint="red"
              icon={<Bell size={16} />}
              label="通知"
              trailing={
                <>
                  <span className="setting-value">已开启</span>
                  <ChevronRight size={16} className="row-chevron" />
                </>
              }
            />
            <SettingRow
              tint="pink"
              icon={<Volume2 size={16} />}
              label="声音与触感"
              trailing={<ChevronRight size={16} className="row-chevron" />}
            />
            <SettingRow
              tint="indigo"
              icon={<MoonStar size={16} />}
              label="专注模式"
              trailing={
                <Switch aria-label="专注模式" checked={focus} onCheckedChange={setFocus} />
              }
            />
            <SettingRow
              tint="purple"
              icon={<Hourglass size={16} />}
              label="屏幕使用时间"
              trailing={
                <>
                  <span className="setting-value">2 小时 18 分</span>
                  <ChevronRight size={16} className="row-chevron" />
                </>
              }
            />
          </div>
        </div>

        <div className="settings-col">
          <h3 className="group-label">显示与亮度</h3>
          <div className="material-panel setting-group">
            <div className="setting-row">
              <span className="tile tint-blue">
                <Palette size={16} />
              </span>
              <span className="setting-label">外观</span>
              <span className="setting-trailing">
                <SegmentedControl
                  aria-label="外观"
                  items={[
                    { value: "light", label: "浅色" },
                    { value: "dark", label: "深色" },
                  ]}
                  value={theme}
                  onValueChange={onThemeChange}
                />
              </span>
            </div>
            <div className="setting-row brightness-row">
              <span className="tile tint-amber">
                <Sun size={16} />
              </span>
              <span className="setting-label">亮度</span>
              <Slider
                aria-label="亮度"
                min={0}
                max={100}
                value={brightness}
                onValueChange={setBrightness}
                style={{ flex: 1 }}
              />
              <span className="brightness-value">{brightness}%</span>
            </div>
          </div>

          <h3 className="group-label">通用</h3>
          <div className="material-panel setting-group">
            <SettingRow
              tint="gray"
              icon={<Info size={16} />}
              label="关于本机"
              trailing={
                <>
                  <span className="setting-value">Tempo 1.0.2</span>
                  <ChevronRight size={16} className="row-chevron" />
                </>
              }
            />
            <SettingRow
              tint="blue"
              icon={<RefreshCw size={16} />}
              label="软件更新"
              trailing={
                <>
                  <span className="setting-value">已是最新</span>
                  <ChevronRight size={16} className="row-chevron" />
                </>
              }
            />
            <SettingRow
              tint="gray"
              icon={<HardDrive size={16} />}
              label="存储空间"
              trailing={
                <>
                  <span className="setting-value">可用 86 GB</span>
                  <ChevronRight size={16} className="row-chevron" />
                </>
              }
            />
          </div>
        </div>
      </div>

      <p className="settings-foot">Tempo OS · 本地合成演示</p>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Now Playing sheet
 * ------------------------------------------------------------------------- */

function NowPlayingSheet({
  open,
  onOpenChange,
  track,
  elapsed,
  playing,
  liked,
  shuffle,
  repeat,
  volume,
  onSeek,
  onTogglePlay,
  onPrev,
  onNext,
  onToggleShuffle,
  onToggleRepeat,
  onToggleLike,
  onVolume,
}) {
  const duration = track.duration;
  return (
    <Sheet aria-label="正在播放" open={open} onOpenChange={onOpenChange} className="player-sheet">
      <div className="sheet-player">
        <img className="sheet-cover" src={track.cover} alt="" width="240" height="240" />
        <div className="sheet-detail">
          <div className="sheet-head">
            <span className="sheet-eyebrow">正在播放</span>
            <span className="sheet-head-actions">
              <Button
                aria-label={liked ? "取消收藏" : "收藏"}
                icon={<Heart size={17} fill={liked ? "currentColor" : "none"} />}
                tint={liked ? "var(--red)" : undefined}
                aria-pressed={liked}
                onClick={onToggleLike}
              />
              <Menu
                aria-label="播放选项"
                items={[
                  { label: "添加到播放列表" },
                  { label: "分享歌曲" },
                  "separator",
                  { label: "查看专辑" },
                ]}
              />
              <Button
                aria-label="关闭正在播放"
                icon={<X size={17} />}
                onClick={() => onOpenChange(false)}
              />
            </span>
          </div>

          <h2 className="sheet-title">{track.title}</h2>
          <p className="sheet-artist">
            {track.artist} · {track.album}
          </p>

          <div className="sheet-seek">
            <Slider
              aria-label="播放进度"
              min={0}
              max={duration}
              step={1}
              value={Math.min(elapsed, duration)}
              onValueChange={onSeek}
            />
            <div className="sheet-times">
              <span>{fmt(Math.min(elapsed, duration))}</span>
              <span>-{fmt(Math.max(0, duration - elapsed))}</span>
            </div>
          </div>

          <div className="sheet-controls">
            <Button
              aria-label="随机播放"
              icon={<Shuffle size={18} />}
              tint={shuffle ? "var(--accent)" : undefined}
              aria-pressed={shuffle}
              onClick={onToggleShuffle}
            />
            <Button aria-label="上一首" icon={<SkipBack size={20} fill="currentColor" />} onClick={onPrev} />
            <Button
              className="sheet-play"
              variant="filled"
              size="lg"
              aria-label={playing ? "暂停" : "播放"}
              icon={playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
              onClick={onTogglePlay}
            />
            <Button aria-label="下一首" icon={<SkipForward size={20} fill="currentColor" />} onClick={onNext} />
            <Button
              aria-label="循环播放"
              icon={<Repeat size={18} />}
              tint={repeat ? "var(--accent)" : undefined}
              aria-pressed={repeat}
              onClick={onToggleRepeat}
            />
          </div>

          <div className="sheet-volume">
            <Volume1 size={17} />
            <Slider
              aria-label="音量"
              value={volume}
              onValueChange={onVolume}
              style={{ flex: 1 }}
            />
            <Volume2 size={17} />
          </div>

          <div className="sheet-output">
            <Airplay size={18} />
            <span>输出设备</span>
            <strong>客厅音箱</strong>
          </div>
        </div>
      </div>
    </Sheet>
  );
}

/* ---------------------------------------------------------------------------
 * Case page chrome and anatomy
 * ------------------------------------------------------------------------- */

function MiniStage({ palette, children }) {
  const src = useMemo(() => backdropImage(palette, 570, 300), [palette]);
  return (
    <div className="mini-demo">
      <img src={src} alt="" data-glisse-backdrop="" aria-hidden="true" />
      <div className="mini-controls">{children}</div>
    </div>
  );
}

function Anatomy({ onOpenSheet }) {
  return (
    <section className="anatomy" id="anatomy" aria-labelledby="anatomy-title">
      <div className="wrap">
        <header className="anatomy-head">
          <div>
            <p className="eyebrow">Style anatomy</p>
            <h2 id="anatomy-title">四个关键细节</h2>
          </div>
          <p>
            对照 Apple HIG 的 Materials、Tab bars、Toolbars 与 Sheets
            页面，以及 glisse 文档与真实组件核对过：玻璃只留在悬浮的导航与控制层，内容层继续使用克制的普通材质。
          </p>
        </header>

        <div className="anatomy-grid">
          <article className="anatomy-card">
            <MiniStage palette="sunset">
              <TabBar
                aria-label="演示导航"
                items={[
                  { value: "home", label: "主页", icon: <House size={18} strokeWidth={1.9} /> },
                  { value: "search", label: "搜索", icon: <Search size={18} strokeWidth={1.9} /> },
                  { value: "library", label: "资料库", icon: <LibraryBig size={18} strokeWidth={1.9} /> },
                ]}
                defaultValue="home"
              />
            </MiniStage>
            <span className="tag">Floating bars</span>
            <h3>悬浮玻璃工具栏与 Tab Bar</h3>
            <p>
              工具栏按钮成组落在胶囊玻璃上，Tab Bar 贴底漂浮；内容从下方滚过时被透镜弯折并渐渐虚化，而不是被实心条截断。
            </p>
          </article>

          <article className="anatomy-card">
            <MiniStage palette="meadow">
              <span className="mini-stack">
                <Switch aria-label="演示开关" defaultChecked />
                <Slider aria-label="演示滑块" defaultValue={62} style={{ width: 172 }} />
              </span>
            </MiniStage>
            <span className="tag">Lens controls</span>
            <h3>透镜开关与滑块</h3>
            <p>
              Switch 的拇指按住时抬成一片清玻璃透镜并沿轨道折射；Slider
              拖动时放大下方轨道，松手回弹，配合触觉般的弹簧过渡。
            </p>
          </article>

          <article className="anatomy-card">
            <MiniStage palette="indigo">
              <SegmentedControl
                aria-label="演示分段控件"
                items={[
                  { value: "songs", label: "歌曲" },
                  { value: "albums", label: "专辑" },
                  { value: "artists", label: "艺人" },
                ]}
                defaultValue="songs"
              />
            </MiniStage>
            <span className="tag">Concentric shapes</span>
            <h3>胶囊、同心圆角与分段控件</h3>
            <p>
              按钮、分段控件与 Sheet
              的圆角彼此同心，选中项在透镜下移动；图标与标签保持单色，只让系统蓝与开关绿承担强调。
            </p>
          </article>

          <article className="anatomy-card">
            <MiniStage palette="dusk">
              <Button variant="filled" icon={<Play size={16} />} onClick={onOpenSheet}>
                打开正在播放
              </Button>
            </MiniStage>
            <span className="tag">Sheets &amp; layering</span>
            <h3>Sheet 从底边浮起</h3>
            <p>
              Now Playing 用 Sheet 从底边滑出，可拖拽、按 Esc 或点遮罩关闭；玻璃只承载控制与导航，内容层留在普通材质上。
            </p>
          </article>
        </div>

        <div className="library-line">
          <span>实现栈</span>
          <span className="chip">
            <Package size={14} /> glisse 1.0.2 · MIT
          </span>
          <span className="chip">
            <Code2 size={14} /> React 19.3.1
          </span>
          <span className="chip">
            <Sparkles size={14} /> Lucide Icons
          </span>
          <span className="chip">
            <Type size={14} /> Inter（SF Pro 回退）
          </span>
          <span className="chip">
            <FolderCheck size={14} /> 资源在本地 vendor/，file:// 可离线打开
          </span>
        </div>
      </div>
    </section>
  );
}

function App() {
  const [theme, setTheme] = useState(() =>
    typeof document !== "undefined" && document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light",
  );

  const [trackIndex, setTrackIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState({});
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [volume, setVolume] = useState(68);
  const [sheetOpen, setSheetOpen] = useState(false);

  const track = TRACKS[trackIndex];

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (err) {
      /* localStorage can be unavailable on file:// */
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#000000" : "#F2F2F7");
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((now) => (now === "dark" ? "light" : "dark"));
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => {
      setElapsed((value) => value + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing, trackIndex]);

  const playTrack = useCallback((index) => {
    setTrackIndex(index);
    setElapsed(0);
    setPlaying(true);
  }, []);

  const advance = useCallback(
    (direction = 1) => {
      setTrackIndex((prev) => {
        if (shuffle && TRACKS.length > 1) {
          let next = prev;
          while (next === prev) next = Math.floor(Math.random() * TRACKS.length);
          return next;
        }
        return (prev + direction + TRACKS.length) % TRACKS.length;
      });
      setElapsed(0);
      setPlaying(true);
    },
    [shuffle],
  );

  useEffect(() => {
    if (!playing || elapsed < track.duration) return;
    if (repeat) {
      setElapsed(0);
    } else {
      advance(1);
    }
  }, [elapsed, playing, repeat, track.duration, advance]);

  const togglePlay = useCallback(() => setPlaying((value) => !value), []);
  const openSheet = useCallback(() => setSheetOpen(true), []);

  const goPrev = useCallback(() => {
    if (elapsed > 3) {
      setElapsed(0);
      return;
    }
    advance(-1);
  }, [elapsed, advance]);

  const toggleLike = useCallback(() => {
    setLiked((map) => ({ ...map, [track.id]: !map[track.id] }));
  }, [track.id]);

  return (
    <>
      <header className="site-header">
        <div className="wrap">
          <a className="brand" href="#top" aria-label="Tempo 音乐 首页">
            <span className="brand-mark">
              <Music2 size={19} strokeWidth={2.2} />
            </span>
            <span>Tempo</span>
            <span className="brand-sub">UI 风格图鉴 · iOS / Liquid Glass</span>
          </a>
          <nav className="site-nav" aria-label="页面导航">
            <a className="nav-link" href="#anatomy">
              风格解剖
            </a>
            <a className="nav-link" href="#anatomy">
              组件清单
            </a>
            <button
              className="theme-toggle"
              type="button"
              data-theme-toggle=""
              aria-label={theme === "dark" ? "切换到浅色模式" : "切换到深色模式"}
              aria-pressed={theme === "dark"}
              title="切换深浅色"
              onClick={toggleTheme}
            >
              {theme === "dark" ? <Sun size={18} /> : <MoonStar size={18} />}
            </button>
            <a className="btn" href="#anatomy">
              开始体验
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">UI 风格图鉴 · Case 06 · 应用与后台</p>
            <h1 id="hero-title">
              iOS / <span className="thin">Liquid Glass</span>
            </h1>
            <p className="lead">
              Tempo 音乐按 Apple HIG 的 <b>Liquid Glass</b> 分层，用 <b>glisse</b> 做成一个完整的页面应用：
              <b>玻璃工具栏</b>、<b>胶囊 Tab Bar</b>、<b>可拖拽 Sheet</b> 与只在导航和控制层出现的折射高光，
              内容层保持克制的普通材质。
            </p>

            <div className="hero-actions">
              <a className="btn btn-lg" href="#anatomy">
                查看风格解剖
              </a>
              <a
                className="btn-ghost"
                href="https://glisse.kelvinzhang.ca/"
                target="_blank"
                rel="noopener"
              >
                glisse 文档 <ArrowUpRight size={15} />
              </a>
              <a
                className="btn-ghost"
                href="https://developer.apple.com/design/human-interface-guidelines/materials"
                target="_blank"
                rel="noopener"
              >
                Apple HIG · Materials <ArrowUpRight size={15} />
              </a>
            </div>

          </div>

          <div className="hero-side">
            <ul className="feature-list">
              <li>
                <span className="feature-icon tint-blue">
                  <Layers3 size={19} />
                </span>
                <span className="feature-text">
                  <strong>玻璃工具栏与 Tab Bar</strong>
                  <span>玻璃浮在壁纸之上，滚过底部的内容会被透镜弯折</span>
                </span>
              </li>
              <li>
                <span className="feature-icon tint-indigo">
                  <SlidersHorizontal size={19} />
                </span>
                <span className="feature-text">
                  <strong>可拖拽 Sheet 与透镜控件</strong>
                  <span>Switch 拇指抬起成透镜，Slider 拖动放大轨道，Sheet 从底边滑出</span>
                </span>
              </li>
              <li>
                <span className="feature-icon tint-green">
                  <ListMusic size={19} />
                </span>
                <span className="feature-text">
                  <strong>分组设置与标准材质</strong>
                  <span>内容层用普通材质与发丝分隔，玻璃只留给导航与操作</span>
                </span>
              </li>
              <li>
                <span className="feature-icon tint-orange">
                  <Palette size={18} />
                </span>
                <span className="feature-text">
                  <strong>折射高光与自适应明暗</strong>
                  <span>浅色 / 深色主题下保留边缘折射、色散与高光描边</span>
                </span>
              </li>
            </ul>
            <div className="tokens" aria-label="Design tokens">
              <span className="chip">
                <span className="swatch" style={{ background: "#007AFF" }} />
                #007AFF 操作蓝
              </span>
              <span className="chip">
                <span className="swatch" style={{ background: "#34C759" }} />
                #34C759 开关绿
              </span>
              <span className="chip">
                <span className="swatch swatch-pill" />
                胶囊 + 36px Sheet 圆角
              </span>
              <span className="chip">
                <span className="swatch swatch-glass" />
                rgba 玻璃高光
              </span>
              <span className="chip">
                <Type size={14} />
                SF Pro → Inter
              </span>
            </div>
          </div>
        </section>

        <section className="app-showcase" aria-label="Tempo 页面应用示例">
          <div className="wrap">
            <TempoApp
              currentIndex={trackIndex}
              elapsed={elapsed}
              playing={playing}
              onPlay={playTrack}
              onTogglePlay={togglePlay}
              onOpenSheet={openSheet}
              theme={theme}
              onToggleTheme={toggleTheme}
              onThemeChange={setTheme}
            />
            <p className="showcase-caption">
              <span>
                <Music2 size={14} /> Tempo 音乐
              </span>
              <span className="cap-sub">
                · 单页应用：主页、资料库、搜索、广播与设置共用同一套玻璃工具栏、迷你播放器与 Now Playing Sheet
              </span>
            </p>
          </div>
        </section>

        <Anatomy onOpenSheet={openSheet} />
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <span>
            UI 风格图鉴 · iOS / Liquid Glass 案例 — 本地合成演示，非 Apple
            官方页面，仅用 glisse 组件复刻 Liquid Glass 风格语言。提示：把本页 index.html 与 notes.md
            连同 Prompt 一起交给 Agent，效果更稳定。
          </span>
          <nav aria-label="参考来源">
            <a
              href="https://developer.apple.com/design/human-interface-guidelines/materials"
              target="_blank"
              rel="noopener"
            >
              HIG · Materials
            </a>
            <a
              href="https://developer.apple.com/design/human-interface-guidelines/tab-bars"
              target="_blank"
              rel="noopener"
            >
              HIG · Tab bars
            </a>
            <a
              href="https://developer.apple.com/design/human-interface-guidelines/toolbars"
              target="_blank"
              rel="noopener"
            >
              HIG · Toolbars
            </a>
            <a href="https://github.com/0kzh/glisse" target="_blank" rel="noopener">
              glisse · GitHub
            </a>
          </nav>
        </div>
      </footer>

      <NowPlayingSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        track={track}
        elapsed={elapsed}
        playing={playing}
        liked={!!liked[track.id]}
        shuffle={shuffle}
        repeat={repeat}
        volume={volume}
        onSeek={(value) => setElapsed(value)}
        onTogglePlay={togglePlay}
        onPrev={goPrev}
        onNext={() => advance(1)}
        onToggleShuffle={() => setShuffle((value) => !value)}
        onToggleRepeat={() => setRepeat((value) => !value)}
        onToggleLike={toggleLike}
        onVolume={setVolume}
      />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
