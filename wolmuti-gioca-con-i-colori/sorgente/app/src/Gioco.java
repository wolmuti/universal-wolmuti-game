package com.wolmuti.colori;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ContentValues;
import android.content.Intent;
import android.graphics.Color;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.util.Base64;
import android.view.Gravity;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.TextView;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.util.Locale;
import java.util.Set;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** Mostra il gioco, che sta tutto dentro l'app. L'app non ha il permesso di usare internet. */
public class Gioco extends Activity {
    private static final String CASA = "https://gioco.wolmuti.invalid/";
    private static final int SCEGLI_FILE = 1;
    private FrameLayout base;
    private WebView web;
    private TextToSpeech voce;
    private volatile boolean vocePronta;
    private byte[] daSalvare;
    private int ripartenze;

    @Override protected void onCreate(Bundle stato) {
        super.onCreate(stato);
        setVolumeControlStream(AudioManager.STREAM_MUSIC);
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams p = getWindow().getAttributes();
            p.layoutInDisplayCutoutMode = Build.VERSION.SDK_INT >= 30 ? 3 /* ALWAYS */ : 1 /* SHORT_EDGES */;
            getWindow().setAttributes(p);
        }
        base = new FrameLayout(this);
        base.setBackgroundColor(Color.rgb(0x5b, 0xb8, 0xff));
        // Il gioco non finisce sotto la fotocamera o il ritaglio dello schermo.
        base.setOnApplyWindowInsetsListener((v, i) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets c = i.getInsets(WindowInsets.Type.displayCutout());
                v.setPadding(c.left, c.top, c.right, c.bottom);
            } else if (Build.VERSION.SDK_INT >= 28 && i.getDisplayCutout() != null) {
                android.view.DisplayCutout c = i.getDisplayCutout();
                v.setPadding(c.getSafeInsetLeft(), c.getSafeInsetTop(), c.getSafeInsetRight(), c.getSafeInsetBottom());
            } else v.setPadding(0, 0, 0, 0);
            return i;
        });
        setContentView(base);
        voce = new TextToSpeech(getApplicationContext(), esito -> {
            vocePronta = esito == TextToSpeech.SUCCESS;
            avvisa("voices", "");
        });
        voce.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override public void onStart(String id) { }
            @Override public void onDone(String id) { avvisa("end", id); }
            @Override public void onError(String id) { avvisa("error", id); }
            @Override public void onError(String id, int codice) { avvisa("error", id); }
        });
        apri();
    }

    /** Il gioco usa funzioni presenti da Chrome 88 in poi: con un motore più vecchio si spiega che cosa aggiornare. */
    private static boolean motoreVecchio() {
        android.content.pm.PackageInfo p = WebView.getCurrentWebViewPackage();
        if (p == null || p.versionName == null) return false;
        try { return Integer.parseInt(p.versionName.split("\\.")[0]) < 88; } catch (NumberFormatException e) { return false; }
    }

    private void spiega() {
        TextView t = new TextView(this);
        t.setText(R.string.aggiorna); t.setTextSize(20); t.setTextColor(Color.rgb(0x0b, 0x1f, 0x3a)); t.setGravity(Gravity.CENTER); t.setPadding(48, 48, 48, 48);
        base.addView(t, new FrameLayout.LayoutParams(-1, -1));
    }

    private void apri() {
        web = null;
        if (motoreVecchio()) { spiega(); return; }
        try { web = new WebView(this); } catch (RuntimeException e) { spiega(); return; } // manca o si sta aggiornando
        web.setBackgroundColor(Color.rgb(0x5b, 0xb8, 0xff));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setBuiltInZoomControls(true);
        s.setDisplayZoomControls(false);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.addJavascriptInterface(new Ponte(), "WolmutiApp");
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                if (r.getUrl().toString().equals(CASA)) {
                    try { return new WebResourceResponse("text/html", "utf-8", getAssets().open("gioco.html")); }
                    catch (IOException e) { return null; }
                }
                // Le storie registrate: voci/<lingua>/<storia>.mp3
                String f = r.getUrl().getPath();
                if (CASA.contains("//" + r.getUrl().getHost() + "/") && f != null && f.matches("/voci/[a-z]{2}/[A-Za-z0-9]+\\.mp3")) {
                    try { return new WebResourceResponse("audio/mpeg", null, getAssets().open(f.substring(1))); }
                    catch (IOException e) { /* manca: il gioco usa la voce del telefono */ }
                }
                return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, new ByteArrayInputStream(new byte[0]));
            }
            // Sito ed email si aprono fuori dal gioco, solo se li tocca un adulto nel menu.
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                String u = r.getUrl().toString();
                if (u.equals(CASA)) return false;
                if (r.hasGesture() && (u.startsWith("https://wolmuti.com/") || u.startsWith("mailto:support@wolmuti.com"))) {
                    try { startActivity(new Intent(u.startsWith("mailto:") ? Intent.ACTION_SENDTO : Intent.ACTION_VIEW, r.getUrl())); }
                    catch (ActivityNotFoundException e) { /* nessun programma adatto: si resta nel gioco */ }
                }
                return true;
            }
            // Se il motore delle pagine si ferma, il gioco riparte: i disegni sono già salvati.
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                zitto(); base.removeView(v); web = null; v.destroy();
                if (++ripartenze > 2) spiega(); else base.post(() -> { if (!isDestroyed()) apri(); });
                return true;
            }
        });
        base.addView(web, new FrameLayout.LayoutParams(-1, -1));
        web.loadUrl(CASA);
    }

    private void avvisa(String cosa, String id) {
        runOnUiThread(() -> { if (web != null) web.evaluateJavascript("window.__app&&__app(" + JSONObject.quote(cosa) + "," + JSONObject.quote(id) + ")", null); });
    }

    private void zitto() { if (voce != null && vocePronta) voce.stop(); }

    /** Ciò che la pagina del gioco può chiedere all'app. */
    private final class Ponte {
        // Solo voci già presenti sul dispositivo: nessun testo parte verso internet.
        @JavascriptInterface public String voices() {
            JSONArray lista = new JSONArray();
            if (!vocePronta) return "[]";
            try {
                Set<Voice> tutte = voce.getVoices();
                Voice solita = voce.getDefaultVoice();
                if (tutte != null) for (Voice v : tutte) {
                    Set<String> f = v.getFeatures();
                    if (v.isNetworkConnectionRequired() || (f != null && f.contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED))) continue;
                    Locale l = v.getLocale();
                    String lingua = l.toLanguageTag();
                    if (l.getLanguage().length() == 3) lingua = due(l.getLanguage()) + (l.getCountry().isEmpty() ? "" : "-" + l.getCountry());
                    lista.put(new JSONObject().put("name", v.getName()).put("lang", lingua).put("localService", true).put("default", v.equals(solita)));
                }
            } catch (JSONException | RuntimeException e) { return "[]"; }
            return lista.toString();
        }
        private String due(String tre) {
            for (String l : new String[] {"it", "en", "fr", "pt", "es"}) if (new Locale(l).getISO3Language().equals(tre)) return l;
            return tre;
        }
        @JavascriptInterface public void speak(String id, String testo, String nome, float ritmo, float tono) {
            if (!vocePronta) { avvisa("error", id); return; }
            try {
                for (Voice v : voce.getVoices()) if (v.getName().equals(nome) && !v.isNetworkConnectionRequired()) {
                    voce.setVoice(v); voce.setSpeechRate(ritmo); voce.setPitch(tono);
                    if (voce.speak(testo, TextToSpeech.QUEUE_FLUSH, null, id) == TextToSpeech.SUCCESS) return;
                }
            } catch (RuntimeException e) { /* il motore vocale si è fermato */ }
            avvisa("error", id);
        }
        @JavascriptInterface public void hush() { zitto(); }
        @JavascriptInterface public void save(String base64, String nome) {
            byte[] png;
            try { png = Base64.decode(base64, Base64.DEFAULT); } catch (IllegalArgumentException e) { avvisa("failed", ""); return; }
            String file = nome.replaceAll("[^a-z0-9.-]", "");
            if (Build.VERSION.SDK_INT >= 29) avvisa(nelleFoto(png, file) ? "saved" : "failed", "");
            else runOnUiThread(() -> { // Android 8 e 9: si sceglie dove, così non serve nessun permesso
                daSalvare = png;
                try { startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/png").putExtra(Intent.EXTRA_TITLE, file), SCEGLI_FILE); }
                catch (ActivityNotFoundException e) { avvisa("failed", ""); }
            });
        }
    }

    private boolean nelleFoto(byte[] png, String nome) {
        ContentValues c = new ContentValues();
        c.put(MediaStore.MediaColumns.DISPLAY_NAME, nome);
        c.put(MediaStore.MediaColumns.MIME_TYPE, "image/png");
        c.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/Wolmuti");
        c.put(MediaStore.MediaColumns.IS_PENDING, 1);
        Uri u = null;
        try {
            u = getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, c);
            if (u == null || !scrivi(u, png)) throw new IOException();
            c.clear(); c.put(MediaStore.MediaColumns.IS_PENDING, 0);
            getContentResolver().update(u, c, null, null);
            return true;
        } catch (IOException | RuntimeException e) {
            if (u != null) try { getContentResolver().delete(u, null, null); } catch (RuntimeException f) { /* già tolto */ }
            return false;
        }
    }

    private boolean scrivi(Uri u, byte[] png) {
        try (OutputStream o = getContentResolver().openOutputStream(u)) {
            if (o == null) return false;
            o.write(png); return true;
        } catch (IOException | RuntimeException e) { return false; }
    }

    @Override protected void onActivityResult(int chi, int esito, Intent d) {
        super.onActivityResult(chi, esito, d);
        if (chi != SCEGLI_FILE) return;
        byte[] png = daSalvare; daSalvare = null;
        if (esito == RESULT_OK && d != null && d.getData() != null) avvisa(png != null && scrivi(d.getData(), png) ? "saved" : "failed", "");
    }

    @Override public void onBackPressed() {
        if (web == null) { finish(); return; }
        web.evaluateJavascript("window.__back?__back():false", r -> { if (!"true".equals(r)) finish(); });
    }

    @Override protected void onResume() { super.onResume(); if (web != null) web.onResume(); schermoIntero(); }
    @Override protected void onPause() { zitto(); if (web != null) web.onPause(); super.onPause(); }
    @Override public void onWindowFocusChanged(boolean c) { super.onWindowFocusChanged(c); if (c) schermoIntero(); }
    @Override protected void onDestroy() {
        if (voce != null) voce.shutdown();
        if (web != null) { base.removeView(web); web.destroy(); web = null; }
        super.onDestroy();
    }

    private void schermoIntero() {
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) { c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE); c.hide(WindowInsets.Type.systemBars()); }
        } else getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }
}
