# Novedades de buses: APK + PC, con usuarios y registro de movimientos

Qué hace:
- **Lista compartida en tiempo real** entre todos los APK y las PC (la PC usa la misma app, abierta en el navegador).
- **Un usuario por persona** (legajo + contraseña). Quien se registra queda **pendiente** hasta que el administrador lo aprueba.
- **Registro de movimientos** (quién cargó, borró, dio OK, quitó OK, cambió área/línea/texto, aprobó o bloqueó usuarios) con fecha y hora puestas por el servidor. Nadie puede modificarlo ni borrarlo desde la app y **solo el administrador lo ve**.
- **Se actualiza sola**: el APK abre la versión publicada en GitHub Pages. Si cambiás `www/index.html` en GitHub, todos ven la versión nueva al abrir la app (no hay que reinstalar el APK).

## Paso 1: Firebase (5–10 minutos)
1. https://console.firebase.google.com → **Agregar proyecto** (`novedades-buses`; Analytics desactivado).
2. **Compilación → Authentication → Comenzar → Método de acceso → Correo electrónico/contraseña → Habilitar** (solo la primera opción).
3. **Compilación → Realtime Database → Crear base de datos** (modo **bloqueado**). Pestaña **Reglas**: borrá todo, pegá el contenido de `firebase-rules.json` y **Publicar**.
4. Copiá dos datos: la **URL de la base** (pestaña Datos, arriba) y la **Clave de API web** (⚙ Configuración del proyecto → General → "Clave de API web"; si no aparece, agregá una app web `</>` y la muestra ahí).

## Paso 2: GitHub
1. Repositorio **público** nuevo (ej. `NovedadesBuses`), subí **todo** el contenido de esta carpeta (incluida `.github`).
2. En `www/config.js` pegá la URL de la base y la clave de API entre las comillas.
3. **Settings → Pages → Source: GitHub Actions**. Esperá que termine "Publicar app" en la pestaña Actions. Tu app queda en `https://TU_USUARIO.github.io/NovedadesBuses/`.

## Paso 3: Convertirte en administrador (una sola vez)
1. Abrí la app (en la PC) → **Crear cuenta** con tu legajo, nombre y contraseña. Va a decir "pendiente" y mostrar **Tu código** (una clave larga).
2. En Firebase → Realtime Database → Datos: pasá el mouse sobre la raíz → **+** → nombre `admins` → dentro agregá un hijo cuyo nombre es **tu código** y valor `true`. (Se hace solo desde la consola: nadie puede nombrarse admin desde la app.)
3. En la app tocá **Verificar ahora**. Ya entrás y ves los botones **👥 Usuarios** y **📜 Registro**.
4. Si ya tenías novedades cargadas en ese navegador, se suben solas a la base la primera vez.

## Paso 4: APK
1. En **Settings → Secrets and variables → Actions** cargá los 4 secretos de firma: `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD` (podés reutilizar la llave del APK de gasoil; para crear una: `keytool -genkeypair -v -keystore ks.jks -alias novedades -keyalg RSA -keysize 2048 -validity 10000` y `base64 -w0 ks.jks`).
2. **Actions → "Compilar APK" → Run workflow** (5–8 min). El APK queda en **Releases → "APK Novedades de buses"**.

## Uso diario
- **Compañeros**: instalan el APK, tocan **Crear cuenta** (legajo, nombre, contraseña) y esperan. Vos entrás a **👥 Usuarios** (el botón muestra cuántos esperan) y tocás **Aprobar**. Al aprobarlos, la app les abre sola.
- **Bloquear** a alguien le corta el acceso al instante (también lo registra).
- **📜 Registro**: últimos 500 movimientos, con filtro por usuario, unidad o acción, y exportable a CSV.
- **Olvidó la contraseña**: hoy se resuelve desde la consola: Authentication → Users → borrar esa cuenta, y la persona se registra de nuevo (vos la volvés a aprobar).
- **Salir** (botón de arriba) cierra sesión y borra la lista guardada en ese equipo.

## Qué tan seguro es (importante)
- Con esta versión el registro lo escribe la propia app junto con cada cambio. Es **a prueba de errores y de "yo no fui"** entre compañeros, pero alguien con conocimientos técnicos que arme su propio cliente podría cambiar datos sin dejar registro. Para que sea inamovible de verdad hay que pasar el registro a Cloud Functions (plan Blaze de Firebase, requiere tarjeta): se puede reforzar después sin cambiar nada de lo que ya usan.
- Quien administre la cuenta de Firebase puede tocar los datos desde la consola. Para el uso definitivo conviene pasar el proyecto a una cuenta de la empresa, y avisarle a la empresa que se registran las acciones de cada usuario.
- La clave de API y la URL de la base están a la vista en el repositorio público; es normal en Firebase: lo que protege los datos son las reglas y los usuarios aprobados.
- "Parque móvil" y el tema claro/oscuro se guardan en cada equipo.
- Si dos personas editan **el mismo campo** de la misma fila a la vez, gana el último cambio.
