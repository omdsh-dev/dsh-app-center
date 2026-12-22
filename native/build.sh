#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SRC="${SCRIPT_DIR}/AppCenterShell.swift"
OUT_DIR="${SCRIPT_DIR}/bin"
OUT_BIN="${OUT_DIR}/dsh-app-shell"

mkdir -p "${OUT_DIR}"

echo "[build] Compiling ${SRC} -> ${OUT_BIN}"
/usr/bin/swiftc \
  -O \
  -whole-module-optimization \
  -warnings-as-errors \
  -framework Cocoa \
  -framework WebKit \
  -framework UserNotifications \
  -framework UniformTypeIdentifiers \
  -framework Carbon \
  -framework Foundation \
  "${SRC}" \
  -o "${OUT_BIN}"

chmod +x "${OUT_BIN}"

# Ad-hoc codesign so macOS Gatekeeper/local execution is clean
/usr/bin/codesign --force --sign - "${OUT_BIN}" >/dev/null 2>&1 || true

# Write Swift source SHA-256 fingerprint so `npm run check` blocks stale binaries
HASH_FILE="${OUT_DIR}/dsh-app-shell.sha256"
/usr/bin/shasum -a 256 "${SRC}" | awk '{print $1}' > "${HASH_FILE}"

echo "[build] Built: $(ls -lh "${OUT_BIN}" | awk '{print $5, $9}')"
echo "[build] Hash:  $(cat "${HASH_FILE}")"
echo "[build] Arch:  $(file "${OUT_BIN}")"
echo "[build] Running self-test..."
"${OUT_BIN}" --self-test
