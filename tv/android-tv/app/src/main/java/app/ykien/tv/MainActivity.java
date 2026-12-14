package app.ykien.tv;

import android.app.Activity;
import android.net.ConnectivityManager;
import android.net.NetworkInfo;
import android.os.Bundle;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/**
 * Ứng dụng Android TV / Google TV: một khung WebView mở bản web của app ở chế độ tivi (?tv).
 * Có mạng: mở bản mới nhất trên web (cập nhật app web là tivi có ngay, không phải gửi duyệt lại).
 * Mất mạng: mở bản đóng gói sẵn trong assets/index.html (chạy tools/build.py để chép vào).
 * Phím Back của điều khiển: hỏi trang web trước (đóng trình chiếu, quay lại màn trước); ở trang đầu thì thoát app.
 */
public class MainActivity extends Activity {
    static final String LIVE = "https://toankkk.github.io/ykien-app/?tv";
    static final String LOCAL = "file:///android_asset/index.html?tv";
    private WebView web;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);          // localStorage, IndexedDB (album ảnh)
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false); // nhạc nền khi trình chiếu
        s.setUserAgentString(s.getUserAgentString() + " AndroidTV YkienTV");
        web.setFocusable(true);
        web.setFocusableInTouchMode(true);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public void onReceivedError(WebView v, WebResourceRequest req, WebResourceError err) {
                if (req.isForMainFrame() && !v.getUrl().startsWith("file:")) v.loadUrl(LOCAL);
            }
        });
        setContentView(web);
        web.requestFocus();
        web.loadUrl(online() ? LIVE : LOCAL);
    }

    private boolean online() {
        ConnectivityManager cm = (ConnectivityManager) getSystemService(CONNECTIVITY_SERVICE);
        NetworkInfo n = cm == null ? null : cm.getActiveNetworkInfo();
        return n != null && n.isConnected();
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("(window.tvBack&&window.tvBack())?'1':'0'", r -> {
            if (!"\"1\"".equals(r)) MainActivity.super.onBackPressed();
        });
    }
}
