package com.hamidyarali.multisportchampionship3d;

import android.app.Activity;
import android.os.Bundle;
import android.os.Build;
import android.view.View;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.graphics.Color;
import android.view.Window;
import android.view.WindowManager;

/**
 * Offline Android shell for Multi-Sport Championship 3D.
 * All game code and images are bundled in app/src/main/assets.
 */
public class MainActivity extends Activity {
    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        Window window = getWindow();
        if (Build.VERSION.SDK_INT >= 30) window.setDecorFitsSystemWindows(true);
        window.setStatusBarColor(Color.rgb(6, 13, 25));
        window.setNavigationBarColor(Color.rgb(6, 13, 25));
        window.setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_ADJUST_NOTHING);

        webView = new WebView(this);
        webView.setBackgroundColor(Color.rgb(6, 13, 25));
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setLoadsImagesAutomatically(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);

        webView.setWebViewClient(new WebViewClient());
        webView.setWebChromeClient(new WebChromeClient());
        setContentView(webView);
        webView.loadUrl("file:///android_asset/index.html");
    }

    @Override
    public void onBackPressed() {
        if (webView != null) {
            webView.evaluateJavascript(
                "(function(){" +
                "var result=document.getElementById('resultModal');" +
                "if(result && result.classList.contains('open')){result.classList.remove('open');return 'modal';}" +
                "var game=document.getElementById('gameScreen');" +
                "if(game && game.classList.contains('active')){document.getElementById('exitGame').click();return 'game';}" +
                "var profile=document.getElementById('profileScreen');" +
                "if(profile && profile.classList.contains('active')){document.querySelector('[data-go-home]').click();return 'page';}" +
                "return 'home';})()",
                value -> { if ("\"home\"".equals(value)) super.onBackPressed(); }
            );
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.loadUrl("about:blank");
            webView.clearHistory();
            webView.removeAllViews();
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
