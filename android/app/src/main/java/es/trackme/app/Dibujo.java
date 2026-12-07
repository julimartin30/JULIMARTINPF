package es.trackme.app;

import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Typeface;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Calendar;

/** Dibuja el calendario mensual del widget como imagen, con los colores de TRACKME. */
final class Dibujo {
    static final int FONDO = Color.parseColor("#FFFFFF");
    static final int PAPEL = Color.parseColor("#E9E8E4");
    static final int TINTA = Color.parseColor("#0B0B0B");
    static final int SUAVE = Color.parseColor("#57544E");
    static final int GRIS = Color.parseColor("#F2F1ED");
    static final int ROJO = Color.parseColor("#C90100");
    static final int OK = Color.parseColor("#2FA36B");
    static final int MEDIO = Color.parseColor("#E3A21A");
    static final int MAL = Color.parseColor("#E0533F");
    static final int PENDIENTE = Color.parseColor("#B9C0CC");
    private static final String[] MESES = { "ENERO", "FEBRERO", "MARZO", "ABRIL", "MAYO", "JUNIO", "JULIO", "AGOSTO", "SEPTIEMBRE", "OCTUBRE", "NOVIEMBRE", "DICIEMBRE" };
    private static final String[] DIAS = { "L", "M", "X", "J", "V", "S", "D" };

    static int colorEstado(String e, int pct) {
        switch (e) {
            case "completada": return pct >= 90 ? OK : pct >= 60 ? MEDIO : MAL;
            case "en-curso": return MEDIO;
            case "no-hecha": return MAL;
            case "hoy": return ROJO;
            default: return PENDIENTE;
        }
    }

    /**
     * ancho x alto en píxeles; d = densidad (px por dp). resumen puede ser null (sin sesión iniciada).
     * año y mes (0-11) del mes a dibujar; hoy = "AAAA-MM-DD".
     */
    static Bitmap mes(int ancho, int alto, float d, JSONObject resumen, int anio, int mes, String hoy) {
        Bitmap bmp = Bitmap.createBitmap(ancho, alto, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(bmp);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);

        // Tarjeta
        p.setColor(FONDO);
        c.drawRoundRect(new RectF(0, 0, ancho, alto), 22 * d, 22 * d, p);

        float m = 12 * d;
        // Cabecera: pista roja + mes
        float cabH = 30 * d;
        p.setColor(ROJO);
        RectF pista = new RectF(m, m + 6 * d, m + 34 * d, m + 18 * d);
        c.drawRoundRect(pista, 6 * d, 6 * d, p);
        p.setStyle(Paint.Style.STROKE);
        p.setStrokeWidth(1.2f * d);
        p.setColor(TINTA);
        RectF calle = new RectF(pista.left + 3 * d, pista.top + 2.5f * d, pista.right - 3 * d, pista.bottom - 2.5f * d);
        c.drawRoundRect(calle, 3.5f * d, 3.5f * d, p);
        p.setStyle(Paint.Style.FILL);
        p.setColor(TINTA);
        p.setTypeface(Typeface.create(Typeface.DEFAULT, Typeface.BOLD));
        p.setTextSize(15 * d);
        c.drawText(MESES[mes] + " " + anio, m + 42 * d, m + 17 * d, p);
        p.setTypeface(Typeface.DEFAULT);
        p.setTextSize(10 * d);
        p.setColor(SUAVE);
        String marca = "TRACKME";
        c.drawText(marca, ancho - m - p.measureText(marca), m + 16 * d, p);

        if (resumen == null) {
            p.setColor(SUAVE);
            p.setTextSize(13 * d);
            textoCentrado(c, p, "Abre TRACKME e inicia sesión", ancho / 2f, alto / 2f - 8 * d);
            textoCentrado(c, p, "como atleta para ver tu calendario.", ancho / 2f, alto / 2f + 10 * d);
            return bmp;
        }

        // Días de la semana
        float top = m + cabH;
        float colW = (ancho - 2 * m) / 7f;
        p.setTextSize(10 * d);
        p.setTypeface(Typeface.create(Typeface.DEFAULT, Typeface.BOLD));
        p.setColor(SUAVE);
        for (int i = 0; i < 7; i++) textoCentrado(c, p, DIAS[i], m + colW * i + colW / 2, top + 10 * d);
        top += 16 * d;

        // Primer lunes visible
        Calendar cal = Calendar.getInstance();
        cal.clear();
        cal.set(anio, mes, 1);
        int desplaza = (cal.get(Calendar.DAY_OF_WEEK) + 5) % 7; // lunes = 0
        cal.add(Calendar.DAY_OF_MONTH, -desplaza);
        Calendar fin = Calendar.getInstance();
        fin.clear();
        fin.set(anio, mes, 1);
        fin.add(Calendar.MONTH, 1);
        int semanas = (int) Math.ceil((desplaza + diasDelMes(anio, mes)) / 7.0);
        float filaH = (alto - top - m) / semanas;
        float hueco = 2 * d;
        // Letras y sesiones crecen con el tamaño de cada día (widget alto = celdas altas)
        float k = Math.max(1f, Math.min(1.45f, Math.min(filaH / (46 * d), colW / (40 * d))));

        for (int w = 0; w < semanas; w++) {
            for (int i = 0; i < 7; i++) {
                String fecha = String.format(java.util.Locale.US, "%04d-%02d-%02d", cal.get(Calendar.YEAR), cal.get(Calendar.MONTH) + 1, cal.get(Calendar.DAY_OF_MONTH));
                boolean delMes = cal.get(Calendar.MONTH) == mes;
                RectF celda = new RectF(m + colW * i + hueco / 2, top + filaH * w + hueco / 2, m + colW * (i + 1) - hueco / 2, top + filaH * (w + 1) - hueco / 2);
                p.setStyle(Paint.Style.FILL);
                p.setColor(delMes ? GRIS : FONDO);
                c.drawRoundRect(celda, 6 * d, 6 * d, p);
                if (fecha.equals(hoy)) {
                    p.setStyle(Paint.Style.STROKE);
                    p.setStrokeWidth(2 * d);
                    p.setColor(ROJO);
                    c.drawRoundRect(celda, 6 * d, 6 * d, p);
                    p.setStyle(Paint.Style.FILL);
                }
                // Número del día
                p.setTypeface(Typeface.create(Typeface.DEFAULT, Typeface.BOLD));
                p.setTextSize(10.5f * d * k);
                p.setColor(fecha.equals(hoy) ? ROJO : delMes ? TINTA : PENDIENTE);
                c.drawText(String.valueOf(cal.get(Calendar.DAY_OF_MONTH)), celda.left + 3.5f * d, celda.top + 11 * d * k, p);

                // Sesiones del día: barra de color + título (en varias líneas si el día es alto)
                JSONArray ses = resumen.optJSONArray(fecha);
                if (ses != null && ses.length() > 0) {
                    float y = celda.top + 14 * d * k;
                    p.setTypeface(Typeface.DEFAULT);
                    p.setTextSize(7.8f * d);
                    float lineaH = 9.2f * d;
                    int maxLineas = filaH >= 80 * d ? 3 : filaH >= 56 * d ? 2 : 1;
                    float anchoTexto = celda.width() - 4 * d - 6 * d;
                    for (int k2 = 0; k2 < ses.length(); k2++) {
                        JSONObject s = ses.optJSONObject(k2);
                        if (s == null) continue;
                        java.util.List<String> lineas = partir(p, s.optString("t"), anchoTexto, maxLineas);
                        float chipH = lineas.size() * lineaH + 3 * d;
                        int quedan = ses.length() - k2;
                        // Si no cabe esta sesión (o no cabría el aviso de las siguientes), se resume en «+n»
                        if (y + chipH > celda.bottom - 2 * d || (quedan > 1 && y + chipH + lineaH + 3 * d > celda.bottom - 2 * d && lineas.size() == 1 && k2 > 0)) {
                            if (y + lineaH + 3 * d <= celda.bottom - 1 * d) {
                                p.setColor(SUAVE);
                                c.drawText("+" + quedan + " más", celda.left + 4 * d, y + lineaH, p);
                            }
                            break;
                        }
                        int color = colorEstado(s.optString("e"), s.optInt("p"));
                        RectF chip = new RectF(celda.left + 2 * d, y, celda.right - 2 * d, y + chipH);
                        p.setColor(FONDO);
                        c.drawRoundRect(chip, 3 * d, 3 * d, p);
                        p.setColor(color);
                        c.drawRoundRect(new RectF(chip.left, chip.top, chip.left + 3 * d, chip.bottom), 1.5f * d, 1.5f * d, p);
                        p.setColor(TINTA);
                        for (int l = 0; l < lineas.size(); l++) c.drawText(lineas.get(l), chip.left + 4.5f * d, chip.top + 1.5f * d + lineaH * (l + 1) - 2 * d, p);
                        y += chipH + 1.5f * d;
                    }
                }
                cal.add(Calendar.DAY_OF_MONTH, 1);
            }
        }
        return bmp;
    }

    private static int diasDelMes(int anio, int mes) {
        Calendar c = Calendar.getInstance();
        c.clear();
        c.set(anio, mes, 1);
        return c.getActualMaximum(Calendar.DAY_OF_MONTH);
    }

    private static void textoCentrado(Canvas c, Paint p, String t, float x, float y) {
        c.drawText(t, x - p.measureText(t) / 2, y, p);
    }

    /** Parte el texto en líneas que quepan en «max»; la última se recorta con «…» si hace falta. */
    static java.util.List<String> partir(Paint p, String t, float max, int maxLineas) {
        java.util.List<String> res = new java.util.ArrayList<>();
        String resto = t.trim();
        while (!resto.isEmpty() && res.size() < maxLineas) {
            if (res.size() == maxLineas - 1 || p.measureText(resto) <= max) {
                res.add(recortar(p, resto, max));
                break;
            }
            int n = p.breakText(resto, true, max, null);
            int corte = resto.lastIndexOf(' ', n);
            if (corte <= 0) corte = Math.max(1, n);
            res.add(resto.substring(0, corte).trim());
            resto = resto.substring(corte).trim();
        }
        if (res.isEmpty()) res.add("");
        return res;
    }

    static String recortar(Paint p, String t, float max) {
        if (p.measureText(t) <= max) return t;
        String r = t;
        while (r.length() > 1 && p.measureText(r + "…") > max) r = r.substring(0, r.length() - 1);
        return r + "…";
    }

    private Dibujo() { }
}
