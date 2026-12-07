package es.trackme.app;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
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
            Bundle o = mgr.getAppWidgetOptions(id);
            int anchoDp = Math.max(180, o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH, 300));
            int altoDp = Math.max(160, o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 280));
            // Se limita el tamaño de la imagen para no pasarse de la memoria que admite un widget
            float escala = Math.min(d, 900f / anchoDp);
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
