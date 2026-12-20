/**
 * DSH App Center SDK — ESM Entrypoint (works in Node ESM & Browser <script type="module">).
 * Loads the pure classic-script IIFE `dsh-app-sdk.js` and re-exports its API cleanly.
 */
import './dsh-app-sdk.js'

const sdk = globalThis.__DSHAppSDK__

export const {
  DSHApp,
  createDSHApp,
  DSHBridgeError,
  encodePcm16Wav,
  bytesToBase64,
  base64ToBytes,
} = sdk

export default sdk.DSHApp
