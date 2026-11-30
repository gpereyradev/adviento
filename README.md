# Diciembre, contigo

Calendario de adviento para Lu, de Guillermo. 24 sobres del **1 al 24 de diciembre de 2026**, con cartas, vales y planes. Diseño responsive, ilustración original, favoritos, progreso local y sonido opcional (apagado por defecto). Sin dependencias de ejecución ni servicios externos.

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

Editar **`surprises.mjs`** para cambiar las 24 sorpresas y la carta inicial. Los textos iniciales son propuestas escritas para este regalo; conviene revisarlos para que representen lo que quieres decir y los planes que quieras ofrecer. Los tipos son `letter`, `coupon` y `plan`.

- `paragraphs`: párrafos de la carta.
- `coupon` y `footnote`: contenido del vale.
- `activity`: propuesta del plan.
- `styles.css`: paleta y diseño.
- `assets/december.svg`: ilustración original del regalo.
- `calendar.mjs`: año, fechas, zona horaria y persistencia.

## Fechas y almacenamiento

Los sobres se desbloquean a las **00:00 de Perú (UTC−5)**. Antes del 1 de diciembre se ve la portada con cuenta regresiva; no se puede abrir ninguna sorpresa. Los días anteriores siguen disponibles, también después de Navidad. La página comprueba la fecha al abrir cualquier sobre y se actualiza al pasar la medianoche o volver a la pestaña.

Progreso y favoritos se guardan únicamente en el navegador de cada dispositivo. Si se borran los datos del sitio o se usa otro navegador, no se conserva el progreso. Si el navegador bloquea almacenamiento, el calendario sigue funcionando durante la sesión.

Es un regalo estático: el bloqueo usa el reloj del dispositivo y los textos se incluyen en el código. No es un mecanismo de secreto o seguridad; quien inspeccione el código o cambie el reloj puede adelantarse. Para ocultar realmente el contenido futuro hace falta un servidor que lo entregue según una fecha confiable. El repositorio es público; no añadas información privada ni fotos sensibles.

## Accesibilidad

Navegación por teclado, foco visible, diálogos nativos con cierre por Escape, respeto a movimiento reducido, controles con nombres accesibles, sonido voluntario y diseño para celular. La ilustración y las tipografías se sirven localmente. Fuentes: Young Serif y Source Serif 4, bajo SIL Open Font License; licencias en `assets/fonts/`.
