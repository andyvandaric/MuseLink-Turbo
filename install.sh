#!/bin/sh
# MuseLink-Turbo - one-line installer for macOS and Linux
#   curl -fsSL https://raw.githubusercontent.com/andyvandaric/MuseLink-Turbo/main/install.sh | sh
# Downloads the right asset from the latest release, verifies its SHA256
# against the release's SHA256SUMS.txt, and installs it:
#   macOS: the .app into /Applications (quarantine flag removed)
#   Linux: the AppImage as ~/.local/bin/muselink-turbo (chmod +x), with a
#          compatibility symlink ~/.local/bin/muselink pointing to it
# Set MUSELINK_INSTALL_NO_LAUNCH=1 to skip launching on macOS.
set -eu
REPO="andyvandaric/MuseLink-Turbo"
BASE="https://github.com/$REPO/releases/latest/download"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

OS="$(uname -s)"
case "$OS" in
  Darwin) PATTERN='-macos-universal.app.zip' ;;
  Linux)  PATTERN='-x86_64.AppImage' ;;
  *) echo "Unsupported OS: $OS (this installer covers macOS and Linux; Windows uses install.ps1)"; exit 1 ;;
esac

echo 'Fetching SHA256SUMS.txt ...'
curl -fsSL "$BASE/SHA256SUMS.txt" -o "$TMP/SHA256SUMS.txt"
LINE="$(grep -F -e "$PATTERN" "$TMP/SHA256SUMS.txt" | head -n 1 || true)"
if [ -z "$LINE" ]; then echo "SHA256SUMS.txt has no asset matching $PATTERN."; exit 1; fi
EXPECTED="$(printf '%s' "$LINE" | awk '{print $1}')"
ASSET="$(printf '%s' "$LINE" | awk '{print $2}')"

echo "Downloading $ASSET ..."
curl -fsSL "$BASE/$ASSET" -o "$TMP/$ASSET"
if command -v sha256sum >/dev/null 2>&1; then
  ACTUAL="$(sha256sum "$TMP/$ASSET" | awk '{print $1}')"
else
  ACTUAL="$(shasum -a 256 "$TMP/$ASSET" | awk '{print $1}')"
fi
if [ "$ACTUAL" != "$EXPECTED" ]; then
  echo "SHA256 mismatch: expected $EXPECTED, got $ACTUAL. Nothing was installed."
  exit 1
fi

if [ "$OS" = 'Darwin' ]; then
  ditto -x -k "$TMP/$ASSET" "$TMP/unpacked"
  APP="$(find "$TMP/unpacked" -maxdepth 2 -name '*.app' | head -n 1)"
  if [ -z "$APP" ]; then echo 'No .app found in the downloaded archive.'; exit 1; fi
  rm -rf "/Applications/$(basename "$APP")"
  ditto "$APP" "/Applications/$(basename "$APP")"
  xattr -dr com.apple.quarantine "/Applications/$(basename "$APP")" || true
  VER="$(/usr/libexec/PlistBuddy -c 'Print CFBundleShortVersionString' "/Applications/$(basename "$APP")/Contents/Info.plist" 2>/dev/null || echo 'unknown')"
  echo "MuseLink-Turbo $VER installed to /Applications/$(basename "$APP") (SHA256 verified)."
  echo 'Note: this build is adhoc-signed and not notarized; the quarantine flag was removed by this installer, so it opens without a Gatekeeper prompt.'
  if [ "${MUSELINK_INSTALL_NO_LAUNCH:-}" != '1' ]; then
    open "/Applications/$(basename "$APP")"
  fi
else
  mkdir -p "$HOME/.local/bin"
  cp "$TMP/$ASSET" "$HOME/.local/bin/muselink-turbo"
  chmod +x "$HOME/.local/bin/muselink-turbo"
  ln -sf "$HOME/.local/bin/muselink-turbo" "$HOME/.local/bin/muselink"
  echo "MuseLink-Turbo installed to ~/.local/bin/muselink-turbo (SHA256 verified)."
  echo 'Run it with: ~/.local/bin/muselink-turbo (make sure ~/.local/bin is on your PATH).'
fi