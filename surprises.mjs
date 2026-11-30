// 18 regalos digitales y 6 cupones. Detalles de canje en REGALOS.md.
export const recipient = "Lu";
export const sender = "Guillermo";
export const intro = {
  "title": "Ola ola, Lu",
  "paragraphs": [
    "Te preparé un diciembre de pequeños regalos. Algunos viven aquí: cartas, dibujos y cosas que puedes guardar. Otros son cupones para pedir un detalle hecho especialmente para ti.",
    "Cada día se abre una casilla distinta. Los cupones tienen su código y puedes guardarlos para canjearlos con Guillermo.",
    "Ojalá encuentres aquí algo que te guste volver a leer, escuchar o llevar contigo.",
    "Lo hice pensando en ti."
  ]
};
export const surprises = [
  {
    "day": 1,
    "type": "letter",
    "title": "Esto es para ti",
    "label": "Una carta para empezar",
    "paragraphs": [
      "Ola ola, Lu. Quería darte algo que durara un poquito más que un mensaje.",
      "Por eso hice este calendario. Cada número es un detalle que preparé pensando en ti. Puedes leerlo, guardarlo o volver otro día; no tienes que responder nada para recibirlo.",
      "Me gusta que estés en mi vida. Y quería que diciembre empezara recordándotelo."
    ]
  },
  {
    "day": 2,
    "type": "art",
    "title": "Tus primeras flores",
    "label": "Un ramito digital",
    "paragraphs": [
      "Hoy te regalo estas flores. De las que puedes guardar y que no se marchitan."
    ],
    "image": {
      "src": "assets/gifts/ramito.svg",
      "alt": "Siete tulipanes rosados y rojos envueltos en papel, dedicados a Lu",
      "name": "Un-ramito-para-Lu",
      "caption": "Un ramito hecho para ti."
    }
  },
  {
    "day": 3,
    "type": "acrostic",
    "title": "Tu nombre, despacito",
    "label": "Un acróstico para Luisa",
    "paragraphs": [
      "Cinco letras. Una pequeña dedicatoria en cada una."
    ],
    "lines": [
      [
        "L",
        "Lo bonito de mis días también tiene tu nombre."
      ],
      [
        "U",
        "Un mensaje tuyo y ya tengo ganas de contarte algo."
      ],
      [
        "I",
        "Incluso en un día normal, me hace ilusión saber de ti."
      ],
      [
        "S",
        "Si pienso en alguien a quien abrazar, apareces tú."
      ],
      [
        "A",
        "Así, sin una gran explicación: te quiero, Lu."
      ]
    ]
  },
  {
    "day": 4,
    "type": "coupon",
    "title": "Una carta solo para ti",
    "label": "Un cupón para canjear",
    "paragraphs": [
      "Este cupón vale por una carta nueva, escrita a mano para ti. Una que puedas guardar entre tus cosas.",
      "La dedicatoria será tuya, hecha especialmente al canjearla."
    ],
    "coupon": {
      "reward": "Una carta personalizada",
      "details": "Una carta manuscrita de Guillermo, preparada para Lu.",
      "icon": "envelope"
    }
  },
  {
    "day": 5,
    "type": "poem",
    "title": "Un poema chiquito",
    "label": "Versos escritos para ti",
    "paragraphs": [
      "El detalle de hoy está hecho de palabras."
    ],
    "verses": [
      "No te traje una gran historia,",
      "ni una frase de película.",
      "Te traje este pequeño lugar",
      "donde siempre hay algo para ti.",
      "",
      "Un número, una carta,",
      "un diciembre por abrir.",
      "Y en medio de tantas cosas,",
      "mis ganas de hacerte sonreír."
    ]
  },
  {
    "day": 6,
    "type": "art",
    "title": "Flores en tu pantalla",
    "label": "Un fondo para tu celular",
    "paragraphs": [
      "Te hice un fondo de pantalla con flores y tu nombre. Es tuyo: puedes guardarlo y usarlo cuando quieras."
    ],
    "image": {
      "src": "assets/gifts/fondo-flores.svg",
      "alt": "Fondo vertical verde con tulipanes y la dedicatoria para Lu",
      "name": "Fondo-flores-para-Lu",
      "caption": "Formato vertical para tu celular."
    }
  },
  {
    "day": 7,
    "type": "letter",
    "title": "Si hoy fue un día feo",
    "label": "Una carta para acompañarte",
    "paragraphs": [
      "Lu, si hoy se te hizo pesado el día, este es mi pequeño abrazo por escrito.",
      "Ojalá pudiera quitarte las partes feas. Mientras tanto, quiero recordarte que puedes tener un mal día y seguir siendo alguien a quien quiero muchísimo.",
      "Aquí no tienes que estar de buen humor ni encontrar qué decir. Esta cartita también es para cuando solo quieres sentirte acompañada."
    ]
  },
  {
    "day": 8,
    "type": "coupon",
    "title": "Tu fondo, a tu gusto",
    "label": "Un cupón para canjear",
    "paragraphs": [
      "Este cupón vale por un fondo de pantalla hecho a tu gusto: tus colores y el estilo que más te guste.",
      "Un detalle diseñado especialmente para tu celular."
    ],
    "coupon": {
      "reward": "Un fondo de pantalla a medida",
      "details": "Lu elige los colores y el estilo; Guillermo prepara la imagen.",
      "icon": "star"
    }
  },
  {
    "day": 9,
    "type": "music",
    "title": "Tu cajita musical",
    "label": "Una melodía original",
    "paragraphs": [
      "Te guardé una pequeña melodía de cajita musical. No necesitas buscar una canción ni mandarme nada: este detalle ya está aquí, listo para ti."
    ],
    "music": {
      "title": "Un diciembre para Lu",
      "caption": "Una melodía instrumental breve, creada para este regalo."
    }
  },
  {
    "day": 10,
    "type": "book",
    "title": "Un librito para Lu",
    "label": "Cuatro páginas para ti",
    "paragraphs": [
      "Un libro muy pequeño. Lo justo para llevarte unas palabras bonitas."
    ],
    "pages": [
      {
        "title": "Me haces ilusión",
        "text": "Me gusta ver tu nombre en mis mensajes. A veces no hay ninguna noticia enorme; solo eres tú contándome algo, y eso ya me interesa."
      },
      {
        "title": "Me gusta tu sonrisa",
        "text": "No sé cuántas veces te lo digo. Hoy te lo dejo escrito para que puedas encontrarlo otra vez: me gusta mucho verte sonreír."
      },
      {
        "title": "Tienes un lugar aquí",
        "text": "En las cosas que me dan ganas de contarte. En las canciones que te dedicaría. En esos ratitos en los que me descubro pensando en ti."
      },
      {
        "title": "La última página",
        "text": "Si este librito tuviera una dedicatoria al principio, diría lo mismo que al final: para Lu, con mucho cariño. De Guillermo."
      }
    ]
  },
  {
    "day": 11,
    "type": "letter",
    "title": "Una carta de buenas noches",
    "label": "Para antes de dormir",
    "paragraphs": [
      "Si abriste esto de día, puedes guardarlo para la noche. El regalo no se vence.",
      "Buenas noches, Lu. Ojalá hoy puedas acomodarte rico, soltar un poco el día y dormir tranquila.",
      "Te dejo un beso en esta cartita. De esos que no hacen ruido, para no despertarte."
    ]
  },
  {
    "day": 12,
    "type": "coupon",
    "title": "Canciones dedicadas a ti",
    "label": "Un cupón para canjear",
    "paragraphs": [
      "Te regalo una playlist elegida para ti, con una pequeña dedicatoria para cada canción.",
      "Puedes canjearla cuando te provoque tener algo bonito para escuchar."
    ],
    "coupon": {
      "reward": "Una playlist con dedicatorias",
      "details": "Una selección de canciones hecha por Guillermo para Lu.",
      "icon": "bird"
    }
  },
  {
    "day": 13,
    "type": "art",
    "title": "Queda oficialmente escrito",
    "label": "Un diploma muy nuestro",
    "paragraphs": [
      "Este reconocimiento no sirve para conseguir trabajo. Pero sí deja clara una cosa: eres mi persona favorita."
    ],
    "image": {
      "src": "assets/gifts/diploma.svg",
      "alt": "Diploma de persona favorita de Guillermo otorgado a Lu",
      "name": "Diploma-de-mi-persona-favorita",
      "caption": "Firmado por Guillermo, con muchísimo cariño."
    }
  },
  {
    "day": 14,
    "type": "art",
    "title": "Una mariposa para ti",
    "label": "Una ilustración dedicada",
    "paragraphs": [
      "Te regalo una mariposa de papel, convertida en dibujo. Una cosita bonita que puedes guardar sin tener que encontrarle una explicación."
    ],
    "image": {
      "src": "assets/gifts/mariposa.svg",
      "alt": "Mariposa rosada sobre una tarjeta verde con una dedicatoria a Lu",
      "name": "Una-mariposa-para-Lu",
      "caption": "Para alegrarte un rincón del día."
    }
  },
  {
    "day": 15,
    "type": "art",
    "title": "Una cartita de bolsillo",
    "label": "Un mensaje para llevar",
    "paragraphs": [
      "Te hice una tarjeta pequeña para que puedas guardar estas palabras y encontrarlas cuando te provoque."
    ],
    "image": {
      "src": "assets/gifts/bolsillo.svg",
      "alt": "Tarjeta con el mensaje: Me gusta tenerte en mi vida, Lu",
      "name": "Cartita-de-bolsillo-para-Lu",
      "caption": "Una frase sencilla. Y muy en serio."
    }
  },
  {
    "day": 16,
    "type": "coupon",
    "title": "Mi voz, para guardar",
    "label": "Un cupón para canjear",
    "paragraphs": [
      "Este cupón vale por una nota de voz grabada para ti. Con tu nombre, mis palabras y un mensaje que puedas volver a escuchar.",
      "Será una grabación nueva, hecha cuando la canjees."
    ],
    "coupon": {
      "reward": "Una nota de voz personalizada",
      "details": "Guillermo grabará y te entregará el audio al canjear este cupón.",
      "icon": "bow"
    }
  },
  {
    "day": 17,
    "type": "art",
    "title": "Tu jardín de diciembre",
    "label": "Una postal ilustrada",
    "paragraphs": [
      "Hoy te regalo un jardín chiquito. Con flores de colores y una dedicatoria que no necesita que sea primavera."
    ],
    "image": {
      "src": "assets/gifts/jardin.svg",
      "alt": "Jardín ilustrado de flores de colores bajo un cielo claro, dedicado a Lu",
      "name": "Jardin-de-diciembre-para-Lu",
      "caption": "Un poquito de color, solo para ti."
    }
  },
  {
    "day": 18,
    "type": "jar",
    "title": "Un frasquito de notitas",
    "label": "Doce mensajes para ti",
    "paragraphs": [
      "Te dejé doce pequeñas notas dentro de este frasquito. Puedes leerlas todas o volver a sacar una cuando quieras."
    ],
    "notes": [
      "Me gusta que estés en mi vida.",
      "Tu sonrisa merece su propio regalo.",
      "Hoy también me hace ilusión saber de ti.",
      "Hay un abrazo mío guardado en estas palabras.",
      "No necesitas una ocasión especial para recibir cariño.",
      "Esta nota no pide respuesta. Solo quiere hacerte sonreír.",
      "Entre tantas cosas del día, también pienso en ti.",
      "Ojalá hoy te pase algo bonito.",
      "Aquí tienes una prueba escrita: te quiero mucho.",
      "Puedes volver a esta notita las veces que quieras.",
      "Me alegra haberte conocido, Lu.",
      "La última nota dice lo mismo que todas: este detalle es para ti."
    ]
  },
  {
    "day": 19,
    "type": "art",
    "title": "Un cielo con tu nombre",
    "label": "Otro fondo para tu celular",
    "paragraphs": [
      "Hoy te regalo un cielo dibujado con tu nombre. No es un mapa de estrellas reales; es una pequeña noche inventada para ti."
    ],
    "image": {
      "src": "assets/gifts/cielo.svg",
      "alt": "Fondo nocturno con luna, estrellas y el nombre Lu",
      "name": "Un-cielo-para-Lu",
      "caption": "Una noche tranquila para llevar en tu pantalla."
    }
  },
  {
    "day": 20,
    "type": "coupon",
    "title": "Un dibujo con tu sello",
    "label": "Un cupón para canjear",
    "paragraphs": [
      "Te regalo una ilustración personalizada. Puedes elegir el estilo, los colores o algo que te gustaría que aparezca.",
      "Un dibujito preparado para ti y que puedas guardar como imagen."
    ],
    "coupon": {
      "reward": "Una ilustración personalizada",
      "details": "Lu elige la idea y Guillermo prepara su ilustración digital.",
      "icon": "holly"
    }
  },
  {
    "day": 21,
    "type": "art",
    "title": "Tus pequeños stickers",
    "label": "Una lámina para guardar",
    "paragraphs": [
      "Te hice una lámina de dibujitos: una flor, un sobre, una mariposa y otros detalles. Puedes guardarla como imagen; también queda bonita impresa."
    ],
    "image": {
      "src": "assets/gifts/stickers.svg",
      "alt": "Seis stickers ilustrados para Lu: flores, corazón, sobre, mariposa, estrella y lazo",
      "name": "Stickers-para-Lu",
      "caption": "Una pequeña colección hecha para ti."
    }
  },
  {
    "day": 22,
    "type": "story",
    "title": "La chica y el sobre rojo",
    "label": "Un cuento inventado para ti",
    "paragraphs": [
      "Una chica llamada Lu encontró un sobre rojo en una banca. Por fuera solo decía su nombre, con una letra un poco chueca.",
      "Lo abrió esperando una carta enorme. Dentro había una hoja pequeña: «Hoy vi algo bonito y pensé que te gustaría tenerlo». Debajo, alguien había dibujado una flor.",
      "Lu volteó la hoja. Detrás había otra frase: «No sabía envolver un rato de alegría, así que empecé por esto».",
      "En una esquina, casi escondida, estaba la firma de Guillermo. La chica dobló la hoja con cuidado y se la guardó. A veces un regalo pequeño encuentra un lugar grande."
    ]
  },
  {
    "day": 23,
    "type": "art",
    "title": "Tu estrella de Navidad",
    "label": "Un adorno dedicado",
    "paragraphs": [
      "Te regalo esta estrella con tu nombre. Puedes guardarla como imagen o conservar su versión en papel si algún día te provoca imprimirla."
    ],
    "image": {
      "src": "assets/gifts/estrella.svg",
      "alt": "Estrella navideña dorada con el nombre Lu y una cinta verde",
      "name": "Estrella-de-Navidad-para-Lu",
      "caption": "Un adorno de Navidad que lleva tu nombre."
    }
  },
  {
    "day": 24,
    "type": "coupon",
    "title": "Un regalo para cuidarte",
    "label": "Un cupón para canjear",
    "paragraphs": [
      "Para cerrar este calendario, te regalo un cupón por tu cremita.",
      "Antes de comprarla, elegimos bien el producto y la presentación que quieres. Este detalle queda guardado para ti.",
      "Feliz Navidad, mi Lu. Te quiero mucho."
    ],
    "coupon": {
      "reward": "Una cremita para ti",
      "details": "Cupón por un producto de cuidado personal. El producto exacto se acuerda con Guillermo al canjearlo.",
      "icon": "bow"
    }
  }
];
