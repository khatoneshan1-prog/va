package studio.s2007.abandonedvilla;

import android.app.Activity;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.*;
import android.net.Uri;
import java.io.*;
import java.util.*;

public final class Game extends Activity {
    private WebView browser;
    private static final String ORIGIN = "https://appassets.androidplatform.net";
    private void immerse() {
        getWindow().getDecorView().setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION |
            View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_STABLE |
            View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }
    @Override public void onWindowFocusChanged(boolean focus) {
        super.onWindowFocusChanged(focus);
        if (focus) immerse();
    }
    private static String mime(String path) {
        if(path.endsWith(".js")) return "application/javascript";
        if(path.endsWith(".html")) return "text/html";
        if(path.endsWith(".css")) return "text/css";
        if(path.endsWith(".mp3")) return "audio/mpeg";
        if(path.endsWith(".woff2")) return "font/woff2";
        if(path.endsWith(".webp")) return "image/webp";
        if(path.endsWith(".png")) return "image/png";
        if(path.endsWith(".webmanifest")) return "application/manifest+json";
        return "text/plain";
    }
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        immerse();
        browser=new WebView(this);
        WebSettings settings=browser.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setSupportZoom(false);
        settings.setMediaPlaybackRequiresUserGesture(false);
        browser.setWebChromeClient(new WebChromeClient());
        browser.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest req) {
                return !req.getUrl().toString().startsWith(ORIGIN+"/");
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView w, WebResourceRequest req) {
                Uri u=req.getUrl();
                String file=u.getPath();
                if (u.toString().startsWith(ORIGIN+"/") && file!=null && !file.contains("..")) {
                    try {
                        InputStream stream=getAssets().open("game"+file);
                        return new WebResourceResponse(mime(file),null,stream);
                    } catch(IOException missing) { /* Block any non-packaged resource. */ }
                }
                return new WebResourceResponse("text/plain","utf-8",404,"Not found",
                    Collections.<String,String>emptyMap(),new ByteArrayInputStream(new byte[0]));
            }
        });
        setContentView(browser);
        browser.loadUrl(ORIGIN+"/index.html");
    }
    @Override public void onBackPressed() {
        browser.evaluateJavascript("(()=>{const h=document.getElementById('hud');if(!h.hidden)document.getElementById('pause').click();return document.getElementById('menu').hidden})()",new ValueCallback<String>(){public void onReceiveValue(String v){if("false".equals(v))finish();}});
    }
    @Override protected void onPause() {
        browser.evaluateJavascript("if(!document.getElementById('hud').hidden)document.getElementById('pause').click()",null);
        browser.onPause();
        super.onPause();
    }
    @Override protected void onResume(){super.onResume();browser.onResume();immerse();}
    @Override protected void onDestroy(){browser.destroy();super.onDestroy();}
}
