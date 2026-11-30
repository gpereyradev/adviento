// 18 regalos digitales y 6 cupones. Detalles de canje en REGALOS.md.
export const recipient = "Mi amor";
export const sender = "Tu gordito";
export const intro = {
  "title": "Para mi amor",
  "paragraphs": [
    "Amor, quería hacerte algo mío para diciembre. Algo que pudieras abrir de a poquitos.",
    "Por eso te hice estas 24 cajitas. Hay cartitas, dibujitos, mensajes y unos cupones que me puedes pedir después.",
    "Espero que al abrirlas sientas que está tu gordito hablándote. Porque todo esto es para ti, mi vida.",
    "Te amo mucho. Muak."
  ]
};
export const surprises = [
  {
    "day": 1,
    "type": "chat",
    "title": "Amor, mira",
    "label": "Unos mensajitos para empezar",
    "paragraphs": [],
    "messages": [
      "Te hice un calendario, amorcito",
      "Sí, con 24 regalitos para ti",
      "Quería que tuvieras algo mío que abrir cada día de diciembre",
      "Espero que te guste, gordita",
      "Te amo muchoooo. Muak."
    ]
  },
  {
    "day": 2,
    "type": "art",
    "title": "Para mi gordita",
    "label": "Un ramito para guardar",
    "paragraphs": [
      "Amor, hoy te tocan florecitas. Te las dejo aquí con un beso de tu gordito."
    ],
    "image": {
      "src": "assets/gifts/ramito.svg",
      "alt": "Tulipanes rosados y rojos con envoltura azul cielo y dedicatoria a mi gordita",
      "name": "Flores-para-mi-gordita",
      "caption": "Te amo mucho. Muak."
    }
  },
  {
    "day": 3,
    "type": "dictionary",
    "title": "Tú sí me entiendes",
    "label": "Nuestro pequeño diccionario",
    "paragraphs": [
      "Hay cosas que contigo ya se dicen así."
    ],
    "entries": [
      [
        "Siamorcito",
        "Un sí, pero con todo el amorcito incluido."
      ],
      [
        "Muy pro",
        "Tú, cuando haces tus cositas y te quedan bonitas."
      ],
      [
        "Somos esos",
        "Veo algo, pienso en ti y ya quiero mandártelo."
      ],
      [
        "Muak",
        "Un besito. Y otro, por si acaso."
      ],
      [
        "Mi vida",
        "Tú. Así de fácil."
      ]
    ]
  },
  {
    "day": 4,
    "type": "coupon",
    "title": "Te debo una cartita",
    "label": "Un regalo pendiente de entregarte",
    "paragraphs": [
      "Amorcito, este vale por una carta escrita a mano. Larguita, de esas que puedes doblar y guardar.",
      "Me la pides cuando quieras, mi vida."
    ],
    "coupon": {
      "reward": "Una carta de tu gordito",
      "details": "Te escribo una carta a mano y te la entrego.",
      "icon": "envelope"
    }
  },
  {
    "day": 5,
    "type": "chat",
    "title": "Amorcito de mi vida",
    "label": "Un mensaje bien mío",
    "paragraphs": [],
    "messages": [
      "Amorcito de mi vida",
      "Y de mi corazón",
      "Y de todo mi amor",
      "Mi gordita bella pechocha hermocha",
      "Eso. Tenía que decírtelo.",
      "Te amo muchoooo"
    ]
  },
  {
    "day": 6,
    "type": "art",
    "title": "Azul cielo, obvio",
    "label": "Tu fondo de pantalla",
    "paragraphs": [
      "Ya sé cuál azul, amor. Este fondito es para ti."
    ],
    "image": {
      "src": "assets/gifts/fondo-flores.svg",
      "alt": "Fondo azul cielo con flores, un corazón y la palabra amorcito",
      "name": "Fondo-azul-cielo",
      "caption": "Azul cielo + florecitas + tú."
    }
  },
  {
    "day": 7,
    "type": "letter",
    "title": "Ven acá, mi vida",
    "label": "Para un día pesado",
    "paragraphs": [
      "Amor, no sé cómo te habrá ido hoy. Pero si estás cansada, o te pasó algo feo, ven acá un ratito.",
      "Cuéntame, gordita. Lo que pasó, lo que te dio cólera, lo que sea. Me gusta saber de ti, también cuando tu día sale mal.",
      "Ojalá pudiera darte un abrazo ahorita. Te dejo uno aquí mientras. Te amo mucho, mi vida."
    ]
  },
  {
    "day": 8,
    "type": "coupon",
    "title": "Uno a tu gusto",
    "label": "Un regalo pendiente de entregarte",
    "paragraphs": [
      "Amor, este vale por otro fondo, pero tú mandas. Me dices qué quieres que lleve y te lo hago para tu celular.",
      "Puede tener tu azul cielo, tus fotitos o lo que se te ocurra."
    ],
    "coupon": {
      "reward": "Un fondo hecho para ti",
      "details": "Tú eliges la idea y los colores; yo te preparo el fondo.",
      "icon": "star"
    }
  },
  {
    "day": 9,
    "type": "dedication",
    "title": "Esta te la sabes",
    "label": "HOME, para mi amor",
    "paragraphs": [
      "HOME va primero aquí también, amor. Como en la playlist que me hiciste.",
      "Sé que es de tus favoritas. Hoy te la dejo con una dedicatoria mía: te amo mucho, mi vida. Muak."
    ],
    "track": {
      "title": "HOME",
      "artist": "BTS",
      "url": "https://www.youtube.com/watch?v=2rcKpY-4QBI",
      "caption": "La presentación de HOME en The Tonight Show."
    }
  },
  {
    "day": 10,
    "type": "book",
    "title": "De esas cositas tuyas",
    "label": "Cuatro páginas para mi gordita",
    "paragraphs": [
      "Un librito chiquito, amor. Anda pasando las páginas."
    ],
    "pages": [
      {
        "title": "La camarita",
        "text": "Me dijiste que te encantaba tu camarita. Me dio mucha alegría saberlo, amor. Yo quería darte algo que te gustara así."
      },
      {
        "title": "Tus cartas",
        "text": "Cuando me preguntaste qué regalo tuyo me gustó más, puse la carta primero. Me encanta que me escribas, gordita. Por eso también quería dejarte palabras mías aquí."
      },
      {
        "title": "Muy pro",
        "text": "Tú dices que eres muy pro. Yo digo que demasiado pro. Y sí, te hice un diploma. Vas a tener que buscarlo en otra cajita."
      },
      {
        "title": "Somos esos",
        "text": "Me encanta cuando vemos cualquier tontería y decimos “somos esos”. Así que aquí va mi dedicatoria de libro: para mi gordita, de su gordito. Somos esos, amor."
      }
    ]
  },
  {
    "day": 11,
    "type": "chat",
    "title": "Bueno, amorcito…",
    "label": "Para antes de dormir",
    "paragraphs": [
      "Esta ábrela otra vez cuando te vayas a acostar, mi vida."
    ],
    "messages": [
      "Ya me voy a dormir, amorcito",
      "Descansa mucho, mi vida",
      "Te amo muchoooo",
      "Hasta más tardecito, amor",
      "Muak muak"
    ]
  },
  {
    "day": 12,
    "type": "coupon",
    "title": "Una playlist de tu gordito",
    "label": "Un regalo pendiente de entregarte",
    "paragraphs": [
      "Tú ya me hiciste una, amor. Ahora me toca a mí.",
      "Canjea este cupón y te preparo una playlist con canciones que te quiero dedicar. Con una notita mía en cada una."
    ],
    "coupon": {
      "reward": "Una playlist con dedicatorias",
      "details": "Te paso la playlist y te cuento por qué elegí cada canción.",
      "icon": "bird"
    }
  },
  {
    "day": 13,
    "type": "art",
    "title": "Demasiado pro",
    "label": "Tu diploma, gordita",
    "paragraphs": [
      "Lo prometido en el librito, amor. Para que quede por escrito."
    ],
    "image": {
      "src": "assets/gifts/diploma.svg",
      "alt": "Diploma a la gordita más pro, firmado por su gordito",
      "name": "Diploma-muy-pro",
      "caption": "Sí, amor. Demasiado pro."
    }
  },
  {
    "day": 14,
    "type": "art",
    "title": "Para la de la camarita",
    "label": "Un dibujito para ti",
    "paragraphs": [
      "Dijiste que te encantaba tu camarita, así que también tenía que aparecer por aquí. Te hice este dibujito, amor."
    ],
    "image": {
      "src": "assets/gifts/camarita.svg",
      "alt": "Cámara ilustrada azul cielo con un corazón en el lente y la frase muy pro",
      "name": "Mi-gordita-y-su-camarita",
      "caption": "La fotógrafa es muy pro."
    }
  },
  {
    "day": 15,
    "type": "art",
    "title": "Muak, para llevar",
    "label": "Un besito guardable",
    "paragraphs": [
      "Para cuando quieras un besito de tu gordito. Este lo puedes guardar, amor."
    ],
    "image": {
      "src": "assets/gifts/bolsillo.svg",
      "alt": "Postal rosa con la palabra Muak y una dedicatoria de tu gordito",
      "name": "Muak-para-mi-amor",
      "caption": "Uno no era suficiente. Muak muak."
    }
  },
  {
    "day": 16,
    "type": "coupon",
    "title": "Para que me escuches",
    "label": "Un regalo pendiente de entregarte",
    "paragraphs": [
      "Mi vida, este vale por un audio grabado solo para ti. De tu gordito hablándote bonito.",
      "Me lo pides y te lo mando para que puedas escucharlo cuando quieras."
    ],
    "coupon": {
      "reward": "Un audio de tu gordito",
      "details": "Te grabo una nota de voz nueva y te paso el archivo.",
      "icon": "bow"
    }
  },
  {
    "day": 17,
    "type": "chat",
    "title": "Me avisas, amor",
    "label": "De esos mensajes de todos los días",
    "paragraphs": [
      "A veces te lo digo así, en chiquito. Pero es porque me importa cómo estás, mi vida."
    ],
    "messages": [
      "Ya llegaste, amor?",
      "Me avisas cuando estés",
      "Ya comiste, gordita?",
      "Qué haces, amorcito",
      "Ven, cuéntame"
    ]
  },
  {
    "day": 18,
    "type": "jar",
    "title": "A ver, saca una",
    "label": "Doce notitas de tu gordito",
    "paragraphs": [
      "Te dejé doce, amor. Puedes sacar otra y otra."
    ],
    "notes": [
      "Te amo mucho, mi gordita bella.",
      "Mi vida, ven que te doy un beso. Muak.",
      "Siamorcito. Sí te amo muchoooo.",
      "Eres muy pro, amor. Demasiado pro.",
      "Vi algo bonito y quería mandártelo. Somos esos.",
      "Amor, qué ganas de darte un abrazo ahorita.",
      "Amorcito de mi vida y de mi corazón y de todo mi amor.",
      "Te mando dos besitos. Muak muak.",
      "Mi gordita hermocha. Eso, solo venía a decírtelo.",
      "Me gusta que me cuentes tus cositas, amor.",
      "Hasta más tardecito, mi vida. Te amo.",
      "Otro besito porque sí, gordita. Muak."
    ]
  },
  {
    "day": 19,
    "type": "art",
    "title": "Buenas noches, mi vida",
    "label": "Tu fondito de noche",
    "paragraphs": [
      "Te dejo otro fondo, amor. Este es para cuando quieras tu pantalla más oscurita."
    ],
    "image": {
      "src": "assets/gifts/cielo.svg",
      "alt": "Fondo azul noche con luna, estrellas y las palabras mi vida",
      "name": "Buenas-noches-mi-vida",
      "caption": "Descansa, amorcito. Te amo mucho."
    }
  },
  {
    "day": 20,
    "type": "coupon",
    "title": "Dime qué te dibujo",
    "label": "Un regalo pendiente de entregarte",
    "paragraphs": [
      "Amor, el dibujito de este cupón lo eliges tú. Me dices qué te gustaría y te lo preparo.",
      "Puede ser algo de tus cositas favoritas, un personaje o una idea tuya."
    ],
    "coupon": {
      "reward": "Un dibujo a tu gusto",
      "details": "Me cuentas tu idea y te entrego una ilustración digital.",
      "icon": "holly"
    }
  },
  {
    "day": 21,
    "type": "stickers",
    "title": "Para hablar en nosotros",
    "label": "Seis imágenes por separado",
    "paragraphs": [
      "Amor, te hice stickers con nuestras cositas. Guarda los que quieras y mándame un “siamorcito” cuando te provoque."
    ],
    "stickers": [
      {
        "src": "assets/gifts/sticker-pro.svg",
        "name": "Sticker-pro",
        "alt": "Muy pro",
        "caption": "Muy pro"
      },
      {
        "src": "assets/gifts/sticker-muak.svg",
        "name": "Sticker-muak",
        "alt": "Muak",
        "caption": "Muak"
      },
      {
        "src": "assets/gifts/sticker-si.svg",
        "name": "Sticker-si",
        "alt": "Siamorcito",
        "caption": "Siamorcito"
      },
      {
        "src": "assets/gifts/sticker-somos.svg",
        "name": "Sticker-somos",
        "alt": "Somos esos",
        "caption": "Somos esos"
      },
      {
        "src": "assets/gifts/sticker-camara.svg",
        "name": "Sticker-camara",
        "alt": "La camarita",
        "caption": "La camarita"
      },
      {
        "src": "assets/gifts/sticker-amor.svg",
        "name": "Sticker-amor",
        "alt": "Mi amor",
        "caption": "Mi amor"
      }
    ]
  },
  {
    "day": 22,
    "type": "letter",
    "title": "Amor, vengo a contarte",
    "label": "Una cartita sin tanta vuelta",
    "paragraphs": [
      "El chisme de hoy es que te amo mucho. Sí, otra vez.",
      "Me gusta cuando vienes a contarme algo y terminas mandándome un montón de mensajitos. Me gusta saber qué hiciste, qué viste y qué te dio risa.",
      "Quería hacerte un regalo que tuviera esas cositas nuestras. Por eso hay un “muy pro”, un “somos esos”, tu camarita, tu azul cielo y tantos muak por aquí.",
      "Ojalá te esté gustando, mi gordita. Yo lo hice con mucho amor para ti."
    ]
  },
  {
    "day": 23,
    "type": "art",
    "title": "Ya casi, mi vida",
    "label": "Tu estrellita de Navidad",
    "paragraphs": [
      "Falta una cajita, amorcito. Mientras, te dejo tu estrellita con un te amo de tu gordito."
    ],
    "image": {
      "src": "assets/gifts/estrella.svg",
      "alt": "Estrella dorada sobre papel azul cielo con la dedicatoria mi vida",
      "name": "Estrellita-para-mi-vida",
      "caption": "Te amo muchoooo."
    }
  },
  {
    "day": 24,
    "type": "coupon",
    "title": "Tu cremita, amor",
    "label": "Un regalo pendiente de entregarte",
    "paragraphs": [
      "Amor, te guardé este para el final.",
      "Este cupón vale por tu cremita. Me dices bien cuál quieres y la presentación para comprarte la correcta.",
      "Feliz Navidad, mi vida. Espero que te hayan gustado tus regalitos. Te amo muchoooo."
    ],
    "coupon": {
      "reward": "Tu cremita",
      "details": "Me muestras el producto exacto que quieres y coordinamos la entrega.",
      "icon": "bow"
    }
  }
];
