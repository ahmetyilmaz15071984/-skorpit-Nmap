package com.iskorpit.nmaptools;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

/**
 * iskorpit Nmap tools
 * Arayüz assets/index.html içinde. Bu sınıf WebView'i açar ve
 * JavaScript'e "Android" adında bir köprü verir: kopyalama, Termux'ta
 * komut çalıştırma (RUN_COMMAND), izin isteme vb.
 */
public class MainActivity extends Activity {

    private static final String TERMUX = "com.termux";
    private static final String PERM = "com.termux.permission.RUN_COMMAND";
    private static final String TERMUX_FILES = "/data/data/com.termux/files";
    private static final int REQ_PERM = 7701;
    private static final int BG = Color.parseColor("#050507");

    private WebView web;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        Window w = getWindow();
        w.setStatusBarColor(BG);
        w.setNavigationBarColor(BG);

        web = new WebView(this);
        web.setBackgroundColor(BG);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);

        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                if ("file".equals(u.getScheme())) return false;
                openExternal(u.toString());
                return true;
            }
        });
        web.addJavascriptInterface(new Bridge(), "Android");
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) {
            web.onResume();
            web.evaluateJavascript("window.refreshStatus&&window.refreshStatus()", null);
        }
    }

    @Override
    protected void onPause() {
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("(window.onBack&&window.onBack())===true", value -> {
            if (!"true".equals(value)) finish();
        });
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_PERM) {
            boolean ok = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            web.evaluateJavascript("window.onTermuxPerm&&window.onTermuxPerm(" + ok + ")", null);
        }
    }

    private boolean termuxInstalled() {
        try {
            getPackageManager().getPackageInfo(TERMUX, 0);
            return true;
        } catch (PackageManager.NameNotFoundException e) {
            return false;
        }
    }

    private boolean hasPerm() {
        return checkSelfPermission(PERM) == PackageManager.PERMISSION_GRANTED;
    }

    private void openExternal(String url) {
        try {
            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
        } catch (ActivityNotFoundException e) {
            toastUi("Bağlantı açılamadı");
        }
    }

    private void toastUi(final String msg) {
        runOnUiThread(() -> Toast.makeText(MainActivity.this, msg, Toast.LENGTH_SHORT).show());
    }

    /** JavaScript tarafında window.Android olarak görünür. */
    public class Bridge {

        /** "ready" | "noperm" | "missing" */
        @JavascriptInterface
        public String termuxStatus() {
            if (!termuxInstalled()) return "missing";
            return hasPerm() ? "ready" : "noperm";
        }

        @JavascriptInterface
        public void requestTermuxPermission() {
            runOnUiThread(() -> requestPermissions(new String[]{PERM}, REQ_PERM));
        }

        /** Komutu Termux'ta yeni bir oturumda açar. "ok" ya da hata metni döner. */
        @JavascriptInterface
        public String runInTermux(String cmd) {
            if (cmd == null || cmd.trim().isEmpty()) return "bos-komut";
            if (!termuxInstalled()) return "missing";
            if (!hasPerm()) return "noperm";

            String script = cmd + "\n__c=$?\necho\necho \"[iskorpit] bitti — çıkış kodu: $__c\"";
            Intent i = new Intent("com.termux.RUN_COMMAND");
            i.setClassName(TERMUX, "com.termux.app.RunCommandService");
            i.putExtra("com.termux.RUN_COMMAND_PATH", TERMUX_FILES + "/usr/bin/bash");
            i.putExtra("com.termux.RUN_COMMAND_ARGUMENTS", new String[]{"-c", script});
            i.putExtra("com.termux.RUN_COMMAND_WORKDIR", TERMUX_FILES + "/home");
            i.putExtra("com.termux.RUN_COMMAND_BACKGROUND", false);
            i.putExtra("com.termux.RUN_COMMAND_SESSION_ACTION", "0");
            try {
                startService(i);
                return "ok";
            } catch (IllegalStateException e) {
                if (Build.VERSION.SDK_INT >= 26) {
                    try {
                        startForegroundService(i);
                        return "ok";
                    } catch (Exception e2) {
                        return e2.getClass().getSimpleName() + ": " + e2.getMessage();
                    }
                }
                return "IllegalStateException: " + e.getMessage();
            } catch (Exception e) {
                return e.getClass().getSimpleName() + ": " + e.getMessage();
            }
        }

        @JavascriptInterface
        public void copy(final String text) {
            runOnUiThread(() -> {
                ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                if (cm != null) cm.setPrimaryClip(ClipData.newPlainText("nmap", text));
            });
        }

        @JavascriptInterface
        public void openTermux() {
            final Intent launch = getPackageManager().getLaunchIntentForPackage(TERMUX);
            if (launch == null) {
                toastUi("Termux kurulu değil");
                return;
            }
            runOnUiThread(() -> startActivity(launch));
        }

        @JavascriptInterface
        public void openUrl(final String url) {
            if (url == null) return;
            if (url.startsWith("https://") || url.startsWith("http://")) {
                runOnUiThread(() -> openExternal(url));
            }
        }

        @JavascriptInterface
        public void openAppSettings() {
            runOnUiThread(() -> {
                try {
                    Intent i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                            Uri.parse("package:" + getPackageName()));
                    startActivity(i);
                } catch (Exception e) {
                    toastUi("Ayarlar açılamadı");
                }
            });
        }

        @JavascriptInterface
        public void toast(String msg) {
            toastUi(msg);
        }
    }
}
