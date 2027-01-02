
// ---- Phần của Zoyume, được nối vào cuối AppDelegate.swift khi đóng gói (xem cong-cu/iphone/dung.sh) ----
import AuthenticationServices

/// Màn chính: như của Capacitor, thêm nút Đăng nhập bằng Apple của máy.
class ZoyumeViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(AppleIdPlugin())
        #if DEBUG
        if ProcessInfo.processInfo.arguments.contains("-thuThongBao") { thuBat() }
        #endif
    }

    #if DEBUG
    /// Chỉ có trong bản thử trên máy ảo (ThuThongBao.swift): bấm hộ nút "Bật thông báo" của app, chờ tới khi app tải xong.
    private func thuBat() {
        DispatchQueue.main.asyncAfter(deadline: .now() + 3) { [weak self] in
            let js = "(function(){var f=[].slice.call(document.querySelectorAll('iframe')).find(function(x){try{return x.contentWindow.MXH}catch(e){}});if(!f)return 'cho';var d=f.contentDocument,b=d.createElement('button');b.setAttribute('data-pushon','');d.body.appendChild(b);b.click();b.remove();return 'bat'})()"
            self?.webView?.evaluateJavaScript(js) { r, _ in if r as? String != "bat" { self?.thuBat() } }
        }
    }
    #endif
}

/// Apple trả mã nhận thông báo của máy về đây, chuyển tiếp cho plugin PushNotifications (choi-thu/ykien/mxh.js: enableNativePush).
extension AppDelegate {
    func application(_ application: UIApplication, didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
        NotificationCenter.default.post(name: .capacitorDidRegisterForRemoteNotifications, object: deviceToken)
    }

    func application(_ application: UIApplication, didFailToRegisterForRemoteNotificationsWithError error: Error) {
        NotificationCenter.default.post(name: .capacitorDidFailToRegisterForRemoteNotifications, object: error)
    }
}

/// Gọi từ choi-thu/mxh-api.js: AppleId.signIn({ nonce }) trả { token, code, name }.
/// nonce là mã băm; chuỗi gốc ở lại trong app và chỉ gửi cho máy chủ Zoyume.
@objc(AppleIdPlugin)
class AppleIdPlugin: CAPPlugin, CAPBridgedPlugin, ASAuthorizationControllerDelegate, ASAuthorizationControllerPresentationContextProviding {
    let identifier = "AppleIdPlugin"
    let jsName = "AppleId"
    let pluginMethods: [CAPPluginMethod] = [CAPPluginMethod(name: "signIn", returnType: CAPPluginReturnPromise)]
    private var call: CAPPluginCall?

    @objc func signIn(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.call?.reject("cancel")
            self.call = call
            let request = ASAuthorizationAppleIDProvider().createRequest()
            request.requestedScopes = [.fullName]
            request.nonce = call.getString("nonce")
            let controller = ASAuthorizationController(authorizationRequests: [request])
            controller.delegate = self
            controller.presentationContextProvider = self
            controller.performRequests()
        }
    }

    func presentationAnchor(for controller: ASAuthorizationController) -> ASPresentationAnchor {
        return bridge?.viewController?.view.window ?? ASPresentationAnchor()
    }

    func authorizationController(controller: ASAuthorizationController, didCompleteWithAuthorization authorization: ASAuthorization) {
        guard let id = authorization.credential as? ASAuthorizationAppleIDCredential,
              let data = id.identityToken, let token = String(data: data, encoding: .utf8) else { return done(nil, "empty") }
        let code = id.authorizationCode.flatMap { String(data: $0, encoding: .utf8) } ?? ""
        let name = id.fullName.map { PersonNameComponentsFormatter().string(from: $0) } ?? ""
        done(["token": token, "code": code, "name": name], nil)
    }

    func authorizationController(controller: ASAuthorizationController, didCompleteWithError error: Error) {
        let cancelled = (error as? ASAuthorizationError)?.code == .canceled
        done(nil, cancelled ? "cancel" : "apple: \(error.localizedDescription)")
    }

    private func done(_ result: [String: Any]?, _ message: String?) {
        if let result = result { call?.resolve(result) } else { call?.reject(message ?? "empty") }
        call = nil
    }
}
