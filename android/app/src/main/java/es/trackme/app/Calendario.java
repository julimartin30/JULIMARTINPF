package es.trackme.app;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Iterator;
import java.util.Locale;

import javax.crypto.Cipher;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;

/**
 * Descarga el fichero cifrado del atleta, lo descifra (AES-256-GCM, igual que la web)
 * y calcula el resumen del calendario: { "AAAA-MM-DD": [ { "t": título, "e": estado, "p": % } ] }.
 */
final class Calendario {

    static String hoy() { return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date()); }

    /** Descifra { iv, ct } con la clave en base64. */
    static String descifrar(String dekB64, JSONObject caja) throws Exception {
        java.util.Base64.Decoder b64 = java.util.Base64.getMimeDecoder();
        byte[] clave = b64.decode(dekB64);
        byte[] iv = b64.decode(caja.getString("iv"));
        byte[] ct = b64.decode(caja.getString("ct"));
        Cipher c = Cipher.getInstance("AES/GCM/NoPadding");
        c.init(Cipher.DECRYPT_MODE, new SecretKeySpec(clave, "AES"), new GCMParameterSpec(128, iv));
        return new String(c.doFinal(ct), StandardCharsets.UTF_8);
    }

    static String descargar(String url) throws Exception {
        HttpURLConnection con = (HttpURLConnection) new URL(url).openConnection();
        con.setConnectTimeout(8000);
        con.setReadTimeout(8000);
        con.setUseCaches(false);
        try (InputStream in = con.getInputStream()) {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            int n;
            while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
            return out.toString("UTF-8");
        } finally {
            con.disconnect();
        }
    }

    /** Descarga y calcula el resumen. Devuelve null si no hay acceso guardado. */
    static String actualizar(String accesoJson) throws Exception {
        if (accesoJson == null) return null;
        JSONObject acc = new JSONObject(accesoJson);
        String url = BuildConfig.WEB + acc.getString("ruta") + "?t=" + System.currentTimeMillis();
        JSONObject fichero = new JSONObject(descargar(url));
        JSONObject datos = new JSONObject(descifrar(acc.getString("dek"), fichero.getJSONObject("datos")));
        return resumir(datos, hoy()).toString();
    }

    /** Mismo criterio que la web: completada, a medias, no hecha, hoy o pendiente. */
    static JSONObject resumir(JSONObject datos, String hoy) throws Exception {
        JSONObject res = new JSONObject();
        JSONArray sesiones = datos.optJSONArray("sesiones");
        JSONObject registros = datos.optJSONObject("registros");
        if (sesiones == null) return res;
        for (int i = 0; i < sesiones.length(); i++) {
            JSONObject s = sesiones.getJSONObject(i);
            String fecha = s.optString("fecha");
            JSONObject reg = registros != null ? registros.optJSONObject(s.optString("id")) : null;
            int[] cuenta = contarSeries(s, reg);
            String estado;
            if (reg != null && !reg.isNull("completada") && reg.optString("completada", "").length() > 0) estado = "completada";
            else if (cuenta[1] > 0) estado = "en-curso";
            else if (fecha.compareTo(hoy) < 0) estado = "no-hecha";
            else if (fecha.equals(hoy)) estado = "hoy";
            else estado = "pendiente";
            JSONObject x = new JSONObject();
            x.put("t", s.optString("titulo", "Sesión"));
            x.put("e", estado);
            x.put("p", cuenta[0] > 0 ? Math.round(cuenta[1] * 100f / cuenta[0]) : 0);
            JSONArray dia = res.optJSONArray(fecha);
            if (dia == null) { dia = new JSONArray(); res.put(fecha, dia); }
            dia.put(x);
        }
        return res;
    }

    /** [series pautadas, series con algo registrado] */
    private static int[] contarSeries(JSONObject s, JSONObject reg) {
        int total = 0, hechas = 0;
        JSONArray items = s.optJSONArray("items");
        JSONObject regItems = reg != null ? reg.optJSONObject("items") : null;
        if (items == null) return new int[] { 0, 0 };
        for (int i = 0; i < items.length(); i++) {
            JSONObject it = items.optJSONObject(i);
            if (it == null) continue;
            JSONArray series = it.optJSONArray("series");
            int n = series != null ? series.length() : 0;
            total += n;
            JSONObject r = regItems != null ? regItems.optJSONObject(it.optString("uid")) : null;
            JSONArray rs = r != null ? r.optJSONArray("series") : null;
            if (rs == null) continue;
            for (int k = 0; k < Math.min(n, rs.length()); k++) {
                JSONObject x = rs.optJSONObject(k);
                if (x == null) continue;
                boolean algo = x.optBoolean("hecho", false);
                for (Iterator<String> it2 = x.keys(); it2.hasNext(); ) {
                    String key = it2.next();
                    if ((key.equals("reps") || key.equals("kg") || key.equals("km")) && !x.isNull(key)) algo = true;
                }
                if (algo) hechas++;
            }
        }
        return new int[] { total, hechas };
    }

    private Calendario() { }
}
