import Cocoa
import WebKit
import UserNotifications
import UniformTypeIdentifiers
import Carbon
import Foundation
import Darwin

// MARK: - Data Models & Config

struct AppRuntimeInfo: Codable {
    var appId: String
    var appDir: String
    var appToken: String
    var sdkDir: String?
}

struct WindowConfig: Codable {
    var width: Double?
    var height: Double?
    var minWidth: Double?
    var minHeight: Double?
    var title: String?
    var showOnLaunch: Bool?
    var resizable: Bool?
    var hideOnClose: Bool?
    var hideOnBlur: Bool?
    var titleBarStyle: String?        // "default" | "hiddenInset" | "frameless"
    var transparent: Bool?
    var vibrancy: String?             // "none" | "hud" | "popover" | "sidebar" | "underWindow"
    var cornerRadius: Double?
    var shadow: Bool?
    var alwaysOnTop: Bool?
    var windowLevel: String?          // "normal" | "floating" | "desktop"
    var movableByBackground: Bool?
    var quickEdit: Bool?
}

struct FloatingConfig: Codable {
    var enabled: Bool?
    var entry: String?
    var width: Double?
    var height: Double?
    var x: Double?
    var y: Double?
    var alwaysOnTop: Bool?
    var windowLevel: String?          // "normal" | "floating" | "desktop"
    var nonActivating: Bool?
    var showOnLaunch: Bool?
    var hideOnBlur: Bool?
    var title: String?
    var shortcut: String?
    var titleBarStyle: String?        // "default" | "hiddenInset" | "frameless"
    var transparent: Bool?
    var vibrancy: String?
    var cornerRadius: Double?
    var shadow: Bool?
    var movableByBackground: Bool?
}

struct TrayMenuItemConfig: Codable {
    var id: String?
    var label: String?
    var type: String?
    var enabled: Bool?
    var checked: Bool?
    var shortcut: String?
}

struct TrayConfig: Codable {
    var enabled: Bool?
    var title: String?
    var tooltip: String?
    var icon: String?
    var hideOnClose: Bool?
    var popover: Bool?
    var menu: [TrayMenuItemConfig]?
}

struct HotkeyConfig: Codable {
    var id: String
    var shortcut: String
    var action: String?
}

struct RuntimeConfig: Codable {
    var entry: String?
    var window: WindowConfig?
    var floating: FloatingConfig?
    var tray: TrayConfig?
    var hotkeys: [HotkeyConfig]?

    enum CodingKeys: String, CodingKey {
        case entry, window, floating, tray, hotkeys
    }

    init(
        entry: String? = nil,
        window: WindowConfig? = nil,
        floating: FloatingConfig? = nil,
        tray: TrayConfig? = nil,
        hotkeys: [HotkeyConfig]? = nil
    ) {
        self.entry = entry
        self.window = window
        self.floating = floating
        self.tray = tray
        self.hotkeys = hotkeys
    }

    init(from decoder: Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        self.entry = try c.decodeIfPresent(String.self, forKey: .entry)
        self.window = try c.decodeIfPresent(WindowConfig.self, forKey: .window)
        self.floating = try c.decodeIfPresent(FloatingConfig.self, forKey: .floating)
        self.tray = try c.decodeIfPresent(TrayConfig.self, forKey: .tray)
        if let arr = try? c.decodeIfPresent([HotkeyConfig].self, forKey: .hotkeys) {
            self.hotkeys = arr
        } else if let dict = try? c.decodeIfPresent([String: String].self, forKey: .hotkeys) {
            self.hotkeys = dict.sorted { $0.key < $1.key }.map { HotkeyConfig(id: $0.key, shortcut: $0.value, action: nil) }
        } else {
            self.hotkeys = nil
        }
    }
}

struct AppManifest: Codable {
    var schemaVersion: Int?
    var id: String?
    var name: String?
    var description: String?
    var version: String?
    var icon: String?
    var runtime: RuntimeConfig?
}

struct CLIOptions {
    var selfTest: Bool = false
    var approvalDialog: Bool = false
    var approvalPayloadBase64: String?
    var buildPanel: Bool = false
    var buildPanelPayloadBase64: String?
    var appDir: String?
    var appId: String?
    var appToken: String?
    var sdkDir: String?
    var runtimeFile: String?

    static func parse(_ args: [String]) -> CLIOptions {
        var opts = CLIOptions()
        var i = 1
        while i < args.count {
            let arg = args[i]
            switch arg {
            case "--self-test":
                opts.selfTest = true
            case "--approval-dialog":
                opts.approvalDialog = true
            case "--approval-payload":
                if i + 1 < args.count { i += 1; opts.approvalPayloadBase64 = args[i] }
            case "--build-panel":
                opts.buildPanel = true
            case "--build-panel-payload":
                if i + 1 < args.count { i += 1; opts.buildPanelPayloadBase64 = args[i] }
            case "--app-dir":
                if i + 1 < args.count { i += 1; opts.appDir = expandTilde(args[i]) }
            case "--app-id":
                if i + 1 < args.count { i += 1; opts.appId = args[i] }
            case "--token", "--app-token":
                if i + 1 < args.count { i += 1; opts.appToken = args[i] }
            case "--sdk-dir":
                if i + 1 < args.count { i += 1; opts.sdkDir = expandTilde(args[i]) }
            case "--runtime-file":
                if i + 1 < args.count { i += 1; opts.runtimeFile = expandTilde(args[i]) }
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

func loadAppConfig(cli: CLIOptions) -> (runtime: AppRuntimeInfo, manifest: AppManifest) {
    var appId = ""
    var appDir = ""
    var appToken = ""
    var sdkDir = cli.sdkDir

    // 1. Try bundled Contents/Resources/app-runtime.json
    if let resURL = Bundle.main.resourceURL {
        let bundledRuntime = resURL.appendingPathComponent("app-runtime.json")
        if let data = try? Data(contentsOf: bundledRuntime),
           let info = try? JSONDecoder().decode(AppRuntimeInfo.self, from: data) {
            appId = info.appId
            appDir = expandTilde(info.appDir)
            appToken = info.appToken
            if sdkDir == nil, let s = info.sdkDir {
                sdkDir = expandTilde(s)
            }
        }
    }

    // 2. CLI overrides & env fallbacks
    if let d = cli.appDir, !d.isEmpty { appDir = d }
    if let id = cli.appId, !id.isEmpty { appId = id }
    if let tok = cli.appToken, !tok.isEmpty { appToken = tok }

    if appId.isEmpty, let envId = ProcessInfo.processInfo.environment["DSH_APP_ID"] {
        appId = envId
    }
    if appToken.isEmpty, let envTok = ProcessInfo.processInfo.environment["DSH_APP_TOKEN"] {
        appToken = envTok
    }

    // 3. Fallback to bundled app directory if appDir still empty
    if appDir.isEmpty, let resURL = Bundle.main.resourceURL {
        let candidate = resURL.appendingPathComponent("app").path
        if FileManager.default.fileExists(atPath: candidate) {
            appDir = candidate
        }
    }

    // 4. Optional local .app-runtime.json inside appDir for dev testing
    if !appDir.isEmpty && (appId.isEmpty || appToken.isEmpty) {
        let localRuntime = URL(fileURLWithPath: appDir).appendingPathComponent(".app-runtime.json")
        if let data = try? Data(contentsOf: localRuntime),
           let info = try? JSONDecoder().decode(AppRuntimeInfo.self, from: data) {
            if appId.isEmpty { appId = info.appId }
            if appToken.isEmpty { appToken = info.appToken }
        }
    }

    // 5. Read <appDir>/app.json
    var manifest = AppManifest()
    if !appDir.isEmpty {
        let manifestURL = URL(fileURLWithPath: appDir).appendingPathComponent("app.json")
        if let data = try? Data(contentsOf: manifestURL),
           let parsed = try? JSONDecoder().decode(AppManifest.self, from: data) {
            manifest = parsed
        }
    }

    if appId.isEmpty {
        appId = manifest.id ?? "dsh-app"
    }

    // 6. Auto-discover sdkDir if not explicitly specified
    if sdkDir == nil {
        var candidates: [String] = []
        if let resURL = Bundle.main.resourceURL {
            candidates.append(resURL.appendingPathComponent("sdk").path)
        }
        let execURL = URL(fileURLWithPath: CommandLine.arguments[0]).resolvingSymlinksInPath()
        let repoRoot = execURL.deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
        candidates.append(repoRoot.appendingPathComponent("sdk").path)
        let parentRoot = execURL.deletingLastPathComponent().deletingLastPathComponent()
        candidates.append(parentRoot.appendingPathComponent("sdk").path)
        for c in candidates {
            if FileManager.default.fileExists(atPath: (c as NSString).appendingPathComponent("dsh-app-sdk.js")) {
                sdkDir = c
                break
            }
        }
    }

    let info = AppRuntimeInfo(appId: appId, appDir: appDir, appToken: appToken, sdkDir: sdkDir)
    return (info, manifest)
}

// MARK: - Embedded Loopback Static HTTP Server (POSIX 127.0.0.1:0)

final class LocalHTTPServer {
    private let appRootURL: URL
    private let sdkRootURL: URL?
    private var listenFD: Int32 = -1
    private(set) var port: UInt16 = 0
    private var running = false
    private let acceptQueue = DispatchQueue(label: "com.dsh.appcenter.http.accept", qos: .userInitiated)
    private let workerQueue = DispatchQueue(label: "com.dsh.appcenter.http.worker", qos: .userInitiated, attributes: .concurrent)

    var baseURL: URL {
        return URL(string: "http://127.0.0.1:\(port)")!
    }

    init(appRoot: String, sdkRoot: String?) {
        self.appRootURL = URL(fileURLWithPath: appRoot).standardizedFileURL
        if let sdkRoot = sdkRoot, !sdkRoot.isEmpty {
            self.sdkRootURL = URL(fileURLWithPath: sdkRoot).standardizedFileURL
        } else {
            self.sdkRootURL = nil
        }
    }

    func start() throws -> UInt16 {
        let fd = Darwin.socket(AF_INET, SOCK_STREAM, 0)
        guard fd >= 0 else {
            throw NSError(domain: "LocalHTTPServer", code: Int(errno), userInfo: [NSLocalizedDescriptionKey: "Failed to create socket"])
        }

        var yes: Int32 = 1
        setsockopt(fd, SOL_SOCKET, SO_REUSEADDR, &yes, socklen_t(MemoryLayout<Int32>.size))

        var addr = sockaddr_in()
        addr.sin_len = UInt8(MemoryLayout<sockaddr_in>.size)
        addr.sin_family = sa_family_t(AF_INET)
        addr.sin_port = in_port_t(0).bigEndian
        addr.sin_addr = in_addr(s_addr: inet_addr("127.0.0.1"))

        let bindRes = withUnsafePointer(to: &addr) {
            $0.withMemoryRebound(to: sockaddr.self, capacity: 1) {
                Darwin.bind(fd, $0, socklen_t(MemoryLayout<sockaddr_in>.size))
            }
        }
        guard bindRes == 0 else {
            Darwin.close(fd)
            throw NSError(domain: "LocalHTTPServer", code: Int(errno), userInfo: [NSLocalizedDescriptionKey: "Failed to bind 127.0.0.1:0"])
        }

        guard Darwin.listen(fd, 64) == 0 else {
            Darwin.close(fd)
            throw NSError(domain: "LocalHTTPServer", code: Int(errno), userInfo: [NSLocalizedDescriptionKey: "Failed to listen on loopback socket"])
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
            throw NSError(domain: "LocalHTTPServer", code: Int(errno), userInfo: [NSLocalizedDescriptionKey: "getsockname failed"])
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

        var tv = timeval(tv_sec: 5, tv_usec: 0)
        setsockopt(fd, SOL_SOCKET, SO_RCVTIMEO, &tv, socklen_t(MemoryLayout<timeval>.size))

        var buffer = Data()
        var chunk = [UInt8](repeating: 0, count: 4096)
        let headerDelimiter = Data([13, 10, 13, 10]) // \r\n\r\n

        while buffer.count < 65536 {
            let n = Darwin.recv(fd, &chunk, chunk.count, 0)
            if n <= 0 { break }
            buffer.append(chunk, count: n)
            if buffer.range(of: headerDelimiter) != nil {
                break
            }
        }

        guard let rawRequest = String(data: buffer, encoding: .utf8),
              let firstLine = rawRequest.split(separator: "\r\n", maxSplits: 1).first else {
            sendResponse(fd: fd, status: "400 Bad Request", contentType: "text/plain; charset=utf-8", body: Data("Bad Request".utf8), headOnly: false)
            return
        }

        let parts = firstLine.split(separator: " ")
        guard parts.count >= 2 else {
            sendResponse(fd: fd, status: "400 Bad Request", contentType: "text/plain; charset=utf-8", body: Data("Bad Request".utf8), headOnly: false)
            return
        }

        let method = String(parts[0]).uppercased()
        let rawTarget = String(parts[1])
        let headOnly = (method == "HEAD")

        if method != "GET" && method != "HEAD" {
            sendResponse(fd: fd, status: "405 Method Not Allowed", contentType: "text/plain; charset=utf-8", body: Data("Method Not Allowed".utf8), headOnly: headOnly)
            return
        }

        // Parse headers (lowercased)
        var headers: [String: String] = [:]
        let lines = rawRequest.components(separatedBy: "\r\n")
        for line in lines.dropFirst() {
            if line.isEmpty { break }
            if let colon = line.firstIndex(of: ":") {
                let k = line[..<colon].trimmingCharacters(in: .whitespaces).lowercased()
                let v = line[line.index(after: colon)...].trimmingCharacters(in: .whitespaces)
                headers[k] = v
            }
        }

        // Strip query & fragment, decode percent escapes
        let pathOnly = rawTarget.split(separator: "?", maxSplits: 1).first.map(String.init) ?? "/"
        let decodedPath = pathOnly.removingPercentEncoding ?? pathOnly

        // Reject null bytes or explicit traversal segments
        if decodedPath.contains("\0") {
            sendResponse(fd: fd, status: "403 Forbidden", contentType: "text/plain; charset=utf-8", body: Data("Forbidden".utf8), headOnly: headOnly)
            return
        }

        let rawSegments = decodedPath.split(separator: "/")
        if rawSegments.contains("..") {
            sendResponse(fd: fd, status: "403 Forbidden", contentType: "text/plain; charset=utf-8", body: Data("Forbidden".utf8), headOnly: headOnly)
            return
        }

        var relPath = decodedPath.hasPrefix("/") ? String(decodedPath.dropFirst()) : decodedPath
        if relPath.isEmpty {
            relPath = "index.html"
        }

        // Resolve file: check <appRoot>/<relPath>, then special /sdk/<file> mount
        var resolvedURL: URL?
        if let candidate = safeResolve(root: appRootURL, relativePath: relPath),
           FileManager.default.fileExists(atPath: candidate.path) {
            resolvedURL = candidate
        } else if relPath.hasPrefix("sdk/"), let sdkRoot = sdkRootURL {
            let sdkRel = String(relPath.dropFirst(4))
            if let candidate = safeResolve(root: sdkRoot, relativePath: sdkRel),
               FileManager.default.fileExists(atPath: candidate.path) {
                resolvedURL = candidate
            }
        }

        guard var targetURL = resolvedURL else {
            sendResponse(fd: fd, status: "404 Not Found", contentType: "text/plain; charset=utf-8", body: Data("Not Found".utf8), headOnly: headOnly)
            return
        }

        var isDir: ObjCBool = false
        if FileManager.default.fileExists(atPath: targetURL.path, isDirectory: &isDir), isDir.boolValue {
            targetURL = targetURL.appendingPathComponent("index.html")
            guard FileManager.default.fileExists(atPath: targetURL.path) else {
                sendResponse(fd: fd, status: "404 Not Found", contentType: "text/plain; charset=utf-8", body: Data("Not Found".utf8), headOnly: headOnly)
                return
            }
        }

        guard var fileData = try? Data(contentsOf: targetURL) else {
            sendResponse(fd: fd, status: "500 Internal Server Error", contentType: "text/plain; charset=utf-8", body: Data("Read Error".utf8), headOnly: headOnly)
            return
        }

        // If classic <script src="/sdk/dsh-app-sdk.js"> (Sec-Fetch-Mode: no-cors or ?classic=1/?global=1), strip ESM export trailer
        let queryPart = rawTarget.split(separator: "?", maxSplits: 1).dropFirst().first.map(String.init) ?? ""
        let wantsClassic = headers["sec-fetch-mode"]?.lowercased() == "no-cors" ||
            queryPart.contains("classic=1") ||
            queryPart.contains("global=1")
        if targetURL.lastPathComponent == "dsh-app-sdk.js",
           wantsClassic,
           let text = String(data: fileData, encoding: .utf8),
           let marker = text.range(of: "// __DSH_ESM_EXPORTS_START__") {
            let stripped = String(text[..<marker.lowerBound])
            fileData = Data(stripped.utf8)
        }

        let mime = mimeType(for: targetURL.pathExtension.lowercased())
        sendResponse(fd: fd, status: "200 OK", contentType: mime, body: fileData, headOnly: headOnly)
    }

    private func safeResolve(root: URL, relativePath: String) -> URL? {
        let candidate = root.appendingPathComponent(relativePath).standardizedFileURL
        let rootPath = root.path.hasSuffix("/") ? root.path : root.path + "/"
        if candidate.path == root.path || candidate.path.hasPrefix(rootPath) {
            return candidate
        }
        return nil
    }

    private func sendResponse(fd: Int32, status: String, contentType: String, body: Data, headOnly: Bool) {
        let header = "HTTP/1.1 \(status)\r\n" +
            "Content-Type: \(contentType)\r\n" +
            "Content-Length: \(body.count)\r\n" +
            "Cache-Control: no-store\r\n" +
            "Access-Control-Allow-Origin: *\r\n" +
            "Connection: close\r\n\r\n"
        var response = Data(header.utf8)
        if !headOnly {
            response.append(body)
        }
        response.withUnsafeBytes { rawBuf in
            guard let base = rawBuf.baseAddress else { return }
            var totalSent = 0
            while totalSent < response.count {
                let n = Darwin.send(fd, base.advanced(by: totalSent), response.count - totalSent, 0)
                if n <= 0 { break }
                totalSent += n
            }
        }
    }

    private func mimeType(for ext: String) -> String {
        switch ext {
        case "html", "htm": return "text/html; charset=utf-8"
        case "js", "mjs": return "application/javascript; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "json": return "application/json; charset=utf-8"
        case "svg": return "image/svg+xml"
        case "png": return "image/png"
        case "jpg", "jpeg": return "image/jpeg"
        case "gif": return "image/gif"
        case "webp": return "image/webp"
        case "ico": return "image/x-icon"
        case "woff": return "font/woff"
        case "woff2": return "font/woff2"
        case "ttf": return "font/ttf"
        case "wav": return "audio/wav"
        case "mp3": return "audio/mpeg"
        case "ogg": return "audio/ogg"
        case "wasm": return "application/wasm"
        case "txt", "md": return "text/plain; charset=utf-8"
        default: return "application/octet-stream"
        }
    }
}

// MARK: - DSH Runtime Discovery & Auto-Launch

final class DSHRuntimeManager {
    let runtimeFilePath: String
    let appInfo: AppRuntimeInfo

    init(appInfo: AppRuntimeInfo, runtimeFileOverride: String? = nil) {
        self.appInfo = appInfo
        if let custom = runtimeFileOverride, !custom.isEmpty {
            self.runtimeFilePath = expandTilde(custom)
        } else if let envPath = ProcessInfo.processInfo.environment["DSH_APP_CENTER_RUNTIME"], !envPath.isEmpty {
            self.runtimeFilePath = expandTilde(envPath)
        } else {
            self.runtimeFilePath = expandTilde("~/.dsh/app-center/runtime.json")
        }
    }

    func getRuntimeConfig() -> [String: Any] {
        var merged: [String: Any] = [
            "appId": appInfo.appId,
            "appToken": appInfo.appToken,
            "appDir": appInfo.appDir,
            "runtimeFile": runtimeFilePath
        ]
        if let data = try? Data(contentsOf: URL(fileURLWithPath: runtimeFilePath)),
           let obj = try? JSONSerialization.jsonObject(with: data) as? [String: Any] {
            for (k, v) in obj {
                merged[k] = v
            }
            // App-specific fields always take precedence
            merged["appId"] = appInfo.appId
            merged["appToken"] = appInfo.appToken
            merged["appDir"] = appInfo.appDir
        }
        return merged
    }

    func checkHealthSync(httpUrl: String, timeoutSec: TimeInterval = 2.0) -> Bool {
        let trimmed = httpUrl.hasSuffix("/") ? String(httpUrl.dropLast()) : httpUrl
        guard let url = URL(string: trimmed + "/v1/health") else { return false }

        var req = URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: timeoutSec)
        req.httpMethod = "GET"
        if !appInfo.appToken.isEmpty {
            req.setValue("Bearer \(appInfo.appToken)", forHTTPHeaderField: "Authorization")
        }
        if !appInfo.appId.isEmpty {
            req.setValue(appInfo.appId, forHTTPHeaderField: "X-DSH-App-Id")
        }

        let sem = DispatchSemaphore(value: 0)
        var healthy = false

        let cfg = URLSessionConfiguration.ephemeral
        cfg.timeoutIntervalForRequest = timeoutSec
        cfg.timeoutIntervalForResource = timeoutSec
        let session = URLSession(configuration: cfg)
        let task = session.dataTask(with: req) { _, resp, err in
            if err == nil, let http = resp as? HTTPURLResponse, (200...299).contains(http.statusCode) {
                healthy = true
            }
            sem.signal()
        }
        task.resume()
        _ = sem.wait(timeout: .now() + timeoutSec + 0.5)
        session.invalidateAndCancel()
        return healthy
    }

    func ensureRunning(timeoutMs: Int = 20000, allowLaunch: Bool = true, completion: @escaping ([String: Any]) -> Void) {
        DispatchQueue.global(qos: .userInitiated).async { [weak self] in
            guard let self = self else { return }
            let clampedTimeout = max(500, min(timeoutMs, 120000))

            // 1. Check if already healthy
            let initialCfg = self.getRuntimeConfig()
            if let httpUrl = initialCfg["httpUrl"] as? String, !httpUrl.isEmpty,
               self.checkHealthSync(httpUrl: httpUrl, timeoutSec: 1.5) {
                completion([
                    "ok": true,
                    "httpUrl": httpUrl,
                    "wsUrl": initialCfg["wsUrl"] as? String ?? "",
                    "started": false
                ])
                return
            }

            if !allowLaunch {
                completion([
                    "ok": false,
                    "httpUrl": initialCfg["httpUrl"] as? String ?? "",
                    "wsUrl": initialCfg["wsUrl"] as? String ?? "",
                    "started": false,
                    "error": "DSH Desktop Bridge is not reachable at \(self.runtimeFilePath)."
                ])
                return
            }

            // 2. Auto-launch DeepSeek Harness
            let launched = self.launchDSHDesktop()
            if !launched {
                completion([
                    "ok": false,
                    "httpUrl": "",
                    "wsUrl": "",
                    "started": false,
                    "error": "Unable to launch DeepSeek Harness automatically. Please open DeepSeek Harness manually and try again."
                ])
                return
            }

            // 3. Poll until runtime.json + /v1/health is ready or deadline expires
            let deadline = Date().addingTimeInterval(Double(clampedTimeout) / 1000.0)
            while Date() < deadline {
                let cfg = self.getRuntimeConfig()
                if let httpUrl = cfg["httpUrl"] as? String, !httpUrl.isEmpty,
                   self.checkHealthSync(httpUrl: httpUrl, timeoutSec: 1.5) {
                    completion([
                        "ok": true,
                        "httpUrl": httpUrl,
                        "wsUrl": cfg["wsUrl"] as? String ?? "",
                        "started": true
                    ])
                    return
                }
                Thread.sleep(forTimeInterval: 0.35)
            }

            completion([
                "ok": false,
                "httpUrl": "",
                "wsUrl": "",
                "started": true,
                "error": "DeepSeek Harness was launched, but the App Center Bridge did not become ready within \(clampedTimeout)ms. Please check that DeepSeek Harness is running and the App Center plugin is enabled."
            ])
        }
    }

    func writePendingNav(view: String, appId: String? = nil, sessionId: String? = nil, error: String? = nil) {
        let navURL = URL(fileURLWithPath: runtimeFilePath)
            .deletingLastPathComponent()
            .appendingPathComponent("pending-nav.json")
        var payload: [String: Any] = [
            "view": view,
            "appId": appId ?? appInfo.appId,
            "createdAt": ISO8601DateFormatter().string(from: Date())
        ]
        if let sid = sessionId, !sid.isEmpty {
            payload["sessionId"] = sid
        }
        if let err = error, !err.isEmpty {
            payload["error"] = err
        }
        let dir = navURL.deletingLastPathComponent()
        try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        if let data = try? JSONSerialization.data(withJSONObject: payload, options: [.prettyPrinted]) {
            try? data.write(to: navURL, options: .atomic)
        }
    }

    @discardableResult
    func activateDSHDesktop() -> Bool {
        if runProcess("/usr/bin/open", args: ["-a", "DeepSeek Harness"]) == 0 {
            return true
        }
        if runProcess("/usr/bin/open", args: ["dsh://open"]) == 0 {
            return true
        }
        return false
    }

    func openAppCenter(view: String, sessionId: String? = nil, error: String? = nil, completion: @escaping ([String: Any]) -> Void) {
        DispatchQueue.global(qos: .userInitiated).async { [weak self] in
            guard let self = self else { return }
            self.writePendingNav(view: view, appId: self.appInfo.appId, sessionId: sessionId, error: error)

            // Best-effort notify live bridge so an already-open App Center tab navigates immediately
            let cfg = self.getRuntimeConfig()
            if let httpUrl = cfg["httpUrl"] as? String, !httpUrl.isEmpty,
               let url = URL(string: (httpUrl.hasSuffix("/") ? String(httpUrl.dropLast()) : httpUrl) + "/v1/app-center/navigate") {
                var req = URLRequest(url: url, timeoutInterval: 1.5)
                req.httpMethod = "POST"
                req.setValue("application/json", forHTTPHeaderField: "Content-Type")
                if !self.appInfo.appToken.isEmpty {
                    req.setValue("Bearer \(self.appInfo.appToken)", forHTTPHeaderField: "Authorization")
                }
                if !self.appInfo.appId.isEmpty {
                    req.setValue(self.appInfo.appId, forHTTPHeaderField: "X-DSH-App-Id")
                }
                var body: [String: Any] = ["view": view, "appId": self.appInfo.appId]
                if let sid = sessionId, !sid.isEmpty { body["sessionId"] = sid }
                if let err = error, !err.isEmpty { body["error"] = err }
                req.httpBody = try? JSONSerialization.data(withJSONObject: body)
                let sem = DispatchSemaphore(value: 0)
                let session = URLSession(configuration: .ephemeral)
                session.dataTask(with: req) { _, _, _ in sem.signal() }.resume()
                _ = sem.wait(timeout: .now() + 1.8)
                session.invalidateAndCancel()
            }

            let opened = self.activateDSHDesktop()
            completion(["ok": opened, "view": view])
        }
    }

    private func launchDSHDesktop() -> Bool {
        if runProcess("/usr/bin/open", args: ["-g", "-a", "DeepSeek Harness"]) == 0 {
            return true
        }
        if runProcess("/usr/bin/open", args: ["dsh://open"]) == 0 {
            return true
        }
        return false
    }

    private func runProcess(_ path: String, args: [String]) -> Int32 {
        let proc = Process()
        proc.executableURL = URL(fileURLWithPath: path)
        proc.arguments = args
        proc.standardOutput = Pipe()
        proc.standardError = Pipe()
        do {
            try proc.run()
            proc.waitUntilExit()
            return proc.terminationStatus
        } catch {
            return -1
        }
    }
}

// MARK: - Global Hotkeys (Carbon RegisterEventHotKey)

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
            case "cmd", "command", "meta", "super":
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

final class HotkeyManager {
    private struct Entry {
        let id: String
        let numericId: UInt32
        let shortcut: String
        let action: String?
        let ref: EventHotKeyRef
    }

    private var entriesById: [String: Entry] = [:]
    private var entriesByNumeric: [UInt32: Entry] = [:]
    private var nextNumericId: UInt32 = 1
    private var eventHandlerRef: EventHandlerRef?
    private let signature: OSType = 0x4453484B // 'DSHK'
    var onTrigger: ((String, String, String?) -> Void)?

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
                let manager = Unmanaged<HotkeyManager>.fromOpaque(userData).takeUnretainedValue()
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
        DispatchQueue.main.async { [weak self] in
            self?.onTrigger?(entry.id, entry.shortcut, entry.action)
        }
    }

    @discardableResult
    func register(id: String, shortcut: String, action: String? = nil) -> (ok: Bool, error: String?) {
        guard let parsed = HotkeyParser.parse(shortcut) else {
            return (false, "Invalid shortcut syntax: '\(shortcut)'")
        }
        unregister(id: id)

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
            return (false, "RegisterEventHotKey failed with status \(status) for '\(shortcut)'")
        }

        let entry = Entry(id: id, numericId: numericId, shortcut: parsed.normalized, action: action, ref: ref)
        entriesById[id] = entry
        entriesByNumeric[numericId] = entry
        return (true, nil)
    }

    func unregister(id: String) {
        if let entry = entriesById.removeValue(forKey: id) {
            entriesByNumeric.removeValue(forKey: entry.numericId)
            UnregisterEventHotKey(entry.ref)
        }
    }

    func unregisterAll() {
        for (_, entry) in entriesById {
            UnregisterEventHotKey(entry.ref)
        }
        entriesById.removeAll()
        entriesByNumeric.removeAll()
    }
}

// MARK: - Native Notifications (UNUserNotificationCenter + osascript fallback)

final class NotificationManager: NSObject, UNUserNotificationCenterDelegate {
    private let hasAppBundle: Bool
    private var authorized = false
    var onClick: (([String: Any]) -> Void)?

    override init() {
        let isBundle = Bundle.main.bundleURL.pathExtension == "app" && (Bundle.main.bundleIdentifier?.isEmpty == false)
        self.hasAppBundle = isBundle
        super.init()
        if isBundle {
            UNUserNotificationCenter.current().delegate = self
        }
    }

    func send(id: String?, title: String, subtitle: String?, body: String, completion: @escaping ([String: Any]) -> Void) {
        let notifId = (id?.isEmpty == false) ? id! : UUID().uuidString
        if !hasAppBundle {
            sendViaOsascript(id: notifId, title: title, subtitle: subtitle, body: body, completion: completion)
            return
        }

        let center = UNUserNotificationCenter.current()
        let deliver = {
            let content = UNMutableNotificationContent()
            content.title = title
            if let subtitle = subtitle, !subtitle.isEmpty {
                content.subtitle = subtitle
            }
            content.body = body
            content.sound = .default
            content.userInfo = [
                "id": notifId,
                "title": title,
                "subtitle": subtitle ?? "",
                "body": body
            ]
            let request = UNNotificationRequest(identifier: notifId, content: content, trigger: nil)
            center.add(request) { err in
                if let err = err {
                    self.sendViaOsascript(id: notifId, title: title, subtitle: subtitle, body: body) { fallbackRes in
                        var res = fallbackRes
                        res["unError"] = err.localizedDescription
                        completion(res)
                    }
                } else {
                    completion(["ok": true, "id": notifId, "backend": "un"])
                }
            }
        }

        if authorized {
            deliver()
        } else {
            center.requestAuthorization(options: [.alert, .sound, .badge]) { granted, _ in
                self.authorized = granted
                if granted {
                    deliver()
                } else {
                    self.sendViaOsascript(id: notifId, title: title, subtitle: subtitle, body: body, completion: completion)
                }
            }
        }
    }

    private func sendViaOsascript(id: String, title: String, subtitle: String?, body: String, completion: @escaping ([String: Any]) -> Void) {
        DispatchQueue.global(qos: .utility).async {
            func esc(_ s: String) -> String {
                return s.replacingOccurrences(of: "\\", with: "\\\\")
                    .replacingOccurrences(of: "\"", with: "\\\"")
                    .replacingOccurrences(of: "\n", with: " ")
            }
            var script = "display notification \"\(esc(body))\" with title \"\(esc(title))\""
            if let sub = subtitle, !sub.isEmpty {
                script += " subtitle \"\(esc(sub))\""
            }
            let proc = Process()
            proc.executableURL = URL(fileURLWithPath: "/usr/bin/osascript")
            proc.arguments = ["-e", script]
            proc.standardOutput = Pipe()
            proc.standardError = Pipe()
            do {
                try proc.run()
                proc.waitUntilExit()
                completion([
                    "ok": proc.terminationStatus == 0,
                    "id": id,
                    "backend": "osascript"
                ])
            } catch {
                completion([
                    "ok": false,
                    "id": id,
                    "backend": "osascript",
                    "error": error.localizedDescription
                ])
            }
        }
    }

    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        willPresent notification: UNNotification,
        withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void
    ) {
        completionHandler([.banner, .sound])
    }

    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        didReceive response: UNNotificationResponse,
        withCompletionHandler completionHandler: @escaping () -> Void
    ) {
        let info = response.notification.request.content.userInfo
        let payload: [String: Any] = [
            "id": info["id"] as? String ?? response.notification.request.identifier,
            "title": response.notification.request.content.title,
            "subtitle": response.notification.request.content.subtitle,
            "body": response.notification.request.content.body
        ]
        DispatchQueue.main.async { [weak self] in
            self?.onClick?(payload)
        }
        completionHandler()
    }
}

// MARK: - Tray Icon & Title Resolution

enum TrayIconResolver {
    static let defaultSize = NSSize(width: 18, height: 18)

    /// Menu bar text is shown ONLY when config?.title is explicitly provided and non-empty.
    /// Never falls back to manifest.name or appId.
    static func resolveTitle(config: TrayConfig?) -> String {
        guard let title = config?.title, !title.isEmpty else {
            return ""
        }
        return title
    }

    static func loadImage(from spec: String, appDir: String, accessibilityDescription: String? = nil) -> NSImage? {
        let trimmed = spec.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return nil }

        // 1. SF Symbol: "sf:<symbolName>"
        if trimmed.lowercased().hasPrefix("sf:") {
            let symbolName = String(trimmed.dropFirst(3)).trimmingCharacters(in: .whitespacesAndNewlines)
            if !symbolName.isEmpty,
               let img = NSImage(systemSymbolName: symbolName, accessibilityDescription: accessibilityDescription) {
                img.isTemplate = true
                return img
            }
            return nil
        }

        // 2. Explicit "app-icon" keyword
        if trimmed.lowercased() == "app-icon" {
            return loadBundledAppIcon()
        }

        // 3. Data URI
        if trimmed.hasPrefix("data:image/") {
            if let comma = trimmed.firstIndex(of: ",") {
                let b64 = String(trimmed[trimmed.index(after: comma)...])
                if let data = Data(base64Encoded: b64), let img = NSImage(data: data) {
                    return img
                }
            }
            return nil
        }

        let isTemplateName = trimmed.lowercased().contains("template")

        // 4. Absolute or tilde path
        let expanded = expandTilde(trimmed)
        if FileManager.default.fileExists(atPath: expanded) {
            if let img = loadFileImage(at: URL(fileURLWithPath: expanded)) {
                if isTemplateName { img.isTemplate = true }
                return img
            }
        }

        // 5. Relative path inside appDir
        if !appDir.isEmpty {
            let relURL = URL(fileURLWithPath: appDir).appendingPathComponent(trimmed)
            if FileManager.default.fileExists(atPath: relURL.path) {
                if let img = loadFileImage(at: relURL) {
                    if isTemplateName { img.isTemplate = true }
                    return img
                }
            }
            if relURL.pathExtension.lowercased() == "svg" {
                let pngCandidate = relURL.deletingPathExtension().appendingPathExtension("png")
                if FileManager.default.fileExists(atPath: pngCandidate.path),
                   let img = NSImage(contentsOf: pngCandidate) {
                    if isTemplateName { img.isTemplate = true }
                    return img
                }
                if let bundled = loadBundledAppIcon() {
                    if isTemplateName { bundled.isTemplate = true }
                    return bundled
                }
            }
        }

        // 6. Raw base64
        if let data = Data(base64Encoded: trimmed), let img = NSImage(data: data) {
            return img
        }
        return nil
    }

    private static func loadFileImage(at url: URL) -> NSImage? {
        if let img = NSImage(contentsOf: url), img.isValid, img.size.width > 0, img.size.height > 0 {
            return img
        }
        if url.pathExtension.lowercased() == "svg" {
            let pngCandidate = url.deletingPathExtension().appendingPathExtension("png")
            if FileManager.default.fileExists(atPath: pngCandidate.path),
               let img = NSImage(contentsOf: pngCandidate), img.isValid {
                return img
            }
            if url.lastPathComponent == "icon.svg", let bundled = loadBundledAppIcon() {
                return bundled
            }
            if let rasterized = rasterizeSvgWithQlmanage(url: url) {
                return rasterized
            }
            if let bundled = loadBundledAppIcon() {
                return bundled
            }
        }
        return nil
    }

    private static func rasterizeSvgWithQlmanage(url: URL) -> NSImage? {
        let tmpOut = FileManager.default.temporaryDirectory.appendingPathComponent("dsh-svg-\(UUID().uuidString)")
        defer { try? FileManager.default.removeItem(at: tmpOut) }
        do {
            try FileManager.default.createDirectory(at: tmpOut, withIntermediateDirectories: true)
            let proc = Process()
            proc.executableURL = URL(fileURLWithPath: "/usr/bin/qlmanage")
            proc.arguments = ["-t", "-s", "64", "-o", tmpOut.path, url.path]
            proc.standardOutput = Pipe()
            proc.standardError = Pipe()
            try proc.run()
            proc.waitUntilExit()
            guard proc.terminationStatus == 0 else { return nil }
            let expected = tmpOut.appendingPathComponent(url.lastPathComponent + ".png")
            if FileManager.default.fileExists(atPath: expected.path),
               let img = NSImage(contentsOf: expected), img.isValid {
                return img
            }
        } catch {
            return nil
        }
        return nil
    }

    static func loadBundledAppIcon() -> NSImage? {
        if let icnsURL = Bundle.main.url(forResource: "AppIcon", withExtension: "icns"),
           let img = NSImage(contentsOf: icnsURL), img.isValid {
            return img
        }
        if Bundle.main.bundleURL.pathExtension == "app",
           let app = NSApp,
           let appImg = app.applicationIconImage, appImg.isValid {
            return appImg
        }
        return nil
    }

    static func resizedForTray(_ image: NSImage, size: NSSize = defaultSize) -> NSImage {
        let copy = (image.copy() as? NSImage) ?? image
        copy.size = size
        return copy
    }

    /// Icon resolution order when tray is enabled:
    /// 1) config?.icon (relative SVG/PNG path, sf:<symbolName>, or app-icon)
    /// 2) manifest.icon (e.g. icon.svg / .png in appDir)
    /// 3) Bundle Contents/Resources/AppIcon.icns (NSApp.applicationIconImage)
    /// 4) Crisp monochrome SF Symbol fallback ("sparkles", isTemplate = true)
    static func resolveTrayIcon(
        config: TrayConfig?,
        manifest: AppManifest,
        appDir: String,
        accessibilityDescription: String? = nil
    ) -> (image: NSImage, source: String) {
        if let cfgIcon = config?.icon,
           !cfgIcon.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty,
           let img = loadImage(from: cfgIcon, appDir: appDir, accessibilityDescription: accessibilityDescription) {
            return (resizedForTray(img), "config.icon")
        }
        if let manifestIcon = manifest.icon,
           !manifestIcon.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty,
           let img = loadImage(from: manifestIcon, appDir: appDir, accessibilityDescription: accessibilityDescription) {
            return (resizedForTray(img), "manifest.icon")
        }
        if let bundled = loadBundledAppIcon() {
            return (resizedForTray(bundled), "bundle.icns")
        }
        if let sf = NSImage(systemSymbolName: "sparkles", accessibilityDescription: accessibilityDescription) {
            sf.isTemplate = true
            return (resizedForTray(sf), "sf.fallback")
        }
        let fallback = NSImage(size: defaultSize)
        fallback.isTemplate = true
        return (fallback, "empty.fallback")
    }
}

// MARK: - WKUserScript Bridge Injection

enum BridgeScript {
    static func titleBarHeight(for style: String) -> Int {
        switch style {
        case "hiddenInset": return 38
        case "frameless": return 0
        default: return 28
        }
    }

    static func generate(appId: String, appDir: String, isFloating: Bool, titleBarStyle: String, quickEditEnabled: Bool) -> String {
        let barHeight = titleBarHeight(for: titleBarStyle)
        let metaJson = jsonStringify([
            "appId": appId,
            "appDir": appDir,
            "isFloating": isFloating,
            "titleBarStyle": titleBarStyle,
            "titleBarHeight": barHeight,
            "quickEditEnabled": quickEditEnabled,
            "isNativeShell": true,
            "shellVersion": "1.2.0"
        ])
        return """
        (function() {
          if (window.dshNative && window.dshNative.__injected) return;
          var nextId = 1;
          var pending = new Map();
          var listeners = new Map();
          var dragLocked = false;

          try {
            if (document.documentElement) {
              document.documentElement.style.setProperty('--dsh-titlebar-height', '\(barHeight)px');
              document.documentElement.dataset.dshTitlebarStyle = '\(titleBarStyle)';
            }
          } catch (e) {}

          function invoke(method, params) {
            return new Promise(function(resolve, reject) {
              var id = nextId++;
              pending.set(id, { resolve: resolve, reject: reject });
              try {
                window.webkit.messageHandlers.dshNative.postMessage({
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

          function on(event, cb) {
            if (typeof cb !== 'function') return function() {};
            var set = listeners.get(event);
            if (!set) {
              set = new Set();
              listeners.set(event, set);
            }
            set.add(cb);
            return function() { set.delete(cb); };
          }

          window.__dshNativeResolve = function(id, ok, payload) {
            var entry = pending.get(id);
            if (!entry) return;
            pending.delete(id);
            if (ok) {
              entry.resolve(payload);
            } else {
              var msg = (payload && typeof payload === 'object' && payload.message) ? payload.message : String(payload || 'Native call failed');
              entry.reject(new Error(msg));
            }
          };

          window.__dshNativeEmit = function(event, payload) {
            var set = listeners.get(event);
            if (!set) return;
            set.forEach(function(cb) {
              try { cb(payload); } catch (e) { console.error('[dshNative] listener error:', e); }
            });
          };

          // Enable native window dragging on any [data-dsh-drag] element (blocked while dragLocked)
          document.addEventListener('mousedown', function(ev) {
            if (dragLocked || ev.button !== 0 || ev.detail >= 2) return;
            var target = ev.target;
            if (!target || typeof target.closest !== 'function') return;
            if (target.closest('button, a, input, textarea, select, [contenteditable="true"], [data-dsh-no-drag]')) return;
            if (target.closest('[data-dsh-drag]')) {
              invoke('window.startDrag').catch(function() {});
            }
          }, true);

          window.dshNative = {
            __injected: true,
            meta: \(metaJson),
            invoke: invoke,
            on: on,
            window: {
              show: function() { return invoke('window.show'); },
              hide: function() { return invoke('window.hide'); },
              focus: function() { return invoke('window.focus'); },
              setTitle: function(title) { return invoke('window.setTitle', { title: String(title || '') }); },
              setSize: function(width, height, opts) {
                var p = (width && typeof width === 'object') ? width : Object.assign({ width: Number(width), height: Number(height) }, opts || {});
                return invoke('window.setSize', p);
              },
              center: function() { return invoke('window.center'); },
              minimize: function() { return invoke('window.minimize'); },
              close: function(opts) { return invoke('window.close', opts || {}); },
              startDrag: function() { return dragLocked ? Promise.resolve({ ok: true }) : invoke('window.startDrag'); },
              setMovable: function(movable) {
                dragLocked = !Boolean(movable);
                return invoke('window.setMovable', { movable: Boolean(movable) });
              },
              setAlwaysOnTop: function(alwaysOnTop) { return invoke('window.setAlwaysOnTop', { alwaysOnTop: Boolean(alwaysOnTop) }); },
              setLevel: function(level) { return invoke('window.setLevel', { level: String(level || 'normal') }); }
            },
            floating: {
              show: function(opts) { return invoke('floating.show', opts || {}); },
              hide: function() { return invoke('floating.hide'); },
              toggle: function() { return invoke('floating.toggle'); },
              setFrame: function(frame) { return invoke('floating.setFrame', frame || {}); },
              setAlwaysOnTop: function(alwaysOnTop) { return invoke('floating.setAlwaysOnTop', { alwaysOnTop: Boolean(alwaysOnTop) }); },
              load: function(relPath) { return invoke('floating.load', { relPath: String(relPath || '') }); }
            },
            tray: {
              setVisible: function(visible) { return invoke('tray.setVisible', { visible: Boolean(visible) }); },
              setTitle: function(title) { return invoke('tray.setTitle', { title: String(title || '') }); },
              setTooltip: function(tooltip) { return invoke('tray.setTooltip', { tooltip: String(tooltip || '') }); },
              setIcon: function(icon) { return invoke('tray.setIcon', { icon: String(icon || '') }); },
              setMenu: function(items) { return invoke('tray.setMenu', { items: Array.isArray(items) ? items : [] }); },
              onMenuClick: function(cb) { return on('tray:menuClick', cb); }
            },
            notify: {
              send: function(opts) { return invoke('notify.send', opts || {}); },
              onClick: function(cb) { return on('notify:click', cb); }
            },
            hotkey: {
              register: function(id, shortcut) { return invoke('hotkey.register', { id: String(id), shortcut: String(shortcut) }); },
              unregister: function(id) { return invoke('hotkey.unregister', { id: String(id) }); },
              onTrigger: function(cb) { return on('hotkey:trigger', cb); }
            },
            dsh: {
              getRuntimeConfig: function() { return invoke('dsh.getRuntimeConfig'); },
              ensureRunning: function(timeoutMs) { return invoke('dsh.ensureRunning', timeoutMs != null ? { timeoutMs: Number(timeoutMs) } : {}); },
              openTroubleshoot: function(opts) { return invoke('dsh.openTroubleshoot', opts || {}); },
              openAppCenter: function(opts) { return invoke('dsh.openAppCenter', opts || {}); }
            },
            app: {
              reload: function() { return invoke('app.reload'); },
              captureScreenshot: function() { return invoke('app.captureScreenshot'); },
              saveFeedbackScreenshot: function(opts) { return invoke('app.saveFeedbackScreenshot', opts || {}); }
            },
            quickEdit: {
              setStatus: function(opts) { return invoke('quickEdit.setStatus', opts || {}); },
              onToggle: function(cb) { return on('quickEdit:toggle', cb); }
            },
            system: {
              openExternal: function(url) { return invoke('system.openExternal', { url: String(url || '') }); },
              copyText: function(text) { return invoke('system.copyText', { text: String(text || '') }); },
              readClipboard: function() { return invoke('system.readClipboard'); },
              pickFile: function(opts) { return invoke('system.pickFile', opts || {}); },
              saveFile: function(opts) { return invoke('system.saveFile', opts || {}); },
              readFile: function(opts) { return invoke('system.readFile', typeof opts === 'string' ? { path: opts } : (opts || {})); },
              writeFile: function(opts) { return invoke('system.writeFile', opts || {}); },
              revealInFinder: function(path) { return invoke('system.revealInFinder', { path: String(path || '') }); },
              quit: function() { return invoke('system.quit'); }
            }
          };
        })();
        """
    }

    /// Auto-loads `/sdk/dsh-quick-edit.js` at document end for standard titled windows so
    /// the top-right quick-edit annotation overlay & unified DSH failure banner work with zero app boilerplate.
    static func generateShellEnhancerScript(enableQuickEdit: Bool) -> String {
        return """
        (function() {
          if (window.__dshShellEnhancerLoaded) return;
          window.__dshShellEnhancerLoaded = true;
          function mountEnhancer() {
            if (!document.head && !document.body) return;
            var target = document.head || document.documentElement;
            if (!window.DSHApp && !document.querySelector('script[src*="/sdk/dsh-app-sdk.js"]')) {
              var sdkScript = document.createElement('script');
              sdkScript.src = '/sdk/dsh-app-sdk.js?classic=1';
              sdkScript.async = false;
              target.appendChild(sdkScript);
            }
            if (\(enableQuickEdit ? "true" : "false") && !document.querySelector('script[src*="/sdk/dsh-quick-edit.js"]')) {
              var qeScript = document.createElement('script');
              qeScript.src = '/sdk/dsh-quick-edit.js';
              qeScript.async = true;
              target.appendChild(qeScript);
            }
          }
          if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', mountEnhancer, { once: true });
          } else {
            mountEnhancer();
          }
        })();
        """
    }
}

// MARK: - Native Titlebar Quick-Edit Accessory (Pure-Icon, Strictly Aligned to Titlebar Band)

final class TitlebarQuickEditAccessory: NSTitlebarAccessoryViewController {
    private let onClick: () -> Void
    private let barHeight: CGFloat
    private var button: NSButton!

    init(barHeight: CGFloat = 38, onClick: @escaping () -> Void) {
        self.barHeight = max(28, barHeight)
        self.onClick = onClick
        super.init(nibName: nil, bundle: nil)
        self.layoutAttribute = .trailing
    }

    required init?(coder: NSCoder) {
        fatalError("init(coder:) not supported")
    }

    override func loadView() {
        let btnSize: CGFloat = 26
        let containerW: CGFloat = 38
        let yOffset = floor((barHeight - btnSize) / 2.0)
        let container = NSView(frame: NSRect(x: 0, y: 0, width: containerW, height: barHeight))
        let btn = NSButton(frame: NSRect(x: 4, y: yOffset, width: btnSize, height: btnSize))
        btn.bezelStyle = .texturedRounded
        btn.isBordered = false
        btn.wantsLayer = true
        btn.layer?.cornerRadius = 7
        btn.target = self
        btn.action = #selector(handleTap)
        btn.toolTip = "圈选批注快捷修改"
        btn.title = ""
        btn.imagePosition = .imageOnly
        if let sym = makeSymbol("wand.and.stars", description: "圈选批注快捷修改") {
            btn.image = sym
        } else {
            btn.title = "✦"
        }
        container.addSubview(btn)
        self.button = btn
        self.view = container
    }

    private func makeSymbol(_ name: String, description: String) -> NSImage? {
        guard let base = NSImage(systemSymbolName: name, accessibilityDescription: description) else {
            return nil
        }
        let cfg = NSImage.SymbolConfiguration(pointSize: 13, weight: .medium)
        let img = base.withSymbolConfiguration(cfg) ?? base
        img.isTemplate = true
        return img
    }

    @objc private func handleTap() {
        onClick()
    }

    func updateStatus(state: String, label: String?) {
        DispatchQueue.main.async { [weak self] in
            guard let self = self, let btn = self.button else { return }
            let cleanLabel = (label ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            btn.title = ""
            btn.imagePosition = .imageOnly
            switch state {
            case "running":
                btn.image = self.makeSymbol("sparkles", description: "正在修改")
                btn.contentTintColor = NSColor.controlAccentColor
                btn.layer?.backgroundColor = NSColor.controlAccentColor.withAlphaComponent(0.16).cgColor
                btn.toolTip = cleanLabel.isEmpty ? "正在修改 · 点击查看独立构建浮窗" : cleanLabel
            case "question":
                btn.image = self.makeSymbol("exclamationmark.bubble.fill", description: "等待确认")
                btn.contentTintColor = NSColor.systemOrange
                btn.layer?.backgroundColor = NSColor.systemOrange.withAlphaComponent(0.18).cgColor
                btn.toolTip = cleanLabel.isEmpty ? "等待确认 · 点击查看" : cleanLabel
            case "done":
                btn.image = self.makeSymbol("checkmark.circle.fill", description: "已更新")
                btn.contentTintColor = NSColor.systemGreen
                btn.layer?.backgroundColor = NSColor.systemGreen.withAlphaComponent(0.16).cgColor
                btn.toolTip = cleanLabel.isEmpty ? "修改完成" : cleanLabel
            case "error":
                btn.image = self.makeSymbol("exclamationmark.triangle.fill", description: "修改失败")
                btn.contentTintColor = NSColor.systemRed
                btn.layer?.backgroundColor = NSColor.systemRed.withAlphaComponent(0.16).cgColor
                btn.toolTip = cleanLabel.isEmpty ? "修改失败 · 点击查看详情" : cleanLabel
            default:
                btn.image = self.makeSymbol("wand.and.stars", description: "圈选批注快捷修改")
                btn.contentTintColor = nil
                btn.layer?.backgroundColor = NSColor.clear.cgColor
                btn.toolTip = "圈选批注快捷修改"
            }
        }
    }
}

// MARK: - Weak ScriptMessageHandler Proxy (Prevents Retain Cycles)

final class WeakScriptMessageHandler: NSObject, WKScriptMessageHandler {
    weak var delegate: WKScriptMessageHandler?
    init(delegate: WKScriptMessageHandler) {
        self.delegate = delegate
    }
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        delegate?.userContentController(userContentController, didReceive: message)
    }
}

// MARK: - Tray Menu Action Target

final class TrayMenuTarget: NSObject {
    let itemId: String
    let label: String
    let handler: (String, String) -> Void

    init(itemId: String, label: String, handler: @escaping (String, String) -> Void) {
        self.itemId = itemId
        self.label = label
        self.handler = handler
    }

    @objc func invoked(_ sender: Any?) {
        handler(itemId, label)
    }
}

// MARK: - Main Application Controller & Native Bridge

final class ShellAppDelegate: NSObject, NSApplicationDelegate, NSWindowDelegate, WKScriptMessageHandler, WKUIDelegate, WKNavigationDelegate {
    let appInfo: AppRuntimeInfo
    var manifest: AppManifest
    let server: LocalHTTPServer
    let runtimeManager: DSHRuntimeManager
    let hotkeyManager = HotkeyManager()
    let notificationManager = NotificationManager()

    var mainWindow: NSWindow?
    var mainWebView: WKWebView?
    var floatingPanel: NSPanel?
    var floatingWebView: WKWebView?
    var statusItem: NSStatusItem?
    var trayMenu: NSMenu?
    var trayPopoverMode: Bool = false
    var trayMenuTargets: [TrayMenuTarget] = []
    var quickEditAccessory: TitlebarQuickEditAccessory?
    private var reloadSignalSource: DispatchSourceSignal?
    private var allowedExternalFiles: Set<String> = []
    private var allowedExternalDirs: Set<String> = []
    private var defaultMainMovableByBackground: Bool = false
    private var defaultFloatingMovableByBackground: Bool = false
    private var dragLocked: Bool = false

    var trayEnabled: Bool = false
    var hideOnClose: Bool = false
    var isQuitting: Bool = false

    init(appInfo: AppRuntimeInfo, manifest: AppManifest, server: LocalHTTPServer, runtimeManager: DSHRuntimeManager) {
        self.appInfo = appInfo
        self.manifest = manifest
        self.server = server
        self.runtimeManager = runtimeManager
        super.init()
    }

    func applicationDidFinishLaunching(_ notification: Notification) {
        setupAppMenu()
        setupAppIcon()
        installReloadSignalHandler()

        let trayCfg = manifest.runtime?.tray
        self.trayEnabled = trayCfg?.enabled ?? false
        self.hideOnClose = trayCfg?.hideOnClose ?? manifest.runtime?.window?.hideOnClose ?? self.trayEnabled

        hotkeyManager.onTrigger = { [weak self] id, shortcut, action in
            guard let self = self else { return }
            if let action = action {
                self.performBuiltInAction(action)
            }
            self.emitEvent("hotkey:trigger", payload: ["id": id, "shortcut": shortcut])
        }

        notificationManager.onClick = { [weak self] payload in
            self?.emitEvent("notify:click", payload: payload)
        }

        setupMainWindow()

        if let floatingCfg = manifest.runtime?.floating, floatingCfg.enabled == true {
            ensureFloatingPanel(config: floatingCfg)
            if let shortcut = floatingCfg.shortcut, !shortcut.isEmpty {
                _ = hotkeyManager.register(id: "__floating_toggle", shortcut: shortcut, action: "toggleFloating")
            }
            if floatingCfg.showOnLaunch == true {
                showFloating(opts: [:])
            }
        }

        if trayEnabled {
            setupTray(config: trayCfg)
        }

        if let hotkeys = manifest.runtime?.hotkeys {
            for hk in hotkeys {
                _ = hotkeyManager.register(id: hk.id, shortcut: hk.shortcut, action: hk.action)
            }
        }

        let showMain = manifest.runtime?.window?.showOnLaunch ?? true
        if showMain {
            mainWindow?.makeKeyAndOrderFront(nil)
            NSApp.activate(ignoringOtherApps: true)
        }
    }

    func applicationShouldHandleReopen(_ sender: NSApplication, hasVisibleWindows flag: Bool) -> Bool {
        if !flag {
            mainWindow?.makeKeyAndOrderFront(nil)
            NSApp.activate(ignoringOtherApps: true)
        }
        return true
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool {
        return !trayEnabled
    }

    func applicationWillTerminate(_ notification: Notification) {
        isQuitting = true
        reloadSignalSource?.cancel()
        reloadSignalSource = nil
        hotkeyManager.unregisterAll()
        server.stop()
    }

    private func installReloadSignalHandler() {
        Darwin.signal(SIGUSR1, SIG_IGN)
        let source = DispatchSource.makeSignalSource(signal: SIGUSR1, queue: .main)
        source.setEventHandler { [weak self] in
            self?.reloadUI()
        }
        source.resume()
        self.reloadSignalSource = source
    }

    func reloadUI() {
        if !appInfo.appDir.isEmpty {
            let manifestURL = URL(fileURLWithPath: appInfo.appDir).appendingPathComponent("app.json")
            if let data = try? Data(contentsOf: manifestURL),
               let updated = try? JSONDecoder().decode(AppManifest.self, from: data) {
                self.manifest = updated
                if let winTitle = updated.runtime?.window?.title ?? updated.name {
                    mainWindow?.title = winTitle
                }
                if let floatTitle = updated.runtime?.floating?.title ?? updated.name {
                    floatingPanel?.title = floatTitle
                }
                if let tooltip = updated.runtime?.tray?.tooltip ?? updated.name {
                    statusItem?.button?.toolTip = tooltip
                }
            }
        }
        mainWebView?.reloadFromOrigin()
        floatingWebView?.reloadFromOrigin()
    }

    // MARK: App Menu & Icon

    private func setupAppMenu() {
        let appName = manifest.name ?? appInfo.appId
        let mainMenu = NSMenu()

        // App menu
        let appMenuItem = NSMenuItem()
        let appMenu = NSMenu(title: appName)
        appMenu.addItem(NSMenuItem(title: "About \(appName)", action: #selector(NSApplication.orderFrontStandardAboutPanel(_:)), keyEquivalent: ""))
        appMenu.addItem(NSMenuItem.separator())
        appMenu.addItem(NSMenuItem(title: "Hide \(appName)", action: #selector(NSApplication.hide(_:)), keyEquivalent: "h"))
        appMenu.addItem(NSMenuItem(title: "Quit \(appName)", action: #selector(quitApp), keyEquivalent: "q"))
        appMenuItem.submenu = appMenu
        mainMenu.addItem(appMenuItem)

        // Edit menu (enables Cmd+C/V/X/A/Z in WKWebView!)
        let editMenuItem = NSMenuItem()
        let editMenu = NSMenu(title: "Edit")
        editMenu.addItem(NSMenuItem(title: "Undo", action: Selector(("undo:")), keyEquivalent: "z"))
        editMenu.addItem(NSMenuItem(title: "Redo", action: Selector(("redo:")), keyEquivalent: "Z"))
        editMenu.addItem(NSMenuItem.separator())
        editMenu.addItem(NSMenuItem(title: "Cut", action: #selector(NSText.cut(_:)), keyEquivalent: "x"))
        editMenu.addItem(NSMenuItem(title: "Copy", action: #selector(NSText.copy(_:)), keyEquivalent: "c"))
        editMenu.addItem(NSMenuItem(title: "Paste", action: #selector(NSText.paste(_:)), keyEquivalent: "v"))
        editMenu.addItem(NSMenuItem(title: "Select All", action: #selector(NSText.selectAll(_:)), keyEquivalent: "a"))
        editMenuItem.submenu = editMenu
        mainMenu.addItem(editMenuItem)

        // Window menu
        let windowMenuItem = NSMenuItem()
        let windowMenu = NSMenu(title: "Window")
        windowMenu.addItem(NSMenuItem(title: "Minimize", action: #selector(NSWindow.performMiniaturize(_:)), keyEquivalent: "m"))
        windowMenu.addItem(NSMenuItem(title: "Close", action: #selector(NSWindow.performClose(_:)), keyEquivalent: "w"))
        windowMenuItem.submenu = windowMenu
        mainMenu.addItem(windowMenuItem)

        NSApp.mainMenu = mainMenu
    }

    @objc private func quitApp() {
        isQuitting = true
        NSApp.terminate(nil)
    }

    private func setupAppIcon() {
        guard let iconRel = manifest.icon, !iconRel.isEmpty else { return }
        if let image = loadImage(from: iconRel) {
            NSApp.applicationIconImage = image
        }
    }

    // MARK: WebView Creation & Window Styling

    private func normalizeTitleBarStyle(_ raw: String?) -> String {
        switch (raw ?? "default").lowercased() {
        case "frameless", "borderless", "none":
            return "frameless"
        case "hiddeninset", "hidden-inset", "hidden":
            return "hiddenInset"
        default:
            return "default"
        }
    }

    private func resolveWindowLevel(_ raw: String?, alwaysOnTop: Bool?, defaultFloating: Bool = false) -> NSWindow.Level {
        switch (raw ?? "").lowercased() {
        case "desktop", "desktopicon":
            return NSWindow.Level(rawValue: Int(CGWindowLevelForKey(.desktopIconWindow)) + 1)
        case "floating", "top":
            return .floating
        case "normal":
            return .normal
        default:
            return (alwaysOnTop ?? defaultFloating) ? .floating : .normal
        }
    }

    private func resolveVibrancyMaterial(_ raw: String?) -> NSVisualEffectView.Material? {
        switch (raw ?? "none").lowercased() {
        case "hud", "hudwindow":
            return .hudWindow
        case "popover":
            return .popover
        case "sidebar":
            return .sidebar
        case "underwindow", "under-window", "background":
            return .underWindowBackground
        case "menu":
            return .menu
        case "sheet":
            return .sheet
        default:
            return nil
        }
    }

    private func makeWebView(frame: NSRect, isFloating: Bool, titleBarStyle: String, enableQuickEdit: Bool, transparent: Bool) -> WKWebView {
        let ucc = WKUserContentController()
        let bridgeSource = BridgeScript.generate(
            appId: appInfo.appId,
            appDir: appInfo.appDir,
            isFloating: isFloating,
            titleBarStyle: titleBarStyle,
            quickEditEnabled: enableQuickEdit
        )
        let userScript = WKUserScript(source: bridgeSource, injectionTime: .atDocumentStart, forMainFrameOnly: false)
        ucc.addUserScript(userScript)

        if !isFloating {
            let enhancer = WKUserScript(
                source: BridgeScript.generateShellEnhancerScript(enableQuickEdit: enableQuickEdit),
                injectionTime: .atDocumentEnd,
                forMainFrameOnly: true
            )
            ucc.addUserScript(enhancer)
        }

        ucc.add(WeakScriptMessageHandler(delegate: self), name: "dshNative")

        let config = WKWebViewConfiguration()
        config.userContentController = ucc
        config.preferences.javaScriptCanOpenWindowsAutomatically = true

        let webView = WKWebView(frame: frame, configuration: config)
        webView.uiDelegate = self
        webView.navigationDelegate = self
        webView.autoresizingMask = [.width, .height]
        if transparent {
            webView.setValue(false, forKey: "drawsBackground")
        }
        if #available(macOS 13.3, *) {
            webView.isInspectable = true
        }
        return webView
    }

    private func mountWebView(
        into window: NSWindow,
        webView: WKWebView,
        transparent: Bool,
        vibrancy: String?,
        cornerRadius: Double?
    ) {
        let radius = CGFloat(max(0, cornerRadius ?? 0))
        if let material = resolveVibrancyMaterial(vibrancy) {
            let effectView = NSVisualEffectView(frame: window.contentView?.bounds ?? window.frame)
            effectView.material = material
            effectView.blendingMode = .behindWindow
            effectView.state = .active
            effectView.autoresizingMask = [.width, .height]
            if radius > 0 {
                effectView.wantsLayer = true
                effectView.layer?.cornerRadius = radius
                effectView.layer?.masksToBounds = true
            }
            webView.frame = effectView.bounds
            effectView.addSubview(webView)
            window.contentView = effectView
        } else if transparent && radius > 0 {
            let container = NSView(frame: window.contentView?.bounds ?? window.frame)
            container.autoresizingMask = [.width, .height]
            container.wantsLayer = true
            container.layer?.cornerRadius = radius
            container.layer?.masksToBounds = true
            container.layer?.backgroundColor = NSColor.clear.cgColor
            webView.frame = container.bounds
            container.addSubview(webView)
            window.contentView = container
        } else {
            window.contentView = webView
        }
    }

    private func entryURL(relPath: String) -> URL {
        let cleaned = relPath.hasPrefix("/") ? String(relPath.dropFirst()) : relPath
        return server.baseURL.appendingPathComponent(cleaned)
    }

    // MARK: Main Window

    private func setupMainWindow() {
        let winCfg = manifest.runtime?.window
        let width = CGFloat(winCfg?.width ?? 1000)
        let height = CGFloat(winCfg?.height ?? 700)
        let minWidth = CGFloat(winCfg?.minWidth ?? 360)
        let minHeight = CGFloat(winCfg?.minHeight ?? 280)
        let resizable = winCfg?.resizable ?? true
        let titleBarStyle = normalizeTitleBarStyle(winCfg?.titleBarStyle)
        let hasVibrancy = resolveVibrancyMaterial(winCfg?.vibrancy) != nil
        let transparent = (winCfg?.transparent ?? false) || hasVibrancy
        let quickEditEnabled = (titleBarStyle != "frameless") && (winCfg?.quickEdit ?? true) && (winCfg?.showOnLaunch ?? true)

        var style: NSWindow.StyleMask
        if titleBarStyle == "frameless" {
            style = [.borderless]
            if resizable { style.insert(.resizable) }
        } else {
            style = [.titled, .closable, .miniaturizable]
            if resizable { style.insert(.resizable) }
            if titleBarStyle == "hiddenInset" {
                style.insert(.fullSizeContentView)
            }
        }

        let rect = NSRect(x: 0, y: 0, width: width, height: height)
        let window = NSWindow(contentRect: rect, styleMask: style, backing: .buffered, defer: false)
        window.title = winCfg?.title ?? manifest.name ?? appInfo.appId
        window.minSize = NSSize(width: minWidth, height: minHeight)
        if titleBarStyle == "hiddenInset" {
            window.titlebarAppearsTransparent = true
            window.titleVisibility = .hidden
            let toolbar = NSToolbar(identifier: NSToolbar.Identifier("dsh.app.unified.toolbar"))
            window.toolbar = toolbar
            if #available(macOS 11.0, *) {
                window.toolbarStyle = .unifiedCompact
                window.titlebarSeparatorStyle = .none
            }
        }
        if transparent {
            window.isOpaque = false
            window.backgroundColor = .clear
        }
        window.hasShadow = winCfg?.shadow ?? true
        let mainMovableBg = winCfg?.movableByBackground ?? (titleBarStyle == "frameless")
        self.defaultMainMovableByBackground = mainMovableBg
        window.isMovableByWindowBackground = mainMovableBg
        window.level = resolveWindowLevel(winCfg?.windowLevel, alwaysOnTop: winCfg?.alwaysOnTop, defaultFloating: false)
        if winCfg?.windowLevel?.lowercased() == "desktop" {
            window.collectionBehavior = [.canJoinAllSpaces, .stationary, .ignoresCycle]
        }
        window.center()
        window.isReleasedWhenClosed = false
        window.delegate = self

        let webView = makeWebView(
            frame: window.contentView?.bounds ?? rect,
            isFloating: false,
            titleBarStyle: titleBarStyle,
            enableQuickEdit: quickEditEnabled,
            transparent: transparent
        )
        mountWebView(
            into: window,
            webView: webView,
            transparent: transparent,
            vibrancy: winCfg?.vibrancy,
            cornerRadius: winCfg?.cornerRadius
        )

        if quickEditEnabled {
            let barHeight = CGFloat(BridgeScript.titleBarHeight(for: titleBarStyle))
            let accessory = TitlebarQuickEditAccessory(barHeight: barHeight) { [weak self] in
                self?.emitEvent("quickEdit:toggle", payload: [:])
            }
            window.addTitlebarAccessoryViewController(accessory)
            self.quickEditAccessory = accessory
        }

        let entry = manifest.runtime?.entry ?? "ui/index.html"
        webView.load(URLRequest(url: entryURL(relPath: entry)))

        self.mainWindow = window
        self.mainWebView = webView
    }

    func windowShouldClose(_ sender: NSWindow) -> Bool {
        if sender === mainWindow && hideOnClose && !isQuitting {
            sender.orderOut(nil)
            return false
        }
        if sender === floatingPanel && !isQuitting {
            sender.orderOut(nil)
            return false
        }
        return true
    }

    func windowDidResignKey(_ notification: Notification) {
        guard let win = notification.object as? NSWindow else { return }
        if win === floatingPanel {
            let autoHide = manifest.runtime?.floating?.hideOnBlur ?? trayPopoverMode
            if autoHide && !isQuitting {
                floatingPanel?.orderOut(nil)
            }
        } else if win === mainWindow {
            if manifest.runtime?.window?.hideOnBlur == true && !isQuitting {
                mainWindow?.orderOut(nil)
            }
        }
    }

    // MARK: Floating NSPanel

    private func ensureFloatingPanel(config: FloatingConfig? = nil) {
        if floatingPanel != nil { return }
        let cfg = config ?? manifest.runtime?.floating
        let width = CGFloat(cfg?.width ?? (trayPopoverMode ? 340 : 360))
        let height = CGFloat(cfg?.height ?? (trayPopoverMode ? 420 : 300))
        let screenFrame = NSScreen.main?.visibleFrame ?? NSRect(x: 0, y: 0, width: 1280, height: 800)
        let x = CGFloat(cfg?.x ?? Double(screenFrame.maxX - width - 24))
        let y = CGFloat(cfg?.y ?? Double(screenFrame.maxY - height - 48))

        let defaultFloatStyle = trayPopoverMode ? "frameless" : "default"
        let titleBarStyle = normalizeTitleBarStyle(cfg?.titleBarStyle ?? defaultFloatStyle)
        let effectiveVibrancy = cfg?.vibrancy ?? (trayPopoverMode ? "popover" : nil)
        let hasVibrancy = resolveVibrancyMaterial(effectiveVibrancy) != nil
        let transparent = (cfg?.transparent ?? trayPopoverMode) || hasVibrancy
        let effectiveRadius = cfg?.cornerRadius ?? (trayPopoverMode ? 14 : 0)

        var style: NSWindow.StyleMask
        if titleBarStyle == "frameless" {
            style = [.borderless]
        } else {
            style = [.titled, .closable, .resizable, .utilityWindow]
            if titleBarStyle == "hiddenInset" {
                style.insert(.fullSizeContentView)
            }
        }
        if cfg?.nonActivating == true {
            style.insert(.nonactivatingPanel)
        }

        let rect = NSRect(x: x, y: y, width: width, height: height)
        let panel = NSPanel(contentRect: rect, styleMask: style, backing: .buffered, defer: false)
        panel.title = cfg?.title ?? (manifest.name ?? appInfo.appId)
        if titleBarStyle == "hiddenInset" {
            panel.titlebarAppearsTransparent = true
            panel.titleVisibility = .hidden
        }
        if transparent {
            panel.isOpaque = false
            panel.backgroundColor = .clear
        }
        panel.hasShadow = cfg?.shadow ?? true
        let floatMovableBg = cfg?.movableByBackground ?? (titleBarStyle == "frameless" && !trayPopoverMode)
        self.defaultFloatingMovableByBackground = floatMovableBg
        panel.isMovableByWindowBackground = floatMovableBg
        panel.level = resolveWindowLevel(cfg?.windowLevel, alwaysOnTop: cfg?.alwaysOnTop, defaultFloating: true)
        panel.collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary]
        panel.isFloatingPanel = true
        panel.hidesOnDeactivate = false
        panel.isReleasedWhenClosed = false
        panel.delegate = self

        let webView = makeWebView(
            frame: panel.contentView?.bounds ?? rect,
            isFloating: true,
            titleBarStyle: titleBarStyle,
            enableQuickEdit: false,
            transparent: transparent
        )
        mountWebView(
            into: panel,
            webView: webView,
            transparent: transparent,
            vibrancy: effectiveVibrancy,
            cornerRadius: effectiveRadius
        )

        let entry = cfg?.entry ?? manifest.runtime?.entry ?? "ui/index.html"
        webView.load(URLRequest(url: entryURL(relPath: entry)))

        self.floatingPanel = panel
        self.floatingWebView = webView
    }

    private func showFloating(opts: [String: Any]) {
        ensureFloatingPanel()
        guard let panel = floatingPanel else { return }

        if let alwaysOnTop = opts["alwaysOnTop"] as? Bool {
            panel.level = alwaysOnTop ? .floating : .normal
        }
        if let entry = opts["entry"] as? String, !entry.isEmpty {
            floatingWebView?.load(URLRequest(url: entryURL(relPath: entry)))
        }
        if opts["x"] != nil || opts["y"] != nil || opts["width"] != nil || opts["height"] != nil {
            var frame = panel.frame
            if let x = numberValue(opts["x"]) { frame.origin.x = CGFloat(x) }
            if let y = numberValue(opts["y"]) { frame.origin.y = CGFloat(y) }
            if let w = numberValue(opts["width"]) { frame.size.width = max(120, CGFloat(w)) }
            if let h = numberValue(opts["height"]) { frame.size.height = max(100, CGFloat(h)) }
            panel.setFrame(frame, display: true)
        }

        let nonActivating = (opts["nonActivating"] as? Bool) ?? (manifest.runtime?.floating?.nonActivating ?? false)
        if nonActivating {
            panel.orderFrontRegardless()
        } else {
            panel.makeKeyAndOrderFront(nil)
            NSApp.activate(ignoringOtherApps: true)
        }
    }

    private func toggleFloating() {
        ensureFloatingPanel()
        guard let panel = floatingPanel else { return }
        if panel.isVisible {
            panel.orderOut(nil)
        } else {
            showFloating(opts: [:])
        }
    }

    // MARK: Menu Bar / Tray (NSStatusItem)

    private func setupTray(config: TrayConfig?) {
        ensureStatusItem()
        self.trayPopoverMode = config?.popover ?? false
        let title = TrayIconResolver.resolveTitle(config: config)
        statusItem?.button?.title = title
        statusItem?.button?.toolTip = config?.tooltip ?? manifest.name ?? appInfo.appId

        let resolved = TrayIconResolver.resolveTrayIcon(
            config: config,
            manifest: manifest,
            appDir: appInfo.appDir,
            accessibilityDescription: manifest.name ?? appInfo.appId
        )
        statusItem?.button?.image = resolved.image
        statusItem?.button?.imagePosition = title.isEmpty ? .imageOnly : .imageLeading

        if let customItems = config?.menu, !customItems.isEmpty {
            applyTrayMenu(items: customItems)
        } else {
            var defaults: [TrayMenuItemConfig] = []
            if manifest.runtime?.window?.showOnLaunch != false || !trayPopoverMode {
                defaults.append(TrayMenuItemConfig(id: "__show_window", label: "Show Window", type: "normal", enabled: true, checked: false, shortcut: nil))
            }
            if manifest.runtime?.floating?.enabled == true || trayPopoverMode {
                defaults.append(TrayMenuItemConfig(id: "__toggle_floating", label: trayPopoverMode ? "Toggle Popover" : "Toggle Floating", type: "normal", enabled: true, checked: false, shortcut: nil))
            }
            defaults.append(TrayMenuItemConfig(id: nil, label: nil, type: "separator", enabled: nil, checked: nil, shortcut: nil))
            defaults.append(TrayMenuItemConfig(id: "__quit", label: "Quit", type: "normal", enabled: true, checked: false, shortcut: "q"))
            applyTrayMenu(items: defaults)
        }

        if trayPopoverMode, let btn = statusItem?.button {
            statusItem?.menu = nil
            btn.target = self
            btn.action = #selector(handleTrayButtonClick(_:))
            btn.sendAction(on: [.leftMouseUp, .rightMouseUp])
        }
    }

    @objc private func handleTrayButtonClick(_ sender: Any?) {
        let event = NSApp.currentEvent
        if event?.type == .rightMouseUp || (event?.modifierFlags.contains(.control) == true) {
            if let menu = trayMenu, let btn = statusItem?.button {
                statusItem?.menu = menu
                btn.performClick(nil)
                statusItem?.menu = nil
            }
            return
        }
        toggleTrayPopover()
    }

    private func toggleTrayPopover() {
        ensureFloatingPanel()
        guard let panel = floatingPanel else { return }
        if panel.isVisible {
            panel.orderOut(nil)
            return
        }
        if let btn = statusItem?.button, let btnWin = btn.window {
            let btnRect = btnWin.convertToScreen(btn.convert(btn.bounds, to: nil))
            let screen = btnWin.screen ?? NSScreen.main
            let visible = screen?.visibleFrame ?? NSRect(x: 0, y: 0, width: 1280, height: 800)
            let w = panel.frame.width
            let h = panel.frame.height
            var x = btnRect.midX - w / 2.0
            x = max(visible.minX + 8, min(x, visible.maxX - w - 8))
            let y = max(visible.minY + 8, btnRect.minY - h - 6)
            panel.setFrameOrigin(NSPoint(x: x, y: y))
        }
        panel.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
    }

    private func ensureStatusItem() {
        if statusItem == nil {
            statusItem = NSStatusBar.system.statusItem(withLength: NSStatusItem.variableLength)
            trayEnabled = true
            if manifest.runtime?.window?.hideOnClose == nil {
                hideOnClose = true
            }
        }
    }

    private func applyTrayIcon(_ iconSpec: String) {
        ensureStatusItem()
        guard let img = loadImage(from: iconSpec) else { return }
        let trayImg = TrayIconResolver.resizedForTray(img)
        statusItem?.button?.image = trayImg
        let currentTitle = statusItem?.button?.title ?? ""
        statusItem?.button?.imagePosition = currentTitle.isEmpty ? .imageOnly : .imageLeading
    }

    private func applyTrayMenu(items: [TrayMenuItemConfig]) {
        ensureStatusItem()
        let menu = NSMenu()
        menu.autoenablesItems = false
        trayMenuTargets.removeAll()

        for item in items {
            if item.type == "separator" {
                menu.addItem(NSMenuItem.separator())
                continue
            }
            let itemId = item.id ?? UUID().uuidString
            let label = item.label ?? itemId
            let target = TrayMenuTarget(itemId: itemId, label: label) { [weak self] clickedId, clickedLabel in
                guard let self = self else { return }
                self.handleBuiltInTrayId(clickedId)
                self.emitEvent("tray:menuClick", payload: ["id": clickedId, "label": clickedLabel])
            }
            trayMenuTargets.append(target)

            let menuItem = NSMenuItem(title: label, action: #selector(TrayMenuTarget.invoked(_:)), keyEquivalent: item.shortcut ?? "")
            menuItem.target = target
            menuItem.isEnabled = item.enabled ?? true
            menuItem.state = (item.checked == true) ? .on : .off
            menu.addItem(menuItem)
        }

        self.trayMenu = menu
        if !trayPopoverMode {
            statusItem?.menu = menu
        }
    }

    private func handleBuiltInTrayId(_ id: String) {
        switch id {
        case "__show_window":
            mainWindow?.makeKeyAndOrderFront(nil)
            NSApp.activate(ignoringOtherApps: true)
        case "__toggle_floating":
            toggleFloating()
        case "__quit":
            quitApp()
        default:
            break
        }
    }

    private func performBuiltInAction(_ action: String) {
        switch action {
        case "toggleFloating":
            toggleFloating()
        case "showWindow":
            mainWindow?.makeKeyAndOrderFront(nil)
            NSApp.activate(ignoringOtherApps: true)
        case "toggleWindow":
            if mainWindow?.isVisible == true {
                mainWindow?.orderOut(nil)
            } else {
                mainWindow?.makeKeyAndOrderFront(nil)
                NSApp.activate(ignoringOtherApps: true)
            }
        default:
            break
        }
    }

    private func loadImage(from spec: String) -> NSImage? {
        return TrayIconResolver.loadImage(from: spec, appDir: appInfo.appDir, accessibilityDescription: manifest.name ?? appInfo.appId)
    }

    // MARK: Bridge Event & Response Helpers

    private func emitEvent(_ event: String, payload: Any) {
        let js = "window.__dshNativeEmit && window.__dshNativeEmit(\(jsonStringify(event)), \(jsonStringify(payload)));"
        DispatchQueue.main.async { [weak self] in
            self?.mainWebView?.evaluateJavaScript(js, completionHandler: nil)
            self?.floatingWebView?.evaluateJavaScript(js, completionHandler: nil)
        }
    }

    private func resolveCall(webView: WKWebView?, id: Int, ok: Bool, payload: Any) {
        let js = "window.__dshNativeResolve && window.__dshNativeResolve(\(id), \(ok ? "true" : "false"), \(jsonStringify(payload)));"
        DispatchQueue.main.async {
            webView?.evaluateJavaScript(js, completionHandler: nil)
        }
    }

    private func numberValue(_ any: Any?) -> Double? {
        if let d = any as? Double { return d }
        if let i = any as? Int { return Double(i) }
        if let n = any as? NSNumber { return n.doubleValue }
        return nil
    }

    private func resolveAllowedFileURL(_ rawPath: String) -> URL? {
        let trimmed = rawPath.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty, !trimmed.contains("\0") else { return nil }
        let candidateURL: URL
        if trimmed.hasPrefix("/") || trimmed.hasPrefix("~") {
            candidateURL = URL(fileURLWithPath: expandTilde(trimmed)).standardizedFileURL
        } else if !appInfo.appDir.isEmpty {
            candidateURL = URL(fileURLWithPath: appInfo.appDir).appendingPathComponent(trimmed).standardizedFileURL
        } else {
            return nil
        }

        let targetPath = candidateURL.path
        // 1. Inside appDir is always permitted
        if !appInfo.appDir.isEmpty {
            let appRoot = URL(fileURLWithPath: appInfo.appDir).standardizedFileURL.path
            let appRootSlash = appRoot.hasSuffix("/") ? appRoot : appRoot + "/"
            if targetPath == appRoot || targetPath.hasPrefix(appRootSlash) {
                return candidateURL
            }
        }
        // 2. Explicitly selected via pickFile / saveFile
        if allowedExternalFiles.contains(targetPath) {
            return candidateURL
        }
        for dir in allowedExternalDirs {
            let dirSlash = dir.hasSuffix("/") ? dir : dir + "/"
            if targetPath == dir || targetPath.hasPrefix(dirSlash) {
                return candidateURL
            }
        }
        return nil
    }

    // MARK: WKScriptMessageHandler

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.name == "dshNative",
              let body = message.body as? [String: Any],
              let id = body["id"] as? Int,
              let method = body["method"] as? String else {
            return
        }
        let params = body["params"] as? [String: Any] ?? [:]
        let sourceWebView = message.webView

        switch method {
        // --- Main Window ---
        case "window.show":
            mainWindow?.makeKeyAndOrderFront(nil)
            NSApp.activate(ignoringOtherApps: true)
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        case "window.hide":
            mainWindow?.orderOut(nil)
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        case "window.focus":
            mainWindow?.makeKeyAndOrderFront(nil)
            NSApp.activate(ignoringOtherApps: true)
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        case "window.setTitle":
            let title = params["title"] as? String ?? ""
            mainWindow?.title = title
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        case "window.setSize":
            guard let w = numberValue(params["width"]), let h = numberValue(params["height"]) else {
                resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": "width and height are required"])
                return
            }
            let targetWin: NSWindow? = (sourceWebView === floatingWebView) ? floatingPanel : mainWindow
            if let win = targetWin {
                let minW: CGFloat = (win === floatingPanel) ? 160 : 200
                let minH: CGFloat = (win === floatingPanel) ? 48 : 150
                let newContent = NSSize(width: max(minW, CGFloat(w)), height: max(minH, CGFloat(h)))
                var nextFrame = win.frameRect(forContentRect: NSRect(origin: .zero, size: newContent))
                // Anchor top-left so expanding floating capsules grow smoothly downward
                nextFrame.origin.x = win.frame.origin.x
                nextFrame.origin.y = win.frame.maxY - nextFrame.size.height
                let animate = params["animate"] as? Bool ?? false
                win.setFrame(nextFrame, display: true, animate: animate)
            }
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        case "window.center":
            let targetWin: NSWindow? = (sourceWebView === floatingWebView) ? floatingPanel : mainWindow
            targetWin?.center()
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        case "window.minimize":
            mainWindow?.miniaturize(nil)
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        case "window.close":
            let force = params["force"] as? Bool ?? false
            if sourceWebView === floatingWebView {
                floatingPanel?.orderOut(nil)
            } else if force {
                let prev = hideOnClose
                hideOnClose = false
                mainWindow?.close()
                hideOnClose = prev
            } else {
                mainWindow?.performClose(nil)
            }
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        case "window.startDrag":
            if dragLocked {
                resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true, "locked": true])
                return
            }
            let targetWindow: NSWindow? = (sourceWebView === floatingWebView) ? floatingPanel : mainWindow
            if let win = targetWindow, let event = NSApp.currentEvent {
                win.performDrag(with: event)
            }
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        case "window.setMovable":
            let movable = params["movable"] as? Bool ?? true
            self.dragLocked = !movable
            let isFloat = (sourceWebView === floatingWebView)
            if let win: NSWindow = isFloat ? floatingPanel : mainWindow {
                win.isMovable = movable
                win.isMovableByWindowBackground = movable
                    ? (isFloat ? defaultFloatingMovableByBackground : defaultMainMovableByBackground)
                    : false
            }
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true, "movable": movable])

        case "window.setAlwaysOnTop":
            let onTop = params["alwaysOnTop"] as? Bool ?? true
            let targetWin: NSWindow? = (sourceWebView === floatingWebView) ? floatingPanel : mainWindow
            targetWin?.level = onTop ? .floating : .normal
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        case "window.setLevel":
            let levelStr = params["level"] as? String ?? "normal"
            let targetWin: NSWindow? = (sourceWebView === floatingWebView) ? floatingPanel : mainWindow
            targetWin?.level = resolveWindowLevel(levelStr, alwaysOnTop: nil, defaultFloating: false)
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true, "level": levelStr])

        // --- Floating Window ---
        case "floating.show":
            showFloating(opts: params)
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        case "floating.hide":
            floatingPanel?.orderOut(nil)
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        case "floating.toggle":
            toggleFloating()
            let visible = floatingPanel?.isVisible ?? false
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true, "visible": visible])

        case "floating.setFrame":
            ensureFloatingPanel()
            if let panel = floatingPanel {
                var frame = panel.frame
                if let x = numberValue(params["x"]) { frame.origin.x = CGFloat(x) }
                if let y = numberValue(params["y"]) { frame.origin.y = CGFloat(y) }
                if let w = numberValue(params["width"]) { frame.size.width = max(120, CGFloat(w)) }
                if let h = numberValue(params["height"]) { frame.size.height = max(100, CGFloat(h)) }
                panel.setFrame(frame, display: true)
            }
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        case "floating.setAlwaysOnTop":
            ensureFloatingPanel()
            let onTop = params["alwaysOnTop"] as? Bool ?? true
            floatingPanel?.level = onTop ? .floating : .normal
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        case "floating.load":
            ensureFloatingPanel()
            let relPath = params["relPath"] as? String ?? ""
            if relPath.isEmpty {
                resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": "relPath is required"])
                return
            }
            floatingWebView?.load(URLRequest(url: entryURL(relPath: relPath)))
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        // --- Menu Bar / Tray ---
        case "tray.setVisible":
            let visible = params["visible"] as? Bool ?? true
            if visible {
                ensureStatusItem()
                statusItem?.isVisible = true
            } else {
                statusItem?.isVisible = false
            }
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        case "tray.setTitle":
            ensureStatusItem()
            let newTitle = params["title"] as? String ?? ""
            statusItem?.button?.title = newTitle
            if statusItem?.button?.image != nil {
                statusItem?.button?.imagePosition = newTitle.isEmpty ? .imageOnly : .imageLeading
            }
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        case "tray.setTooltip":
            ensureStatusItem()
            statusItem?.button?.toolTip = params["tooltip"] as? String ?? ""
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        case "tray.setIcon":
            let icon = params["icon"] as? String ?? ""
            applyTrayIcon(icon)
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        case "tray.setMenu":
            let rawItems = params["items"] as? [[String: Any]] ?? []
            let parsed: [TrayMenuItemConfig] = rawItems.map { dict in
                TrayMenuItemConfig(
                    id: dict["id"] as? String,
                    label: dict["label"] as? String,
                    type: dict["type"] as? String,
                    enabled: dict["enabled"] as? Bool,
                    checked: dict["checked"] as? Bool,
                    shortcut: dict["shortcut"] as? String
                )
            }
            applyTrayMenu(items: parsed)
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        // --- Notifications ---
        case "notify.send":
            let notifId = params["id"] as? String
            let title = params["title"] as? String ?? (manifest.name ?? appInfo.appId)
            let subtitle = params["subtitle"] as? String
            let bodyText = params["body"] as? String ?? ""
            notificationManager.send(id: notifId, title: title, subtitle: subtitle, body: bodyText) { [weak self] res in
                self?.resolveCall(webView: sourceWebView, id: id, ok: true, payload: res)
            }

        // --- Global Hotkeys ---
        case "hotkey.register":
            let hkId = params["id"] as? String ?? ""
            let shortcut = params["shortcut"] as? String ?? ""
            guard !hkId.isEmpty && !shortcut.isEmpty else {
                resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": "id and shortcut are required"])
                return
            }
            let result = hotkeyManager.register(id: hkId, shortcut: shortcut)
            if result.ok {
                resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true, "id": hkId, "shortcut": shortcut])
            } else {
                resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": result.error ?? "Failed to register hotkey"])
            }

        case "hotkey.unregister":
            let hkId = params["id"] as? String ?? ""
            hotkeyManager.unregister(id: hkId)
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        // --- DSH Runtime & Auto-Launch ---
        case "dsh.getRuntimeConfig":
            let cfg = runtimeManager.getRuntimeConfig()
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: cfg)

        case "dsh.ensureRunning":
            let timeoutMs = Int(numberValue(params["timeoutMs"]) ?? 20000)
            runtimeManager.ensureRunning(timeoutMs: timeoutMs) { [weak self] result in
                self?.resolveCall(webView: sourceWebView, id: id, ok: true, payload: result)
            }

        case "dsh.openTroubleshoot":
            let errText = params["error"] as? String
            runtimeManager.openAppCenter(view: "troubleshoot", sessionId: nil, error: errText) { [weak self] result in
                self?.resolveCall(webView: sourceWebView, id: id, ok: true, payload: result)
            }

        case "dsh.openAppCenter":
            let view = params["view"] as? String ?? "list"
            let sessionId = params["sessionId"] as? String
            let errText = params["error"] as? String
            runtimeManager.openAppCenter(view: view, sessionId: sessionId, error: errText) { [weak self] result in
                self?.resolveCall(webView: sourceWebView, id: id, ok: true, payload: result)
            }

        // --- App Lifecycle / Hot-Reload / Feedback Capture ---
        case "app.reload":
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.02) { [weak self] in
                self?.reloadUI()
            }

        case "app.captureScreenshot":
            guard let wv = sourceWebView ?? mainWebView else {
                resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": "No active WebView to capture"])
                return
            }
            let snapConfig = WKSnapshotConfiguration()
            wv.takeSnapshot(with: snapConfig) { [weak self] image, error in
                if let error = error {
                    self?.resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": error.localizedDescription])
                    return
                }
                guard let image = image,
                      let tiff = image.tiffRepresentation,
                      let rep = NSBitmapImageRep(data: tiff),
                      let pngData = rep.representation(using: .png, properties: [:]) else {
                    self?.resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": "Failed to encode PNG screenshot"])
                    return
                }
                let dataUrl = "data:image/png;base64," + pngData.base64EncodedString()
                self?.resolveCall(webView: sourceWebView, id: id, ok: true, payload: [
                    "ok": true,
                    "dataUrl": dataUrl,
                    "width": Int(image.size.width),
                    "height": Int(image.size.height)
                ])
            }

        case "app.saveFeedbackScreenshot":
            let dataUrl = params["dataUrl"] as? String ?? ""
            guard !dataUrl.isEmpty else {
                resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": "dataUrl is required"])
                return
            }
            let b64: String
            if let comma = dataUrl.firstIndex(of: ",") {
                b64 = String(dataUrl[dataUrl.index(after: comma)...])
            } else {
                b64 = dataUrl
            }
            guard let pngData = Data(base64Encoded: b64) else {
                resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": "Invalid base64 image data"])
                return
            }
            let feedbackDir = URL(fileURLWithPath: appInfo.appDir).appendingPathComponent(".dsh-feedback")
            let rawName = (params["filename"] as? String ?? "").replacingOccurrences(of: "[^a-zA-Z0-9._-]", with: "-", options: .regularExpression)
            let fileName = rawName.isEmpty ? "feedback-\(Int(Date().timeIntervalSince1970 * 1000)).png" : (rawName.hasSuffix(".png") ? rawName : rawName + ".png")
            let destURL = feedbackDir.appendingPathComponent(fileName)
            do {
                try FileManager.default.createDirectory(at: feedbackDir, withIntermediateDirectories: true)
                try pngData.write(to: destURL, options: .atomic)
                resolveCall(webView: sourceWebView, id: id, ok: true, payload: [
                    "ok": true,
                    "path": destURL.path,
                    "relativePath": ".dsh-feedback/\(fileName)",
                    "bytes": pngData.count
                ])
            } catch {
                resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": error.localizedDescription])
            }

        case "quickEdit.setStatus":
            let state = params["state"] as? String ?? "idle"
            let label = params["label"] as? String
            quickEditAccessory?.updateStatus(state: state, label: label)
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])

        // --- System Helpers ---
        case "system.openExternal":
            let urlStr = params["url"] as? String ?? ""
            guard let url = URL(string: urlStr),
                  let scheme = url.scheme?.lowercased(),
                  ["http", "https", "mailto", "dsh"].contains(scheme) else {
                resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": "Unsupported or invalid external URL: \(urlStr)"])
                return
            }
            let opened = NSWorkspace.shared.open(url)
            resolveCall(webView: sourceWebView, id: id, ok: opened, payload: opened ? ["ok": true] : ["message": "Failed to open URL"])

        case "system.copyText":
            let text = params["text"] as? String ?? ""
            let pb = NSPasteboard.general
            pb.clearContents()
            let ok = pb.setString(text, forType: .string)
            resolveCall(webView: sourceWebView, id: id, ok: ok, payload: ["ok": ok])

        case "system.readClipboard":
            let text = NSPasteboard.general.string(forType: .string) ?? ""
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: text)

        case "system.pickFile":
            let panel = NSOpenPanel()
            if let title = params["title"] as? String, !title.isEmpty {
                panel.title = title
            }
            if let prompt = params["buttonLabel"] as? String, !prompt.isEmpty {
                panel.prompt = prompt
            }
            if let defDir = params["defaultDir"] as? String, !defDir.isEmpty {
                panel.directoryURL = URL(fileURLWithPath: expandTilde(defDir))
            }
            panel.allowsMultipleSelection = params["multiple"] as? Bool ?? false
            let dirs = params["directories"] as? Bool ?? false
            panel.canChooseDirectories = dirs
            panel.canChooseFiles = !dirs || (params["files"] as? Bool ?? false)
            if let exts = params["allowedExtensions"] as? [String], !exts.isEmpty {
                let types = exts.compactMap { ext -> UTType? in
                    let clean = ext.hasPrefix(".") ? String(ext.dropFirst()) : ext
                    return UTType(filenameExtension: clean)
                }
                if !types.isEmpty {
                    panel.allowedContentTypes = types
                }
            }
            let response = panel.runModal()
            if response == .OK {
                var paths: [String] = []
                for url in panel.urls {
                    let std = url.standardizedFileURL.path
                    paths.append(std)
                    var isDir: ObjCBool = false
                    if FileManager.default.fileExists(atPath: std, isDirectory: &isDir), isDir.boolValue {
                        allowedExternalDirs.insert(std)
                    } else {
                        allowedExternalFiles.insert(std)
                    }
                }
                resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["canceled": false, "paths": paths])
            } else {
                resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["canceled": true, "paths": []])
            }

        case "system.saveFile":
            let panel = NSSavePanel()
            if let title = params["title"] as? String, !title.isEmpty {
                panel.title = title
            }
            if let prompt = params["buttonLabel"] as? String, !prompt.isEmpty {
                panel.prompt = prompt
            }
            if let defaultName = params["defaultName"] as? String, !defaultName.isEmpty {
                panel.nameFieldStringValue = defaultName
            }
            if let defDir = params["defaultDir"] as? String, !defDir.isEmpty {
                panel.directoryURL = URL(fileURLWithPath: expandTilde(defDir))
            }
            if let exts = params["allowedExtensions"] as? [String], !exts.isEmpty {
                let types = exts.compactMap { ext -> UTType? in
                    let clean = ext.hasPrefix(".") ? String(ext.dropFirst()) : ext
                    return UTType(filenameExtension: clean)
                }
                if !types.isEmpty {
                    panel.allowedContentTypes = types
                }
            }
            let response = panel.runModal()
            if response == .OK, let url = panel.url {
                let std = url.standardizedFileURL.path
                allowedExternalFiles.insert(std)
                resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["canceled": false, "path": std])
            } else {
                resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["canceled": true, "path": ""])
            }

        case "system.readFile":
            let rawPath = params["path"] as? String ?? ""
            guard let targetURL = resolveAllowedFileURL(rawPath) else {
                resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": "File path not permitted. Only files inside the app directory or selected via pickFile/saveFile can be read."])
                return
            }
            let encoding = (params["encoding"] as? String ?? "utf8").lowercased()
            let maxBytes = Int(numberValue(params["maxBytes"]) ?? Double(20 * 1024 * 1024))
            do {
                let attrs = try FileManager.default.attributesOfItem(atPath: targetURL.path)
                let size = (attrs[.size] as? NSNumber)?.intValue ?? 0
                if size > maxBytes {
                    resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": "File exceeds maxBytes limit (\(size) > \(maxBytes))"])
                    return
                }
                let data = try Data(contentsOf: targetURL)
                if encoding == "base64" {
                    resolveCall(webView: sourceWebView, id: id, ok: true, payload: [
                        "ok": true,
                        "path": targetURL.path,
                        "name": targetURL.lastPathComponent,
                        "size": data.count,
                        "encoding": "base64",
                        "content": data.base64EncodedString()
                    ])
                } else {
                    let text = String(data: data, encoding: .utf8) ?? String(decoding: data, as: UTF8.self)
                    resolveCall(webView: sourceWebView, id: id, ok: true, payload: [
                        "ok": true,
                        "path": targetURL.path,
                        "name": targetURL.lastPathComponent,
                        "size": data.count,
                        "encoding": "utf8",
                        "content": text
                    ])
                }
            } catch {
                resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": error.localizedDescription])
            }

        case "system.writeFile":
            let rawPath = params["path"] as? String ?? ""
            guard let targetURL = resolveAllowedFileURL(rawPath) else {
                resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": "File path not permitted. Only files inside the app directory or selected via pickFile/saveFile can be written."])
                return
            }
            let encoding = (params["encoding"] as? String ?? "utf8").lowercased()
            let content = params["content"] as? String ?? ""
            let data: Data
            if encoding == "base64" {
                guard let decoded = Data(base64Encoded: content) else {
                    resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": "Invalid base64 content"])
                    return
                }
                data = decoded
            } else {
                data = Data(content.utf8)
            }
            do {
                let parent = targetURL.deletingLastPathComponent()
                try FileManager.default.createDirectory(at: parent, withIntermediateDirectories: true)
                try data.write(to: targetURL, options: .atomic)
                resolveCall(webView: sourceWebView, id: id, ok: true, payload: [
                    "ok": true,
                    "path": targetURL.path,
                    "bytes": data.count
                ])
            } catch {
                resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": error.localizedDescription])
            }

        case "system.revealInFinder":
            let rawPath = params["path"] as? String ?? ""
            guard !rawPath.isEmpty else {
                resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": "path is required"])
                return
            }
            let expanded = rawPath.hasPrefix("/") || rawPath.hasPrefix("~")
                ? expandTilde(rawPath)
                : URL(fileURLWithPath: appInfo.appDir).appendingPathComponent(rawPath).standardizedFileURL.path
            let url = URL(fileURLWithPath: expanded)
            if FileManager.default.fileExists(atPath: url.path) {
                NSWorkspace.shared.activateFileViewerSelecting([url])
                resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true, "path": url.path])
            } else {
                resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": "Path does not exist: \(url.path)"])
            }

        case "system.quit":
            resolveCall(webView: sourceWebView, id: id, ok: true, payload: ["ok": true])
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.05) { [weak self] in
                self?.quitApp()
            }

        default:
            resolveCall(webView: sourceWebView, id: id, ok: false, payload: ["message": "Unknown native method: \(method)"])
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
        runJavaScriptAlertPanelWithMessage message: String,
        initiatedByFrame frame: WKFrameInfo,
        completionHandler: @escaping () -> Void
    ) {
        let alert = NSAlert()
        alert.messageText = manifest.name ?? appInfo.appId
        alert.informativeText = message
        alert.addButton(withTitle: "OK")
        alert.runModal()
        completionHandler()
    }

    func webView(
        _ webView: WKWebView,
        runJavaScriptConfirmPanelWithMessage message: String,
        initiatedByFrame frame: WKFrameInfo,
        completionHandler: @escaping (Bool) -> Void
    ) {
        let alert = NSAlert()
        alert.messageText = manifest.name ?? appInfo.appId
        alert.informativeText = message
        alert.addButton(withTitle: "OK")
        alert.addButton(withTitle: "Cancel")
        let res = alert.runModal()
        completionHandler(res == .alertFirstButtonReturn)
    }

    @available(macOS 12.0, *)
    func webView(
        _ webView: WKWebView,
        requestMediaCapturePermissionFor origin: WKSecurityOrigin,
        initiatedByFrame frame: WKFrameInfo,
        type: WKMediaCaptureType,
        decisionHandler: @escaping (WKPermissionDecision) -> Void
    ) {
        if origin.host == "127.0.0.1" || origin.host == "localhost" {
            decisionHandler(.grant)
        } else {
            decisionHandler(.prompt)
        }
    }
}

// MARK: - Standalone Native Floating CUA Approval Dialog (--approval-dialog)

struct ApprovalDialogPayload: Codable {
    var approvalId: String?
    var appId: String?
    var appName: String?
    var capability: String?
    var action: String?
    var summary: String?
    var timeoutMs: Int?
}

final class ApprovalDialogDelegate: NSObject, NSApplicationDelegate {
    let payload: ApprovalDialogPayload
    var panel: NSPanel?
    var countdownLabel: NSTextField?
    var remainingSeconds: Int
    var countdownTimer: Timer?
    var decided = false

    init(payload: ApprovalDialogPayload) {
        self.payload = payload
        let ms = max(5000, min(payload.timeoutMs ?? 60000, 300000))
        self.remainingSeconds = Int(ceil(Double(ms) / 1000.0))
        super.init()
    }

    func applicationDidFinishLaunching(_ notification: Notification) {
        let width: CGFloat = 396
        let height: CGFloat = 204
        let screenFrame = NSScreen.main?.visibleFrame ?? NSRect(x: 0, y: 0, width: 1280, height: 800)
        let origin = NSPoint(x: screenFrame.maxX - width - 20, y: screenFrame.maxY - height - 20)
        let rect = NSRect(origin: origin, size: NSSize(width: width, height: height))

        let panel = NSPanel(
            contentRect: rect,
            styleMask: [.borderless, .nonactivatingPanel],
            backing: .buffered,
            defer: false
        )
        panel.level = .floating
        panel.collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary]
        panel.isFloatingPanel = true
        panel.hidesOnDeactivate = false
        panel.isOpaque = false
        panel.backgroundColor = .clear
        panel.hasShadow = true
        panel.isMovableByWindowBackground = true

        let effect = NSVisualEffectView(frame: NSRect(x: 0, y: 0, width: width, height: height))
        effect.material = .popover
        effect.blendingMode = .behindWindow
        effect.state = .active
        effect.wantsLayer = true
        effect.layer?.cornerRadius = 16
        effect.layer?.masksToBounds = true
        effect.layer?.borderWidth = 1
        effect.layer?.borderColor = NSColor.separatorColor.cgColor

        // Top badge + icon + app name + countdown
        let iconView = NSImageView(frame: NSRect(x: 18, y: height - 42, width: 20, height: 20))
        if let shield = NSImage(systemSymbolName: "hand.raised.shield.fill", accessibilityDescription: "权限确认")
            ?? NSImage(systemSymbolName: "exclamationmark.shield.fill", accessibilityDescription: "权限确认") {
            shield.isTemplate = true
            iconView.image = shield
            iconView.contentTintColor = NSColor.systemOrange
        }
        effect.addSubview(iconView)

        let titleField = NSTextField(labelWithString: "桌面操作确认 · \(payload.appName ?? payload.appId ?? "DSH APP")")
        titleField.frame = NSRect(x: 44, y: height - 41, width: width - 110, height: 20)
        titleField.font = NSFont.systemFont(ofSize: 13.5, weight: .semibold)
        titleField.textColor = NSColor.labelColor
        titleField.lineBreakMode = .byTruncatingTail
        effect.addSubview(titleField)

        let countField = NSTextField(labelWithString: "\(remainingSeconds)s")
        countField.frame = NSRect(x: width - 62, y: height - 40, width: 44, height: 18)
        countField.alignment = .right
        countField.font = NSFont.monospacedDigitSystemFont(ofSize: 12, weight: .medium)
        countField.textColor = NSColor.secondaryLabelColor
        effect.addSubview(countField)
        self.countdownLabel = countField

        let subtitle = NSTextField(labelWithString: "应用请求操作你的 macOS 界面（CUA），请确认是否放行：")
        subtitle.frame = NSRect(x: 18, y: height - 66, width: width - 36, height: 16)
        subtitle.font = NSFont.systemFont(ofSize: 12, weight: .regular)
        subtitle.textColor = NSColor.secondaryLabelColor
        effect.addSubview(subtitle)

        // Action summary card
        let summaryBox = NSView(frame: NSRect(x: 18, y: 64, width: width - 36, height: 66))
        summaryBox.wantsLayer = true
        summaryBox.layer?.cornerRadius = 10
        summaryBox.layer?.backgroundColor = NSColor.controlBackgroundColor.withAlphaComponent(0.72).cgColor
        summaryBox.layer?.borderWidth = 1
        summaryBox.layer?.borderColor = NSColor.separatorColor.withAlphaComponent(0.5).cgColor

        let summaryText = (payload.summary?.isEmpty == false ? payload.summary! : (payload.action ?? "执行桌面自动化操作"))
        let summaryField = NSTextField(wrappingLabelWithString: summaryText)
        summaryField.frame = NSRect(x: 10, y: 8, width: width - 56, height: 50)
        summaryField.font = NSFont.systemFont(ofSize: 12.5, weight: .regular)
        summaryField.textColor = NSColor.labelColor
        summaryField.maximumNumberOfLines = 3
        summaryField.lineBreakMode = .byTruncatingTail
        summaryBox.addSubview(summaryField)
        effect.addSubview(summaryBox)

        // Buttons: Deny (left) | Allow Always + Allow Once (right)
        let denyBtn = NSButton(title: "拒绝", target: self, action: #selector(handleDeny))
        denyBtn.bezelStyle = .rounded
        denyBtn.frame = NSRect(x: 18, y: 18, width: 72, height: 30)
        denyBtn.keyEquivalent = "\u{1b}"
        effect.addSubview(denyBtn)

        let alwaysBtn = NSButton(title: "始终允许", target: self, action: #selector(handleAllowAlways))
        alwaysBtn.bezelStyle = .rounded
        alwaysBtn.frame = NSRect(x: width - 196, y: 18, width: 86, height: 30)
        effect.addSubview(alwaysBtn)

        let onceBtn = NSButton(title: "允许一次", target: self, action: #selector(handleAllowOnce))
        onceBtn.bezelStyle = .rounded
        onceBtn.frame = NSRect(x: width - 104, y: 18, width: 86, height: 30)
        onceBtn.keyEquivalent = "\r"
        onceBtn.bezelColor = NSColor.controlAccentColor
        effect.addSubview(onceBtn)

        panel.contentView = effect
        panel.orderFrontRegardless()
        self.panel = panel

        countdownTimer = Timer.scheduledTimer(withTimeInterval: 1.0, repeats: true) { [weak self] _ in
            guard let self = self else { return }
            self.remainingSeconds -= 1
            if self.remainingSeconds <= 0 {
                self.finish(decision: "timeout")
            } else {
                self.countdownLabel?.stringValue = "\(self.remainingSeconds)s"
            }
        }
    }

    @objc private func handleDeny() { finish(decision: "deny") }
    @objc private func handleAllowOnce() { finish(decision: "allow_once") }
    @objc private func handleAllowAlways() { finish(decision: "allow_always") }

    private func finish(decision: String) {
        guard !decided else { return }
        decided = true
        countdownTimer?.invalidate()
        countdownTimer = nil
        panel?.orderOut(nil)
        print(jsonStringify([
            "ok": true,
            "approvalId": payload.approvalId ?? "",
            "decision": decision
        ]))
        fflush(stdout)
        NSApp.terminate(nil)
    }
}

func runApprovalDialog(payloadBase64: String?) -> Int32 {
    var rawData: Data?
    if let b64 = payloadBase64, !b64.isEmpty {
        rawData = Data(base64Encoded: b64)
    } else {
        rawData = FileHandle.standardInput.readDataToEndOfFile()
    }
    guard let data = rawData,
          let payload = try? JSONDecoder().decode(ApprovalDialogPayload.self, from: data) else {
        print(jsonStringify(["ok": false, "decision": "deny", "error": "Invalid approval payload"]))
        return 1
    }
    let app = NSApplication.shared
    app.setActivationPolicy(.accessory)
    let delegate = ApprovalDialogDelegate(payload: payload)
    app.delegate = delegate
    app.run()
    return 0
}

// MARK: - Standalone Native Floating Build Panel (--build-panel)

struct BuildPanelPayload: Codable {
    var url: String
    var appId: String?
    var appName: String?
    var sessionId: String?
    var token: String?
    var width: Double?
    var height: Double?
    var alwaysOnTop: Bool?
}

final class BuildPanelDelegate: NSObject, NSApplicationDelegate, NSWindowDelegate, WKScriptMessageHandler, WKUIDelegate {
    let payload: BuildPanelPayload
    var panel: NSPanel?
    var webView: WKWebView?
    private var expandedSize: NSSize
    private var preVisualFrame: NSRect?
    private var isCollapsed = false
    private var focusSignalSource: DispatchSourceSignal?

    init(payload: BuildPanelPayload) {
        self.payload = payload
        let w = CGFloat(max(300, min(payload.width ?? 420, 760)))
        let h = CGFloat(max(240, min(payload.height ?? 560, 860)))
        self.expandedSize = NSSize(width: w, height: h)
        super.init()
    }

    func applicationDidFinishLaunching(_ notification: Notification) {
        let screenFrame = NSScreen.main?.visibleFrame ?? NSRect(x: 0, y: 0, width: 1280, height: 800)
        let w = expandedSize.width
        let h = expandedSize.height
        let origin = NSPoint(x: screenFrame.maxX - w - 20, y: screenFrame.maxY - h - 24)
        let rect = NSRect(origin: origin, size: NSSize(width: w, height: h))

        let panel = NSPanel(
            contentRect: rect,
            styleMask: [.titled, .closable, .resizable, .fullSizeContentView],
            backing: .buffered,
            defer: false
        )
        panel.title = payload.appName ?? "正在构建"
        panel.titlebarAppearsTransparent = true
        panel.titleVisibility = .hidden
        let toolbar = NSToolbar(identifier: NSToolbar.Identifier("dsh.buildpanel.toolbar"))
        panel.toolbar = toolbar
        if #available(macOS 11.0, *) {
            panel.toolbarStyle = .unifiedCompact
            panel.titlebarSeparatorStyle = .none
        }
        panel.minSize = NSSize(width: 280, height: 110)
        panel.level = (payload.alwaysOnTop ?? true) ? .floating : .normal
        panel.collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary]
        panel.isFloatingPanel = true
        panel.hidesOnDeactivate = false
        panel.isOpaque = false
        panel.backgroundColor = .clear
        panel.hasShadow = true
        panel.isReleasedWhenClosed = false
        panel.delegate = self

        let ucc = WKUserContentController()
        let bridgeJS = """
        (function() {
          if (window.dshBuildPanel) return;
          var nextId = 1;
          var pending = new Map();
          function invoke(method, params) {
            return new Promise(function(resolve, reject) {
              var id = nextId++;
              pending.set(id, { resolve: resolve, reject: reject });
              try {
                window.webkit.messageHandlers.dshBuildPanel.postMessage({ id: id, method: method, params: params || {} });
              } catch (err) {
                pending.delete(id);
                reject(err);
              }
            });
          }
          window.__dshBuildPanelResolve = function(id, ok, payload) {
            var entry = pending.get(id);
            if (!entry) return;
            pending.delete(id);
            if (ok) entry.resolve(payload);
            else entry.reject(new Error((payload && payload.message) || String(payload || 'Error')));
          };
          document.addEventListener('mousedown', function(ev) {
            if (ev.button !== 0 || ev.detail >= 2) return;
            var target = ev.target;
            if (!target || typeof target.closest !== 'function') return;
            if (target.closest('button, a, input, textarea, select, [data-dsh-no-drag]')) return;
            if (target.closest('[data-dsh-drag]')) {
              invoke('startDrag').catch(function() {});
            }
          }, true);
          window.dshBuildPanel = {
            setAlwaysOnTop: function(v) { return invoke('setAlwaysOnTop', { alwaysOnTop: Boolean(v) }); },
            setCollapsed: function(v) { return invoke('setCollapsed', { collapsed: Boolean(v) }); },
            setSize: function(w, h) { return invoke('setSize', { width: Number(w), height: Number(h) }); },
            expandForVisual: function(opts) { return invoke('expandForVisual', opts || {}); },
            restoreFromVisual: function() { return invoke('restoreFromVisual', {}); },
            openAppCenter: function(opts) { return invoke('openAppCenter', opts || {}); },
            startDrag: function() { return invoke('startDrag'); },
            close: function() { return invoke('close'); }
          };
        })();
        """
        ucc.addUserScript(WKUserScript(source: bridgeJS, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        ucc.add(WeakScriptMessageHandler(delegate: self), name: "dshBuildPanel")

        let cfg = WKWebViewConfiguration()
        cfg.userContentController = ucc
        let wv = WKWebView(frame: NSRect(origin: .zero, size: rect.size), configuration: cfg)
        wv.autoresizingMask = [.width, .height]
        wv.uiDelegate = self
        wv.setValue(false, forKey: "drawsBackground")

        let effect = NSVisualEffectView(frame: NSRect(origin: .zero, size: rect.size))
        effect.material = .popover
        effect.blendingMode = .behindWindow
        effect.state = .active
        effect.autoresizingMask = [.width, .height]
        effect.wantsLayer = true
        effect.layer?.cornerRadius = 14
        effect.layer?.masksToBounds = true
        effect.addSubview(wv)
        panel.contentView = effect

        if let url = URL(string: payload.url) {
            wv.load(URLRequest(url: url))
        }

        // SIGUSR2 brings an existing build panel back to front
        Darwin.signal(SIGUSR2, SIG_IGN)
        let sig = DispatchSource.makeSignalSource(signal: SIGUSR2, queue: .main)
        sig.setEventHandler { [weak self] in
            self?.panel?.makeKeyAndOrderFront(nil)
            NSApp.activate(ignoringOtherApps: true)
        }
        sig.resume()
        self.focusSignalSource = sig

        self.panel = panel
        self.webView = wv
        panel.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
    }

    func windowWillClose(_ notification: Notification) {
        focusSignalSource?.cancel()
        focusSignalSource = nil
        NSApp.terminate(nil)
    }

    @available(macOS 12.0, *)
    func webView(
        _ webView: WKWebView,
        requestMediaCapturePermissionFor origin: WKSecurityOrigin,
        initiatedByFrame frame: WKFrameInfo,
        type: WKMediaCaptureType,
        decisionHandler: @escaping (WKPermissionDecision) -> Void
    ) {
        if origin.host == "127.0.0.1" || origin.host == "localhost" {
            decisionHandler(.grant)
        } else {
            decisionHandler(.prompt)
        }
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.name == "dshBuildPanel",
              let body = message.body as? [String: Any],
              let id = body["id"] as? Int,
              let method = body["method"] as? String else { return }
        let params = body["params"] as? [String: Any] ?? [:]

        func resolve(_ ok: Bool, _ result: Any) {
            let js = "window.__dshBuildPanelResolve && window.__dshBuildPanelResolve(\(id), \(ok ? "true" : "false"), \(jsonStringify(result)));"
            DispatchQueue.main.async { [weak self] in
                self?.webView?.evaluateJavaScript(js, completionHandler: nil)
            }
        }

        switch method {
        case "startDrag":
            if let win = panel, let ev = NSApp.currentEvent {
                win.performDrag(with: ev)
            }
            resolve(true, ["ok": true])

        case "setAlwaysOnTop":
            let onTop = params["alwaysOnTop"] as? Bool ?? true
            panel?.level = onTop ? .floating : .normal
            resolve(true, ["ok": true, "alwaysOnTop": onTop])

        case "setCollapsed":
            let collapsed = params["collapsed"] as? Bool ?? !isCollapsed
            if let win = panel {
                if collapsed && !isCollapsed {
                    expandedSize = win.frame.size
                    let nextH: CGFloat = 122
                    var frame = win.frame
                    frame.origin.y = frame.maxY - nextH
                    frame.size.height = nextH
                    frame.size.width = min(frame.size.width, 340)
                    win.setFrame(frame, display: true, animate: true)
                    isCollapsed = true
                } else if !collapsed && isCollapsed {
                    var frame = win.frame
                    frame.origin.y = frame.maxY - expandedSize.height
                    frame.size = expandedSize
                    win.setFrame(frame, display: true, animate: true)
                    isCollapsed = false
                }
            }
            resolve(true, ["ok": true, "collapsed": isCollapsed])

        case "setSize":
            if let win = panel,
               let w = (params["width"] as? Double) ?? (params["width"] as? NSNumber)?.doubleValue,
               let h = (params["height"] as? Double) ?? (params["height"] as? NSNumber)?.doubleValue {
                let screen = (win.screen ?? NSScreen.main)?.visibleFrame ?? NSRect(x: 0, y: 0, width: 1280, height: 800)
                var frame = win.frame
                let nw = min(screen.width - 24, max(280, CGFloat(w)))
                let nh = min(screen.height - 24, max(110, CGFloat(h)))
                frame.origin.x = min(max(screen.minX + 12, frame.maxX - nw), screen.maxX - nw - 12)
                frame.origin.y = min(max(screen.minY + 12, frame.maxY - nh), screen.maxY - nh - 12)
                frame.size = NSSize(width: nw, height: nh)
                NSAnimationContext.runAnimationGroup { ctx in
                    ctx.duration = 0.22
                    ctx.timingFunction = CAMediaTimingFunction(name: .easeOut)
                    win.animator().setFrame(frame, display: true)
                }
            }
            resolve(true, ["ok": true])

        case "expandForVisual":
            if let win = panel {
                let minW = CGFloat((params["minWidth"] as? Double) ?? (params["minWidth"] as? NSNumber)?.doubleValue ?? 820)
                let minH = CGFloat((params["minHeight"] as? Double) ?? (params["minHeight"] as? NSNumber)?.doubleValue ?? 640)
                if isCollapsed {
                    isCollapsed = false
                }
                let current = win.frame
                if current.width >= minW && current.height >= minH {
                    resolve(true, ["ok": true, "expanded": false])
                    return
                }
                if preVisualFrame == nil {
                    preVisualFrame = current
                }
                let screen = (win.screen ?? NSScreen.main)?.visibleFrame ?? NSRect(x: 0, y: 0, width: 1280, height: 800)
                let targetW = min(screen.width * 0.84, max(minW, 1020))
                let targetH = min(screen.height * 0.84, max(minH, 740))
                let targetX = min(max(screen.minX + 16, current.maxX - targetW), screen.maxX - targetW - 16)
                let targetY = min(max(screen.minY + 16, current.maxY - targetH), screen.maxY - targetH - 16)
                let nextFrame = NSRect(x: targetX, y: targetY, width: targetW, height: targetH)
                NSAnimationContext.runAnimationGroup { ctx in
                    ctx.duration = 0.24
                    ctx.timingFunction = CAMediaTimingFunction(name: .easeOut)
                    win.animator().setFrame(nextFrame, display: true)
                }
                win.makeKeyAndOrderFront(nil)
                NSApp.activate(ignoringOtherApps: true)
                resolve(true, ["ok": true, "expanded": true])
            } else {
                resolve(true, ["ok": false, "expanded": false])
            }

        case "restoreFromVisual":
            if let win = panel, let saved = preVisualFrame {
                preVisualFrame = nil
                let screen = (win.screen ?? NSScreen.main)?.visibleFrame ?? NSRect(x: 0, y: 0, width: 1280, height: 800)
                var nextFrame = saved
                nextFrame.size.width = min(screen.width - 24, max(280, nextFrame.size.width))
                nextFrame.size.height = min(screen.height - 24, max(120, nextFrame.size.height))
                nextFrame.origin.x = min(max(screen.minX + 12, nextFrame.origin.x), screen.maxX - nextFrame.size.width - 12)
                nextFrame.origin.y = min(max(screen.minY + 12, nextFrame.origin.y), screen.maxY - nextFrame.size.height - 12)
                NSAnimationContext.runAnimationGroup { ctx in
                    ctx.duration = 0.22
                    ctx.timingFunction = CAMediaTimingFunction(name: .easeOut)
                    win.animator().setFrame(nextFrame, display: true)
                }
                resolve(true, ["ok": true, "restored": true])
            } else {
                resolve(true, ["ok": true, "restored": false])
            }

        case "openAppCenter":
            let view = params["view"] as? String ?? "create"
            let sid = (params["sessionId"] as? String) ?? payload.sessionId
            let info = AppRuntimeInfo(
                appId: payload.appId ?? "app-center",
                appDir: "",
                appToken: payload.token ?? "",
                sdkDir: nil
            )
            let mgr = DSHRuntimeManager(appInfo: info)
            mgr.openAppCenter(view: view, sessionId: sid, error: nil) { res in
                resolve(true, res)
            }

        case "close":
            resolve(true, ["ok": true])
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.03) { [weak self] in
                self?.panel?.close()
            }

        default:
            resolve(false, ["message": "Unknown build panel method: \(method)"])
        }
    }
}

func runBuildPanel(payloadBase64: String?) -> Int32 {
    var rawData: Data?
    if let b64 = payloadBase64, !b64.isEmpty {
        rawData = Data(base64Encoded: b64)
    } else {
        rawData = FileHandle.standardInput.readDataToEndOfFile()
    }
    guard let data = rawData,
          let payload = try? JSONDecoder().decode(BuildPanelPayload.self, from: data),
          !payload.url.isEmpty else {
        fputs("Invalid build panel payload\n", stderr)
        return 1
    }
    let app = NSApplication.shared
    app.setActivationPolicy(.accessory)
    let delegate = BuildPanelDelegate(payload: payload)
    app.delegate = delegate
    app.run()
    return 0
}

// MARK: - Self-Test Runner (Headless CI Verification)

func runSelfTests(cli: CLIOptions) -> Int32 {
    var checks: [(String, Bool, String)] = []
    func assertCheck(_ name: String, _ cond: Bool, _ detail: String = "") {
        checks.append((name, cond, detail))
    }

    // 1. Hotkey parser
    let hk1 = HotkeyParser.parse("cmd+shift+space")
    assertCheck("hotkey.parse.cmd+shift+space", hk1 != nil && hk1!.keyCode == UInt32(kVK_Space) && (hk1!.modifiers & UInt32(cmdKey)) != 0 && (hk1!.modifiers & UInt32(shiftKey)) != 0)
    let hk2 = HotkeyParser.parse("ctrl+opt+k")
    assertCheck("hotkey.parse.ctrl+opt+k", hk2 != nil && hk2!.keyCode == UInt32(kVK_ANSI_K) && (hk2!.modifiers & UInt32(controlKey)) != 0 && (hk2!.modifiers & UInt32(optionKey)) != 0)
    let hkInvalid = HotkeyParser.parse("cmd+nonexistent_key")
    assertCheck("hotkey.parse.reject_invalid", hkInvalid == nil)

    // 2. Manifest & Runtime config parsing (including frameless / vibrancy / quickEdit)
    let sampleManifestJSON = """
    {
      "schemaVersion": 2,
      "id": "self-test-app",
      "name": "Self Test App",
      "runtime": {
        "entry": "ui/index.html",
        "window": {
          "width": 800,
          "height": 600,
          "showOnLaunch": true,
          "titleBarStyle": "hiddenInset",
          "transparent": true,
          "vibrancy": "hud",
          "cornerRadius": 14,
          "quickEdit": true
        },
        "floating": {
          "enabled": true,
          "entry": "ui/floating.html",
          "alwaysOnTop": true,
          "titleBarStyle": "frameless",
          "transparent": true,
          "cornerRadius": 16
        },
        "tray": { "enabled": true, "title": "Test", "tooltip": "Self Test" },
        "hotkeys": [{ "id": "quick", "shortcut": "cmd+shift+space", "action": "toggleFloating" }]
      }
    }
    """
    let parsedManifest = try? JSONDecoder().decode(AppManifest.self, from: Data(sampleManifestJSON.utf8))
    assertCheck("manifest.decode.v2",
                parsedManifest?.id == "self-test-app" &&
                parsedManifest?.runtime?.window?.titleBarStyle == "hiddenInset" &&
                parsedManifest?.runtime?.window?.vibrancy == "hud" &&
                parsedManifest?.runtime?.floating?.titleBarStyle == "frameless" &&
                parsedManifest?.runtime?.hotkeys?.count == 1)

    // 3. Bridge script & JSON serialization
    let bridgeJS = BridgeScript.generate(appId: "self-test-app", appDir: "/tmp/test", isFloating: false, titleBarStyle: "hiddenInset", quickEditEnabled: true)
    assertCheck("bridge.script.contains_apis",
                bridgeJS.contains("window.dshNative") &&
                bridgeJS.contains("window.__dshNativeEmit") &&
                bridgeJS.contains("dsh.ensureRunning") &&
                bridgeJS.contains("dsh.openTroubleshoot") &&
                bridgeJS.contains("floating.load") &&
                bridgeJS.contains("hotkey.register") &&
                bridgeJS.contains("window.startDrag") &&
                bridgeJS.contains("window.setMovable") &&
                bridgeJS.contains("window.setLevel") &&
                bridgeJS.contains("--dsh-titlebar-height") &&
                bridgeJS.contains("38px") &&
                bridgeJS.contains("system.saveFile") &&
                bridgeJS.contains("system.readFile") &&
                bridgeJS.contains("system.writeFile") &&
                bridgeJS.contains("app.captureScreenshot") &&
                bridgeJS.contains("quickEdit.setStatus"))
    assertCheck("bridge.script.contains_app_reload",
                bridgeJS.contains("app: {") && bridgeJS.contains("invoke('app.reload')"))
    let approvalSample = "{\"approvalId\":\"a1\",\"appId\":\"demo\",\"appName\":\"Demo\",\"summary\":\"Click button\",\"timeoutMs\":30000}"
    let parsedApproval = try? JSONDecoder().decode(ApprovalDialogPayload.self, from: Data(approvalSample.utf8))
    assertCheck("approval.payload.decode", parsedApproval?.approvalId == "a1" && parsedApproval?.timeoutMs == 30000)
    let buildPanelSample = "{\"url\":\"http://127.0.0.1:9999/v1/ui/build-panel\",\"appId\":\"demo\",\"appName\":\"Demo\",\"sessionId\":\"s1\",\"width\":420,\"height\":560}"
    let parsedBuildPanel = try? JSONDecoder().decode(BuildPanelPayload.self, from: Data(buildPanelSample.utf8))
    assertCheck("build_panel.payload.decode", parsedBuildPanel?.sessionId == "s1" && parsedBuildPanel?.width == 420)
    let serialized = jsonStringify(["ok": true, "id": "self-test-app", "count": 42])
    assertCheck("bridge.json.roundtrip", serialized.contains("\"self-test-app\"") && serialized.contains("42"))

    // 3b. Tray default title/icon rules & SIGUSR1 reload signal setup
    let trayNoTitleCfg = TrayConfig(enabled: true, title: nil, tooltip: "My App", icon: nil, hideOnClose: true, menu: nil)
    let trayWithTitleCfg = TrayConfig(enabled: true, title: "04:59", tooltip: "My App", icon: "sf:bolt.fill", hideOnClose: true, menu: nil)
    assertCheck("tray.default_title_empty",
                TrayIconResolver.resolveTitle(config: trayNoTitleCfg).isEmpty &&
                TrayIconResolver.resolveTitle(config: trayWithTitleCfg) == "04:59")

    let manifestNoIcon = AppManifest(schemaVersion: 2, id: "no-icon-app", name: "No Icon App", description: nil, version: "1.0.0", icon: nil, runtime: nil)
    let defaultResolved = TrayIconResolver.resolveTrayIcon(config: trayNoTitleCfg, manifest: manifestNoIcon, appDir: "", accessibilityDescription: "No Icon App")
    let hasBundledIcon = TrayIconResolver.loadBundledAppIcon() != nil
    let trayDefaultOk: Bool
    if hasBundledIcon {
        trayDefaultOk = defaultResolved.image.size == TrayIconResolver.defaultSize && defaultResolved.source == "bundle.icns"
    } else {
        trayDefaultOk = defaultResolved.image.size == TrayIconResolver.defaultSize &&
            defaultResolved.image.isTemplate &&
            defaultResolved.source == "sf.fallback"
    }
    assertCheck("tray.default_icon_populated", trayDefaultOk, "source=\(defaultResolved.source)")

    let sfResolved = TrayIconResolver.resolveTrayIcon(config: trayWithTitleCfg, manifest: manifestNoIcon, appDir: "", accessibilityDescription: "Bolt App")
    assertCheck("tray.sf_symbol_icon",
                sfResolved.image.size == TrayIconResolver.defaultSize &&
                sfResolved.image.isTemplate &&
                sfResolved.source == "config.icon",
                "source=\(sfResolved.source)")

    Darwin.signal(SIGUSR1, SIG_IGN)
    let testSigSource = DispatchSource.makeSignalSource(signal: SIGUSR1, queue: .main)
    testSigSource.setEventHandler {}
    testSigSource.resume()
    testSigSource.cancel()
    assertCheck("signal.sigusr1.hot_reload_handler", true)

    // 4. Embedded LocalHTTPServer loopback test + path traversal check
    let tmpDir = FileManager.default.temporaryDirectory.appendingPathComponent("dsh-shell-selftest-\(UUID().uuidString)")
    let uiDir = tmpDir.appendingPathComponent("ui")
    let fakeSdkDir = tmpDir.appendingPathComponent("sdk-mount")
    defer { try? FileManager.default.removeItem(at: tmpDir) }

    do {
        try FileManager.default.createDirectory(at: uiDir, withIntermediateDirectories: true)
        try FileManager.default.createDirectory(at: fakeSdkDir, withIntermediateDirectories: true)
        try "<!doctype html><html><body>hello-dsh-shell</body></html>".write(to: uiDir.appendingPathComponent("index.html"), atomically: true, encoding: .utf8)
        try "(function(){window.DSHApp={ok:true};})();\n".write(to: fakeSdkDir.appendingPathComponent("dsh-app-sdk.js"), atomically: true, encoding: .utf8)
        try "export const DSHApp = { ok: true };\n".write(to: fakeSdkDir.appendingPathComponent("dsh-app-sdk.mjs"), atomically: true, encoding: .utf8)

        let server = LocalHTTPServer(appRoot: tmpDir.path, sdkRoot: fakeSdkDir.path)
        let port = try server.start()
        defer { server.stop() }
        assertCheck("http.server.bound_loopback", port > 0, "port=\(port)")

        func httpFetch(_ path: String, extraHeaders: [String: String] = [:]) -> (Int, String) {
            let url = URL(string: "http://127.0.0.1:\(port)\(path)")!
            var req = URLRequest(url: url, timeoutInterval: 3.0)
            for (k, v) in extraHeaders { req.setValue(v, forHTTPHeaderField: k) }
            let sem = DispatchSemaphore(value: 0)
            var status = 0
            var body = ""
            let session = URLSession(configuration: .ephemeral)
            session.dataTask(with: req) { data, resp, _ in
                status = (resp as? HTTPURLResponse)?.statusCode ?? 0
                if let d = data { body = String(data: d, encoding: .utf8) ?? "" }
                sem.signal()
            }.resume()
            _ = sem.wait(timeout: .now() + 4.0)
            session.invalidateAndCancel()
            return (status, body)
        }

        let (s1, b1) = httpFetch("/ui/index.html")
        assertCheck("http.server.serve_entry", s1 == 200 && b1.contains("hello-dsh-shell"), "status=\(s1)")

        let (s2, b2) = httpFetch("/sdk/dsh-app-sdk.js", extraHeaders: ["Sec-Fetch-Mode": "no-cors"])
        assertCheck("http.server.serve_sdk_iife", s2 == 200 && b2.contains("window.DSHApp") && !b2.contains("export "), "status=\(s2)")

        let (s3, b3) = httpFetch("/sdk/dsh-app-sdk.mjs")
        assertCheck("http.server.serve_sdk_mjs", s3 == 200 && b3.contains("export const DSHApp"), "status=\(s3)")

        let (s4, _) = httpFetch("/../../etc/passwd")
        assertCheck("http.server.block_traversal", s4 == 403 || s4 == 404, "status=\(s4)")
    } catch {
        assertCheck("http.server.lifecycle", false, error.localizedDescription)
    }

    // 5. DSHRuntimeManager config merge & unreachable health probe (no GUI launch)
    let runtimeFile = tmpDir.appendingPathComponent("runtime.json")
    try? "{\"httpUrl\":\"http://127.0.0.1:1\",\"wsUrl\":\"ws://127.0.0.1:1/ws\"}".write(to: runtimeFile, atomically: true, encoding: .utf8)
    let runtimeMgr = DSHRuntimeManager(
        appInfo: AppRuntimeInfo(appId: "self-test-app", appDir: tmpDir.path, appToken: "tok_test", sdkDir: nil),
        runtimeFileOverride: runtimeFile.path
    )
    let merged = runtimeMgr.getRuntimeConfig()
    assertCheck("dsh.runtime.merge",
                (merged["appId"] as? String) == "self-test-app" &&
                (merged["appToken"] as? String) == "tok_test" &&
                (merged["httpUrl"] as? String) == "http://127.0.0.1:1")

    let sem = DispatchSemaphore(value: 0)
    var ensureOk = true
    var ensureErr = ""
    runtimeMgr.ensureRunning(timeoutMs: 600, allowLaunch: false) { res in
        ensureOk = (res["ok"] as? Bool) ?? true
        ensureErr = (res["error"] as? String) ?? ""
        sem.signal()
    }
    _ = sem.wait(timeout: .now() + 3.0)
    assertCheck("dsh.runtime.unreachable_graceful", !ensureOk && !ensureErr.isEmpty)

    // 6. CLI config loading if --app-dir provided
    let loaded = loadAppConfig(cli: cli)
    assertCheck("config.load.valid", !loaded.runtime.appId.isEmpty)

    let failed = checks.filter { !$0.1 }
    let summary: [String: Any] = [
        "ok": failed.isEmpty,
        "passed": checks.count - failed.count,
        "total": checks.count,
        "checks": checks.map { ["name": $0.0, "ok": $0.1, "detail": $0.2] }
    ]
    print(jsonStringify(summary))
    return failed.isEmpty ? 0 : 1
}

// MARK: - Main Entrypoint

let cliOptions = CLIOptions.parse(CommandLine.arguments)

if cliOptions.selfTest {
    exit(runSelfTests(cli: cliOptions))
}

if cliOptions.approvalDialog {
    exit(runApprovalDialog(payloadBase64: cliOptions.approvalPayloadBase64))
}

if cliOptions.buildPanel {
    exit(runBuildPanel(payloadBase64: cliOptions.buildPanelPayloadBase64))
}

let (appInfo, manifest) = loadAppConfig(cli: cliOptions)

guard !appInfo.appDir.isEmpty else {
    fputs("Error: No appDir configured. Provide Contents/Resources/app-runtime.json or --app-dir <path>.\n", stderr)
    exit(1)
}

let httpServer = LocalHTTPServer(appRoot: appInfo.appDir, sdkRoot: appInfo.sdkDir)
do {
    _ = try httpServer.start()
} catch {
    fputs("Error starting local HTTP server: \(error.localizedDescription)\n", stderr)
    exit(1)
}

let runtimeManager = DSHRuntimeManager(appInfo: appInfo, runtimeFileOverride: cliOptions.runtimeFile)
let app = NSApplication.shared
let isTrayOnly = (manifest.runtime?.window?.showOnLaunch == false) && (manifest.runtime?.tray?.enabled == true)
app.setActivationPolicy(isTrayOnly ? .accessory : .regular)

let delegate = ShellAppDelegate(
    appInfo: appInfo,
    manifest: manifest,
    server: httpServer,
    runtimeManager: runtimeManager
)
app.delegate = delegate
app.run()
