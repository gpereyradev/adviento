# Diciembre, contigo

Calendario de adviento para Lu, de Guillermo. 24 sobres del **1 al 24 de diciembre de 2026**, con 18 regalos digitales completos y 6 cupones canjeables. Diseño con 24 casillas de tamaños variados, entrada con la fecha de la relación, favoritos, progreso local y sonido opcional (apagado por defecto). Sin dependencias de ejecución ni servicios externos.

## Usar

Requiere Node.js 22 o superior.

```sh
npm run dev
npm test
npm run build
```

El servidor local escucha en `http://localhost:3000`. `dist/` contiene la web final y se puede subir directamente a cualquier hosting estático. Todas las rutas son relativas, compatibles con `/adviento/` en GitHub Pages.

## Publicación

El workflow `.github/workflows/pages.yml` verifica y publica cada cambio en `main`. En el repositorio, activar **Settings → Pages → Source → GitHub Actions**. El enlace esperado es `https://gpereyradev.github.io/adviento/`. También se puede importar este repositorio en Vercel: comando de build `npm run build`, carpeta de salida `dist`, sin instalación de dependencias.

## Personalizar los detalles

Editar **`surprises.mjs`** para cambiar las 24 sorpresas y la carta inicial. Los textos iniciales son propuestas escritas para este regalo; conviene revisarlos para que representen lo que quieres decir y los regalos que vas a cumplir al canjear los cupones. La distribución y el presupuesto están en `REGALOS.md`.

- `paragraphs`: párrafos de la carta.
- `coupon`: regalo canjeable que Guillermo prepara o entrega al mostrarle el código.
- `coupons.mjs`: validación y registro local de canjes.
- `experience.mjs`: separación de fechas y almacenamiento entre calendario real y demo.
- `image`: ilustración que puede guardar como PNG.
- `verses`, `lines`, `pages` y `notes`: poema, acróstico, librito y frasco de mensajes.
- `gifts.mjs`: presentación e interacciones de los regalos.
- `music.mjs`: melodía original y exportación WAV.
- `assets/gifts/`: diez ilustraciones originales, sin dependencias externas.
- `styles.css`: paleta y diseño.
- `assets/december.svg`: ilustración original del regalo.
- `calendar.mjs`: año, fechas, zona horaria y persistencia.

## Fechas y almacenamiento

Los sobres se desbloquean a las **00:00 de Perú (UTC−5)**. Antes del 1 de diciembre se ve la portada con cuenta regresiva; no se puede abrir ninguna sorpresa. Los días anteriores siguen disponibles, también después de Navidad. La página comprueba la fecha al abrir cualquier sobre y se actualiza al pasar la medianoche o volver a la pestaña.

Progreso y favoritos se guardan únicamente en el navegador de cada dispositivo. Si se borran los datos del sitio o se usa otro navegador, no se conserva el progreso. Si el navegador bloquea almacenamiento, el calendario sigue funcionando durante la sesión.

Es un regalo estático: el bloqueo usa el reloj del dispositivo y los textos se incluyen en el código. No es un mecanismo de secreto o seguridad; quien inspeccione el código o cambie el reloj puede adelantarse. Para ocultar realmente el contenido futuro hace falta un servidor que lo entregue según una fecha confiable. El repositorio es público; no añadas información privada ni fotos sensibles.

## Accesibilidad

Navegación por teclado, foco visible, diálogos nativos con cierre por Escape, respeto a movimiento reducido, controles con nombres accesibles, sonido voluntario y diseño para celular. La ilustración y las tipografías se sirven localmente. Fuentes: Young Serif y Source Serif 4, bajo SIL Open Font License; licencias en `assets/fonts/`.

## Entrada con nuestra fecha

La pantalla inicial pide día, mes y año de inicio de la relación. La fecha se valida localmente contra un resumen SHA-256 en `auth.mjs` y no aparece como pista en la interfaz. Al acertar, se recuerda el acceso solo en la pestaña actual con `sessionStorage`; el botón de salida vuelve a cerrar el calendario y conserva los favoritos y el progreso. Si se bloquea el almacenamiento, el acceso funciona igualmente durante la visita. El contenido de las sorpresas se carga después de entrar.

La entrada es un detalle personal para un sitio estático, no autenticación de servidor: el código y los archivos del repositorio siguen siendo accesibles públicamente. No protege información privada.

## Regalos, cupones y descargas

Los días 4, 8, 12, 16, 20 y 24 contienen cupones por una carta, fondo de pantalla, playlist, nota de voz, ilustración y una crema de cuidado personal, respectivamente. El resto de regalos se recibe directamente al abrir. La preparación de los canjes está explicada en `REGALOS.md`. Los códigos se pueden copiar o guardar como PNG. El canje exige confirmación, registra la fecha en `localStorage` y no vuelve a ofrecer el botón una vez canjeado. No envía mensajes ni sincroniza canjes entre dispositivos.

Las imágenes SVG se convierten en PNG en el navegador al pulsar el botón. La melodía WAV se genera localmente y suena solo al solicitarlo; se detiene al cerrar o abandonar la pestaña.

## Vista de prueba

`npm run build` genera `dist/demo.html` junto al sitio normal. La demo abre todas las fechas, omite la entrada por aniversario, lleva una franja visible y utiliza claves separadas para progreso, favoritos y canjes. Sus códigos llevan el prefijo `DEMO`. Reiniciar la prueba no afecta el calendario real. La dirección principal conserva la entrada y el desbloqueo a medianoche de Perú. La demo es pública y muestra todas las sorpresas.

Los regalos incluyen cartas con apodos, un diccionario de expresiones, un librito, una dedicatoria de HOME, fondos azul cielo y noche, ilustraciones y seis stickers transparentes descargables por separado. El contenido y el reparto completo están en [REGALOS.md](REGALOS.md).
