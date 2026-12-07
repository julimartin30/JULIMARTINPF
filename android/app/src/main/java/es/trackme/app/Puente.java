package es.trackme.app;

import android.content.Context;
import android.webkit.JavascriptInterface;

/** Métodos que la app web puede llamar (window.TrackmeAndroid). */
public class Puente {
    private final Context ctx;

    Puente(Context ctx) { this.ctx = ctx.getApplicationContext(); }

    /** El atleta ha iniciado sesión: se guarda lo necesario para que el widget lea su calendario. */
    @JavascriptInterface
    public void guardarAcceso(String json) {
        Almacen.guardarAcceso(ctx, json);
        CalendarioWidget.actualizarTodos(ctx, true);
    }

    /** Resumen del calendario ya calculado por la app (se pinta al momento, sin conexión). */
    @JavascriptInterface
    public void guardarCalendario(String json) {
        Almacen.guardarCalendario(ctx, json);
        CalendarioWidget.actualizarTodos(ctx, false);
    }

    /** Cierre de sesión: el widget olvida el acceso y los datos. */
    @JavascriptInterface
    public void borrarAcceso() {
        Almacen.borrar(ctx);
        CalendarioWidget.actualizarTodos(ctx, false);
    }

    @JavascriptInterface
    public String version() { return BuildConfig.VERSION_NAME; }
}
