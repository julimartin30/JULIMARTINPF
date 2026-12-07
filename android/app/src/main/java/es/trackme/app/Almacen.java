package es.trackme.app;

import android.content.Context;
import android.content.SharedPreferences;

/** Datos guardados en el móvil (privados de la app). */
final class Almacen {
    private static SharedPreferences p(Context c) { return c.getSharedPreferences("trackme", Context.MODE_PRIVATE); }

    static void guardarAcceso(Context c, String json) { p(c).edit().putString("acceso", json).apply(); }
    static String acceso(Context c) { return p(c).getString("acceso", null); }

    static void guardarCalendario(Context c, String json) {
        p(c).edit().putString("calendario", json).putLong("calendarioHora", System.currentTimeMillis()).apply();
    }
    static String calendario(Context c) { return p(c).getString("calendario", null); }
    static long calendarioHora(Context c) { return p(c).getLong("calendarioHora", 0); }

    static void borrar(Context c) { p(c).edit().clear().apply(); }

    private Almacen() { }
}
