package es.trackme.app;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/** Abre la app web de TRACKME a pantalla completa y le ofrece el puente con el widget. */
public class MainActivity extends Activity {
    static final String EXTRA_RUTA = "ruta";
    private static final int ELEGIR_ARCHIVO = 7;
    private WebView web;
    private ValueCallback<Uri[]> alElegirArchivo;

    @Override
    protected void onCreate(Bundle estado) {
        super.onCreate(estado);
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#E9E8E4"));
        setContentView(web);

        // Android 15 dibuja la app bajo las barras del sistema: se deja hueco para ellas
        web.setOnApplyWindowInsetsListener((v, insets) -> {
            android.graphics.Insets b = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.ime());
            v.setPadding(b.left, b.top, b.right, b.bottom);
            return WindowInsets.CONSUMED;
        });
        getWindow().setStatusBarColor(Color.parseColor("#E9E8E4"));
        getWindow().setNavigationBarColor(Color.parseColor("#E9E8E4"));
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setUserAgentString(s.getUserAgentString() + " TrackmeAndroid/" + BuildConfig.VERSION_NAME);
        web.addJavascriptInterface(new Puente(this), "TrackmeAndroid");

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                Uri base = Uri.parse(BuildConfig.WEB);
                // Lo que no es la app (vídeos, enlaces externos) se abre en el navegador
                if (base.getHost() != null && base.getHost().equals(u.getHost()) && u.getPath() != null && u.getPath().startsWith(base.getPath())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView w, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (alElegirArchivo != null) alElegirArchivo.onReceiveValue(null);
                alElegirArchivo = cb;
                try {
                    startActivityForResult(p.createIntent(), ELEGIR_ARCHIVO);
                } catch (Exception e) {
                    alElegirArchivo = null;
                    return false;
                }
                return true;
            }
        });

        if (estado != null) web.restoreState(estado);
        else web.loadUrl(direccion(getIntent()));
    }

    private String direccion(Intent i) {
        String ruta = i != null ? i.getStringExtra(EXTRA_RUTA) : null;
        return BuildConfig.WEB + (ruta != null ? ruta : "");
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        if (i.getStringExtra(EXTRA_RUTA) != null) web.loadUrl(direccion(i));
    }

    @Override
    protected void onActivityResult(int codigo, int resultado, Intent datos) {
        if (codigo == ELEGIR_ARCHIVO && alElegirArchivo != null) {
            alElegirArchivo.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(resultado, datos));
            alElegirArchivo = null;
            return;
        }
        super.onActivityResult(codigo, resultado, datos);
    }

    @Override
    protected void onSaveInstanceState(Bundle s) {
        super.onSaveInstanceState(s);
        web.saveState(s);
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onPause() {
        super.onPause();
        // Al salir de la app, el widget se pone al día
        CalendarioWidget.actualizarTodos(this, true);
    }
}
