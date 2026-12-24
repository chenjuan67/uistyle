# Vendored third-party assets

All runtime assets are local; the page makes no network request when opened from `file://`.

| Local path | Package / source | Version | License | License text |
|---|---|---|---|---|
| `tailwind.js` | Tailwind CSS Play CDN build — https://github.com/tailwindlabs/tailwindcss (downloaded from https://cdn.tailwindcss.com) | 3.4.16 | MIT | `licenses/LICENSE-tailwind.txt` |
| `lucide.min.js` | Lucide — https://github.com/lucide-icons/lucide | 0.468.0 | ISC | `licenses/LICENSE-lucide.txt` |
| `fonts/fonts.css` + `fonts/*.woff2` (Inter) | Inter — https://fonts.google.com/specimen/Inter (latin/cyrillic/greek/vietnamese subsets from Google Fonts) | 4.001 (fontconfig `fontversion` 262210; static 400/500/600/700, Google Fonts subsets) | SIL Open Font License 1.1 | `licenses/LICENSE-inter.txt` |
| `fonts/fonts.css` + `fonts/*.woff2` (JetBrains Mono) | JetBrains Mono — https://www.jetbrains.com/lp/mono/ (subsets from Google Fonts) | 2.211 (fontconfig `fontversion` 144900; static 400/500/600/700, Google Fonts subsets) | SIL Open Font License 1.1 | `licenses/LICENSE-jetbrains-mono.txt` |
| `expui/*.svg` | IntelliJ Platform ExpUI icon set — https://github.com/JetBrains/intellij-community/tree/master/platform/icons/src/expui | master, fetched 2026-12-24 | Apache-2.0 (each SVG header: "Use of this source code is governed by the Apache 2.0 license.") | `licenses/LICENSE-apache-2.0.txt` |

The ExpUI files are unmodified copies of `platform/icons/src/expui/**` (`toolwindows/`, `run/`,
`general/`, `status/`, `vcs/`, `ide/`, `runConfigurations/`, `fileTypes/`, `nodes/`); the `_dark`
variants ship alongside and are swapped by CSS in dark mode. They are used only as generic UI
glyphs; no JetBrains logo, brand illustration, product screenshot or copy is included.

Evaluated but not vendored: `@jetbrains/ring-ui` 7.0.138 (Apache-2.0,
https://github.com/JetBrains/ring-ui). Its npm tarball ships React source only (`main`/`module` are
null; peer dependencies React >= 18, react-dom and webpack >= 5) and its `--ring-*` web components do
not reproduce the IDE's New UI islands. See `../notes.md`.
