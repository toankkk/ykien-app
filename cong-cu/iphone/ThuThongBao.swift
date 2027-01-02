import XCTest

/// Chạy trên iPhone ảo (thu-thong-bao.sh): bật thông báo trong app, nhận thông báo lúc app ẩn, bấm vào thì app mở đúng chỗ.
/// Thông báo do thu-thong-bao.sh gửi vào máy ảo bằng simctl, cùng dạng máy chủ gửi (apns.ts).
final class ThuThongBao: XCTestCase {
    private let anh = "/tmp/anh-thong-bao"

    private func chup(_ ten: String) {
        try? XCUIScreen.main.screenshot().pngRepresentation.write(to: URL(fileURLWithPath: "\(anh)/\(ten).png"))
    }

    func testNhanVaBam() {
        continueAfterFailure = false
        let app = XCUIApplication()
        let may = XCUIApplication(bundleIdentifier: "com.apple.springboard")
        app.launchArguments = ["-thuThongBao"]
        app.launch()

        let choPhep = may.alerts.buttons["Allow"]
        XCTAssertTrue(choPhep.waitForExistence(timeout: 180), "App không hỏi quyền gửi thông báo")
        chup("3-hoi-quyen")
        choPhep.tap()

        sleep(3)
        XCUIDevice.shared.press(.home)
        try? "san sang".write(toFile: "\(anh)/san-sang", atomically: true, encoding: .utf8)
        let tin = may.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS 'ThuZoyume'")).firstMatch
        XCTAssertTrue(tin.waitForExistence(timeout: 90), "Không thấy thông báo khi app đang ẩn")
        chup("4-thong-bao")
        tin.tap()

        XCTAssertTrue(app.wait(for: .runningForeground, timeout: 30), "Bấm thông báo mà app không mở")
        // Chưa đăng nhập nên mục Thông báo hiện màn đăng nhập
        XCTAssertTrue(app.webViews.secureTextFields.firstMatch.waitForExistence(timeout: 30), "App mở nhưng không tới mục Thông báo")
        chup("5-sau-khi-bam")
    }
}
