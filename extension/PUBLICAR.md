# Publicar Jellylang Importer en la Chrome Web Store

Todo lo que pide el formulario de la tienda está aquí, listo para copiar y pegar.

## 0. Antes de empezar

- [ ] La web de producción funciona en `https://jellylang.com` (la API en `https://jellylang.com/api`).
- [ ] **El registro está abierto** (`/admin` › Ajustes › Registro abierto; necesita el correo SMTP configurado). La ficha promete una cuenta gratuita: con el registro cerrado nadie puede crearla.
- [ ] **Probaste el paquete contra YouTube real** (paso 1): las pruebas automáticas usan un YouTube simulado.
- [ ] La política de privacidad con la sección de la extensión está desplegada: `https://jellylang.com/privacy`. **Despliega la web antes de enviar la extensión**: el revisor la abre.
- [ ] Una cuenta de prueba para el revisor (correo y contraseña, con al menos un idioma de estudio). Sin ella no puede probar nada y es motivo de rechazo.
- [ ] Probaste el paquete a mano en tu Chrome contra producción (paso 1).

## 1. Generar el paquete

```bash
node extension/scripts/build.mjs
```

Crea `extension/dist/jellylang-importer-<versión>.zip`. El paquete apunta solo a `https://jellylang.com`, no pide permisos sobre `localhost` y no muestra los ajustes de servidor. La carpeta `extension/` sigue siendo la versión de desarrollo.

**Pruébalo antes de subirlo** (con varios videos: subtítulos manuales, automáticos y un Short): en `chrome://extensions`, quita la versión de desarrollo, pulsa «Cargar descomprimida» y elige `extension/dist/package/`. Inicia sesión en jellylang.com, abre un video de YouTube con subtítulos e impórtalo.

Para cada actualización: sube `version` en `extension/manifest.json` (por ejemplo `1.0.1`), vuelve a ejecutar el script y sube el ZIP nuevo.

## 2. Cuenta de desarrollador

1. Entra en https://chrome.google.com/webstore/devconsole con la cuenta de Google que será dueña de la extensión (mejor una de la empresa que una personal).
2. Paga la cuota única de registro (5 USD).
3. Activa la verificación en dos pasos en esa cuenta de Google (es obligatoria para publicar).
4. En **Cuenta**: nombre del editor `Jellylang`, correo de contacto `hey@jellylang.com` (hay que verificarlo) y la declaración de comerciante/no comerciante (para la UE).
5. Recomendado: en **Cuenta › Sitio web verificado**, verifica `jellylang.com` en Google Search Console. Así la ficha muestra el sitio oficial y da más confianza.

## 3. Subir el ZIP

**Elementos › Nuevo elemento** y sube `extension/dist/jellylang-importer-1.0.0.zip`.

## 4. Ficha de la tienda (Store listing)

Idioma por defecto del paquete: **inglés**. Rellena la ficha en inglés y añade el español en «Idiomas» con los textos de abajo.

**Categoría:** Educación (Education)
**Idioma:** English (y Español)

### Descripción (inglés)

```
Jellylang Importer turns the YouTube video you're watching into a lesson in your Jellylang library, so you can learn a language with real content.

HOW IT WORKS
1. Sign in at jellylang.com (the extension uses that same session, no extra login).
2. Open a YouTube video that has subtitles in the language you're learning.
3. Click the Jellylang icon, check the title, subtitle track, course and level, and click Import.
4. Open the lesson in Jellylang: read along with the video, tap any word to see its translation and save it to review later.

FEATURES
• Choose between the video's subtitle tracks (manual ones first, auto-generated ones marked).
• Import into an existing course or create a new one.
• Remembers your last language, course and level.
• Importing the same video again updates the lesson instead of duplicating it.

PRIVACY
• It looks up the video when you open it, and saves to your account only when you click Import.
• It only talks to YouTube and to Jellylang's servers. No analytics, ads or third-party services.
• It never stores your password or session token.

Requires a free Jellylang account: https://jellylang.com
Jellylang is not affiliated with or endorsed by YouTube or Google.
```

### Descripción (español)

```
Jellylang Importer convierte el video de YouTube que estás viendo en una lección de tu biblioteca de Jellylang, para que aprendas idiomas con contenido real.

CÓMO FUNCIONA
1. Inicia sesión en jellylang.com (la extensión usa esa misma sesión, sin otro inicio de sesión).
2. Abre un video de YouTube que tenga subtítulos en el idioma que estudias.
3. Pulsa el icono de Jellylang, revisa el título, la pista de subtítulos, el curso y el nivel, y pulsa Importar.
4. Abre la lección en Jellylang: lee al ritmo del video, toca cualquier palabra para ver su traducción y guárdala para repasarla.

FUNCIONES
• Elige entre las pistas de subtítulos del video (primero las manuales; las automáticas, marcadas).
• Importa en un curso que ya tengas o crea uno nuevo.
• Recuerda tu último idioma, curso y nivel.
• Volver a importar el mismo video actualiza la lección en lugar de duplicarla.

PRIVACIDAD
• Consulta el video cuando la abres y solo guarda en tu cuenta cuando pulsas Importar.
• Solo habla con YouTube y con los servidores de Jellylang. Sin analítica, anuncios ni servicios de terceros.
• Nunca guarda tu contraseña ni tu token de sesión.

Necesitas una cuenta gratuita de Jellylang: https://jellylang.com
Jellylang no está afiliada a YouTube ni a Google, ni cuenta con su respaldo.
```

### Imágenes (en `extension/store/`)

| Campo | Archivo |
|-------|---------|
| Icono de la tienda (128×128) | `store-icon-128.png` |
| Capturas (1280×800), ficha en inglés | `screenshot-1-en.png`, `screenshot-2-en.png` |
| Capturas (1280×800), ficha en español | `screenshot-1-es.png`, `screenshot-2-es.png` |
| Mosaico promocional pequeño (440×280) | `promo-small-440x280.png` |
| Marquesina (1400×560, opcional) | `promo-marquee-1400x560.png` |

Las capturas muestran el popup real de la extensión (con datos de ejemplo). Si quieres, añade una tercera captura real: la extensión abierta sobre un video de YouTube, o la lección ya importada en jellylang.com.

### Enlaces

- **Sitio web oficial:** `https://jellylang.com`
- **URL de asistencia:** `https://jellylang.com` (o `mailto:hey@jellylang.com`)

## 5. Prácticas de privacidad (Privacy practices)

### Finalidad única (Single purpose)

```
Import the YouTube video the user is watching, together with the subtitle track they choose, into their own Jellylang language-learning library.
```

### Justificación de permisos

**storage**
```
Stores the user's form preferences (last selected language, course and level, and whether to open the lesson after importing) so the import form is pre-filled next time. No personal data or credentials are stored.
```

**cookies**
```
Reads the jellylang_token session cookie that jellylang.com sets when the user signs in on the website. The cookie is HttpOnly, so the cookies API is the only way for the extension to reuse the user's existing Jellylang session instead of asking for their password. It is only read for jellylang.com, is sent only to Jellylang's own API, and is never stored by the extension.
```

**activeTab**
```
When the user clicks the extension icon on a YouTube video page, the popup needs to know that the active tab is a YouTube video (and its URL) to decide whether to show the import form. It is only used for the tab the user is on at the moment of the click; nothing is read from other tabs.
```

**Acceso al sitio youtube.com (content scripts)**
```
Content scripts on https://www.youtube.com/* read the current video's ID, title, author, duration, thumbnail and list of subtitle tracks, and download the subtitle track the user selects. The video details and track list are read when the user opens the extension popup; the chosen subtitle track is downloaded and sent to Jellylang only when the user clicks Import. Nothing is read from other websites.
```

**Permiso de host `https://jellylang.com/*`**
```
Jellylang's own website and API. The extension sends the selected video and subtitles to the user's account (POST /api/v1/imports), loads the user's languages and courses, and reads the session cookie described above.
```

### ¿Usas código remoto?

**No, no uso código remoto.** (Todo el JavaScript va dentro del paquete; `youtube/worker.js` se inyecta desde el propio paquete).

### Uso de datos

Marca solo estas casillas:

- [x] **Información de autenticación** — lee la cookie de sesión de jellylang.com.
- [x] **Contenido de sitios web** — el título, los datos y los subtítulos del video de YouTube que el usuario decide importar.

No marques el resto (información personal identificable, salud, financiera, comunicaciones personales, ubicación, historial web, actividad del usuario).

Y marca las tres certificaciones:

- [x] No vendo ni transfiero datos de usuario a terceros, salvo en los casos de uso aprobados.
- [x] No uso ni transfiero datos de usuario para fines no relacionados con la finalidad única de mi elemento.
- [x] No uso ni transfiero datos de usuario para determinar la solvencia crediticia ni para conceder préstamos.

**URL de la política de privacidad:** `https://jellylang.com/privacy`

## 6. Distribución

- **Visibilidad:** Público. (Si prefieres probar con unos pocos usuarios primero, «No listado»: la revisión es la misma).
- **Regiones:** todas.
- **Precio:** gratis.

## 7. Instrucciones para el revisor (Test instructions)

En la pestaña de envío hay un campo para el revisor. Rellénalo siempre: la extensión no hace nada sin una cuenta.

```
The extension requires a Jellylang account. Test account:
  Email:    <correo de la cuenta de prueba>
  Password: <contraseña>

Steps:
1. Go to https://jellylang.com/login and sign in with the account above.
2. Open a YouTube video with English subtitles, for example: <URL de un video con subtítulos en inglés>
3. Click the Jellylang Importer icon in the toolbar. The popup shows the video title, the language (English) and the subtitle track.
4. Click "Import". When it finishes, click "Open the lesson" to see the imported lesson on jellylang.com.

The extension only runs when the popup is opened (it reads the video details then, and sends the subtitles to Jellylang only on Import). It only communicates with youtube.com and jellylang.com.
```

Elige un video con subtítulos en el idioma que tiene configurado la cuenta de prueba y comprueba antes que se importa bien.

## 8. Enviar a revisión

Pulsa **Enviar para revisión**. Suele tardar entre unos días y un par de semanas. Si te la rechazan, el correo trae un código (por ejemplo «Purple Potassium» = permisos de más, «Yellow Zinc» = ficha incompleta o engañosa, «Blue Argon» = código remoto). Corrige lo que indique y vuelve a enviar.

## 9. Después de publicar

- La guía de la web ya enlaza a la ficha: https://chromewebstore.google.com/detail/jellylang-importer/lhjpgemflefkepdgclajfijpkmddkhpo (constante `STORE_URL` en `web/src/components/ExtensionGuide.tsx`).
- La extensión también se puede publicar en Microsoft Edge Add-ons con el mismo ZIP (https://partner.microsoft.com/dashboard/microsoftedge).
