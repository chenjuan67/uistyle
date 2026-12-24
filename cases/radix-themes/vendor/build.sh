#!/usr/bin/env bash
# Rebuild vendor/app.bundle.js from the pinned versions (React + Radix Themes + Radix Icons).
# Usage: bash cases/radix-themes/vendor/build.sh
# The CSS (vendor/radix-themes.css) is copied from @radix-ui/themes/styles.css;
# the Inter woff2 files are copied from @fontsource/inter/files/ (see notes.md).
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
WORK="${TMPDIR:-/tmp}/radix-build"
mkdir -p "$WORK"
cd "$WORK"
mkdir -p src
cp "$HERE/src/app.jsx" src/app.jsx
[ -f package.json ] || npm init -y
npm install --no-audit --no-fund \
  @radix-ui/themes@3.3.0 \
  react@18.3.1 \
  react-dom@18.3.1 \
  @radix-ui/react-icons@1.3.2 \
  esbuild@0.28.2
npx esbuild "$HERE/src/app.jsx" \
  --bundle --format=iife --minify --target=es2020 --jsx=automatic \
  --define:process.env.NODE_ENV='"production"' \
  --legal-comments=eof \
  --outfile="$HERE/app.bundle.js"
