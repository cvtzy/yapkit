package com.yapkit.app;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

public final class MainActivity extends Activity {
    private WebView view;

    private boolean sameSite(Uri url) {
        return "https".equals(url.getScheme()) && url.getPort() == -1 && url.getUserInfo() == null
            && ("yapin.gg".equals(url.getHost()) || "www.yapin.gg".equals(url.getHost()));
    }

    private String readBundle() throws IOException {
        try (InputStream input = getAssets().open("yapkit.js");
             ByteArrayOutputStream output = new ByteArrayOutputStream()) {
            byte[] buffer = new byte[8192];
            int count;
            while ((count = input.read(buffer)) != -1) output.write(buffer, 0, count);
            return new String(output.toByteArray(), StandardCharsets.UTF_8);
        }
    }

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(Color.rgb(30, 28, 34));
        getWindow().setNavigationBarColor(Color.rgb(30, 28, 34));
        view = new WebView(this);
        view.setBackgroundColor(Color.rgb(30, 28, 34));
        WebSettings settings = view.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setSafeBrowsingEnabled(true);
        view.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView web, WebResourceRequest request) {
                if (!request.isForMainFrame() || sameSite(request.getUrl())) return false;
                if ("https".equals(request.getUrl().getScheme())) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, request.getUrl())); }
                    catch (ActivityNotFoundException ignored) {}
                }
                return true;
            }

            @Override public void onPageFinished(WebView web, String url) {
                if (!sameSite(Uri.parse(url))) return;
                try { web.evaluateJavascript(readBundle(), null); }
                catch (IOException error) {
                    Toast.makeText(MainActivity.this, "Could not load YapKit.", Toast.LENGTH_SHORT).show();
                }
            }
        });
        setContentView(view);
        if (state == null || view.restoreState(state) == null) view.loadUrl("https://www.yapin.gg/");
    }

    @Override protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        view.saveState(out);
    }

    @Override public void onBackPressed() {
        if (view.canGoBack()) view.goBack();
        else super.onBackPressed();
    }
}
