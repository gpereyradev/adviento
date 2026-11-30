# Regalos digitales y cupones de Lu

El calendario contiene **18 regalos digitales completos y 6 cupones canjeables**. Los pequeños paquetes físicos anteriores se sustituyeron por estos cupones.

## Los seis cupones

| Día | Lo que podrá canjear | Qué tiene que preparar Guillermo al canjearlo |
|---|---|---|
| 4 | Una carta personalizada | Escribir una carta nueva a mano para Lu. |
| 8 | Un fondo de pantalla a medida | Diseñar la imagen con el estilo y colores que ella elija. |
| 12 | Una playlist con dedicatorias | Elegir canciones para ella y escribir una dedicatoria breve para cada una. |
| 16 | Una nota de voz personalizada | Grabar un mensaje nuevo con su propia voz y entregarle el archivo. |
| 20 | Una ilustración personalizada | Preparar una ilustración según su idea y enviársela como imagen. |
| 24 | Una cremita | Acordar el producto y la presentación antes de comprarlo. |

El producto del cupón 24 se elige al canjearlo: ella confirma el nombre y la presentación antes de comprarlo.

## Los otros 18 días

| Día | Regalo digital listo al abrir |
|---|---|
| 1 | Mensajitos de bienvenida de su gordito. |
| 2 | Ramito con envoltura azul cielo. |
| 3 | Diccionario: siamorcito, muy pro, somos esos, muak y mi vida. |
| 5 | Una dedicatoria en mensajitos. |
| 6 | Fondo azul cielo con flores. |
| 7 | Carta para un día pesado. |
| 9 | HOME de BTS, con dedicatoria y enlace a la presentación. |
| 10 | Librito de cuatro páginas. |
| 11 | Mensajitos de buenas noches. |
| 13 | Diploma de “muy pro”. |
| 14 | Ilustración de una camarita. |
| 15 | Postal “Muak, para llevar”. |
| 17 | Mensajes de cariño cotidiano. |
| 18 | Frasquito con doce notitas. |
| 19 | Fondo azul noche “mi vida”. |
| 21 | Seis stickers PNG individuales con transparencia. |
| 22 | Carta “Amor, vengo a contarte”. |
| 23 | Estrellita con dedicatoria. |

Las ilustraciones y los stickers se generan con `python scripts/create-gift-art.py`. No dependen de imágenes externas. La canción se abre en YouTube; no se incluye una copia de su audio ni de su letra. Los stickers se descargan como imágenes; no se instalan automáticamente en WhatsApp.

## Cómo funciona el canje

1. Lu abre su casilla cuando llega la fecha.
2. El cupón muestra su regalo y un código, como `LU-2026-04`.
3. Puede copiarlo o guardar el cupón como PNG para mostrárselo a Guillermo.
4. Al pulsar **Canjear cupón**, aparece una confirmación.
5. **Confirmar canje** lo marca como canjeado y conserva la fecha en ese navegador. No vuelve a ofrecer el botón de canje.
6. Guillermo recibe el código cuando Lu se lo muestra y prepara o entrega el regalo acordado.

La web no manda WhatsApp, correos ni notificaciones. El registro es local: no se sincroniza entre dispositivos ni sirve como control antifraude de una tienda. El cupón es un detalle personal y su cumplimiento queda entre ustedes. Borrar datos del navegador también borra el registro local de canjes.

## Cómo probar las cajitas

Abrir **`demo.html`** en el sitio publicado. Esa página entra directamente al calendario, abre las 24 fechas y permite probar la animación, los regalos y los cupones.

- La franja superior dice **Vista de prueba**.
- Sus códigos empiezan con `DEMO-`, no con `LU-`.
- Progreso, favoritos y canjes usan claves de almacenamiento distintas al calendario real.
- **Reiniciar prueba** borra únicamente la información de la demo.
- El calendario normal sigue en `index.html`, con la entrada por fecha de relación y las fechas reales de diciembre.

La demo es una página pública de demostración y muestra las sorpresas completas; comparte con Lu la dirección principal si quieres conservarlas hasta sus fechas.
