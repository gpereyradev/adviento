# Nuestra historia, en 24 cartas

Calendario de adviento personal, del **1 al 24 de diciembre de 2026**. Cada cajita contiene una carta completa: recuerdos de antes de ser novios, fechas importantes, bromas, despedidas, disculpas y cosas que quieren hacer mejor.

La experiencia es de lectura: no contiene ilustraciones de regalo, fondos de pantalla, diplomas, stickers, cupones ni melodías generadas. El archivo de conversaciones y los apuntes de preparación no forman parte del repositorio.

## Desarrollo

Node.js 22 o superior. Sin dependencias de ejecución.

```sh
npm run dev
npm test
npm run build
```

`dist/` contiene el sitio final. Las rutas relativas funcionan bajo `/adviento/`. El workflow de GitHub Pages verifica y publica los cambios de `main`. Cada build identifica las hojas de estilo y los módulos con una misma revisión para que el navegador no mezcle archivos de una edición anterior.

## Contenido

Las 24 cartas están en `surprises.mjs`. Cada una tiene título, época, subtítulo, párrafos y posdata. Los textos son cartas nuevas, no una transcripción del archivo original ni respuestas atribuidas a otra persona.

`gifts.mjs` presenta las cartas y prepara su descarga como texto UTF-8. `app.js` controla la lectura, las favoritas, los cambios de carta y la entrada. `styles.css` contiene el diseño adaptable. Las tipografías Fredoka y Nunito se sirven localmente; sus licencias SIL Open Font License están en `assets/fonts/`.

## Fechas, entrada y progreso

Cada carta se desbloquea a las **00:00 de Perú (UTC−5)**. Las anteriores permanecen disponibles después de Navidad. La fecha se vuelve a comprobar al abrir desde el calendario, la navegación del lector o favoritas; el calendario se actualiza a medianoche y al volver a la pestaña.

La entrada pide la fecha de inicio de la relación y la valida contra un resumen SHA-256 en `auth.mjs`. Recuerda la entrada en la pestaña mediante `sessionStorage`. Es un detalle de una web estática: el repositorio es público y los textos están en el código; no es autenticación de servidor ni protección de información privada.

Cartas abiertas y favoritas usan almacenamiento local. Los datos no se envían a un servidor ni se sincronizan entre dispositivos. Esta edición tiene una clave nueva para que las aperturas de los regalos anteriores no marquen estas cartas como leídas. Si el almacenamiento está bloqueado, se puede seguir leyendo durante la sesión.

## Prueba

El build genera `dist/demo.html`, con las 24 fechas disponibles, sin pedir la fecha de entrada y con una franja de prueba visible. Usa almacenamiento separado; **Reiniciar prueba** no borra el progreso real. La demo es pública y contiene todas las cartas: compartir la dirección principal conserva el recorrido por fechas.

## Lectura y accesibilidad

Texto de 17–18 px con interlineado amplio, títulos redondeados, navegación por teclado y controles táctiles. El lector permite descargar cada carta `.txt`, guardar favoritas y pasar a cartas ya desbloqueadas. El cierre admite Escape y devuelve el foco. El movimiento de las cajitas respeta la preferencia de movimiento reducido. No se reproduce audio.
