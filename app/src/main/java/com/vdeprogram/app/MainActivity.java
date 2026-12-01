package com.vdeprogram.app;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

/**
 * Shows the Vehicle Dynamics & Motorsport Engineering program, which is stored
 * inside the app (assets/index.html). It works fully offline; progress is saved
 * on the phone by the page itself.
 */
public class MainActivity extends Activity {

    private WebView web;
    private FrameLayout root;

    private long appVersionCode() {
        try {
            android.content.pm.PackageInfo info = getPackageManager().getPackageInfo(getPackageName(), 0);
            return Build.VERSION.SDK_INT >= 28 ? info.getLongVersionCode() : info.versionCode;
        } catch (Exception e) {
            return 1;
        }
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        root = new FrameLayout(this);
        web = new WebView(this);
        root.addView(web, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(root);

        // Keep the page clear of the status bar, navigation bar and camera cutout.
        root.setOnApplyWindowInsetsListener((v, insets) -> {
            int left, top, right, bottom;
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets i = insets.getInsets(
                        WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                left = i.left; top = i.top; right = i.right; bottom = i.bottom;
            } else {
                left = insets.getSystemWindowInsetLeft();
                top = insets.getSystemWindowInsetTop();
                right = insets.getSystemWindowInsetRight();
                bottom = insets.getSystemWindowInsetBottom();
            }
            v.setPadding(left, top, right, bottom);
            return insets;
        });

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);          // the calculators and quizzes need it
        s.setDomStorageEnabled(true);          // saves progress and quiz scores
        s.setBuiltInZoomControls(true);        // pinch to zoom on diagrams
        s.setDisplayZoomControls(false);
        // "VDEApp/<versionCode>" lets the page know which app version is installed,
        // so it can offer a newer APK when one is published.
        s.setUserAgentString(s.getUserAgentString() + " VDEApp/" + appVersionCode());

        web.setWebChromeClient(new WebChromeClient()); // shows the "reset progress?" confirm box
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                String scheme = uri.getScheme();
                if ("http".equals(scheme) || "https".equals(scheme) || "mailto".equals(scheme)) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, uri)); // open in the browser
                    } catch (Exception ignored) {
                    }
                    return true;
                }
                return false; // pages inside the app stay in the app
            }
        });
        web.addJavascriptInterface(new Bridge(), "VDEApp");

        applyTheme(false);
        if (savedInstanceState != null) {
            web.restoreState(savedInstanceState);
        } else {
            web.loadUrl("file:///android_asset/index.html");
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        web.saveState(outState);
    }

    /** The phone's back button goes to the previous page in the program before leaving the app. */
    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (web.canGoBack()) {
            web.goBack();
        } else {
            super.onBackPressed();
        }
    }

    /** Matches the system bars to the page's light or dark theme. */
    @SuppressWarnings("deprecation")
    private void applyTheme(boolean dark) {
        int bar = dark ? Color.parseColor("#1e2125") : Color.WHITE;
        root.setBackgroundColor(bar);
        if (Build.VERSION.SDK_INT < 35) {
            getWindow().setStatusBarColor(bar);
            getWindow().setNavigationBarColor(bar);
        }
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                int mask = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                        | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                c.setSystemBarsAppearance(dark ? 0 : mask, mask);
            }
        } else if (Build.VERSION.SDK_INT >= 23) {
            View decor = getWindow().getDecorView();
            int flags = decor.getSystemUiVisibility();
            flags = dark ? (flags & ~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR)
                         : (flags | View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);
            decor.setSystemUiVisibility(flags);
        }
    }

    /** Called from the page when the light/dark button is pressed. */
    private class Bridge {
        @JavascriptInterface
        public void setTheme(final String theme) {
            runOnUiThread(() -> applyTheme("dark".equals(theme)));
        }
    }
}
