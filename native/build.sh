#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT_DIR="${SCRIPT_DIR}/bin"

SHELL_SRC="${SCRIPT_DIR}/AppCenterShell.swift"
SHELL_BIN="${OUT_DIR}/dsh-app-shell"
SHELL_HASH="${OUT_DIR}/dsh-app-shell.sha256"

HELPER_SRC="${SCRIPT_DIR}/AppCenterHelper.swift"
HELPER_BIN="${OUT_DIR}/dsh-app-helper"
HELPER_HASH="${OUT_DIR}/dsh-app-helper.sha256"

mkdir -p "${OUT_DIR}"

TARGET_ARCH="$(uname -m)"
TARGET_TRIPLE="${TARGET_ARCH}-apple-macosx13.0"

echo "[build] Compiling ${SHELL_SRC} -> ${SHELL_BIN} (${TARGET_TRIPLE})"
/usr/bin/swiftc \
  -target "${TARGET_TRIPLE}" \
  -O \
  -whole-module-optimization \
  -warnings-as-errors \
  -framework Cocoa \
  -framework WebKit \
  -framework UserNotifications \
  -framework UniformTypeIdentifiers \
  -framework Foundation \
  "${SHELL_SRC}" \
  -o "${SHELL_BIN}"

chmod +x "${SHELL_BIN}"
/usr/bin/codesign --force --sign - "${SHELL_BIN}" >/dev/null 2>&1 || true
/usr/bin/shasum -a 256 "${SHELL_SRC}" | awk '{print $1}' > "${SHELL_HASH}"

echo "[build] Built: $(ls -lh "${SHELL_BIN}" | awk '{print $5, $9}')"
echo "[build] Hash:  $(cat "${SHELL_HASH}")"
echo "[build] Arch:  $(file "${SHELL_BIN}")"

echo "[build] Compiling ${HELPER_SRC} -> ${HELPER_BIN} (${TARGET_TRIPLE})"
/usr/bin/swiftc \
  -target "${TARGET_TRIPLE}" \
  -O \
  -whole-module-optimization \
  -warnings-as-errors \
  -framework Cocoa \
  -framework WebKit \
  -framework AVFoundation \
  -framework CoreAudio \
  -framework AudioToolbox \
  -framework ScreenCaptureKit \
  -framework Carbon \
  -framework ApplicationServices \
  -framework CryptoKit \
  -framework UniformTypeIdentifiers \
  -framework Vision \
  -framework Foundation \
  "${HELPER_SRC}" \
  -o "${HELPER_BIN}"

chmod +x "${HELPER_BIN}"
/usr/bin/codesign --force --sign - "${HELPER_BIN}" >/dev/null 2>&1 || true
/usr/bin/shasum -a 256 "${HELPER_SRC}" | awk '{print $1}' > "${HELPER_HASH}"

echo "[build] Built: $(ls -lh "${HELPER_BIN}" | awk '{print $5, $9}')"
echo "[build] Hash:  $(cat "${HELPER_HASH}")"
echo "[build] Arch:  $(file "${HELPER_BIN}")"

echo "[build] Smoke-testing dsh-app-shell..."
"${SHELL_BIN}" --version
"${SHELL_BIN}" --self-test

echo "[build] Smoke-testing dsh-app-helper..."
"${HELPER_BIN}" --version
"${HELPER_BIN}" --self-test
