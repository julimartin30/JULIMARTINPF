package es.trackme.app;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.res.Configuration;
import android.graphics.Bitmap;
import android.os.Bundle;
import android.widget.RemoteViews;

import org.json.JSONObject;

import java.util.Calendar;

/** Widget «Calendario»: el mes del atleta con sus sesiones, como en la pestaña Planificación. */
public class CalendarioWidget extends AppWidgetProvider {

    @Override
    public void onUpdate(Context ctx, AppWidgetManager mgr, int[] ids) {
        pintar(ctx, mgr, ids);
        refrescarEnSegundoPlano(ctx, goAsync());
    }

    @Override
    public void onAppWidgetOptionsChanged(Context ctx, AppWidgetManager mgr, int id, Bundle opciones) {
        pintar(ctx, mgr, new int[] { id });
    }

    /** Vuelve a pintar todos los widgets; con descargar=true, además baja los datos nuevos. */
    static void actualizarTodos(Context ctx, boolean descargar) {
        AppWidgetManager mgr = AppWidgetManager.getInstance(ctx);
        int[] ids = mgr.getAppWidgetIds(new ComponentName(ctx, CalendarioWidget.class));
        if (ids.length == 0) return;
        pintar(ctx, mgr, ids);
        if (descargar) refrescarEnSegundoPlano(ctx, null);
    }

    private static void refrescarEnSegundoPlano(Context ctx, PendingResult fin) {
        final Context app = ctx.getApplicationContext();
        new Thread(() -> {
            try {
                String nuevo = Calendario.actualizar(Almacen.acceso(app));
                if (nuevo != null) {
                    Almacen.guardarCalendario(app, nuevo);
                    AppWidgetManager mgr = AppWidgetManager.getInstance(app);
                    pintar(app, mgr, mgr.getAppWidgetIds(new ComponentName(app, CalendarioWidget.class)));
                }
            } catch (Exception ignored) {
                // Sin conexión: se queda el último calendario guardado
            } finally {
                if (fin != null) fin.finish();
            }
        }).start();
    }

    /**
     * Tamaño real del widget en dp. Android da un mínimo y un máximo: en vertical el widget mide
     * «ancho mínimo × alto máximo» y en horizontal «ancho máximo × alto mínimo».
     */
    static int[] tamano(Context ctx, Bundle o) {
        int minW = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 0);
        int maxW = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH, 0);
        int minH = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 0);
        int maxH = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 0);
        boolean vertical = ctx.getResources().getConfiguration().orientation != Configuration.ORIENTATION_LANDSCAPE;
        int w = vertical ? (minW > 0 ? minW : maxW) : (maxW > 0 ? maxW : minW);
        int h = vertical ? (maxH > 0 ? maxH : minH) : (minH > 0 ? minH : maxH);
        if (w <= 0) w = 300;
        if (h <= 0) h = 320;
        return new int[] { Math.max(160, w), Math.max(150, h) };
    }

    static void pintar(Context ctx, AppWidgetManager mgr, int[] ids) {
        JSONObject resumen = null;
        try {
            String r = Almacen.acceso(ctx) != null ? Almacen.calendario(ctx) : null;
            if (r != null) resumen = new JSONObject(r);
            else if (Almacen.acceso(ctx) != null) resumen = new JSONObject();
        } catch (Exception ignored) { }
        float d = ctx.getResources().getDisplayMetrics().density;
        Calendar hoy = Calendar.getInstance();
        for (int id : ids) {
            int[] tam = tamano(ctx, mgr.getAppWidgetOptions(id));
            int anchoDp = tam[0];
            int altoDp = tam[1];
            // Se limita el tamaño de la imagen para no pasarse de la memoria que admite un widget
            float escala = Math.min(d, Math.min(1000f / anchoDp, 1800f / altoDp));
            Bitmap bmp = Dibujo.mes((int) (anchoDp * escala), (int) (altoDp * escala), escala, resumen, hoy.get(Calendar.YEAR), hoy.get(Calendar.MONTH), Calendario.hoy());
            RemoteViews v = new RemoteViews(ctx.getPackageName(), R.layout.widget_calendario);
            v.setImageViewBitmap(R.id.imagen, bmp);
            v.setContentDescription(R.id.imagen, "Calendario de entrenamientos de TRACKME");
            Intent abrir = new Intent(ctx, MainActivity.class);
            abrir.putExtra(MainActivity.EXTRA_RUTA, "#/calendario");
            abrir.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
            v.setOnClickPendingIntent(R.id.imagen, PendingIntent.getActivity(ctx, 0, abrir, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));
            mgr.updateAppWidget(id, v);
        }
    }
}
