import Cocoa
import WebKit
import AVFoundation
import CoreAudio
import AudioToolbox
import ScreenCaptureKit
import Carbon
import ApplicationServices
import CryptoKit
import UniformTypeIdentifiers
import ImageIO
import Vision
import CoreText
import Foundation
import Darwin

let HELPER_VERSION = "1.4.0"

let HELPER_CAPABILITIES: [String: Bool] = [
    "mic": true,
    "autoListen": true,
    "systemAudio": true,
    "audioCapture": true,
    "audioDecode": true,
    "hotkey": true,
    "floating": true,
    "capture": true,
    "clipboard": true,
    "selection": true,
    "appleOcr": true,
    "multiWindow": true,
    "regionOverlay": true
]

struct ScreenRectInfo {
    let x: Double
    let y: Double
    let width: Double
    let height: Double
    let scaleFactor: Double
    let screenX: Double
    let screenY: Double
    let screenWidth: Double
    let screenHeight: Double

    func toDict() -> [String: Any] {
        return [
            "x": round(x * 100.0) / 100.0,
            "y": round(y * 100.0) / 100.0,
            "width": round(width * 100.0) / 100.0,
            "height": round(height * 100.0) / 100.0,
            "scaleFactor": scaleFactor,
            "screenX": round(screenX * 100.0) / 100.0,
            "screenY": round(screenY * 100.0) / 100.0,
            "screenWidth": round(screenWidth * 100.0) / 100.0,
            "screenHeight": round(screenHeight * 100.0) / 100.0
        ]
    }
}

enum ScreenCoordinateConverter {
    static func primaryScreenMaxY(screenFrames: [NSRect]) -> CGFloat {
        return screenFrames.first?.maxY ?? 900.0
    }

    static func livePrimaryScreenMaxY() -> CGFloat {
        return NSScreen.screens.first?.frame.maxY ?? NSScreen.main?.frame.maxY ?? 900.0
    }

    static func liveScreenFrames() -> [(frame: NSRect, visibleFrame: NSRect)] {
        return NSScreen.screens.map { (frame: $0.frame, visibleFrame: $0.visibleFrame) }
    }

    /// Convert AppKit bottom-left global rect -> Top-left global rect (logical points).
    static func cocoaToTopLeft(_ rect: NSRect, primaryMaxY: CGFloat) -> NSRect {
        let topLeftY = primaryMaxY - (rect.origin.y + rect.size.height)
        return NSRect(x: rect.origin.x, y: topLeftY, width: rect.size.width, height: rect.size.height)
    }

    /// Convert Top-left global rect (logical points) -> AppKit bottom-left global rect.
    static func topLeftToCocoa(_ rect: NSRect, primaryMaxY: CGFloat) -> NSRect {
        let cocoaY = primaryMaxY - rect.origin.y - rect.size.height
        return NSRect(x: rect.origin.x, y: cocoaY, width: rect.size.width, height: rect.size.height)
    }

    /// Select the best target screen visibleFrame (AppKit Cocoa coords) for a desired Cocoa rect.
    static func bestVisibleFrame(
        for cocoaRect: NSRect,
        screenFrames: [(frame: NSRect, visibleFrame: NSRect)]
    ) -> NSRect? {
        guard !screenFrames.isEmpty else { return nil }
        let center = NSPoint(x: cocoaRect.midX, y: cocoaRect.midY)
        if let containing = screenFrames.first(where: { $0.frame.contains(center) }) {
            return containing.visibleFrame
        }
        var bestIntersect: (area: CGFloat, visible: NSRect)? = nil
        for sf in screenFrames {
            let inter = sf.frame.intersection(cocoaRect)
            if !inter.isNull && !inter.isEmpty {
                let area = inter.width * inter.height
                if bestIntersect == nil || area > bestIntersect!.area {
                    bestIntersect = (area, sf.visibleFrame)
                }
            }
        }
        if let hit = bestIntersect {
            return hit.visible
        }
        var nearest = screenFrames[0].visibleFrame
        var bestDist = CGFloat.greatestFiniteMagnitude
        for sf in screenFrames {
            let dx = max(0, max(sf.frame.minX - center.x, center.x - sf.frame.maxX))
            let dy = max(0, max(sf.frame.minY - center.y, center.y - sf.frame.maxY))
            let d2 = dx * dx + dy * dy
            if d2 < bestDist {
                bestDist = d2
                nearest = sf.visibleFrame
            }
        }
        return nearest
    }

    static func regionInfo(
        cocoaSelectionRect: NSRect,
        screenCocoaFrame: NSRect,
        scaleFactor: CGFloat,
        primaryMaxY: CGFloat
    ) -> ScreenRectInfo {
        let selTL = cocoaToTopLeft(cocoaSelectionRect, primaryMaxY: primaryMaxY)
        let scrTL = cocoaToTopLeft(screenCocoaFrame, primaryMaxY: primaryMaxY)
        return ScreenRectInfo(
            x: Double(selTL.origin.x),
            y: Double(selTL.origin.y),
            width: Double(selTL.size.width),
            height: Double(selTL.size.height),
            scaleFactor: Double(scaleFactor),
            screenX: Double(scrTL.origin.x),
            screenY: Double(scrTL.origin.y),
            screenWidth: Double(scrTL.size.width),
            screenHeight: Double(scrTL.size.height)
        )
    }
}

func runOnMainSync<T>(_ block: () -> T) -> T {
    if Thread.isMainThread {
        return block()
    }
    return DispatchQueue.main.sync(execute: block)
}

func screenContainingMouse() -> NSScreen? {
    let mouseLoc = NSEvent.mouseLocation
    if let match = NSScreen.screens.first(where: { NSMouseInRect(mouseLoc, $0.frame, false) }) {
        return match
    }
    if let edgeMatch = NSScreen.screens.first(where: {
        mouseLoc.x >= $0.frame.minX && mouseLoc.x <= $0.frame.maxX &&
        mouseLoc.y >= $0.frame.minY && mouseLoc.y <= $0.frame.maxY
    }) {
        return edgeMatch
    }
    return NSScreen.main ?? NSScreen.screens.first
}

func activeDisplayIndex(for screen: NSScreen?) -> Int {
    guard let screen = screen,
          let num = screen.deviceDescription[NSDeviceDescriptionKey("NSScreenNumber")] as? NSNumber else {
        return 1
    }
    let displayID = CGDirectDisplayID(num.uint32Value)
    var displayCount: UInt32 = 0
    if CGGetActiveDisplayList(0, nil, &displayCount) == .success, displayCount > 0 {
        var displays = [CGDirectDisplayID](repeating: 0, count: Int(displayCount))
        if CGGetActiveDisplayList(displayCount, &displays, &displayCount) == .success {
            for i in 0..<Int(displayCount) {
                if displays[i] == displayID {
                    return i + 1
                }
            }
        }
    }
    if let idx = NSScreen.screens.firstIndex(where: {
        ($0.deviceDescription[NSDeviceDescriptionKey("NSScreenNumber")] as? NSNumber)?.uint32Value == num.uint32Value
    }) {
        return idx + 1
    }
    return 1
}

// MARK: - CLI Options & Utilities

struct HelperCLIOptions {
    var version: Bool = false
    var selfTest: Bool = false
    var controlPort: UInt16 = 0
    var bridgeUrl: String = ""
    var helperToken: String = ""
    var runtimeFile: String = ""
    var binaryShaOverride: String? = nil

    static func parse(_ args: [String]) -> HelperCLIOptions {
        var opts = HelperCLIOptions()
        var i = 1
        while i < args.count {
            let arg = args[i]
            switch arg {
            case "--version", "-v":
                opts.version = true
            case "--self-test":
                opts.selfTest = true
            case "--control-port":
                if i + 1 < args.count {
                    i += 1
                    opts.controlPort = UInt16(args[i]) ?? 0
                }
            case "--bridge-url":
                if i + 1 < args.count {
                    i += 1
                    opts.bridgeUrl = args[i].trimmingCharacters(in: .whitespacesAndNewlines)
                }
            case "--helper-token":
                if i + 1 < args.count {
                    i += 1
                    opts.helperToken = args[i].trimmingCharacters(in: .whitespacesAndNewlines)
                }
            case "--runtime-file":
                if i + 1 < args.count {
                    i += 1
                    opts.runtimeFile = expandTilde(args[i])
                }
            case "--binary-sha":
                if i + 1 < args.count {
                    i += 1
                    opts.binaryShaOverride = args[i].trimmingCharacters(in: .whitespacesAndNewlines)
                }
            default:
                break
            }
            i += 1
        }
        return opts
    }
}

func expandTilde(_ path: String) -> String {
    return (path as NSString).expandingTildeInPath
}

func jsonStringify(_ value: Any) -> String {
    if value is NSNull {
        return "null"
    }
    if JSONSerialization.isValidJSONObject(value),
       let data = try? JSONSerialization.data(withJSONObject: value, options: []),
       let str = String(data: data, encoding: .utf8) {
        return str
    }
    if let data = try? JSONSerialization.data(withJSONObject: [value], options: []),
       let str = String(data: data, encoding: .utf8),
       str.count >= 2 {
        return String(str.dropFirst().dropLast())
    }
    return "null"
}

func randomHexToken(byteCount: Int = 32) -> String {
    var bytes = [UInt8](repeating: 0, count: byteCount)
    let status = SecRandomCopyBytes(kSecRandomDefault, byteCount, &bytes)
    if status != errSecSuccess {
        for i in 0..<byteCount {
            bytes[i] = UInt8.random(in: 0...255)
        }
    }
    return bytes.map { String(format: "%02x", $0) }.joined()
}

func timingSafeEqual(_ a: String, _ b: String) -> Bool {
    let ab = Array(a.utf8)
    let bb = Array(b.utf8)
    guard ab.count == bb.count else { return false }
    var diff: UInt8 = 0
    for i in 0..<ab.count {
        diff |= ab[i] ^ bb[i]
    }
    return diff == 0
}

func computeBinarySha256(override: String? = nil) -> String {
    if let custom = override, !custom.isEmpty {
        return custom
    }
    if let plistSha = Bundle.main.infoDictionary?["DSHHelperBinarySha"] as? String, !plistSha.isEmpty {
        return plistSha
    }
    let execPath = Bundle.main.executablePath ?? CommandLine.arguments[0]
    let resolved = URL(fileURLWithPath: execPath).resolvingSymlinksInPath()
    if let data = try? Data(contentsOf: resolved) {
        let digest = SHA256.hash(data: data)
        return digest.map { String(format: "%02x", $0) }.joined()
    }
    return ""
}

func numberValue(_ any: Any?) -> Double? {
    if let d = any as? Double { return d }
    if let i = any as? Int { return Double(i) }
    if let n = any as? NSNumber { return n.doubleValue }
    return nil
}

func writeRuntimeFile(path: String, payload: [String: Any]) throws {
    let url = URL(fileURLWithPath: path)
    let dir = url.deletingLastPathComponent()
    try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
    let data = try JSONSerialization.data(withJSONObject: payload, options: [.prettyPrinted, .sortedKeys])
    let tmpUrl = dir.appendingPathComponent(".\(url.lastPathComponent).tmp.\(getpid())")
    try data.write(to: tmpUrl, options: .atomic)
    _ = Darwin.chmod(tmpUrl.path, 0o600)
    if FileManager.default.fileExists(atPath: url.path) {
        try FileManager.default.removeItem(at: url)
    }
    try FileManager.default.moveItem(at: tmpUrl, to: url)
    _ = Darwin.chmod(url.path, 0o600)
}

// MARK: - Bridge Event Poster

final class BridgeEventPoster {
    private let configuredBridgeUrl: String
    private let helperToken: String
    private let session: URLSession
    private let queue = DispatchQueue(label: "com.deepseek.dsh.helper.bridge-events", qos: .userInitiated)

    init(bridgeUrl: String, helperToken: String) {
        self.configuredBridgeUrl = bridgeUrl.trimmingCharacters(in: .whitespacesAndNewlines)
        self.helperToken = helperToken
        let cfg = URLSessionConfiguration.ephemeral
        cfg.timeoutIntervalForRequest = 5.0
        cfg.timeoutIntervalForResource = 10.0
        self.session = URLSession(configuration: cfg)
    }

    private func resolveBridgeBaseUrl() -> String? {
        if !configuredBridgeUrl.isEmpty && !configuredBridgeUrl.hasSuffix(":0") {
            return configuredBridgeUrl.hasSuffix("/") ? String(configuredBridgeUrl.dropLast()) : configuredBridgeUrl
        }
        let runtimePath = ProcessInfo.processInfo.environment["DSH_APP_CENTER_RUNTIME"]
            .map(expandTilde) ?? expandTilde("~/.dsh/app-center/runtime.json")
        if let data = try? Data(contentsOf: URL(fileURLWithPath: runtimePath)),
           let obj = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
           let httpUrl = obj["httpUrl"] as? String, !httpUrl.isEmpty {
            return httpUrl.hasSuffix("/") ? String(httpUrl.dropLast()) : httpUrl
        }
        return nil
    }

    func postEvent(_ payload: [String: Any]) {
        queue.async { [weak self] in
            guard let self = self,
                  let base = self.resolveBridgeBaseUrl(),
                  let url = URL(string: base + "/v1/internal/helper/event") else {
                return
            }
            var req = URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 5.0)
            req.httpMethod = "POST"
            req.setValue("application/json", forHTTPHeaderField: "Content-Type")
            if !self.helperToken.isEmpty {
                req.setValue(self.helperToken, forHTTPHeaderField: "X-DSH-Helper-Token")
            }
            req.httpBody = try? JSONSerialization.data(withJSONObject: payload, options: [])
            self.session.dataTask(with: req) { _, _, _ in }.resume()
        }
    }
}

// MARK: - WAV Encoder (16kHz 16-bit Mono PCM)

enum WavEncoder {
    static func encodePCM16Mono(pcmData: Data, sampleRate: UInt32 = 16000) -> Data {
        let numChannels: UInt16 = 1
        let bitsPerSample: UInt16 = 16
        let blockAlign: UInt16 = numChannels * (bitsPerSample / 8)
        let byteRate: UInt32 = sampleRate * UInt32(blockAlign)
        let dataSize = UInt32(min(pcmData.count, Int(UInt32.max - 36)))
        let riffSize = UInt32(36) + dataSize

        var wav = Data(capacity: 44 + Int(dataSize))
        func appendLE16(_ v: UInt16) {
            var le = v.littleEndian
            withUnsafeBytes(of: &le) { wav.append(contentsOf: $0) }
        }
        func appendLE32(_ v: UInt32) {
            var le = v.littleEndian
            withUnsafeBytes(of: &le) { wav.append(contentsOf: $0) }
        }

        wav.append(contentsOf: "RIFF".utf8)
        appendLE32(riffSize)
        wav.append(contentsOf: "WAVE".utf8)
        wav.append(contentsOf: "fmt ".utf8)
        appendLE32(16)            // PCM fmt subchunk size
        appendLE16(1)             // PCM audio format
        appendLE16(numChannels)
        appendLE32(sampleRate)
        appendLE32(byteRate)
        appendLE16(blockAlign)
        appendLE16(bitsPerSample)
        wav.append(contentsOf: "data".utf8)
        appendLE32(dataSize)
        wav.append(pcmData.prefix(Int(dataSize)))
        return wav
    }
}

// MARK: - Continuous Adaptive VAD (16kHz 16-bit Mono PCM)

struct VadAutoListenConfig {
    let appId: String
    let silenceMs: Int
    let minSpeechMs: Int
    let preRollMs: Int
    let speechThreshold: Double
    let maxUtteranceMs: Int
    let bargeIn: Bool

    static func parse(_ params: [String: Any]) -> VadAutoListenConfig {
        let appId = (params["appId"] as? String)?.trimmingCharacters(in: .whitespacesAndNewlines) ?? ""
        let rawSilence = numberValue(params["silenceMs"]).map { Int(round($0)) } ?? 1400
        let rawMinSpeech = numberValue(params["minSpeechMs"]).map { Int(round($0)) } ?? 250
        let rawPreRoll = numberValue(params["preRollMs"]).map { Int(round($0)) } ?? 400
        let rawThreshold = numberValue(params["speechThreshold"]) ?? 0.035
        let rawMaxUtterance = numberValue(params["maxUtteranceMs"]).map { Int(round($0)) } ?? 45000
        let bargeIn = (params["bargeIn"] as? Bool) ?? false

        return VadAutoListenConfig(
            appId: appId,
            silenceMs: max(400, min(5000, rawSilence)),
            minSpeechMs: max(100, min(3000, rawMinSpeech)),
            preRollMs: max(100, min(1500, rawPreRoll)),
            speechThreshold: max(0.005, min(0.5, rawThreshold)),
            maxUtteranceMs: max(5000, min(120000, rawMaxUtterance)),
            bargeIn: bargeIn
        )
    }
}

final class PreRollRingBuffer {
    let capacity: Int
    private var storage: [UInt8]
    private var writeIndex: Int = 0
    private(set) var count: Int = 0

    init(capacityBytes: Int) {
        let aligned = max(2, capacityBytes - (capacityBytes % 2))
        self.capacity = aligned
        self.storage = [UInt8](repeating: 0, count: aligned)
    }

    func append(_ ptr: UnsafePointer<UInt8>, count byteCount: Int) {
        guard byteCount > 0 else { return }
        if byteCount >= capacity {
            let startOffset = byteCount - capacity
            storage.withUnsafeMutableBufferPointer { dst in
                guard let base = dst.baseAddress else { return }
                memcpy(base, ptr.advanced(by: startOffset), capacity)
            }
            writeIndex = 0
            count = capacity
            return
        }

        let firstPart = min(byteCount, capacity - writeIndex)
        let secondPart = byteCount - firstPart
        storage.withUnsafeMutableBufferPointer { dst in
            guard let base = dst.baseAddress else { return }
            memcpy(base.advanced(by: writeIndex), ptr, firstPart)
            if secondPart > 0 {
                memcpy(base, ptr.advanced(by: firstPart), secondPart)
            }
        }
        writeIndex = (writeIndex + byteCount) % capacity
        count = min(capacity, count + byteCount)
    }

    func snapshot() -> Data {
        guard count > 0 else { return Data() }
        if count < capacity {
            return Data(storage[0..<count])
        }
        var out = Data(capacity: capacity)
        let tailLen = capacity - writeIndex
        if tailLen > 0 {
            out.append(contentsOf: storage[writeIndex..<capacity])
        }
        if writeIndex > 0 {
            out.append(contentsOf: storage[0..<writeIndex])
        }
        return out
    }

    func clear() {
        writeIndex = 0
        count = 0
    }
}

enum VadAction {
    case speechStart
    case utterance(pcmData: Data, speechDurationMs: Int)
    case level(level: Double, speaking: Bool, paused: Bool)
}

final class AdaptiveVadProcessor {
    enum State {
        case idle
        case speaking
    }

    static let sampleRate: Int = 16000
    static let bytesPerSample: Int = 2
    static let bytesPerMs: Int = 32 // 16000 * 2 / 1000
    static let trailingTailMs: Int = 250
    static let resumeWarmupMs: Double = 120.0
    static let levelIntervalMs: Double = 100.0

    let config: VadAutoListenConfig
    private(set) var state: State = .idle
    private(set) var paused: Bool = false
    private(set) var noiseFloor: Double = 0.008
    private(set) var latestLevel: Double = 0.0

    private let preRollBuffer: PreRollRingBuffer
    private var utteranceBuffer = Data()
    private let maxUtteranceBytes: Int

    private var onsetFrames: Int = 0
    private var onsetAccumMs: Double = 0.0
    private var utteranceElapsedMs: Double = 0.0
    private var lastVoiceOffsetMs: Double = 0.0
    private var lastVoiceByteOffset: Int = 0
    private var warmupRemainingMs: Double = 0.0

    private var levelAccumMs: Double = 0.0
    private var levelPeakInWindow: Double = 0.0

    var onsetThreshold: Double {
        return max(config.speechThreshold, noiseFloor * 2.6)
    }

    var offsetThreshold: Double {
        return max(config.speechThreshold * 0.65, noiseFloor * 1.8)
    }

    init(config: VadAutoListenConfig) {
        self.config = config
        self.preRollBuffer = PreRollRingBuffer(capacityBytes: config.preRollMs * Self.bytesPerMs)
        self.maxUtteranceBytes = (config.maxUtteranceMs + config.preRollMs + 5000) * Self.bytesPerMs
    }

    func pause() -> VadAction {
        paused = true
        state = .idle
        utteranceBuffer.removeAll(keepingCapacity: false)
        preRollBuffer.clear()
        onsetFrames = 0
        onsetAccumMs = 0.0
        utteranceElapsedMs = 0.0
        lastVoiceOffsetMs = 0.0
        lastVoiceByteOffset = 0
        warmupRemainingMs = 0.0
        levelAccumMs = 0.0
        levelPeakInWindow = 0.0
        latestLevel = 0.0
        return .level(level: 0.0, speaking: false, paused: true)
    }

    func resume() {
        paused = false
        state = .idle
        utteranceBuffer.removeAll(keepingCapacity: false)
        preRollBuffer.clear()
        onsetFrames = 0
        onsetAccumMs = 0.0
        utteranceElapsedMs = 0.0
        lastVoiceOffsetMs = 0.0
        lastVoiceByteOffset = 0
        warmupRemainingMs = Self.resumeWarmupMs
        levelAccumMs = 0.0
        levelPeakInWindow = 0.0
        latestLevel = 0.0
    }

    func reset() {
        paused = false
        state = .idle
        utteranceBuffer.removeAll(keepingCapacity: false)
        preRollBuffer.clear()
        onsetFrames = 0
        onsetAccumMs = 0.0
        utteranceElapsedMs = 0.0
        lastVoiceOffsetMs = 0.0
        lastVoiceByteOffset = 0
        warmupRemainingMs = 0.0
        levelAccumMs = 0.0
        levelPeakInWindow = 0.0
        latestLevel = 0.0
    }

    func process(samples: UnsafePointer<Int16>, frameCount: Int) -> [VadAction] {
        guard frameCount > 0 else { return [] }
        if paused {
            return []
        }

        let byteCount = frameCount * Self.bytesPerSample
        let rawBytes = UnsafeRawPointer(samples).assumingMemoryBound(to: UInt8.self)
        let chunkMs = (Double(frameCount) / Double(Self.sampleRate)) * 1000.0

        var sumSq: Double = 0.0
        for i in 0..<frameCount {
            let s = Double(samples[i]) / 32768.0
            sumSq += s * s
        }
        let rms = sqrt(sumSq / Double(frameCount))
        let db = 20.0 * log10(max(rms, 1e-6))
        let normalized = max(0.0, min(1.0, (db + 55.0) / 50.0))
        latestLevel = normalized

        var actions: [VadAction] = []
        var forceLevelEmit = false

        // Post-resume warmup: suppress speech & pre-roll during residual speaker TTS tail echo,
        // while gently adapting noiseFloor without letting loud echo spike the onset threshold.
        if warmupRemainingMs > 0.0 {
            warmupRemainingMs = max(0.0, warmupRemainingMs - chunkMs)
            let boundedRms = min(rms, config.speechThreshold * 0.85)
            noiseFloor = max(0.003, min(0.15, noiseFloor * 0.85 + boundedRms * 0.15))
        } else {
            switch state {
            case .idle:
                let onsetThresh = onsetThreshold
                if rms >= onsetThresh {
                    onsetFrames += 1
                    onsetAccumMs += chunkMs
                    // Require >=2 consecutive frames (>=40ms) or >=60ms single chunk to reject single keyclicks
                    let confirmed = (onsetFrames >= 2 && onsetAccumMs >= 40.0) || (onsetAccumMs >= 60.0)
                    if confirmed {
                        let preRollData = preRollBuffer.snapshot()
                        preRollBuffer.clear()
                        utteranceBuffer = Data(capacity: preRollData.count + byteCount + Self.sampleRate * 4)
                        utteranceBuffer.append(preRollData)
                        utteranceBuffer.append(rawBytes, count: byteCount)

                        state = .speaking
                        utteranceElapsedMs = onsetAccumMs
                        lastVoiceOffsetMs = onsetAccumMs
                        lastVoiceByteOffset = utteranceBuffer.count
                        onsetFrames = 0
                        onsetAccumMs = 0.0
                        actions.append(.speechStart)
                        forceLevelEmit = true
                    } else {
                        // Keep candidate frame in pre-roll so zero audio is lost if next frame confirms speech
                        preRollBuffer.append(rawBytes, count: byteCount)
                    }
                } else {
                    onsetFrames = 0
                    onsetAccumMs = 0.0
                    let alpha = min(0.25, max(0.02, 1.0 - exp(-chunkMs / 400.0)))
                    noiseFloor = max(0.003, min(0.15, noiseFloor * (1.0 - alpha) + rms * alpha))
                    preRollBuffer.append(rawBytes, count: byteCount)
                }

            case .speaking:
                if utteranceBuffer.count + byteCount <= maxUtteranceBytes {
                    utteranceBuffer.append(rawBytes, count: byteCount)
                }
                utteranceElapsedMs += chunkMs
                if rms >= offsetThreshold {
                    lastVoiceOffsetMs = utteranceElapsedMs
                    lastVoiceByteOffset = utteranceBuffer.count
                }

                let trailingSilenceMs = utteranceElapsedMs - lastVoiceOffsetMs
                let reachedSilence = trailingSilenceMs >= Double(config.silenceMs)
                let reachedMaxUtterance = utteranceElapsedMs >= Double(config.maxUtteranceMs)

                if reachedSilence || reachedMaxUtterance {
                    let speechDurationMs = Int(round(lastVoiceOffsetMs))
                    if speechDurationMs >= config.minSpeechMs {
                        let tailBytes = Self.trailingTailMs * Self.bytesPerMs
                        var trimmedEnd = min(utteranceBuffer.count, lastVoiceByteOffset + tailBytes)
                        trimmedEnd -= (trimmedEnd % Self.bytesPerSample)
                        let finalPcm = Data(utteranceBuffer.prefix(trimmedEnd))
                        actions.append(.utterance(pcmData: finalPcm, speechDurationMs: speechDurationMs))
                    } else {
                        // Brief noise burst below minSpeechMs discarded; notify speaking=false promptly
                        forceLevelEmit = true
                    }

                    state = .idle
                    utteranceBuffer.removeAll(keepingCapacity: false)
                    preRollBuffer.clear()
                    onsetFrames = 0
                    onsetAccumMs = 0.0
                    utteranceElapsedMs = 0.0
                    lastVoiceOffsetMs = 0.0
                    lastVoiceByteOffset = 0
                }
            }
        }

        levelAccumMs += chunkMs
        levelPeakInWindow = max(levelPeakInWindow, normalized)
        if forceLevelEmit || levelAccumMs >= Self.levelIntervalMs {
            let rounded = round(levelPeakInWindow * 1000.0) / 1000.0
            actions.append(.level(level: rounded, speaking: state == .speaking, paused: paused))
            levelAccumMs = 0.0
            levelPeakInWindow = 0.0
        }

        return actions
    }

    func flushPendingUtterance() -> VadAction? {
        guard state == .speaking, utteranceBuffer.count >= Self.bytesPerSample else {
            reset()
            return nil
        }
        let speechDurationMs = Int(round(max(lastVoiceOffsetMs, utteranceElapsedMs)))
        var result: VadAction? = nil
        if speechDurationMs >= config.minSpeechMs {
            let tailBytes = Self.trailingTailMs * Self.bytesPerMs
            var trimmedEnd = min(utteranceBuffer.count, max(lastVoiceByteOffset + tailBytes, utteranceBuffer.count))
            trimmedEnd -= (trimmedEnd % Self.bytesPerSample)
            if trimmedEnd > 0 {
                result = .utterance(pcmData: Data(utteranceBuffer.prefix(trimmedEnd)), speechDurationMs: speechDurationMs)
            }
        }
        reset()
        return result
    }
}

// MARK: - Streaming WAV File Writer (16kHz 16-bit Mono PCM, zero memory cap)

final class StreamingWavWriter {
    let fileURL: URL
    let sampleRate: UInt32
    private var fileHandle: FileHandle?
    private(set) var pcmBytesWritten: UInt64 = 0
    private var finalized = false

    init(path: String, sampleRate: UInt32 = 16000) throws {
        let url = URL(fileURLWithPath: path)
        try FileManager.default.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
        FileManager.default.createFile(atPath: url.path, contents: nil, attributes: nil)
        let handle = try FileHandle(forWritingTo: url)
        self.fileURL = url
        self.sampleRate = sampleRate
        self.fileHandle = handle
        try writeHeader(dataSize: 0)
    }

    private func buildHeader(dataSize: UInt32) -> Data {
        let numChannels: UInt16 = 1
        let bitsPerSample: UInt16 = 16
        let byteRate = sampleRate * UInt32(numChannels) * UInt32(bitsPerSample / 8)
        let blockAlign = numChannels * (bitsPerSample / 8)
        let riffSize = UInt32(36) &+ dataSize

        var wav = Data(capacity: 44)
        func appendLE16(_ v: UInt16) {
            var le = v.littleEndian
            withUnsafeBytes(of: &le) { wav.append(contentsOf: $0) }
        }
        func appendLE32(_ v: UInt32) {
            var le = v.littleEndian
            withUnsafeBytes(of: &le) { wav.append(contentsOf: $0) }
        }
        wav.append(contentsOf: "RIFF".utf8)
        appendLE32(riffSize)
        wav.append(contentsOf: "WAVE".utf8)
        wav.append(contentsOf: "fmt ".utf8)
        appendLE32(16)
        appendLE16(1)
        appendLE16(numChannels)
        appendLE32(sampleRate)
        appendLE32(byteRate)
        appendLE16(blockAlign)
        appendLE16(bitsPerSample)
        wav.append(contentsOf: "data".utf8)
        appendLE32(dataSize)
        return wav
    }

    private func writeHeader(dataSize: UInt32) throws {
        guard let handle = fileHandle else { return }
        try handle.seek(toOffset: 0)
        try handle.write(contentsOf: buildHeader(dataSize: dataSize))
    }

    func appendSamples(_ samples: [Int16]) {
        guard !finalized, !samples.isEmpty, let handle = fileHandle else { return }
        let byteCount = samples.count * MemoryLayout<Int16>.size
        if pcmBytesWritten + UInt64(byteCount) > UInt64(UInt32.max - 64) { return }
        samples.withUnsafeBytes { rawBuf in
            guard let base = rawBuf.baseAddress else { return }
            let data = Data(bytesNoCopy: UnsafeMutableRawPointer(mutating: base), count: byteCount, deallocator: .none)
            try? handle.write(contentsOf: data)
        }
        pcmBytesWritten += UInt64(byteCount)
    }

    func appendPCMData(_ data: Data) {
        guard !finalized, !data.isEmpty, let handle = fileHandle else { return }
        let alignedCount = data.count - (data.count % 2)
        guard alignedCount > 0 else { return }
        if pcmBytesWritten + UInt64(alignedCount) > UInt64(UInt32.max - 64) { return }
        let slice = alignedCount == data.count ? data : data.prefix(alignedCount)
        try? handle.write(contentsOf: slice)
        pcmBytesWritten += UInt64(alignedCount)
    }

    @discardableResult
    func finalize() -> (durationMs: Int, byteLength: Int) {
        if finalized {
            let dur = Int((Double(pcmBytesWritten / 2) / Double(sampleRate)) * 1000.0)
            return (dur, Int(pcmBytesWritten) + 44)
        }
        finalized = true
        let clampedDataSize = UInt32(min(pcmBytesWritten, UInt64(UInt32.max - 64)))
        if let handle = fileHandle {
            try? writeHeader(dataSize: clampedDataSize)
            try? handle.synchronize()
            try? handle.close()
        }
        fileHandle = nil
        let dur = Int((Double(clampedDataSize / 2) / Double(sampleRate)) * 1000.0)
        return (dur, Int(clampedDataSize) + 44)
    }

    func abortAndRemove() {
        _ = finalize()
        try? FileManager.default.removeItem(at: fileURL)
    }
}

// MARK: - Audio Resampling & System Audio Source Discovery

enum PCMResampler {
    /// Linear-interpolated resampler from mono Float32 at `srcRate` to 16kHz Int16 mono.
    static func resampleFloatTo16kInt16(mono: [Float], sourceSampleRate: Double, targetSampleRate: Double = 16000.0) -> [Int16] {
        guard !mono.isEmpty, sourceSampleRate > 0 else { return [] }
        if abs(sourceSampleRate - targetSampleRate) < 1.0 {
            return mono.map { sample in
                let clamped = max(-1.0, min(1.0, sample))
                return Int16(max(-32768.0, min(32767.0, round(clamped * 32767.0))))
            }
        }
        let ratio = sourceSampleRate / targetSampleRate
        let outCount = max(1, Int(floor(Double(mono.count) / ratio)))
        var out = [Int16](repeating: 0, count: outCount)
        let lastIdx = mono.count - 1
        for i in 0..<outCount {
            let srcPos = Double(i) * ratio
            let idx0 = min(lastIdx, Int(floor(srcPos)))
            let idx1 = min(lastIdx, idx0 + 1)
            let frac = Float(srcPos - Double(idx0))
            let val = mono[idx0] * (1.0 - frac) + mono[idx1] * frac
            let clamped = max(-1.0, min(1.0, val))
            out[i] = Int16(max(-32768.0, min(32767.0, round(clamped * 32767.0))))
        }
        return out
    }

    static func rmsNormalized(_ samples: [Int16]) -> Double {
        guard !samples.isEmpty else { return 0.0 }
        var sumSq: Double = 0.0
        for s in samples {
            let v = Double(s) / 32768.0
            sumSq += v * v
        }
        let rms = sqrt(sumSq / Double(samples.count))
        let db = 20.0 * log10(max(rms, 1e-6))
        return max(0.0, min(1.0, (db + 55.0) / 50.0))
    }
}

enum AudioSourceEnumerator {
    static var systemAudioBackend: String {
        if #available(macOS 14.2, *) {
            return "coreaudio-tap"
        }
        return "screencapturekit"
    }

    private static func listActiveCoreAudioPids() -> Set<Int32> {
        var pids = Set<Int32>()
        var propAddr = AudioObjectPropertyAddress(
            mSelector: kAudioHardwarePropertyProcessObjectList,
            mScope: kAudioObjectPropertyScopeGlobal,
            mElement: kAudioObjectPropertyElementMain
        )
        var dataSize: UInt32 = 0
        guard AudioObjectGetPropertyDataSize(AudioObjectID(kAudioObjectSystemObject), &propAddr, 0, nil, &dataSize) == noErr,
              dataSize > 0 else {
            return pids
        }
        let count = Int(dataSize) / MemoryLayout<AudioObjectID>.size
        var objects = [AudioObjectID](repeating: 0, count: count)
        guard AudioObjectGetPropertyData(AudioObjectID(kAudioObjectSystemObject), &propAddr, 0, nil, &dataSize, &objects) == noErr else {
            return pids
        }
        for objId in objects {
            var pidAddr = AudioObjectPropertyAddress(
                mSelector: kAudioProcessPropertyPID,
                mScope: kAudioObjectPropertyScopeGlobal,
                mElement: kAudioObjectPropertyElementMain
            )
            var pid: pid_t = 0
            var pidSize = UInt32(MemoryLayout<pid_t>.size)
            guard AudioObjectGetPropertyData(objId, &pidAddr, 0, nil, &pidSize, &pid) == noErr, pid > 0 else {
                continue
            }
            var runAddr = AudioObjectPropertyAddress(
                mSelector: kAudioProcessPropertyIsRunningOutput,
                mScope: kAudioObjectPropertyScopeGlobal,
                mElement: kAudioObjectPropertyElementMain
            )
            var running: UInt32 = 0
            var runSize = UInt32(MemoryLayout<UInt32>.size)
            if AudioObjectGetPropertyData(objId, &runAddr, 0, nil, &runSize, &running) == noErr && running != 0 {
                pids.insert(pid)
            }
        }
        return pids
    }

    static func listSources(micPermission: String) -> [String: Any] {
        let selfPid = getpid()
        let activeAudioPids = listActiveCoreAudioPids()
        let apps: [[String: Any]] = runOnMainSync {
            let running = NSWorkspace.shared.runningApplications
            var out: [[String: Any]] = []
            for app in running {
                let pid = app.processIdentifier
                if pid <= 0 || pid == selfPid { continue }
                let isRegular = app.activationPolicy == .regular
                let isAudioActive = activeAudioPids.contains(pid)
                if !isRegular && !isAudioActive { continue }
                let name = app.localizedName?.trimmingCharacters(in: .whitespacesAndNewlines) ?? ""
                if name.isEmpty { continue }
                var entry: [String: Any] = [
                    "pid": Int(pid),
                    "name": name,
                    "isAudioActive": isAudioActive
                ]
                if let bid = app.bundleIdentifier, !bid.isEmpty {
                    entry["bundleId"] = bid
                }
                out.append(entry)
            }
            out.sort { a, b in
                let aAct = (a["isAudioActive"] as? Bool) == true
                let bAct = (b["isAudioActive"] as? Bool) == true
                if aAct != bAct { return aAct }
                let aName = (a["name"] as? String) ?? ""
                let bName = (b["name"] as? String) ?? ""
                return aName.localizedCaseInsensitiveCompare(bName) == .orderedAscending
            }
            return out
        }

        let micDevices: [[String: Any]] = AVCaptureDevice.DiscoverySession(
            deviceTypes: [.builtInMicrophone, .externalUnknown],
            mediaType: .audio,
            position: .unspecified
        ).devices.map { dev in
            [
                "id": dev.uniqueID,
                "name": dev.localizedName
            ]
        }

        return [
            "ok": true,
            "systemAudioSupported": true,
            "systemAudioBackend": systemAudioBackend,
            "micPermission": micPermission,
            "screenRecordingGranted": CGPreflightScreenCaptureAccess(),
            "microphones": micDevices,
            "apps": apps
        ]
    }
}

// MARK: - System Audio Capture Backends (CoreAudio Process Tap 14.2+ & ScreenCaptureKit 13.x Fallback)

protocol SystemAudioTapStream: AnyObject {
    func start(onSamples: @escaping ([Int16]) -> Void, onError: @escaping (String) -> Void) throws
    func stop()
}

@available(macOS 14.2, *)
final class CoreAudioProcessTapStream: SystemAudioTapStream {
    private let targetPid: Int32?
    private let ioQueue = DispatchQueue(label: "com.deepseek.dsh.helper.coreaudio-tap", qos: .userInitiated)
    private var tapID: AudioObjectID = AudioObjectID(kAudioObjectUnknown)
    private var aggregateDeviceID: AudioObjectID = AudioObjectID(kAudioObjectUnknown)
    private var ioProcID: AudioDeviceIOProcID?
    private var tapSampleRate: Double = 48000.0
    private var tapChannels: Int = 2
    private var tapIsFloat: Bool = true
    private var tapIsNonInterleaved: Bool = false
    private var stopped = false

    init(targetPid: Int32?) {
        self.targetPid = targetPid
    }

    private static func translatePidToAudioObject(_ pid: Int32) -> AudioObjectID? {
        var addr = AudioObjectPropertyAddress(
            mSelector: kAudioHardwarePropertyTranslatePIDToProcessObject,
            mScope: kAudioObjectPropertyScopeGlobal,
            mElement: kAudioObjectPropertyElementMain
        )
        var pidVal = pid
        var objId: AudioObjectID = AudioObjectID(kAudioObjectUnknown)
        var outSize = UInt32(MemoryLayout<AudioObjectID>.size)
        let status = AudioObjectGetPropertyData(
            AudioObjectID(kAudioObjectSystemObject),
            &addr,
            UInt32(MemoryLayout<pid_t>.size),
            &pidVal,
            &outSize,
            &objId
        )
        if status == noErr && objId != AudioObjectID(kAudioObjectUnknown) {
            return objId
        }
        return nil
    }

    func start(onSamples: @escaping ([Int16]) -> Void, onError: @escaping (String) -> Void) throws {
        let tapDesc: CATapDescription
        if let targetPid = targetPid, targetPid > 0 {
            guard let targetObj = Self.translatePidToAudioObject(targetPid) else {
                throw NSError(
                    domain: "CoreAudioProcessTap",
                    code: 404,
                    userInfo: [NSLocalizedDescriptionKey: "目标应用当前尚未输出音频，请先在该应用中播放声音或切换为「全部系统声音」。"]
                )
            }
            tapDesc = CATapDescription(stereoMixdownOfProcesses: [targetObj])
        } else {
            var excluded: [AudioObjectID] = []
            if let selfObj = Self.translatePidToAudioObject(getpid()) {
                excluded.append(selfObj)
            }
            tapDesc = CATapDescription(stereoGlobalTapButExcludeProcesses: excluded)
        }
        tapDesc.name = "DSH App Center System Audio Tap"
        tapDesc.isPrivate = true
        tapDesc.muteBehavior = .unmuted

        var createdTapID: AudioObjectID = AudioObjectID(kAudioObjectUnknown)
        let tapStatus = AudioHardwareCreateProcessTap(tapDesc, &createdTapID)
        guard tapStatus == noErr, createdTapID != AudioObjectID(kAudioObjectUnknown) else {
            throw NSError(
                domain: "CoreAudioProcessTap",
                code: Int(tapStatus),
                userInfo: [NSLocalizedDescriptionKey: "创建系统音频捕获失败（OSStatus \(tapStatus)），请在系统设置 → 隐私与安全性 → 仅系统音频录制 中授权 DSH App Center Helper。"]
            )
        }
        self.tapID = createdTapID

        // Query tap UID
        var uidAddr = AudioObjectPropertyAddress(
            mSelector: kAudioTapPropertyUID,
            mScope: kAudioObjectPropertyScopeGlobal,
            mElement: kAudioObjectPropertyElementMain
        )
        var tapUidRef: Unmanaged<CFString>?
        var uidSize = UInt32(MemoryLayout<Unmanaged<CFString>?>.size)
        let uidStatus = AudioObjectGetPropertyData(createdTapID, &uidAddr, 0, nil, &uidSize, &tapUidRef)
        guard uidStatus == noErr, let tapUid = tapUidRef?.takeRetainedValue() as String? else {
            stop()
            throw NSError(domain: "CoreAudioProcessTap", code: Int(uidStatus), userInfo: [NSLocalizedDescriptionKey: "读取系统音频 Tap UID 失败"])
        }

        // Query tap stream format (ASBD)
        var fmtAddr = AudioObjectPropertyAddress(
            mSelector: kAudioTapPropertyFormat,
            mScope: kAudioObjectPropertyScopeGlobal,
            mElement: kAudioObjectPropertyElementMain
        )
        var asbd = AudioStreamBasicDescription()
        var fmtSize = UInt32(MemoryLayout<AudioStreamBasicDescription>.size)
        if AudioObjectGetPropertyData(createdTapID, &fmtAddr, 0, nil, &fmtSize, &asbd) == noErr {
            if asbd.mSampleRate > 0 { self.tapSampleRate = asbd.mSampleRate }
            if asbd.mChannelsPerFrame > 0 { self.tapChannels = Int(asbd.mChannelsPerFrame) }
            self.tapIsFloat = (asbd.mFormatFlags & kAudioFormatFlagIsFloat) != 0
            self.tapIsNonInterleaved = (asbd.mFormatFlags & kAudioFormatFlagIsNonInterleaved) != 0
        }

        // Create private aggregate device bound to the process tap
        let aggUid = "com.deepseek.dsh.tap-agg.\(UUID().uuidString)"
        let aggDesc: [String: Any] = [
            kAudioAggregateDeviceNameKey: "DSH App Center Audio Tap",
            kAudioAggregateDeviceUIDKey: aggUid,
            kAudioAggregateDeviceIsPrivateKey: true,
            kAudioAggregateDeviceIsStackedKey: false,
            kAudioAggregateDeviceTapAutoStartKey: true,
            kAudioAggregateDeviceTapListKey: [
                [
                    kAudioSubTapUIDKey: tapUid,
                    kAudioSubTapDriftCompensationKey: true
                ]
            ]
        ]

        var aggID: AudioObjectID = AudioObjectID(kAudioObjectUnknown)
        let aggStatus = AudioHardwareCreateAggregateDevice(aggDesc as CFDictionary, &aggID)
        guard aggStatus == noErr, aggID != AudioObjectID(kAudioObjectUnknown) else {
            stop()
            throw NSError(domain: "CoreAudioProcessTap", code: Int(aggStatus), userInfo: [NSLocalizedDescriptionKey: "创建私有聚合音频设备失败（OSStatus \(aggStatus)）"])
        }
        self.aggregateDeviceID = aggID

        let srcRate = self.tapSampleRate
        let isFloat = self.tapIsFloat
        let isNonInterleaved = self.tapIsNonInterleaved
        let expectedChannels = max(1, self.tapChannels)

        var procID: AudioDeviceIOProcID?
        let procStatus = AudioDeviceCreateIOProcIDWithBlock(&procID, aggID, ioQueue) { _, inInputData, _, _, _ in
            let abl = UnsafeMutableAudioBufferListPointer(UnsafeMutablePointer(mutating: inInputData))
            guard !abl.isEmpty else { return }
            var monoFloat: [Float] = []
            if isFloat {
                if isNonInterleaved || abl.count > 1 {
                    let firstBuf = abl[0]
                    guard firstBuf.mData != nil else { return }
                    let frameCount = Int(firstBuf.mDataByteSize) / MemoryLayout<Float>.size
                    guard frameCount > 0 else { return }
                    monoFloat = [Float](repeating: 0.0, count: frameCount)
                    var validChannels: Float = 0.0
                    for buf in abl {
                        guard let ptr = buf.mData?.assumingMemoryBound(to: Float.self) else { continue }
                        let count = min(frameCount, Int(buf.mDataByteSize) / MemoryLayout<Float>.size)
                        for i in 0..<count {
                            monoFloat[i] += ptr[i]
                        }
                        validChannels += 1.0
                    }
                    if validChannels > 1.0 {
                        let inv = 1.0 / validChannels
                        for i in 0..<frameCount { monoFloat[i] *= inv }
                    }
                } else {
                    let buf = abl[0]
                    guard let ptr = buf.mData?.assumingMemoryBound(to: Float.self) else { return }
                    let channels = max(1, Int(buf.mNumberChannels > 0 ? Int(buf.mNumberChannels) : expectedChannels))
                    let totalSamples = Int(buf.mDataByteSize) / MemoryLayout<Float>.size
                    let frameCount = totalSamples / channels
                    guard frameCount > 0 else { return }
                    monoFloat = [Float](repeating: 0.0, count: frameCount)
                    let inv = 1.0 / Float(channels)
                    for f in 0..<frameCount {
                        var sum: Float = 0.0
                        let base = f * channels
                        for c in 0..<channels {
                            sum += ptr[base + c]
                        }
                        monoFloat[f] = sum * inv
                    }
                }
            } else {
                // Int16 PCM fallback
                let buf = abl[0]
                guard let ptr = buf.mData?.assumingMemoryBound(to: Int16.self) else { return }
                let channels = max(1, Int(buf.mNumberChannels > 0 ? Int(buf.mNumberChannels) : expectedChannels))
                let totalSamples = Int(buf.mDataByteSize) / MemoryLayout<Int16>.size
                let frameCount = totalSamples / channels
                guard frameCount > 0 else { return }
                monoFloat = [Float](repeating: 0.0, count: frameCount)
                let inv = 1.0 / Float(channels)
                for f in 0..<frameCount {
                    var sum: Float = 0.0
                    let base = f * channels
                    for c in 0..<channels {
                        sum += Float(ptr[base + c]) / 32768.0
                    }
                    monoFloat[f] = sum * inv
                }
            }
            if !monoFloat.isEmpty {
                let pcm16 = PCMResampler.resampleFloatTo16kInt16(mono: monoFloat, sourceSampleRate: srcRate)
                if !pcm16.isEmpty {
                    onSamples(pcm16)
                }
            }
        }

        guard procStatus == noErr, let validProcID = procID else {
            stop()
            throw NSError(domain: "CoreAudioProcessTap", code: Int(procStatus), userInfo: [NSLocalizedDescriptionKey: "安装系统音频 IO 回调失败（OSStatus \(procStatus)）"])
        }
        self.ioProcID = validProcID

        let startStatus = AudioDeviceStart(aggID, validProcID)
        guard startStatus == noErr else {
            stop()
            let errMsg = "启动系统音频采集失败（OSStatus \(startStatus)），请检查系统音频录制权限。"
            onError(errMsg)
            throw NSError(domain: "CoreAudioProcessTap", code: Int(startStatus), userInfo: [NSLocalizedDescriptionKey: errMsg])
        }
    }

    func stop() {
        if stopped { return }
        stopped = true
        if aggregateDeviceID != AudioObjectID(kAudioObjectUnknown), let procID = ioProcID {
            AudioDeviceStop(aggregateDeviceID, procID)
            AudioDeviceDestroyIOProcID(aggregateDeviceID, procID)
            self.ioProcID = nil
        }
        if aggregateDeviceID != AudioObjectID(kAudioObjectUnknown) {
            AudioHardwareDestroyAggregateDevice(aggregateDeviceID)
            self.aggregateDeviceID = AudioObjectID(kAudioObjectUnknown)
        }
        if tapID != AudioObjectID(kAudioObjectUnknown) {
            AudioHardwareDestroyProcessTap(tapID)
            self.tapID = AudioObjectID(kAudioObjectUnknown)
        }
    }
}

final class ScreenCaptureKitAudioStream: NSObject, SystemAudioTapStream, SCStreamOutput, SCStreamDelegate {
    private let targetPid: Int32?
    private let sampleQueue = DispatchQueue(label: "com.deepseek.dsh.helper.sck-audio", qos: .userInitiated)
    private var stream: SCStream?
    private var onSamplesCb: (([Int16]) -> Void)?
    private var onErrorCb: ((String) -> Void)?

    init(targetPid: Int32?) {
        self.targetPid = targetPid
        super.init()
    }

    func start(onSamples: @escaping ([Int16]) -> Void, onError: @escaping (String) -> Void) throws {
        guard CGPreflightScreenCaptureAccess() else {
            throw NSError(
                domain: "ScreenCaptureKitAudio",
                code: 403,
                userInfo: [NSLocalizedDescriptionKey: "Screen Recording permission required for macOS 13 system audio capture."]
            )
        }
        self.onSamplesCb = onSamples
        self.onErrorCb = onError

        let sem = DispatchSemaphore(value: 0)
        var capturedError: Error? = nil

        SCShareableContent.getExcludingDesktopWindows(false, onScreenWindowsOnly: false) { [weak self] content, error in
            defer { sem.signal() }
            guard let self = self else { return }
            if let error = error {
                capturedError = error
                return
            }
            guard let content = content, let display = content.displays.first else {
                capturedError = NSError(domain: "ScreenCaptureKitAudio", code: 500, userInfo: [NSLocalizedDescriptionKey: "No active display available for ScreenCaptureKit audio."])
                return
            }
            let filter: SCContentFilter
            if let pid = self.targetPid, pid > 0,
               let app = content.applications.first(where: { $0.processID == pid }) {
                filter = SCContentFilter(display: display, including: [app], exceptingWindows: [])
            } else {
                filter = SCContentFilter(display: display, excludingApplications: [], exceptingWindows: [])
            }

            let config = SCStreamConfiguration()
            config.capturesAudio = true
            config.excludesCurrentProcessAudio = true
            config.sampleRate = 16000
            config.channelCount = 1
            config.width = 2
            config.height = 2
            config.minimumFrameInterval = CMTime(value: 1, timescale: 1)

            let scStream = SCStream(filter: filter, configuration: config, delegate: self)
            do {
                try scStream.addStreamOutput(self, type: .audio, sampleHandlerQueue: self.sampleQueue)
                let startSem = DispatchSemaphore(value: 0)
                var startErr: Error? = nil
                scStream.startCapture { err in
                    startErr = err
                    startSem.signal()
                }
                _ = startSem.wait(timeout: .now() + 8.0)
                if let startErr = startErr {
                    capturedError = startErr
                } else {
                    self.stream = scStream
                }
            } catch {
                capturedError = error
            }
        }
        _ = sem.wait(timeout: .now() + 10.0)
        if let err = capturedError {
            throw err
        }
    }

    func stream(_ stream: SCStream, didOutputSampleBuffer sampleBuffer: CMSampleBuffer, of type: SCStreamOutputType) {
        guard type == .audio, CMSampleBufferDataIsReady(sampleBuffer) else { return }
        guard let fmtDesc = CMSampleBufferGetFormatDescription(sampleBuffer),
              let asbdPtr = CMAudioFormatDescriptionGetStreamBasicDescription(fmtDesc) else { return }
        let asbd = asbdPtr.pointee
        var blockBuffer: CMBlockBuffer?
        var abl = AudioBufferList()
        let status = CMSampleBufferGetAudioBufferListWithRetainedBlockBuffer(
            sampleBuffer,
            bufferListSizeNeededOut: nil,
            bufferListOut: &abl,
            bufferListSize: MemoryLayout<AudioBufferList>.size,
            blockBufferAllocator: nil,
            blockBufferMemoryAllocator: nil,
            flags: 0,
            blockBufferOut: &blockBuffer
        )
        guard status == noErr else { return }
        let buf = abl.mBuffers
        guard let rawPtr = buf.mData, buf.mDataByteSize > 0 else { return }
        let isFloat = (asbd.mFormatFlags & kAudioFormatFlagIsFloat) != 0
        let channels = max(1, Int(asbd.mChannelsPerFrame))
        let srcRate = asbd.mSampleRate > 0 ? asbd.mSampleRate : 16000.0
        var monoFloat: [Float] = []
        if isFloat {
            let ptr = rawPtr.assumingMemoryBound(to: Float.self)
            let total = Int(buf.mDataByteSize) / MemoryLayout<Float>.size
            let frames = total / channels
            monoFloat = [Float](repeating: 0, count: frames)
            let inv = 1.0 / Float(channels)
            for f in 0..<frames {
                var sum: Float = 0
                for c in 0..<channels { sum += ptr[f * channels + c] }
                monoFloat[f] = sum * inv
            }
        } else {
            let ptr = rawPtr.assumingMemoryBound(to: Int16.self)
            let total = Int(buf.mDataByteSize) / MemoryLayout<Int16>.size
            let frames = total / channels
            monoFloat = [Float](repeating: 0, count: frames)
            let inv = 1.0 / Float(channels)
            for f in 0..<frames {
                var sum: Float = 0
                for c in 0..<channels { sum += Float(ptr[f * channels + c]) / 32768.0 }
                monoFloat[f] = sum * inv
            }
        }
        let pcm16 = PCMResampler.resampleFloatTo16kInt16(mono: monoFloat, sourceSampleRate: srcRate)
        if !pcm16.isEmpty {
            onSamplesCb?(pcm16)
        }
    }

    func stream(_ stream: SCStream, didStopWithError error: Error) {
        onErrorCb?(error.localizedDescription)
    }

    func stop() {
        guard let sc = stream else { return }
        stream = nil
        let sem = DispatchSemaphore(value: 0)
        sc.stopCapture { _ in sem.signal() }
        _ = sem.wait(timeout: .now() + 3.0)
    }
}

// MARK: - Multi-Track Audio Session Capture Manager (Mic / System / Both + Dual VAD + Streaming WAV)

final class AudioSessionCaptureManager {
    enum SourceMode: String {
        case mic
        case system
        case both
    }

    private let lock = NSLock()
    private let mixQueue = DispatchQueue(label: "com.deepseek.dsh.helper.audio-mix", qos: .userInitiated)
    private let eventQueue = DispatchQueue(label: "com.deepseek.dsh.helper.audio-events", qos: .userInitiated)

    private var active = false
    private var paused = false
    private var captureId: String?
    private var appId: String = ""
    private var sourceMode: SourceMode = .both
    private var targetPid: Int32?
    private var outputWavPath: String = ""
    private var wavWriter: StreamingWavWriter?

    private var micEngine: AVAudioEngine?
    private var sysStream: SystemAudioTapStream?
    private var mixTimer: DispatchSourceTimer?

    private var micVad: AdaptiveVadProcessor?
    private var sysVad: AdaptiveVadProcessor?
    private var micPendingMix: [Int16] = []
    private var sysPendingMix: [Int16] = []
    private var micLevel: Double = 0.0
    private var sysLevel: Double = 0.0
    private var segmentCounter: Int = 0
    private var activeDurationMs: Int = 0
    private var lastTickAt: Date?

    var onEvent: (([String: Any]) -> Void)?

    private static func nowMs() -> Int64 {
        return Int64(Date().timeIntervalSince1970 * 1000.0)
    }

    private func ensureMicPermission() -> Bool {
        let status = AVCaptureDevice.authorizationStatus(for: .audio)
        switch status {
        case .authorized:
            return true
        case .denied, .restricted:
            return false
        case .notDetermined:
            let sem = DispatchSemaphore(value: 0)
            var granted = false
            AVCaptureDevice.requestAccess(for: .audio) { ok in
                granted = ok
                sem.signal()
            }
            _ = sem.wait(timeout: .now() + 60.0)
            return granted
        @unknown default:
            return false
        }
    }

    func status() -> [String: Any] {
        lock.lock()
        let isActive = active
        let isPaused = paused
        let cid = captureId
        let src = sourceMode.rawValue
        let dur = activeDurationMs
        let mLvl = round(micLevel * 1000.0) / 1000.0
        let sLvl = round(sysLevel * 1000.0) / 1000.0
        let outPath = outputWavPath
        lock.unlock()

        var body: [String: Any] = [
            "ok": true,
            "active": isActive,
            "paused": isPaused,
            "source": src,
            "durationMs": dur,
            "micLevel": mLvl,
            "systemLevel": sLvl
        ]
        if let cid = cid { body["captureId"] = cid }
        if !outPath.isEmpty { body["wavPath"] = outPath }
        return body
    }

    func start(params: [String: Any], micManager: MicCaptureManager) -> (status: Int, body: [String: Any]) {
        let rawSource = ((params["source"] as? String) ?? "both").trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        guard let mode = SourceMode(rawValue: rawSource) else {
            return (400, ["ok": false, "error": "Invalid source '\(rawSource)'. Expected mic, system, or both."])
        }
        let appIdStr = ((params["appId"] as? String) ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
        guard let outPath = (params["outputWavPath"] as? String)?.trimmingCharacters(in: .whitespacesAndNewlines), !outPath.isEmpty else {
            return (400, ["ok": false, "error": "outputWavPath is required."])
        }

        if mode == .mic || mode == .both {
            guard ensureMicPermission() else {
                return (403, [
                    "ok": false,
                    "code": "PERMISSION_DENIED",
                    "permission": "microphone",
                    "error": "Microphone permission denied"
                ])
            }
        }

        // Stop any conflicting legacy mic capture or previous session
        _ = micManager.cancel()
        _ = cancel()

        let silenceMs = max(500, min(4000, Int(round(numberValue(params["silenceMs"]) ?? 1200))))
        let maxSegmentMs = max(6000, min(45000, Int(round(numberValue(params["maxSegmentMs"]) ?? 24000))))
        let targetPidVal: Int32? = numberValue(params["targetPid"]).map { Int32(round($0)) }.flatMap { $0 > 0 ? $0 : nil }

        let writer: StreamingWavWriter
        do {
            writer = try StreamingWavWriter(path: outPath, sampleRate: 16000)
        } catch {
            return (500, ["ok": false, "error": "Failed to create output WAV file: \(error.localizedDescription)"])
        }

        let vadCfg = VadAutoListenConfig(
            appId: appIdStr,
            silenceMs: silenceMs,
            minSpeechMs: 320,
            preRollMs: 350,
            speechThreshold: 0.025,
            maxUtteranceMs: maxSegmentMs,
            bargeIn: false
        )
        let newCaptureId = UUID().uuidString

        lock.lock()
        self.active = true
        self.paused = false
        self.captureId = newCaptureId
        self.appId = appIdStr
        self.sourceMode = mode
        self.targetPid = targetPidVal
        self.outputWavPath = outPath
        self.wavWriter = writer
        self.micVad = (mode == .mic || mode == .both) ? AdaptiveVadProcessor(config: vadCfg) : nil
        self.sysVad = (mode == .system || mode == .both) ? AdaptiveVadProcessor(config: vadCfg) : nil
        self.micPendingMix = []
        self.sysPendingMix = []
        self.micLevel = 0.0
        self.sysLevel = 0.0
        self.segmentCounter = 0
        self.activeDurationMs = 0
        self.lastTickAt = Date()
        lock.unlock()

        // 1. Start Microphone engine if needed
        if mode == .mic || mode == .both {
            do {
                try startMicTrack(captureId: newCaptureId)
            } catch {
                _ = cancel()
                return (500, ["ok": false, "error": "Failed to start microphone capture: \(error.localizedDescription)"])
            }
        }

        // 2. Start System Audio Tap if needed
        if mode == .system || mode == .both {
            let stream: SystemAudioTapStream
            if #available(macOS 14.2, *) {
                stream = CoreAudioProcessTapStream(targetPid: targetPidVal)
            } else {
                stream = ScreenCaptureKitAudioStream(targetPid: targetPidVal)
            }
            do {
                try stream.start(
                    onSamples: { [weak self] samples in
                        self?.ingestSystemSamples(samples, expectedCaptureId: newCaptureId)
                    },
                    onError: { [weak self] errMsg in
                        self?.emitEvent([
                            "type": "audio-error",
                            "appId": appIdStr,
                            "captureId": newCaptureId,
                            "error": errMsg,
                            "ts": Self.nowMs()
                        ])
                    }
                )
                lock.lock()
                if self.active && self.captureId == newCaptureId {
                    self.sysStream = stream
                } else {
                    stream.stop()
                }
                lock.unlock()
            } catch {
                _ = cancel()
                let nsErr = error as NSError
                let isPerm = nsErr.code == 403 || error.localizedDescription.contains("权限")
                let permName: String = {
                    if #available(macOS 14.2, *) { return "system-audio" }
                    return "screen-recording"
                }()
                var errBody: [String: Any] = [
                    "ok": false,
                    "error": error.localizedDescription
                ]
                if isPerm {
                    errBody["code"] = "PERMISSION_DENIED"
                    errBody["permission"] = permName
                }
                return (isPerm ? 403 : 500, errBody)
            }
        }

        // 3. Start 100ms mixing & level timer
        let timer = DispatchSource.makeTimerSource(queue: mixQueue)
        timer.schedule(deadline: .now() + .milliseconds(100), repeating: .milliseconds(100))
        timer.setEventHandler { [weak self] in
            self?.mixTick(expectedCaptureId: newCaptureId)
        }
        lock.lock()
        self.mixTimer = timer
        lock.unlock()
        timer.resume()

        return (200, [
            "ok": true,
            "captureId": newCaptureId,
            "source": mode.rawValue,
            "wavPath": outPath,
            "systemAudioBackend": AudioSourceEnumerator.systemAudioBackend
        ])
    }

    private func startMicTrack(captureId: String) throws {
        let engine = AVAudioEngine()
        let inputNode = engine.inputNode
        let inputFormat = inputNode.outputFormat(forBus: 0)
        guard inputFormat.sampleRate > 0, inputFormat.channelCount > 0 else {
            throw NSError(domain: "AudioSessionCapture", code: 500, userInfo: [NSLocalizedDescriptionKey: "No valid audio input device available"])
        }
        guard let targetFormat = AVAudioFormat(commonFormat: .pcmFormatInt16, sampleRate: 16000.0, channels: 1, interleaved: true),
              let converter = AVAudioConverter(from: inputFormat, to: targetFormat) else {
            throw NSError(domain: "AudioSessionCapture", code: 500, userInfo: [NSLocalizedDescriptionKey: "Failed to initialize 16kHz AVAudioConverter"])
        }
        let ratio = 16000.0 / inputFormat.sampleRate
        let tapSize = AVAudioFrameCount(max(512, min(2048, Int(round(inputFormat.sampleRate * 0.032)))))
        inputNode.installTap(onBus: 0, bufferSize: tapSize, format: inputFormat) { [weak self] buffer, _ in
            guard let self = self, buffer.frameLength > 0 else { return }
            let outCapacity = AVAudioFrameCount(ceil(Double(buffer.frameLength) * ratio)) + 64
            guard let outBuffer = AVAudioPCMBuffer(pcmFormat: targetFormat, frameCapacity: outCapacity) else { return }
            var convError: NSError?
            var provided = false
            let status = converter.convert(to: outBuffer, error: &convError) { _, outStatus in
                if provided {
                    outStatus.pointee = .noDataNow
                    return nil
                }
                provided = true
                outStatus.pointee = .haveData
                return buffer
            }
            if status == .error || convError != nil || outBuffer.frameLength == 0 { return }
            guard let ptr = outBuffer.int16ChannelData?[0] else { return }
            let count = Int(outBuffer.frameLength)
            let samples = Array(UnsafeBufferPointer(start: ptr, count: count))
            self.ingestMicSamples(samples, expectedCaptureId: captureId)
        }
        engine.prepare()
        try engine.start()
        lock.lock()
        self.micEngine = engine
        lock.unlock()
    }

    private func ingestMicSamples(_ samples: [Int16], expectedCaptureId: String) {
        var vadActions: [VadAction] = []
        var elapsedAtEnd = 0
        var targetAppId = ""

        lock.lock()
        guard self.active, self.captureId == expectedCaptureId else {
            lock.unlock()
            return
        }
        if self.paused {
            lock.unlock()
            return
        }
        self.micPendingMix.append(contentsOf: samples)
        if self.micPendingMix.count > 48000 {
            self.micPendingMix.removeFirst(self.micPendingMix.count - 48000)
        }
        self.micLevel = PCMResampler.rmsNormalized(samples)
        if let vad = self.micVad {
            samples.withUnsafeBufferPointer { buf in
                if let base = buf.baseAddress {
                    vadActions = vad.process(samples: base, frameCount: samples.count)
                }
            }
        }
        elapsedAtEnd = self.activeDurationMs
        targetAppId = self.appId
        lock.unlock()

        dispatchTrackVadActions(vadActions, track: "mic", captureId: expectedCaptureId, appId: targetAppId, elapsedEndMs: elapsedAtEnd)
    }

    private func ingestSystemSamples(_ samples: [Int16], expectedCaptureId: String) {
        var vadActions: [VadAction] = []
        var elapsedAtEnd = 0
        var targetAppId = ""

        lock.lock()
        guard self.active, self.captureId == expectedCaptureId else {
            lock.unlock()
            return
        }
        if self.paused {
            lock.unlock()
            return
        }
        self.sysPendingMix.append(contentsOf: samples)
        if self.sysPendingMix.count > 48000 {
            self.sysPendingMix.removeFirst(self.sysPendingMix.count - 48000)
        }
        self.sysLevel = PCMResampler.rmsNormalized(samples)
        if let vad = self.sysVad {
            samples.withUnsafeBufferPointer { buf in
                if let base = buf.baseAddress {
                    vadActions = vad.process(samples: base, frameCount: samples.count)
                }
            }
        }
        elapsedAtEnd = self.activeDurationMs
        targetAppId = self.appId
        lock.unlock()

        dispatchTrackVadActions(vadActions, track: "system", captureId: expectedCaptureId, appId: targetAppId, elapsedEndMs: elapsedAtEnd)
    }

    private func dispatchTrackVadActions(_ actions: [VadAction], track: String, captureId: String, appId: String, elapsedEndMs: Int) {
        for action in actions {
            if case .utterance(let pcmData, _) = action {
                let pcmDurationMs = max(200, Int((Double(pcmData.count / 2) / 16000.0) * 1000.0))
                let endMs = max(pcmDurationMs, elapsedEndMs)
                let startMs = max(0, endMs - pcmDurationMs)
                lock.lock()
                let segIdx = self.segmentCounter
                self.segmentCounter += 1
                lock.unlock()
                let wavData = WavEncoder.encodePCM16Mono(pcmData: pcmData, sampleRate: 16000)
                emitEvent([
                    "type": "audio-segment",
                    "appId": appId,
                    "captureId": captureId,
                    "track": track,
                    "segmentIndex": segIdx,
                    "startMs": startMs,
                    "endMs": endMs,
                    "durationMs": pcmDurationMs,
                    "wavBase64": wavData.base64EncodedString(),
                    "ts": Self.nowMs()
                ])
            }
        }
    }

    private func mixTick(expectedCaptureId: String) {
        let now = Date()
        var chunkToWrite: [Int16] = []
        var mLvl = 0.0
        var sLvl = 0.0
        var durMs = 0
        var isPaused = false
        var targetAppId = ""

        lock.lock()
        guard self.active, self.captureId == expectedCaptureId else {
            lock.unlock()
            return
        }
        isPaused = self.paused
        targetAppId = self.appId

        if !isPaused {
            let dtMs = self.lastTickAt.map { max(1, Int(round(now.timeIntervalSince($0) * 1000.0))) } ?? 100
            self.lastTickAt = now
            let expectedFrames = max(160, min(4800, Int(round(Double(dtMs) * 16.0))))

            switch self.sourceMode {
            case .mic:
                if !self.micPendingMix.isEmpty {
                    let take = min(self.micPendingMix.count, expectedFrames * 2)
                    chunkToWrite = Array(self.micPendingMix.prefix(take))
                    self.micPendingMix.removeFirst(take)
                } else {
                    chunkToWrite = [Int16](repeating: 0, count: expectedFrames)
                }
            case .system:
                if !self.sysPendingMix.isEmpty {
                    let take = min(self.sysPendingMix.count, expectedFrames * 2)
                    chunkToWrite = Array(self.sysPendingMix.prefix(take))
                    self.sysPendingMix.removeFirst(take)
                } else {
                    chunkToWrite = [Int16](repeating: 0, count: expectedFrames)
                }
            case .both:
                let count = max(expectedFrames, min(expectedFrames * 2, max(self.micPendingMix.count, self.sysPendingMix.count)))
                chunkToWrite = [Int16](repeating: 0, count: count)
                let mTake = min(self.micPendingMix.count, count)
                let sTake = min(self.sysPendingMix.count, count)
                for i in 0..<count {
                    let m: Int32 = i < mTake ? Int32(self.micPendingMix[i]) : 0
                    let s: Int32 = i < sTake ? Int32(self.sysPendingMix[i]) : 0
                    let mixed = Int32(Double(m + s) * 0.88)
                    chunkToWrite[i] = Int16(max(-32768, min(32767, mixed)))
                }
                if mTake > 0 { self.micPendingMix.removeFirst(mTake) }
                if sTake > 0 { self.sysPendingMix.removeFirst(sTake) }
            }

            self.wavWriter?.appendSamples(chunkToWrite)
            if let writer = self.wavWriter {
                self.activeDurationMs = Int((Double(writer.pcmBytesWritten / 2) / 16000.0) * 1000.0)
            } else {
                self.activeDurationMs += dtMs
            }
        } else {
            self.micLevel = 0.0
            self.sysLevel = 0.0
            self.lastTickAt = now
        }

        mLvl = round(self.micLevel * 1000.0) / 1000.0
        sLvl = round(self.sysLevel * 1000.0) / 1000.0
        durMs = self.activeDurationMs
        // Decay levels slightly when silent between ticks
        self.micLevel *= 0.65
        self.sysLevel *= 0.65
        lock.unlock()

        emitEvent([
            "type": "audio-level",
            "appId": targetAppId,
            "captureId": expectedCaptureId,
            "micLevel": mLvl,
            "systemLevel": sLvl,
            "durationMs": durMs,
            "paused": isPaused,
            "ts": Self.nowMs()
        ])
    }

    func pause() -> (status: Int, body: [String: Any]) {
        lock.lock()
        guard active else {
            lock.unlock()
            return (200, ["ok": true, "active": false, "paused": true])
        }
        paused = true
        micPendingMix.removeAll(keepingCapacity: false)
        sysPendingMix.removeAll(keepingCapacity: false)
        _ = micVad?.pause()
        _ = sysVad?.pause()
        micLevel = 0.0
        sysLevel = 0.0
        let cid = captureId ?? ""
        let dur = activeDurationMs
        lock.unlock()
        return (200, ["ok": true, "active": true, "paused": true, "captureId": cid, "durationMs": dur])
    }

    func resume() -> (status: Int, body: [String: Any]) {
        lock.lock()
        guard active else {
            lock.unlock()
            return (200, ["ok": true, "active": false, "paused": false])
        }
        paused = false
        lastTickAt = Date()
        micVad?.resume()
        sysVad?.resume()
        let cid = captureId ?? ""
        let dur = activeDurationMs
        lock.unlock()
        return (200, ["ok": true, "active": true, "paused": false, "captureId": cid, "durationMs": dur])
    }

    func stop() -> (status: Int, body: [String: Any]) {
        lock.lock()
        let wasActive = active
        let cid = captureId ?? ""
        let appIdStr = appId
        let durMs = activeDurationMs
        let outPath = outputWavPath
        let timer = mixTimer
        let engine = micEngine
        let stream = sysStream
        let writer = wavWriter
        let pendingMicUtterance = micVad?.flushPendingUtterance()
        let pendingSysUtterance = sysVad?.flushPendingUtterance()

        active = false
        paused = false
        captureId = nil
        mixTimer = nil
        micEngine = nil
        sysStream = nil
        wavWriter = nil
        micVad = nil
        sysVad = nil
        micPendingMix.removeAll(keepingCapacity: false)
        sysPendingMix.removeAll(keepingCapacity: false)
        micLevel = 0.0
        sysLevel = 0.0
        lock.unlock()

        timer?.cancel()
        if let eng = engine {
            eng.inputNode.removeTap(onBus: 0)
            eng.stop()
        }
        stream?.stop()

        guard wasActive else {
            return (200, ["ok": true, "active": false, "durationMs": 0])
        }

        if let u = pendingMicUtterance {
            dispatchTrackVadActions([u], track: "mic", captureId: cid, appId: appIdStr, elapsedEndMs: durMs)
        }
        if let u = pendingSysUtterance {
            dispatchTrackVadActions([u], track: "system", captureId: cid, appId: appIdStr, elapsedEndMs: durMs)
        }

        let finalized = writer?.finalize() ?? (durationMs: durMs, byteLength: 0)
        return (200, [
            "ok": true,
            "active": false,
            "captureId": cid,
            "wavPath": outPath,
            "durationMs": finalized.durationMs,
            "byteLength": finalized.byteLength,
            "sampleRate": 16000,
            "channels": 1
        ])
    }

    func cancel() -> [String: Any] {
        lock.lock()
        let timer = mixTimer
        let engine = micEngine
        let stream = sysStream
        let writer = wavWriter
        active = false
        paused = false
        captureId = nil
        mixTimer = nil
        micEngine = nil
        sysStream = nil
        wavWriter = nil
        micVad = nil
        sysVad = nil
        micPendingMix.removeAll(keepingCapacity: false)
        sysPendingMix.removeAll(keepingCapacity: false)
        micLevel = 0.0
        sysLevel = 0.0
        lock.unlock()

        timer?.cancel()
        if let eng = engine {
            eng.inputNode.removeTap(onBus: 0)
            eng.stop()
        }
        stream?.stop()
        writer?.abortAndRemove()
        return ["ok": true]
    }

    private func emitEvent(_ payload: [String: Any]) {
        guard let handler = self.onEvent else { return }
        eventQueue.async {
            handler(payload)
        }
    }
}

// MARK: - Native AVAssetReader Audio/Video Track Decoder (-> 16kHz 16-bit Mono WAV + Silence Points)

enum NativeAudioDecoder {
    static func decode(params: [String: Any]) -> (status: Int, body: [String: Any]) {
        guard let inputPath = (params["inputPath"] as? String)?.trimmingCharacters(in: .whitespacesAndNewlines), !inputPath.isEmpty else {
            return (400, ["ok": false, "error": "inputPath is required"])
        }
        guard let outputWavPath = (params["outputWavPath"] as? String)?.trimmingCharacters(in: .whitespacesAndNewlines), !outputWavPath.isEmpty else {
            return (400, ["ok": false, "error": "outputWavPath is required"])
        }
        guard FileManager.default.fileExists(atPath: inputPath) else {
            return (404, ["ok": false, "error": "Input audio/video file not found: \(inputPath)"])
        }

        let asset = AVURLAsset(url: URL(fileURLWithPath: inputPath))
        let trackSem = DispatchSemaphore(value: 0)
        var audioTracks: [AVAssetTrack] = []
        Task.detached {
            audioTracks = (try? await asset.loadTracks(withMediaType: .audio)) ?? []
            trackSem.signal()
        }
        _ = trackSem.wait(timeout: .now() + 15.0)
        guard !audioTracks.isEmpty else {
            return (422, [
                "ok": false,
                "code": "UNSUPPORTED_OR_NO_AUDIO",
                "error": "No readable audio track found by AVFoundation in \(URL(fileURLWithPath: inputPath).lastPathComponent)"
            ])
        }

        let reader: AVAssetReader
        do {
            reader = try AVAssetReader(asset: asset)
        } catch {
            return (422, [
                "ok": false,
                "code": "AV_READER_INIT_FAILED",
                "error": "AVAssetReader init failed: \(error.localizedDescription)"
            ])
        }

        let outputSettings: [String: Any] = [
            AVFormatIDKey: kAudioFormatLinearPCM,
            AVSampleRateKey: 16000.0,
            AVNumberOfChannelsKey: 1,
            AVLinearPCMBitDepthKey: 16,
            AVLinearPCMIsFloatKey: false,
            AVLinearPCMIsBigEndianKey: false,
            AVLinearPCMIsNonInterleaved: false
        ]
        let output = AVAssetReaderAudioMixOutput(audioTracks: audioTracks, audioSettings: outputSettings)
        output.alwaysCopiesSampleData = false
        guard reader.canAdd(output) else {
            return (422, ["ok": false, "code": "UNSUPPORTED_FORMAT", "error": "Cannot configure audio mix output"])
        }
        reader.add(output)

        let writer: StreamingWavWriter
        do {
            writer = try StreamingWavWriter(path: outputWavPath, sampleRate: 16000)
        } catch {
            return (500, ["ok": false, "error": "Failed to open output WAV: \(error.localizedDescription)"])
        }

        guard reader.startReading() else {
            writer.abortAndRemove()
            return (422, [
                "ok": false,
                "code": "AV_READ_START_FAILED",
                "error": reader.error?.localizedDescription ?? "AVAssetReader failed to start reading"
            ])
        }

        // Track 250ms RMS windows to detect low-energy silence split points
        let windowSamples = 4000 // 250ms at 16kHz
        var accSq: Double = 0.0
        var accCount: Int = 0
        var totalSamples: Int64 = 0
        var silencePointsMs: [Int] = []
        var lastSilenceRecordedMs = -1000

        while reader.status == .reading {
            guard let sampleBuf = output.copyNextSampleBuffer() else { break }
            guard let blockBuf = CMSampleBufferGetDataBuffer(sampleBuf) else { continue }
            var lengthAtOffset: Int = 0
            var totalLength: Int = 0
            var dataPtr: UnsafeMutablePointer<Int8>?
            let status = CMBlockBufferGetDataPointer(
                blockBuf,
                atOffset: 0,
                lengthAtOffsetOut: &lengthAtOffset,
                totalLengthOut: &totalLength,
                dataPointerOut: &dataPtr
            )
            if status == kCMBlockBufferNoErr, let rawPtr = dataPtr, totalLength >= 2 {
                let aligned = totalLength - (totalLength % 2)
                let data = Data(bytesNoCopy: rawPtr, count: aligned, deallocator: .none)
                writer.appendPCMData(data)

                let sampleCount = aligned / 2
                let int16Ptr = UnsafeRawPointer(rawPtr).assumingMemoryBound(to: Int16.self)
                for i in 0..<sampleCount {
                    let s = Double(int16Ptr[i]) / 32768.0
                    accSq += s * s
                    accCount += 1
                    totalSamples += 1
                    if accCount >= windowSamples {
                        let rms = sqrt(accSq / Double(accCount))
                        let posMs = Int((Double(totalSamples) / 16000.0) * 1000.0)
                        if rms < 0.014 && (posMs - lastSilenceRecordedMs) >= 600 {
                            silencePointsMs.append(posMs)
                            lastSilenceRecordedMs = posMs
                        }
                        accSq = 0.0
                        accCount = 0
                    }
                }
            }
        }

        if reader.status == .failed {
            writer.abortAndRemove()
            return (422, [
                "ok": false,
                "code": "AV_DECODE_FAILED",
                "error": reader.error?.localizedDescription ?? "AVAssetReader failed while decoding"
            ])
        }

        let fin = writer.finalize()
        return (200, [
            "ok": true,
            "wavPath": outputWavPath,
            "durationMs": fin.durationMs,
            "byteLength": fin.byteLength,
            "sampleRate": 16000,
            "channels": 1,
            "silencePointsMs": silencePointsMs
        ])
    }
}

// MARK: - Microphone Capture Manager (AVAudioEngine -> 16kHz 16-bit Mono PCM)

final class MicCaptureManager {
    private let lock = NSLock()
    private let vadEventQueue = DispatchQueue(label: "com.deepseek.dsh.helper.vad-events", qos: .userInitiated)
    private var engine: AVAudioEngine?
    private var configChangeObserver: NSObjectProtocol?

    // Manual recording state
    private var pcmBuffer = Data()
    private var recording = false
    private var recordingId: String?
    private var startedAt: Date?
    private var latestLevel: Double = 0.0
    private var lastLevelAt: Date?

    // Continuous VAD auto-listen state
    private var autoListening = false
    private var autoListenId: String?
    private var autoListenConfig: VadAutoListenConfig?
    private var vadProcessor: AdaptiveVadProcessor?

    private let targetSampleRate: Double = 16000.0
    private let maxPcmBytes: Int = 16000 * 2 * 60 * 30 // 30 min max safety cap

    var onEvent: (([String: Any]) -> Void)?

    private static func nowMs() -> Int64 {
        return Int64(Date().timeIntervalSince1970 * 1000.0)
    }

    func permissionStatusString() -> String {
        switch AVCaptureDevice.authorizationStatus(for: .audio) {
        case .authorized:
            return "authorized"
        case .denied, .restricted:
            return "denied"
        case .notDetermined:
            return "notDetermined"
        @unknown default:
            return "denied"
        }
    }

    func isAutoListening() -> Bool {
        lock.lock()
        let active = self.autoListening
        lock.unlock()
        return active
    }

    private func ensureMicPermission() -> Bool {
        let status = AVCaptureDevice.authorizationStatus(for: .audio)
        switch status {
        case .authorized:
            return true
        case .denied, .restricted:
            return false
        case .notDetermined:
            let sem = DispatchSemaphore(value: 0)
            var granted = false
            AVCaptureDevice.requestAccess(for: .audio) { ok in
                granted = ok
                sem.signal()
            }
            _ = sem.wait(timeout: .now() + 60.0)
            return granted
        @unknown default:
            return false
        }
    }

    func start() -> (status: Int, body: [String: Any]) {
        guard ensureMicPermission() else {
            return (403, [
                "ok": false,
                "error": "Microphone permission denied",
                "micPermission": permissionStatusString()
            ])
        }

        // Stop any prior manual recording or continuous auto-listen first
        stopEngineAndResetAutoListenLocked()

        let audioEngine = AVAudioEngine()
        let inputNode = audioEngine.inputNode
        let inputFormat = inputNode.outputFormat(forBus: 0)
        guard inputFormat.sampleRate > 0, inputFormat.channelCount > 0 else {
            return (500, [
                "ok": false,
                "error": "No valid audio input device available"
            ])
        }

        guard let targetFormat = AVAudioFormat(
            commonFormat: .pcmFormatInt16,
            sampleRate: targetSampleRate,
            channels: 1,
            interleaved: true
        ) else {
            return (500, ["ok": false, "error": "Failed to create target 16kHz PCM format"])
        }

        guard let converter = AVAudioConverter(from: inputFormat, to: targetFormat) else {
            return (500, ["ok": false, "error": "Failed to initialize AVAudioConverter"])
        }

        let newId = UUID().uuidString
        lock.lock()
        self.pcmBuffer = Data(capacity: 16000 * 2 * 10)
        self.recording = true
        self.recordingId = newId
        self.startedAt = Date()
        self.latestLevel = 0.0
        self.lastLevelAt = Date()
        self.engine = audioEngine
        lock.unlock()

        let ratio = targetSampleRate / inputFormat.sampleRate

        inputNode.installTap(onBus: 0, bufferSize: 2048, format: inputFormat) { [weak self] buffer, _ in
            guard let self = self, buffer.frameLength > 0 else { return }
            let outCapacity = AVAudioFrameCount(ceil(Double(buffer.frameLength) * ratio)) + 64
            guard let outBuffer = AVAudioPCMBuffer(pcmFormat: targetFormat, frameCapacity: outCapacity) else { return }

            var convError: NSError?
            var provided = false
            let status = converter.convert(to: outBuffer, error: &convError) { _, outStatus in
                if provided {
                    outStatus.pointee = .noDataNow
                    return nil
                }
                provided = true
                outStatus.pointee = .haveData
                return buffer
            }

            if status == .error || convError != nil || outBuffer.frameLength == 0 {
                return
            }
            guard let channelPtr = outBuffer.int16ChannelData?[0] else { return }
            let frameCount = Int(outBuffer.frameLength)
            let byteCount = frameCount * MemoryLayout<Int16>.size

            // Compute normalized audio level (0.0 .. 1.0) from -55dB..0dB
            var sumSq: Double = 0.0
            for i in 0..<frameCount {
                let s = Double(channelPtr[i]) / 32768.0
                sumSq += s * s
            }
            let rms = sqrt(sumSq / Double(max(1, frameCount)))
            let db = 20.0 * log10(max(rms, 1e-6))
            let normalized = max(0.0, min(1.0, (db + 55.0) / 50.0))

            let rawPtr = UnsafeRawPointer(channelPtr)
            self.lock.lock()
            if self.recording {
                if self.pcmBuffer.count + byteCount <= self.maxPcmBytes {
                    self.pcmBuffer.append(rawPtr.assumingMemoryBound(to: UInt8.self), count: byteCount)
                }
                self.latestLevel = normalized
                self.lastLevelAt = Date()
            }
            self.lock.unlock()
        }

        audioEngine.prepare()
        do {
            try audioEngine.start()
        } catch {
            stopEngineOnly()
            lock.lock()
            self.recording = false
            self.recordingId = nil
            self.pcmBuffer.removeAll(keepingCapacity: false)
            self.latestLevel = 0.0
            lock.unlock()
            return (500, ["ok": false, "error": "Failed to start AVAudioEngine: \(error.localizedDescription)"])
        }

        return (200, [
            "ok": true,
            "recordingId": newId
        ])
    }

    func level() -> [String: Any] {
        lock.lock()
        let isRec = self.recording
        let recId = self.recordingId
        let started = self.startedAt
        var lvl = self.latestLevel
        if let last = self.lastLevelAt, Date().timeIntervalSince(last) > 0.35 {
            lvl = 0.0
        }
        let pcmBytes = self.pcmBuffer.count
        lock.unlock()

        if !isRec {
            return [
                "ok": true,
                "recording": false,
                "level": 0.0,
                "durationMs": 0
            ]
        }

        let wallMs = started.map { Int(Date().timeIntervalSince($0) * 1000.0) } ?? 0
        let sampleMs = Int((Double(pcmBytes / 2) / targetSampleRate) * 1000.0)
        var res: [String: Any] = [
            "ok": true,
            "recording": true,
            "level": round(lvl * 1000.0) / 1000.0,
            "durationMs": max(sampleMs, wallMs)
        ]
        if let recId = recId {
            res["recordingId"] = recId
        }
        return res
    }

    func stop() -> (status: Int, body: [String: Any]) {
        lock.lock()
        let wasRecording = self.recording
        let started = self.startedAt
        let activeEngine = self.engine
        self.recording = false
        self.recordingId = nil
        if wasRecording {
            self.engine = nil
        }
        self.latestLevel = 0.0
        lock.unlock()

        if wasRecording, let eng = activeEngine {
            eng.inputNode.removeTap(onBus: 0)
            eng.stop()
        }

        lock.lock()
        let pcm = self.pcmBuffer
        self.pcmBuffer = Data()
        self.startedAt = nil
        lock.unlock()

        guard wasRecording else {
            return (400, ["ok": false, "error": "No active recording"])
        }

        let sampleMs = Int((Double(pcm.count / 2) / targetSampleRate) * 1000.0)
        let wallMs = started.map { Int(Date().timeIntervalSince($0) * 1000.0) } ?? 0
        let durationMs = sampleMs > 0 ? sampleMs : wallMs
        let wavData = WavEncoder.encodePCM16Mono(pcmData: pcm, sampleRate: UInt32(targetSampleRate))

        return (200, [
            "ok": true,
            "wavBase64": wavData.base64EncodedString(),
            "durationMs": durationMs,
            "sampleRate": Int(targetSampleRate),
            "channels": 1,
            "bitsPerSample": 16
        ])
    }

    func cancel() -> [String: Any] {
        stopEngineAndResetAutoListenLocked()
        lock.lock()
        self.recording = false
        self.recordingId = nil
        self.startedAt = nil
        self.latestLevel = 0.0
        self.pcmBuffer = Data()
        lock.unlock()
        return ["ok": true]
    }

    // MARK: Continuous VAD Auto-Listen

    func startAutoListen(params: [String: Any]) -> (status: Int, body: [String: Any]) {
        guard ensureMicPermission() else {
            return (403, [
                "ok": false,
                "error": "Microphone permission denied",
                "micPermission": permissionStatusString()
            ])
        }

        // Stop any existing manual recording or previous auto-listen cleanly
        _ = cancel()

        let config = VadAutoListenConfig.parse(params)
        let audioEngine = AVAudioEngine()
        let inputNode = audioEngine.inputNode
        let inputFormat = inputNode.outputFormat(forBus: 0)
        guard inputFormat.sampleRate > 0, inputFormat.channelCount > 0 else {
            return (500, [
                "ok": false,
                "error": "No valid audio input device available"
            ])
        }

        guard let targetFormat = AVAudioFormat(
            commonFormat: .pcmFormatInt16,
            sampleRate: targetSampleRate,
            channels: 1,
            interleaved: true
        ) else {
            return (500, ["ok": false, "error": "Failed to create target 16kHz PCM format"])
        }

        guard let converter = AVAudioConverter(from: inputFormat, to: targetFormat) else {
            return (500, ["ok": false, "error": "Failed to initialize AVAudioConverter"])
        }

        let newListenId = UUID().uuidString
        let processor = AdaptiveVadProcessor(config: config)

        lock.lock()
        self.engine = audioEngine
        self.autoListening = true
        self.autoListenId = newListenId
        self.autoListenConfig = config
        self.vadProcessor = processor
        self.latestLevel = 0.0
        self.lastLevelAt = Date()
        lock.unlock()

        // Observe audio route / hardware configuration changes while auto-listening
        let observer = NotificationCenter.default.addObserver(
            forName: .AVAudioEngineConfigurationChange,
            object: audioEngine,
            queue: nil
        ) { [weak self] _ in
            self?.handleEngineConfigChange(expectedListenId: newListenId, engine: audioEngine)
        }
        lock.lock()
        if self.autoListenId == newListenId {
            self.configChangeObserver = observer
        } else {
            NotificationCenter.default.removeObserver(observer)
        }
        lock.unlock()

        let ratio = targetSampleRate / inputFormat.sampleRate
        // Target ~32ms tap chunks across hardware sample rates (e.g. 48kHz -> 1536, 16kHz -> 512)
        let tapBufferSize = AVAudioFrameCount(max(512, min(2048, Int(round(inputFormat.sampleRate * 0.032)))))

        inputNode.installTap(onBus: 0, bufferSize: tapBufferSize, format: inputFormat) { [weak self] buffer, _ in
            guard let self = self, buffer.frameLength > 0 else { return }
            let outCapacity = AVAudioFrameCount(ceil(Double(buffer.frameLength) * ratio)) + 64
            guard let outBuffer = AVAudioPCMBuffer(pcmFormat: targetFormat, frameCapacity: outCapacity) else { return }

            var convError: NSError?
            var provided = false
            let status = converter.convert(to: outBuffer, error: &convError) { _, outStatus in
                if provided {
                    outStatus.pointee = .noDataNow
                    return nil
                }
                provided = true
                outStatus.pointee = .haveData
                return buffer
            }

            if status == .error || convError != nil || outBuffer.frameLength == 0 {
                return
            }
            guard let channelPtr = outBuffer.int16ChannelData?[0] else { return }
            let frameCount = Int(outBuffer.frameLength)

            self.lock.lock()
            guard self.autoListening, self.autoListenId == newListenId, let proc = self.vadProcessor else {
                self.lock.unlock()
                return
            }
            let actions = proc.process(samples: channelPtr, frameCount: frameCount)
            self.latestLevel = proc.latestLevel
            self.lastLevelAt = Date()
            self.lock.unlock()

            if !actions.isEmpty {
                self.dispatchVadActions(actions, config: config, listenId: newListenId)
            }
        }

        audioEngine.prepare()
        do {
            try audioEngine.start()
        } catch {
            stopEngineAndResetAutoListenLocked()
            return (500, ["ok": false, "error": "Failed to start AVAudioEngine: \(error.localizedDescription)"])
        }

        return (200, [
            "ok": true,
            "listening": true,
            "listenId": newListenId,
            "paused": false,
            "bargeIn": config.bargeIn
        ])
    }

    func pauseAutoListen() -> (status: Int, body: [String: Any]) {
        lock.lock()
        let isListening = self.autoListening
        let currentListenId = self.autoListenId
        let currentConfig = self.autoListenConfig
        let pauseAction = self.vadProcessor?.pause()
        self.latestLevel = 0.0
        lock.unlock()

        if isListening, let action = pauseAction, let lid = currentListenId, let cfg = currentConfig {
            dispatchVadActions([action], config: cfg, listenId: lid)
        }

        return (200, [
            "ok": true,
            "listening": isListening,
            "paused": true
        ])
    }

    func resumeAutoListen() -> (status: Int, body: [String: Any]) {
        lock.lock()
        let isListening = self.autoListening
        self.vadProcessor?.resume()
        self.latestLevel = 0.0
        lock.unlock()

        return (200, [
            "ok": true,
            "listening": isListening,
            "paused": false
        ])
    }

    func stopAutoListen() -> (status: Int, body: [String: Any]) {
        stopEngineAndResetAutoListenLocked()
        return (200, [
            "ok": true,
            "listening": false
        ])
    }

    private func handleEngineConfigChange(expectedListenId: String, engine: AVAudioEngine) {
        vadEventQueue.async { [weak self] in
            guard let self = self else { return }
            self.lock.lock()
            let stillActive = self.autoListening && self.autoListenId == expectedListenId && self.engine === engine
            let cfg = self.autoListenConfig
            self.lock.unlock()
            guard stillActive else { return }

            do {
                if !engine.isRunning {
                    try engine.start()
                }
            } catch {
                self.stopEngineAndResetAutoListenLocked()
                self.emitEvent([
                    "type": "mic-error",
                    "appId": cfg?.appId ?? "",
                    "listenId": expectedListenId,
                    "error": "Audio input configuration changed and engine restart failed: \(error.localizedDescription)",
                    "ts": Self.nowMs()
                ])
            }
        }
    }

    private func dispatchVadActions(_ actions: [VadAction], config: VadAutoListenConfig, listenId: String) {
        let capturedTs = Self.nowMs()
        vadEventQueue.async { [weak self] in
            guard let self = self else { return }
            for action in actions {
                self.lock.lock()
                let isCurrentSession = self.autoListening && self.autoListenId == listenId
                self.lock.unlock()
                guard isCurrentSession else { return }

                switch action {
                case .speechStart:
                    self.emitEvent([
                        "type": "mic-speech-start",
                        "appId": config.appId,
                        "listenId": listenId,
                        "bargeIn": config.bargeIn,
                        "ts": capturedTs
                    ])

                case .utterance(let pcmData, let speechDurationMs):
                    let wavData = WavEncoder.encodePCM16Mono(pcmData: pcmData, sampleRate: UInt32(self.targetSampleRate))
                    let wavBase64 = wavData.base64EncodedString()
                    let wavDurationMs = max(
                        speechDurationMs,
                        Int((Double(pcmData.count / 2) / self.targetSampleRate) * 1000.0)
                    )
                    let endTs = Self.nowMs()
                    self.emitEvent([
                        "type": "mic-speech-end",
                        "appId": config.appId,
                        "listenId": listenId,
                        "durationMs": speechDurationMs,
                        "ts": endTs
                    ])
                    self.emitEvent([
                        "type": "mic-utterance",
                        "appId": config.appId,
                        "listenId": listenId,
                        "wavBase64": wavBase64,
                        "durationMs": wavDurationMs,
                        "sampleRate": Int(self.targetSampleRate),
                        "bargeIn": config.bargeIn,
                        "ts": endTs
                    ])

                case .level(let lvl, let speaking, let paused):
                    self.emitEvent([
                        "type": "mic-level",
                        "appId": config.appId,
                        "listenId": listenId,
                        "level": lvl,
                        "speaking": speaking,
                        "paused": paused,
                        "ts": capturedTs
                    ])
                }
            }
        }
    }

    private func emitEvent(_ payload: [String: Any]) {
        onEvent?(payload)
    }

    private func stopEngineAndResetAutoListenLocked() {
        lock.lock()
        let activeEngine = self.engine
        let observer = self.configChangeObserver
        self.engine = nil
        self.configChangeObserver = nil
        self.autoListening = false
        self.autoListenId = nil
        self.autoListenConfig = nil
        self.vadProcessor?.reset()
        self.vadProcessor = nil
        lock.unlock()

        if let obs = observer {
            NotificationCenter.default.removeObserver(obs)
        }
        if let eng = activeEngine {
            eng.inputNode.removeTap(onBus: 0)
            eng.stop()
        }
    }

    private func stopEngineOnly() {
        lock.lock()
        let activeEngine = self.engine
        let observer = self.configChangeObserver
        self.engine = nil
        self.configChangeObserver = nil
        lock.unlock()

        if let obs = observer {
            NotificationCenter.default.removeObserver(obs)
        }
        if let eng = activeEngine {
            eng.inputNode.removeTap(onBus: 0)
            eng.stop()
        }
    }
}

// MARK: - Centralized Global Hotkeys (Carbon RegisterEventHotKey)

struct ParsedShortcut {
    let keyCode: UInt32
    let modifiers: UInt32
    let normalized: String
}

enum HotkeyParser {
    static func parse(_ shortcut: String) -> ParsedShortcut? {
        let tokens = shortcut
            .lowercased()
            .split(separator: "+")
            .map { $0.trimmingCharacters(in: .whitespaces) }
            .filter { !$0.isEmpty }
        guard !tokens.isEmpty else { return nil }

        var modifiers: UInt32 = 0
        var keyToken: String?

        for token in tokens {
            switch token {
            case "cmd", "command", "meta", "super", "cmdorctrl", "commandorcontrol":
                modifiers |= UInt32(cmdKey)
            case "shift":
                modifiers |= UInt32(shiftKey)
            case "opt", "option", "alt":
                modifiers |= UInt32(optionKey)
            case "ctrl", "control":
                modifiers |= UInt32(controlKey)
            default:
                if keyToken != nil { return nil }
                keyToken = token
            }
        }

        guard let key = keyToken, let code = keyCodeMap[key] else { return nil }
        return ParsedShortcut(keyCode: code, modifiers: modifiers, normalized: shortcut.lowercased())
    }

    private static let keyCodeMap: [String: UInt32] = [
        "a": UInt32(kVK_ANSI_A), "b": UInt32(kVK_ANSI_B), "c": UInt32(kVK_ANSI_C),
        "d": UInt32(kVK_ANSI_D), "e": UInt32(kVK_ANSI_E), "f": UInt32(kVK_ANSI_F),
        "g": UInt32(kVK_ANSI_G), "h": UInt32(kVK_ANSI_H), "i": UInt32(kVK_ANSI_I),
        "j": UInt32(kVK_ANSI_J), "k": UInt32(kVK_ANSI_K), "l": UInt32(kVK_ANSI_L),
        "m": UInt32(kVK_ANSI_M), "n": UInt32(kVK_ANSI_N), "o": UInt32(kVK_ANSI_O),
        "p": UInt32(kVK_ANSI_P), "q": UInt32(kVK_ANSI_Q), "r": UInt32(kVK_ANSI_R),
        "s": UInt32(kVK_ANSI_S), "t": UInt32(kVK_ANSI_T), "u": UInt32(kVK_ANSI_U),
        "v": UInt32(kVK_ANSI_V), "w": UInt32(kVK_ANSI_W), "x": UInt32(kVK_ANSI_X),
        "y": UInt32(kVK_ANSI_Y), "z": UInt32(kVK_ANSI_Z),
        "0": UInt32(kVK_ANSI_0), "1": UInt32(kVK_ANSI_1), "2": UInt32(kVK_ANSI_2),
        "3": UInt32(kVK_ANSI_3), "4": UInt32(kVK_ANSI_4), "5": UInt32(kVK_ANSI_5),
        "6": UInt32(kVK_ANSI_6), "7": UInt32(kVK_ANSI_7), "8": UInt32(kVK_ANSI_8),
        "9": UInt32(kVK_ANSI_9),
        "space": UInt32(kVK_Space),
        "return": UInt32(kVK_Return), "enter": UInt32(kVK_Return),
        "tab": UInt32(kVK_Tab),
        "escape": UInt32(kVK_Escape), "esc": UInt32(kVK_Escape),
        "delete": UInt32(kVK_Delete), "backspace": UInt32(kVK_Delete),
        "up": UInt32(kVK_UpArrow), "down": UInt32(kVK_DownArrow),
        "left": UInt32(kVK_LeftArrow), "right": UInt32(kVK_RightArrow),
        "-": UInt32(kVK_ANSI_Minus), "minus": UInt32(kVK_ANSI_Minus),
        "=": UInt32(kVK_ANSI_Equal), "equal": UInt32(kVK_ANSI_Equal),
        "[": UInt32(kVK_ANSI_LeftBracket), "]": UInt32(kVK_ANSI_RightBracket),
        ";": UInt32(kVK_ANSI_Semicolon), "'": UInt32(kVK_ANSI_Quote),
        ",": UInt32(kVK_ANSI_Comma), ".": UInt32(kVK_ANSI_Period),
        "/": UInt32(kVK_ANSI_Slash), "\\": UInt32(kVK_ANSI_Backslash),
        "`": UInt32(kVK_ANSI_Grave),
        "f1": UInt32(kVK_F1), "f2": UInt32(kVK_F2), "f3": UInt32(kVK_F3),
        "f4": UInt32(kVK_F4), "f5": UInt32(kVK_F5), "f6": UInt32(kVK_F6),
        "f7": UInt32(kVK_F7), "f8": UInt32(kVK_F8), "f9": UInt32(kVK_F9),
        "f10": UInt32(kVK_F10), "f11": UInt32(kVK_F11), "f12": UInt32(kVK_F12)
    ]
}

struct HotkeyBindingInput {
    let id: String
    let appId: String
    let shortcut: String
    let action: String
    let enabled: Bool
}

final class HelperHotkeyManager {
    private struct Entry {
        let id: String
        let appId: String
        let numericId: UInt32
        let shortcut: String
        let action: String
        let ref: EventHotKeyRef
    }

    private var entriesById: [String: Entry] = [:]
    private var entriesByNumeric: [UInt32: Entry] = [:]
    private var nextNumericId: UInt32 = 1
    private var eventHandlerRef: EventHandlerRef?
    private let signature: OSType = 0x44534848 // 'DSHH'
    var onTrigger: ((String, String, String, String) -> Void)? // (bindingId, appId, action, shortcut)

    init() {
        installHandler()
    }

    deinit {
        unregisterAll()
        if let handler = eventHandlerRef {
            RemoveEventHandler(handler)
        }
    }

    private func installHandler() {
        var eventType = EventTypeSpec(eventClass: OSType(kEventClassKeyboard), eventKind: UInt32(kEventHotKeyPressed))
        let selfPtr = Unmanaged.passUnretained(self).toOpaque()
        InstallEventHandler(
            GetApplicationEventTarget(),
            { (_, event, userData) -> OSStatus in
                guard let userData = userData, let event = event else { return noErr }
                let manager = Unmanaged<HelperHotkeyManager>.fromOpaque(userData).takeUnretainedValue()
                var hotKeyID = EventHotKeyID()
                let status = GetEventParameter(
                    event,
                    EventParamName(kEventParamDirectObject),
                    EventParamType(typeEventHotKeyID),
                    nil,
                    MemoryLayout<EventHotKeyID>.size,
                    nil,
                    &hotKeyID
                )
                if status == noErr {
                    manager.handleHotKey(numericId: hotKeyID.id)
                }
                return noErr
            },
            1,
            &eventType,
            selfPtr,
            &eventHandlerRef
        )
    }

    private func handleHotKey(numericId: UInt32) {
        guard let entry = entriesByNumeric[numericId] else { return }
        onTrigger?(entry.id, entry.appId, entry.action, entry.shortcut)
    }

    /// Must be called on the main thread.
    func sync(bindings: [HotkeyBindingInput]) -> (registered: [[String: Any]], conflicts: [[String: Any]]) {
        unregisterAll()

        var registered: [[String: Any]] = []
        var conflicts: [[String: Any]] = []
        var claimedCombos: [String: String] = [:]

        for b in bindings {
            guard b.enabled else { continue }
            guard let parsed = HotkeyParser.parse(b.shortcut) else {
                conflicts.append([
                    "id": b.id,
                    "shortcut": b.shortcut,
                    "error": "Invalid shortcut syntax: '\(b.shortcut)'"
                ])
                continue
            }

            let comboKey = "\(parsed.modifiers):\(parsed.keyCode)"
            if let existingId = claimedCombos[comboKey] {
                conflicts.append([
                    "id": b.id,
                    "shortcut": b.shortcut,
                    "error": "Shortcut conflicts with binding '\(existingId)'"
                ])
                continue
            }

            let numericId = nextNumericId
            nextNumericId += 1
            var hotKeyRef: EventHotKeyRef?
            let hotKeyID = EventHotKeyID(signature: signature, id: numericId)
            let status = RegisterEventHotKey(
                parsed.keyCode,
                parsed.modifiers,
                hotKeyID,
                GetApplicationEventTarget(),
                0,
                &hotKeyRef
            )
            guard status == noErr, let ref = hotKeyRef else {
                conflicts.append([
                    "id": b.id,
                    "shortcut": b.shortcut,
                    "error": "RegisterEventHotKey failed with OSStatus \(status)"
                ])
                continue
            }

            let entry = Entry(
                id: b.id,
                appId: b.appId,
                numericId: numericId,
                shortcut: parsed.normalized,
                action: b.action,
                ref: ref
            )
            entriesById[b.id] = entry
            entriesByNumeric[numericId] = entry
            claimedCombos[comboKey] = b.id

            registered.append([
                "id": b.id,
                "appId": b.appId,
                "shortcut": parsed.normalized,
                "action": b.action
            ])
        }

        return (registered, conflicts)
    }

    /// Must be called on the main thread.
    func listDescriptors() -> [[String: Any]] {
        return entriesById.values
            .sorted { $0.id < $1.id }
            .map { [
                "id": $0.id,
                "appId": $0.appId,
                "shortcut": $0.shortcut,
                "action": $0.action
            ] }
    }

    func unregisterAll() {
        for (_, entry) in entriesById {
            UnregisterEventHotKey(entry.ref)
        }
        entriesById.removeAll()
        entriesByNumeric.removeAll()
    }
}

// MARK: - Permissions, Screen Capture, Clipboard & Selection Collectors

struct EncodedImageResult {
    let dataUrl: String
    let mimeType: String
    let width: Int
    let height: Int
    let byteLength: Int
    let pngData: Data
}

enum ImageCaptureHelper {
    /// Crop a view-local AppKit (bottom-left origin) selection rect from a display's top-left CGImage.
    static func cropDisplayCGImage(
        _ cgImage: CGImage,
        viewSelectionRect: NSRect,
        viewBoundsSize: NSSize
    ) -> CGImage? {
        guard viewBoundsSize.width > 0, viewBoundsSize.height > 0,
              viewSelectionRect.width > 0, viewSelectionRect.height > 0,
              cgImage.width > 0, cgImage.height > 0 else {
            return nil
        }
        let scaleX = CGFloat(cgImage.width) / viewBoundsSize.width
        let scaleY = CGFloat(cgImage.height) / viewBoundsSize.height
        let localTopLeftX = max(0, min(viewBoundsSize.width, viewSelectionRect.origin.x))
        let localTopLeftY = max(0, min(viewBoundsSize.height, viewBoundsSize.height - viewSelectionRect.maxY))

        let cropX = max(0, min(cgImage.width - 1, Int(round(localTopLeftX * scaleX))))
        let cropY = max(0, min(cgImage.height - 1, Int(round(localTopLeftY * scaleY))))
        let cropW = max(1, min(cgImage.width - cropX, Int(round(viewSelectionRect.width * scaleX))))
        let cropH = max(1, min(cgImage.height - cropY, Int(round(viewSelectionRect.height * scaleY))))
        return cgImage.cropping(to: CGRect(x: cropX, y: cropY, width: cropW, height: cropH))
    }

    static func encodeCGImageToPNG(_ cgImage: CGImage, maxDimension: Int = 1920) -> EncodedImageResult? {
        let clampedMax = max(64, min(8192, maxDimension))
        let srcW = cgImage.width
        let srcH = cgImage.height
        guard srcW > 0, srcH > 0 else { return nil }

        let finalImage: CGImage
        let finalW: Int
        let finalH: Int

        if max(srcW, srcH) > clampedMax {
            let scale = Double(clampedMax) / Double(max(srcW, srcH))
            finalW = max(1, Int(round(Double(srcW) * scale)))
            finalH = max(1, Int(round(Double(srcH) * scale)))
            let colorSpace = CGColorSpace(name: CGColorSpace.sRGB) ?? CGColorSpaceCreateDeviceRGB()
            guard let ctx = CGContext(
                data: nil,
                width: finalW,
                height: finalH,
                bitsPerComponent: 8,
                bytesPerRow: 0,
                space: colorSpace,
                bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue
            ) else {
                return nil
            }
            ctx.interpolationQuality = .high
            ctx.draw(cgImage, in: CGRect(x: 0, y: 0, width: finalW, height: finalH))
            guard let resized = ctx.makeImage() else { return nil }
            finalImage = resized
        } else {
            finalImage = cgImage
            finalW = srcW
            finalH = srcH
        }

        let mutableData = NSMutableData()
        guard let dest = CGImageDestinationCreateWithData(
            mutableData as CFMutableData,
            UTType.png.identifier as CFString,
            1,
            nil
        ) else {
            return nil
        }
        CGImageDestinationAddImage(dest, finalImage, nil)
        guard CGImageDestinationFinalize(dest) else { return nil }

        let pngData = mutableData as Data
        return EncodedImageResult(
            dataUrl: "data:image/png;base64,\(pngData.base64EncodedString())",
            mimeType: "image/png",
            width: finalW,
            height: finalH,
            byteLength: pngData.count,
            pngData: pngData
        )
    }

    static func encodeImageDataToPNG(
        _ data: Data,
        maxDimension: Int = 1920,
        preserveIfAlreadyPNG: Bool = false
    ) -> EncodedImageResult? {
        guard !data.isEmpty,
              let src = CGImageSourceCreateWithData(data as CFData, nil),
              let cgImage = CGImageSourceCreateImageAtIndex(src, 0, nil) else {
            return nil
        }
        let clampedMax = max(64, min(8192, maxDimension))
        if preserveIfAlreadyPNG && max(cgImage.width, cgImage.height) <= clampedMax {
            return EncodedImageResult(
                dataUrl: "data:image/png;base64,\(data.base64EncodedString())",
                mimeType: "image/png",
                width: cgImage.width,
                height: cgImage.height,
                byteLength: data.count,
                pngData: data
            )
        }
        return encodeCGImageToPNG(cgImage, maxDimension: clampedMax)
    }
}

enum PermissionSettingsHelper {
    static func url(for permission: String) -> URL? {
        let normalized = permission.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        let urlString: String
        switch normalized {
        case "microphone":
            urlString = "x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone"
        case "system-audio":
            urlString = "x-apple.systempreferences:com.apple.preference.security?Privacy_AudioCapture"
        case "screen-recording":
            urlString = "x-apple.systempreferences:com.apple.preference.security?Privacy_ScreenCapture"
        case "accessibility":
            urlString = "x-apple.systempreferences:com.apple.preference.security?Privacy_Accessibility"
        default:
            return nil
        }
        return URL(string: urlString)
    }

    static func openPane(permission: String) -> (status: Int, body: [String: Any]) {
        let normalized = permission.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        guard let targetUrl = url(for: normalized) else {
            return (400, [
                "ok": false,
                "error": "Invalid permission '\(permission)'. Expected microphone, system-audio, screen-recording, or accessibility."
            ])
        }
        let opened = runOnMainSync {
            NSWorkspace.shared.open(targetUrl)
        }
        if !opened {
            return (500, [
                "ok": false,
                "permission": normalized,
                "error": "Failed to open System Settings privacy pane."
            ])
        }
        return (200, [
            "ok": true,
            "permission": normalized
        ])
    }
}

// MARK: - Native Freeze-Frame Multi-Display Region Capture Overlay

struct DisplayFreezeSnapshot {
    let displayIndex: Int
    let frame: NSRect
    let scaleFactor: CGFloat
    let cgImage: CGImage
}

struct RegionOverlaySelection {
    let snapshot: DisplayFreezeSnapshot
    let viewSelectionRect: NSRect
}

final class RegionOverlayPanel: NSPanel {
    override var canBecomeKey: Bool { true }
    override var canBecomeMain: Bool { false }

    override func constrainFrameRect(_ frameRect: NSRect, to screen: NSScreen?) -> NSRect {
        return frameRect
    }
}

final class RegionOverlayView: NSView {
    let snapshot: DisplayFreezeSnapshot
    var onSelectionStart: (() -> Void)?
    var onSelectionComplete: ((RegionOverlaySelection) -> Void)?
    var onCancel: (() -> Void)?

    private var dragStart: NSPoint? = nil
    private var selectionRect: NSRect? = nil

    private static let scrimColor = NSColor(srgbRed: 0.0, green: 0.0, blue: 0.0, alpha: 0.35)
    private static let borderColor = NSColor(srgbRed: 0x41 / 255.0, green: 0x76 / 255.0, blue: 0xE6 / 255.0, alpha: 1.0)
    private static let pillBgColor = NSColor(srgbRed: 0.08, green: 0.09, blue: 0.12, alpha: 0.88)
    private static let pillStrokeColor = NSColor(srgbRed: 1.0, green: 1.0, blue: 1.0, alpha: 0.18)

    init(frame: NSRect, snapshot: DisplayFreezeSnapshot) {
        self.snapshot = snapshot
        super.init(frame: frame)
    }

    required init?(coder: NSCoder) {
        fatalError("init(coder:) has not been implemented")
    }

    override var acceptsFirstResponder: Bool { true }

    override func acceptsFirstMouse(for event: NSEvent?) -> Bool {
        return true
    }

    override func resetCursorRects() {
        super.resetCursorRects()
        addCursorRect(bounds, cursor: .crosshair)
    }

    func clearSelection() {
        dragStart = nil
        selectionRect = nil
        needsDisplay = true
    }

    private func clampPoint(_ pt: NSPoint) -> NSPoint {
        return NSPoint(
            x: max(bounds.minX, min(bounds.maxX, pt.x)),
            y: max(bounds.minY, min(bounds.maxY, pt.y))
        )
    }

    private func normalizedRect(from a: NSPoint, to b: NSPoint) -> NSRect {
        let minX = min(a.x, b.x)
        let minY = min(a.y, b.y)
        let maxX = max(a.x, b.x)
        let maxY = max(a.y, b.y)
        return NSRect(x: minX, y: minY, width: maxX - minX, height: maxY - minY)
    }

    override func mouseDown(with event: NSEvent) {
        let pt = clampPoint(convert(event.locationInWindow, from: nil))
        dragStart = pt
        selectionRect = NSRect(origin: pt, size: .zero)
        onSelectionStart?()
        needsDisplay = true
    }

    override func mouseDragged(with event: NSEvent) {
        guard let start = dragStart else { return }
        let cur = clampPoint(convert(event.locationInWindow, from: nil))
        selectionRect = normalizedRect(from: start, to: cur)
        needsDisplay = true
    }

    override func mouseUp(with event: NSEvent) {
        guard let start = dragStart else { return }
        let cur = clampPoint(convert(event.locationInWindow, from: nil))
        let rawRect = normalizedRect(from: start, to: cur)
        dragStart = nil

        if rawRect.width >= 6.0 && rawRect.height >= 6.0 {
            let x1 = max(bounds.minX, floor(rawRect.minX))
            let y1 = max(bounds.minY, floor(rawRect.minY))
            let x2 = min(bounds.maxX, ceil(rawRect.maxX))
            let y2 = min(bounds.maxY, ceil(rawRect.maxY))
            let snapped = NSRect(x: x1, y: y1, width: max(1.0, x2 - x1), height: max(1.0, y2 - y1))
            selectionRect = snapped
            needsDisplay = true
            onSelectionComplete?(RegionOverlaySelection(snapshot: snapshot, viewSelectionRect: snapped))
        } else {
            selectionRect = nil
            needsDisplay = true
        }
    }

    override func rightMouseDown(with event: NSEvent) {
        onCancel?()
    }

    override func keyDown(with event: NSEvent) {
        if event.keyCode == 53 { // Escape
            onCancel?()
            return
        }
        super.keyDown(with: event)
    }

    override func draw(_ dirtyRect: NSRect) {
        guard let ctx = NSGraphicsContext.current?.cgContext else { return }

        // 1. Frozen desktop image
        ctx.saveGState()
        ctx.interpolationQuality = .none
        ctx.draw(snapshot.cgImage, in: bounds)
        ctx.restoreGState()

        // 2. 35% dark scrim mask (cut out selection rectangle via even-odd fill)
        ctx.saveGState()
        ctx.setFillColor(Self.scrimColor.cgColor)
        if let sel = selectionRect, sel.width >= 1.0 && sel.height >= 1.0 {
            let maskPath = CGMutablePath()
            maskPath.addRect(bounds)
            maskPath.addRect(sel)
            ctx.addPath(maskPath)
            ctx.fillPath(using: .evenOdd)

            // 3. Crisp 1.5pt #4176E6 selection border
            ctx.setStrokeColor(Self.borderColor.cgColor)
            ctx.setLineWidth(1.5)
            ctx.stroke(sel.insetBy(dx: 0.75, dy: 0.75))

            // 4. Subtle floating dimension pill (W × H px, tabular-nums)
            let scaleX = bounds.width > 0 ? CGFloat(snapshot.cgImage.width) / bounds.width : snapshot.scaleFactor
            let scaleY = bounds.height > 0 ? CGFloat(snapshot.cgImage.height) / bounds.height : snapshot.scaleFactor
            let pxW = max(1, Int(round(sel.width * scaleX)))
            let pxH = max(1, Int(round(sel.height * scaleY)))
            let label = "\(pxW) × \(pxH) px"

            let attrs: [NSAttributedString.Key: Any] = [
                .font: NSFont.monospacedDigitSystemFont(ofSize: 12.0, weight: .medium),
                .foregroundColor: NSColor.white
            ]
            let attrStr = NSAttributedString(string: label, attributes: attrs)
            let textSize = attrStr.size()
            let padX: CGFloat = 9.0
            let padY: CGFloat = 4.0
            let pillW = ceil(textSize.width) + padX * 2.0
            let pillH = ceil(textSize.height) + padY * 2.0

            var pillX = sel.minX
            if pillX + pillW > bounds.maxX - 8.0 {
                pillX = max(bounds.minX + 8.0, bounds.maxX - pillW - 8.0)
            }
            var pillY = sel.maxY + 8.0
            if pillY + pillH > bounds.maxY - 8.0 {
                let belowY = sel.minY - pillH - 8.0
                if belowY >= bounds.minY + 8.0 {
                    pillY = belowY
                } else {
                    pillY = max(bounds.minY + 8.0, sel.maxY - pillH - 8.0)
                }
            }

            let pillRect = NSRect(x: pillX, y: pillY, width: pillW, height: pillH)
            let pillPath = CGPath(roundedRect: pillRect, cornerWidth: 6.0, cornerHeight: 6.0, transform: nil)
            ctx.setFillColor(Self.pillBgColor.cgColor)
            ctx.addPath(pillPath)
            ctx.fillPath()
            ctx.setStrokeColor(Self.pillStrokeColor.cgColor)
            ctx.setLineWidth(1.0)
            ctx.addPath(pillPath)
            ctx.strokePath()

            let textOrigin = NSPoint(
                x: pillRect.minX + padX,
                y: pillRect.minY + (pillH - textSize.height) / 2.0
            )
            attrStr.draw(at: textOrigin)
        } else {
            ctx.fill(bounds)
        }
        ctx.restoreGState()
    }
}

final class RegionCaptureOverlaySession {
    private var panels: [RegionOverlayPanel] = []
    private var views: [RegionOverlayView] = []
    private var localEventMonitor: Any? = nil
    private var globalEventMonitor: Any? = nil
    private var finished = false
    private let completion: (RegionOverlaySelection?) -> Void

    init(snapshots: [DisplayFreezeSnapshot], completion: @escaping (RegionOverlaySelection?) -> Void) {
        self.completion = completion
        present(snapshots: snapshots)
    }

    private func present(snapshots: [DisplayFreezeSnapshot]) {
        NSCursor.crosshair.push()

        var createdViews: [RegionOverlayView] = []
        var panelUnderMouse: RegionOverlayPanel? = nil
        let mouseLoc = NSEvent.mouseLocation

        for snap in snapshots {
            let panel = RegionOverlayPanel(
                contentRect: snap.frame,
                styleMask: [.borderless, .nonactivatingPanel],
                backing: .buffered,
                defer: false
            )
            panel.level = .screenSaver
            panel.collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary, .stationary, .ignoresCycle]
            panel.isOpaque = true
            panel.hasShadow = false
            panel.hidesOnDeactivate = false
            panel.backgroundColor = .black
            panel.ignoresMouseEvents = false
            panel.acceptsMouseMovedEvents = true
            panel.isReleasedWhenClosed = false

            let overlayView = RegionOverlayView(
                frame: NSRect(origin: .zero, size: snap.frame.size),
                snapshot: snap
            )
            overlayView.autoresizingMask = [.width, .height]
            overlayView.onSelectionStart = { [weak self, weak overlayView] in
                guard let self = self else { return }
                for v in self.views where v !== overlayView {
                    v.clearSelection()
                }
            }
            overlayView.onSelectionComplete = { [weak self] selection in
                self?.finish(with: selection)
            }
            overlayView.onCancel = { [weak self] in
                self?.finish(with: nil)
            }

            panel.contentView = overlayView
            panel.setFrame(snap.frame, display: true)
            panel.invalidateCursorRects(for: overlayView)
            panels.append(panel)
            createdViews.append(overlayView)

            if NSMouseInRect(mouseLoc, snap.frame, false) {
                panelUnderMouse = panel
            }
        }
        self.views = createdViews

        for panel in panels {
            panel.orderFrontRegardless()
        }
        if let targetPanel = panelUnderMouse ?? panels.first {
            targetPanel.makeKeyAndOrderFront(nil)
            if let content = targetPanel.contentView {
                targetPanel.makeFirstResponder(content)
            }
        }

        localEventMonitor = NSEvent.addLocalMonitorForEvents(matching: [.keyDown, .rightMouseDown]) { [weak self] event in
            if event.type == .rightMouseDown {
                self?.finish(with: nil)
                return nil
            }
            if event.type == .keyDown && event.keyCode == 53 {
                self?.finish(with: nil)
                return nil
            }
            return event
        }

        globalEventMonitor = NSEvent.addGlobalMonitorForEvents(matching: [.keyDown]) { [weak self] event in
            if event.keyCode == 53 {
                DispatchQueue.main.async {
                    self?.finish(with: nil)
                }
            }
        }
    }

    func cancel() {
        finish(with: nil)
    }

    private func finish(with selection: RegionOverlaySelection?) {
        guard !finished else { return }
        finished = true

        if let lm = localEventMonitor {
            NSEvent.removeMonitor(lm)
            localEventMonitor = nil
        }
        if let gm = globalEventMonitor {
            NSEvent.removeMonitor(gm)
            globalEventMonitor = nil
        }
        for panel in panels {
            panel.orderOut(nil)
            panel.contentView = nil
        }
        panels.removeAll()
        views.removeAll()
        NSCursor.pop()

        completion(selection)
    }
}

enum ScreenCaptureCollector {
    private static let overlayLock = NSLock()
    private static var activeOverlaySession: RegionCaptureOverlaySession? = nil

    private static func runScreencapture(arguments: [String], timeoutSeconds: TimeInterval) -> (terminated: Bool, exitCode: Int32, errorMessage: String?) {
        let proc = Process()
        proc.executableURL = URL(fileURLWithPath: "/usr/sbin/screencapture")
        proc.arguments = arguments

        let stderrPipe = Pipe()
        proc.standardError = stderrPipe
        proc.standardOutput = FileHandle.nullDevice

        let sem = DispatchSemaphore(value: 0)
        proc.terminationHandler = { _ in
            sem.signal()
        }

        do {
            try proc.run()
        } catch {
            return (false, -1, "Failed to launch screencapture: \(error.localizedDescription)")
        }

        let waitResult = sem.wait(timeout: .now() + timeoutSeconds)
        if waitResult == .timedOut {
            proc.terminate()
            _ = sem.wait(timeout: .now() + 2.0)
            return (false, -1, "Screen capture timed out.")
        }

        let errData = stderrPipe.fileHandleForReading.readDataToEndOfFile()
        let errStr = String(data: errData, encoding: .utf8)?.trimmingCharacters(in: .whitespacesAndNewlines)
        return (true, proc.terminationStatus, (errStr?.isEmpty == false) ? errStr : nil)
    }

    private static func writeOptionalOutputPNG(_ pngData: Data, outputPath rawPath: String?) -> String? {
        guard let raw = rawPath?.trimmingCharacters(in: .whitespacesAndNewlines), !raw.isEmpty else {
            return nil
        }
        let resolved = expandTilde(raw)
        let url = URL(fileURLWithPath: resolved)
        do {
            try FileManager.default.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
            try pngData.write(to: url, options: .atomic)
            return url.path
        } catch {
            return nil
        }
    }

    private static func captureAllDisplayFreezeFrames() -> (snapshots: [DisplayFreezeSnapshot], primaryMaxY: CGFloat) {
        struct DisplaySpec {
            let displayIndex: Int
            let frame: NSRect
            let scaleFactor: CGFloat
        }

        let (specs, primaryMaxY): ([DisplaySpec], CGFloat) = runOnMainSync {
            let screens = NSScreen.screens
            let pMaxY = ScreenCoordinateConverter.livePrimaryScreenMaxY()
            let list = screens.map { scr in
                DisplaySpec(
                    displayIndex: activeDisplayIndex(for: scr),
                    frame: scr.frame,
                    scaleFactor: scr.backingScaleFactor
                )
            }
            return (list, pMaxY)
        }

        guard !specs.isEmpty else { return ([], primaryMaxY) }

        let group = DispatchGroup()
        let collectLock = NSLock()
        var results: [Int: DisplayFreezeSnapshot] = [:]
        let parallelQueue = DispatchQueue(label: "com.deepseek.dsh.helper.freeze-capture", qos: .userInteractive, attributes: .concurrent)

        for (idx, spec) in specs.enumerated() {
            group.enter()
            parallelQueue.async {
                defer { group.leave() }
                let tmpUrl = FileManager.default.temporaryDirectory
                    .appendingPathComponent("dsh-helper-freeze-\(spec.displayIndex)-\(UUID().uuidString).png")
                defer { try? FileManager.default.removeItem(at: tmpUrl) }

                let res = runScreencapture(
                    arguments: ["-x", "-t", "png", "-D", "\(spec.displayIndex)", tmpUrl.path],
                    timeoutSeconds: 10.0
                )
                guard res.terminated, res.exitCode == 0,
                      let data = try? Data(contentsOf: tmpUrl), !data.isEmpty,
                      let src = CGImageSourceCreateWithData(data as CFData, nil),
                      let cgImg = CGImageSourceCreateImageAtIndex(src, 0, nil) else {
                    return
                }
                let snap = DisplayFreezeSnapshot(
                    displayIndex: spec.displayIndex,
                    frame: spec.frame,
                    scaleFactor: spec.scaleFactor,
                    cgImage: cgImg
                )
                collectLock.lock()
                results[idx] = snap
                collectLock.unlock()
            }
        }

        _ = group.wait(timeout: .now() + 12.0)
        var ordered: [DisplayFreezeSnapshot] = []
        for idx in 0..<specs.count {
            if let snap = results[idx] {
                ordered.append(snap)
            }
        }
        return (ordered, primaryMaxY)
    }

    private static func captureRegionFallback(
        maxDim: Int,
        outputPath: String?
    ) -> (status: Int, body: [String: Any]) {
        let tmpUrl = FileManager.default.temporaryDirectory
            .appendingPathComponent("dsh-helper-capture-\(UUID().uuidString).png")
        defer { try? FileManager.default.removeItem(at: tmpUrl) }

        let result = runScreencapture(
            arguments: ["-i", "-x", "-t", "png", tmpUrl.path],
            timeoutSeconds: 60.0
        )
        guard result.terminated else {
            return (408, ["ok": false, "error": result.errorMessage ?? "Region capture timed out."])
        }
        guard result.exitCode == 0 else {
            return (500, [
                "ok": false,
                "error": result.errorMessage ?? "Region capture failed with exit code \(result.exitCode)."
            ])
        }
        guard FileManager.default.fileExists(atPath: tmpUrl.path),
              let rawData = try? Data(contentsOf: tmpUrl), !rawData.isEmpty else {
            return (200, ["ok": true, "cancelled": true])
        }
        guard let encoded = ImageCaptureHelper.encodeImageDataToPNG(
            rawData,
            maxDimension: maxDim,
            preserveIfAlreadyPNG: true
        ) else {
            return (500, ["ok": false, "error": "Failed to decode or encode captured screenshot."])
        }
        var resp: [String: Any] = [
            "ok": true,
            "cancelled": false,
            "dataUrl": encoded.dataUrl,
            "mimeType": encoded.mimeType,
            "width": encoded.width,
            "height": encoded.height,
            "byteLength": encoded.byteLength
        ]
        if let writtenPath = writeOptionalOutputPNG(encoded.pngData, outputPath: outputPath) {
            resp["path"] = writtenPath
        }
        return (200, resp)
    }

    static func capture(params: [String: Any]) -> (status: Int, body: [String: Any]) {
        let mode = (params["mode"] as? String)?.trimmingCharacters(in: .whitespacesAndNewlines).lowercased() ?? "screen"
        guard mode == "screen" || mode == "region" else {
            return (400, [
                "ok": false,
                "error": "Invalid mode '\(mode)'. Expected 'screen' or 'region'."
            ])
        }

        guard CGPreflightScreenCaptureAccess() else {
            return (403, [
                "ok": false,
                "code": "PERMISSION_DENIED",
                "permission": "screen-recording",
                "error": "Screen Recording permission is required."
            ])
        }

        let maxDim = Int(numberValue(params["maxDimension"]) ?? 1920)
        let outputPath = params["outputPath"] as? String

        if mode == "screen" {
            let tmpUrl = FileManager.default.temporaryDirectory
                .appendingPathComponent("dsh-helper-capture-\(UUID().uuidString).png")
            defer { try? FileManager.default.removeItem(at: tmpUrl) }

            let (displayIndex, screenFrame, scaleFactor, primaryMaxY): (Int, NSRect, CGFloat, CGFloat) = runOnMainSync {
                let scr = screenContainingMouse() ?? NSScreen.main ?? NSScreen.screens.first
                let idx = activeDisplayIndex(for: scr)
                let frm = scr?.frame ?? NSRect(x: 0, y: 0, width: 1440, height: 900)
                let scale = scr?.backingScaleFactor ?? 2.0
                let pMaxY = ScreenCoordinateConverter.livePrimaryScreenMaxY()
                return (idx, frm, scale, pMaxY)
            }

            let result = runScreencapture(
                arguments: ["-x", "-t", "png", "-D", "\(displayIndex)", tmpUrl.path],
                timeoutSeconds: 15.0
            )
            guard result.terminated else {
                return (408, ["ok": false, "error": result.errorMessage ?? "Screen capture timed out."])
            }
            guard result.exitCode == 0 else {
                return (500, [
                    "ok": false,
                    "error": result.errorMessage ?? "Screen capture failed with exit code \(result.exitCode)."
                ])
            }
            guard let rawData = try? Data(contentsOf: tmpUrl), !rawData.isEmpty else {
                return (500, ["ok": false, "error": "Captured screenshot file is empty or missing."])
            }
            guard let encoded = ImageCaptureHelper.encodeImageDataToPNG(
                rawData,
                maxDimension: maxDim,
                preserveIfAlreadyPNG: true
            ) else {
                return (500, ["ok": false, "error": "Failed to decode or encode captured screenshot."])
            }

            let regionInfo = ScreenCoordinateConverter.regionInfo(
                cocoaSelectionRect: screenFrame,
                screenCocoaFrame: screenFrame,
                scaleFactor: scaleFactor,
                primaryMaxY: primaryMaxY
            )
            var resp: [String: Any] = [
                "ok": true,
                "cancelled": false,
                "dataUrl": encoded.dataUrl,
                "mimeType": encoded.mimeType,
                "width": encoded.width,
                "height": encoded.height,
                "byteLength": encoded.byteLength,
                "region": regionInfo.toDict()
            ]
            if let writtenPath = writeOptionalOutputPNG(encoded.pngData, outputPath: outputPath) {
                resp["path"] = writtenPath
            }
            return (200, resp)
        }

        // mode == "region": native freeze-frame multi-display selection overlay
        let (snapshots, primaryMaxY) = captureAllDisplayFreezeFrames()
        guard !snapshots.isEmpty else {
            // Fallback ONLY if freeze-frame capture fails
            return captureRegionFallback(maxDim: maxDim, outputPath: outputPath)
        }

        // Cancel any lingering previous overlay session before opening a new one
        overlayLock.lock()
        let prevSession = activeOverlaySession
        activeOverlaySession = nil
        overlayLock.unlock()
        if let prev = prevSession {
            DispatchQueue.main.async {
                prev.cancel()
            }
        }

        let sem = DispatchSemaphore(value: 0)
        var pickedSelection: RegionOverlaySelection? = nil
        var createdSession: RegionCaptureOverlaySession? = nil

        DispatchQueue.main.async {
            let session = RegionCaptureOverlaySession(snapshots: snapshots) { sel in
                pickedSelection = sel
                overlayLock.lock()
                if activeOverlaySession === createdSession {
                    activeOverlaySession = nil
                }
                overlayLock.unlock()
                sem.signal()
            }
            createdSession = session
            overlayLock.lock()
            activeOverlaySession = session
            overlayLock.unlock()
        }

        let waitResult = sem.wait(timeout: .now() + 180.0)
        if waitResult == .timedOut {
            DispatchQueue.main.async {
                createdSession?.cancel()
            }
            return (408, ["ok": false, "error": "Region capture timed out."])
        }

        guard let selection = pickedSelection else {
            return (200, ["ok": true, "cancelled": true])
        }

        guard let cropped = ImageCaptureHelper.cropDisplayCGImage(
            selection.snapshot.cgImage,
            viewSelectionRect: selection.viewSelectionRect,
            viewBoundsSize: selection.snapshot.frame.size
        ) else {
            return (500, ["ok": false, "error": "Failed to crop captured region."])
        }

        let effectiveMaxDim = (outputPath != nil && params["maxDimension"] == nil) ? 8192 : maxDim
        guard let encoded = ImageCaptureHelper.encodeCGImageToPNG(cropped, maxDimension: effectiveMaxDim) else {
            return (500, ["ok": false, "error": "Failed to encode cropped region as PNG."])
        }

        let globalCocoaRect = NSRect(
            x: selection.snapshot.frame.origin.x + selection.viewSelectionRect.origin.x,
            y: selection.snapshot.frame.origin.y + selection.viewSelectionRect.origin.y,
            width: selection.viewSelectionRect.size.width,
            height: selection.viewSelectionRect.size.height
        )
        let regionInfo = ScreenCoordinateConverter.regionInfo(
            cocoaSelectionRect: globalCocoaRect,
            screenCocoaFrame: selection.snapshot.frame,
            scaleFactor: selection.snapshot.scaleFactor,
            primaryMaxY: primaryMaxY
        )

        var resp: [String: Any] = [
            "ok": true,
            "cancelled": false,
            "dataUrl": encoded.dataUrl,
            "mimeType": encoded.mimeType,
            "width": encoded.width,
            "height": encoded.height,
            "byteLength": encoded.byteLength,
            "region": regionInfo.toDict()
        ]
        if let writtenPath = writeOptionalOutputPNG(encoded.pngData, outputPath: outputPath) {
            resp["path"] = writtenPath
        }
        return (200, resp)
    }
}

// MARK: - Native Apple Vision OCR (VNRecognizeTextRequest)

enum AppleVisionOcrEngine {
    private static let ocrQueue = DispatchQueue(
        label: "com.deepseek.dsh.helper.apple-vision-ocr",
        qos: .userInitiated,
        attributes: .concurrent
    )

    private struct LineItem {
        let text: String
        let confidence: Double
        let x: Double
        let y: Double
        let w: Double
        let h: Double
        var midY: Double { y + h * 0.5 }
    }

    private static func decodeImage(params: [String: Any]) -> (cgImage: CGImage?, orientation: CGImagePropertyOrientation, status: Int, error: String?) {
        var imageData: Data? = nil

        if let rawPath = params["filePath"] as? String, !rawPath.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
            let path = expandTilde(rawPath.trimmingCharacters(in: .whitespacesAndNewlines))
            guard FileManager.default.fileExists(atPath: path) else {
                return (nil, .up, 404, "Image file not found: \(path)")
            }
            guard let data = try? Data(contentsOf: URL(fileURLWithPath: path)), !data.isEmpty else {
                return (nil, .up, 400, "Failed to read image file: \(path)")
            }
            imageData = data
        } else if let rawDataUrl = params["dataUrl"] as? String, !rawDataUrl.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
            let trimmed = rawDataUrl.trimmingCharacters(in: .whitespacesAndNewlines)
            let b64Part: String
            if trimmed.lowercased().hasPrefix("data:"), let commaIdx = trimmed.firstIndex(of: ",") {
                b64Part = String(trimmed[trimmed.index(after: commaIdx)...])
            } else {
                b64Part = trimmed
            }
            guard let decoded = Data(base64Encoded: b64Part, options: .ignoreUnknownCharacters), !decoded.isEmpty else {
                return (nil, .up, 400, "Invalid base64 data in dataUrl")
            }
            imageData = decoded
        } else if let rawB64 = params["base64"] as? String, !rawB64.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
            let trimmed = rawB64.trimmingCharacters(in: .whitespacesAndNewlines)
            let b64Part: String
            if trimmed.lowercased().hasPrefix("data:"), let commaIdx = trimmed.firstIndex(of: ",") {
                b64Part = String(trimmed[trimmed.index(after: commaIdx)...])
            } else {
                b64Part = trimmed
            }
            guard let decoded = Data(base64Encoded: b64Part, options: .ignoreUnknownCharacters), !decoded.isEmpty else {
                return (nil, .up, 400, "Invalid base64 image data")
            }
            imageData = decoded
        } else {
            return (nil, .up, 400, "filePath, base64, or dataUrl is required")
        }

        guard let data = imageData,
              let src = CGImageSourceCreateWithData(data as CFData, nil),
              let cgImage = CGImageSourceCreateImageAtIndex(src, 0, nil) else {
            return (nil, .up, 400, "Unsupported or corrupted image data")
        }

        var orientation: CGImagePropertyOrientation = .up
        if let props = CGImageSourceCopyPropertiesAtIndex(src, 0, nil) as? [CFString: Any],
           let rawOri = props[kCGImagePropertyOrientation] as? UInt32,
           let parsedOri = CGImagePropertyOrientation(rawValue: rawOri) {
            orientation = parsedOri
        }

        return (cgImage, orientation, 200, nil)
    }

    static func recognize(params: [String: Any]) -> (status: Int, body: [String: Any]) {
        let decoded = decodeImage(params: params)
        guard let cgImage = decoded.cgImage else {
            return (decoded.status, ["ok": false, "error": decoded.error ?? "Failed to load image"])
        }

        let languages = (params["languages"] as? [String])?.map {
            $0.trimmingCharacters(in: .whitespacesAndNewlines)
        }.filter { !$0.isEmpty }
        let levelStr = (params["recognitionLevel"] as? String)?.trimmingCharacters(in: .whitespacesAndNewlines).lowercased() ?? "accurate"
        let usesCorrection = (params["usesLanguageCorrection"] as? Bool) ?? true

        return recognizeCGImage(
            cgImage,
            orientation: decoded.orientation,
            languages: languages,
            recognitionLevel: levelStr,
            usesLanguageCorrection: usesCorrection
        )
    }

    static func recognizeCGImage(
        _ cgImage: CGImage,
        orientation: CGImagePropertyOrientation = .up,
        languages: [String]? = nil,
        recognitionLevel: String = "accurate",
        usesLanguageCorrection: Bool = true
    ) -> (status: Int, body: [String: Any]) {
        let startNs = DispatchTime.now().uptimeNanoseconds

        let sem = DispatchSemaphore(value: 0)
        var observations: [VNRecognizedTextObservation] = []
        var visionError: Error? = nil

        ocrQueue.async {
            let request = VNRecognizeTextRequest()
            request.recognitionLevel = (recognitionLevel == "fast") ? .fast : .accurate
            request.usesLanguageCorrection = usesLanguageCorrection
            if let langs = languages, !langs.isEmpty {
                request.recognitionLanguages = langs
            } else {
                request.recognitionLanguages = ["zh-Hans", "zh-Hant", "en-US"]
            }
            if #available(macOS 13.0, *) {
                request.automaticallyDetectsLanguage = true
            }

            let handler = VNImageRequestHandler(cgImage: cgImage, orientation: orientation, options: [:])
            do {
                try handler.perform([request])
                observations = request.results ?? []
            } catch {
                visionError = error
            }
            sem.signal()
        }

        let waitRes = sem.wait(timeout: .now() + 45.0)
        if waitRes == .timedOut {
            return (408, [
                "ok": false,
                "engine": "apple-vision",
                "error": "Apple Vision OCR timed out"
            ])
        }

        if let err = visionError {
            return (500, [
                "ok": false,
                "engine": "apple-vision",
                "error": "Apple Vision OCR failed: \(err.localizedDescription)"
            ])
        }

        var items: [LineItem] = []
        items.reserveCapacity(observations.count)
        for obs in observations {
            guard let candidate = obs.topCandidates(1).first else { continue }
            let trimmed = candidate.string.trimmingCharacters(in: .whitespacesAndNewlines)
            guard !trimmed.isEmpty else { continue }
            let bbox = obs.boundingBox
            let tlX = max(0.0, min(1.0, Double(bbox.origin.x)))
            let tlY = max(0.0, min(1.0, 1.0 - Double(bbox.origin.y + bbox.size.height)))
            let tlW = max(0.0, min(1.0 - tlX, Double(bbox.size.width)))
            let tlH = max(0.0, min(1.0 - tlY, Double(bbox.size.height)))
            items.append(LineItem(
                text: trimmed,
                confidence: Double(candidate.confidence),
                x: tlX,
                y: tlY,
                w: tlW,
                h: tlH
            ))
        }

        // Natural reading order: top-to-bottom rows grouped by vertical overlap, then left-to-right
        items.sort { a, b in
            if abs(a.midY - b.midY) > 0.0001 {
                return a.midY < b.midY
            }
            return a.x < b.x
        }

        var rows: [[LineItem]] = []
        for item in items {
            var placed = false
            if !rows.isEmpty {
                let lastIdx = rows.count - 1
                let row = rows[lastIdx]
                let rowMinY = row.map { $0.y }.min() ?? item.y
                let rowMaxY = row.map { $0.y + $0.h }.max() ?? (item.y + item.h)
                let rowAvgMidY = row.map { $0.midY }.reduce(0.0, +) / Double(row.count)
                let rowAvgH = row.map { $0.h }.reduce(0.0, +) / Double(row.count)

                let overlap = min(rowMaxY, item.y + item.h) - max(rowMinY, item.y)
                let minH = max(0.001, min(rowMaxY - rowMinY, item.h))
                let sameRow = (overlap >= minH * 0.45) || (abs(item.midY - rowAvgMidY) <= max(rowAvgH, item.h) * 0.5)
                if sameRow {
                    rows[lastIdx].append(item)
                    placed = true
                }
            }
            if !placed {
                rows.append([item])
            }
        }

        var rowTexts: [String] = []
        var linesArray: [[String: Any]] = []
        rowTexts.reserveCapacity(rows.count)
        linesArray.reserveCapacity(items.count)

        for var row in rows {
            row.sort { $0.x < $1.x }
            var lineStr = ""
            for (idx, seg) in row.enumerated() {
                if idx > 0 {
                    let prev = row[idx - 1]
                    let gap = seg.x - (prev.x + prev.w)
                    let refH = max(0.005, max(prev.h, seg.h))
                    lineStr += (gap > refH * 1.8) ? "\t" : " "
                }
                lineStr += seg.text

                linesArray.append([
                    "text": seg.text,
                    "confidence": round(seg.confidence * 10000.0) / 10000.0,
                    "box": [
                        "x": round(seg.x * 10000.0) / 10000.0,
                        "y": round(seg.y * 10000.0) / 10000.0,
                        "w": round(seg.w * 10000.0) / 10000.0,
                        "h": round(seg.h * 10000.0) / 10000.0
                    ]
                ])
            }
            rowTexts.append(lineStr)
        }

        let fullText = rowTexts.joined(separator: "\n")
        let elapsedMs = Int((DispatchTime.now().uptimeNanoseconds - startNs) / 1_000_000)

        return (200, [
            "ok": true,
            "engine": "apple-vision",
            "text": fullText,
            "lines": linesArray,
            "durationMs": elapsedMs
        ])
    }
}

struct PasteboardSnapshot {
    let changeCount: Int
    let items: [[NSPasteboard.PasteboardType: Data]]
}

enum ClipboardManager {
    static func snapshotOnMain() -> PasteboardSnapshot {
        return runOnMainSync {
            let pb = NSPasteboard.general
            var savedItems: [[NSPasteboard.PasteboardType: Data]] = []
            if let pbItems = pb.pasteboardItems {
                for item in pbItems {
                    var typeData: [NSPasteboard.PasteboardType: Data] = [:]
                    for type in item.types {
                        if let data = item.data(forType: type) {
                            typeData[type] = data
                        }
                    }
                    if !typeData.isEmpty {
                        savedItems.append(typeData)
                    }
                }
            }
            return PasteboardSnapshot(changeCount: pb.changeCount, items: savedItems)
        }
    }

    static func restoreOnMain(_ snapshot: PasteboardSnapshot) {
        runOnMainSync {
            let pb = NSPasteboard.general
            pb.clearContents()
            guard !snapshot.items.isEmpty else { return }
            var newItems: [NSPasteboardItem] = []
            for typeMap in snapshot.items {
                let item = NSPasteboardItem()
                for (type, data) in typeMap {
                    item.setData(data, forType: type)
                }
                newItems.append(item)
            }
            pb.writeObjects(newItems)
        }
    }

    static func read() -> [String: Any] {
        struct RawPasteboardPayload {
            let files: [String]
            let text: String?
            let imageData: Data?
            let imageIsPNG: Bool
        }

        let raw: RawPasteboardPayload = runOnMainSync {
            let pb = NSPasteboard.general

            var files: [String] = []
            if let urls = pb.readObjects(
                forClasses: [NSURL.self],
                options: [.urlReadingFileURLsOnly: true]
            ) as? [URL], !urls.isEmpty {
                files = urls.map { $0.path }
            }

            let text = pb.string(forType: .string)

            var imgData: Data? = nil
            var isPng = false
            if let png = pb.data(forType: .png), !png.isEmpty {
                imgData = png
                isPng = true
            } else if files.isEmpty {
                // Skip Finder's generic file-icon TIFF when file URLs are present
                if let tiff = pb.data(forType: .tiff), !tiff.isEmpty {
                    imgData = tiff
                } else if let nsImg = NSImage(pasteboard: pb),
                          let tiff = nsImg.tiffRepresentation, !tiff.isEmpty {
                    imgData = tiff
                }
            }

            return RawPasteboardPayload(files: files, text: text, imageData: imgData, imageIsPNG: isPng)
        }

        let encodedImage: EncodedImageResult?
        if let imgData = raw.imageData {
            encodedImage = ImageCaptureHelper.encodeImageDataToPNG(
                imgData,
                maxDimension: 1920,
                preserveIfAlreadyPNG: raw.imageIsPNG
            )
        } else {
            encodedImage = nil
        }

        let hasFiles = !raw.files.isEmpty
        let hasText = (raw.text?.isEmpty == false)
        let hasImage = (encodedImage != nil)

        let kind: String
        if hasFiles {
            kind = "files"
        } else if hasText {
            kind = "text"
        } else if hasImage {
            kind = "image"
        } else {
            kind = "empty"
        }

        var response: [String: Any] = [
            "ok": true,
            "kind": kind
        ]
        if let text = raw.text, !text.isEmpty {
            response["text"] = text
        }
        if hasFiles {
            response["files"] = raw.files
        }
        if let img = encodedImage {
            response["imageDataUrl"] = img.dataUrl
            response["imageMimeType"] = img.mimeType
        }
        return response
    }

    static func write(text: String) -> (status: Int, body: [String: Any]) {
        let ok = runOnMainSync { () -> Bool in
            let pb = NSPasteboard.general
            pb.clearContents()
            return pb.setString(text, forType: .string)
        }
        if !ok {
            return (500, ["ok": false, "error": "Failed to write text to clipboard."])
        }
        return (200, ["ok": true])
    }
}

enum SelectionCaptureCollector {
    private static func readSelectedTextViaAX() -> String? {
        let frontPid = runOnMainSync {
            NSWorkspace.shared.frontmostApplication?.processIdentifier
        }
        guard let pid = frontPid, pid > 0 else { return nil }

        let appElem = AXUIElementCreateApplication(pid)
        var focusedValue: CFTypeRef?
        let focusErr = AXUIElementCopyAttributeValue(
            appElem,
            kAXFocusedUIElementAttribute as CFString,
            &focusedValue
        )
        guard focusErr == .success, let focusedObj = focusedValue,
              CFGetTypeID(focusedObj) == AXUIElementGetTypeID() else {
            return nil
        }
        let focusedElem = focusedObj as! AXUIElement

        var selectedValue: CFTypeRef?
        let selErr = AXUIElementCopyAttributeValue(
            focusedElem,
            kAXSelectedTextAttribute as CFString,
            &selectedValue
        )
        if selErr == .success, let selected = selectedValue as? String, !selected.isEmpty {
            return selected
        }
        return nil
    }

    private static func postCmdC() {
        let source = CGEventSource(stateID: .privateState) ?? CGEventSource(stateID: .hidSystemState)
        guard let keyDown = CGEvent(keyboardEventSource: source, virtualKey: CGKeyCode(kVK_ANSI_C), keyDown: true),
              let keyUp = CGEvent(keyboardEventSource: source, virtualKey: CGKeyCode(kVK_ANSI_C), keyDown: false) else {
            return
        }
        keyDown.flags = .maskCommand
        keyUp.flags = .maskCommand
        keyDown.post(tap: .cghidEventTap)
        keyUp.post(tap: .cghidEventTap)
    }

    static func capture() -> (status: Int, body: [String: Any]) {
        guard AXIsProcessTrusted() else {
            return (403, [
                "ok": false,
                "code": "PERMISSION_DENIED",
                "permission": "accessibility",
                "error": "Accessibility permission is required."
            ])
        }

        // 1. Direct Accessibility API read (zero clipboard touch)
        if let axText = readSelectedTextViaAX(), !axText.isEmpty {
            return (200, [
                "ok": true,
                "text": axText,
                "method": "ax"
            ])
        }

        // 2. Fallback: snapshot pasteboard -> synthesize Cmd+C -> poll up to 200ms -> restore pasteboard
        let snapshot = ClipboardManager.snapshotOnMain()
        postCmdC()

        var copied = ""
        var changed = false
        let deadline = Date(timeIntervalSinceNow: 0.20)
        while Date() < deadline {
            Thread.sleep(forTimeInterval: 0.015)
            let (currCount, currString) = runOnMainSync { () -> (Int, String?) in
                let pb = NSPasteboard.general
                return (pb.changeCount, pb.string(forType: .string))
            }
            if currCount != snapshot.changeCount {
                changed = true
                copied = currString ?? ""
                break
            }
        }

        if changed {
            ClipboardManager.restoreOnMain(snapshot)
        }

        return (200, [
            "ok": true,
            "text": copied,
            "method": copied.isEmpty ? "empty" : "copy"
        ])
    }
}

// MARK: - Floating Panels Manager (NSPanel + WKWebView + Drag-and-Drop + window.dshFloating)

final class FloatingNSPanel: NSPanel {
    override var canBecomeKey: Bool { true }
    override var canBecomeMain: Bool { false }
}

final class FloatingContainerView: NSView {
    private static let lightSurfaceColor = NSColor(srgbRed: 1.0, green: 1.0, blue: 1.0, alpha: 1.0)
    private static let darkSurfaceColor = NSColor(srgbRed: 0x17 / 255.0, green: 0x18 / 255.0, blue: 0x1B / 255.0, alpha: 1.0)

    var mode: String {
        didSet {
            if oldValue != mode {
                applyChrome()
                window?.invalidateShadow()
            }
        }
    }

    init(frame: NSRect, mode: String) {
        self.mode = mode
        super.init(frame: frame)
        self.wantsLayer = true
        self.layerContentsRedrawPolicy = .onSetNeedsDisplay
        applyChrome()
    }

    required init?(coder: NSCoder) {
        fatalError("init(coder:) has not been implemented")
    }

    override var wantsUpdateLayer: Bool { true }

    override func updateLayer() {
        applyChrome()
    }

    override func viewDidChangeEffectiveAppearance() {
        super.viewDidChangeEffectiveAppearance()
        applyChrome()
        window?.invalidateShadow()
    }

    override func viewDidMoveToWindow() {
        super.viewDidMoveToWindow()
        applyChrome()
        window?.invalidateShadow()
    }

    func applyChrome() {
        if !wantsLayer {
            wantsLayer = true
        }
        guard let layer = self.layer else { return }
        if mode == "capsule" || mode == "spotlight" {
            layer.cornerRadius = mode == "spotlight"
                ? FloatingPanelManager.spotlightCornerRadius
                : FloatingPanelManager.capsuleCornerRadius
            layer.cornerCurve = .circular
            layer.masksToBounds = true
            let isDark = effectiveAppearance.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua
            layer.backgroundColor = (isDark ? Self.darkSurfaceColor : Self.lightSurfaceColor).cgColor
            layer.borderWidth = 0
            layer.borderColor = nil
        } else {
            layer.cornerRadius = 0
            layer.masksToBounds = false
            layer.backgroundColor = NSColor.clear.cgColor
            layer.borderWidth = 0
            layer.borderColor = nil
        }
    }
}

final class DragAwareWKWebView: WKWebView {
    var onFilesDropped: (([String]) -> Void)?
    private(set) var lastLeftMouseDownEvent: NSEvent?

    func clearLastLeftMouseDown() {
        lastLeftMouseDownEvent = nil
    }

    override func mouseDown(with event: NSEvent) {
        if event.type == .leftMouseDown {
            lastLeftMouseDownEvent = event
        }
        super.mouseDown(with: event)
    }

    override func mouseUp(with event: NSEvent) {
        lastLeftMouseDownEvent = nil
        super.mouseUp(with: event)
    }

    override func performDragOperation(_ sender: NSDraggingInfo) -> Bool {
        let pasteboard = sender.draggingPasteboard
        if let urls = pasteboard.readObjects(
            forClasses: [NSURL.self],
            options: [.urlReadingFileURLsOnly: true]
        ) as? [URL], !urls.isEmpty {
            let paths = urls.map { $0.path }
            onFilesDropped?(paths)
        }
        return super.performDragOperation(sender)
    }
}

final class WeakFloatingMessageHandler: NSObject, WKScriptMessageHandler {
    weak var delegate: WKScriptMessageHandler?
    init(delegate: WKScriptMessageHandler) {
        self.delegate = delegate
    }
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        delegate?.userContentController(userContentController, didReceive: message)
    }
}

final class FloatingPanelManager: NSObject, NSWindowDelegate, WKScriptMessageHandler, WKUIDelegate, WKNavigationDelegate {
    static let capsuleDefaultWidth: CGFloat = 360
    static let capsuleDefaultHeight: CGFloat = 44
    static let capsuleMinWidth: CGFloat = 240
    static let capsuleMinHeight: CGFloat = 40
    static let capsuleCornerRadius: CGFloat = 10

    static let panelDefaultWidth: CGFloat = 380
    static let panelDefaultHeight: CGFloat = 520
    static let panelMinWidth: CGFloat = 120
    static let panelMinHeight: CGFloat = 40

    static let spotlightDefaultWidth: CGFloat = 640
    static let spotlightDefaultHeight: CGFloat = 420
    static let spotlightMinWidth: CGFloat = 320
    static let spotlightMinHeight: CGFloat = 56
    static let spotlightCornerRadius: CGFloat = 14

    static func normalizeWindowId(_ raw: Any?) -> String {
        if let s = raw as? String {
            let trimmed = s.trimmingCharacters(in: .whitespacesAndNewlines)
            if !trimmed.isEmpty {
                return trimmed
            }
        }
        return "main"
    }

    static func panelKey(appId: String, windowId: String) -> String {
        return "\(appId)::\(windowId)"
    }

    static func minSize(for mode: String) -> NSSize {
        if mode == "capsule" {
            return NSSize(width: capsuleMinWidth, height: capsuleMinHeight)
        }
        if mode == "spotlight" {
            return NSSize(width: spotlightMinWidth, height: spotlightMinHeight)
        }
        return NSSize(width: panelMinWidth, height: panelMinHeight)
    }

    static func effectiveMinSize(
        for mode: String,
        customMinWidth: CGFloat? = nil,
        customMinHeight: CGFloat? = nil
    ) -> NSSize {
        let base = minSize(for: mode)
        let w = customMinWidth.map { max(40.0, $0) } ?? base.width
        let h = customMinHeight.map { max(40.0, $0) } ?? base.height
        return NSSize(width: w, height: h)
    }

    static func clampOpacity(_ raw: Double) -> CGFloat {
        return CGFloat(max(0.2, min(1.0, raw)))
    }

    static func computeSpotlightFrame(width: CGFloat, height: CGFloat, visibleFrame visible: NSRect) -> NSRect {
        let minSz = minSize(for: "spotlight")
        let maxW = max(minSz.width, visible.width - 16)
        let maxH = max(minSz.height, visible.height - 16)
        let targetW = min(maxW, max(minSz.width, width))
        let targetH = min(maxH, max(minSz.height, height))
        let x = visible.midX - targetW / 2.0
        // Position upper-third vertically (top edge ~20% down from top of visible screen),
        // falling back to vertical centering if the panel is tall.
        let desiredTop = visible.maxY - visible.height * 0.20
        let rawY = desiredTop - targetH
        let y = rawY < visible.minY + 16 ? (visible.midY - targetH / 2.0) : rawY
        return computeClampedFrame(
            NSRect(x: x, y: y, width: targetW, height: targetH),
            visibleFrame: visible,
            mode: "spotlight"
        )
    }

    static func computeClampedFrame(
        _ frame: NSRect,
        visibleFrame visible: NSRect,
        mode: String,
        minSize overrideMin: NSSize? = nil,
        margin: CGFloat = 8
    ) -> NSRect {
        let minSz = overrideMin ?? minSize(for: mode)
        let inset = max(0, margin)
        let maxW = max(minSz.width, visible.width - inset * 2.0)
        let maxH = max(minSz.height, visible.height - inset * 2.0)
        let w = min(maxW, max(minSz.width, frame.size.width))
        let h = min(maxH, max(minSz.height, frame.size.height))
        let minX = visible.minX + inset
        let maxX = max(minX, visible.maxX - w - inset)
        let minY = visible.minY + inset
        let maxY = max(minY, visible.maxY - h - inset)
        let x = max(minX, min(frame.origin.x, maxX))
        let y = max(minY, min(frame.origin.y, maxY))
        return NSRect(x: x, y: y, width: w, height: h)
    }

    static func computePositionedFrame(
        topLeftX: CGFloat,
        topLeftY: CGFloat,
        width: CGFloat,
        height: CGFloat,
        primaryMaxY: CGFloat,
        screenFrames: [(frame: NSRect, visibleFrame: NSRect)],
        mode: String,
        minSize overrideMin: NSSize? = nil,
        margin: CGFloat = 0
    ) -> NSRect {
        let minSz = overrideMin ?? minSize(for: mode)
        let targetW = max(minSz.width, width)
        let targetH = max(minSz.height, height)
        let desiredCocoa = ScreenCoordinateConverter.topLeftToCocoa(
            NSRect(x: topLeftX, y: topLeftY, width: targetW, height: targetH),
            primaryMaxY: primaryMaxY
        )
        let visible = ScreenCoordinateConverter.bestVisibleFrame(for: desiredCocoa, screenFrames: screenFrames)
            ?? NSRect(x: 0, y: 0, width: 1280, height: 800)
        return computeClampedFrame(
            desiredCocoa,
            visibleFrame: visible,
            mode: mode,
            minSize: minSz,
            margin: margin
        )
    }

    static func computeResizedFrame(
        currentFrame old: NSRect,
        width: CGFloat,
        height: CGFloat,
        visibleFrame visible: NSRect,
        mode: String,
        anchor: String,
        minSize overrideMin: NSSize? = nil
    ) -> NSRect {
        let minSz = overrideMin ?? minSize(for: mode)
        let maxW = max(minSz.width, visible.width - 16)
        let maxH = max(minSz.height, visible.height - 16)
        let targetW = min(maxW, max(minSz.width, width))
        let targetH = min(maxH, max(minSz.height, height))

        let rawX: CGFloat
        switch anchor {
        case "top-center":
            rawX = old.midX - targetW / 2.0
        case "top-right":
            rawX = old.maxX - targetW
        default:
            rawX = old.minX
        }
        // Top-edge anchored when expanding/collapsing vertically
        let rawY: CGFloat = old.maxY - targetH
        return computeClampedFrame(
            NSRect(x: rawX, y: rawY, width: targetW, height: targetH),
            visibleFrame: visible,
            mode: mode,
            minSize: minSz
        )
    }

    private final class PanelEntry {
        let key: String
        let appId: String
        let windowId: String
        let panel: FloatingNSPanel
        let containerView: FloatingContainerView
        let webView: DragAwareWKWebView
        var url: String
        var title: String
        var mode: String // "capsule" | "panel" | "spotlight"
        var movable: Bool
        var alwaysOnTop: Bool
        var resizable: Bool
        var focus: Bool
        var hideOnBlur: Bool
        var customMinWidth: CGFloat?
        var customMinHeight: CGFloat?
        var opacity: CGFloat
        var lastFocusedAt: Date?

        init(
            key: String,
            appId: String,
            windowId: String,
            panel: FloatingNSPanel,
            containerView: FloatingContainerView,
            webView: DragAwareWKWebView,
            url: String,
            title: String,
            mode: String,
            movable: Bool,
            alwaysOnTop: Bool,
            resizable: Bool,
            focus: Bool,
            hideOnBlur: Bool,
            customMinWidth: CGFloat?,
            customMinHeight: CGFloat?,
            opacity: CGFloat
        ) {
            self.key = key
            self.appId = appId
            self.windowId = windowId
            self.panel = panel
            self.containerView = containerView
            self.webView = webView
            self.url = url
            self.title = title
            self.mode = mode
            self.movable = movable
            self.alwaysOnTop = alwaysOnTop
            self.resizable = resizable
            self.focus = focus
            self.hideOnBlur = hideOnBlur
            self.customMinWidth = customMinWidth
            self.customMinHeight = customMinHeight
            self.opacity = opacity
            self.lastFocusedAt = nil
        }

        func effectiveMinSize() -> NSSize {
            return FloatingPanelManager.effectiveMinSize(
                for: mode,
                customMinWidth: customMinWidth,
                customMinHeight: customMinHeight
            )
        }
    }

    private var panels: [String: PanelEntry] = [:]
    private var keyByWebView: [ObjectIdentifier: String] = [:]
    var onPanelClosed: ((String, String) -> Void)?

    private func resolveAppearance(params: [String: Any], url: URL?) -> NSAppearance? {
        var themeStr = (params["theme"] as? String)?.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        if (themeStr == nil || themeStr!.isEmpty), let url = url,
           let comps = URLComponents(url: url, resolvingAgainstBaseURL: false),
           let q = comps.queryItems?.first(where: { $0.name == "theme" })?.value {
            themeStr = q.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        }
        switch themeStr {
        case "dark":
            return NSAppearance(named: .darkAqua)
        case "light":
            return NSAppearance(named: .aqua)
        default:
            return nil
        }
    }

    func buildInjectedScript(appId: String, windowId: String = "main", mode: String) -> String {
        let appIdJson = jsonStringify(appId)
        let windowIdJson = jsonStringify(windowId)
        let modeJson = jsonStringify(mode)
        return """
        (function() {
          if (window.dshFloating && window.dshFloating.__injected) return;
          var nextId = 1;
          var pending = new Map();
          var fileListeners = new Set();

          function invoke(method, params) {
            return new Promise(function(resolve, reject) {
              var id = nextId++;
              pending.set(id, { resolve: resolve, reject: reject });
              try {
                window.webkit.messageHandlers.dshFloating.postMessage({
                  id: id,
                  method: method,
                  params: params === undefined ? {} : params
                });
              } catch (err) {
                pending.delete(id);
                reject(err);
              }
            });
          }

          window.__dshFloatingResolve = function(id, ok, payload) {
            var entry = pending.get(id);
            if (!entry) return;
            pending.delete(id);
            if (ok) entry.resolve(payload);
            else entry.reject(new Error((payload && payload.message) || String(payload || 'Floating error')));
          };

          window.__dshFloatingFilesDropped = function(paths) {
            var arr = Array.isArray(paths) ? paths : [];
            fileListeners.forEach(function(cb) {
              try { cb(arr); } catch (e) {}
            });
            try {
              window.dispatchEvent(new CustomEvent('dshFloating:filesDropped', { detail: { paths: arr } }));
            } catch (e) {}
          };

          var INTERACTIVE_SELECTOR = [
            'input',
            'textarea',
            'select',
            'option',
            'button',
            'a',
            '[role="button"]',
            '[role="textbox"]',
            '[role="combobox"]',
            '[role="listbox"]',
            '[role="option"]',
            '[role="menuitem"]',
            '[contenteditable="true"]',
            '[contenteditable=""]',
            '[data-dsh-no-drag]'
          ].join(',');

          var SELECTABLE_SELECTOR = [
            '.dui-dock-response-body',
            '.dui-markdown',
            'pre',
            'code',
            '[data-dsh-selectable]'
          ].join(',');

          var DRAG_THRESHOLD_SQ = 9;
          var EDGE_MARGIN_PX = 6;
          var pendingDragCleanup = null;

          function cancelPendingDrag() {
            if (pendingDragCleanup) {
              pendingDragCleanup();
              pendingDragCleanup = null;
            }
          }

          function triggerNativeDrag() {
            cancelPendingDrag();
            try {
              var sel = window.getSelection && window.getSelection();
              if (sel && sel.rangeCount > 0 && !sel.isCollapsed) {
                sel.removeAllRanges();
              }
            } catch (e) {}
            invoke('startDrag').catch(function() {});
          }

          document.addEventListener('mousedown', function(ev) {
            cancelPendingDrag();
            if (ev.button !== 0 || ev.detail >= 2) return;
            if (ev.metaKey || ev.ctrlKey || ev.altKey) return;

            var rawTarget = ev.target;
            var target = (rawTarget && rawTarget.nodeType === 3) ? rawTarget.parentElement : rawTarget;
            if (!target || typeof target.closest !== 'function') return;

            if (target.closest(INTERACTIVE_SELECTOR)) return;

            if (target.closest('[data-dsh-drag]')) {
              triggerNativeDrag();
              return;
            }

            var currentMode = (window.dshFloating && window.dshFloating.mode) || \(modeJson);
            if (currentMode !== 'capsule') return;

            if (target.closest(SELECTABLE_SELECTOR)) return;

            var vw = window.innerWidth || 0;
            var vh = window.innerHeight || 0;
            if (
              ev.clientX <= EDGE_MARGIN_PX ||
              ev.clientY <= EDGE_MARGIN_PX ||
              (vw > 0 && ev.clientX >= vw - EDGE_MARGIN_PX) ||
              (vh > 0 && ev.clientY >= vh - EDGE_MARGIN_PX)
            ) {
              triggerNativeDrag();
              return;
            }

            var startX = ev.screenX;
            var startY = ev.screenY;

            function onMove(moveEv) {
              if ((moveEv.buttons & 1) === 0) {
                cancelPendingDrag();
                return;
              }
              var dx = moveEv.screenX - startX;
              var dy = moveEv.screenY - startY;
              if (dx * dx + dy * dy >= DRAG_THRESHOLD_SQ) {
                triggerNativeDrag();
              }
            }

            function onEnd() {
              cancelPendingDrag();
            }

            window.addEventListener('mousemove', onMove, true);
            window.addEventListener('mouseup', onEnd, true);
            window.addEventListener('blur', onEnd, true);
            pendingDragCleanup = function() {
              window.removeEventListener('mousemove', onMove, true);
              window.removeEventListener('mouseup', onEnd, true);
              window.removeEventListener('blur', onEnd, true);
            };
          }, true);

          var lastSyncedTheme = null;
          function syncThemeToNative(theme) {
            var normalized = (theme === 'dark' || theme === 'light') ? theme : '';
            if (!normalized || normalized === lastSyncedTheme) return;
            lastSyncedTheme = normalized;
            invoke('setTheme', { theme: normalized }).catch(function() {});
          }

          function readDocTheme() {
            var root = document.documentElement;
            if (!root) return '';
            return root.getAttribute('data-theme') || root.getAttribute('data-dsh-theme') || '';
          }

          function attachThemeObserver() {
            syncThemeToNative(readDocTheme());
            if (typeof MutationObserver === 'function' && document.documentElement) {
              try {
                var themeObserver = new MutationObserver(function() {
                  syncThemeToNative(readDocTheme());
                });
                themeObserver.observe(document.documentElement, {
                  attributes: true,
                  attributeFilter: ['data-theme', 'data-dsh-theme']
                });
              } catch (e) {}
            }
          }

          window.addEventListener('message', function(ev) {
            var data = ev && ev.data;
            if (data && data.type === 'dsh-theme' && (data.theme === 'dark' || data.theme === 'light')) {
              syncThemeToNative(data.theme);
            }
          });

          if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', attachThemeObserver, { once: true });
          } else {
            attachThemeObserver();
          }

          window.dshFloating = {
            __injected: true,
            appId: \(appIdJson),
            windowId: \(windowIdJson),
            mode: \(modeJson),
            resize: function(w, h, opts) {
              var payload = Object.assign({ width: Number(w), height: Number(h) }, opts || {});
              return invoke('resize', payload);
            },
            close: function() {
              return invoke('close', {});
            },
            setPosition: function(x, y) {
              return invoke('setPosition', { x: Number(x), y: Number(y) });
            },
            setOpacity: function(opacity) {
              return invoke('setOpacity', { opacity: Number(opacity) });
            },
            startDrag: function() {
              return invoke('startDrag', {});
            },
            focus: function() {
              return invoke('focus', {});
            },
            setHideOnBlur: function(enabled) {
              return invoke('setHideOnBlur', { hideOnBlur: Boolean(enabled) });
            },
            onFilesDropped: function(cb) {
              if (typeof cb !== 'function') return function() {};
              fileListeners.add(cb);
              return function() { fileListeners.delete(cb); };
            }
          };
        })();
        """
    }

    private func activateAndFocus(panel: FloatingNSPanel, webView: DragAwareWKWebView) {
        NSApp.activate(ignoringOtherApps: true)
        panel.makeKeyAndOrderFront(nil)
        panel.makeFirstResponder(webView)
    }

    private func normalizeMode(_ raw: Any?) -> String {
        switch (raw as? String)?.trimmingCharacters(in: .whitespacesAndNewlines).lowercased() {
        case "capsule":
            return "capsule"
        case "spotlight":
            return "spotlight"
        default:
            return "panel"
        }
    }

    /// Must be called on the main thread.
    func open(params: [String: Any]) -> (status: Int, body: [String: Any]) {
        guard let appId = params["appId"] as? String, !appId.isEmpty else {
            return (400, ["ok": false, "error": "appId is required"])
        }
        guard let urlStr = params["url"] as? String, !urlStr.isEmpty, let targetURL = URL(string: urlStr) else {
            return (400, ["ok": false, "error": "valid url is required"])
        }

        let windowId = FloatingPanelManager.normalizeWindowId(params["windowId"])
        let key = FloatingPanelManager.panelKey(appId: appId, windowId: windowId)

        let mode = normalizeMode(params["mode"])
        let title = (params["title"] as? String) ?? appId
        let alwaysOnTop = (params["alwaysOnTop"] as? Bool) ?? true
        let resizable = (params["resizable"] as? Bool) ?? (mode == "panel")
        let movable = (params["movable"] as? Bool) ?? true
        let focus = (params["focus"] as? Bool) ?? (mode == "spotlight")
        let centerOnMouseScreen = (params["centerOnMouseScreen"] as? Bool) ?? (mode == "spotlight")
        let hideOnBlur = (params["hideOnBlur"] as? Bool) ?? false
        let customMinW = numberValue(params["minWidth"]).map { CGFloat(max(40.0, $0)) }
        let customMinH = numberValue(params["minHeight"]).map { CGFloat(max(40.0, $0)) }
        let opacity = numberValue(params["opacity"]).map { FloatingPanelManager.clampOpacity($0) }

        let minSz = FloatingPanelManager.effectiveMinSize(
            for: mode,
            customMinWidth: customMinW,
            customMinHeight: customMinH
        )
        let defaultW: Double
        let defaultH: Double
        switch mode {
        case "capsule":
            defaultW = Double(FloatingPanelManager.capsuleDefaultWidth)
            defaultH = Double(FloatingPanelManager.capsuleDefaultHeight)
        case "spotlight":
            defaultW = Double(FloatingPanelManager.spotlightDefaultWidth)
            defaultH = Double(FloatingPanelManager.spotlightDefaultHeight)
        default:
            defaultW = Double(FloatingPanelManager.panelDefaultWidth)
            defaultH = Double(FloatingPanelManager.panelDefaultHeight)
        }
        let width = CGFloat(max(Double(minSz.width), numberValue(params["width"]) ?? defaultW))
        let height = CGFloat(max(Double(minSz.height), numberValue(params["height"]) ?? defaultH))

        let targetScreen = centerOnMouseScreen
            ? (screenContainingMouse() ?? NSScreen.main)
            : NSScreen.main
        let screenFrame = targetScreen?.visibleFrame ?? NSRect(x: 0, y: 0, width: 1280, height: 800)
        let primaryMaxY = ScreenCoordinateConverter.livePrimaryScreenMaxY()
        let liveScreens = ScreenCoordinateConverter.liveScreenFrames()

        if let existing = panels[key] {
            let modeChanged = existing.mode != mode
            existing.title = title
            existing.mode = mode
            existing.alwaysOnTop = alwaysOnTop
            existing.movable = movable
            existing.resizable = resizable
            existing.focus = focus
            existing.hideOnBlur = hideOnBlur
            if customMinW != nil { existing.customMinWidth = customMinW }
            if customMinH != nil { existing.customMinHeight = customMinH }
            if let op = opacity {
                existing.opacity = op
                existing.panel.alphaValue = op
            }
            let effectiveMin = existing.effectiveMinSize()
            existing.panel.title = title
            existing.panel.level = alwaysOnTop ? .floating : .normal
            existing.panel.isMovable = movable
            existing.panel.minSize = effectiveMin
            if let appearance = resolveAppearance(params: params, url: targetURL) {
                existing.panel.appearance = appearance
            }
            existing.containerView.mode = mode
            existing.containerView.applyChrome()
            if modeChanged {
                let js = "if (window.dshFloating) { window.dshFloating.mode = \(jsonStringify(mode)); }"
                existing.webView.evaluateJavaScript(js, completionHandler: nil)
            }
            if focus {
                existing.panel.styleMask.remove(.nonactivatingPanel)
            } else {
                existing.panel.styleMask.insert(.nonactivatingPanel)
            }
            if resizable {
                existing.panel.styleMask.insert(.resizable)
            } else {
                existing.panel.styleMask.remove(.resizable)
            }

            if centerOnMouseScreen && params["x"] == nil && params["y"] == nil {
                let targetW = numberValue(params["width"]).map { CGFloat(max(Double(effectiveMin.width), $0)) }
                    ?? (modeChanged ? width : existing.panel.frame.size.width)
                let targetH = numberValue(params["height"]).map { CGFloat(max(Double(effectiveMin.height), $0)) }
                    ?? (modeChanged ? height : existing.panel.frame.size.height)
                let nextRect = FloatingPanelManager.computeSpotlightFrame(
                    width: targetW,
                    height: targetH,
                    visibleFrame: screenFrame
                )
                existing.panel.setFrame(nextRect, display: true)
            } else if params["width"] != nil || params["height"] != nil || params["x"] != nil || params["y"] != nil {
                let curTL = ScreenCoordinateConverter.cocoaToTopLeft(existing.panel.frame, primaryMaxY: primaryMaxY)
                let targetW = numberValue(params["width"]).map { CGFloat(max(Double(effectiveMin.width), $0)) } ?? curTL.size.width
                let targetH = numberValue(params["height"]).map { CGFloat(max(Double(effectiveMin.height), $0)) } ?? curTL.size.height
                let hasExplicitPos = params["x"] != nil || params["y"] != nil
                let nextX = numberValue(params["x"]).map { CGFloat($0) }
                    ?? ((mode == "capsule" || mode == "spotlight") ? (curTL.midX - targetW / 2.0) : curTL.origin.x)
                let nextY = numberValue(params["y"]).map { CGFloat($0) } ?? curTL.origin.y

                let nextRect = FloatingPanelManager.computePositionedFrame(
                    topLeftX: nextX,
                    topLeftY: nextY,
                    width: targetW,
                    height: targetH,
                    primaryMaxY: primaryMaxY,
                    screenFrames: liveScreens,
                    mode: mode,
                    minSize: effectiveMin,
                    margin: hasExplicitPos ? 0 : 8
                )
                existing.panel.setFrame(nextRect, display: true)
            }

            if existing.url != urlStr {
                existing.url = urlStr
                existing.webView.load(URLRequest(url: targetURL))
            }

            if focus {
                existing.lastFocusedAt = Date()
                activateAndFocus(panel: existing.panel, webView: existing.webView)
            } else {
                existing.panel.orderFrontRegardless()
            }
            existing.panel.invalidateShadow()
            let finalTL = ScreenCoordinateConverter.cocoaToTopLeft(existing.panel.frame, primaryMaxY: primaryMaxY)
            return (200, [
                "ok": true,
                "visible": true,
                "appId": appId,
                "windowId": windowId,
                "key": key,
                "x": Int(round(finalTL.origin.x)),
                "y": Int(round(finalTL.origin.y)),
                "width": Int(round(finalTL.size.width)),
                "height": Int(round(finalTL.size.height))
            ])
        }

        // Compute initial rect
        let initialRect: NSRect
        if (mode == "spotlight" || centerOnMouseScreen) && params["x"] == nil && params["y"] == nil {
            initialRect = FloatingPanelManager.computeSpotlightFrame(
                width: width,
                height: height,
                visibleFrame: screenFrame
            )
        } else if params["x"] != nil || params["y"] != nil {
            let screenTL = ScreenCoordinateConverter.cocoaToTopLeft(screenFrame, primaryMaxY: primaryMaxY)
            let defaultTopLeftX: CGFloat = (mode == "capsule")
                ? (screenTL.midX - width / 2.0)
                : (screenTL.maxX - width - 24.0)
            let defaultTopLeftY: CGFloat = (mode == "capsule")
                ? (screenTL.minY + 20.0)
                : (screenTL.minY + 48.0)

            let targetX = CGFloat(numberValue(params["x"]) ?? Double(defaultTopLeftX))
            let targetY = CGFloat(numberValue(params["y"]) ?? Double(defaultTopLeftY))
            initialRect = FloatingPanelManager.computePositionedFrame(
                topLeftX: targetX,
                topLeftY: targetY,
                width: width,
                height: height,
                primaryMaxY: primaryMaxY,
                screenFrames: liveScreens,
                mode: mode,
                minSize: minSz,
                margin: 0
            )
        } else {
            let defaultX: CGFloat = (mode == "capsule")
                ? (screenFrame.midX - width / 2.0)
                : (screenFrame.maxX - width - 24.0)
            let defaultY: CGFloat = (mode == "capsule")
                ? (screenFrame.maxY - height - 20.0)
                : (screenFrame.maxY - height - 48.0)

            initialRect = clampFrame(
                NSRect(x: defaultX, y: defaultY, width: width, height: height),
                to: targetScreen,
                mode: mode,
                minSize: minSz
            )
        }

        var styleMask: NSWindow.StyleMask = [.borderless]
        if !focus {
            styleMask.insert(.nonactivatingPanel)
        }
        if resizable {
            styleMask.insert(.resizable)
        }

        let initialOpacity = opacity ?? 1.0
        let panel = FloatingNSPanel(
            contentRect: initialRect,
            styleMask: styleMask,
            backing: .buffered,
            defer: false
        )
        panel.title = title
        panel.level = alwaysOnTop ? .floating : .normal
        panel.collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary]
        panel.isFloatingPanel = true
        panel.hidesOnDeactivate = false
        panel.isOpaque = false
        panel.backgroundColor = .clear
        panel.alphaValue = initialOpacity
        panel.hasShadow = true
        panel.isMovable = movable
        panel.isMovableByWindowBackground = false
        panel.isReleasedWhenClosed = false
        panel.minSize = minSz
        if let appearance = resolveAppearance(params: params, url: targetURL) {
            panel.appearance = appearance
        }
        panel.delegate = self

        let ucc = WKUserContentController()
        let script = WKUserScript(
            source: buildInjectedScript(appId: appId, windowId: windowId, mode: mode),
            injectionTime: .atDocumentStart,
            forMainFrameOnly: false
        )
        ucc.addUserScript(script)
        ucc.add(WeakFloatingMessageHandler(delegate: self), name: "dshFloating")

        let cfg = WKWebViewConfiguration()
        cfg.userContentController = ucc
        cfg.preferences.javaScriptCanOpenWindowsAutomatically = true

        let containerView = FloatingContainerView(
            frame: NSRect(origin: .zero, size: initialRect.size),
            mode: mode
        )
        containerView.autoresizingMask = [.width, .height]

        let webView = DragAwareWKWebView(
            frame: containerView.bounds,
            configuration: cfg
        )
        webView.autoresizingMask = [.width, .height]
        webView.uiDelegate = self
        webView.navigationDelegate = self
        webView.setValue(false, forKey: "drawsBackground")
        if #available(macOS 13.3, *) {
            webView.isInspectable = true
        }
        webView.onFilesDropped = { [weak webView] paths in
            let js = "window.__dshFloatingFilesDropped && window.__dshFloatingFilesDropped(\(jsonStringify(paths)));"
            DispatchQueue.main.async {
                webView?.evaluateJavaScript(js, completionHandler: nil)
            }
        }

        containerView.addSubview(webView)
        panel.contentView = containerView
        containerView.applyChrome()
        webView.load(URLRequest(url: targetURL))

        let entry = PanelEntry(
            key: key,
            appId: appId,
            windowId: windowId,
            panel: panel,
            containerView: containerView,
            webView: webView,
            url: urlStr,
            title: title,
            mode: mode,
            movable: movable,
            alwaysOnTop: alwaysOnTop,
            resizable: resizable,
            focus: focus,
            hideOnBlur: hideOnBlur,
            customMinWidth: customMinW,
            customMinHeight: customMinH,
            opacity: initialOpacity
        )
        panels[key] = entry
        keyByWebView[ObjectIdentifier(webView)] = key

        if focus {
            entry.lastFocusedAt = Date()
            activateAndFocus(panel: panel, webView: webView)
        } else {
            panel.orderFrontRegardless()
        }
        panel.invalidateShadow()
        let finalTL = ScreenCoordinateConverter.cocoaToTopLeft(panel.frame, primaryMaxY: primaryMaxY)
        return (200, [
            "ok": true,
            "visible": true,
            "appId": appId,
            "windowId": windowId,
            "key": key,
            "x": Int(round(finalTL.origin.x)),
            "y": Int(round(finalTL.origin.y)),
            "width": Int(round(finalTL.size.width)),
            "height": Int(round(finalTL.size.height))
        ])
    }

    /// Must be called on the main thread.
    func toggle(params: [String: Any]) -> (status: Int, body: [String: Any]) {
        guard let appId = params["appId"] as? String, !appId.isEmpty else {
            return (400, ["ok": false, "error": "appId is required"])
        }
        let windowId = FloatingPanelManager.normalizeWindowId(params["windowId"])
        let key = FloatingPanelManager.panelKey(appId: appId, windowId: windowId)

        if let existing = panels[key] {
            if existing.panel.isVisible {
                existing.panel.orderOut(nil)
                onPanelClosed?(existing.appId, existing.windowId)
                return (200, ["ok": true, "visible": false, "appId": appId, "windowId": windowId])
            } else {
                if params["mode"] != nil {
                    let nextMode = normalizeMode(params["mode"])
                    if existing.mode != nextMode {
                        existing.mode = nextMode
                        existing.panel.minSize = existing.effectiveMinSize()
                        existing.containerView.mode = nextMode
                        existing.containerView.applyChrome()
                        let js = "if (window.dshFloating) { window.dshFloating.mode = \(jsonStringify(nextMode)); }"
                        existing.webView.evaluateJavaScript(js, completionHandler: nil)
                    }
                }
                if let customMinW = numberValue(params["minWidth"]) {
                    existing.customMinWidth = CGFloat(max(40.0, customMinW))
                    existing.panel.minSize = existing.effectiveMinSize()
                }
                if let customMinH = numberValue(params["minHeight"]) {
                    existing.customMinHeight = CGFloat(max(40.0, customMinH))
                    existing.panel.minSize = existing.effectiveMinSize()
                }
                if let op = numberValue(params["opacity"]) {
                    existing.opacity = FloatingPanelManager.clampOpacity(op)
                    existing.panel.alphaValue = existing.opacity
                }
                if let urlStr = params["url"] as? String, !urlStr.isEmpty,
                   urlStr != existing.url, let targetURL = URL(string: urlStr) {
                    existing.url = urlStr
                    if let appearance = resolveAppearance(params: params, url: targetURL) {
                        existing.panel.appearance = appearance
                        existing.containerView.applyChrome()
                    }
                    existing.webView.load(URLRequest(url: targetURL))
                }
                if let onTop = params["alwaysOnTop"] as? Bool {
                    existing.alwaysOnTop = onTop
                    existing.panel.level = onTop ? .floating : .normal
                }
                if let hob = params["hideOnBlur"] as? Bool {
                    existing.hideOnBlur = hob
                }

                let shouldFocus = (params["focus"] as? Bool) ?? (existing.mode == "spotlight" ? true : existing.focus)
                existing.focus = shouldFocus
                if shouldFocus {
                    existing.panel.styleMask.remove(.nonactivatingPanel)
                } else {
                    existing.panel.styleMask.insert(.nonactivatingPanel)
                }

                let effectiveMin = existing.effectiveMinSize()
                let shouldCenterOnMouse = (params["centerOnMouseScreen"] as? Bool) ?? (existing.mode == "spotlight")
                if shouldCenterOnMouse && params["x"] == nil && params["y"] == nil {
                    let screenFrame = (screenContainingMouse() ?? existing.panel.screen ?? NSScreen.main)?.visibleFrame
                        ?? NSRect(x: 0, y: 0, width: 1280, height: 800)
                    let targetW = numberValue(params["width"]).map { CGFloat(max(Double(effectiveMin.width), $0)) }
                        ?? existing.panel.frame.size.width
                    let targetH = numberValue(params["height"]).map { CGFloat(max(Double(effectiveMin.height), $0)) }
                        ?? existing.panel.frame.size.height
                    let nextRect = FloatingPanelManager.computeSpotlightFrame(
                        width: targetW,
                        height: targetH,
                        visibleFrame: screenFrame
                    )
                    existing.panel.setFrame(nextRect, display: true)
                } else if params["x"] != nil || params["y"] != nil || params["width"] != nil || params["height"] != nil {
                    let primaryMaxY = ScreenCoordinateConverter.livePrimaryScreenMaxY()
                    let liveScreens = ScreenCoordinateConverter.liveScreenFrames()
                    let curTL = ScreenCoordinateConverter.cocoaToTopLeft(existing.panel.frame, primaryMaxY: primaryMaxY)
                    let targetW = numberValue(params["width"]).map { CGFloat(max(Double(effectiveMin.width), $0)) } ?? curTL.size.width
                    let targetH = numberValue(params["height"]).map { CGFloat(max(Double(effectiveMin.height), $0)) } ?? curTL.size.height
                    let hasExplicitPos = params["x"] != nil || params["y"] != nil
                    let nextX = numberValue(params["x"]).map { CGFloat($0) }
                        ?? ((existing.mode == "capsule" || existing.mode == "spotlight") ? (curTL.midX - targetW / 2.0) : curTL.origin.x)
                    let nextY = numberValue(params["y"]).map { CGFloat($0) } ?? curTL.origin.y
                    let nextRect = FloatingPanelManager.computePositionedFrame(
                        topLeftX: nextX,
                        topLeftY: nextY,
                        width: targetW,
                        height: targetH,
                        primaryMaxY: primaryMaxY,
                        screenFrames: liveScreens,
                        mode: existing.mode,
                        minSize: effectiveMin,
                        margin: hasExplicitPos ? 0 : 8
                    )
                    existing.panel.setFrame(nextRect, display: true)
                }

                if shouldFocus {
                    existing.lastFocusedAt = Date()
                    activateAndFocus(panel: existing.panel, webView: existing.webView)
                } else {
                    existing.panel.orderFrontRegardless()
                }
                existing.panel.invalidateShadow()
                return (200, ["ok": true, "visible": true, "appId": appId, "windowId": windowId])
            }
        }

        if let urlStr = params["url"] as? String, !urlStr.isEmpty {
            return open(params: params)
        }

        return (400, ["ok": false, "visible": false, "error": "Floating panel for '\(key)' not created and no url provided"])
    }

    /// Must be called on the main thread.
    func resize(params: [String: Any]) -> (status: Int, body: [String: Any]) {
        guard let appId = params["appId"] as? String, !appId.isEmpty else {
            return (400, ["ok": false, "error": "appId is required"])
        }
        let windowId = FloatingPanelManager.normalizeWindowId(params["windowId"])
        let key = FloatingPanelManager.panelKey(appId: appId, windowId: windowId)
        guard let entry = panels[key] else {
            return (404, ["ok": false, "error": "No floating panel found for '\(key)'"])
        }
        guard let w = numberValue(params["width"]), let h = numberValue(params["height"]) else {
            return (400, ["ok": false, "error": "width and height are required"])
        }

        if let customMinW = numberValue(params["minWidth"]) {
            entry.customMinWidth = CGFloat(max(40.0, customMinW))
            entry.panel.minSize = entry.effectiveMinSize()
        }
        if let customMinH = numberValue(params["minHeight"]) {
            entry.customMinHeight = CGFloat(max(40.0, customMinH))
            entry.panel.minSize = entry.effectiveMinSize()
        }
        if let op = numberValue(params["opacity"]) {
            entry.opacity = FloatingPanelManager.clampOpacity(op)
            entry.panel.alphaValue = entry.opacity
        }

        let animate = (params["animate"] as? Bool) ?? true
        let anchor = (params["anchor"] as? String)?.lowercased()
            ?? ((entry.mode == "capsule" || entry.mode == "spotlight") ? "top-center" : "top-left")
        let optX = numberValue(params["x"]).map { CGFloat($0) }
        let optY = numberValue(params["y"]).map { CGFloat($0) }

        let nextFrame = applyResize(
            entry: entry,
            width: CGFloat(w),
            height: CGFloat(h),
            animate: animate,
            anchor: anchor,
            topLeftX: optX,
            topLeftY: optY
        )
        let primaryMaxY = ScreenCoordinateConverter.livePrimaryScreenMaxY()
        let tl = ScreenCoordinateConverter.cocoaToTopLeft(nextFrame, primaryMaxY: primaryMaxY)
        return (200, [
            "ok": true,
            "appId": appId,
            "windowId": windowId,
            "x": Int(round(tl.origin.x)),
            "y": Int(round(tl.origin.y)),
            "width": Int(round(tl.size.width)),
            "height": Int(round(tl.size.height))
        ])
    }

    /// Must be called on the main thread.
    func setPosition(params: [String: Any]) -> (status: Int, body: [String: Any]) {
        guard let appId = params["appId"] as? String, !appId.isEmpty else {
            return (400, ["ok": false, "error": "appId is required"])
        }
        guard let x = numberValue(params["x"]), let y = numberValue(params["y"]) else {
            return (400, ["ok": false, "error": "x and y are required"])
        }
        let windowId = FloatingPanelManager.normalizeWindowId(params["windowId"])
        let key = FloatingPanelManager.panelKey(appId: appId, windowId: windowId)
        guard let entry = panels[key] else {
            return (404, ["ok": false, "error": "No floating panel found for '\(key)'"])
        }

        let primaryMaxY = ScreenCoordinateConverter.livePrimaryScreenMaxY()
        let liveScreens = ScreenCoordinateConverter.liveScreenFrames()
        let curSize = entry.panel.frame.size
        let nextFrame = FloatingPanelManager.computePositionedFrame(
            topLeftX: CGFloat(x),
            topLeftY: CGFloat(y),
            width: curSize.width,
            height: curSize.height,
            primaryMaxY: primaryMaxY,
            screenFrames: liveScreens,
            mode: entry.mode,
            minSize: entry.effectiveMinSize(),
            margin: 0
        )
        entry.panel.setFrameOrigin(nextFrame.origin)
        entry.panel.invalidateShadow()
        let finalTL = ScreenCoordinateConverter.cocoaToTopLeft(entry.panel.frame, primaryMaxY: primaryMaxY)
        return (200, [
            "ok": true,
            "appId": appId,
            "windowId": windowId,
            "x": Int(round(finalTL.origin.x)),
            "y": Int(round(finalTL.origin.y))
        ])
    }

    /// Must be called on the main thread.
    func hide(params: [String: Any]) -> (status: Int, body: [String: Any]) {
        guard let appId = params["appId"] as? String, !appId.isEmpty else {
            return (400, ["ok": false, "error": "appId is required"])
        }
        let hideAll = (params["closeAll"] as? Bool) ?? (params["hideAll"] as? Bool) ?? false
        if hideAll {
            let matching = panels.values.filter { $0.appId == appId }
            var hiddenIds: [String] = []
            for entry in matching {
                let wasVisible = entry.panel.isVisible
                entry.panel.orderOut(nil)
                hiddenIds.append(entry.windowId)
                if wasVisible {
                    onPanelClosed?(entry.appId, entry.windowId)
                }
            }
            return (200, ["ok": true, "visible": false, "appId": appId, "windowIds": hiddenIds])
        }
        let windowId = FloatingPanelManager.normalizeWindowId(params["windowId"])
        let key = FloatingPanelManager.panelKey(appId: appId, windowId: windowId)
        if let entry = panels[key] {
            let wasVisible = entry.panel.isVisible
            entry.panel.orderOut(nil)
            if wasVisible {
                onPanelClosed?(entry.appId, entry.windowId)
            }
        }
        return (200, ["ok": true, "visible": false, "appId": appId, "windowId": windowId])
    }

    /// Must be called on the main thread.
    func show(params: [String: Any]) -> (status: Int, body: [String: Any]) {
        guard let appId = params["appId"] as? String, !appId.isEmpty else {
            return (400, ["ok": false, "error": "appId is required"])
        }
        let windowId = FloatingPanelManager.normalizeWindowId(params["windowId"])
        let key = FloatingPanelManager.panelKey(appId: appId, windowId: windowId)
        guard let entry = panels[key] else {
            return (404, ["ok": false, "error": "No floating panel found for '\(key)'"])
        }

        if let op = numberValue(params["opacity"]) {
            entry.opacity = FloatingPanelManager.clampOpacity(op)
            entry.panel.alphaValue = entry.opacity
        }
        if params["x"] != nil || params["y"] != nil || params["width"] != nil || params["height"] != nil {
            let primaryMaxY = ScreenCoordinateConverter.livePrimaryScreenMaxY()
            let liveScreens = ScreenCoordinateConverter.liveScreenFrames()
            let curTL = ScreenCoordinateConverter.cocoaToTopLeft(entry.panel.frame, primaryMaxY: primaryMaxY)
            let effectiveMin = entry.effectiveMinSize()
            let targetW = numberValue(params["width"]).map { CGFloat(max(Double(effectiveMin.width), $0)) } ?? curTL.size.width
            let targetH = numberValue(params["height"]).map { CGFloat(max(Double(effectiveMin.height), $0)) } ?? curTL.size.height
            let targetX = numberValue(params["x"]).map { CGFloat($0) } ?? curTL.origin.x
            let targetY = numberValue(params["y"]).map { CGFloat($0) } ?? curTL.origin.y
            let nextRect = FloatingPanelManager.computePositionedFrame(
                topLeftX: targetX,
                topLeftY: targetY,
                width: targetW,
                height: targetH,
                primaryMaxY: primaryMaxY,
                screenFrames: liveScreens,
                mode: entry.mode,
                minSize: effectiveMin,
                margin: 0
            )
            entry.panel.setFrame(nextRect, display: true)
        }

        let shouldFocus = (params["focus"] as? Bool) ?? entry.focus
        if shouldFocus {
            entry.panel.styleMask.remove(.nonactivatingPanel)
            entry.lastFocusedAt = Date()
            activateAndFocus(panel: entry.panel, webView: entry.webView)
        } else {
            entry.panel.orderFrontRegardless()
        }
        entry.panel.invalidateShadow()
        return (200, ["ok": true, "visible": true, "appId": appId, "windowId": windowId])
    }

    /// Must be called on the main thread.
    func close(params: [String: Any]) -> (status: Int, body: [String: Any]) {
        guard let appId = params["appId"] as? String, !appId.isEmpty else {
            return (400, ["ok": false, "error": "appId is required"])
        }
        let closeAllForApp = (params["closeAll"] as? Bool) ?? false
        let explicitDestroy = params["destroy"] as? Bool

        if closeAllForApp {
            let matching = panels.values.filter { $0.appId == appId }
            var closedIds: [String] = []
            for entry in matching {
                let wasVisible = entry.panel.isVisible
                entry.panel.orderOut(nil)
                let shouldDestroy = explicitDestroy ?? (entry.windowId != "main")
                if shouldDestroy {
                    keyByWebView.removeValue(forKey: ObjectIdentifier(entry.webView))
                    panels.removeValue(forKey: entry.key)
                    entry.panel.contentView = nil
                }
                closedIds.append(entry.windowId)
                if wasVisible {
                    onPanelClosed?(entry.appId, entry.windowId)
                }
            }
            return (200, [
                "ok": true,
                "visible": false,
                "appId": appId,
                "closedCount": closedIds.count,
                "closedWindowIds": closedIds
            ])
        }

        let windowId = FloatingPanelManager.normalizeWindowId(params["windowId"])
        let key = FloatingPanelManager.panelKey(appId: appId, windowId: windowId)
        if let entry = panels[key] {
            let wasVisible = entry.panel.isVisible
            entry.panel.orderOut(nil)
            let shouldDestroy = explicitDestroy ?? (entry.windowId != "main")
            if shouldDestroy {
                keyByWebView.removeValue(forKey: ObjectIdentifier(entry.webView))
                panels.removeValue(forKey: key)
                entry.panel.contentView = nil
            }
            if wasVisible {
                onPanelClosed?(entry.appId, entry.windowId)
            }
        }
        return (200, ["ok": true, "visible": false, "appId": appId, "windowId": windowId])
    }

    /// Must be called on the main thread.
    func listDescriptors(appIdFilter: String? = nil) -> [[String: Any]] {
        let primaryMaxY = ScreenCoordinateConverter.livePrimaryScreenMaxY()
        let filtered = panels.values.filter { entry in
            guard let f = appIdFilter, !f.isEmpty else { return true }
            return entry.appId == f
        }
        return filtered
            .sorted { $0.key < $1.key }
            .map { entry in
                let tl = ScreenCoordinateConverter.cocoaToTopLeft(entry.panel.frame, primaryMaxY: primaryMaxY)
                return [
                    "key": entry.key,
                    "appId": entry.appId,
                    "windowId": entry.windowId,
                    "visible": entry.panel.isVisible,
                    "mode": entry.mode,
                    "title": entry.title,
                    "url": entry.url,
                    "x": Int(round(tl.origin.x)),
                    "y": Int(round(tl.origin.y)),
                    "width": Int(round(tl.size.width)),
                    "height": Int(round(tl.size.height)),
                    "opacity": Double(entry.opacity)
                ]
            }
    }

    func closeAll() {
        for (_, entry) in panels {
            entry.panel.orderOut(nil)
            entry.panel.contentView = nil
        }
        panels.removeAll()
        keyByWebView.removeAll()
    }

    private func clampFrame(
        _ frame: NSRect,
        to screen: NSScreen?,
        mode: String,
        minSize overrideMin: NSSize? = nil,
        margin: CGFloat = 8
    ) -> NSRect {
        let visible = (screen ?? NSScreen.main)?.visibleFrame ?? NSRect(x: 0, y: 0, width: 1280, height: 800)
        return FloatingPanelManager.computeClampedFrame(
            frame,
            visibleFrame: visible,
            mode: mode,
            minSize: overrideMin,
            margin: margin
        )
    }

    @discardableResult
    private func applyResize(
        entry: PanelEntry,
        width: CGFloat,
        height: CGFloat,
        animate: Bool,
        anchor: String,
        topLeftX: CGFloat? = nil,
        topLeftY: CGFloat? = nil
    ) -> NSRect {
        let panel = entry.panel
        let effectiveMin = entry.effectiveMinSize()
        let nextFrame: NSRect

        if topLeftX != nil || topLeftY != nil {
            let primaryMaxY = ScreenCoordinateConverter.livePrimaryScreenMaxY()
            let liveScreens = ScreenCoordinateConverter.liveScreenFrames()
            let curTL = ScreenCoordinateConverter.cocoaToTopLeft(panel.frame, primaryMaxY: primaryMaxY)
            let targetX = topLeftX ?? curTL.origin.x
            let targetY = topLeftY ?? curTL.origin.y
            nextFrame = FloatingPanelManager.computePositionedFrame(
                topLeftX: targetX,
                topLeftY: targetY,
                width: width,
                height: height,
                primaryMaxY: primaryMaxY,
                screenFrames: liveScreens,
                mode: entry.mode,
                minSize: effectiveMin,
                margin: 0
            )
        } else {
            let screen = panel.screen ?? NSScreen.main
            let visible = screen?.visibleFrame ?? NSRect(x: 0, y: 0, width: 1280, height: 800)
            nextFrame = FloatingPanelManager.computeResizedFrame(
                currentFrame: panel.frame,
                width: width,
                height: height,
                visibleFrame: visible,
                mode: entry.mode,
                anchor: anchor,
                minSize: effectiveMin
            )
        }

        if animate {
            NSAnimationContext.runAnimationGroup({ ctx in
                ctx.duration = 0.18
                ctx.timingFunction = CAMediaTimingFunction(name: .easeOut)
                panel.animator().setFrame(nextFrame, display: true)
            }, completionHandler: { [weak panel] in
                DispatchQueue.main.async {
                    panel?.invalidateShadow()
                }
            })
        } else {
            panel.setFrame(nextFrame, display: true)
            panel.invalidateShadow()
        }
        return nextFrame
    }

    // MARK: NSWindowDelegate

    func windowDidResize(_ notification: Notification) {
        if let win = notification.object as? NSWindow {
            win.invalidateShadow()
        }
    }

    func windowShouldClose(_ sender: NSWindow) -> Bool {
        sender.orderOut(nil)
        if let match = panels.values.first(where: { $0.panel === sender }) {
            let appId = match.appId
            let windowId = match.windowId
            if windowId != "main" {
                keyByWebView.removeValue(forKey: ObjectIdentifier(match.webView))
                panels.removeValue(forKey: match.key)
                match.panel.contentView = nil
            }
            onPanelClosed?(appId, windowId)
        }
        return false
    }

    func windowDidResignKey(_ notification: Notification) {
        guard let win = notification.object as? NSWindow,
              let entry = panels.values.first(where: { $0.panel === win }) else {
            return
        }
        guard entry.hideOnBlur, entry.panel.isVisible else { return }
        if let focusedAt = entry.lastFocusedAt, Date().timeIntervalSince(focusedAt) < 0.15 {
            return
        }
        entry.panel.orderOut(nil)
        onPanelClosed?(entry.appId, entry.windowId)
    }

    // MARK: WKNavigationDelegate

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        if let key = keyByWebView[ObjectIdentifier(webView)],
           let entry = panels[key] {
            entry.containerView.applyChrome()
            entry.panel.invalidateShadow()
        }
    }

    // MARK: WKScriptMessageHandler

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.name == "dshFloating",
              let body = message.body as? [String: Any],
              let id = body["id"] as? Int,
              let method = body["method"] as? String,
              let wv = message.webView,
              let key = keyByWebView[ObjectIdentifier(wv)],
              let entry = panels[key] else {
            return
        }
        let params = body["params"] as? [String: Any] ?? [:]

        func resolve(_ ok: Bool, _ payload: Any) {
            let js = "window.__dshFloatingResolve && window.__dshFloatingResolve(\(id), \(ok ? "true" : "false"), \(jsonStringify(payload)));"
            DispatchQueue.main.async {
                wv.evaluateJavaScript(js, completionHandler: nil)
            }
        }

        switch method {
        case "resize":
            guard let w = numberValue(params["width"]), let h = numberValue(params["height"]) else {
                resolve(false, ["message": "width and height are required"])
                return
            }
            let animate = (params["animate"] as? Bool) ?? true
            let anchor = (params["anchor"] as? String)?.lowercased()
                ?? ((entry.mode == "capsule" || entry.mode == "spotlight") ? "top-center" : "top-left")
            let optX = numberValue(params["x"]).map { CGFloat($0) }
            let optY = numberValue(params["y"]).map { CGFloat($0) }
            let next = applyResize(
                entry: entry,
                width: CGFloat(w),
                height: CGFloat(h),
                animate: animate,
                anchor: anchor,
                topLeftX: optX,
                topLeftY: optY
            )
            let primaryMaxY = ScreenCoordinateConverter.livePrimaryScreenMaxY()
            let tl = ScreenCoordinateConverter.cocoaToTopLeft(next, primaryMaxY: primaryMaxY)
            resolve(true, [
                "ok": true,
                "windowId": entry.windowId,
                "x": Int(round(tl.origin.x)),
                "y": Int(round(tl.origin.y)),
                "width": Int(round(tl.size.width)),
                "height": Int(round(tl.size.height))
            ])

        case "close":
            let appId = entry.appId
            let windowId = entry.windowId
            entry.panel.orderOut(nil)
            onPanelClosed?(appId, windowId)
            resolve(true, ["ok": true, "windowId": windowId])
            if windowId != "main" {
                let webViewId = ObjectIdentifier(wv)
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.05) { [weak self] in
                    guard let self = self, let current = self.panels[key], current === entry else { return }
                    self.keyByWebView.removeValue(forKey: webViewId)
                    self.panels.removeValue(forKey: key)
                    current.panel.contentView = nil
                }
            }

        case "setPosition":
            guard let x = numberValue(params["x"]), let y = numberValue(params["y"]) else {
                resolve(false, ["message": "x and y are required"])
                return
            }
            let primaryMaxY = ScreenCoordinateConverter.livePrimaryScreenMaxY()
            let liveScreens = ScreenCoordinateConverter.liveScreenFrames()
            let curSize = entry.panel.frame.size
            let nextFrame = FloatingPanelManager.computePositionedFrame(
                topLeftX: CGFloat(x),
                topLeftY: CGFloat(y),
                width: curSize.width,
                height: curSize.height,
                primaryMaxY: primaryMaxY,
                screenFrames: liveScreens,
                mode: entry.mode,
                minSize: entry.effectiveMinSize(),
                margin: 0
            )
            entry.panel.setFrameOrigin(nextFrame.origin)
            entry.panel.invalidateShadow()
            let finalTL = ScreenCoordinateConverter.cocoaToTopLeft(entry.panel.frame, primaryMaxY: primaryMaxY)
            resolve(true, [
                "ok": true,
                "windowId": entry.windowId,
                "x": Int(round(finalTL.origin.x)),
                "y": Int(round(finalTL.origin.y))
            ])

        case "setOpacity":
            guard let rawOpacity = numberValue(params["opacity"]) else {
                resolve(false, ["message": "opacity is required"])
                return
            }
            let clamped = FloatingPanelManager.clampOpacity(rawOpacity)
            entry.opacity = clamped
            entry.panel.alphaValue = clamped
            resolve(true, ["ok": true, "windowId": entry.windowId, "opacity": Double(clamped)])

        case "setTheme":
            let theme = (params["theme"] as? String)?.trimmingCharacters(in: .whitespacesAndNewlines).lowercased() ?? ""
            let nextAppearance: NSAppearance?
            switch theme {
            case "dark":
                nextAppearance = NSAppearance(named: .darkAqua)
            case "light":
                nextAppearance = NSAppearance(named: .aqua)
            default:
                nextAppearance = nil
            }
            if entry.panel.appearance?.name != nextAppearance?.name {
                entry.panel.appearance = nextAppearance
                entry.containerView.applyChrome()
                entry.panel.invalidateShadow()
            }
            resolve(true, ["ok": true])

        case "startDrag":
            if entry.movable {
                let leftButtonHeld = (NSEvent.pressedMouseButtons & 1) != 0
                let savedEvent: NSEvent? = {
                    if let ev = entry.webView.lastLeftMouseDownEvent, ev.window === entry.panel {
                        return ev
                    }
                    return nil
                }()
                let dragEvent = savedEvent ?? NSApp.currentEvent
                if leftButtonHeld, let event = dragEvent,
                   event.type == .leftMouseDown || event.type == .leftMouseDragged {
                    entry.webView.clearLastLeftMouseDown()
                    entry.panel.performDrag(with: event)
                }
            }
            resolve(true, ["ok": true])

        case "focus":
            entry.focus = true
            entry.panel.styleMask.remove(.nonactivatingPanel)
            entry.lastFocusedAt = Date()
            activateAndFocus(panel: entry.panel, webView: entry.webView)
            resolve(true, ["ok": true])

        case "setHideOnBlur":
            if let hob = params["hideOnBlur"] as? Bool {
                entry.hideOnBlur = hob
            }
            resolve(true, ["ok": true, "hideOnBlur": entry.hideOnBlur])

        default:
            resolve(false, ["message": "Unknown dshFloating method: \(method)"])
        }
    }

    // MARK: WKUIDelegate

    func webView(
        _ webView: WKWebView,
        createWebViewWith configuration: WKWebViewConfiguration,
        for navigationAction: WKNavigationAction,
        windowFeatures: WKWindowFeatures
    ) -> WKWebView? {
        if let url = navigationAction.request.url,
           let scheme = url.scheme?.lowercased(),
           ["http", "https", "mailto", "dsh"].contains(scheme) {
            NSWorkspace.shared.open(url)
        }
        return nil
    }

    func webView(
        _ webView: WKWebView,
        runOpenPanelWith parameters: WKOpenPanelParameters,
        initiatedByFrame frame: WKFrameInfo,
        completionHandler: @escaping ([URL]?) -> Void
    ) {
        let openPanel = NSOpenPanel()
        openPanel.canChooseFiles = true
        openPanel.canChooseDirectories = parameters.allowsDirectories
        openPanel.allowsMultipleSelection = parameters.allowsMultipleSelection
        let res = openPanel.runModal()
        completionHandler(res == .OK ? openPanel.urls : nil)
    }
}

// MARK: - Loopback HTTP Control Server (127.0.0.1)

struct HTTPControlRequest {
    let method: String
    let path: String
    let query: [String: String]
    let headers: [String: String]
    let body: Data
}

struct HTTPControlResponse {
    let statusCode: Int
    let statusText: String
    let body: [String: Any]

    static func json(_ statusCode: Int, _ body: [String: Any]) -> HTTPControlResponse {
        let text: String
        switch statusCode {
        case 200: text = "OK"
        case 204: text = "No Content"
        case 400: text = "Bad Request"
        case 401: text = "Unauthorized"
        case 403: text = "Forbidden"
        case 404: text = "Not Found"
        case 405: text = "Method Not Allowed"
        case 408: text = "Request Timeout"
        default: text = "Internal Server Error"
        }
        return HTTPControlResponse(statusCode: statusCode, statusText: text, body: body)
    }
}

final class HelperHTTPServer {
    private let requestedPort: UInt16
    private let expectedToken: String
    private let handler: (HTTPControlRequest) -> HTTPControlResponse
    private var listenFD: Int32 = -1
    private(set) var port: UInt16 = 0
    private var running = false
    private let acceptQueue = DispatchQueue(label: "com.deepseek.dsh.helper.http.accept", qos: .userInitiated)
    private let workerQueue = DispatchQueue(label: "com.deepseek.dsh.helper.http.worker", qos: .userInitiated, attributes: .concurrent)

    init(port: UInt16, token: String, handler: @escaping (HTTPControlRequest) -> HTTPControlResponse) {
        self.requestedPort = port
        self.expectedToken = token
        self.handler = handler
    }

    func start() throws -> UInt16 {
        let fd = Darwin.socket(AF_INET, SOCK_STREAM, 0)
        guard fd >= 0 else {
            throw NSError(domain: "HelperHTTPServer", code: Int(errno), userInfo: [NSLocalizedDescriptionKey: "Failed to create socket"])
        }

        var yes: Int32 = 1
        setsockopt(fd, SOL_SOCKET, SO_REUSEADDR, &yes, socklen_t(MemoryLayout<Int32>.size))

        var addr = sockaddr_in()
        addr.sin_len = UInt8(MemoryLayout<sockaddr_in>.size)
        addr.sin_family = sa_family_t(AF_INET)
        addr.sin_port = requestedPort.bigEndian
        addr.sin_addr = in_addr(s_addr: inet_addr("127.0.0.1"))

        let bindRes = withUnsafePointer(to: &addr) {
            $0.withMemoryRebound(to: sockaddr.self, capacity: 1) {
                Darwin.bind(fd, $0, socklen_t(MemoryLayout<sockaddr_in>.size))
            }
        }
        guard bindRes == 0 else {
            Darwin.close(fd)
            throw NSError(domain: "HelperHTTPServer", code: Int(errno), userInfo: [NSLocalizedDescriptionKey: "Failed to bind 127.0.0.1:\(requestedPort)"])
        }

        guard Darwin.listen(fd, 64) == 0 else {
            Darwin.close(fd)
            throw NSError(domain: "HelperHTTPServer", code: Int(errno), userInfo: [NSLocalizedDescriptionKey: "Failed to listen on loopback socket"])
        }

        var boundAddr = sockaddr_in()
        var boundLen = socklen_t(MemoryLayout<sockaddr_in>.size)
        let sockNameRes = withUnsafeMutablePointer(to: &boundAddr) {
            $0.withMemoryRebound(to: sockaddr.self, capacity: 1) {
                Darwin.getsockname(fd, $0, &boundLen)
            }
        }
        guard sockNameRes == 0 else {
            Darwin.close(fd)
            throw NSError(domain: "HelperHTTPServer", code: Int(errno), userInfo: [NSLocalizedDescriptionKey: "getsockname failed"])
        }

        self.listenFD = fd
        self.port = UInt16(bigEndian: boundAddr.sin_port)
        self.running = true

        acceptQueue.async { [weak self] in
            self?.acceptLoop()
        }
        return self.port
    }

    func stop() {
        running = false
        if listenFD >= 0 {
            Darwin.shutdown(listenFD, SHUT_RDWR)
            Darwin.close(listenFD)
            listenFD = -1
        }
    }

    private func acceptLoop() {
        while running && listenFD >= 0 {
            var clientAddr = sockaddr_in()
            var clientLen = socklen_t(MemoryLayout<sockaddr_in>.size)
            let clientFD = withUnsafeMutablePointer(to: &clientAddr) {
                $0.withMemoryRebound(to: sockaddr.self, capacity: 1) {
                    Darwin.accept(listenFD, $0, &clientLen)
                }
            }
            if clientFD < 0 {
                if !running { break }
                continue
            }
            workerQueue.async { [weak self] in
                self?.handleClient(fd: clientFD)
            }
        }
    }

    private func handleClient(fd: Int32) {
        defer { Darwin.close(fd) }

        var nosig: Int32 = 1
        setsockopt(fd, SOL_SOCKET, SO_NOSIGPIPE, &nosig, socklen_t(MemoryLayout<Int32>.size))

        var tv = timeval(tv_sec: 15, tv_usec: 0)
        setsockopt(fd, SOL_SOCKET, SO_RCVTIMEO, &tv, socklen_t(MemoryLayout<timeval>.size))

        let headerDelimiter = Data([13, 10, 13, 10]) // \r\n\r\n
        var buffer = Data()
        var chunk = [UInt8](repeating: 0, count: 8192)
        var headerEndRange: Range<Data.Index>? = nil

        while buffer.count < 65536 {
            let n = Darwin.recv(fd, &chunk, chunk.count, 0)
            if n <= 0 { break }
            buffer.append(chunk, count: n)
            if let r = buffer.range(of: headerDelimiter) {
                headerEndRange = r
                break
            }
        }

        guard let hdrRange = headerEndRange,
              let headerStr = String(data: buffer[..<hdrRange.lowerBound], encoding: .utf8),
              let firstLine = headerStr.split(separator: "\r\n", maxSplits: 1).first else {
            sendResponse(fd: fd, response: .json(400, ["ok": false, "error": "Bad Request"]))
            return
        }

        let parts = firstLine.split(separator: " ")
        guard parts.count >= 2 else {
            sendResponse(fd: fd, response: .json(400, ["ok": false, "error": "Bad Request"]))
            return
        }

        let method = String(parts[0]).uppercased()
        let rawTarget = String(parts[1])
        let targetParts = rawTarget.split(separator: "?", maxSplits: 1)
        let pathOnly = targetParts.first.map(String.init) ?? "/"
        var queryMap: [String: String] = [:]
        if targetParts.count > 1,
           let comps = URLComponents(string: "http://127.0.0.1\(rawTarget)") {
            for item in comps.queryItems ?? [] {
                queryMap[item.name] = item.value ?? ""
            }
        }

        var headers: [String: String] = [:]
        for line in headerStr.components(separatedBy: "\r\n").dropFirst() {
            if line.isEmpty { break }
            if let colon = line.firstIndex(of: ":") {
                let k = line[..<colon].trimmingCharacters(in: .whitespaces).lowercased()
                let v = line[line.index(after: colon)...].trimmingCharacters(in: .whitespaces)
                headers[k] = v
            }
        }

        if method == "OPTIONS" {
            sendRaw(fd: fd, raw: Data("HTTP/1.1 204 No Content\r\nContent-Length: 0\r\nConnection: close\r\n\r\n".utf8))
            return
        }

        // Authenticate Bearer token or X-DSH-Helper-Token before reading large bodies
        let authHeader = headers["authorization"] ?? ""
        let helperTokenHeader = headers["x-dsh-helper-token"] ?? ""
        let expectedAuth = "Bearer \(expectedToken)"
        let authorized = !expectedToken.isEmpty && (
            timingSafeEqual(authHeader, expectedAuth) ||
            timingSafeEqual(helperTokenHeader, expectedToken)
        )
        guard authorized else {
            sendResponse(fd: fd, response: .json(401, ["ok": false, "error": "Unauthorized"]))
            return
        }

        if headers["expect"]?.lowercased() == "100-continue" {
            sendRaw(fd: fd, raw: Data("HTTP/1.1 100 Continue\r\n\r\n".utf8))
        }

        let contentLength = Int(headers["content-length"] ?? "0") ?? 0
        let maxBodyBytes = 32 * 1024 * 1024
        if contentLength < 0 || contentLength > maxBodyBytes {
            sendResponse(fd: fd, response: .json(400, ["ok": false, "error": "Invalid Content-Length"]))
            return
        }

        var bodyData = Data(buffer[hdrRange.upperBound...])
        while bodyData.count < contentLength {
            let remaining = contentLength - bodyData.count
            let toRead = min(chunk.count, remaining)
            let n = Darwin.recv(fd, &chunk, toRead, 0)
            if n <= 0 { break }
            bodyData.append(chunk, count: n)
        }
        if bodyData.count > contentLength && contentLength > 0 {
            bodyData = bodyData.prefix(contentLength)
        }

        let req = HTTPControlRequest(method: method, path: pathOnly, query: queryMap, headers: headers, body: bodyData)
        let resp = handler(req)
        sendResponse(fd: fd, response: resp)
    }

    private func sendResponse(fd: Int32, response: HTTPControlResponse) {
        let jsonStr = jsonStringify(response.body)
        let bodyData = Data(jsonStr.utf8)
        let header = "HTTP/1.1 \(response.statusCode) \(response.statusText)\r\n" +
            "Content-Type: application/json; charset=utf-8\r\n" +
            "Content-Length: \(bodyData.count)\r\n" +
            "Cache-Control: no-store\r\n" +
            "Connection: close\r\n\r\n"
        var raw = Data(header.utf8)
        raw.append(bodyData)
        sendRaw(fd: fd, raw: raw)
    }

    private func sendRaw(fd: Int32, raw: Data) {
        raw.withUnsafeBytes { rawBuf in
            guard let base = rawBuf.baseAddress else { return }
            var totalSent = 0
            while totalSent < raw.count {
                let n = Darwin.send(fd, base.advanced(by: totalSent), raw.count - totalSent, 0)
                if n <= 0 { break }
                totalSent += n
            }
        }
    }
}

// MARK: - Helper Application Delegate & Router

final class HelperAppDelegate: NSObject, NSApplicationDelegate {
    let options: HelperCLIOptions
    let token: String
    let runtimeFilePath: String
    let binarySha: String
    let eventPoster: BridgeEventPoster
    let micManager = MicCaptureManager()
    let audioCaptureManager = AudioSessionCaptureManager()
    let hotkeyManager = HelperHotkeyManager()
    let floatingManager = FloatingPanelManager()
    var httpServer: HelperHTTPServer?
    private var signalSources: [DispatchSourceSignal] = []

    init(options: HelperCLIOptions) {
        self.options = options
        self.token = options.helperToken.isEmpty ? randomHexToken(byteCount: 32) : options.helperToken
        self.runtimeFilePath = options.runtimeFile.isEmpty
            ? expandTilde("~/.dsh/app-center/helper-runtime.json")
            : options.runtimeFile
        self.binarySha = computeBinarySha256(override: options.binaryShaOverride)
        self.eventPoster = BridgeEventPoster(bridgeUrl: options.bridgeUrl, helperToken: self.token)
        super.init()
    }

    func applicationDidFinishLaunching(_ notification: Notification) {
        setupMinimalEditMenu()
        installShutdownSignals()

        micManager.onEvent = { [weak self] payload in
            self?.eventPoster.postEvent(payload)
        }

        audioCaptureManager.onEvent = { [weak self] payload in
            self?.eventPoster.postEvent(payload)
        }

        hotkeyManager.onTrigger = { [weak self] bindingId, appId, action, shortcut in
            self?.eventPoster.postEvent([
                "type": "hotkey:triggered",
                "bindingId": bindingId,
                "appId": appId,
                "action": action,
                "shortcut": shortcut,
                "phase": "down"
            ])
        }

        floatingManager.onPanelClosed = { [weak self] appId, windowId in
            self?.eventPoster.postEvent([
                "type": "floating:closed",
                "appId": appId,
                "windowId": windowId
            ])
        }

        let server = HelperHTTPServer(port: options.controlPort, token: token) { [weak self] req in
            guard let self = self else {
                return .json(500, ["ok": false, "error": "Helper shutting down"])
            }
            return self.handleRequest(req)
        }

        do {
            let boundPort = try server.start()
            self.httpServer = server

            let runtimePayload: [String: Any] = [
                "pid": Int(getpid()),
                "port": Int(boundPort),
                "token": token,
                "binarySha": binarySha,
                "capabilities": HELPER_CAPABILITIES
            ]
            try writeRuntimeFile(path: runtimeFilePath, payload: runtimePayload)

            var readyLine = runtimePayload
            readyLine["ready"] = true
            print(jsonStringify(readyLine))
            fflush(stdout)
        } catch {
            fputs("Helper startup failed: \(error.localizedDescription)\n", stderr)
            fflush(stderr)
            NSApp.terminate(nil)
        }
    }

    func applicationWillTerminate(_ notification: Notification) {
        cleanup()
    }

    private func setupMinimalEditMenu() {
        // Enables Cmd+C/V/X/A/Z inside floating WKWebView text fields even in accessory mode
        let mainMenu = NSMenu()
        let appItem = NSMenuItem()
        appItem.submenu = NSMenu(title: "DSH App Center Helper")
        mainMenu.addItem(appItem)

        let editItem = NSMenuItem()
        let editMenu = NSMenu(title: "Edit")
        editMenu.addItem(NSMenuItem(title: "Undo", action: Selector(("undo:")), keyEquivalent: "z"))
        editMenu.addItem(NSMenuItem(title: "Redo", action: Selector(("redo:")), keyEquivalent: "Z"))
        editMenu.addItem(NSMenuItem.separator())
        editMenu.addItem(NSMenuItem(title: "Cut", action: #selector(NSText.cut(_:)), keyEquivalent: "x"))
        editMenu.addItem(NSMenuItem(title: "Copy", action: #selector(NSText.copy(_:)), keyEquivalent: "c"))
        editMenu.addItem(NSMenuItem(title: "Paste", action: #selector(NSText.paste(_:)), keyEquivalent: "v"))
        editMenu.addItem(NSMenuItem(title: "Select All", action: #selector(NSText.selectAll(_:)), keyEquivalent: "a"))
        editItem.submenu = editMenu
        mainMenu.addItem(editItem)

        NSApp.mainMenu = mainMenu
    }

    private func installShutdownSignals() {
        for sig in [SIGINT, SIGTERM] {
            Darwin.signal(sig, SIG_IGN)
            let src = DispatchSource.makeSignalSource(signal: sig, queue: .main)
            src.setEventHandler { [weak self] in
                self?.cleanup()
                NSApp.terminate(nil)
            }
            src.resume()
            signalSources.append(src)
        }
    }

    private func cleanup() {
        for src in signalSources { src.cancel() }
        signalSources.removeAll()
        _ = micManager.cancel()
        _ = audioCaptureManager.cancel()
        hotkeyManager.unregisterAll()
        floatingManager.closeAll()
        httpServer?.stop()
        httpServer = nil

        // Remove runtime-file only if it still points to our PID
        let myPid = Int(getpid())
        if let data = try? Data(contentsOf: URL(fileURLWithPath: runtimeFilePath)),
           let obj = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
           (obj["pid"] as? Int) == myPid {
            try? FileManager.default.removeItem(atPath: runtimeFilePath)
        }
    }

    private func parseJSONBody(_ data: Data) -> [String: Any]? {
        if data.isEmpty { return [:] }
        return (try? JSONSerialization.jsonObject(with: data, options: [])) as? [String: Any]
    }

    private func handleRequest(_ req: HTTPControlRequest) -> HTTPControlResponse {
        switch (req.method, req.path) {
        case ("GET", "/helper/health"):
            let (hotkeys, panels) = runOnMainSync {
                (self.hotkeyManager.listDescriptors(), self.floatingManager.listDescriptors())
            }
            return .json(200, [
                "ok": true,
                "pid": Int(getpid()),
                "micPermission": micManager.permissionStatusString(),
                "systemAudioBackend": AudioSourceEnumerator.systemAudioBackend,
                "accessibilityTrusted": AXIsProcessTrusted(),
                "screenRecordingGranted": CGPreflightScreenCaptureAccess(),
                "capabilities": HELPER_CAPABILITIES,
                "hotkeys": hotkeys,
                "floatingPanels": panels
            ])

        case ("POST", "/helper/permissions/open"):
            guard let body = parseJSONBody(req.body) else {
                return .json(400, ["ok": false, "error": "Invalid JSON body"])
            }
            guard let permission = body["permission"] as? String, !permission.isEmpty else {
                return .json(400, ["ok": false, "error": "permission is required"])
            }
            let res = PermissionSettingsHelper.openPane(permission: permission)
            return .json(res.status, res.body)

        case ("POST", "/helper/capture/screen"):
            guard let body = parseJSONBody(req.body) else {
                return .json(400, ["ok": false, "error": "Invalid JSON body"])
            }
            let res = ScreenCaptureCollector.capture(params: body)
            return .json(res.status, res.body)

        case ("POST", "/helper/ocr/apple"):
            guard let body = parseJSONBody(req.body) else {
                return .json(400, ["ok": false, "error": "Invalid JSON body"])
            }
            let res = AppleVisionOcrEngine.recognize(params: body)
            return .json(res.status, res.body)

        case ("GET", "/helper/clipboard/read"):
            return .json(200, ClipboardManager.read())

        case ("POST", "/helper/clipboard/write"):
            guard let body = parseJSONBody(req.body) else {
                return .json(400, ["ok": false, "error": "Invalid JSON body"])
            }
            guard let text = body["text"] as? String else {
                return .json(400, ["ok": false, "error": "text is required"])
            }
            let res = ClipboardManager.write(text: text)
            return .json(res.status, res.body)

        case ("POST", "/helper/capture/selection"):
            let res = SelectionCaptureCollector.capture()
            return .json(res.status, res.body)

        case ("POST", "/helper/mic/start"):
            let result = micManager.start()
            return .json(result.status, result.body)

        case ("GET", "/helper/mic/level"):
            return .json(200, micManager.level())

        case ("POST", "/helper/mic/stop"):
            let result = micManager.stop()
            return .json(result.status, result.body)

        case ("POST", "/helper/mic/cancel"):
            return .json(200, micManager.cancel())

        case ("POST", "/helper/mic/auto-listen/start"):
            guard let body = parseJSONBody(req.body) else {
                return .json(400, ["ok": false, "error": "Invalid JSON body"])
            }
            let result = micManager.startAutoListen(params: body)
            return .json(result.status, result.body)

        case ("POST", "/helper/mic/auto-listen/pause"):
            let result = micManager.pauseAutoListen()
            return .json(result.status, result.body)

        case ("POST", "/helper/mic/auto-listen/resume"):
            let result = micManager.resumeAutoListen()
            return .json(result.status, result.body)

        case ("POST", "/helper/mic/auto-listen/stop"):
            let result = micManager.stopAutoListen()
            return .json(result.status, result.body)

        case ("GET", "/helper/audio/sources"):
            return .json(200, AudioSourceEnumerator.listSources(micPermission: micManager.permissionStatusString()))

        case ("GET", "/helper/audio/capture/status"):
            return .json(200, audioCaptureManager.status())

        case ("POST", "/helper/audio/capture/start"):
            guard let body = parseJSONBody(req.body) else {
                return .json(400, ["ok": false, "error": "Invalid JSON body"])
            }
            let result = audioCaptureManager.start(params: body, micManager: micManager)
            return .json(result.status, result.body)

        case ("POST", "/helper/audio/capture/pause"):
            let result = audioCaptureManager.pause()
            return .json(result.status, result.body)

        case ("POST", "/helper/audio/capture/resume"):
            let result = audioCaptureManager.resume()
            return .json(result.status, result.body)

        case ("POST", "/helper/audio/capture/stop"):
            let result = audioCaptureManager.stop()
            return .json(result.status, result.body)

        case ("POST", "/helper/audio/capture/cancel"):
            return .json(200, audioCaptureManager.cancel())

        case ("POST", "/helper/audio/decode"):
            guard let body = parseJSONBody(req.body) else {
                return .json(400, ["ok": false, "error": "Invalid JSON body"])
            }
            let result = NativeAudioDecoder.decode(params: body)
            return .json(result.status, result.body)

        case ("POST", "/helper/hotkeys/sync"):
            guard let body = parseJSONBody(req.body) else {
                return .json(400, ["ok": false, "error": "Invalid JSON body"])
            }
            let rawBindings = body["bindings"] as? [[String: Any]] ?? []
            var inputs: [HotkeyBindingInput] = []
            for item in rawBindings {
                guard let id = item["id"] as? String, !id.isEmpty,
                      let shortcut = item["shortcut"] as? String, !shortcut.isEmpty else {
                    continue
                }
                let appId = (item["appId"] as? String) ?? ""
                let action = (item["action"] as? String) ?? "custom"
                let enabled = (item["enabled"] as? Bool) ?? true
                inputs.append(HotkeyBindingInput(
                    id: id,
                    appId: appId,
                    shortcut: shortcut,
                    action: action,
                    enabled: enabled
                ))
            }
            let syncRes = DispatchQueue.main.sync {
                self.hotkeyManager.sync(bindings: inputs)
            }
            return .json(200, [
                "ok": true,
                "registered": syncRes.registered,
                "conflicts": syncRes.conflicts
            ])

        case ("POST", "/helper/floating/open"):
            guard let body = parseJSONBody(req.body) else {
                return .json(400, ["ok": false, "error": "Invalid JSON body"])
            }
            let res = DispatchQueue.main.sync {
                self.floatingManager.open(params: body)
            }
            return .json(res.status, res.body)

        case ("POST", "/helper/floating/toggle"):
            guard let body = parseJSONBody(req.body) else {
                return .json(400, ["ok": false, "error": "Invalid JSON body"])
            }
            let res = DispatchQueue.main.sync {
                self.floatingManager.toggle(params: body)
            }
            return .json(res.status, res.body)

        case ("POST", "/helper/floating/resize"):
            guard let body = parseJSONBody(req.body) else {
                return .json(400, ["ok": false, "error": "Invalid JSON body"])
            }
            let res = DispatchQueue.main.sync {
                self.floatingManager.resize(params: body)
            }
            return .json(res.status, res.body)

        case ("POST", "/helper/floating/close"):
            guard let body = parseJSONBody(req.body) else {
                return .json(400, ["ok": false, "error": "Invalid JSON body"])
            }
            let res = DispatchQueue.main.sync {
                self.floatingManager.close(params: body)
            }
            return .json(res.status, res.body)

        case ("POST", "/helper/floating/hide"):
            guard let body = parseJSONBody(req.body) else {
                return .json(400, ["ok": false, "error": "Invalid JSON body"])
            }
            let res = DispatchQueue.main.sync {
                self.floatingManager.hide(params: body)
            }
            return .json(res.status, res.body)

        case ("POST", "/helper/floating/show"):
            guard let body = parseJSONBody(req.body) else {
                return .json(400, ["ok": false, "error": "Invalid JSON body"])
            }
            let res = DispatchQueue.main.sync {
                self.floatingManager.show(params: body)
            }
            return .json(res.status, res.body)

        case ("POST", "/helper/floating/set-position"):
            guard let body = parseJSONBody(req.body) else {
                return .json(400, ["ok": false, "error": "Invalid JSON body"])
            }
            let res = DispatchQueue.main.sync {
                self.floatingManager.setPosition(params: body)
            }
            return .json(res.status, res.body)

        case ("GET", "/helper/floating/list"):
            let appIdFilter = req.query["appId"]
            let windows = DispatchQueue.main.sync {
                self.floatingManager.listDescriptors(appIdFilter: appIdFilter)
            }
            return .json(200, [
                "ok": true,
                "windows": windows,
                "floatingPanels": windows
            ])

        default:
            return .json(404, ["ok": false, "error": "Not found: \(req.method) \(req.path)"])
        }
    }
}

// MARK: - Headless Self-Test Runner

func runHelperSelfTests() -> Int32 {
    var checks: [(String, Bool, String)] = []
    func assertCheck(_ name: String, _ cond: Bool, _ detail: String = "") {
        checks.append((name, cond, detail))
    }

    // 1. CLI parser
    let parsedCli = HelperCLIOptions.parse([
        "dsh-app-helper",
        "--control-port", "45678",
        "--bridge-url", "http://127.0.0.1:43210",
        "--helper-token", "tok_abc",
        "--runtime-file", "/tmp/helper-rt.json"
    ])
    assertCheck(
        "cli.parse",
        parsedCli.controlPort == 45678 &&
        parsedCli.bridgeUrl == "http://127.0.0.1:43210" &&
        parsedCli.helperToken == "tok_abc" &&
        parsedCli.runtimeFile == "/tmp/helper-rt.json"
    )

    // 2. Hotkey parser
    let hk1 = HotkeyParser.parse("cmd+shift+space")
    assertCheck(
        "hotkey.parse.cmd+shift+space",
        hk1 != nil && hk1!.keyCode == UInt32(kVK_Space) &&
        (hk1!.modifiers & UInt32(cmdKey)) != 0 &&
        (hk1!.modifiers & UInt32(shiftKey)) != 0
    )
    let hk2 = HotkeyParser.parse("ctrl+opt+k")
    assertCheck(
        "hotkey.parse.ctrl+opt+k",
        hk2 != nil && hk2!.keyCode == UInt32(kVK_ANSI_K) &&
        (hk2!.modifiers & UInt32(controlKey)) != 0 &&
        (hk2!.modifiers & UInt32(optionKey)) != 0
    )
    assertCheck("hotkey.parse.reject_invalid", HotkeyParser.parse("cmd+badkey") == nil)

    // 3. WAV encoder (16kHz, 16-bit mono)
    var testSamples = Data()
    for i in 0..<160 {
        var sample = Int16(sin(Double(i) * 0.2) * 12000.0).littleEndian
        withUnsafeBytes(of: &sample) { testSamples.append(contentsOf: $0) }
    }
    let wav = WavEncoder.encodePCM16Mono(pcmData: testSamples, sampleRate: 16000)
    let riffHeader = String(data: wav.prefix(4), encoding: .ascii)
    let waveHeader = String(data: wav[8..<12], encoding: .ascii)
    let channels = wav[22..<24].withUnsafeBytes { $0.load(as: UInt16.self).littleEndian }
    let sampleRate = wav[24..<28].withUnsafeBytes { $0.load(as: UInt32.self).littleEndian }
    let bitsPerSample = wav[34..<36].withUnsafeBytes { $0.load(as: UInt16.self).littleEndian }
    let dataSize = wav[40..<44].withUnsafeBytes { $0.load(as: UInt32.self).littleEndian }
    assertCheck(
        "wav.encode.16khz_mono_16bit",
        wav.count == 44 + testSamples.count &&
        riffHeader == "RIFF" &&
        waveHeader == "WAVE" &&
        channels == 1 &&
        sampleRate == 16000 &&
        bitsPerSample == 16 &&
        dataSize == UInt32(testSamples.count)
    )

    // 4. Timing-safe compare & SHA-256
    assertCheck("auth.timing_safe_equal", timingSafeEqual("secret123", "secret123") && !timingSafeEqual("secret123", "secret124") && !timingSafeEqual("short", "longer"))
    let sha = computeBinarySha256()
    assertCheck("binary.sha256", sha.count == 64, "len=\(sha.count)")

    // 5. Runtime file atomic write & 0600 permissions
    let tmpDir = FileManager.default.temporaryDirectory.appendingPathComponent("dsh-helper-selftest-\(UUID().uuidString)")
    defer { try? FileManager.default.removeItem(at: tmpDir) }
    let rtPath = tmpDir.appendingPathComponent("helper-runtime.json").path
    do {
        try writeRuntimeFile(path: rtPath, payload: [
            "pid": Int(getpid()),
            "port": 12345,
            "token": "tok_test",
            "binarySha": sha,
            "capabilities": ["mic": true, "hotkey": true, "floating": true]
        ])
        let attrs = try FileManager.default.attributesOfItem(atPath: rtPath)
        let posixMode = (attrs[.posixPermissions] as? NSNumber)?.intValue ?? 0
        assertCheck("runtime_file.chmod_0600", (posixMode & 0o777) == 0o600, "mode=\(String(posixMode, radix: 8))")
    } catch {
        assertCheck("runtime_file.chmod_0600", false, error.localizedDescription)
    }

    // 6. Loopback Control HTTP Server + Auth + Health + Clipboard + Permissions + Capture validation
    let testToken = "test_helper_token_\(UUID().uuidString)"
    let micMgr = MicCaptureManager()
    let audioCapMgr = AudioSessionCaptureManager()
    let server = HelperHTTPServer(port: 0, token: testToken) { req in
        let parsedBody: [String: Any]? = req.body.isEmpty
            ? [:]
            : ((try? JSONSerialization.jsonObject(with: req.body, options: [])) as? [String: Any])
        switch (req.method, req.path) {
        case ("GET", "/helper/health"):
            return .json(200, [
                "ok": true,
                "pid": Int(getpid()),
                "micPermission": micMgr.permissionStatusString(),
                "accessibilityTrusted": AXIsProcessTrusted(),
                "screenRecordingGranted": CGPreflightScreenCaptureAccess(),
                "capabilities": HELPER_CAPABILITIES,
                "hotkeys": [],
                "floatingPanels": []
            ])
        case ("GET", "/helper/mic/level"):
            return .json(200, micMgr.level())
        case ("POST", "/helper/mic/cancel"):
            return .json(200, micMgr.cancel())
        case ("POST", "/helper/mic/auto-listen/pause"):
            let res = micMgr.pauseAutoListen()
            return .json(res.status, res.body)
        case ("POST", "/helper/mic/auto-listen/resume"):
            let res = micMgr.resumeAutoListen()
            return .json(res.status, res.body)
        case ("POST", "/helper/mic/auto-listen/stop"):
            let res = micMgr.stopAutoListen()
            return .json(res.status, res.body)
        case ("GET", "/helper/audio/sources"):
            return .json(200, AudioSourceEnumerator.listSources(micPermission: micMgr.permissionStatusString()))
        case ("GET", "/helper/audio/capture/status"):
            return .json(200, audioCapMgr.status())
        case ("POST", "/helper/audio/capture/start"):
            let res = audioCapMgr.start(params: parsedBody ?? [:], micManager: micMgr)
            return .json(res.status, res.body)
        case ("POST", "/helper/audio/capture/pause"):
            let res = audioCapMgr.pause()
            return .json(res.status, res.body)
        case ("POST", "/helper/audio/capture/resume"):
            let res = audioCapMgr.resume()
            return .json(res.status, res.body)
        case ("POST", "/helper/audio/capture/stop"):
            let res = audioCapMgr.stop()
            return .json(res.status, res.body)
        case ("POST", "/helper/audio/capture/cancel"):
            return .json(200, audioCapMgr.cancel())
        case ("POST", "/helper/audio/decode"):
            let res = NativeAudioDecoder.decode(params: parsedBody ?? [:])
            return .json(res.status, res.body)
        case ("POST", "/helper/permissions/open"):
            guard let body = parsedBody, let permission = body["permission"] as? String, !permission.isEmpty else {
                return .json(400, ["ok": false, "error": "permission is required"])
            }
            guard PermissionSettingsHelper.url(for: permission) != nil else {
                return .json(400, ["ok": false, "error": "Invalid permission"])
            }
            // Do not pop open System Settings GUI during headless self-test
            return .json(200, ["ok": true, "permission": permission.lowercased()])
        case ("GET", "/helper/clipboard/read"):
            return .json(200, ClipboardManager.read())
        case ("POST", "/helper/clipboard/write"):
            guard let body = parsedBody, let text = body["text"] as? String else {
                return .json(400, ["ok": false, "error": "text is required"])
            }
            let res = ClipboardManager.write(text: text)
            return .json(res.status, res.body)
        case ("POST", "/helper/capture/screen"):
            guard let body = parsedBody else {
                return .json(400, ["ok": false, "error": "Invalid JSON body"])
            }
            let res = ScreenCaptureCollector.capture(params: body)
            return .json(res.status, res.body)
        case ("POST", "/helper/capture/selection"):
            let res = SelectionCaptureCollector.capture()
            return .json(res.status, res.body)
        case ("POST", "/helper/ocr/apple"):
            guard let body = parsedBody else {
                return .json(400, ["ok": false, "error": "Invalid JSON body"])
            }
            let res = AppleVisionOcrEngine.recognize(params: body)
            return .json(res.status, res.body)
        case ("GET", "/helper/floating/list"):
            return .json(200, ["ok": true, "windows": [], "floatingPanels": []])
        case ("POST", "/helper/echo"):
            let obj = parsedBody ?? [:]
            return .json(200, ["ok": true, "echo": obj["msg"] ?? ""])
        default:
            return .json(404, ["ok": false, "error": "Not found"])
        }
    }

    do {
        let port = try server.start()
        defer { server.stop() }
        assertCheck("http.server.bound_ephemeral", port > 0, "port=\(port)")

        func httpCall(method: String, path: String, token: String?, body: [String: Any]? = nil, timeout: TimeInterval = 4.0) -> (Int, [String: Any]?) {
            let url = URL(string: "http://127.0.0.1:\(port)\(path)")!
            var req = URLRequest(url: url, timeoutInterval: timeout)
            req.httpMethod = method
            if let tok = token {
                req.setValue("Bearer \(tok)", forHTTPHeaderField: "Authorization")
            }
            if let b = body {
                req.setValue("application/json", forHTTPHeaderField: "Content-Type")
                req.httpBody = try? JSONSerialization.data(withJSONObject: b)
            }
            let lock = NSLock()
            var done = false
            var status = 0
            var parsed: [String: Any]? = nil
            let cfg = URLSessionConfiguration.ephemeral
            cfg.timeoutIntervalForRequest = timeout
            cfg.timeoutIntervalForResource = timeout + 5.0
            let session = URLSession(configuration: cfg)
            session.dataTask(with: req) { data, resp, _ in
                let code = (resp as? HTTPURLResponse)?.statusCode ?? 0
                let jsonObj = data.flatMap { (try? JSONSerialization.jsonObject(with: $0)) as? [String: Any] }
                lock.lock()
                status = code
                parsed = jsonObj
                done = true
                lock.unlock()
            }.resume()
            let deadline = Date(timeIntervalSinceNow: timeout + 2.0)
            while Date() < deadline {
                lock.lock()
                let finished = done
                lock.unlock()
                if finished { break }
                // Pump main RunLoop so DispatchQueue.main.sync in HTTP worker threads never deadlocks
                RunLoop.current.run(mode: .default, before: Date(timeIntervalSinceNow: 0.01))
            }
            session.invalidateAndCancel()
            lock.lock()
            let result = (status, parsed)
            lock.unlock()
            return result
        }

        let (sUnauth, _) = httpCall(method: "GET", path: "/helper/health", token: nil)
        assertCheck("http.auth.reject_missing_token", sUnauth == 401, "status=\(sUnauth)")

        let (sBadTok, _) = httpCall(method: "GET", path: "/helper/health", token: "wrong")
        assertCheck("http.auth.reject_wrong_token", sBadTok == 401, "status=\(sBadTok)")

        let (sHealth, jHealth) = httpCall(method: "GET", path: "/helper/health", token: testToken)
        let micPerm = jHealth?["micPermission"] as? String ?? ""
        let caps = jHealth?["capabilities"] as? [String: Any] ?? [:]
        assertCheck(
            "http.health.ok",
            sHealth == 200 &&
            (jHealth?["ok"] as? Bool) == true &&
            ["authorized", "denied", "notDetermined"].contains(micPerm) &&
            jHealth?["accessibilityTrusted"] is Bool &&
            jHealth?["screenRecordingGranted"] is Bool &&
            (caps["mic"] as? Bool) == true &&
            (caps["autoListen"] as? Bool) == true &&
            (caps["hotkey"] as? Bool) == true &&
            (caps["floating"] as? Bool) == true &&
            (caps["capture"] as? Bool) == true &&
            (caps["clipboard"] as? Bool) == true &&
            (caps["selection"] as? Bool) == true &&
            (caps["appleOcr"] as? Bool) == true &&
            (caps["multiWindow"] as? Bool) == true &&
            (caps["regionOverlay"] as? Bool) == true,
            "status=\(sHealth), mic=\(micPerm), caps=\(caps.keys.sorted())"
        )

        let (sLevel, jLevel) = httpCall(method: "GET", path: "/helper/mic/level", token: testToken)
        assertCheck(
            "http.mic.level_idle",
            sLevel == 200 && (jLevel?["ok"] as? Bool) == true && (jLevel?["recording"] as? Bool) == false
        )

        // Auto-listen pause/resume/stop idle endpoints + X-DSH-Helper-Token auth header
        let (sVadPause, jVadPause) = httpCall(method: "POST", path: "/helper/mic/auto-listen/pause", token: testToken, body: [:])
        let (sVadResume, jVadResume) = httpCall(method: "POST", path: "/helper/mic/auto-listen/resume", token: testToken, body: [:])
        let (sVadStop, jVadStop) = httpCall(method: "POST", path: "/helper/mic/auto-listen/stop", token: testToken, body: [:])
        assertCheck(
            "http.mic.auto_listen_idle_controls",
            sVadPause == 200 && (jVadPause?["ok"] as? Bool) == true && (jVadPause?["listening"] as? Bool) == false && (jVadPause?["paused"] as? Bool) == true &&
            sVadResume == 200 && (jVadResume?["ok"] as? Bool) == true && (jVadResume?["listening"] as? Bool) == false && (jVadResume?["paused"] as? Bool) == false &&
            sVadStop == 200 && (jVadStop?["ok"] as? Bool) == true && (jVadStop?["listening"] as? Bool) == false,
            "pause=\(sVadPause), resume=\(sVadResume), stop=\(sVadStop)"
        )

        // Verify X-DSH-Helper-Token authentication header is accepted
        do {
            let url = URL(string: "http://127.0.0.1:\(port)/helper/mic/auto-listen/stop")!
            var req = URLRequest(url: url, timeoutInterval: 3.0)
            req.httpMethod = "POST"
            req.setValue(testToken, forHTTPHeaderField: "X-DSH-Helper-Token")
            let tokLock = NSLock()
            var tokDone = false
            var tokStatus = 0
            let tokSession = URLSession(configuration: .ephemeral)
            tokSession.dataTask(with: req) { _, resp, _ in
                let code = (resp as? HTTPURLResponse)?.statusCode ?? 0
                tokLock.lock()
                tokStatus = code
                tokDone = true
                tokLock.unlock()
            }.resume()
            let tokDeadline = Date(timeIntervalSinceNow: 3.0)
            while Date() < tokDeadline {
                tokLock.lock()
                let finished = tokDone
                tokLock.unlock()
                if finished { break }
                RunLoop.current.run(mode: .default, before: Date(timeIntervalSinceNow: 0.01))
            }
            tokSession.invalidateAndCancel()
            tokLock.lock()
            let finalTokStatus = tokStatus
            tokLock.unlock()
            assertCheck("http.auth.accept_helper_token_header", finalTokStatus == 200, "status=\(finalTokStatus)")
        }

        // Permissions pane URL mapping + validation
        assertCheck(
            "permissions.urls",
            PermissionSettingsHelper.url(for: "microphone")?.absoluteString == "x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone" &&
            PermissionSettingsHelper.url(for: "system-audio")?.absoluteString == "x-apple.systempreferences:com.apple.preference.security?Privacy_AudioCapture" &&
            PermissionSettingsHelper.url(for: "screen-recording")?.absoluteString == "x-apple.systempreferences:com.apple.preference.security?Privacy_ScreenCapture" &&
            PermissionSettingsHelper.url(for: "accessibility")?.absoluteString == "x-apple.systempreferences:com.apple.preference.security?Privacy_Accessibility" &&
            PermissionSettingsHelper.url(for: "invalid") == nil
        )

        // Multi-track audio sources, idle capture controls, StreamingWavWriter & NativeAudioDecoder self-test
        let (sAudioSrc, jAudioSrc) = httpCall(method: "GET", path: "/helper/audio/sources", token: testToken)
        assertCheck(
            "http.audio.sources_ok",
            sAudioSrc == 200 &&
            (jAudioSrc?["ok"] as? Bool) == true &&
            (jAudioSrc?["systemAudioSupported"] as? Bool) == true &&
            (jAudioSrc?["apps"] as? [Any]) != nil,
            "status=\(sAudioSrc)"
        )
        let (sCapSt, jCapSt) = httpCall(method: "GET", path: "/helper/audio/capture/status", token: testToken)
        assertCheck(
            "http.audio.capture_idle",
            sCapSt == 200 && (jCapSt?["ok"] as? Bool) == true && (jCapSt?["active"] as? Bool) == false,
            "status=\(sCapSt)"
        )
        let (sCapBadSrc, _) = httpCall(method: "POST", path: "/helper/audio/capture/start", token: testToken, body: ["source": "invalid", "outputWavPath": "/tmp/x.wav"])
        assertCheck("http.audio.capture_reject_bad_source", sCapBadSrc == 400, "status=\(sCapBadSrc)")

        do {
            let tmpDir = NSTemporaryDirectory()
            let srcWav = (tmpDir as NSString).appendingPathComponent("dsh-selftest-src-\(UUID().uuidString).wav")
            let decWav = (tmpDir as NSString).appendingPathComponent("dsh-selftest-dec-\(UUID().uuidString).wav")
            defer {
                try? FileManager.default.removeItem(atPath: srcWav)
                try? FileManager.default.removeItem(atPath: decWav)
            }
            let writer = try StreamingWavWriter(path: srcWav, sampleRate: 16000)
            // Write 0.5s 440Hz tone + 0.5s silence
            var tone = [Int16](repeating: 0, count: 16000)
            for i in 0..<8000 {
                tone[i] = Int16(sin(2.0 * Double.pi * 440.0 * Double(i) / 16000.0) * 12000.0)
            }
            writer.appendSamples(tone)
            let fin = writer.finalize()
            assertCheck("audio.streaming_wav_writer", fin.durationMs == 1000 && fin.byteLength == 32044, "dur=\(fin.durationMs), bytes=\(fin.byteLength)")

            let (sDec, jDec) = httpCall(method: "POST", path: "/helper/audio/decode", token: testToken, body: [
                "inputPath": srcWav,
                "outputWavPath": decWav
            ])
            let decDur = (jDec?["durationMs"] as? Int) ?? 0
            assertCheck("http.audio.decode_roundtrip", sDec == 200 && (jDec?["ok"] as? Bool) == true && decDur >= 900 && decDur <= 1100, "status=\(sDec), dur=\(decDur)")
        } catch {
            assertCheck("audio.streaming_wav_writer", false, "err=\(error.localizedDescription)")
        }
        let (sPermBad, _) = httpCall(method: "POST", path: "/helper/permissions/open", token: testToken, body: ["permission": "unknown"])
        assertCheck("http.permissions.reject_invalid", sPermBad == 400, "status=\(sPermBad)")

        // Clipboard write + read roundtrip (preserving user's existing pasteboard)
        let savedClipboard = ClipboardManager.snapshotOnMain()
        defer { ClipboardManager.restoreOnMain(savedClipboard) }
        let testClipText = "dsh-helper-selftest-\(UUID().uuidString)"
        let (sClipW, jClipW) = httpCall(method: "POST", path: "/helper/clipboard/write", token: testToken, body: ["text": testClipText])
        let (sClipR, jClipR) = httpCall(method: "GET", path: "/helper/clipboard/read", token: testToken)
        assertCheck(
            "http.clipboard.write_read_roundtrip",
            sClipW == 200 && (jClipW?["ok"] as? Bool) == true &&
            sClipR == 200 && (jClipR?["ok"] as? Bool) == true &&
            (jClipR?["kind"] as? String) == "text" &&
            (jClipR?["text"] as? String) == testClipText,
            "writeStatus=\(sClipW), readStatus=\(sClipR), kind=\(jClipR?["kind"] ?? "nil")"
        )
        let (sClipBad, _) = httpCall(method: "POST", path: "/helper/clipboard/write", token: testToken, body: [:])
        assertCheck("http.clipboard.write_missing_text", sClipBad == 400, "status=\(sClipBad)")

        // Screen capture validation
        let (sCapBadMode, _) = httpCall(method: "POST", path: "/helper/capture/screen", token: testToken, body: ["mode": "invalid"])
        assertCheck("http.capture.screen_reject_invalid_mode", sCapBadMode == 400, "status=\(sCapBadMode)")
        if !CGPreflightScreenCaptureAccess() {
            let (sCapPerm, jCapPerm) = httpCall(method: "POST", path: "/helper/capture/screen", token: testToken, body: ["mode": "screen"])
            assertCheck(
                "http.capture.screen_permission_denied",
                sCapPerm == 403 &&
                (jCapPerm?["code"] as? String) == "PERMISSION_DENIED" &&
                (jCapPerm?["permission"] as? String) == "screen-recording",
                "status=\(sCapPerm)"
            )
        }
        if !AXIsProcessTrusted() {
            let (sSelPerm, jSelPerm) = httpCall(method: "POST", path: "/helper/capture/selection", token: testToken, body: [:])
            assertCheck(
                "http.capture.selection_permission_denied",
                sSelPerm == 403 &&
                (jSelPerm?["code"] as? String) == "PERMISSION_DENIED" &&
                (jSelPerm?["permission"] as? String) == "accessibility",
                "status=\(sSelPerm)"
            )
        }

        let (sEcho, jEcho) = httpCall(method: "POST", path: "/helper/echo", token: testToken, body: ["msg": "hello-helper"])
        assertCheck(
            "http.post.json_body",
            sEcho == 200 && (jEcho?["echo"] as? String) == "hello-helper"
        )

        let (sFloatList, jFloatList) = httpCall(method: "GET", path: "/helper/floating/list", token: testToken)
        assertCheck(
            "http.floating.list",
            sFloatList == 200 && (jFloatList?["ok"] as? Bool) == true && (jFloatList?["windows"] as? [Any]) != nil,
            "status=\(sFloatList)"
        )

        let (sOcrBad, _) = httpCall(method: "POST", path: "/helper/ocr/apple", token: testToken, body: [:])
        assertCheck("http.ocr.apple_reject_missing_input", sOcrBad == 400, "status=\(sOcrBad)")

        // Render synthetic "DSH OCR 2026" image and test real Apple Vision OCR over HTTP
        do {
            let ocrW = 640
            let ocrH = 160
            let ocrCs = CGColorSpace(name: CGColorSpace.sRGB) ?? CGColorSpaceCreateDeviceRGB()
            if let ctx = CGContext(
                data: nil,
                width: ocrW,
                height: ocrH,
                bitsPerComponent: 8,
                bytesPerRow: 0,
                space: ocrCs,
                bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue
            ) {
                ctx.setFillColor(red: 1.0, green: 1.0, blue: 1.0, alpha: 1.0)
                ctx.fill(CGRect(x: 0, y: 0, width: ocrW, height: ocrH))

                let font = CTFontCreateWithName("Helvetica-Bold" as CFString, 56.0, nil)
                let attrs: [NSAttributedString.Key: Any] = [
                    NSAttributedString.Key(kCTFontAttributeName as String): font,
                    NSAttributedString.Key(kCTForegroundColorAttributeName as String): CGColor(red: 0.05, green: 0.05, blue: 0.05, alpha: 1.0)
                ]
                let attrStr = NSAttributedString(string: "DSH OCR 2026", attributes: attrs)
                let line = CTLineCreateWithAttributedString(attrStr)
                ctx.textMatrix = .identity
                ctx.textPosition = CGPoint(x: 60.0, y: 58.0)
                CTLineDraw(line, ctx)

                if let rendered = ctx.makeImage(),
                   let encoded = ImageCaptureHelper.encodeCGImageToPNG(rendered, maxDimension: 1920) {
                    let (sOcr, jOcr) = httpCall(
                        method: "POST",
                        path: "/helper/ocr/apple",
                        token: testToken,
                        body: [
                            "dataUrl": encoded.dataUrl,
                            "languages": ["en-US"],
                            "recognitionLevel": "accurate",
                            "usesLanguageCorrection": true
                        ],
                        timeout: 45.0
                    )
                    let recognizedText = (jOcr?["text"] as? String) ?? ""
                    let engine = (jOcr?["engine"] as? String) ?? ""
                    let lines = (jOcr?["lines"] as? [[String: Any]]) ?? []
                    let firstBox = lines.first?["box"] as? [String: Any]
                    let boxValid = firstBox != nil &&
                        (numberValue(firstBox?["x"]) ?? -1) >= 0 &&
                        (numberValue(firstBox?["y"]) ?? -1) >= 0 &&
                        (numberValue(firstBox?["w"]) ?? 0) > 0 &&
                        (numberValue(firstBox?["h"]) ?? 0) > 0
                    let upper = recognizedText.uppercased()
                    assertCheck(
                        "ocr.apple_vision.smoke",
                        sOcr == 200 &&
                        (jOcr?["ok"] as? Bool) == true &&
                        engine == "apple-vision" &&
                        upper.contains("DSH") &&
                        upper.contains("OCR") &&
                        upper.contains("2026") &&
                        !lines.isEmpty &&
                        boxValid &&
                        (numberValue(jOcr?["durationMs"]) ?? -1) >= 0,
                        "status=\(sOcr), text='\(recognizedText)', lines=\(lines.count)"
                    )

                    // Also verify filePath input path on POST /helper/ocr/apple
                    let ocrPngUrl = tmpDir.appendingPathComponent("ocr-smoke.png")
                    try? encoded.pngData.write(to: ocrPngUrl)
                    let (sOcrFile, jOcrFile) = httpCall(
                        method: "POST",
                        path: "/helper/ocr/apple",
                        token: testToken,
                        body: [
                            "filePath": ocrPngUrl.path,
                            "languages": ["en-US"],
                            "recognitionLevel": "fast"
                        ],
                        timeout: 20.0
                    )
                    let fileText = ((jOcrFile?["text"] as? String) ?? "").uppercased()
                    assertCheck(
                        "ocr.apple_vision.file_path",
                        sOcrFile == 200 &&
                        (jOcrFile?["ok"] as? Bool) == true &&
                        fileText.contains("DSH") &&
                        fileText.contains("2026"),
                        "status=\(sOcrFile), text='\(jOcrFile?["text"] ?? "")'"
                    )
                } else {
                    assertCheck("ocr.apple_vision.smoke", false, "Failed to render synthetic OCR image")
                }
            } else {
                assertCheck("ocr.apple_vision.smoke", false, "Failed to create CGContext for OCR test")
            }
        }

        let (s404, _) = httpCall(method: "GET", path: "/helper/nope", token: testToken)
        assertCheck("http.404_unknown", s404 == 404)
    } catch {
        assertCheck("http.server.lifecycle", false, error.localizedDescription)
    }

    // 6b. ImageCaptureHelper PNG encoding & resizing
    let cs = CGColorSpace(name: CGColorSpace.sRGB) ?? CGColorSpaceCreateDeviceRGB()
    if let imgCtx = CGContext(
        data: nil,
        width: 200,
        height: 100,
        bitsPerComponent: 8,
        bytesPerRow: 0,
        space: cs,
        bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue
    ) {
        imgCtx.setFillColor(red: 0.2, green: 0.4, blue: 0.8, alpha: 1.0)
        imgCtx.fill(CGRect(x: 0, y: 0, width: 200, height: 100))
        if let cgImg = imgCtx.makeImage() {
            let fullEnc = ImageCaptureHelper.encodeCGImageToPNG(cgImg, maxDimension: 1920)
            let resizedEnc = ImageCaptureHelper.encodeCGImageToPNG(cgImg, maxDimension: 100)
            assertCheck(
                "image.encode_and_resize",
                fullEnc != nil &&
                fullEnc!.width == 200 && fullEnc!.height == 100 &&
                fullEnc!.mimeType == "image/png" &&
                fullEnc!.dataUrl.hasPrefix("data:image/png;base64,") &&
                fullEnc!.byteLength > 0 &&
                resizedEnc != nil &&
                resizedEnc!.width == 100 && resizedEnc!.height == 50,
                "full=\(fullEnc?.width ?? 0)x\(fullEnc?.height ?? 0), resized=\(resizedEnc?.width ?? 0)x\(resizedEnc?.height ?? 0)"
            )
        } else {
            assertCheck("image.encode_and_resize", false, "makeImage failed")
        }
    } else {
        assertCheck("image.encode_and_resize", false, "CGContext init failed")
    }

    // 6c. Screen coordinate conversion (top-left <-> AppKit Cocoa) & multi-screen clamp & display crop Y-flip
    do {
        let primaryFrame = NSRect(x: 0, y: 0, width: 1512, height: 982)
        let primaryVisible = NSRect(x: 0, y: 40, width: 1512, height: 905)
        let rightFrame = NSRect(x: 1512, y: -98, width: 1920, height: 1080)
        let rightVisible = NSRect(x: 1512, y: -98, width: 1920, height: 1055)
        let topFrame = NSRect(x: 0, y: 982, width: 1920, height: 1080)
        let topVisible = NSRect(x: 0, y: 982, width: 1920, height: 1055)
        let pMaxY = ScreenCoordinateConverter.primaryScreenMaxY(screenFrames: [primaryFrame, rightFrame, topFrame])
        let mockScreens: [(frame: NSRect, visibleFrame: NSRect)] = [
            (primaryFrame, primaryVisible),
            (rightFrame, rightVisible),
            (topFrame, topVisible)
        ]

        let tlPrimary = NSRect(x: 220, y: 310, width: 521, height: 90)
        let cocoaPrimary = ScreenCoordinateConverter.topLeftToCocoa(tlPrimary, primaryMaxY: pMaxY)
        let backPrimary = ScreenCoordinateConverter.cocoaToTopLeft(cocoaPrimary, primaryMaxY: pMaxY)
        assertCheck(
            "coords.top_left_roundtrip",
            abs(pMaxY - 982) < 0.01 &&
            abs(cocoaPrimary.origin.x - 220) < 0.01 &&
            abs(cocoaPrimary.origin.y - 582) < 0.01 &&
            abs(backPrimary.origin.x - 220) < 0.01 &&
            abs(backPrimary.origin.y - 310) < 0.01 &&
            abs(backPrimary.size.width - 521) < 0.01 &&
            abs(backPrimary.size.height - 90) < 0.01,
            "cocoa=\(cocoaPrimary), back=\(backPrimary)"
        )

        let reg = ScreenCoordinateConverter.regionInfo(
            cocoaSelectionRect: cocoaPrimary,
            screenCocoaFrame: primaryFrame,
            scaleFactor: 2.0,
            primaryMaxY: pMaxY
        )
        assertCheck(
            "coords.region_info",
            reg.x == 220 && reg.y == 310 && reg.width == 521 && reg.height == 90 &&
            reg.scaleFactor == 2.0 &&
            reg.screenX == 0 && reg.screenY == 0 && reg.screenWidth == 1512 && reg.screenHeight == 982
        )

        // Multi-screen placement & clamping on secondary right screen (top-left x=3300 pushes past right edge -> clamped inside rightVisible)
        let clampedRight = FloatingPanelManager.computePositionedFrame(
            topLeftX: 3300,
            topLeftY: 100,
            width: 300,
            height: 200,
            primaryMaxY: pMaxY,
            screenFrames: mockScreens,
            mode: "panel",
            minSize: NSSize(width: 80, height: 60),
            margin: 0
        )
        // Secondary top screen (top-left y = -500 -> cocoaY = 982 - (-500) - 200 = 1282, inside topVisible)
        let clampedTop = FloatingPanelManager.computePositionedFrame(
            topLeftX: 120,
            topLeftY: -500,
            width: 300,
            height: 200,
            primaryMaxY: pMaxY,
            screenFrames: mockScreens,
            mode: "panel",
            minSize: NSSize(width: 80, height: 60),
            margin: 0
        )
        assertCheck(
            "coords.multi_screen_clamp",
            clampedRight.minX >= rightVisible.minX &&
            clampedRight.maxX <= rightVisible.maxX &&
            clampedRight.minY >= rightVisible.minY &&
            clampedRight.maxY <= rightVisible.maxY &&
            abs(clampedRight.maxX - rightVisible.maxX) < 0.5 &&
            clampedTop.minX == 120 &&
            abs(clampedTop.origin.y - 1282) < 0.5 &&
            clampedTop.minY >= topVisible.minY &&
            clampedTop.maxY <= topVisible.maxY,
            "right=\(clampedRight), top=\(clampedTop)"
        )

        // Display crop Y-flip check: 200x100 CGImage where TOP-LEFT quarter is RED and BOTTOM-RIGHT quarter is BLUE
        let cropCs = CGColorSpace(name: CGColorSpace.sRGB) ?? CGColorSpaceCreateDeviceRGB()
        if let cropCtx = CGContext(
            data: nil,
            width: 200,
            height: 100,
            bitsPerComponent: 8,
            bytesPerRow: 0,
            space: cropCs,
            bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue
        ) {
            // In CGContext (bottom-left origin): y=50..100 is TOP half, y=0..50 is BOTTOM half
            cropCtx.setFillColor(red: 0.0, green: 0.0, blue: 1.0, alpha: 1.0)
            cropCtx.fill(CGRect(x: 0, y: 0, width: 200, height: 100))
            cropCtx.setFillColor(red: 1.0, green: 0.0, blue: 0.0, alpha: 1.0)
            cropCtx.fill(CGRect(x: 0, y: 50, width: 100, height: 50))
            if let fullImg = cropCtx.makeImage(),
               let croppedTopLeft = ImageCaptureHelper.cropDisplayCGImage(
                fullImg,
                viewSelectionRect: NSRect(x: 0, y: 25, width: 50, height: 25),
                viewBoundsSize: NSSize(width: 100, height: 50)
               ) {
                var pixel: [UInt8] = [0, 0, 0, 0]
                if let sampleCtx = CGContext(
                    data: &pixel,
                    width: 1,
                    height: 1,
                    bitsPerComponent: 8,
                    bytesPerRow: 4,
                    space: cropCs,
                    bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue
                ) {
                    sampleCtx.draw(croppedTopLeft, in: CGRect(x: 0, y: 0, width: 1, height: 1))
                }
                assertCheck(
                    "capture.region_crop_math",
                    croppedTopLeft.width == 100 &&
                    croppedTopLeft.height == 50 &&
                    pixel[0] > 200 && pixel[2] < 30,
                    "size=\(croppedTopLeft.width)x\(croppedTopLeft.height), rgba=\(pixel)"
                )
            } else {
                assertCheck("capture.region_crop_math", false, "cropDisplayCGImage returned nil")
            }
        }
    }
    // 7. Floating capsule default geometry, top-edge resize anchoring, clamping, multi-window keys & injected script
    assertCheck(
        "floating.multi_window.key_scoping",
        FloatingPanelManager.normalizeWindowId(nil) == "main" &&
        FloatingPanelManager.normalizeWindowId("   ") == "main" &&
        FloatingPanelManager.normalizeWindowId("pin-abc") == "pin-abc" &&
        FloatingPanelManager.panelKey(appId: "snap-pilot", windowId: "main") == "snap-pilot::main" &&
        FloatingPanelManager.panelKey(appId: "snap-pilot", windowId: "pin-1") == "snap-pilot::pin-1" &&
        FloatingPanelManager.panelKey(appId: "snap-pilot", windowId: "pin-1") != FloatingPanelManager.panelKey(appId: "snap-pilot", windowId: "pin-2") &&
        FloatingPanelManager.effectiveMinSize(for: "panel", customMinWidth: 80, customMinHeight: 60) == NSSize(width: 80, height: 60) &&
        FloatingPanelManager.clampOpacity(0.05) == 0.2 &&
        FloatingPanelManager.clampOpacity(1.5) == 1.0
    )

    assertCheck(
        "floating.capsule.defaults",
        FloatingPanelManager.capsuleDefaultWidth == 360 &&
        FloatingPanelManager.capsuleDefaultHeight == 44 &&
        FloatingPanelManager.capsuleMinWidth == 240 &&
        FloatingPanelManager.capsuleMinHeight == 40 &&
        FloatingPanelManager.capsuleCornerRadius == 10
    )

    let visibleScreen = NSRect(x: 0, y: 0, width: 1440, height: 900)
    let collapsedCapsule = NSRect(x: 540, y: 836, width: 360, height: 44) // maxY = 880, midX = 720
    let expandedCapsule = FloatingPanelManager.computeResizedFrame(
        currentFrame: collapsedCapsule,
        width: 360,
        height: 300,
        visibleFrame: visibleScreen,
        mode: "capsule",
        anchor: "top-center"
    )
    assertCheck(
        "floating.capsule.resize_top_anchored",
        expandedCapsule.size.width == 360 &&
        expandedCapsule.size.height == 300 &&
        expandedCapsule.maxY == collapsedCapsule.maxY &&
        expandedCapsule.midX == collapsedCapsule.midX,
        "frame=\(expandedCapsule)"
    )

    let tinyCapsule = FloatingPanelManager.computeResizedFrame(
        currentFrame: collapsedCapsule,
        width: 100,
        height: 20,
        visibleFrame: visibleScreen,
        mode: "capsule",
        anchor: "top-center"
    )
    assertCheck(
        "floating.capsule.min_size_clamp",
        tinyCapsule.size.width == 240 && tinyCapsule.size.height == 40 && tinyCapsule.maxY == collapsedCapsule.maxY,
        "frame=\(tinyCapsule)"
    )

    let bottomCapsule = NSRect(x: 10, y: 20, width: 360, height: 44)
    let bottomExpanded = FloatingPanelManager.computeResizedFrame(
        currentFrame: bottomCapsule,
        width: 360,
        height: 300,
        visibleFrame: visibleScreen,
        mode: "capsule",
        anchor: "top-center"
    )
    assertCheck(
        "floating.capsule.screen_clamp",
        bottomExpanded.minY >= visibleScreen.minY + 8 &&
        bottomExpanded.maxY <= visibleScreen.maxY - 8 &&
        bottomExpanded.minX >= visibleScreen.minX + 8 &&
        bottomExpanded.maxX <= visibleScreen.maxX - 8,
        "frame=\(bottomExpanded)"
    )

    let floatingMgr = FloatingPanelManager()
    let injected = floatingMgr.buildInjectedScript(appId: "test-app", windowId: "pin-42", mode: "capsule")
    assertCheck(
        "floating.capsule.injected_drag_script",
        injected.contains("INTERACTIVE_SELECTOR") &&
        injected.contains(".dui-dock-response-body") &&
        injected.contains("data-dsh-no-drag") &&
        injected.contains("triggerNativeDrag") &&
        injected.contains("setTheme") &&
        injected.contains("setHideOnBlur") &&
        injected.contains("windowId: \"pin-42\"") &&
        injected.contains("setOpacity")
    )

    let spotlightFrame = FloatingPanelManager.computeSpotlightFrame(
        width: 640,
        height: 420,
        visibleFrame: visibleScreen
    )
    assertCheck(
        "floating.spotlight.geometry",
        spotlightFrame.size.width == 640 &&
        spotlightFrame.size.height == 420 &&
        abs(spotlightFrame.midX - visibleScreen.midX) < 1.0 &&
        spotlightFrame.maxY <= visibleScreen.maxY - 8 &&
        spotlightFrame.minY >= visibleScreen.minY + 8 &&
        spotlightFrame.maxY > visibleScreen.midY,
        "frame=\(spotlightFrame)"
    )

    // 8. Continuous VAD Auto-Listen config clamping, pre-roll ring buffer, adaptive VAD state machine
    do {
        let defCfg = VadAutoListenConfig.parse([:])
        assertCheck(
            "vad.config.defaults",
            defCfg.appId == "" &&
            defCfg.silenceMs == 1400 &&
            defCfg.minSpeechMs == 250 &&
            defCfg.preRollMs == 400 &&
            abs(defCfg.speechThreshold - 0.035) < 1e-6 &&
            defCfg.maxUtteranceMs == 45000 &&
            defCfg.bargeIn == false
        )
        let clampedLow = VadAutoListenConfig.parse([
            "appId": "rehearsal-coach",
            "silenceMs": 50,
            "minSpeechMs": 10,
            "preRollMs": 10,
            "speechThreshold": 0.0001,
            "maxUtteranceMs": 500,
            "bargeIn": true
        ])
        let clampedHigh = VadAutoListenConfig.parse([
            "silenceMs": 99999,
            "minSpeechMs": 99999,
            "preRollMs": 99999,
            "speechThreshold": 9.9,
            "maxUtteranceMs": 999999
        ])
        assertCheck(
            "vad.config.clamp",
            clampedLow.appId == "rehearsal-coach" &&
            clampedLow.silenceMs == 400 &&
            clampedLow.minSpeechMs == 100 &&
            clampedLow.preRollMs == 100 &&
            abs(clampedLow.speechThreshold - 0.005) < 1e-6 &&
            clampedLow.maxUtteranceMs == 5000 &&
            clampedLow.bargeIn == true &&
            clampedHigh.silenceMs == 5000 &&
            clampedHigh.minSpeechMs == 3000 &&
            clampedHigh.preRollMs == 1500 &&
            abs(clampedHigh.speechThreshold - 0.5) < 1e-6 &&
            clampedHigh.maxUtteranceMs == 120000
        )

        // PreRollRingBuffer wrap-around & exact byte order
        let ring = PreRollRingBuffer(capacityBytes: 8)
        let b1: [UInt8] = [1, 2, 3, 4, 5, 6]
        let b2: [UInt8] = [7, 8, 9, 10]
        b1.withUnsafeBufferPointer { ring.append($0.baseAddress!, count: $0.count) }
        b2.withUnsafeBufferPointer { ring.append($0.baseAddress!, count: $0.count) }
        let snap = Array(ring.snapshot())
        assertCheck("vad.preroll.ring_wrap", snap == [3, 4, 5, 6, 7, 8, 9, 10], "snap=\(snap)")

        // Helper to generate synthetic 16kHz Int16 PCM chunk with given RMS amplitude
        func makeChunk(ms: Int, amplitude: Double) -> [Int16] {
            let count = max(1, (16000 * ms) / 1000)
            let peak = min(32767.0, amplitude * sqrt(2.0) * 32768.0)
            var out = [Int16](repeating: 0, count: count)
            for i in 0..<count {
                let v = sin(Double(i) * 0.25) * peak
                out[i] = Int16(max(-32767.0, min(32767.0, v)))
            }
            return out
        }

        func feed(_ vad: AdaptiveVadProcessor, chunks: Int, ms: Int, amp: Double) -> [VadAction] {
            let samples = makeChunk(ms: ms, amplitude: amp)
            var collected: [VadAction] = []
            for _ in 0..<chunks {
                samples.withUnsafeBufferPointer { buf in
                    collected.append(contentsOf: vad.process(samples: buf.baseAddress!, frameCount: buf.count))
                }
            }
            return collected
        }

        // Test 1: Keyclick rejection, normal utterance with pre-roll + hysteresis + tail trim
        let vadCfg = VadAutoListenConfig.parse([
            "appId": "rehearsal-coach",
            "silenceMs": 800,
            "minSpeechMs": 250,
            "preRollMs": 300,
            "speechThreshold": 0.035,
            "maxUtteranceMs": 5000
        ])
        let vad = AdaptiveVadProcessor(config: vadCfg)

        // Quiet ambient room (500ms)
        let quietActions = feed(vad, chunks: 16, ms: 32, amp: 0.004)
        let levelEvents = quietActions.filter {
            if case .level(_, _, _) = $0 { return true }
            return false
        }
        assertCheck("vad.idle.level_throttled", levelEvents.count >= 4 && levelEvents.count <= 6, "levels=\(levelEvents.count)")

        // Single 32ms keyclick (amp 0.25) followed by quiet -> must NOT trigger speechStart
        var clickActions = feed(vad, chunks: 1, ms: 32, amp: 0.25)
        clickActions.append(contentsOf: feed(vad, chunks: 5, ms: 32, amp: 0.004))
        let clickTriggered = clickActions.contains {
            if case .speechStart = $0 { return true }
            return false
        }
        assertCheck("vad.reject_single_click", !clickTriggered && vad.state == .idle)

        // Brief 128ms cough (< 250ms minSpeechMs) + 900ms silence -> must NOT emit utterance
        var coughActions = feed(vad, chunks: 4, ms: 32, amp: 0.15)
        coughActions.append(contentsOf: feed(vad, chunks: 30, ms: 32, amp: 0.004))
        let coughEmittedUtterance = coughActions.contains {
            if case .utterance(_, _) = $0 { return true }
            return false
        }
        assertCheck("vad.reject_short_cough", !coughEmittedUtterance && vad.state == .idle)

        // Normal speech: 400ms ambient -> 480ms loud speech (0.14) -> 160ms soft ending (0.026, above offsetThreshold ~0.02275) -> 900ms silence
        _ = feed(vad, chunks: 13, ms: 32, amp: 0.004)
        var speechActions = feed(vad, chunks: 15, ms: 32, amp: 0.14)
        speechActions.append(contentsOf: feed(vad, chunks: 5, ms: 32, amp: 0.026))
        speechActions.append(contentsOf: feed(vad, chunks: 30, ms: 32, amp: 0.004))
        let gotStart = speechActions.contains {
            if case .speechStart = $0 { return true }
            return false
        }
        var emittedPcm: Data? = nil
        var emittedSpeechMs = 0
        for act in speechActions {
            if case .utterance(let pcm, let dur) = act {
                emittedPcm = pcm
                emittedSpeechMs = dur
            }
        }
        // Expected speech duration ~640ms (480 + 160), trimmed PCM ~ 300ms pre-roll + 640ms speech + 250ms tail ≈ 1190ms (well under full 300+640+960=1900ms)
        let pcmMs = emittedPcm.map { $0.count / 32 } ?? 0
        assertCheck(
            "vad.utterance_preroll_hysteresis_trim",
            gotStart &&
            emittedPcm != nil &&
            emittedSpeechMs >= 580 && emittedSpeechMs <= 720 &&
            pcmMs >= 1000 && pcmMs <= 1350 &&
            vad.state == .idle,
            "start=\(gotStart), speechMs=\(emittedSpeechMs), pcmMs=\(pcmMs)"
        )

        // Pause during speech discards partial buffer & suppresses TTS; resume warms up ~120ms against echo
        // and immediately detects normal speech afterward without threshold inflation
        _ = feed(vad, chunks: 5, ms: 32, amp: 0.15)
        let wasSpeaking = (vad.state == .speaking)
        let pauseAct = vad.pause()
        let pausedLoudActions = feed(vad, chunks: 10, ms: 32, amp: 0.35)
        vad.resume()
        let warmupEchoActions = feed(vad, chunks: 3, ms: 32, amp: 0.25) // 96ms inside 120ms warmup
        let echoTriggered = warmupEchoActions.contains {
            if case .speechStart = $0 { return true }
            return false
        }
        // Finish remaining 24ms warmup (1 chunk = 32ms) then speak at normal volume (0.10)
        _ = feed(vad, chunks: 1, ms: 32, amp: 0.005)
        let postWarmupSpeech = feed(vad, chunks: 4, ms: 32, amp: 0.10)
        let postWarmupTriggered = postWarmupSpeech.contains {
            if case .speechStart = $0 { return true }
            return false
        }
        var pauseOk = false
        if case .level(let lvl, let spk, let psd) = pauseAct {
            pauseOk = (lvl == 0.0 && !spk && psd)
        }
        assertCheck(
            "vad.pause_suppress_and_resume_warmup",
            wasSpeaking && pauseOk && pausedLoudActions.isEmpty && !echoTriggered && postWarmupTriggered && vad.state == .speaking,
            "wasSpeaking=\(wasSpeaking), pausedEmpty=\(pausedLoudActions.isEmpty), echoTriggered=\(echoTriggered), postWarmupTriggered=\(postWarmupTriggered)"
        )

        // maxUtteranceMs safety flush (5000ms)
        let capVad = AdaptiveVadProcessor(config: vadCfg)
        let continuousActions = feed(capVad, chunks: 165, ms: 32, amp: 0.18) // 5280ms continuous speech
        let capUtterances = continuousActions.filter {
            if case .utterance(_, _) = $0 { return true }
            return false
        }
        assertCheck("vad.max_utterance_flush", capUtterances.count == 1, "count=\(capUtterances.count)")
    }

    let failed = checks.filter { !$0.1 }
    let summary: [String: Any] = [
        "ok": failed.isEmpty,
        "version": HELPER_VERSION,
        "passed": checks.count - failed.count,
        "total": checks.count,
        "checks": checks.map { ["name": $0.0, "ok": $0.1, "detail": $0.2] }
    ]
    print(jsonStringify(summary))
    return failed.isEmpty ? 0 : 1
}

// MARK: - Main Entrypoint

let cliOptions = HelperCLIOptions.parse(CommandLine.arguments)

if cliOptions.version {
    print("dsh-app-helper \(HELPER_VERSION)")
    exit(0)
}

if cliOptions.selfTest {
    exit(runHelperSelfTests())
}

let app = NSApplication.shared
app.setActivationPolicy(.accessory)
let delegate = HelperAppDelegate(options: cliOptions)
app.delegate = delegate
app.run()
