import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Theme, Flex, Text, Heading, Card, Button, IconButton, TextField, Select, Switch,
  SegmentedControl, Slider, Checkbox, RadioCards, Badge, Kbd, Progress, Tooltip,
} from '@radix-ui/themes';
import {
  GearIcon, MoonIcon, SunIcon, DesktopIcon, KeyboardIcon, BellIcon, ArchiveIcon,
  InfoCircledIcon, MagnifyingGlassIcon, Cross2Icon, DownloadIcon, CheckCircledIcon, TrashIcon,
} from '@radix-ui/react-icons';

const PREF_KEY = 'trellis:preferences-v1';
const THEME_KEY = 'atlas-theme:radix-themes';
const THEME_PREF_KEY = 'atlas-theme-pref:radix-themes';

const CATEGORIES = [
  { id: 'general', label: '通用', en: 'General', icon: GearIcon, desc: '启动、工作区与语言等基础选项。' },
  { id: 'appearance', label: '外观', en: 'Appearance', icon: DesktopIcon, desc: '主题、强调色与界面密度。' },
  { id: 'shortcuts', label: '快捷键', en: 'Shortcuts', icon: KeyboardIcon, desc: '快捷键方案与常用按键。' },
  { id: 'notifications', label: '通知', en: 'Notifications', icon: BellIcon, desc: '桌面提醒、声音与免打扰。' },
  { id: 'storage', label: '存储', en: 'Storage', icon: ArchiveIcon, desc: '本地缓存、备份与存储占用。' },
  { id: 'about', label: '关于', en: 'About', icon: InfoCircledIcon, desc: '版本信息、更新与配置导出。' },
];

const CAT_LABEL = Object.fromEntries(CATEGORIES.map(c => [c.id, c.label]));

const DEFAULTS = {
  launchView: 'last',
  restoreWindow: true,
  loginAtStartup: false,
  workspacePath: '~/Documents/Trellis',
  language: 'zh',
  singleClick: false,
  updateChannel: 'stable',
  accent: 'indigo',
  radius: 'medium',
  scaling: 100,
  reduceMotion: false,
  compactRows: false,
  showIcons: true,
  shortcutsEnabled: true,
  showHints: true,
  keyScheme: 'default',
  desktopNotifications: true,
  notificationSound: true,
  dnd: false,
  notifyPosition: 'bottom-right',
  digest: false,
  cacheRetention: '90d',
  autoClean: true,
  backupPath: '~/Documents/Trellis Backup',
  pauseOnMetered: false,
  autoDownload: true,
  telemetry: false,
};

const FIELDS = [
  { key: 'launchView', cat: 'general', group: '启动', kind: 'select', title: '启动时打开', desc: '打开 Trellis 时恢复上次的标签与窗口。', options: [['last', '上次会话'], ['home', '首页'], ['blank', '空白工作区']], width: 180 },
  { key: 'restoreWindow', cat: 'general', group: '启动', kind: 'switch', title: '恢复窗口大小与位置', desc: '关闭后保留窗口尺寸、位置与全屏状态。' },
  { key: 'loginAtStartup', cat: 'general', group: '启动', kind: 'switch', title: '登录系统时自动启动', desc: '在后台启动并保持同步，不显示主窗口。' },
  { key: 'workspacePath', cat: 'general', group: '工作区', kind: 'text', title: '默认工作区目录', desc: '新建文档与项目时使用的默认位置。', placeholder: '~/Documents/Trellis' },
  { key: 'language', cat: 'general', group: '工作区', kind: 'select', title: '界面语言', desc: '仅影响界面文案，不改变文档内容。', options: [['zh', '简体中文'], ['en', 'English'], ['ja', '日本語']], width: 180 },
  { key: 'singleClick', cat: 'general', group: '工作区', kind: 'checkbox', title: '单击即可打开项目', desc: '关闭后需要双击列表中的项目。' },
  { key: 'updateChannel', cat: 'general', group: '工作区', kind: 'radio-cards', title: '更新通道', desc: '选择接收新版本的节奏，可随时切换。', options: [['stable', '稳定版', '只接收经过完整验证的正式版本'], ['beta', '预览版', '提前体验即将发布的功能'], ['nightly', '开发版', '每日构建，可能不稳定']] },

  { key: 'appearance', cat: 'appearance', group: '主题', kind: 'appearance', title: '外观', desc: '立即生效，并记住这台设备上的选择。', options: [['system', '跟随系统'], ['light', '浅色'], ['dark', '深色']] },
  { key: 'accent', cat: 'appearance', group: '界面', kind: 'select', title: '强调色', desc: '用于主按钮、开关与选区高亮；保存后写入配置。', options: [['indigo', '靛蓝'], ['violet', '紫罗兰'], ['teal', '青绿'], ['amber', '琥珀'], ['crimson', '玫红']], width: 160 },
  { key: 'radius', cat: 'appearance', group: '界面', kind: 'segmented', title: '圆角', desc: '调整按钮、输入框与卡片等控件的圆角大小。', options: [['none', '无'], ['small', '小'], ['medium', '中'], ['large', '大'], ['full', '全']] },
  { key: 'scaling', cat: 'appearance', group: '界面', kind: 'slider', title: '界面缩放', desc: '按 5% 步进缩放控件与间距，不改变系统字体。', min: 90, max: 110, step: 5, suffix: '%' },
  { key: 'reduceMotion', cat: 'appearance', group: '界面', kind: 'switch', title: '减少动效', desc: '关闭过渡与滑入动画，仅保留必要的状态变化。' },
  { key: 'compactRows', cat: 'appearance', group: '列表', kind: 'switch', title: '紧凑行高', desc: '缩小设置行的上下间距，在一屏内显示更多选项。' },
  { key: 'showIcons', cat: 'appearance', group: '列表', kind: 'switch', title: '显示分类图标', desc: '在左侧分类导航中显示图标。' },

  { key: 'shortcutsEnabled', cat: 'shortcuts', group: '键盘', kind: 'switch', title: '启用键盘快捷键', desc: '关闭后仅保留文本输入框中的系统快捷键。' },
  { key: 'showHints', cat: 'shortcuts', group: '键盘', kind: 'checkbox', title: '按住修饰键时显示提示', desc: '临时在按钮旁显示可用的快捷键。' },
  { key: 'keyScheme', cat: 'shortcuts', group: '键盘', kind: 'select', title: '快捷键方案', desc: '选择与编辑习惯匹配的按键布局。', options: [['default', 'Trellis 默认'], ['emacs', 'Emacs'], ['vim', 'Vim']], width: 160 },
  { key: 'shortcutList', cat: 'shortcuts', group: '常用快捷键', kind: 'shortcut-list', title: '窗口内快捷键', desc: '以下快捷键在设置窗口中始终可用。', items: [
    { label: '打开命令面板', keys: ['Ctrl', 'K'] },
    { label: '搜索设置项', keys: ['Ctrl', 'F'] },
    { label: '保存更改', keys: ['Ctrl', 'S'] },
    { label: '切换明暗主题', keys: ['Ctrl', 'Shift', 'L'] },
    { label: '恢复全部默认值', keys: ['Alt', 'R'] },
  ] },

  { key: 'desktopNotifications', cat: 'notifications', group: '通知', kind: 'switch', title: '桌面通知', desc: '在系统通知中心显示提醒。' },
  { key: 'notificationSound', cat: 'notifications', group: '通知', kind: 'switch', title: '提示音', desc: '收到提醒时播放默认提示音。' },
  { key: 'dnd', cat: 'notifications', group: '通知', kind: 'switch', title: '免打扰模式', desc: '暂时隐藏所有横幅与声音，直到手动关闭。' },
  { key: 'notifyPosition', cat: 'notifications', group: '通知', kind: 'select', title: '通知位置', desc: '桌面通知在屏幕上出现的位置。', options: [['bottom-right', '右下角'], ['top-right', '右上角'], ['center', '屏幕中央']], width: 160 },
  { key: 'digest', cat: 'notifications', group: '摘要', kind: 'checkbox', title: '每日摘要', desc: '每天 09:00 汇总未读提醒，仅发送一次。' },

  { key: 'cacheRetention', cat: 'storage', group: '本地数据', kind: 'select', title: '缓存保留', desc: '预览与缩略图的本地缓存保留时长。', options: [['30d', '30 天'], ['90d', '90 天'], ['1y', '1 年'], ['forever', '永久']], width: 140 },
  { key: 'autoClean', cat: 'storage', group: '本地数据', kind: 'switch', title: '自动清理旧缓存', desc: '磁盘空间不足时优先清理最近未使用的缓存。' },
  { key: 'backupPath', cat: 'storage', group: '本地数据', kind: 'text', title: '备份目录', desc: '本地备份写入的位置，不会上传到网络。', placeholder: '~/Documents/Trellis Backup' },
  { key: 'pauseOnMetered', cat: 'storage', group: '同步', kind: 'switch', title: '按流量计费时暂停同步', desc: '检测到计费网络时只保留本地更改。' },
  { key: 'storageUsage', cat: 'storage', group: '存储占用', kind: 'storage-usage', title: '磁盘占用', desc: '当前工作区在本地的存储分布。' },

  { key: 'aboutInfo', cat: 'about', group: '关于', kind: 'about-info', title: '版本信息', desc: '当前安装的 Trellis 版本与渠道。' },
  { key: 'autoDownload', cat: 'about', group: '关于', kind: 'checkbox', title: '自动下载更新', desc: '在空闲时下载更新，重启后安装。' },
  { key: 'telemetry', cat: 'about', group: '关于', kind: 'switch', title: '发送匿名使用统计', desc: '仅包含功能使用频次，不包含文档内容与文件名。' },
  { key: 'exportConfig', cat: 'about', group: '配置', kind: 'export-config', title: '导出配置', desc: '将设置与外观偏好导出为 JSON 文件。' },
];

const BLOCK_KINDS = new Set(['radio-cards', 'shortcut-list', 'storage-usage', 'about-info', 'export-config']);

function loadPrefs() {
  try {
    const raw = localStorage.getItem(PREF_KEY);
    if (!raw) return { ...DEFAULTS };
    const parsed = JSON.parse(raw);
    const out = { ...DEFAULTS };
    for (const k of Object.keys(DEFAULTS)) {
      if (parsed && Object.prototype.hasOwnProperty.call(parsed, k) && typeof parsed[k] === typeof DEFAULTS[k]) out[k] = parsed[k];
    }
    return out;
  } catch (e) {
    return { ...DEFAULTS };
  }
}

function readAppearancePref() {
  try {
    const p = localStorage.getItem(THEME_PREF_KEY);
    if (p === 'system' || p === 'light' || p === 'dark') return p;
    const t = localStorage.getItem(THEME_KEY);
    if (t === 'light' || t === 'dark') return t;
  } catch (e) { /* ignore */ }
  return 'system';
}

function haystack(field) {
  const parts = [field.title, field.desc || '', field.group, field.key];
  if (field.options) parts.push(field.options.flat().join(' '));
  if (field.items) parts.push(field.items.map(i => `${i.label} ${i.keys.join(' ')}`).join(' '));
  if (field.kind === 'storage-usage') parts.push('存储 缓存 磁盘 清理 空间');
  if (field.kind === 'about-info') parts.push('Trellis 版本 更新 本地优先');
  if (field.kind === 'export-config') parts.push('导出 备份 JSON 配置文件');
  return parts.join(' ').toLowerCase();
}

function groupFields(fields, byCat) {
  const out = [];
  for (const f of fields) {
    const last = out[out.length - 1];
    if (last && last.name === f.group && (!byCat || last.cat === f.cat)) last.fields.push(f);
    else out.push({ name: f.group, cat: f.cat, fields: [f] });
  }
  return out;
}

function StorageBar({ label, gb, max }) {
  return (
    <div className="storage-row">
      <span className="storage-label">{label}</span>
      <Progress className="storage-progress" value={Math.min(100, (gb / max) * 100)} size="1" aria-label={`${label}占用`} />
      <span className="storage-value">{gb.toFixed(1)} GB</span>
    </div>
  );
}

function WithIcon({ children }) {
  return <span className="with-icon">{children}</span>;
}

function Control({ field, value, onChange, onCleanCache, cacheGb, onExport, appearancePref, onAppearance }) {
  switch (field.kind) {
    case 'switch':
      return <Switch size="2" checked={!!value} onCheckedChange={onChange} aria-label={field.title} />;
    case 'checkbox':
      return <Checkbox size="2" checked={!!value} onCheckedChange={onChange} aria-label={field.title} />;
    case 'select':
      return (
        <Select.Root size="2" value={String(value)} onValueChange={onChange}>
          <Select.Trigger className="select-trigger" variant="surface" aria-label={field.title} style={{ minWidth: field.width || 170 }} />
          <Select.Content position="popper">
            {field.options.map(([v, label]) => <Select.Item key={v} value={v}>{label}</Select.Item>)}
          </Select.Content>
        </Select.Root>
      );
    case 'segmented':
      return (
        <SegmentedControl.Root className="seg-control" size="2" value={String(value)} onValueChange={onChange} aria-label={field.title}>
          {field.options.map(([v, label]) => <SegmentedControl.Item key={v} value={v}>{label}</SegmentedControl.Item>)}
        </SegmentedControl.Root>
      );
    case 'appearance':
      return (
        <SegmentedControl.Root className="seg-control" size="2" value={appearancePref} onValueChange={onAppearance} aria-label={field.title}>
          {field.options.map(([v, label]) => <SegmentedControl.Item key={v} value={v}>{label}</SegmentedControl.Item>)}
        </SegmentedControl.Root>
      );
    case 'slider':
      return (
        <div className="slider-wrap">
          <Slider className="scale-slider" size="2" value={[Number(value)]} min={field.min} max={field.max} step={field.step} onValueChange={(v) => onChange(v[0])} aria-label={field.title} />
          <Text size="2" color="gray" className="slider-value">{value}{field.suffix}</Text>
        </div>
      );
    case 'text':
      return (
        <TextField.Root className="text-field" size="2" value={String(value)} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} aria-label={field.title} />
      );
    case 'radio-cards':
      return (
        <RadioCards.Root className="radio-cards" size="2" value={String(value)} onValueChange={onChange} columns={{ initial: '1', md: '3' }} aria-label={field.title}>
          {field.options.map(([v, t, d]) => (
            <RadioCards.Item key={v} value={v}>
              <Flex direction="column" gap="1">
                <Text size="2" weight="medium">{t}</Text>
                <Text size="1" color="gray">{d}</Text>
              </Flex>
            </RadioCards.Item>
          ))}
        </RadioCards.Root>
      );
    case 'shortcut-list':
      return (
        <div className="shortcut-list">
          {field.items.map(item => (
            <div className="shortcut-row" key={item.label}>
              <span>{item.label}</span>
              <Flex gap="1" align="center">{item.keys.map(k => <Kbd key={k} size="2">{k}</Kbd>)}</Flex>
            </div>
          ))}
        </div>
      );
    case 'storage-usage':
      return (
        <div className="storage">
          <StorageBar label="文档" gb={4.2} max={5} />
          <StorageBar label="缓存" gb={cacheGb} max={5} />
          <StorageBar label="版本历史" gb={0.6} max={5} />
          <div className="storage-actions">
            <Button variant="soft" color="gray" size="2" onClick={onCleanCache} disabled={cacheGb === 0}>
              <WithIcon><TrashIcon width="15" height="15" /><span>清理缓存</span></WithIcon>
            </Button>
            <Text size="1" color="gray">{cacheGb === 0 ? '缓存已清空' : `可释放 ${cacheGb.toFixed(1)} GB`}</Text>
          </div>
        </div>
      );
    case 'about-info':
      return (
        <div className="about">
          <div className="about-head">
            <span className="about-mark" aria-hidden="true">T</span>
            <div>
              <div className="about-name">Trellis <Badge variant="soft" color="green" size="1" className="about-badge">已是最新</Badge></div>
              <div className="about-meta">版本 1.4.0 · build 2026.12.24 · macOS / Windows / Linux</div>
            </div>
          </div>
          <p className="about-desc">本地优先的桌面工作区：文档、项目与提醒保存在这台设备上，不依赖账号，也不会上传内容。启动与设置完全离线可用。</p>
        </div>
      );
    case 'export-config':
      return (
        <div className="export-row">
          <Button variant="soft" color="gray" size="2" onClick={onExport}>
            <WithIcon><DownloadIcon width="15" height="15" /><span>导出配置…</span></WithIcon>
          </Button>
          <Text size="1" color="gray">导出当前已保存的设置与外观偏好。</Text>
        </div>
      );
    default:
      return null;
  }
}

function FieldRow({ field, value, onChange, onCleanCache, cacheGb, onExport, appearancePref, onAppearance }) {
  const block = BLOCK_KINDS.has(field.kind);
  return (
    <div className={`setting-row${block ? ' setting-row-block' : ''}`}>
      <div className="setting-text">
        <div className="setting-title">{field.title}</div>
        {field.desc && <div className="setting-desc">{field.desc}</div>}
      </div>
      <div className={block ? 'setting-block' : 'setting-control'}>
        <Control
          field={field}
          value={value}
          onChange={onChange}
          onCleanCache={onCleanCache}
          cacheGb={cacheGb}
          onExport={onExport}
          appearancePref={appearancePref}
          onAppearance={onAppearance}
        />
      </div>
    </div>
  );
}

function App() {
  const [saved, setSaved] = useState(loadPrefs);
  const [draft, setDraft] = useState(saved);
  const [category, setCategory] = useState('general');
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState(null);
  const [cacheGb, setCacheGb] = useState(1.8);
  const [appearancePref, setAppearancePref] = useState(readAppearancePref);
  const [theme, setTheme] = useState(() => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'));
  const searchRef = useRef(null);
  const scrollRef = useRef(null);
  const toastTimer = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  };
  useEffect(() => () => { if (toastTimer.current) clearTimeout(toastTimer.current); }, []);

  // Resolve the theme from the preference (system / light / dark) before the first effect-driven paint,
  // and keep html[data-theme] + localStorage in sync with the resolved value.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const resolved = appearancePref === 'system' ? (mq.matches ? 'dark' : 'light') : appearancePref;
      setTheme(resolved);
      document.documentElement.setAttribute('data-theme', resolved);
      try {
        localStorage.setItem(THEME_PREF_KEY, appearancePref);
        if (appearancePref === 'system') localStorage.removeItem(THEME_KEY);
        else localStorage.setItem(THEME_KEY, resolved);
      } catch (e) { /* ignore */ }
    };
    apply();
    if (appearancePref === 'system') {
      mq.addEventListener('change', apply);
      return () => mq.removeEventListener('change', apply);
    }
    return undefined;
  }, [appearancePref]);

  const dirtyKeys = useMemo(
    () => Object.keys(DEFAULTS).filter(k => JSON.stringify(draft[k]) !== JSON.stringify(saved[k])),
    [draft, saved],
  );
  const dirty = dirtyKeys.length;
  const atDefaults = useMemo(
    () => Object.keys(DEFAULTS).every(k => JSON.stringify(draft[k]) === JSON.stringify(DEFAULTS[k])),
    [draft],
  );

  const save = () => {
    if (!dirty) return;
    setSaved(draft);
    try { localStorage.setItem(PREF_KEY, JSON.stringify(draft)); } catch (e) { /* ignore */ }
    showToast(`已保存 ${dirty} 项更改`);
  };

  const cancel = () => {
    if (!dirty) return;
    setDraft({ ...saved });
    showToast('已撤销未保存的更改');
  };

  const resetDefaults = () => {
    if (atDefaults) return;
    setDraft({ ...DEFAULTS });
    showToast('已填入默认值，保存后生效');
  };

  const toggleTheme = () => setAppearancePref(theme === 'dark' ? 'light' : 'dark');

  const changeAppearance = (v) => {
    setAppearancePref(v);
    showToast(v === 'system' ? '已切换为跟随系统外观' : v === 'dark' ? '已切换为深色外观' : '已切换为浅色外观');
  };

  const cleanCache = () => {
    if (cacheGb === 0) return;
    const freed = cacheGb;
    setCacheGb(0);
    showToast(`已清理 ${freed.toFixed(1)} GB 缓存`);
  };

  const exportConfig = () => {
    const payload = {
      app: 'Trellis',
      version: '1.4.0',
      exportedAt: new Date().toISOString(),
      appearance: appearancePref,
      resolvedTheme: theme,
      preferences: saved,
    };
    try {
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'trellis-preferences.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (e) { /* ignore */ }
    showToast('已导出 trellis-preferences.json');
  };

  const focusSearch = () => {
    const ref = searchRef.current;
    const input = ref ? (ref.tagName === 'INPUT' ? ref : ref.querySelector && ref.querySelector('input')) : null;
    if (input) input.focus();
  };

  useEffect(() => {
    const onKey = (e) => {
      const mod = e.ctrlKey || e.metaKey;
      const key = e.key.toLowerCase();
      if (mod && (key === 'k' || key === 'f')) { e.preventDefault(); focusSearch(); }
      else if (mod && key === 's') { e.preventDefault(); save(); }
      else if (mod && e.shiftKey && key === 'l') { e.preventDefault(); toggleTheme(); }
      else if (e.altKey && key === 'r') { e.preventDefault(); resetDefaults(); }
      else if (e.key === 'Escape' && document.activeElement && document.activeElement.tagName === 'INPUT') {
        if (searchRef.current && searchRef.current.contains && searchRef.current.contains(document.activeElement)) setQuery('');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const queryNorm = query.trim().toLowerCase();
  const searchFields = useMemo(
    () => (queryNorm ? FIELDS.filter(f => haystack(f).includes(queryNorm)) : []),
    [queryNorm],
  );
  const matchedCatIds = useMemo(() => new Set(searchFields.map(f => f.cat)), [searchFields]);
  const visibleCats = queryNorm ? CATEGORIES.filter(c => matchedCatIds.has(c.id)) : CATEGORIES;
  const currentCat = CATEGORIES.find(c => c.id === category) || CATEGORIES[0];

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [category, queryNorm]);

  const valueFor = (f) => (f.kind === 'appearance' ? appearancePref : draft[f.key]);
  const changeFor = (f) => (f.kind === 'appearance' ? changeAppearance : (v) => setDraft(d => ({ ...d, [f.key]: v })));

  const renderRow = (f) => (
    <FieldRow
      key={f.key}
      field={f}
      value={valueFor(f)}
      onChange={changeFor(f)}
      onCleanCache={cleanCache}
      cacheGb={cacheGb}
      onExport={exportConfig}
      appearancePref={appearancePref}
      onAppearance={changeAppearance}
    />
  );

  const renderGroups = (groups, withCat) => groups.map(g => (
    <div className="group" key={`${g.cat}-${g.name}`}>
      <div className="group-title">{withCat ? `${CAT_LABEL[g.cat]} · ${g.name}` : g.name}</div>
      <Card variant="surface" className="settings-card" style={{ padding: 0 }}>
        {g.fields.map(renderRow)}
      </Card>
    </div>
  ));

  return (
    <Theme
      appearance={theme}
      accentColor={draft.accent}
      grayColor="slate"
      radius={draft.radius}
      scaling={`${draft.scaling}%`}
      hasBackground={false}
      className="theme-root"
    >
      <div className="desk">
        <div
          className="app-window"
          data-compact={draft.compactRows ? 'true' : 'false'}
          data-reduce-motion={draft.reduceMotion ? 'true' : 'false'}
        >
          <header className="titlebar">
            <div className="win-dots" aria-hidden="true"><span /><span /><span /></div>
            <div className="win-title">
              <span className="app-mark" aria-hidden="true">T</span>
              <span className="win-title-text">Trellis</span>
              <span className="win-title-sep">/</span>
              <span className="win-title-sub">偏好设置</span>
            </div>
            <div className="titlebar-right">
              <Tooltip content={theme === 'dark' ? '切换到浅色主题' : '切换到深色主题'}>
                <IconButton
                  data-theme-toggle
                  className="theme-toggle"
                  variant="ghost"
                  color="gray"
                  size="2"
                  aria-label={theme === 'dark' ? '切换到浅色主题' : '切换到深色主题'}
                  aria-pressed={theme === 'dark'}
                  onClick={toggleTheme}
                >
                  {theme === 'dark' ? <SunIcon width="17" height="17" /> : <MoonIcon width="17" height="17" />}
                </IconButton>
              </Tooltip>
            </div>
          </header>

          <div className="win-body">
            <aside className="sidebar">
              <TextField.Root
                ref={searchRef}
                className="settings-search"
                size="2"
                placeholder="搜索设置"
                aria-label="搜索设置项"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              >
                <TextField.Slot><MagnifyingGlassIcon width="15" height="15" /></TextField.Slot>
                {query && (
                  <TextField.Slot side="right">
                    <IconButton size="1" variant="ghost" color="gray" aria-label="清除搜索" onClick={() => setQuery('')}>
                      <Cross2Icon width="13" height="13" />
                    </IconButton>
                  </TextField.Slot>
                )}
              </TextField.Root>

              <nav className="nav" aria-label="设置分类">
                {visibleCats.map(c => {
                  const Icon = c.icon;
                  const active = !queryNorm && category === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      className="nav-item"
                      aria-current={active ? 'page' : undefined}
                      onClick={() => { setCategory(c.id); setQuery(''); }}
                    >
                      {draft.showIcons && <Icon className="nav-icon" aria-hidden="true" />}
                      <span className="nav-label">{c.label}</span>
                      <span className="nav-en">{c.en}</span>
                    </button>
                  );
                })}
                {queryNorm && visibleCats.length === 0 && <div className="nav-empty">没有匹配的分类</div>}
              </nav>

              <div className="sidebar-foot">
                <span>Trellis 1.4.0</span>
                <span>本地配置</span>
              </div>
            </aside>

            <main className="content">
              <div className="content-scroll" ref={scrollRef}>
                {queryNorm ? (
                  <>
                    <div className="content-head">
                      <div>
                        <Heading as="h1" size="5" weight="medium">搜索“{query.trim()}”</Heading>
                        <Text as="p" size="2" color="gray" className="content-desc">
                          {searchFields.length ? `找到 ${searchFields.length} 个设置项` : '没有找到匹配的设置项'}
                        </Text>
                      </div>
                      {searchFields.length > 0 && (
                        <Button variant="soft" color="gray" size="2" onClick={() => setQuery('')}>清除搜索</Button>
                      )}
                    </div>
                    {searchFields.length > 0
                      ? renderGroups(groupFields(searchFields, true), true)
                      : (
                        <div className="empty">
                          <MagnifyingGlassIcon width="26" height="26" />
                          <Heading size="4" weight="medium">没有匹配的设置</Heading>
                          <Text size="2" color="gray">试试更短的关键词，或清除搜索查看全部分类。</Text>
                          <Button variant="soft" size="2" onClick={() => setQuery('')}>清除搜索</Button>
                        </div>
                      )}
                  </>
                ) : (
                  <>
                    <div className="content-head">
                      <div>
                        <Heading as="h1" size="5" weight="medium">{currentCat.label}</Heading>
                        <Text as="p" size="2" color="gray" className="content-desc">{currentCat.desc}</Text>
                      </div>
                    </div>
                    {renderGroups(groupFields(FIELDS.filter(f => f.cat === category), false), false)}
                  </>
                )}
              </div>
            </main>
          </div>

          <footer className="actionbar">
            <div className="status" role="status" aria-live="polite">
              {dirty > 0 ? (
                <>
                  <span className="dot dirty" aria-hidden="true" />
                  <Text size="2" color="gray">有 {dirty} 项未保存的更改</Text>
                </>
              ) : (
                <>
                  <CheckCircledIcon className="saved-icon" aria-hidden="true" />
                  <Text size="2" color="gray">所有更改已保存</Text>
                </>
              )}
            </div>
            <div className="actions">
              <Button variant="ghost" color="gray" size="2" onClick={resetDefaults} disabled={atDefaults}>恢复默认</Button>
              <Button variant="soft" color="gray" size="2" onClick={cancel} disabled={dirty === 0}>取消</Button>
              <Button size="2" onClick={save} disabled={dirty === 0}>保存</Button>
            </div>
          </footer>

          {toast && <div className="toast" role="status">{toast}</div>}
        </div>
      </div>
    </Theme>
  );
}

createRoot(document.getElementById('root')).render(<App />);
