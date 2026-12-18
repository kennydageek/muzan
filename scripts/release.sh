#!/usr/bin/env bash
# Uploads the installers in dist/ to a GitHub release named after package.json's version.
# Run `npm run dist` first (or use `npm run release`, which does both).
set -euo pipefail
cd "$(dirname "$0")/.."

version="v$(node -p "require('./package.json').version")"
files=(
    dist/muzan-mac-arm64.zip
    dist/muzan-mac-x64.zip
    dist/muzan-mac-arm64.dmg
    dist/muzan-mac-x64.dmg
    dist/muzan-windows-setup.exe
)
for f in "${files[@]}"; do
    [[ -f "$f" ]] || { echo "Missing $f — run npm run dist first." >&2; exit 1; }
done

(cd dist && shasum -a 256 muzan-mac-{arm64,x64}.{zip,dmg} muzan-windows-setup.exe) > dist/SHA256SUMS.txt
files+=(dist/SHA256SUMS.txt)

if gh release view "$version" >/dev/null 2>&1; then
    echo "Release $version exists; replacing its files."
    gh release upload "$version" "${files[@]}" --clobber
else
    gh release create "$version" "${files[@]}" --title "Muzan $version" --notes "$(cat <<'EOF'
**macOS:** install with
```
curl -fsSL https://raw.githubusercontent.com/kennydageek/muzan/main/install.sh | bash
```
**Windows:** download `muzan-windows-setup.exe` and run it (SmartScreen: More info → Run anyway).
EOF
)"
fi
echo "Published $version."
