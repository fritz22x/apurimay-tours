export type TourFaq = {
  question: string;
  answer: string;
};

export type TourMode = {
  name: string;

  summary: string;
  includes: string[];
  excludes: string[];
};

export type Tour = {
  slug: string;
  /** Título para Google, sin la marca. Máximo 43 caracteres. */
  seoTitle: string;
  /** Descripción para Google. Máximo 155 caracteres. */
  seoDescription: string;
  /** Descripción de cada foto, en el mismo orden que images. */
  imageAlts: string[];
  title: string;
  duration: string;
  location: string;


  experienceType?: string;
  shortDescription: string;
  heroDescription: string;
  description: string;
  includes: string[];
  notIncluded: string[];
  highlights: string[];
  itinerary: string[];
  recommendations: string[];
  bestSeason: string;
  departurePoint: string;
  observations?: string[];
  modes?: TourMode[];
  images: string[];
  whatsappText: string;
  faq: TourFaq[];
};

export const tours: Tour[] = [
  {
    slug: "casa-pitufos-bosque-piedras-pumachaca-chicha-ccasa",
    seoTitle: "Full Day Pampachiri y Casa de los Pitufos",
    seoDescription:
      "Full day a Pampachiri desde Abancay: Casa de los Pitufos, Bosque de Piedras, Catarata Pumachaca y Chicha Ccasa. Reserva por WhatsApp.",
    imageAlts: [
      "Viajeros junto al letrero de la Casa de los Pitufos en Pampachiri, Apurímac",
      "Formaciones cónicas del Bosque de Piedras de Pampachiri",
      "Catarata Pumachaca entre rocas en Pampachiri",
      "Muros y andenes de piedra de Chicha Ccasa",
    ],
    title:
      "Full Day Casa de los Pitufos, Bosque de Piedras, Catarata Pumachaca y Chicha Ccasa",
    duration: "Full day",
    location: "Abancay y Pampachiri, Apurímac",


    experienceType: "Naturaleza, aventura ligera, fotografía y cultura local",
    shortDescription:
      "Vive un full day desde Abancay hacia Pampachiri y descubre la Casa de los Pitufos, el Bosque de Piedras, la Catarata Pumachaca y Chicha Ccasa en una sola experiencia.",
    heroDescription:
      "Una experiencia ideal para fotografía, naturaleza, aventura ligera y cultura local en uno de los paisajes más singulares de Apurímac.",
    description:
      "Descubre una de las rutas más sorprendentes de Apurímac en un full day desde Abancay hacia Pampachiri. Durante esta experiencia visitarás la Casa de los Pitufos, el Bosque de Piedras, la Catarata Pumachaca y Chicha Ccasa, combinando naturaleza, aventura ligera, fotografía y cultura local en un solo recorrido. El Bosque de Piedras destaca por sus formaciones rocosas de formas cónicas y piramidales, la Casa de los Pitufos aporta un escenario pintoresco para fotos, y la Catarata Pumachaca suma una caminata corta rodeada de paisaje rural. Chicha Ccasa completa la experiencia con un componente cultural que conecta mejor con la identidad local de la zona.",
    includes: [
      "Movilidad ida y vuelta desde Abancay según la modalidad elegida",
      "Paradas principales del recorrido",
      "Acompañamiento según la modalidad elegida",
      "Tiempo para fotografía en los atractivos principales",
    ],
    notIncluded: [
      "Alimentación salvo coordinación previa",
      "Entradas en modalidades básica, privada estándar y privada desde 4 personas",
      "Gastos personales",
    ],
    highlights: [
      "Recorrido full day por una de las rutas más fotográficas y diferentes de Apurímac",
      "Visita a la Casa de los Pitufos, Bosque de Piedras, Catarata Pumachaca y Chicha Ccasa",
      "Experiencia ideal para fotografía, naturaleza, aventura ligera y cultura local",
      "Opciones flexibles: tour compartido, privado estándar, completo con guía o experiencia personalizada",
      "Ruta recomendada para viajeros que buscan lugares poco masivos y paisajes singulares",
    ],
    itinerary: [
      "Salida desde Abancay entre 5:00 a. m. y 6:00 a. m.",
      "Desayuno en el pueblo de Santa Rosa",
      "Visita a la Casa de los Pitufos",
      "Visita al Bosque de Piedras de Pampachiri",
      "Almuerzo en el pueblo de Pampachiri",
      "Visita a la Catarata Pumachaca con caminata aproximada de 15 minutos de ida y 20 a 25 minutos de retorno",
      "Retorno hacia Abancay con salida aproximada desde Pampachiri a las 3:00 p. m.",
    ],
    recommendations: [
      "Llevar ropa cómoda y zapatillas",
      "Llevar casaca ligera, gorra o sombrero y bloqueador solar",
      "Llevar agua durante el recorrido",
      "Tener celular o cámara con batería suficiente",
    ],
    bestSeason:
      "Puede realizarse durante gran parte del año, pero conviene considerar que en temporada de lluvia algunos tramos pueden presentar barro, humedad o cambios en el acceso.",
    departurePoint:
      "Salida desde Abancay. El horario recomendado es entre 5:00 a. m. y 6:00 a. m., con retorno aproximado entre 6:00 p. m. y 7:00 p. m.",
    observations: [
      "El horario puede variar según el clima, el estado de la carretera, el ritmo del grupo y el tiempo utilizado en cada atractivo.",
      "La salida temprana es importante para aprovechar mejor el día y realizar el recorrido completo con calma.",
      "La caminata a la Catarata Pumachaca requiere condición física básica y calzado cómodo.",
      "Hay paradas opcionales para compra de agua, snacks o uso de servicios higiénicos.",
      "Se pueden coordinar paradas adicionales con el conductor siempre que no afecten el horario general del tour.",
    ],
    modes: [
      {
        name: "Tour básico compartido",

        summary: "Salida confirmada con mínimo 6 pasajeros.",
        includes: [
          "Movilidad compartida ida y vuelta desde Abancay",
          "Conductor orientador",
          "Paradas principales del recorrido",
        ],
        excludes: [
          "Entradas",
          "Alimentación",
          "Gastos personales",
          "Guía especializado",
        ],
      },
      {
        name: "Tour privado estándar",

        summary: "Para 1 a 3 personas.",
        includes: [
          "Movilidad privada ida y vuelta desde Abancay",
          "Conductor orientador",
          "Acompañamiento básico durante el recorrido",
          "Paradas principales",
        ],
        excludes: [
          "Entradas",
          "Guía especializado dedicado",
          "Alimentación",
          "Gastos personales",
        ],
      },
      {
        name: "Tour privado desde 4 personas",

        summary: "Salida privada para grupos desde 4 personas, bajo coordinación previa.",
        includes: [
          "Movilidad privada ida y vuelta desde Abancay",
          "Conductor orientador",
          "Acompañamiento básico durante el recorrido",
          "Paradas principales",
        ],
        excludes: [
          "Entradas",
          "Guía especializado dedicado",
          "Alimentación",
          "Gastos personales",
        ],
      },
      {
        name: "Tour completo con guía",

        summary:
          "Incluye movilidad privada ida y vuelta desde Abancay, guía dedicado, entradas y acompañamiento completo.",
        includes: [
          "Movilidad privada ida y vuelta desde Abancay",
          "Guía dedicado",
          "Entradas",
          "Acompañamiento completo durante el recorrido",
          "Explicación de los lugares visitados",
          "Asistencia durante todo el tour",
        ],
        excludes: ["Alimentación", "Gastos personales"],
      },
      {
        name: "Experiencia privada personalizada",

        summary: "Disponible bajo coordinación previa.",
        includes: [
          "Movilidad privada ida y vuelta desde Abancay",
          "Guía dedicado",
          "Entradas",
          "Asistencia personalizada",
          "Horario más flexible",
          "Apoyo con fotos y recomendaciones",
          "Mayor organización de paradas",
          "Acompañamiento completo durante toda la experiencia",
        ],
        excludes: ["Alimentación", "Gastos personales"],
      },
    ],
    images: [
      "/tours/casa-pitufos-bosque-piedras-pumachaca-chicha-ccasa/turismo-casa-pitufos-apurimac-peru.jpg",
      "/tours/casa-pitufos-bosque-piedras-pumachaca-chicha-ccasa/bosque-piedras_n.jpg",
      "/tours/casa-pitufos-bosque-piedras-pumachaca-chicha-ccasa/catarata_n.jpg",
      "/tours/casa-pitufos-bosque-piedras-pumachaca-chicha-ccasa/chichaccasa.jpg",
    ],
    whatsappText:
      "Hola, quisiera información sobre este tour, sus modalidades y disponibilidad.",
    faq: [
      {
        question: "¿Desde dónde inicia el tour?",
        answer:
          "El tour inicia desde Abancay. La movilidad realiza el servicio de ida y vuelta según la modalidad elegida.",
      },
      {
        question: "¿Cuánto dura el tour?",
        answer:
          "Es un tour full day. La salida recomendada es entre 5:00 a. m. y 6:00 a. m., y el retorno aproximado a Abancay es entre 6:00 p. m. y 7:00 p. m.",
      },
      {
        question: "¿Las entradas están incluidas?",
        answer:
          "En las modalidades básica y privada estándar, las entradas no están incluidas y se pagan directamente en el destino. En el tour completo con guía y en la experiencia personalizada, las entradas sí están incluidas.",
      },
      {
        question: "¿Incluye alimentación?",
        answer:
          "No incluye alimentación, salvo coordinación previa. Durante el recorrido se realiza una parada para desayunar en Santa Rosa y otra para almorzar en Pampachiri.",
      },
      {
        question: "¿La caminata a la Catarata Pumachaca es difícil?",
        answer:
          "La caminata es corta, pero requiere condición física básica. El tiempo aproximado es de 15 minutos de ida y entre 20 a 25 minutos de retorno. Se recomienda llevar zapatillas cómodas.",
      },
      {
        question: "¿Qué debo llevar?",
        answer:
          "Se recomienda llevar ropa cómoda, zapatillas, casaca ligera, gorra o sombrero, bloqueador solar, agua y celular o cámara con batería suficiente.",
      },
    ],
  },
  {
    slug: "saywite-capitan-rumi-cconoc",
    seoTitle: "Tour Saywite, Capitán Rumi y Cconoc",
    seoDescription:
      "Tour desde Abancay a Saywite, mirador Capitán Rumi en el Cañón del Apurímac y baños termales de Cconoc, en Curahuasi. Reserva por WhatsApp.",
    imageAlts: [
      "Viajeros con la bandera del Perú junto a la piedra de Saywite",
      "Viajero sobre la roca de Capitán Rumi con nevados al fondo",
      "Piscinas de los baños termales de Cconoc en Curahuasi",
    ],
    title: "Full Day Saywite, Cañón de Apurímac Capitán Rumi y Baños Termales de Cconoc",
    duration: "Full day",
    location: "Abancay y Curahuasi, Apurímac",


    experienceType: "Historia, paisaje y descanso",
    shortDescription:
      "Disfruta un full day desde Abancay hacia Curahuasi que combina historia, paisaje y descanso con visitas a Saywite, Capitán Rumi y Baños Termales de Cconoc.",
    heroDescription:
      "Una experiencia ideal para conocer una ruta cultural, natural y accesible de Apurímac.",
    description:
      "Vive un full day desde Abancay hacia Curahuasi, una ruta que combina historia, paisaje y descanso en una sola experiencia. Durante el recorrido visitaremos el Sitio Arqueológico de Saywite, el sector de Capitán Rumi con vista hacia el Cañón de Apurímac y los Baños Termales de Cconoc. El recorrido inicia con la visita a Saywite, uno de los atractivos arqueológicos más representativos de Apurímac, y continúa hacia Capitán Rumi, un punto paisajístico ideal para apreciar la profundidad del cañón y tomar fotografías del entorno. La experiencia finaliza en los Baños Termales de Cconoc, un espacio de descanso ubicado en Curahuasi, ideal para relajarse después del recorrido cultural y panorámico.",
    includes: [
      "Movilidad ida y vuelta desde Abancay según la modalidad elegida",
      "Paradas principales del recorrido",
      "Acompañamiento según la modalidad elegida",
      "Tiempo para fotografía y descanso en la ruta",
    ],
    notIncluded: [
      "Alimentación",
      "Gastos personales",
      "Servicios adicionales en los baños termales",
      "Ingreso a baños termales en modalidades básica y estándar si hubiera cobro",
      "Entradas en modalidades básica, privada estándar y privada desde 4 personas",
      "Guía especializado en modalidades básica, privada estándar y privada desde 4 personas",
    ],
    highlights: [
      "Visita al Sitio Arqueológico de Saywite, uno de los atractivos culturales más importantes de la ruta",
      "Vista panorámica del Cañón de Apurímac desde la zona de Capitán Rumi",
      "Cierre relajante en los Baños Termales de Cconoc",
      "Ruta full day accesible desde Abancay, ideal para familias, parejas y grupos pequeños",
      "Experiencia variada que combina arqueología, paisaje, fotografía y descanso",
    ],
    itinerary: [
      "Salida desde Abancay por la mañana",
      "Visita al Sitio Arqueológico de Saywite",
      "Parada en la zona de Capitán Rumi para apreciar el Cañón de Apurímac y tomar fotografías",
      "Almuerzo en Curahuasi o en una zona cercana, según coordinación y disponibilidad",
      "Visita a los Baños Termales de Cconoc",
      "Tiempo libre para descanso, baño termal y fotografías",
      "Retorno hacia Abancay",
    ],
    recommendations: [
      "Llevar ropa cómoda y zapatillas",
      "Llevar ropa de baño, sandalias y toalla para los baños termales",
      "Llevar muda adicional de ropa",
      "Llevar bloqueador solar, gorra o sombrero",
      "Llevar agua y snacks ligeros",
      "Llevar celular o cámara con batería suficiente",
      "Llevar efectivo para entradas, alimentación o gastos personales",
      "Confirmar disponibilidad y horario antes del viaje",
      "El horario puede variar según clima, tráfico, estado de la carretera y tiempo utilizado en cada atractivo",
    ],
    bestSeason:
      "Puede disfrutarse durante gran parte del año, pero conviene verificar condiciones de clima, tráfico y acceso antes del viaje para aprovechar mejor cada parada.",
    departurePoint:
      "Salida desde Abancay entre 7:00 a. m. y 8:00 a. m. El retorno aproximado es entre 6:00 p. m. y 7:00 p. m.",
    observations: [
      "El horario puede variar según el clima, tráfico, estado de la carretera, ritmo del grupo y tiempo utilizado en cada atractivo.",
      "Se recomienda llevar ropa cómoda, zapatillas, ropa de baño, sandalias, toalla y una muda adicional para los baños termales.",
      "Llevar efectivo para entradas, alimentación, ingreso a baños termales o gastos personales.",
      "En las modalidades básica y estándar, las entradas no están incluidas y se pagan directamente en el destino.",
      "El ingreso a los baños termales puede estar sujeto a disponibilidad, horario de atención o cobros locales.",
      "La alimentación no está incluida, salvo coordinación previa.",
      "La experiencia en Cconoc requiere llevar artículos personales de baño.",
      "Hay paradas opcionales para fotografías, compra de agua, snacks o uso de servicios higiénicos.",
      "Se pueden coordinar paradas adicionales con el conductor siempre que no afecten el horario general del tour.",
    ],
    modes: [
      {
        name: "Tour básico compartido",

        summary: "Salida confirmada con mínimo 6 pasajeros.",
        includes: [
          "Movilidad compartida ida y vuelta desde Abancay",
          "Conductor orientador",
          "Paradas principales del recorrido",
        ],
        excludes: [
          "Entradas",
          "Guía especializado",
          "Alimentación",
          "Gastos personales",
          "Ingreso a baños termales si hubiera cobro",
        ],
      },
      {
        name: "Tour privado estándar",

        summary: "Para 1 a 3 personas.",
        includes: [
          "Movilidad privada ida y vuelta desde Abancay",
          "Conductor orientador",
          "Acompañamiento básico durante el recorrido",
          "Paradas principales",
        ],
        excludes: [
          "Entradas",
          "Guía especializado dedicado",
          "Alimentación",
          "Gastos personales",
          "Ingreso a baños termales si hubiera cobro",
        ],
      },
      {
        name: "Tour privado desde 4 personas",

        summary: "Salida privada para grupos desde 4 personas, bajo coordinación previa.",
        includes: [
          "Movilidad privada ida y vuelta desde Abancay",
          "Conductor orientador",
          "Acompañamiento básico durante el recorrido",
          "Paradas principales",
        ],
        excludes: [
          "Entradas",
          "Guía especializado dedicado",
          "Alimentación",
          "Gastos personales",
          "Ingreso a baños termales si hubiera cobro",
        ],
      },
      {
        name: "Tour completo con guía",

        summary:
          "Incluye movilidad privada ida y vuelta desde Abancay, guía dedicado, entradas básicas, explicación de los lugares visitados y acompañamiento completo.",
        includes: [
          "Movilidad privada ida y vuelta desde Abancay",
          "Guía dedicado",
          "Entradas básicas",
          "Explicación de los lugares visitados",
          "Acompañamiento completo durante el recorrido",
          "Asistencia durante todo el tour",
        ],
        excludes: ["Alimentación", "Gastos personales", "Servicios adicionales en baños termales"],
      },
      {
        name: "Experiencia privada personalizada",

        summary: "Disponible bajo coordinación previa.",
        includes: [
          "Movilidad privada ida y vuelta desde Abancay",
          "Guía dedicado",
          "Entradas básicas",
          "Asistencia personalizada",
          "Horario más flexible",
          "Apoyo con fotos y recomendaciones",
          "Mayor organización de paradas",
          "Acompañamiento completo durante toda la experiencia",
        ],
        excludes: ["Alimentación", "Gastos personales", "Servicios adicionales en baños termales"],
      },
    ],
    images: [
      "/tours/saywite-capitan-rumi-cconoc/saiwite-1_n.jpg",
      "/tours/saywite-capitan-rumi-cconoc/capitan rumi_n.jpg",
      "/tours/saywite-capitan-rumi-cconoc/cconoc-3.jpg",
    ],
    whatsappText:
      "Hola, quisiera información sobre este tour, sus modalidades y disponibilidad.",
    faq: [
      {
        question: "¿Desde dónde inicia el tour?",
        answer:
          "El tour inicia desde Abancay. La movilidad realiza el servicio de ida y vuelta desde la ciudad, según la modalidad elegida.",
      },
      {
        question: "¿Cuánto dura el tour?",
        answer:
          "Es un tour full day. La salida recomendada es entre 7:00 a. m. y 8:00 a. m., y el retorno aproximado a Abancay es entre 6:00 p. m. y 7:00 p. m.",
      },
      {
        question: "¿Las entradas están incluidas?",
        answer:
          "En las modalidades básica y privada estándar, las entradas no están incluidas y se pagan directamente en el destino. En el tour completo con guía y en la experiencia personalizada, las entradas básicas sí están incluidas.",
      },
      {
        question: "¿Incluye ingreso a los Baños Termales de Cconoc?",
        answer:
          "En las modalidades básica y estándar, el ingreso a los baños termales no está incluido y se paga directamente en el lugar si hubiera cobro. En modalidades completas puede incluirse según coordinación.",
      },
      {
        question: "¿Incluye alimentación?",
        answer:
          "No incluye alimentación, salvo coordinación previa. Se puede realizar una parada para almorzar en Curahuasi o en una zona cercana, según disponibilidad.",
      },
      {
        question: "¿Qué debo llevar?",
        answer:
          "Se recomienda llevar ropa cómoda, zapatillas, ropa de baño, sandalias, toalla, muda adicional, bloqueador solar, gorra o sombrero, agua, efectivo y celular o cámara con batería suficiente.",
      },
    ],
  },
  {
    slug: "laguna-pacucha-sondor-andahuaylas",
    seoTitle: "Tour Laguna Pacucha y Sóndor, Andahuaylas",
    seoDescription:
      "Full day a Andahuaylas desde Abancay: Laguna Pacucha, centro arqueológico de Sóndor y plazas de la ciudad. Consulta fechas por WhatsApp.",
    imageAlts: [
      "Botes con viajeros en la Laguna Pacucha, Andahuaylas",
      "Andenes y muros de piedra del centro arqueológico Sóndor",
      "Vista panorámica de Sóndor y sus andenes",
      "Plaza de Armas y catedral de Andahuaylas desde el aire",
    ],
    title: "Full Day Laguna Pacucha, Centro Arqueológico Sóndor y Plazas de Andahuaylas",
    duration: "Full day",
    location: "Abancay y Andahuaylas, Apurímac",


    experienceType: "Naturaleza, historia, fotografía y cultura local",
    shortDescription:
      "Disfruta un full day desde Abancay hacia Andahuaylas visitando la Laguna Pacucha, el Centro Arqueológico Sóndor y las principales plazas de la ciudad.",
    heroDescription:
      "Una experiencia ideal para conocer naturaleza, historia, cultura local y paisajes representativos de Apurímac en una ruta completa de día entero.",
    description:
      "Explora una de las rutas más completas de Apurímac en un full day desde Abancay hacia Andahuaylas. En esta experiencia conocerás la Laguna Pacucha, el Centro Arqueológico Sóndor y las principales plazas de Andahuaylas, combinando naturaleza, historia, fotografía y cultura local en un solo recorrido. La Laguna Pacucha será uno de los puntos más especiales del viaje por sus aguas tranquilas y su paisaje andino. La ruta continúa hacia Sóndor, un centro arqueológico cercano a la laguna que permite acercarse al pasado cultural de la región, y finaliza con un pequeño recorrido por las plazas principales de Andahuaylas para cerrar la experiencia con una mirada más completa de la provincia.",
    includes: [
      "Movilidad ida y vuelta desde Abancay según la modalidad elegida",
      "Paradas principales del recorrido",
      "Acompañamiento según la modalidad elegida",
      "Tiempo para fotografía y apreciación del paisaje",
    ],
    notIncluded: [
      "Alimentación",
      "Gastos personales",
      "Entrada al Centro Arqueológico Sóndor en modalidades básica, privada estándar y privada desde 4 personas",
      "Guía especializado en modalidades básica, privada estándar y privada desde 4 personas",
      "Servicios adicionales no mencionados en la modalidad elegida",
    ],
    highlights: [
      "Visita a la Laguna Pacucha, uno de los paisajes naturales más representativos de Andahuaylas",
      "Recorrido por el Centro Arqueológico Sóndor, atractivo histórico y cultural cercano a la laguna",
      "Pequeño recorrido por las plazas principales de Andahuaylas",
      "Ruta full day desde Abancay para conocer otra zona importante de Apurímac",
      "Experiencia ideal para fotografía, naturaleza, arqueología y cultura local",
    ],
    itinerary: [
      "Salida desde Abancay por la mañana",
      "Desayuno en ruta o parada breve para compra de alimentos, según coordinación",
      "Llegada a la Laguna Pacucha",
      "Tiempo para fotografías, caminata ligera y apreciación del paisaje",
      "Visita al Centro Arqueológico Sóndor",
      "Recorrido por el complejo arqueológico y explicación básica con conductor orientador",
      "Almuerzo en Andahuaylas o zona cercana, según coordinación y disponibilidad",
      "Pequeño recorrido por las plazas principales de Andahuaylas",
      "Retorno hacia Abancay",
    ],
    recommendations: [
      "Llevar ropa cómoda y zapatillas",
      "Llevar casaca ligera o cortaviento",
      "Llevar bloqueador solar, gorra o sombrero",
      "Llevar agua y snacks ligeros para el camino",
      "Llevar efectivo para entrada a Sóndor, alimentación o gastos personales",
      "Llevar celular o cámara con batería suficiente",
      "Salir temprano para aprovechar mejor el recorrido",
      "Confirmar disponibilidad y horario antes del viaje",
      "El horario puede variar según clima, tráfico, estado de la carretera y tiempo utilizado en cada atractivo",
    ],
    bestSeason:
      "Puede disfrutarse durante gran parte del año, pero conviene salir temprano y verificar condiciones de clima y carretera por tratarse de una ruta larga de día completo.",
    departurePoint:
      "Salida desde Abancay a las 6:00 a. m. El retorno aproximado a Abancay es alrededor de las 7:00 p. m.",
    observations: [
      "El horario puede variar según el clima, tráfico, estado de la carretera, ritmo del grupo y tiempo utilizado en cada atractivo.",
      "La salida temprana es importante porque es una ruta larga de día completo.",
      "La alimentación no está incluida, salvo coordinación previa.",
      "La entrada al Centro Arqueológico Sóndor no está incluida en las modalidades básica, privada estándar y privada desde 4 personas.",
      "La Laguna Pacucha no tiene costo de ingreso según la información brindada.",
      "El recorrido por las plazas de Andahuaylas es breve y depende del tiempo disponible.",
      "Se recomienda llevar ropa cómoda, zapatillas, casaca ligera o cortaviento, bloqueador solar, gorra o sombrero, agua, snacks y efectivo.",
      "Llevar celular o cámara con batería suficiente para fotografías.",
      "La visita a Sóndor puede requerir caminata ligera y subir algunos tramos, por lo que se recomienda condición física básica.",
      "Hay paradas opcionales para fotografías, desayuno, compra de agua, snacks o uso de servicios higiénicos.",
      "Se pueden coordinar paradas adicionales con el conductor siempre que no afecten el horario general del tour.",
    ],
    modes: [
      {
        name: "Tour básico compartido",

        summary: "Salida confirmada con mínimo 6 pasajeros.",
        includes: [
          "Movilidad compartida ida y vuelta desde Abancay",
          "Conductor orientador",
          "Paradas principales del recorrido",
        ],
        excludes: [
          "Entrada a Sóndor",
          "Guía especializado",
          "Alimentación",
          "Gastos personales",
        ],
      },
      {
        name: "Tour privado estándar",

        summary: "Para 1 a 3 personas.",
        includes: [
          "Movilidad privada ida y vuelta desde Abancay",
          "Conductor orientador",
          "Acompañamiento básico durante el recorrido",
          "Paradas principales",
        ],
        excludes: [
          "Entrada a Sóndor",
          "Guía especializado dedicado",
          "Alimentación",
          "Gastos personales",
        ],
      },
      {
        name: "Tour privado desde 4 personas",

        summary: "Salida privada para grupos desde 4 personas, bajo coordinación previa.",
        includes: [
          "Movilidad privada ida y vuelta desde Abancay",
          "Conductor orientador",
          "Acompañamiento básico durante el recorrido",
          "Paradas principales",
        ],
        excludes: [
          "Entrada a Sóndor",
          "Guía especializado dedicado",
          "Alimentación",
          "Gastos personales",
        ],
      },
      {
        name: "Tour completo con guía",

        summary:
          "Incluye movilidad privada ida y vuelta desde Abancay, guía dedicado, entrada a Sóndor, explicación de los lugares visitados y acompañamiento completo.",
        includes: [
          "Movilidad privada ida y vuelta desde Abancay",
          "Guía dedicado",
          "Entrada al Centro Arqueológico Sóndor",
          "Explicación de los lugares visitados",
          "Acompañamiento completo durante el recorrido",
          "Asistencia durante todo el tour",
        ],
        excludes: ["Alimentación", "Gastos personales"],
      },
      {
        name: "Experiencia privada personalizada",

        summary: "Disponible bajo coordinación previa.",
        includes: [
          "Movilidad privada ida y vuelta desde Abancay",
          "Guía dedicado",
          "Entrada al Centro Arqueológico Sóndor",
          "Asistencia personalizada",
          "Horario más flexible",
          "Apoyo con fotos y recomendaciones",
          "Mayor organización de paradas",
          "Acompañamiento completo durante toda la experiencia",
        ],
        excludes: ["Alimentación", "Gastos personales"],
      },
    ],
    images: [
      "/tours/laguna-pacucha-sondor-andahuaylas/laguna pacucha-botes.jpg",
      "/tours/laguna-pacucha-sondor-andahuaylas/sondor_n.jpg",
      "/tours/laguna-pacucha-sondor-andahuaylas/panoramica sondor_n.jpg",
      "/tours/laguna-pacucha-sondor-andahuaylas/plaza de andahuaylas.jpeg",
    ],
    whatsappText:
      "Hola, quisiera información sobre este tour, sus modalidades y disponibilidad.",
    faq: [
      {
        question: "¿Desde dónde inicia el tour?",
        answer:
          "El tour inicia desde Abancay. La movilidad realiza el servicio de ida y vuelta desde la ciudad, según la modalidad elegida.",
      },
      {
        question: "¿Cuánto dura el tour?",
        answer:
          "Es un tour full day. La salida es a las 6:00 a. m. y el retorno aproximado a Abancay es alrededor de las 7:00 p. m.",
      },
      {
        question: "¿La entrada a Sóndor está incluida?",
        answer:
          "En las modalidades básica, privada estándar y privada desde 4 personas, la entrada a Sóndor no está incluida y se paga directamente en el destino. En el tour completo con guía y en la experiencia personalizada, la entrada a Sóndor sí está incluida.",
      },
      {
        question: "¿La Laguna Pacucha tiene costo de ingreso?",
        answer:
          "Según la información brindada, la Laguna Pacucha no tiene costo de ingreso.",
      },
      {
        question: "¿Incluye alimentación?",
        answer:
          "No incluye alimentación, salvo coordinación previa. Se puede realizar una parada para almorzar en Andahuaylas o en una zona cercana, según disponibilidad.",
      },
      {
        question: "¿El recorrido por las plazas de Andahuaylas es largo?",
        answer:
          "No. Es un recorrido breve y panorámico por las plazas principales, sujeto al tiempo disponible del tour.",
      },
      {
        question: "¿Qué debo llevar?",
        answer:
          "Se recomienda llevar ropa cómoda, zapatillas, casaca ligera o cortaviento, bloqueador solar, gorra o sombrero, agua, snacks, efectivo y celular o cámara con batería suficiente.",
      },
    ],
  },
  {
    slug: "santuario-nacional-ampay",
    seoTitle: "Trekking Santuario Nacional del Ampay",
    seoDescription:
      "Trekking al Santuario Nacional del Ampay desde Abancay: laguna, bosque de intimpas y unas 6 horas de caminata. Reserva por WhatsApp.",
    imageAlts: [
      "Viajera frente a la laguna del Santuario Nacional del Ampay",
      "Bosque de intimpas en el Santuario Nacional del Ampay",
      "Grupo de viajeros celebrando junto a la laguna del Ampay",
    ],
    title: "Full Day Santuario Nacional del Ampay",
    duration: "Full day",
    location: "Abancay y Santuario Nacional del Ampay",


    experienceType: "Trekking, naturaleza y montaña",
    shortDescription:
      "Vive una experiencia de trekking desde Abancay hacia el Santuario Nacional del Ampay, ideal para quienes buscan naturaleza, esfuerzo físico moderado y paisajes de montaña.",
    heroDescription:
      "Una experiencia de naturaleza y caminata en una de las áreas naturales más representativas de Abancay y de Apurímac.",
    description:
      "Vive una experiencia de naturaleza y caminata en el Santuario Nacional del Ampay, una de las áreas naturales más representativas de Abancay y de Apurímac. Este tour está pensado para viajeros que buscan contacto directo con la montaña, paisajes naturales, aire puro y una ruta de trekking exigente pero memorable. La experiencia inicia temprano desde Abancay con un traslado corto en movilidad hasta la entrada del santuario. Desde este punto comienza la caminata por senderos naturales, atravesando zonas de vegetación altoandina, espacios paisajísticos y sectores donde se puede apreciar el ambiente natural característico del Ampay. El recorrido requiere esfuerzo físico, ya que la caminata puede tomar aproximadamente 3 horas de ida y 3 horas de retorno, dependiendo del ritmo del grupo, el clima y las condiciones del sendero.",
    includes: [
      "Movilidad ida y vuelta desde Abancay hasta la entrada del Santuario Nacional del Ampay",
      "Coordinación general del recorrido",
      "Tiempo para realizar la caminata",
      "Paradas de descanso y fotografía durante la ruta",
    ],
    notIncluded: [
      "Alimentación",
      "Entradas si hubiera cobro o control de acceso",
      "Gastos personales",
      "Agua o snacks personales",
      "Equipo personal de caminata",
    ],
    highlights: [
      "Experiencia de trekking en una de las áreas naturales más importantes de Abancay",
      "Contacto directo con naturaleza, montaña, senderos y paisajes altoandinos",
      "Ruta ideal para fotografía, caminata, aire libre y desconexión",
      "Traslado corto desde Abancay hasta la entrada del santuario",
      "Opción básica o completa con guía, según el nivel de acompañamiento que elija el visitante",
    ],
    itinerary: [
      "Salida desde Abancay a las 5:00 a. m.",
      "Traslado en movilidad hasta la entrada del Santuario Nacional del Ampay",
      "Registro o coordinación de ingreso, según corresponda",
      "Inicio de caminata dentro del santuario",
      "Recorrido por senderos naturales, bosque de intimpas y zonas paisajísticas",
      "Llegada al punto principal del recorrido, según condición del grupo y ruta disponible",
      "Tiempo para descanso, fotografías y apreciación del paisaje",
      "Retorno caminando hacia la entrada del santuario",
      "Retorno en movilidad hacia Abancay",
    ],
    recommendations: [
      "Llevar ropa cómoda y deportiva",
      "Llevar zapatillas o calzado adecuado para caminata",
      "Llevar agua suficiente y snacks ligeros",
      "Llevar bloqueador solar, gorra o sombrero",
      "Llevar casaca ligera o cortaviento",
      "Llevar celular o cámara con batería suficiente",
      "Tener condición física básica a intermedia por la caminata de ida y retorno",
    ],
    bestSeason:
      "En temporada seca suele ser más cómodo, pero puede realizarse gran parte del año considerando que en temporada de lluvias el sendero puede presentar barro, humedad o mayor dificultad.",
    departurePoint:
      "Salida desde Abancay a las 5:00 a. m. El retorno aproximado es entre 4:00 p. m. y 5:00 p. m.",
    observations: [
      "Este tour requiere caminata prolongada: aproximadamente 3 horas de ida y 3 horas de retorno.",
      "Se recomienda tener condición física básica a intermedia.",
      "El horario puede variar según el ritmo del grupo, clima, estado del sendero y tiempo usado en descansos.",
      "La movilidad llega hasta la entrada del santuario; desde ahí el recorrido continúa a pie.",
      "El Santuario Nacional del Ampay es un área natural protegida, por lo que se debe respetar el entorno, no dejar residuos y seguir las indicaciones del personal o guía.",
      "Llevar agua suficiente, snacks ligeros, ropa cómoda, zapatillas o calzado de trekking, casaca ligera, bloqueador solar y gorra o sombrero.",
      "En temporada de lluvias, el sendero puede presentar barro, humedad o mayor dificultad.",
      "Las entradas o pagos de ingreso no están incluidos, salvo coordinación previa.",
      "La alimentación no está incluida.",
      "Hay paradas opcionales para descanso, fotografías, miradores naturales y observación del bosque de intimpas.",
    ],
    modes: [
      {
        name: "Tour básico",

        summary: "Incluye solo la logística principal hasta la entrada del santuario.",
        includes: [
          "Movilidad ida y vuelta desde Abancay hasta la entrada del Santuario Nacional del Ampay",
          "Conductor orientador",
          "Coordinación básica del recorrido",
          "Tiempo libre para realizar la caminata",
        ],
        excludes: [
          "Alimentación",
          "Entradas si hubiera cobro o control de acceso",
          "Gastos personales",
          "Agua o snacks personales",
          "Equipo personal de caminata",
        ],
      },
      {
        name: "Tour completo con guía",

        summary: "Incluye acompañamiento durante la caminata y asistencia general.",
        includes: [
          "Movilidad ida y vuelta desde Abancay hasta la entrada del Santuario Nacional del Ampay",
          "Guía de acompañamiento",
          "Asistencia durante la caminata",
          "Coordinación general durante toda la experiencia",
        ],
        excludes: [
          "Alimentación",
          "Entradas si hubiera cobro o control de acceso",
          "Gastos personales",
          "Agua o snacks personales",
          "Equipo personal de caminata",
        ],
      },
    ],
    images: [
      "/tours/santuario-nacional-ampay/laguna Ampay_n.jpg",
      "/tours/santuario-nacional-ampay/secundaria ampay_7030315295920782803_n.jpg",
      "/tours/santuario-nacional-ampay/complementaria ampay_4889872122529067354_n.jpg",
    ],
    whatsappText:
      "Hola. Quiero información sobre el tour Full Day Santuario Nacional del Ampay. Me gustaría conocer disponibilidad, modalidad recomendada, nivel de caminata y detalles del recorrido.",
    faq: [
      {
        question: "¿Desde dónde inicia el tour?",
        answer:
          "El tour inicia desde Abancay. La movilidad realiza el traslado ida y vuelta hasta la entrada del Santuario Nacional del Ampay.",
      },
      {
        question: "¿Cuánto dura el tour?",
        answer:
          "Es una experiencia full day. La salida es a las 5:00 a. m. y el retorno aproximado a Abancay es entre 4:00 p. m. y 5:00 p. m.",
      },
      {
        question: "¿Cuánto se camina?",
        answer:
          "La caminata puede tomar aproximadamente 3 horas de ida y 3 horas de retorno, dependiendo del ritmo del grupo, el clima y el estado del sendero.",
      },
      {
        question: "¿Es un tour difícil?",
        answer:
          "Es un tour de exigencia física moderada a alta por la duración de la caminata. Se recomienda tener condición física básica a intermedia y estar acostumbrado a caminar.",
      },
      {
        question: "¿Incluye alimentación?",
        answer:
          "No incluye alimentación. Se recomienda llevar agua suficiente y snacks ligeros para la caminata.",
      },
      {
        question: "¿Qué debo llevar?",
        answer:
          "Se recomienda llevar ropa cómoda y deportiva, zapatillas o calzado de trekking, casaca ligera o cortaviento, bloqueador solar, gorra o sombrero, agua suficiente, snacks y celular o cámara con batería suficiente.",
      },
      {
        question: "¿La movilidad llega hasta el atractivo principal?",
        answer:
          "No. La movilidad llega hasta la entrada del Santuario Nacional del Ampay. Desde ahí el recorrido continúa caminando por los senderos del área natural.",
      },
    ],
  },
];

export function getTourBySlug(slug: string) {
  return tours.find((tour) => tour.slug === slug);
}

