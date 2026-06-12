const QUESTIONS = [
  // CUESTIONARIO GENERAL
  {
    id: 1,
    category: "general",
    question: "¿Qué documentación reglamentaria debe llevar el conductor?",
    options: [
      "Licencia de conductor, último recibo de patente y cédula del automotor.",
      "Licencia de conductor y DNI únicamente.",
      "Cédula del automotor y comprobante de seguro obligatorio únicamente.",
      "Licencia de conductor, cédula del automotor y póliza de seguro de vida."
    ],
    correctAnswer: "Licencia de conductor, último recibo de patente y cédula del automotor.",
    explanation: "Según el manual de Merlo, el conductor debe circular obligatoriamente con su licencia habilitante, el comprobante del último recibo de patente pago y la cédula de identificación del automotor (cédula verde/azul)."
  },
  {
    id: 2,
    category: "general",
    question: "¿Cuál es la mano de circulación obligatoria?",
    options: [
      "La derecha.",
      "La izquierda.",
      "Cualquiera de los dos carriles, según el flujo de tránsito.",
      "El carril central en avenidas y autopistas."
    ],
    correctAnswer: "La derecha.",
    explanation: "En Argentina, el sentido de circulación de las calzadas establece que se debe transitar de manera obligatoria por la derecha, dejando el lado izquierdo para sobrepasos y giros autorizados."
  },
  {
    id: 3,
    category: "general",
    question: "¿Por dónde se pasa a otro vehículo?",
    options: [
      "Por la izquierda.",
      "Por la derecha.",
      "Por cualquier lado que se encuentre libre y seguro.",
      "Por la derecha solo en calles secundarias."
    ],
    correctAnswer: "Por la izquierda.",
    explanation: "El adelantamiento o sobrepaso de vehículos debe realizarse obligatoriamente por la izquierda, previa señalización con luces de giro."
  },
  {
    id: 4,
    category: "general",
    question: "¿Cuáles son los requisitos y dispositivos de seguridad que deben llevar los vehículos que circulan en la vía pública?",
    options: [
      "Paragolpes, Espejo retrovisor, Luces reglamentarias, Limpiaparabrisas, Silenciador y Freno de mano.",
      "Apoyacabezas, cinturón de seguridad y balizas portátiles únicamente.",
      "Luces altas y bajas, bocina y caja de herramientas únicamente.",
      "Espejo retrovisor, botiquín de primeros auxilios y matafuego únicamente."
    ],
    correctAnswer: "Paragolpes, Espejo retrovisor, Luces reglamentarias, Limpiaparabrisas, Silenciador y Freno de mano.",
    explanation: "El manual detalla explícitamente estos elementos fundamentales de seguridad activa y pasiva para la circulación regular de cualquier automóvil en la vía pública."
  },
  {
    id: 5,
    category: "general",
    question: "¿Qué debe hacer un conductor antes de llegar a una esquina si debe girar a la izquierda o a la derecha?",
    options: [
      "Acercarse a la izquierda o derecha 30 metros antes de iniciar la maniobra y hacer las señales respectivas.",
      "Frenar bruscamente en la intersección para advertir a los demás conductores.",
      "Colocar la luz de giro justo al momento de comenzar el giro de las ruedas.",
      "Tocar bocina y realizar el giro velozmente para despejar la bocacalle."
    ],
    correctAnswer: "Acercarse a la izquierda o derecha 30 metros antes de iniciar la maniobra y hacer las señales respectivas.",
    explanation: "Es obligatorio posicionarse en el carril correspondiente al menos 30 metros antes de la esquina y advertir la maniobra activando la luz de giro correspondiente."
  },
  {
    id: 6,
    category: "general",
    question: "¿En qué lugares no se pueden adelantar a otros vehículos?",
    options: [
      "En puentes, curvas, barreras, bocacalles, rampas y túneles.",
      "Únicamente en rotondas y avenidas de doble mano.",
      "Solo en zonas de derrumbe y cerca de escuelas.",
      "En caminos rurales y banquinas sin pavimentar."
    ],
    correctAnswer: "En puentes, curvas, barreras, bocacalles, rampas y túneles.",
    explanation: "En estos lugares la visibilidad es reducida o el espacio es acotado, lo cual eleva críticamente el riesgo de colisión frontal al intentar un sobrepaso."
  },
  {
    id: 7,
    category: "general",
    question: "¿Se puede circular en zig-zag al cruzar una bocacalle?",
    options: [
      "No.",
      "Sí, si no vienen vehículos por la calle transversal.",
      "Sí, para esquivar baches u obstáculos repentinos.",
      "Sí, a velocidades menores a 20 km/h."
    ],
    correctAnswer: "No.",
    explanation: "La circulación en zig-zag genera inestabilidad y confunde a los demás conductores o peatones, estando terminantemente prohibida, especialmente en bocacalles."
  },
  {
    id: 8,
    category: "general",
    question: "¿Cómo debe transitar en pendientes en bajada?",
    options: [
      "En cambio menor al que llevaba (es el que tiene mayor fuerza).",
      "En punto muerto (neutral) para ahorrar combustible y pastillas de freno.",
      "Apagando el motor y dejándolo deslizarse suavemente.",
      "Con el freno de mano parcialmente activado durante toda la bajada."
    ],
    correctAnswer: "En cambio menor al que llevaba (es el que tiene mayor fuerza).",
    explanation: "Colocar un cambio bajo permite usar el motor como freno auxiliar (freno motor), evitando que los frenos de servicio se recalienten y pierdan eficacia."
  },

  // PRIORIDADES O DERECHO DE PASO
  {
    id: 9,
    category: "prioridades",
    question: "En zona urbana sin senda peatonal ¿quién tiene derecho de paso?",
    options: [
      "El peatón.",
      "El vehículo que circula a mayor velocidad.",
      "El vehículo de mayor porte.",
      "El conductor si ya cruzó la línea de edificación."
    ],
    correctAnswer: "El peatón.",
    explanation: "El peatón siempre tiene la prioridad absoluta de paso en las intersecciones viales, exista o no pintada una senda peatonal."
  },
  {
    id: 10,
    category: "prioridades",
    question: "En calles de igual jerarquía ¿Quién tiene prioridad de paso?",
    options: [
      "El vehículo que se encuentra a la derecha del otro.",
      "El vehículo que circula por la calle más ancha.",
      "El vehículo que circula en línea recta sin girar.",
      "El vehículo que llega primero a la intersección."
    ],
    correctAnswer: "El vehículo que se encuentra a la derecha del otro.",
    explanation: "La regla de la derecha es fundamental en intersecciones sin semáforos ni carteles de PARE/Ceda el Paso: quien viene por la derecha tiene la prioridad de cruce."
  },
  {
    id: 11,
    category: "prioridades",
    question: "¿Quién tiene prioridad de paso en cruce con ruta o camino principal?",
    options: [
      "El que circula por la ruta o camino principal.",
      "El vehículo que viene por la derecha, sin importar el tipo de calzada.",
      "El vehículo de mayor tamaño o transporte público.",
      "El conductor que realiza señales con luces altas primero."
    ],
    correctAnswer: "El que circula por la ruta o camino principal.",
    explanation: "La prioridad de la derecha se pierde frente a los vehículos que circulan por una vía de mayor jerarquía, como una ruta nacional, provincial o camino principal."
  },
  {
    id: 12,
    category: "prioridades",
    question: "¿Quién tiene prioridad de paso sobre un camino con una mano obstruida?",
    options: [
      "El vehículo que circula por el carril libre, conservando su mano.",
      "El vehículo que llega primero al obstáculo.",
      "El vehículo de mayor tamaño.",
      "El vehículo que desciende por una pendiente."
    ],
    correctAnswer: "El vehículo que circula por el carril libre, conservando su mano.",
    explanation: "Quien tiene su carril obstruido debe detenerse y ceder el paso al vehículo que viene circulando de frente por su respectivo carril libre."
  },
  {
    id: 13,
    category: "prioridades",
    question: "¿Quién tiene prioridad de paso en una cuesta de un solo carril?",
    options: [
      "Tiene prioridad el paso el vehículo que asciende.",
      "Tiene prioridad el paso el vehículo que desciende.",
      "El vehículo de mayor porte.",
      "El que llegue primero a la zona de ensanche."
    ],
    correctAnswer: "Tiene prioridad el paso el vehículo que asciende.",
    explanation: "En pendientes angostas de un solo carril, el vehículo que sube tiene prioridad de paso porque reiniciar la marcha en subida es mucho más complejo y peligroso que en bajada."
  },
  {
    id: 14,
    category: "prioridades",
    question: "¿Quién tiene prioridad de paso en circulación giratoria (rotonda)?",
    options: [
      "El vehículo que ingresa a la rotonda y también el que sale.",
      "El vehículo que circula dentro de la rotonda únicamente.",
      "El vehículo que circula por la avenida que cruza la rotonda.",
      "El vehículo de mayor peso o carga profesional."
    ],
    correctAnswer: "El vehículo que ingresa a la rotonda y también el que sale.",
    explanation: "Atención: Según el texto literal del Manual de Tránsito de Merlo, la prioridad de paso corresponde al 'vehículo que ingresa a la rotonda y también el que sale'."
  },
  {
    id: 15,
    category: "prioridades",
    question: "En circulación giratoria, saliendo de la rotonda, si dos vehículos lo intentan al mismo tiempo ¿Cuál de ellos lo hace primero?",
    options: [
      "El que se encuentra a la derecha.",
      "El que se encuentra a la izquierda.",
      "El vehículo de transporte público.",
      "El que circule a mayor velocidad."
    ],
    correctAnswer: "El que se encuentra a la derecha.",
    explanation: "Si dos vehículos intentan egresar simultáneamente de la rotonda, el derecho de paso prioritario corresponde a aquel ubicado a la derecha."
  },
  {
    id: 16,
    category: "prioridades",
    question: "¿Al girar para incorporarse a la circulación de una calle, en el mismo sentido que otro que ya está en ella, quién tiene prioridad?",
    options: [
      "El que ya está circulando.",
      "El que está girando e incorporándose.",
      "El vehículo de mayor porte.",
      "Ambos deben avanzar a la par compartiendo el carril."
    ],
    correctAnswer: "El que ya está circulando.",
    explanation: "Quien se incorpora a una vía debe ceder el paso a los vehículos que ya transitan por ella."
  },
  {
    id: 17,
    category: "prioridades",
    question: "¿Qué vehículos tienen siempre prioridad de paso?",
    options: [
      "Vehículos de Servicio Público: Ambulancias, Policías y Bomberos. Los vehículos de Transporte de Personas tienen prioridad de paso sobre automóviles, motocicletas y camiones.",
      "Todos los vehículos particulares que circulen a más de 60 km/h en avenidas.",
      "Únicamente los camiones de carga indivisible y transporte de inflamables.",
      "Los automóviles oficiales del municipio de Merlo únicamente."
    ],
    correctAnswer: "Vehículos de Servicio Público: Ambulancias, Policías y Bomberos. Los vehículos de Transporte de Personas tienen prioridad de paso sobre automóviles, motocicletas y camiones.",
    explanation: "Los vehículos de emergencia en servicio activo tienen prioridad absoluta. Adicionalmente, el transporte colectivo de personas cuenta con prioridad sobre el tránsito particular."
  },

  // ENCARRILAMIENTO Y GIRO
  {
    id: 18,
    category: "giro",
    question: "¿Qué es un carril?",
    options: [
      "La mano de circulación.",
      "La línea blanca discontinua pintada en el asfalto.",
      "El sector reservado exclusivamente para estacionamiento.",
      "La banquina pavimentada al costado de la ruta."
    ],
    correctAnswer: "La mano de circulación.",
    explanation: "En la terminología del manual de Merlo, un carril se define de manera simplificada como 'la mano de circulación'."
  },
  {
    id: 19,
    category: "giro",
    question: "¿En qué carril debe ubicarse para girar a la izquierda?",
    options: [
      "En el de la izquierda.",
      "En el de la derecha.",
      "En el carril central o banquina.",
      "En cualquier carril siempre que se haga con precaución."
    ],
    correctAnswer: "En el de la izquierda.",
    explanation: "Para realizar un giro a la izquierda en una calle autorizada, el vehículo debe posicionarse con antelación en el carril ubicado al extremo izquierdo de la calzada."
  },
  {
    id: 20,
    category: "giro",
    question: "Si cambia de dirección girando sobre la misma arteria para retornar en sentido contrario ¿Qué infracción está cometiendo?",
    options: [
      "Girar en U.",
      "Girar a la izquierda antirreglamentariamente.",
      "Estacionamiento en doble fila.",
      "Obstrucción de bocacalle."
    ],
    correctAnswer: "Girar en U.",
    explanation: "Girar sobre la misma arteria para circular en dirección opuesta se denomina 'Giro en U', maniobra que está estrictamente prohibida en zonas urbanas y avenidas."
  },

  // ADELANTAMIENTO
  {
    id: 21,
    category: "adelantamiento",
    question: "¿Dónde está permitido adelantarse a otro vehículo?",
    options: [
      "Solamente en rectas.",
      "En curvas pronunciadas y puentes.",
      "En subidas y túneles si no vienen autos de frente.",
      "Tanto en rectas como en bocacalles."
    ],
    correctAnswer: "Solamente en rectas.",
    explanation: "Para realizar una maniobra de adelantamiento segura, se requiere visibilidad plena de la calzada contraria, lo cual solo se garantiza en tramos rectos."
  },
  {
    id: 22,
    category: "adelantamiento",
    question: "¿Cuál es la marcación de pavimento que habilita para adelantarse a otro vehículo?",
    options: [
      "La línea discontinua.",
      "La línea continua amarilla.",
      "La doble línea amarilla continua.",
      "La línea de frenado transversal."
    ],
    correctAnswer: "La línea discontinua.",
    explanation: "La línea discontinua (o discontinua blanca) indica que está permitido cruzarla de forma temporal para realizar adelantamientos con seguridad."
  },
  {
    id: 23,
    category: "adelantamiento",
    question: "¿Cómo da aviso, por la noche, que va a realizar un adelantamiento?",
    options: [
      "Con luz larga en guiñada.",
      "Tocando bocina reiteradas veces.",
      "Encendiendo las luces de baliza de emergencia.",
      "Apagando los faros delanteros por un instante."
    ],
    correctAnswer: "Con luz larga en guiñada.",
    explanation: "Por la noche, la forma reglamentaria de avisar al vehículo precedente que se procederá a adelantarlo es mediante guiñadas rápidas de luces altas."
  },
  {
    id: 24,
    category: "adelantamiento",
    question: "¿Puede adelantarse circulando dentro de una rotonda?",
    options: [
      "Sí, por el lado izquierdo.",
      "No, está prohibido adelantar en rotondas bajo toda circunstancia.",
      "Sí, pero únicamente por el lado derecho de la calzada.",
      "Sí, si la rotonda tiene más de 30 metros de diámetro."
    ],
    correctAnswer: "Sí, por el lado izquierdo.",
    explanation: "El manual de Merlo señala que está permitido adelantarse a otro vehículo dentro de la rotonda circulando por su flanco izquierdo."
  },

  // ESTACIONAMIENTO Y DISTANCIA DE SEGURIDAD
  {
    id: 25,
    category: "estacionamiento",
    question: "¿A cuántos metros de la línea de edificación de la calle transversal se debe estacionar?",
    options: [
      "A cinco (5) metros.",
      "A tres (3) metros.",
      "A diez (10) metros.",
      "A un (1) metro."
    ],
    correctAnswer: "A cinco (5) metros.",
    explanation: "Se debe respetar una distancia mínima de 5 metros con respecto a la línea de edificación transversal de las esquinas para garantizar la visibilidad de los peatones y de otros vehículos."
  },
  {
    id: 26,
    category: "estacionamiento",
    question: "En zona urbana ¿Qué distancia mínima debe haber entre coches estacionados a lo largo de la acera?",
    options: [
      "Cincuenta (50) cms. entre cada coche.",
      "Un metro (1 mt.) de distancia.",
      "Treinta (30) cms. de distancia.",
      "No hay una distancia reglamentaria, pueden tocarse paragolpes."
    ],
    correctAnswer: "Cincuenta (50) cms. entre cada coche.",
    explanation: "Mantener una distancia de 50 cm entre vehículos estacionados en paralelo permite que todos los automóviles puedan maniobrar al salir o ingresar al cordón."
  },
  {
    id: 27,
    category: "estacionamiento",
    question: "¿A qué distancia debe mantenerse del vehículo que lo precede en marcha?",
    options: [
      "A mayor velocidad, mayor distancia, 1 metro de distancia por kilómetro de velocidad.",
      "A una distancia fija de cinco metros en todo momento.",
      "A diez metros sin importar la velocidad de circulación.",
      "A un metro por cada diez kilómetros de velocidad."
    ],
    correctAnswer: "A mayor velocidad, mayor distancia, 1 metro de distancia por kilómetro de velocidad.",
    explanation: "La regla establecida en el manual de Merlo para calcular la distancia de seguridad con el vehículo de adelante es de '1 metro por cada km/h de velocidad' (ej: si viaja a 60 km/h, debe mantener 60 metros)."
  },

  // DISTANCIA DE SEGURIDAD Y FRENADO
  {
    id: 28,
    category: "frenado",
    question: "¿A qué distancia mínima del vehículo deben colocarse las balizas portátiles en caso de detención?",
    options: [
      "A más de 30 metros.",
      "A exactamente 10 metros.",
      "A 5 metros detrás del vehículo.",
      "A 15 metros del vehículo."
    ],
    correctAnswer: "A más de 30 metros.",
    explanation: "Las balizas de señalización de emergencia deben situarse a más de 30 metros del vehículo detenido para dar tiempo de reacción a quienes circulan por el mismo carril."
  },
  {
    id: 29,
    category: "frenado",
    question: "¿A qué distancia deben colocarse las balizas portátiles en noches húmedas y lluviosas?",
    options: [
      "Al doble de distancia que en condiciones normales.",
      "A la misma distancia de siempre (30 metros).",
      "A la mitad de distancia porque hay menor visibilidad.",
      "No es necesario colocarlas si están encendidas las luces de posición."
    ],
    correctAnswer: "Al doble de distancia que en condiciones normales.",
    explanation: "Con lluvia, niebla o asfalto mojado, la visibilidad decae y las distancias de frenado aumentan, por lo que las balizas deben colocarse al doble de la distancia habitual (es decir, a más de 60 metros)."
  },
  {
    id: 30,
    category: "frenado",
    question: "En caso de detención forzosa en puentes, curvas, cuestas, etc. ¿Dónde deben colocarse las balizas?",
    options: [
      "En los extremos de los lugares indicados.",
      "Únicamente detrás del paragolpes trasero.",
      "En el techo del automóvil.",
      "A diez metros antes de comenzar el puente o la curva."
    ],
    correctAnswer: "En los extremos de los lugares indicados.",
    explanation: "Dado que estos tramos bloquean la visualización del peligro, se deben situar las balizas en el ingreso y la salida del puente, curva o cuesta para alertar antes de ingresar al tramo ciego."
  },
  {
    id: 31,
    category: "frenado",
    question: "En caminos resbaladizos ¿Cómo se frena un vehículo de forma segura y sin riesgos?",
    options: [
      "Efectuar rebaje de marcha. Evitar frenar bruscamente.",
      "Pisar el freno de pie a fondo de manera continua y firme.",
      "Aplicar el freno de mano progresivamente.",
      "Poner punto muerto y apagar el motor para frenar por inercia."
    ],
    correctAnswer: "Efectuar rebaje de marcha. Evitar frenar bruscamente.",
    explanation: "En superficies de baja adherencia, se frena utilizando el rebaje de cambios (freno motor) y realizando presiones suaves en el pedal para no bloquear los neumáticos."
  },
  {
    id: 32,
    category: "frenado",
    question: "¿Qué precaución debe adoptar al disponerse a frenar en condiciones normales?",
    options: [
      "Observar por el espejo retrovisor y hacer la seña manual correspondiente.",
      "Activar inmediatamente los limpiaparabrisas.",
      "Tocar bocina dos veces.",
      "Colocar balizas antes de tocar el freno de servicio."
    ],
    correctAnswer: "Observar por el espejo retrovisor y hacer la seña manual correspondiente.",
    explanation: "Antes de aminorar la marcha, se debe chequear el espejo retrovisor para medir la distancia con el coche de atrás y, si es necesario, efectuar la seña manual (brazo extendido moviéndose hacia abajo y arriba)."
  },
  {
    id: 33,
    category: "frenado",
    question: "¿Cómo se distingue en circulación el vehículo conducido por una persona sorda (Hipoacúsica)?",
    options: [
      "Por una chapa de 30 cm de largo por 8 cm de ancho pintada a cuadros en colores amarillo y roja alternativamente, colocada en la mitad de la parte posterior del vehículo y por dos chapas de idéntico diseño y dimensiones aproximadas a la mencionada, colocadas en cada guardabarro delantero y las tres luces blancas que iluminan las respectivas chapas.",
      "Mediante una calcomanía con un símbolo azul de oído tachado en la luneta trasera.",
      "Por una luz intermitente de color azul en la parte superior del vehículo.",
      "Llevando banderines amarillos colgados de ambos espejos retrovisores."
    ],
    correctAnswer: "Por una chapa de 30 cm de largo por 8 cm de ancho pintada a cuadros en colores amarillo y roja alternativamente, colocada en la mitad de la parte posterior del vehículo y por dos chapas de idéntico diseño y dimensiones aproximadas a la mencionada, colocadas en cada guardabarro delantero y las tres luces blancas que iluminan las respectivas chapas.",
    explanation: "Esta es la identificación visual reglamentaria establecida en la ordenanza municipal y ley de tránsito para alertar al resto de los conductores."
  },

  // CATEGORIA PROFESIONAL CAMIONES
  {
    id: 34,
    category: "camiones",
    question: "¿Cuál es el ancho máximo permitido para un camión acoplado o semirremolque?",
    options: [
      "Dos metros con cincuenta centímetros (2,50 mts).",
      "Dos metros con sesenta centímetros (2,60 mts).",
      "Tres metros (3,00 mts).",
      "Dos metros con veinte centímetros (2,20 mts)."
    ],
    correctAnswer: "Dos metros con cincuenta centímetros (2,50 mts).",
    explanation: "El ancho límite general permitido para circular en calzadas urbanas y rutas bonaerenses es de 2.50 metros."
  },
  {
    id: 35,
    category: "camiones",
    question: "¿Cuál es la longitud máxima para una combinación de camión y acoplado?",
    options: [
      "Dieciocho metros (18 mts).",
      "Veinte metros (20 mts).",
      "Quince metros (15 mts).",
      "Veintidós metros (22 mts)."
    ],
    correctAnswer: "Dieciocho metros (18 mts).",
    explanation: "El límite de longitud total de punta a punta para la formación camión-acoplado es de 18 metros."
  },
  {
    id: 36,
    category: "camiones",
    question: "¿Cuál es la longitud máxima permitida para un camión simple (chasis solo)?",
    options: [
      "Once metros (11 mts).",
      "Trece metros (13 mts).",
      "Diez metros (10 mts).",
      "Doce metros (12 mts)."
    ],
    correctAnswer: "Once metros (11 mts).",
    explanation: "Para un camión rígido sin acoplado, la longitud reglamentaria máxima permitida es de 11 metros."
  },
  {
    id: 37,
    category: "camiones",
    question: "¿Cuándo una carga se denomina indivisible?",
    options: [
      "Cuando la misma rebase las dimensiones del vehículo que la transporta.",
      "Cuando supera las 10 toneladas de peso bruto.",
      "Cuando consiste en líquidos inflamables o explosivos a granel.",
      "Cuando requiere escolta policial obligatoria."
    ],
    correctAnswer: "Cuando la misma rebase las dimensiones del vehículo que la transporta.",
    explanation: "Carga indivisible es aquella que, por su naturaleza o constitución, no puede ser fraccionada para su transporte y excede el largo o ancho del vehículo."
  },
  {
    id: 38,
    category: "camiones",
    question: "¿Qué longitud máxima puede sobresalir hacia atrás una carga indivisible y cómo se debe señalar?",
    options: [
      "Un metro (1 mt). Colocándose una bandera en el extremo posterior a la carga, la que debe ser roja y blanca de 70 x 50 cm. a rayas oblicuas de 10 cm.",
      "Dos metros (2 mts) con una luz roja permanente en el extremo.",
      "Cincuenta centímetros (50 cm) con un banderín rojo liso de 30 x 30 cm.",
      "Un metro y medio (1,50 mts) con un cartel reflectante amarillo."
    ],
    correctAnswer: "Un metro (1 mt). Colocándose una bandera en el extremo posterior a la carga, la que debe ser roja y blanca de 70 x 50 cm. a rayas oblicuas de 10 cm.",
    explanation: "La carga puede exceder un máximo de 1 metro en la parte posterior, debiendo alertarse de día mediante la bandera reglamentaria a rayas blancas y rojas inclinadas."
  },
  {
    id: 39,
    category: "camiones",
    question: "¿Cuánto pueden exceder las cargas salientes de costado, en zonas urbanas y suburbanas?",
    options: [
      "Pueden exceder un máximo de 20 cm.",
      "Hasta diez centímetros de cada lado.",
      "No pueden exceder absolutamente nada los laterales del vehículo.",
      "Hasta cincuenta centímetros de cada lado."
    ],
    correctAnswer: "Pueden exceder un máximo de 20 cm.",
    explanation: "Las cargas salientes laterales (por ejemplo, espejos o carga especial) no deben superar un máximo de 20 centímetros medidos desde la carrocería."
  },
  {
    id: 40,
    category: "camiones",
    question: "¿Cuál es la velocidad máxima para un camión con una carga útil de hasta 3.000 Kg.?",
    options: [
      "Setenta (70) Km. por hora.",
      "Ochenta (80) Km. por hora.",
      "Sesenta (60) Km. por hora.",
      "Cincuenta (50) Km. por hora."
    ],
    correctAnswer: "Setenta (70) Km. por hora.",
    explanation: "Para vehículos de carga livianos (hasta 3000 kg), el límite máximo de velocidad en rutas es de 70 km/h."
  },
  {
    id: 41,
    category: "camiones",
    question: "¿Cuál es la velocidad máxima para un camión con una carga útil superior a 3.000 Kg.?",
    options: [
      "Cincuenta (50) Km. por hora.",
      "Setenta (70) Km. por hora.",
      "Sesenta (60) Km. por hora.",
      "Cuarenta (40) Km. por hora."
    ],
    correctAnswer: "Cincuenta (50) Km. por hora.",
    explanation: "Para camiones pesados con carga útil de más de 3000 kg, el límite de velocidad máxima desciende a 50 km/h."
  },

  // TRANSPORTE DE EXPLOSIVOS E INFLAMABLES
  {
    id: 42,
    category: "explosivos",
    question: "¿De qué color y dimensiones debe ser la bandera reglamentaria en la parte alta del transporte de explosivos/inflamables?",
    options: [
      "Color rojo de 25 cm por 40 cm.",
      "Color amarillo de 30 cm por 30 cm.",
      "Color blanca con cruz roja de 50 cm por 50 cm.",
      "Rayas oblicuas rojas y amarillas de 20 cm por 30 cm."
    ],
    correctAnswer: "Color rojo de 25 cm por 40 cm.",
    explanation: "Debe portarse una bandera de color rojo liso de 25 x 40 cm colocada en la zona más elevada y visible del vehículo."
  },
  {
    id: 43,
    category: "explosivos",
    question: "¿Cómo debe ser la conexión eléctrica entre el camión de explosivos/inflamables y la tierra?",
    options: [
      "Por medio de una cadena metálica que arrastre en el suelo.",
      "Mediante un cable de cobre conectado a un poste metálico.",
      "A través de neumáticos conductivos especiales únicamente.",
      "No requiere conexión a tierra si el vehículo está en marcha."
    ],
    correctAnswer: "Por medio de una cadena metálica que arrastre en el suelo.",
    explanation: "La cadena metálica disipa de forma constante la energía estática que acumula la carrocería durante la marcha hacia el suelo, evitando posibles chispas catastróficas."
  },
  {
    id: 44,
    category: "explosivos",
    question: "¿Cuál es la altura mínima reglamentaria de las letras del cartel 'Peligro Explosivo'?",
    options: [
      "Siete (7) cms.",
      "Diez (10) cms.",
      "Cinco (5) cms.",
      "Quince (15) cms."
    ],
    correctAnswer: "Siete (7) cms.",
    explanation: "Para que el rótulo de peligro sea legible a la distancia, las letras deben tener una altura mínima de 7 centímetros."
  },
  {
    id: 45,
    category: "explosivos",
    question: "¿Qué características debe reunir el envase para transportar explosivos y/o inflamables?",
    options: [
      "El envase debe ser de metal y cerrado.",
      "Puede ser de plástico reforzado o madera estanca.",
      "Cualquier tambor o bidón con tapa a presión.",
      "Envases de vidrio templado dentro de cajas acolchadas."
    ],
    correctAnswer: "El envase debe ser de metal y cerrado.",
    explanation: "Para evitar fugas o emanaciones y proteger el cargamento contra impactos mecánicos e incendios externos, los envases deben ser herméticos y metálicos."
  },
  {
    id: 46,
    category: "explosivos",
    question: "En caso de detención forzosa de noche en caminos, ¿A qué distancia del vehículo de explosivos/inflamables deben colocarse las balizas?",
    options: [
      "A una distancia de 50 m. a 60 m. (atrás y adelante).",
      "A 30 metros como cualquier otro vehículo.",
      "A 100 metros del camión.",
      "A 10 metros del camión únicamente en la parte trasera."
    ],
    correctAnswer: "A una distancia de 50 m. a 60 m. (atrás y adelante).",
    explanation: "Por la peligrosidad del cargamento, se amplía la zona de advertencia situando balizas de seguridad por delante y detrás del vehículo a una distancia de entre 50 y 60 metros."
  },
  {
    id: 47,
    category: "explosivos",
    question: "En caso de detención forzosa de un transporte de explosivos/inflamables sobre puentes o curvas, ¿Dónde deben ubicarse las balizas?",
    options: [
      "Deben colocarse en los extremos de puentes o curvas.",
      "A 50 metros del camión dentro de la curva.",
      "Únicamente sobre el capot del camión.",
      "A diez metros antes del ingreso al puente."
    ],
    correctAnswer: "Deben colocarse en los extremos de puentes o curvas.",
    explanation: "Para advertir antes de que otros conductores ingresen a la zona sin visibilidad (puente o curva donde está el camión averiado)."
  },
  {
    id: 48,
    category: "explosivos",
    question: "¿Cómo deben ser transportadas herramientas o cualquier elemento metálico en estos vehículos?",
    options: [
      "Deben ser llevadas de manera que no rocen entre sí.",
      "Envueltas en bolsas plásticas individuales en la caja abierta.",
      "Sueltas en la cabina del camión cerca del chofer.",
      "No se permite bajo ningún término llevar herramientas metálicas."
    ],
    correctAnswer: "Deben ser llevadas de manera que no rocen entre si.",
    explanation: "El roce de metales puede generar fricción y chispas térmicas de alta temperatura, capaces de iniciar incendios o detonar gases residuales."
  },
  {
    id: 49,
    category: "explosivos",
    question: "¿Cuál es la velocidad máxima permitida para vehículos que transportan combustible inflamable, explosivos y/o fulminantes?",
    options: [
      "La velocidad máxima de dichos vehículos es de 40 km/h.",
      "Sesenta (60) Km. por hora.",
      "Cincuenta (50) Km. por hora.",
      "Treinta (30) Km. por hora."
    ],
    correctAnswer: "La velocidad máxima de dichos vehículos es de 40 km.",
    explanation: "Por razones extremas de seguridad, estos transportes especiales tienen un límite estricto de velocidad de 40 km/h en cualquier vía."
  },
  {
    id: 50,
    category: "explosivos",
    question: "¿Dónde pueden estacionarse los vehículos que llevan cargas explosivas o inflamables?",
    options: [
      "Pueden estacionarse solamente en zonas rurales y sin población.",
      "En cualquier playa de estacionamiento urbana habilitada para camiones.",
      "En banquinas de autopistas si están alejados de cruces.",
      "En estaciones de servicio del municipio de Merlo."
    ],
    correctAnswer: "Pueden estacionarse solamente en zonas rurales y sin población.",
    explanation: "Está terminantemente prohibido detener o estacionar estos camiones con carga peligrosa en áreas habitadas o cascos urbanos."
  },
  {
    id: 51,
    category: "explosivos",
    question: "¿Hasta después de cuántos días de intensas lluvias no se permite el tránsito pesado en caminos de tierra?",
    options: [
      "Solamente hasta tres (3) días después.",
      "Cinco (5) días después.",
      "Inmediatamente al cesar la lluvia.",
      "Un día después."
    ],
    correctAnswer: "Solamente hasta tres (3) días después.",
    explanation: "El tránsito pesado en caminos rurales de tierra destruye la calzada barrosa, por lo que se veda la circulación hasta 3 días posteriores al cese del temporal."
  },
  {
    id: 52,
    category: "explosivos",
    question: "¿Cuándo deben poseer sistema de frenos propios accionados por el vehículo tractor los acoplados y semiacoplados?",
    options: [
      "Cuando la carga sea mayor de 1500 Kg.",
      "Cuando la carga sea mayor de 500 Kg.",
      "Siempre, sin importar el peso de la carga.",
      "Únicamente cuando transitan por caminos de montaña o pendientes."
    ],
    correctAnswer: "Cuando la carga sea mayor de 1500 Kg.",
    explanation: "Si el acoplado carga más de 1500 kg, debe disponer de un sistema de frenos autónomo que responda a los mandos del camión tractor para evitar el efecto tijera."
  },

  // SISTEMA DE LUCES REGLAMENTARIAS
  {
    id: 53,
    category: "luces",
    question: "¿Cómo debe señalarse la caja, carrocería o carga de un camión cuando esta exceda los dos metros de ancho?",
    options: [
      "Debe llevar en cada ángulo superior, a 10 cm. del borde una luz blanca.",
      "Con una cinta reflectante roja en el paragolpes trasero únicamente.",
      "Con dos luces rojas giratorias en el techo de la cabina.",
      "Llevando encendidas luces antiniebla delanteras permanentemente."
    ],
    correctAnswer: "Debe llevar en cada ángulo superior, a 10 cm. del borde una luz blanca.",
    explanation: "Estas luces sirven para demarcar el gálibo o contorno de altura y ancho del vehículo de carga pesado."
  },
  {
    id: 54,
    category: "luces",
    question: "En semiacoplados o camión con acoplado ¿Qué luces obligatorias debe llevar arriba, en el frente?",
    options: [
      "Tres (3) luces verdes, distantes 20 cm. entre sí.",
      "Dos luces blancas de gran tamaño en la cabina.",
      "Tres luces rojas horizontales indicativas de carga.",
      "Una luz amarilla giratoria en el centro."
    ],
    correctAnswer: "Tres (3) luces verdes, distantes 20 cm. entre sí.",
    explanation: "La presencia de tres luces verdes en la zona superior frontal del camión indica la circulación de una unidad con acoplado."
  },
  {
    id: 55,
    category: "luces",
    question: "Cuando un camión transporta cargas indivisibles o inflamables ¿Qué luz especial debe portar en su parte más alta, visible a una distancia de 200 metros?",
    options: [
      "Una luz roja.",
      "Una luz amarilla giratoria.",
      "Una luz azul parpadeante.",
      "Una potente luz blanca direccional."
    ],
    correctAnswer: "Una luz roja.",
    explanation: "Se debe situar una luz roja de advertencia en el punto más alto del rodado para que sea divisada a la distancia por el resto de los conductores."
  },
  {
    id: 56,
    category: "luces",
    question: "En semiacoplados o combinación de camión y acoplado ¿Qué luces debe llevar en la parte superior trasera?",
    options: [
      "Debe llevar tres (3) luces rojas, horizontales a una distancia de 20 cm. entre sí.",
      "Dos luces rojas en los extremos del chasis.",
      "Tres luces amarillas parpadeantes.",
      "Una luz blanca iluminando la patente del acoplado únicamente."
    ],
    correctAnswer: "Debe llevar tres (3) luces rojas, horizontales a una distancia de 20 cm. entre sí.",
    explanation: "Sirve de advertencia visual posterior indicando que el vehículo que va delante es un camión con acoplado/semiacoplado."
  },
  {
    id: 57,
    category: "luces",
    question: "¿En qué zona está permitido el uso de luces de largo alcance (altas)?",
    options: [
      "Solamente en zona rural.",
      "En avenidas urbanas con poca iluminación pública.",
      "En todo momento que no vengan vehículos de frente.",
      "En autopistas urbanas de Merlo."
    ],
    correctAnswer: "Solamente en zona rural.",
    explanation: "El uso de luces de largo alcance (altas) está estrictamente prohibido en áreas urbanas debido a que encandila y genera peligro para los vehículos que circulan de frente o por delante."
  },

  // CATEGORIA PROFESIONAL TRANSPORTE DE PERSONAS
  {
    id: 58,
    category: "personas",
    question: "¿Entre qué horas rige el sistema de paradas alternadas para ascenso y descenso de pasajeros?",
    options: [
      "Entre las 5 y las 21.",
      "Durante las 24 horas del día.",
      "De 7 a 19 horas.",
      "Entre las 22 y las 6 de la mañana del día siguiente."
    ],
    correctAnswer: "Entre las 5 y las 21.",
    explanation: "El horario habitual para las paradas alternadas de transporte público de pasajeros se da entre las 5:00 y las 21:00 horas."
  },
  {
    id: 59,
    category: "personas",
    question: "¿Cuándo rige el sistema de paradas alternadas y también paradas continuas?",
    options: [
      "Cuando llueve.",
      "En horas pico de tránsito.",
      "Durante los días feriados.",
      "En horarios nocturnos de 22 a 5."
    ],
    correctAnswer: "Cuando llueve.",
    explanation: "Durante jornadas lluviosas se habilita que los colectivos paren de forma continua en cada esquina para facilitar el acceso rápido del pasajero y no dejarlo expuesto a la intemperie."
  },
  {
    id: 60,
    category: "personas",
    question: "¿Dónde debe efectuarse obligatoriamente el ascenso y descenso de los pasajeros?",
    options: [
      "En el borde de la acera.",
      "En la mitad de la calzada si hay embotellamiento.",
      "En cualquier esquina sin importar la cercanía al cordón.",
      "En la bocacalle directamente para agilizar la maniobra."
    ],
    correctAnswer: "En el borde de la acera.",
    explanation: "El colectivo debe arrimarse completamente al cordón (borde de la acera) para evitar que las personas desciendan sobre el asfalto, reduciendo riesgos de accidentes."
  },
  {
    id: 61,
    category: "personas",
    question: "¿Cuál es el tiempo de atraso tolerado en zona urbana o camino de tierra cada diez kilómetros de recorrido?",
    options: [
      "Cinco (5) minutos.",
      "Dos (2) minutos.",
      "Diez (10) minutos.",
      "No se tolera ningún atraso respecto al cronograma."
    ],
    correctAnswer: "Cinco (5) minutos.",
    explanation: "Para zonas urbanas o de difícil transitabilidad (caminos de tierra), el reglamento tolera un margen de atraso de 5 minutos por cada 10 km de recorrido."
  },
  {
    id: 62,
    category: "personas",
    question: "¿Cuándo deja el conductor de levantar pasajeros que esperan en lugares autorizados?",
    options: [
      "Cuando la capacidad está colmada.",
      "Cuando el conductor registra un retraso en el horario de ruta.",
      "Durante la noche a partir de las 22 horas.",
      "Cuando hay manifestaciones en la calle."
    ],
    correctAnswer: "Cuando la capacidad está colmada.",
    explanation: "Por seguridad de los pasajeros y estabilidad del colectivo, si la capacidad de transporte está completa, no se deben admitir más pasajeros."
  },
  {
    id: 63,
    category: "personas",
    question: "¿Cuál es el tiempo de retraso tolerado en rutas y caminos cada diez kilómetros de recorrido?",
    options: [
      "Dos (2) minutos.",
      "Cinco (5) minutos.",
      "Un minuto.",
      "Tres (3) minutos."
    ],
    correctAnswer: "Dos (2) minutos.",
    explanation: "En rutas pavimentadas y calzadas interurbanas veloces, el margen de demora tolerable es más estricto, permitiéndose solo 2 minutos por cada 10 km de trayecto."
  },
  {
    id: 64,
    category: "personas",
    question: "En los servicios urbanos ¿Se puede llevar pasajeros de pie?",
    options: [
      "Si. En proporción igual al número de asientos.",
      "No. Está totalmente prohibido llevar pasajeros parados.",
      "Sí, sin límite de cantidad mientras ingresen en el colectivo.",
      "Sí, hasta un máximo de diez personas por unidad."
    ],
    correctAnswer: "Si. En proporción igual al número de asientos.",
    explanation: "En líneas urbanas, la reglamentación consiente transportar pasajeros de pie hasta una cantidad equivalente al total de asientos de la unidad."
  },
  {
    id: 65,
    category: "personas",
    question: "En los servicios interurbanos ¿Se puede llevar pasajeros de pie en casos excepcionales?",
    options: [
      "Si. Hasta un 25% de la capacidad de los asientos.",
      "No, en servicios de media y larga distancia no se permiten pasajeros parados bajo ningún motivo.",
      "Sí, hasta completar el pasillo central sin límites porcentuales.",
      "Sí, hasta el 50% de la capacidad de los asientos."
    ],
    correctAnswer: "Si. Hasta un 25% de la capacidad de los asientos.",
    explanation: "En servicios interurbanos se tolera de forma excepcional un excedente de pasajeros de pie de hasta un 25% de los asientos disponibles."
  },
  {
    id: 66,
    category: "personas",
    question: "¿Cuándo los servicios interurbanos de transporte de pasajeros deben estar dotados de dos (2) conductores?",
    options: [
      "Cuando el recorrido exceda los 200 kilómetros.",
      "En viajes nocturnos de cualquier distancia.",
      "Cuando el colectivo viaja con pasaje completo.",
      "Siempre que se transite por rutas nacionales de la provincia."
    ],
    correctAnswer: "Cuando el recorrido exceda los 200 kilómetros.",
    explanation: "A partir de los 200 km de trayecto, es obligatorio contar con un chofer acompañante para realizar los relevos de descanso reglamentarios."
  },
  {
    id: 67,
    category: "personas",
    question: "¿El pasajero podrá llevar consigo animales vivos en el transporte público?",
    options: [
      "No podrán llevar ningún tipo de animales.",
      "Sí, siempre que viajen en jaulas transportadoras homologadas.",
      "Solo animales domésticos de tamaño pequeño.",
      "Sí, pero abonando medio pasaje adicional."
    ],
    correctAnswer: "No podrán llevar ningún tipo de animales.",
    explanation: "Por cuestiones de higiene, seguridad y comodidad general del pasaje, no se permite subir con animales de ningún tipo al transporte público (salvo la excepción de perros guía de asistencia)."
  },
  {
    id: 68,
    category: "personas",
    question: "¿Por qué razón justificada pueden apartarse los colectivos de su recorrido o hacer abandono del mismo?",
    options: [
      "Por un accidente donde fue participante y llevar los accidentados a asistencias hospitalarias.",
      "Para cargar combustible en estaciones de servicio fuera de ruta.",
      "Si el conductor finaliza su turno de trabajo.",
      "Para esquivar congestiones de tránsito ocasionales en calles secundarias."
    ],
    correctAnswer: "Por un accidente donde fue participante y llevar los accidentados a asistencias hospitalarias.",
    explanation: "La única justificación legal para interrumpir el servicio regular de pasajeros es la urgencia extrema de socorrer y trasladar heridos de un siniestro donde el vehículo estuvo involucrado."
  },
  {
    id: 69,
    category: "personas",
    question: "¿Con quiénes tiene prioridad de paso el transporte de pasajeros en toda circunstancia?",
    options: [
      "Con todos exceptuando peatones, ambulancias, policías y bomberos.",
      "Tiene prioridad de paso frente a peatones y ciclistas.",
      "Tiene prioridad absoluta, incluso sobre ambulancias y policías.",
      "Únicamente sobre camiones pesados y motocicletas."
    ],
    correctAnswer: "Con todos exceptuando peatones, ambulancias, policías y bomberos.",
    explanation: "El colectivo de personas cuenta con prioridad frente a otros vehículos particulares, pero debe respetar la prioridad del peatón y de vehículos de emergencia con sirena activa."
  },
  {
    id: 70,
    category: "personas",
    question: "¿Cuál es la velocidad máxima precaucional permitida para colectivos en zona urbana?",
    options: [
      "Cuarenta (40) kilómetros por hora.",
      "Cincuenta (50) kilómetros por hora.",
      "Treinta (30) kilómetros por hora.",
      "Sesenta (60) kilómetros por hora."
    ],
    correctAnswer: "Cuarenta (40) kilómetros por hora.",
    explanation: "La velocidad máxima de precaución del transporte de pasajeros en el ejido urbano es de 40 km/h."
  },
  {
    id: 71,
    category: "personas",
    question: "¿Cuál es la velocidad máxima precaucional permitida en caminos y rutas para el transporte de personas?",
    options: [
      "De 70 a 75 kilómetros por hora.",
      "Ochenta (80) kilómetros por hora.",
      "Noventa (90) kilómetros por hora.",
      "Sesenta (60) kilómetros por hora."
    ],
    correctAnswer: "De 70 a 75 kilómetros por hora.",
    explanation: "El manual fija un límite específico de velocidad precaucional en tramos de ruta de 70 a 75 km/h."
  },
  {
    id: 72,
    category: "personas",
    question: "¿Qué actitud debe asumir el conductor cuando el servicio queda interrumpido por desperfectos mecánicos o intransitabilidad por lluvias?",
    options: [
      "Debe arbitrar los medios para que el pasaje llegue a destino o en su defecto devolver el dinero correspondiente.",
      "Dejar a los pasajeros en el lugar y marcharse a buscar auxilio.",
      "Exigir a los pasajeros que desciendan y busquen transporte por sus propios medios sin reembolso.",
      "Esperar dentro de la unidad de forma indefinida hasta el arribo del auxilio mecánico municipal."
    ],
    correctAnswer: "Debe arbitrar los medios para que el pasaje llegue a destino o en su defecto devolver el dinero correspondiente.",
    explanation: "La empresa concesionaria y el chofer son responsables de garantizar el traslado a destino final de los pasajeros afectados o, en su defecto, reintegrar la tarifa del pasaje."
  },
  {
    id: 73,
    category: "personas",
    question: "¿Cómo debe proceder el conductor en rutas y caminos si encuentra animales sueltos sobre los mismos?",
    options: [
      "Transitar con precaución- Avisar de inmediato a la Policía (puesto caminero más próximo)",
      "Acelerar y tocar bocina fuertemente para espantarlos.",
      "Detener el colectivo, descender y arrear los animales fuera de la calzada.",
      "Continuar la marcha normalmente sin alterar la velocidad."
    ],
    correctAnswer: "Transitar con precaución- Avisar de inmediato a la Policía (puesto caminero más próximo)",
    explanation: "Ante la presencia de ganado o animales sueltos en ruta, se debe aminorar la marcha preventivamente y radicar la denuncia de inmediato en la fuerza policial de caminos."
  },
  {
    id: 74,
    category: "personas",
    question: "¿Cómo debe cruzar un paso ferroviario durante el día?",
    options: [
      "Detener el vehículo y mirar a ambos lados.",
      "Cruzar lentamente sin detenerse si las barreras están levantadas.",
      "Tocar bocina y avanzar con rapidez para cruzar la vía.",
      "Aminorar la velocidad a 20 km/h y avanzar mirando a un solo lado."
    ],
    correctAnswer: "Detener el vehículo y mirar a ambos lados.",
    explanation: "De día es obligatorio frenar a cero la marcha del vehículo antes de cruzar los rieles del tren, inspeccionando visualmente ambos sentidos de la vía."
  },
  {
    id: 75,
    category: "personas",
    question: "¿Cómo debe cruzar un paso ferroviario durante la noche?",
    options: [
      "Previo a escuchar y mirar hacia ambos lados, lo hace a 15 km. por hora, en cambio.",
      "Detenerse por completo de forma obligatoria durante al menos un minuto antes de avanzar.",
      "Hacer destello de luces altas y cruzar velozmente en punto muerto.",
      "Con las luces del habitáculo encendidas a una velocidad constante de 30 km/h."
    ],
    correctAnswer: "Previo a escuchar y mirar hacia ambos lados, lo hace a 15 km. por hora, en cambio.",
    explanation: "De noche, además de mirar, se debe aguzar el oído con las ventanillas bajas, y realizar el cruce a baja velocidad (15 km/h) con un cambio de marcha engranado (sin apretar el embrague ni en punto muerto)."
  },
  {
    id: 76,
    category: "personas",
    question: "Además de la licencia y trámites comunes, ¿Qué otro requisito habilitante debe cumplimentar el conductor de transporte público?",
    options: [
      "Obtener la libreta Sanitaria.",
      "Tener un certificado de antecedentes penales provincial únicamente.",
      "Un examen de aptitud física de la Cruz Roja.",
      "Estar afiliado obligatoriamente al sindicato de choferes."
    ],
    correctAnswer: "Obtener la libreta Sanitaria.",
    explanation: "Es requisito de salud e higiene pública ineludible que todo chofer profesional de transporte de pasajeros posea su correspondiente Libreta Sanitaria al día."
  },
  // PREGUNTAS TÍPICAS DE EXAMEN DE MANEJO EN ARGENTINA
  {
    id: 77,
    category: "general",
    question: "¿Cuál es el límite permitido de alcohol en sangre para conducir cualquier tipo de vehículo motorizado en la Provincia de Buenos Aires (según la ley de Alcohol Cero)?",
    options: [
      "0,0 gramos por litro de sangre (tolerancia cero).",
      "0,5 gramos por litro de sangre.",
      "0,2 gramos por litro de sangre.",
      "0,8 gramos por litro de sangre."
    ],
    correctAnswer: "0,0 gramos por litro de sangre (tolerancia cero).",
    explanation: "En la Provincia de Buenos Aires rige la Ley de Alcohol Cero (N° 15.402), la cual establece la prohibición total de conducir con cualquier graduación de alcohol en sangre superior a cero para todas las categorías de conductores."
  },
  {
    id: 78,
    category: "general",
    question: "¿Cuál es la velocidad máxima permitida, con carácter general, en calles urbanas si no hay señalización que indique lo contrario?",
    options: [
      "40 km/h.",
      "50 km/h.",
      "60 km/h.",
      "30 km/h."
    ],
    correctAnswer: "40 km/h.",
    explanation: "De acuerdo con la Ley Nacional de Tránsito de Argentina (N° 24.449), el límite máximo de velocidad en las calles urbanas es de 40 km/h."
  },
  {
    id: 79,
    category: "general",
    question: "¿Cuál es la velocidad máxima permitida, con carácter general, en avenidas urbanas en la República Argentina?",
    options: [
      "60 km/h.",
      "50 km/h.",
      "70 km/h.",
      "40 km/h."
    ],
    correctAnswer: "60 km/h.",
    explanation: "La velocidad máxima de circulación permitida con carácter general en las avenidas de zonas urbanas es de 60 km/h."
  },
  {
    id: 80,
    category: "general",
    question: "¿Cuál es la velocidad máxima de circulación para automóviles particulares en autopistas de la Provincia de Buenos Aires y a nivel nacional?",
    options: [
      "130 km/h.",
      "120 km/h.",
      "110 km/h.",
      "100 km/h."
    ],
    correctAnswer: "130 km/h.",
    explanation: "La Ley de Tránsito nacional establece un límite máximo de velocidad de 130 km/h para automóviles particulares y motocicletas en las autopistas."
  },
  {
    id: 81,
    category: "general",
    question: "¿Cuál es la velocidad máxima de circulación para automóviles particulares en semiautopistas o autovías en Argentina?",
    options: [
      "110 km/h.",
      "120 km/h.",
      "130 km/h.",
      "90 km/h."
    ],
    correctAnswer: "110 km/h.",
    explanation: "En semiautopistas o autovías de doble mano y cruces a nivel limitados, la velocidad máxima para automóviles particulares es de 110 km/h."
  },
  {
    id: 82,
    category: "general",
    question: "¿Cuál es la velocidad mínima permitida en autopistas y semiautopistas?",
    options: [
      "La mitad de la velocidad máxima permitida para cada tipo de vehículo.",
      "40 km/h en todos los carriles.",
      "60 km/h de manera absoluta.",
      "No existe una velocidad mínima, depende de la precaución."
    ],
    correctAnswer: "La mitad de la velocidad máxima permitida para cada tipo de vehículo.",
    explanation: "Por razones de fluidez y seguridad, los límites mínimos de velocidad corresponden a la mitad del máximo establecido para el tipo de calzada y de vehículo (por ejemplo, en autopista con máxima de 130 km/h, la mínima es 65 km/h)."
  },
  {
    id: 83,
    category: "general",
    question: "¿Qué indica la presencia de una doble línea amarilla continua pintada en el centro de la calzada?",
    options: [
      "Prohibición absoluta de trasponerla o realizar sobrepasos de vehículos en ambos sentidos.",
      "Habilitación para sobrepasar únicamente en horas del día.",
      "Carril exclusivo para transporte público de pasajeros.",
      "Divisor estético sin penalidad legal en caso de maniobra."
    ],
    correctAnswer: "Prohibición absoluta de trasponerla o realizar sobrepasos de vehículos en ambos sentidos.",
    explanation: "La doble línea amarilla continua representa un muro virtual. Está terminantemente prohibido cruzarla para girar a la izquierda, cambiar de carril o adelantarse."
  },
  {
    id: 84,
    category: "prioridades",
    question: "Según la Ley de Tránsito Argentina, ¿quién tiene prioridad de paso en una rotonda?",
    options: [
      "El vehículo que circula por dentro de la rotonda sobre el que intenta ingresar.",
      "El vehículo que va a ingresar a la rotonda.",
      "El vehículo que circula a mayor velocidad.",
      "El vehículo de mayor tamaño o peso bruto."
    ],
    correctAnswer: "El vehículo que circula por dentro de la rotonda sobre el que intenta ingresar.",
    explanation: "A nivel nacional, la regla general es que el vehículo que ya está circulando dentro de la rotonda tiene la prioridad de paso absoluta sobre el que intenta ingresar (debiendo este último detenerse)."
  },
  {
    id: 85,
    category: "general",
    question: "¿Quiénes tienen la obligación de utilizar el cinturón de seguridad dentro de un automóvil en movimiento?",
    options: [
      "Todos los ocupantes del vehículo en todas las plazas (delanteras y traseras).",
      "Únicamente el conductor y el acompañante delantero.",
      "Solo el conductor del vehículo.",
      "Los ocupantes que viajen en rutas nacionales únicamente."
    ],
    correctAnswer: "Todos los ocupantes del vehículo en todas las plazas (delanteras y traseras).",
    explanation: "El cinturón de seguridad es de uso obligatorio para todos los pasajeros en todas las plazas habilitadas dentro del rodado, sin excepción."
  },
  {
    id: 86,
    category: "general",
    question: "En una motocicleta o ciclomotor, ¿quién debe utilizar el casco protector homologado?",
    options: [
      "Obligatoriamente tanto el conductor como el acompañante.",
      "Únicamente el conductor del rodado.",
      "Únicamente el acompañante si es menor de edad.",
      "Su uso es opcional dentro del casco urbano del municipio."
    ],
    correctAnswer: "Obligatoriamente tanto el conductor como el acompañante.",
    explanation: "Tanto el conductor como el acompañante deben viajar con el casco de protección reglamentario debidamente colocado y abrochado para circular."
  },
  {
    id: 87,
    category: "general",
    question: "¿En qué circunstancia se deben encender las luces bajas de un vehículo en circulación?",
    options: [
      "De forma obligatoria las 24 horas del día en rutas nacionales y provinciales, y en el ámbito urbano según la jurisdicción.",
      "Únicamente desde el atardecer hasta el amanecer.",
      "Solo cuando llueve o hay niebla densa en el camino.",
      "Su uso es obligatorio únicamente para vehículos profesionales."
    ],
    correctAnswer: "De forma obligatoria las 24 horas del día en rutas nacionales y provinciales, y en el ámbito urbano según la jurisdicción.",
    explanation: "Las luces bajas (de proyección diurna o de servicio) deben estar encendidas de forma permanente durante las 24 horas en rutas, independientemente de las condiciones de visibilidad."
  },
  {
    id: 88,
    category: "general",
    question: "¿A partir de qué edad está permitido que un menor de edad viaje en el asiento del acompañante delantero?",
    options: [
      "A partir de los 10 años, debiendo utilizar el cinturón de seguridad reglamentario.",
      "A partir de los 5 años en silla de retención infantil.",
      "A partir de los 12 años únicamente.",
      "No existe límite de edad mientras sea acompañado por sus padres."
    ],
    correctAnswer: "A partir de los 10 años, debiendo utilizar el cinturón de seguridad reglamentario.",
    explanation: "La reglamentación de tránsito establece que los menores de 10 años deben viajar obligatoriamente en el asiento trasero utilizando los sistemas de retención adecuados a su peso y estatura."
  },
  {
    id: 89,
    category: "general",
    question: "¿Qué indica una señal de reglamentación vial que posee forma circular, fondo blanco, borde rojo y una banda diagonal roja cruzada?",
    options: [
      "Una prohibición de realizar la maniobra indicada.",
      "Una recomendación de velocidad segura.",
      "Una obligación de avanzar en ese sentido.",
      "Un peligro latente en el camino."
    ],
    correctAnswer: "Una prohibición de realizar la maniobra indicada.",
    explanation: "Las señales de reglamentación o prescripción circulares con borde y diagonal roja indican prohibiciones estrictas (ej. Prohibido girar, Prohibido estacionar)."
  },
  {
    id: 90,
    category: "general",
    question: "¿Qué forma y color tienen las señales de prevención o advertencia de peligro en la señalización argentina?",
    options: [
      "Forma de rombo con fondo amarillo y bordes/símbolos de color negro.",
      "Forma circular con fondo blanco y borde de color rojo.",
      "Forma rectangular con fondo azul e iconos blancos.",
      "Forma triangular con fondo verde y bordes blancos."
    ],
    correctAnswer: "Forma de rombo con fondo amarillo y bordes/símbolos de color negro.",
    explanation: "Las señales preventivas o de advertencia física del camino son rombos amarillos con grafismos negros (salvo contadas excepciones como la Cruz de San Andrés)."
  },
  {
    id: 91,
    category: "general",
    question: "Ante la señal reglamentaria circular azul con la silueta de un neumático con cadenas en color blanco, ¿qué obligación tiene el conductor?",
    options: [
      "Uso obligatorio de cadenas de nieve en las ruedas del vehículo debido a tramos congelados o resbaladizos.",
      "Prohibición de circular con neumáticos de verano.",
      "Obligación de inflar los neumáticos a la presión indicada por el manual.",
      "Carril reservado para vehículos con tracción 4x4 únicamente."
    ],
    correctAnswer: "Uso obligatorio de cadenas de nieve en las ruedas del vehículo debido a tramos congelados o resbaladizos.",
    explanation: "La señal 'Uso Obligatorio de Cadenas' es de reglamentación (tipo obligación) y compele a colocar cadenas metálicas o textiles para garantizar la adherencia en caminos nevados o con hielo."
  },
  {
    id: 92,
    category: "general",
    question: "Al observar una señal preventiva con forma de rombo amarillo que contiene una silueta negra de un obrero paleando tierra, ¿qué indica?",
    options: [
      "Presencia de obras en la calzada, hombres trabajando y posible personal dirigiendo tránsito.",
      "Zona autorizada para actividades agrícolas de labranza.",
      "Prohibición de paso a peatones en la calzada.",
      "Fin de zona urbana y comienzo de caminos de tierra."
    ],
    correctAnswer: "Presencia de obras en la calzada, hombres trabajando y posible personal dirigiendo tránsito.",
    explanation: "La señal preventiva de 'Obras' alerta sobre la presencia de personal y maquinarias operando sobre la calzada o en banquinas, requiriendo velocidad precaucional."
  },
  {
    id: 93,
    category: "prioridades",
    question: "Al aproximarse a un cruce con una señal vial de 'Ceda el Paso', ¿cuál es el comportamiento reglamentario exigido al conductor?",
    options: [
      "Reducir la velocidad y, si es necesario, detenerse por completo para ceder el paso a los vehículos que transitan por la otra vía.",
      "Acelerar para cruzar la intersección antes de que lleguen otros vehículos.",
      "Tocar bocina dos veces y continuar la marcha sin frenar.",
      "Detenerse obligatoriamente durante tres segundos y luego avanzar siempre."
    ],
    correctAnswer: "Reducir la velocidad y, si es necesario, detenerse por completo para ceder el paso a los vehículos que transitan por la otra vía.",
    explanation: "A diferencia del PARE que exige detención a cero siempre, la señal de 'Ceda el Paso' compele a reducir la velocidad y detenerse solo en caso de que circulen vehículos con prioridad por la vía transversal."
  },
  {
    id: 94,
    category: "general",
    question: "¿En qué casos está permitido hacer uso de la bocina (avisador acústico) del vehículo en zonas urbanas?",
    options: [
      "Únicamente para evitar un accidente inminente o en caso de emergencias médicas justificadas.",
      "Para saludar a peatones o avisar a otros conductores que el semáforo abrió en verde.",
      "Para exigir que los peatones despejen la senda peatonal rápido.",
      "Siempre que se transite a velocidades superiores a 40 km/h."
    ],
    correctAnswer: "Únicamente para evitar un accidente inminente o en caso de emergencias médicas justificadas.",
    explanation: "El uso de la bocina está restringido en zonas urbanas para mitigar la contaminación sonora, limitándose exclusivamente a emergencias críticas y prevención de accidentes graves."
  },
  {
    id: 95,
    category: "general",
    question: "Adicionalmente, ¿qué indica la señal de reglamentación circular azul con el número '35' escrito en color blanco?",
    options: [
      "Velocidad mínima permitida de 35 km/h.",
      "Velocidad máxima permitida de 35 km/h.",
      "Límite de peso máximo por eje de 3,5 toneladas.",
      "Distancia mínima de seguimiento recomendada de 35 metros."
    ],
    correctAnswer: "Velocidad mínima permitida de 35 km/h.",
    explanation: "Las señales circulares de color azul con números blancos indican una obligación de circular a una velocidad igual o superior a la indicada (velocidad mínima permitida)."
  }
];
