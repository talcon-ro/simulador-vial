// ==========================================================================
// BASE DE DATOS DE TEMAS DEL MANUAL DE TRÁNSITO
// ==========================================================================
const STUDY_TOPICS = [
  {
    id: "tema-semaforos",
    title: "1. Semáforos y Luces de Tránsito",
    category: "Semáforos",
    content: `
      <p>Los semáforos son dispositivos de control de tránsito que regulan la prioridad de paso en las intersecciones viales de forma luminosa y automatizada. El manual de la Municipalidad de Merlo establece significados precisos y sus equivalencias con las señas del agente de tránsito.</p>
      
      <h3>Significado de las Luces y Equivalencias</h3>
      <table>
        <thead>
          <tr>
            <th>Luz del Semáforo</th>
            <th>Significado Reglamentario</th>
            <th>Equivalencia con el Agente de Tránsito</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Luz Verde</strong></td>
            <td>Autoriza a avanzar a peatones y conductores.</td>
            <td><strong>Agente visto de costado:</strong> Indica vía libre, permitiendo el avance.</td>
          </tr>
          <tr>
            <td><strong>Luz Amarilla</strong></td>
            <td>Indica precaución. Los conductores deben continuar la marcha solo si ya han iniciado el cruce de la intersección. Caso contrario, deben detener el vehículo de forma segura.</td>
            <td><strong>Agente con los brazos levantados:</strong> Alerta de cambio de sentido de circulación; ordena detenerse a quienes no han ingresado al cruce.</td>
          </tr>
          <tr>
            <td><strong>Luz Roja</strong></td>
            <td>Obligación ineludible de detener el vehículo por completo antes de la senda peatonal o línea de detención.</td>
            <td><strong>Agente visto de frente o de espalda:</strong> Indica detención absoluta para peatones y conductores.</td>
          </tr>
        </tbody>
      </table>

      <h3>Semáforos Especiales</h3>
      <ul>
        <li><strong>Semáforos con flechas de giro:</strong> Regulan los giros a la izquierda. Una flecha roja indica la prohibición estricta de girar a la izquierda, mientras que una flecha verde habilita el giro en esa dirección de forma segura.</li>
        <li><strong>Semáforos peatonales:</strong> Dirigidos exclusivamente a quienes cruzan a pie. La silueta roja inmóvil indica la prohibición de cruzar. La silueta blanca o azul en actitud de marcha autoriza el cruce peatonal.</li>
        <li><strong>Luces intermitentes:</strong>
          <ul>
            <li><strong>Luz Roja Intermitente:</strong> Indica peligro extremo. El conductor debe detenerse por completo y luego, solo si no viene nadie, reanudar la marcha con precaución.</li>
            <li><strong>Luz Amarilla Intermitente:</strong> Indica precaución general. Permite avanzar con velocidad reducida y prestando suma atención al cruce.</li>
          </ul>
        </li>
      </ul>
    `
  },
  {
    id: "tema-prioridades",
    title: "2. Prioridades y Derecho de Paso",
    category: "Prioridades",
    content: `
      <p>El ordenamiento vehicular de Merlo se basa en reglas claras de prioridad de cruce en esquinas y caminos para evitar colisiones y organizar el flujo del tránsito.</p>
      
      <h3>Regla General: La Derecha</h3>
      <p>En calles de igual jerarquía, la prioridad absoluta de paso corresponde siempre al <strong>vehículo que se encuentra a la derecha</strong> del otro en la bocacalle. Quien circula por la izquierda debe aminorar la marcha y ceder el paso.</p>

      <h3>Excepciones de Prioridad Absoluta</h3>
      <p>La prioridad de la derecha se pierde obligatoriamente en las siguientes circunstancias especiales:</p>
      <ol>
        <li><strong>Peatones:</strong> Tienen derecho de paso absoluto en zona urbana, inclusive en cruces que no posean senda peatonal pintada.</li>
        <li><strong>Cruce con Ruta o Camino Principal:</strong> Tienen prioridad los vehículos que circulan por la ruta o calzada principal frente a los que intentan ingresar desde calles laterales.</li>
        <li><strong>Camino Obstruido:</strong> Ante una obstrucción en el carril, la prioridad de paso es del vehículo que circula por el carril libre, conservando su mano original.</li>
        <li><strong>Pendientes viales:</strong> En cuestas empinadas de un solo carril, el derecho de paso corresponde al <strong>vehículo que asciende (sube)</strong>, debido a la complejidad que representa reanudar la marcha cuesta arriba.</li>
        <li><strong>Rotondas:</strong> Tienen prioridad el vehículo que circula dentro de ella y también la prioridad de salida. Según el texto del manual de Merlo: <em>"Tienen prioridad el vehículo que ingresa a la rotonda y también el que sale"</em>.</li>
        <li><strong>Servicios de Emergencia:</strong> Tienen prioridad de paso absoluta los vehículos de servicio público activos en emergencia: <strong>Ambulancias, Policías y Bomberos</strong>.</li>
        <li><strong>Transporte de Personas:</strong> Los vehículos colectivos de transporte de pasajeros tienen prioridad de paso reglamentaria sobre los automóviles particulares, motocicletas y camiones de carga.</li>
      </ol>

      <div style="background-color: rgba(204, 0, 0, 0.08); border-left: 4px solid var(--red-light); padding: 1rem; border-radius: 6px; margin: 1.5rem 0;">
        <strong>¡Importante!:</strong> Al girar para incorporarse a la circulación de una calle en el mismo sentido que otro que ya está en ella, la prioridad pertenece al <strong>vehículo que ya está circulando</strong> en la calzada.
      </div>
    `
  },
  {
    id: "tema-giros",
    title: "3. Encarrilamiento y Giros",
    category: "Movilidad",
    content: `
      <p>Realizar giros y maniobras de cambio de carril requiere anticipación y el uso obligatorio del sistema de luces direccionales para alertar a otros conductores.</p>

      <h3>Conceptos de Circulación</h3>
      <ul>
        <li><strong>¿Qué es un carril?:</strong> De acuerdo con el manual, se define operativamente como <strong>la mano de circulación</strong>.</li>
        <li><strong>Posicionamiento para Giro Izquierdo:</strong> Para efectuar un giro hacia el lado izquierdo de forma segura, el conductor debe colocarse obligatoriamente en el <strong>carril de la izquierda</strong>.</li>
        <li><strong>Anticipación obligatoria:</strong> Antes de llegar a una esquina para efectuar un giro (tanto a la izquierda como a la derecha), es obligatorio acomodar el vehículo en la mano correspondiente <strong>30 metros antes</strong> de iniciar la maniobra y realizar las luces de giro respectivas.</li>
      </ul>

      <h3>Infracción de Giro en U</h3>
      <p>Si un conductor cambia de dirección girando 180 grados sobre la misma arteria vial, está cometiendo la infracción grave de <strong>Girar en U</strong>. Esta maniobra está estrictamente prohibida en zonas urbanas porque bloquea ambos sentidos de circulación y causa colisiones de gravedad.</p>
    `
  },
  {
    id: "tema-adelantamiento",
    title: "4. Reglas de Adelantamiento",
    category: "Movilidad",
    content: `
      <p>El sobrepaso o adelantamiento es una maniobra riesgosa que consiste en sobrepasar la línea de marcha de un vehículo precedente invadiendo temporalmente el carril contrario o adyacente.</p>

      <h3>Zonas Autorizadas e Indicadores</h3>
      <ul>
        <li><strong>Tramos Habilitados:</strong> El adelantamiento está permitido <strong>solamente en tramos rectos</strong> de la calzada donde la visibilidad sea óptima.</li>
        <li><strong>Demarcación Horizontal:</strong> La marcación sobre el pavimento que habilita formalmente a realizar un adelantamiento a otro vehículo es la <strong>línea discontinua</strong>. Cruzar una doble línea continua o línea continua simple amarilla está estrictamente prohibido.</li>
        <li><strong>Señalización Nocturna:</strong> Para advertir al vehículo que circula adelante que se va a realizar un sobrepaso en horas de la noche, se debe utilizar la <strong>luz larga en guiñada</strong> rápida.</li>
        <li><strong>Adelantamiento en Rotondas:</strong> Está permitido realizar sobrepasos dentro de una rotonda giratoria, debiendo hacerse únicamente por el <strong>lado izquierdo</strong> del vehículo sobrepasado.</li>
      </ul>

      <h3>Lugares donde está PROHIBIDO Adelantar</h3>
      <p>Está terminantemente prohibido realizar adelantamientos en:</p>
      <ul>
        <li>Puentes viales</li>
        <li>Curvas pronunciadas</li>
        <li>Barreras de pasos a nivel ferroviarios</li>
        <li>Bocacalles (esquinas)</li>
        <li>Rampas de acceso</li>
        <li>Túneles viales</li>
      </ul>
    `
  },
  {
    id: "tema-estacionamiento",
    title: "5. Estacionamiento y Distancias de Seguridad",
    category: "Estacionamiento",
    content: `
      <p>El estacionamiento ordenado y el mantenimiento de una distancia de seguridad prudencial evitan siniestros y congestión en las calles urbanas.</p>

      <h3>Normas de Estacionamiento</h3>
      <ul>
        <li><strong>Distancia a las esquinas:</strong> Está prohibido estacionar vehículos a una distancia menor de <strong>cinco (5) metros</strong> de la línea de edificación de la calle transversal. Esto asegura visibilidad de cruce para peatones y autos en la intersección.</li>
        <li><strong>Distancia entre vehículos estacionados:</strong> En zonas urbanas, al estacionar coches a lo largo del cordón (acera), se debe mantener un espacio libre mínimo de <strong>cincuenta (50) centímetros</strong> entre cada coche para permitir maniobras de salida sin golpear paragolpes.</li>
      </ul>

      <h3>Distancia de Seguimiento en Marcha</h3>
      <p>Para evitar colisiones por alcance trasero en caso de frenadas de emergencia, la distancia reglamentaria que se debe mantener respecto al vehículo precedente en circulación se calcula de forma proporcional a la velocidad de marcha:</p>
      <div style="background-color: rgba(11, 88, 202, 0.08); border-left: 4px solid var(--primary-color); padding: 1.25rem; border-radius: 8px; margin: 1.5rem 0; font-weight: 600;">
        Fórmula del Manual: A mayor velocidad, mayor distancia. Se debe mantener 1 metro de distancia por cada kilómetro de velocidad de marcha.
      </div>
      <p><strong>Ejemplo práctico:</strong> Si circula a una velocidad de 60 km/h en una avenida o ruta, debe mantener una separación mínima de 60 metros con respecto al coche de adelante.</p>
    `
  },
  {
    id: "tema-frenado",
    title: "6. Distancia de Seguridad, Balizas y Frenado",
    category: "Frenado",
    content: `
      <p>El correcto uso de las balizas portátiles de emergencia y las técnicas de frenado en superficies de baja adherencia son cruciales ante imprevistos en ruta.</p>

      <h3>Señalización de Emergencia (Balizas)</h3>
      <p>En caso de detención forzosa por avería mecánica en la calzada, se deben situar las balizas portátiles para alertar a los conductores:</p>
      <ul>
        <li><strong>Condiciones normales:</strong> Las balizas deben colocarse a una distancia mayor de <strong>30 metros</strong> del vehículo detenido.</li>
        <li><strong>Noches húmedas y lluviosas:</strong> Las balizas deben situarse al <strong>doble de distancia</strong> que en condiciones normales (es decir, a más de 60 metros) debido a la reducción de visibilidad y al aumento de distancia de frenado de los autos.</li>
        <li><strong>Detención en lugares peligrosos:</strong> En caso de quedar detenido de forma forzosa sobre puentes, curvas pronunciadas, cuestas, etc., las balizas deben colocarse <strong>en los extremos de dichos lugares</strong> para dar preaviso antes de ingresar a la zona sin visibilidad.</li>
      </ul>

      <h3>Técnicas de Frenado</h3>
      <ul>
        <li><strong>Caminos resbaladizos (Lluvia o Barro):</strong> Para frenar un vehículo sin riesgos de derrape, se debe <strong>efectuar rebaje de marcha</strong> (freno motor) y evitar por completo frenar de manera brusca.</li>
        <li><strong>Frenado en condiciones normales:</strong> Al disponerse a frenar regularmente, la precaución a adoptar es <strong>observar por el espejo retrovisor</strong> y hacer la seña manual reglamentaria (brazo extendido moviéndose verticalmente) para advertir a los vehículos de atrás.</li>
      </ul>

      <h3>Vehículos conducidos por Personas Sordas (Hipoacúsicas)</h3>
      <p>Para la circulación segura de conductores con hipoacusia, se establece una identificación visual reglamentaria obligatoria:</p>
      <p>El vehículo debe portar una chapa identificatoria de <strong>30 cm de largo por 8 cm de ancho</strong>, pintada a cuadros en colores <strong>amarillo y rojo alternativamente</strong>. Se debe colocar una chapa en la mitad de la parte posterior del vehículo y dos chapas de idénticas dimensiones en cada guardabarro delantero. Adicionalmente, deben contar con <strong>tres luces blancas</strong> que iluminen las respectivas chapas.</p>
    `
  },
  {
    id: "tema-camiones",
    title: "7. Categoría Profesional: Camiones",
    category: "Profesional",
    content: `
      <p>Los conductores profesionales de camiones de carga pesada deben respetar límites específicos de dimensiones, cargas y velocidades para asegurar la estabilidad vial.</p>

      <h3>Dimensiones Máximas Permitidas</h3>
      <ul>
        <li><strong>Ancho máximo:</strong> Para camiones simples, acoplados o semirremolques, el ancho límite es de <strong>dos metros con cincuenta centímetros (2,50 mts)</strong>.</li>
        <li><strong>Longitud máxima (Acoplado):</strong> Para una combinación de camión y acoplado, el largo máximo permitido es de <strong>dieciocho metros (18 mts)</strong>.</li>
        <li><strong>Longitud máxima (Camión simple):</strong> Para un camión de chasis rígido solo, el límite de largo es de <strong>once metros (11 mts)</strong>.</li>
      </ul>

      <h3>Regulación sobre Cargas</h3>
      <ul>
        <li><strong>Carga Indivisible:</strong> Se denomina así cuando la carga, por sus características singulares, <strong>rebase las dimensiones límites del vehículo</strong> que la transporta sin posibilidad de ser dividida.</li>
        <li><strong>Carga sobresaliente trasera:</strong> Una carga indivisible puede sobresalir hacia atrás un máximo de <strong>un metro (1 mt)</strong>, debiendo señalarse obligatoriamente con una bandera en el extremo posterior que sea <strong>roja y blanca de 70 x 50 cm a rayas oblicuas de 10 cm</strong>.</li>
        <li><strong>Cargas salientes laterales:</strong> Las cargas salientes de costado en zonas urbanas y suburbanas pueden exceder un máximo absoluto de <strong>20 centímetros</strong> de cada lado del vehículo.</li>
      </ul>

      <h3>Límites de Velocidad Máxima para Carga</h3>
      <table>
        <thead>
          <tr>
            <th>Capacidad de Carga Útil del Vehículo</th>
            <th>Velocidad Máxima Permitida</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Vehículos con carga útil de hasta 3.000 Kg.</td>
            <td><strong>Setenta (70) Km. por hora.</strong></td>
          </tr>
          <tr>
            <td>Vehículos con carga útil de más de 3.000 Kg.</td>
            <td><strong>Cincuenta (50) Km. por hora.</strong></td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    id: "tema-explosivos",
    title: "8. Transporte de Explosivos e Inflamables",
    category: "Profesional",
    content: `
      <p>El traslado de cargas peligrosas, explosivas e inflamables exige medidas de seguridad extremas para mitigar riesgos de ignición e incidentes masivos.</p>

      <h3>Medidas Obligatorias de Seguridad</h3>
      <ul>
        <li><strong>Bandera de Advertencia:</strong> Se debe colocar en la parte más alta y visible del vehículo una bandera de color <strong>rojo liso de 25 cm por 40 cm</strong>.</li>
        <li><strong>Conexión a tierra:</strong> Es obligatoria la descarga de electricidad estática acumulada mediante una <strong>cadena metálica que arrastre en el suelo</strong> constantemente durante la marcha.</li>
        <li><strong>Señalización textual:</strong> El cartel identificatorio obligatorio en los laterales del camión debe rezar "Peligro Explosivo" con letras de una altura mínima de <strong>siete (7) centímetros</strong>.</li>
        <li><strong>Características del envase:</strong> Los recipientes que contienen el material inflamable o explosivo deben ser obligatoriamente de <strong>metal y estar herméticamente cerrados</strong>.</li>
        <li><strong>Herramientas metálicas:</strong> Cualquier elemento o herramienta metálica transportada en el vehículo debe llevarse acomodada de manera que <strong>no rocen entre sí</strong> para evitar la formación de chispas mecánicas.</li>
        <li><strong>Estacionamiento restringido:</strong> Los vehículos con carga peligrosa de explosivos o inflamables pueden estacionarse <strong>solamente en zonas rurales y sin población</strong>. Está prohibido el estacionamiento en zonas urbanas o comerciales.</li>
        <li><strong>Sistema de frenado en acoplados:</strong> Los acoplados o semiacoplados deben poseer un sistema de frenado autónomo accionable por el tractor cuando la carga sea <strong>mayor de 1500 Kg</strong>.</li>
      </ul>

      <h3>Regulaciones Especiales</h3>
      <ul>
        <li><strong>Velocidad máxima:</strong> La velocidad máxima absoluta para vehículos que transportan combustible inflamable, explosivos o fulminantes es de <strong>40 Km/h</strong>.</li>
        <li><strong>Detención de noche en ruta:</strong> En caso de detenerse por avería de noche en los caminos, las balizas deben colocarse adelante y atrás a una distancia de entre <strong>50 y 60 metros</strong>. Sobre curvas o puentes se colocan en los extremos.</li>
        <li><strong>Restricción por lluvias en caminos de tierra:</strong> Después de intensas lluvias, se prohíbe el tránsito de transporte pesado en caminos rurales de tierra <strong>hasta tres (3) días después</strong> del temporal para preservar el estado de la calzada.</li>
      </ul>
    `
  },
  {
    id: "tema-luces-reg",
    title: "9. Sistema de Luces Reglamentarias",
    category: "Profesional",
    content: `
      <p>La correcta iluminación y demarcación del vehículo pesado permite que sea identificado de forma clara por otros conductores, previniendo colisiones.</p>

      <h3>Luces Reglamentarias en Vehículos de Carga</h3>
      <ul>
        <li><strong>Caja excedente de ancho:</strong> Cuando la carrocería o caja del vehículo exceda los dos metros de ancho, debe llevar en cada ángulo superior, a 10 cm del borde lateral, una <strong>luz blanca</strong>.</li>
        <li><strong>Luces delanteras superiores en camión con acoplado:</strong> En semiacoplados o camiones con acoplado, se deben llevar en la parte superior frontal <strong>tres (3) luces verdes, alineadas y distantes 20 cm entre sí</strong>.</li>
        <li><strong>Carga indivisible o inflamable:</strong> Cuando se transportan cargas indivisibles o inflamables, se debe portar en la parte más alta del vehículo una <strong>luz roja</strong> que sea visible a una distancia mínima de 200 metros.</li>
        <li><strong>Luces traseras superiores:</strong> En la parte superior trasera de semiacoplados o combinaciones de acoplados, se deben llevar <strong>tres (3) luces rojas, horizontales y distantes 20 cm entre sí</strong>.</li>
        <li><strong>Luz de largo alcance (Luz Alta):</strong> El uso de luces altas o de largo alcance está permitido <strong>solamente en zona rural</strong>. Su uso en zonas urbanas está vedado para evitar encandilamientos.</li>
      </ul>
    `
  },
  {
    id: "tema-pasajeros",
    title: "10. Categoría Profesional: Transporte de Personas",
    category: "Profesional",
    content: `
      <p>La conducción de vehículos destinados al transporte público y privado de pasajeros (colectivos, micros de media distancia, transportes escolares) impone responsabilidades civiles de primer orden.</p>

      <h3>Reglas de Ascenso, Descenso y Paradas</h3>
      <ul>
        <li><strong>Ascenso y Descenso:</strong> Debe realizarse de forma obligatoria arrimando el colectivo al <strong>borde de la acera (cordón)</strong>.</li>
        <li><strong>Paradas Alternadas:</strong> El sistema de paradas alternadas rige en el horario comprendido <strong>entre las 5 y las 21 horas</strong>.</li>
        <li><strong>Paradas en días de lluvia:</strong> Cuando llueve, rige de forma obligatoria el sistema de <strong>paradas continuas</strong> en cada esquina para evitar la exposición prolongada del pasajero al agua.</li>
        <li><strong>Capacidad colmada:</strong> El conductor debe dejar de levantar pasajeros cuando la capacidad máxima de transporte de la unidad esté colmada.</li>
      </ul>

      <h3>Transporte de Pasajeros de Pie</h3>
      <ul>
        <li><strong>Servicios Urbanos:</strong> Se permite transportar pasajeros parados en proporción <strong>igual al número de asientos</strong> de la unidad.</li>
        <li><strong>Servicios Interurbanos:</strong> De forma excepcional, se permite llevar pasajeros de pie hasta un máximo del <strong>25% de la capacidad de los asientos</strong>.</li>
      </ul>

      <h3>Normativas de Operación</h3>
      <ul>
        <li><strong>Doble Conductor:</strong> En servicios interurbanos de larga distancia, la unidad debe contar con dos conductores cuando el recorrido <strong>exceda los 200 kilómetros</strong>.</li>
        <li><strong>Prohibición de Animales:</strong> Los pasajeros <strong>no podrán llevar consigo animales vivos</strong> de ningún tipo en las unidades de transporte (salvo perros de asistencia).</li>
        <li><strong>Desvío del recorrido oficial:</strong> Solo está justificado desviar la unidad de su ruta oficial en caso de ocurrir un accidente de tránsito en el que haya sido participante y sea necesario <strong>trasladar a los accidentados a asistencias hospitalarias</strong>.</li>
        <li><strong>Prioridades:</strong> El colectivo tiene prioridad frente a los vehículos particulares, pero cede el paso frente a <strong>peatones y vehículos de emergencia (ambulancias, policías y bomberos)</strong>.</li>
        <li><strong>Interrupción del servicio:</strong> Ante desperfectos mecánicos o caminos intransitables por lluvia, el conductor debe arbitrar los medios para que el pasaje <strong>llegue a destino</strong> o en su defecto <strong>devolver el dinero del boleto</strong>.</li>
        <li><strong>Animales sueltos en ruta:</strong> Si encuentra ganado o animales sobre el camino, debe transitar con precaución y <strong>avisar de inmediato a la Policía</strong> (en el puesto caminero más cercano).</li>
        <li><strong>Requisito médico profesional:</strong> Para conducir vehículos de transporte de pasajeros, es obligatorio tramitar y portar la <strong>Libreta Sanitaria</strong>.</li>
      </ul>

      <h3>Pasos Ferroviarios (Cruces de Vía)</h3>
      <ul>
        <li><strong>De día:</strong> El conductor debe <strong>detener el vehículo por completo y mirar hacia ambos lados</strong> de la vía antes de cruzar.</li>
        <li><strong>De noche:</strong> Previo a <strong>escuchar y mirar hacia ambos lados</strong> (bajando ventanillas), se realiza el cruce a una velocidad precaucional máxima de <strong>15 Km/h con la marcha del motor engranada</strong> (en cambio, no en neutral ni embragado).</li>
      </ul>

      <h3>Límites de Velocidad Máxima Precaucional</h3>
      <ul>
        <li><strong>Zona Urbana:</strong> Velocidad máxima precaucional de <strong>40 Km/h</strong>.</li>
        <li><strong>Caminos y Rutas:</strong> Velocidad máxima precaucional de <strong>70 a 75 Km/h</strong>.</li>
        <li><strong>Margen de atraso tolerado:</strong> Se tolera un margen de atraso en el cronograma de <strong>5 minutos</strong> en zona urbana/tierra y de <strong>2 minutos</strong> en ruta pavimentada por cada 10 kilómetros de trayecto recorrido.</li>
      </ul>
    `
  }
];

// ==========================================================================
// ESTADO GLOBAL DE LA APLICACIÓN
// ==========================================================================
const AppState = {
  currentTab: "inicio",
  readTopics: [],      // IDs de temas leídos
  bestScore: null,     // Mejor puntaje de examen (%)
  bestTime: null,      // Mejor tiempo de examen (segundos)
  currentStudyTopicIndex: 0,
  
  // Variables del Examen en curso
  examActive: false,
  examQuestions: [],   // Pool de preguntas barajadas
  currentExamQuestionIndex: 0,
  userExamAnswers: {}, // { questionId: selectedOptionText }
  examTimerInterval: null,
  examSecondsElapsed: 0,
  examMaxSeconds: 45 * 60, // 45 minutos
  examScope: "particular"  // "particular" o "profesional"
};

// ==========================================================================
// INICIALIZACIÓN DE LA APP
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  loadProgressData();
  setupNavigation();
  setupStudyMode();
  setupSignalsGallery();
  setupSemaphoreSimulator();
  setupQuestionsList();
  setupExamEngine();
  updateUIStatistics();
});

// Carga datos guardados del localStorage
function loadProgressData() {
  const savedReadTopics = localStorage.getItem("merlo_vial_read_topics");
  if (savedReadTopics) {
    try {
      AppState.readTopics = JSON.parse(savedReadTopics);
    } catch (e) {
      AppState.readTopics = [];
    }
  }

  const savedBestScore = localStorage.getItem("merlo_vial_best_score");
  if (savedBestScore) {
    AppState.bestScore = parseInt(savedBestScore);
  }

  const savedBestTime = localStorage.getItem("merlo_vial_best_time");
  if (savedBestTime) {
    AppState.bestTime = parseInt(savedBestTime);
  }

  // Cargar preferencia de tema de color (Modo Oscuro)
  const savedTheme = localStorage.getItem("merlo_vial_theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeToggleButtonIcon(savedTheme);
}

// Sincroniza estadísticas en el inicio
function updateUIStatistics() {
  // Ratio de lectura
  const readRatio = Math.round((AppState.readTopics.length / STUDY_TOPICS.length) * 100);
  document.getElementById("progress-read-ratio").textContent = `${readRatio}%`;

  // Mejor puntaje
  if (AppState.bestScore !== null) {
    document.getElementById("best-exam-score").textContent = `${AppState.bestScore}%`;
  } else {
    document.getElementById("best-exam-score").textContent = "--";
  }

  // Mejor tiempo
  if (AppState.bestTime !== null) {
    document.getElementById("best-exam-time").textContent = formatTime(AppState.bestTime);
  } else {
    document.getElementById("best-exam-time").textContent = "--";
  }
}

// Formatea segundos en MM:SS
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// ==========================================================================
// LÓGICA DE NAVEGACIÓN Y RUTAS (SPA)
// ==========================================================================
function setupNavigation() {
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".app-section");
  const logoTrigger = document.getElementById("logo-home-trigger");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const navMenu = document.getElementById("nav-menu-list");
  
  function switchTab(targetTabId, sectionDOMId) {
    // Cerrar menú móvil por seguridad
    navMenu.classList.remove("mobile-open");
    mobileMenuToggle.setAttribute("aria-expanded", "false");
    
    // Si hay un examen activo y cambiamos de pestaña, advertir o pausar
    if (AppState.examActive && targetTabId !== "examen") {
      if (!confirm("Si salís de la sección de Examen perderás el progreso del intento actual. ¿Deseás salir?")) {
        return; // Cancela navegación
      }
      stopExamTimer();
      AppState.examActive = false;
      document.getElementById("exam-active-screen").style.display = "none";
      document.getElementById("exam-intro-screen").style.display = "block";
    }

    // Actualizar nav links
    navLinks.forEach(link => {
      if (link.getAttribute("data-target") === sectionDOMId) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });

    // Actualizar secciones
    sections.forEach(sec => {
      if (sec.id === sectionDOMId) {
        sec.classList.add("active");
      } else {
        sec.classList.remove("active");
      }
    });

    AppState.currentTab = targetTabId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Inicializar vistas internas si es necesario
    if (targetTabId === "temario") {
      renderStudyTopic(AppState.currentStudyTopicIndex);
    }
  }

  // Asignar listeners a enlaces de navegación
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const sectionId = link.getAttribute("data-target");
      const tabName = link.getAttribute("href").substring(1);
      switchTab(tabName, sectionId);
    });
  });

  // Logo a Inicio
  logoTrigger.addEventListener("click", (e) => {
    e.preventDefault();
    switchTab("inicio", "section-inicio");
  });

  document.getElementById("footer-home-link").addEventListener("click", (e) => {
    e.preventDefault();
    switchTab("inicio", "section-inicio");
  });

  // Enlaces rápidos en Inicio
  document.getElementById("start-exam-fast-btn").addEventListener("click", () => {
    switchTab("examen", "section-examen");
  });

  document.getElementById("btn-start-simulation-home").addEventListener("click", () => {
    switchTab("examen", "section-examen");
  });

  document.getElementById("go-study-fast-btn").addEventListener("click", () => {
    switchTab("temario", "section-temario");
  });

  document.getElementById("card-trigger-study").addEventListener("click", () => {
    switchTab("temario", "section-temario");
  });

  document.getElementById("card-trigger-signals").addEventListener("click", () => {
    switchTab("senales", "section-senales");
  });

  document.getElementById("card-trigger-lights").addEventListener("click", () => {
    switchTab("semaforos", "section-semaforos");
  });

  document.getElementById("card-trigger-quiz").addEventListener("click", () => {
    switchTab("cuestionario", "section-cuestionario");
  });

  // Toggle Menú Móvil
  mobileMenuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.contains("mobile-open");
    if (isOpen) {
      navMenu.classList.remove("mobile-open");
      mobileMenuToggle.setAttribute("aria-expanded", "false");
    } else {
      navMenu.classList.add("mobile-open");
      mobileMenuToggle.setAttribute("aria-expanded", "true");
    }
  });

  // Toggle de Tema de Color (Modo Noche)
  const themeToggleBtn = document.getElementById("theme-toggle-button");
  themeToggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("merlo_vial_theme", newTheme);
    updateThemeToggleButtonIcon(newTheme);
  });
}

// Actualiza el icono del botón de tema
function updateThemeToggleButtonIcon(theme) {
  const iconSvg = document.getElementById("theme-icon-svg");
  if (theme === "dark") {
    // Sol para volver a claro
    iconSvg.innerHTML = `<path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM2 13h2a1 1 0 1 0 0-2H2a1 1 0 1 0 0 2zm18 0h2a1 1 0 1 0 0-2h-2a1 1 0 1 0 0 2zM11 2v2a1 1 0 1 0 2 0V2a1 1 0 1 0-2 0zm0 18v2a1 1 0 1 0 2 0v-2a1 1 0 1 0-2 0zM5.99 4.58a1 1 0 1 0-1.41 1.41l1.06 1.06a1 1 0 1 0 1.41-1.41L5.99 4.58zm12.37 12.37a1 1 0 1 0-1.41 1.41l1.06 1.06a1 1 0 1 0 1.41-1.41l-1.06-1.06zm1.06-12.37a1 1 0 1 0-1.41-1.41l-1.06 1.06a1 1 0 1 0 1.41 1.41l1.06-1.06zM5.99 16.95l-1.06 1.06a1 1 0 1 0 1.41 1.41l1.06-1.06a1 1 0 1 0-1.41-1.41z"/>`;
  } else {
    // Luna para volver a oscuro
    iconSvg.innerHTML = `<path d="M12 3c.132 0 .263 0 .393.007a7.5 7.5 0 0 0 7.92 12.446A9 9 0 1 1 12 3z"/>`;
  }
}

// ==========================================================================
// MODO ESTUDIO (TEMARIO COMPLETO)
// ==========================================================================
function setupStudyMode() {
  const sidebar = document.getElementById("study-topics-sidebar-list");
  
  // Limpiar sidebar
  sidebar.innerHTML = "";
  
  // Renderizar sidebar de navegación de temas
  STUDY_TOPICS.forEach((topic, idx) => {
    const btn = document.createElement("button");
    btn.className = "sidebar-btn";
    btn.id = `sidebar-topic-btn-${topic.id}`;
    
    // Status dot
    const dot = document.createElement("span");
    dot.className = "status-dot";
    btn.appendChild(dot);
    
    // Text title
    const textSpan = document.createElement("span");
    textSpan.textContent = topic.title;
    btn.appendChild(textSpan);
    
    btn.addEventListener("click", () => {
      AppState.currentStudyTopicIndex = idx;
      renderStudyTopic(idx);
    });
    
    sidebar.appendChild(btn);
  });

  // Botón marcar completado
  const markReadBtn = document.getElementById("mark-topic-completed-btn");
  markReadBtn.addEventListener("click", () => {
    const currentTopic = STUDY_TOPICS[AppState.currentStudyTopicIndex];
    const indexInRead = AppState.readTopics.indexOf(currentTopic.id);
    
    if (indexInRead === -1) {
      // Agregar a leídos
      AppState.readTopics.push(currentTopic.id);
      markReadBtn.classList.add("active");
      document.getElementById("mark-completed-btn-text").textContent = "Leído ✓";
    } else {
      // Quitar de leídos
      AppState.readTopics.splice(indexInRead, 1);
      markReadBtn.classList.remove("active");
      document.getElementById("mark-completed-btn-text").textContent = "Marcar como Leído";
    }
    
    localStorage.setItem("merlo_vial_read_topics", JSON.stringify(AppState.readTopics));
    updateSidebarReadStatus();
    updateUIStatistics();
  });

  // Botones de navegación inferior
  document.getElementById("btn-study-prev").addEventListener("click", () => {
    if (AppState.currentStudyTopicIndex > 0) {
      AppState.currentStudyTopicIndex--;
      renderStudyTopic(AppState.currentStudyTopicIndex);
    }
  });

  document.getElementById("btn-study-next").addEventListener("click", () => {
    if (AppState.currentStudyTopicIndex < STUDY_TOPICS.length - 1) {
      AppState.currentStudyTopicIndex++;
      renderStudyTopic(AppState.currentStudyTopicIndex);
    }
  });
}

// Renderiza el tema actual
function renderStudyTopic(index) {
  const topic = STUDY_TOPICS[index];
  if (!topic) return;

  // Actualizar títulos
  document.getElementById("study-topic-headline").textContent = topic.title;
  document.getElementById("study-topic-sub").textContent = `Categoría del Manual: ${topic.category}`;
  document.getElementById("study-topic-text-container").innerHTML = topic.content;

  // Actualizar estado botón leido
  const markReadBtn = document.getElementById("mark-topic-completed-btn");
  if (AppState.readTopics.includes(topic.id)) {
    markReadBtn.classList.add("active");
    document.getElementById("mark-completed-btn-text").textContent = "Leído ✓";
  } else {
    markReadBtn.classList.remove("active");
    document.getElementById("mark-completed-btn-text").textContent = "Marcar como Leído";
  }

  // Habilitar/Deshabilitar botones de navegación
  const prevBtn = document.getElementById("btn-study-prev");
  const nextBtn = document.getElementById("btn-study-next");
  
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === STUDY_TOPICS.length - 1;

  // Actualizar clase active en sidebar
  const sidebarButtons = document.querySelectorAll(".sidebar-btn");
  sidebarButtons.forEach(btn => btn.classList.remove("active"));
  
  const activeSidebarBtn = document.getElementById(`sidebar-topic-btn-${topic.id}`);
  if (activeSidebarBtn) {
    activeSidebarBtn.classList.add("active");
  }

  updateSidebarReadStatus();
}

// Sincroniza las bolitas de leido del sidebar
function updateSidebarReadStatus() {
  STUDY_TOPICS.forEach(topic => {
    const btn = document.getElementById(`sidebar-topic-btn-${topic.id}`);
    if (btn) {
      if (AppState.readTopics.includes(topic.id)) {
        btn.classList.add("read");
      } else {
        btn.classList.remove("read");
      }
    }
  });
}

// ==========================================================================
// GALERÍA DE SEÑALES DE TRÁNSITO (SVG VECTORIAL)
// ==========================================================================
function setupSignalsGallery() {
  const signalsGrid = document.getElementById("signals-cards-grid");
  const searchInput = document.getElementById("search-signals-input");
  const filterGroup = document.getElementById("signals-filter-buttons");
  
  let currentFilter = "todas";
  let searchQuery = "";

  function renderSignals() {
    signalsGrid.innerHTML = "";
    
    // Filtrar y buscar
    const filteredSignals = SIGNALS.filter(sig => {
      const matchCategory = currentFilter === "todas" || sig.category === currentFilter;
      const cleanQuery = searchQuery.toLowerCase().trim();
      const matchSearch = sig.name.toLowerCase().includes(cleanQuery) || 
                          sig.meaning.toLowerCase().includes(cleanQuery);
      return matchCategory && matchSearch;
    });

    if (filteredSignals.length === 0) {
      signalsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-muted);">
          <p style="font-size: 1.2rem; font-weight: 600;">No se encontraron señales viales</p>
          <p style="font-size: 0.9rem;">Probá buscando con otros términos o remové los filtros.</p>
        </div>
      `;
      return;
    }

    filteredSignals.forEach(sig => {
      const card = document.createElement("div");
      card.className = "signal-card";
      
      card.innerHTML = `
        <div class="signal-svg-container">
          ${sig.svg}
        </div>
        <span class="signal-category-badge ${sig.category}">${sig.category}</span>
        <h4>${sig.name}</h4>
        <p class="signal-meaning">${sig.meaning}</p>
      `;

      card.addEventListener("click", () => {
        openSignalModal(sig);
      });

      signalsGrid.appendChild(card);
    });
  }

  // Listeners de filtro
  const filterBtns = filterGroup.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-filter");
      renderSignals();
    });
  });

  // Listener del buscador
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderSignals();
  });

  // Modal close trigger
  const modal = document.getElementById("signal-detail-modal");
  document.getElementById("btn-close-modal-detail").addEventListener("click", () => {
    modal.classList.remove("active");
  });
  
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
    }
  });

  renderSignals();
}

// Abre el modal detallado de una señal
function openSignalModal(signal) {
  const modal = document.getElementById("signal-detail-modal");
  
  document.getElementById("modal-signal-svg-display").innerHTML = signal.svg;
  
  const badge = document.getElementById("modal-signal-badge-category");
  badge.className = `signal-category-badge ${signal.category}`;
  badge.textContent = signal.category;
  
  document.getElementById("modal-signal-title").textContent = signal.name;
  document.getElementById("modal-signal-meaning").textContent = signal.meaning;
  
  modal.classList.add("active");
}

// ==========================================================================
// SIMULADOR INTERACTIVO DE SEMÁFOROS Y ADEMANES DEL AGENTE
// ==========================================================================
function setupSemaphoreSimulator() {
  // Vehicular Simulator
  const vRed = document.getElementById("light-vehicular-red");
  const vYellow = document.getElementById("light-vehicular-yellow");
  const vGreen = document.getElementById("light-vehicular-green");
  const agentBox = document.getElementById("traffic-agent-illustration-box");
  const vDescBox = document.getElementById("vehicular-description-text-box");

  const btnVehicularGreen = document.getElementById("btn-sim-green");
  const btnVehicularYellow = document.getElementById("btn-sim-yellow");
  const btnVehicularRed = document.getElementById("btn-sim-red");
  const btnVehicularBlinkYellow = document.getElementById("btn-sim-blink-yellow");
  const btnVehicularBlinkRed = document.getElementById("btn-sim-blink-red");

  const simBtns = [btnVehicularGreen, btnVehicularYellow, btnVehicularRed, btnVehicularBlinkYellow, btnVehicularBlinkRed];

  // Posturas de Agente (SVGs integrados)
  const agentSVGs = {
    side: `<svg viewBox="0 0 100 120" width="100" height="120" style="display:block;">
      <!-- Cabeza (Costado) -->
      <circle cx="50" cy="20" r="10" fill="var(--text-color)" />
      <!-- Gorra policial -->
      <path d="M 40 16 L 60 16 L 62 12 L 40 12 Z" fill="#0b58ca" />
      <!-- Cuerpo Perfil -->
      <line x1="50" y1="30" x2="50" y2="85" stroke="var(--text-color)" stroke-width="14" stroke-linecap="round" />
      <!-- Brazo derecho a lo largo de la costura (costado) -->
      <line x1="42" y1="35" x2="42" y2="70" stroke="var(--text-color)" stroke-width="6" stroke-linecap="round" />
      <!-- Piernas -->
      <line x1="46" y1="85" x2="46" y2="115" stroke="var(--text-color)" stroke-width="6" stroke-linecap="round" />
      <line x1="54" y1="85" x2="54" y2="115" stroke="var(--text-color)" stroke-width="6" stroke-linecap="round" />
      <!-- Zapatos -->
      <rect x="40" y="112" width="10" height="6" rx="2" fill="var(--text-color)" />
      <rect x="52" y="112" width="10" height="6" rx="2" fill="var(--text-color)" />
    </svg>`,
    armsRaised: `<svg viewBox="0 0 100 120" width="100" height="120" style="display:block;">
      <!-- Cabeza -->
      <circle cx="50" cy="20" r="10" fill="var(--text-color)" />
      <!-- Gorra -->
      <path d="M 38 14 C 38 14, 50 8, 62 14 L 62 10 L 38 10 Z" fill="#0b58ca" />
      <!-- Cuerpo Frente -->
      <line x1="50" y1="30" x2="50" y2="85" stroke="var(--text-color)" stroke-width="16" stroke-linecap="round" />
      <!-- Brazos extendidos lateralmente -->
      <line x1="50" y1="35" x2="15" y2="35" stroke="var(--text-color)" stroke-width="7" stroke-linecap="round" />
      <line x1="50" y1="35" x2="85" y2="35" stroke="var(--text-color)" stroke-width="7" stroke-linecap="round" />
      <!-- Piernas -->
      <line x1="44" y1="85" x2="44" y2="115" stroke="var(--text-color)" stroke-width="6" stroke-linecap="round" />
      <line x1="56" y1="85" x2="56" y2="115" stroke="var(--text-color)" stroke-width="6" stroke-linecap="round" />
    </svg>`,
    front: `<svg viewBox="0 0 100 120" width="100" height="120" style="display:block;">
      <!-- Cabeza -->
      <circle cx="50" cy="20" r="10" fill="var(--text-color)" />
      <!-- Gorra -->
      <path d="M 38 14 C 38 14, 50 8, 62 14 L 62 10 L 38 10 Z" fill="#0b58ca" />
      <!-- Cuerpo Frente -->
      <line x1="50" y1="30" x2="50" y2="85" stroke="var(--text-color)" stroke-width="18" stroke-linecap="round" />
      <!-- Brazo derecho alzado haciendo señal de STOP -->
      <path d="M 40 38 L 22 38 L 22 18" fill="none" stroke="var(--text-color)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="60" y1="38" x2="60" y2="70" stroke="var(--text-color)" stroke-width="7" stroke-linecap="round" />
      <!-- Piernas -->
      <line x1="44" y1="85" x2="44" y2="115" stroke="var(--text-color)" stroke-width="6" stroke-linecap="round" />
      <line x1="56" y1="85" x2="56" y2="115" stroke="var(--text-color)" stroke-width="6" stroke-linecap="round" />
    </svg>`
  };

  function clearVehicularLights() {
    vRed.classList.remove("active");
    vYellow.classList.remove("active");
    vGreen.classList.remove("active");
    vRed.style.animation = "none";
    vYellow.style.animation = "none";
    vGreen.style.animation = "none";
    simBtns.forEach(btn => btn.classList.remove("active"));
  }

  function setVehicularLightMode(mode) {
    clearVehicularLights();
    vDescBox.className = "simulation-description-box";

    if (mode === "green") {
      vGreen.classList.add("active");
      btnVehicularGreen.classList.add("active");
      agentBox.innerHTML = agentSVGs.side;
      vDescBox.classList.add("green-border");
      vDescBox.innerHTML = `<strong>Equivalencia Vial: Agente visto de costado.</strong> Autoriza el paso inmediato a peatones y conductores de vehículos viales.`;
    } 
    else if (mode === "yellow") {
      vYellow.classList.add("active");
      btnVehicularYellow.classList.add("active");
      agentBox.innerHTML = agentSVGs.armsRaised;
      vDescBox.classList.add("yellow-border");
      vDescBox.innerHTML = `<strong>Equivalencia Vial: Agente con los brazos levantados.</strong> Ordena continuar la marcha si ya se inició el cruce, caso contrario detener el rodado de inmediato.`;
    } 
    else if (mode === "red") {
      vRed.classList.add("active");
      btnVehicularRed.classList.add("active");
      agentBox.innerHTML = agentSVGs.front;
      vDescBox.classList.add("red-border");
      vDescBox.innerHTML = `<strong>Equivalencia Vial: Agente visto de frente o espalda.</strong> Obligación absoluta de detenerse para todos los vehículos y peatones.`;
    } 
    else if (mode === "blink-yellow") {
      btnVehicularBlinkYellow.classList.add("active");
      vYellow.classList.add("active");
      vYellow.style.animation = "flash 1s infinite";
      agentBox.innerHTML = agentSVGs.armsRaised;
      vDescBox.classList.add("yellow-border");
      vDescBox.innerHTML = `<strong>Luz Amarilla Intermitente: Precaución general.</strong> Habilita a avanzar en el cruce pero reduciendo la velocidad y prestando el máximo de atención.`;
    } 
    else if (mode === "blink-red") {
      btnVehicularBlinkRed.classList.add("active");
      vRed.classList.add("active");
      vRed.style.animation = "flash 1s infinite";
      agentBox.innerHTML = agentSVGs.front;
      vDescBox.classList.add("red-border");
      vDescBox.innerHTML = `<strong>Luz Roja Intermitente: Peligro vial.</strong> Obliga a detenerse completamente ante la intersección, corroborar que no venga ningún vehículo y reanudar la marcha con precaución.`;
    }
  }

  // Vincular eventos vehicular
  btnVehicularGreen.addEventListener("click", () => setVehicularLightMode("green"));
  btnVehicularYellow.addEventListener("click", () => setVehicularLightMode("yellow"));
  btnVehicularRed.addEventListener("click", () => setVehicularLightMode("red"));
  btnVehicularBlinkYellow.addEventListener("click", () => setVehicularLightMode("blink-yellow"));
  btnVehicularBlinkRed.addEventListener("click", () => setVehicularLightMode("blink-red"));

  // Inicializar en verde
  setVehicularLightMode("green");


  // Semáforo Peatonal
  const pedRed = document.getElementById("light-pedestrian-red");
  const pedWhite = document.getElementById("light-pedestrian-white");
  const pedDesc = document.getElementById("pedestrian-text-explanation");
  const btnPedRed = document.getElementById("btn-ped-red");
  const btnPedWhite = document.getElementById("btn-ped-white");

  function setPedestrianMode(color) {
    btnPedRed.classList.remove("active");
    btnPedWhite.classList.remove("active");
    pedRed.classList.remove("active");
    pedWhite.classList.remove("active");

    if (color === "red") {
      pedRed.classList.add("active");
      btnPedRed.classList.add("active");
      pedDesc.innerHTML = `<strong>Rojo Peatonal: No cruzar.</strong> Los peatones deben permanecer aguardando sobre la acera de forma segura.`;
    } else {
      pedWhite.classList.add("active");
      btnPedWhite.classList.add("active");
      pedDesc.innerHTML = `<strong>Blanco o Azul Peatonal: Cruce habilitado.</strong> Los peatones tienen permitido iniciar el cruce de la calzada.`;
    }
  }

  btnPedRed.addEventListener("click", () => setPedestrianMode("red"));
  btnPedWhite.addEventListener("click", () => setPedestrianMode("white"));


  // Semáforo con Flechas de Giro
  const arrowRed = document.getElementById("light-arrow-red");
  const arrowGreen = document.getElementById("light-arrow-green");
  const arrowDesc = document.getElementById("arrow-text-explanation");
  const btnArrowRed = document.getElementById("btn-arrow-red");
  const btnArrowGreen = document.getElementById("btn-arrow-green");

  function setArrowMode(status) {
    btnArrowRed.classList.remove("active");
    btnArrowGreen.classList.remove("active");
    arrowRed.classList.remove("active");
    arrowGreen.classList.remove("active");

    if (status === "red") {
      arrowRed.classList.add("active");
      btnArrowRed.classList.add("active");
      arrowDesc.innerHTML = `<strong>Flecha Roja: Prohibido girar.</strong> Aunque el semáforo frontal tenga luz verde, no se permite girar en el sentido indicado por la flecha.`;
    } else {
      arrowGreen.classList.add("active");
      btnArrowGreen.classList.add("active");
      arrowDesc.innerHTML = `<strong>Flecha Verde: Giro habilitado.</strong> Permite avanzar de forma exclusiva a los vehículos que realicen la maniobra de giro en la dirección señalada.`;
    }
  }

  btnArrowRed.addEventListener("click", () => setArrowMode("red"));
  btnArrowGreen.addEventListener("click", () => setArrowMode("green"));
}

// Estilos de animación intermitente en CSS insertados de forma programática por si acaso
const styleBlink = document.createElement("style");
styleBlink.innerHTML = `
@keyframes flash {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.1; }
}
`;
document.head.appendChild(styleBlink);

// ==========================================================================
// CUESTIONARIO TEÓRICO COMPLETO (BÚSQUEDA Y COLAPSABLES)
// ==========================================================================
function setupQuestionsList() {
  const container = document.getElementById("questions-collapsible-list");
  const searchInput = document.getElementById("search-questions-input");
  const filterGroup = document.getElementById("questions-category-filter");

  let currentCategory = "all";
  let searchQuery = "";

  function renderQuestions() {
    container.innerHTML = "";

    // Filtrar preguntas
    const filteredQuestions = QUESTIONS.filter(q => {
      const matchCat = currentCategory === "all" || q.category === currentCategory;
      const cleanQuery = searchQuery.toLowerCase().trim();
      const matchSearch = q.question.toLowerCase().includes(cleanQuery) || 
                          q.correctAnswer.toLowerCase().includes(cleanQuery);
      return matchCat && matchSearch;
    });

    if (filteredQuestions.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 3rem; color: var(--text-muted);">
          <p style="font-size: 1.2rem; font-weight: 600;">No se encontraron preguntas teóricas</p>
          <p style="font-size: 0.9rem;">Probá buscando con otros términos.</p>
        </div>
      `;
      return;
    }

    filteredQuestions.forEach((q, idx) => {
      const card = document.createElement("div");
      card.className = "cuestionario-card";
      card.id = `cuestionario-card-${q.id}`;
      
      card.innerHTML = `
        <div class="cuestionario-header" id="q-header-${q.id}">
          <div class="cuestionario-q-text">
            <span class="cuestionario-q-number">${idx + 1}.</span>
            <span>${q.question}</span>
          </div>
          <span class="cuestionario-toggle-icon">▼</span>
        </div>
        <div class="cuestionario-answer-box">
          <div class="cuestionario-answer-label">Respuesta Oficial del Manual</div>
          <div class="cuestionario-answer-text">${q.correctAnswer}</div>
          <div class="revision-explanation-box" style="margin-top:0.75rem; font-size:0.85rem;">
            <strong>Explicación:</strong> ${q.explanation}
          </div>
        </div>
      `;

      // Evento de colapsar/expandir
      card.querySelector(".cuestionario-header").addEventListener("click", () => {
        const isExpanded = card.classList.contains("expanded");
        if (isExpanded) {
          card.classList.remove("expanded");
        } else {
          card.classList.add("expanded");
        }
      });

      container.appendChild(card);
    });
  }

  // Filtrado por categoría
  const filterBtns = filterGroup.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.getAttribute("data-q-cat");
      renderQuestions();
    });
  });

  // Buscador
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderQuestions();
  });

  renderQuestions();
}

// ==========================================================================
// SIMULADOR DE EXAMEN TEÓRICO COMPLETO
// ==========================================================================
function setupExamEngine() {
  const startExamBtn = document.getElementById("btn-start-exam-active");
  const introScreen = document.getElementById("exam-intro-screen");
  const activeScreen = document.getElementById("exam-active-screen");
  const scopeSelect = document.getElementById("exam-category-scope-select");

  const prevQBtn = document.getElementById("btn-exam-prev-question");
  const nextQBtn = document.getElementById("btn-exam-next-question");
  const finishEarlyBtn = document.getElementById("btn-exam-finish-early");

  // Iniciar examen
  startExamBtn.addEventListener("click", () => {
    const scope = scopeSelect.value;
    AppState.examScope = scope;
    buildExamQuestions(scope);
    
    // Iniciar contadores
    AppState.examActive = true;
    AppState.currentExamQuestionIndex = 0;
    AppState.userExamAnswers = {};
    AppState.examSecondsElapsed = 0;
    
    // Ocultar intro, mostrar examen
    introScreen.style.display = "none";
    activeScreen.style.display = "block";

    // Actualizar indicador
    document.getElementById("exam-category-indicator-text").textContent = `Categoría: ${scope === "particular" ? "Particular (Motos/Autos)" : "Profesional (Camión/Pasajeros/Carga)"}`;

    renderExamQuestion();
    startExamTimer();
  });

  // Navegación de preguntas
  prevQBtn.addEventListener("click", () => {
    if (AppState.currentExamQuestionIndex > 0) {
      AppState.currentExamQuestionIndex--;
      renderExamQuestion();
    }
  });

  nextQBtn.addEventListener("click", () => {
    if (AppState.currentExamQuestionIndex < AppState.examQuestions.length - 1) {
      AppState.currentExamQuestionIndex++;
      renderExamQuestion();
    } else {
      // Si está en la última pregunta, entregar
      submitExam();
    }
  });

  // Entregar examen manualmente
  finishEarlyBtn.addEventListener("click", () => {
    // Validar si hay preguntas sin responder
    const unansweredCount = AppState.examQuestions.length - Object.keys(AppState.userExamAnswers).length;
    let confirmMsg = "¿Estás seguro de que querés entregar y calificar tu examen?";
    if (unansweredCount > 0) {
      confirmMsg = `Tenés ${unansweredCount} preguntas sin responder. ¿Estás seguro de que querés entregar y calificar tu examen?`;
    }

    if (confirm(confirmMsg)) {
      submitExam();
    }
  });

  // Configuración de reinicio desde Resultados
  document.getElementById("btn-restart-exam-new").addEventListener("click", () => {
    // Volver a la pantalla de configuración de examen
    document.getElementById("section-resultados").classList.remove("active");
    document.getElementById("section-examen").classList.add("active");
    introScreen.style.display = "block";
    activeScreen.style.display = "none";
    
    // Sincronizar nav links de arriba
    document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
    document.getElementById("nav-examen").classList.add("active");
  });

  document.getElementById("btn-go-home-after-exam").addEventListener("click", () => {
    document.getElementById("section-resultados").classList.remove("active");
    document.getElementById("section-inicio").classList.add("active");
    document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
    document.getElementById("nav-inicio").classList.add("active");
  });
}

// Filtra y estructura las preguntas del examen
function buildExamQuestions(scope) {
  let availableQuestions = [];

  if (scope === "particular") {
    // Particular: Excluir cargas profesionales, camiones, explosivos y colectivos
    availableQuestions = QUESTIONS.filter(q => 
      q.category === "general" || 
      q.category === "prioridades" || 
      q.category === "giro" || 
      q.category === "adelantamiento" || 
      q.category === "estacionamiento" || 
      q.category === "frenado"
    );
  } else {
    // Profesional: Incluye todo
    availableQuestions = [...QUESTIONS];
  }

  // Mezclar preguntas disponibles
  const shuffledPool = shuffleArray(availableQuestions);

  // Tomar hasta 30 preguntas
  const selectedCount = Math.min(30, shuffledPool.length);
  const examPool = shuffledPool.slice(0, selectedCount);

  // Para cada pregunta elegida, estructurar y barajar las opciones
  AppState.examQuestions = examPool.map(q => {
    return {
      id: q.id,
      category: q.category,
      question: q.question,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      options: shuffleArray([...q.options]) // Barajar opciones para evitar memorizar por posición
    };
  });
}

// Baraja un array usando el algoritmo de Fisher-Yates
function shuffleArray(array) {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

// Renderiza la pregunta activa del examen
function renderExamQuestion() {
  const idx = AppState.currentExamQuestionIndex;
  const q = AppState.examQuestions[idx];
  if (!q) return;

  // Actualizar meta y barra de progreso
  document.getElementById("exam-question-number-meta").textContent = `Pregunta ${idx + 1} de ${AppState.examQuestions.length}`;
  document.getElementById("exam-question-text-paragraph").textContent = q.question;

  // Barra de progreso visual
  const progressRatio = ((idx + 1) / AppState.examQuestions.length) * 100;
  document.getElementById("exam-progress-bar-indicator").style.width = `${progressRatio}%`;

  // Renderizar opciones
  const optionsContainer = document.getElementById("exam-options-buttons-list");
  optionsContainer.innerHTML = "";

  q.options.forEach((opt, optIdx) => {
    const letter = String.fromCharCode(65 + optIdx); // A, B, C, D
    const btn = document.createElement("button");
    btn.className = "option-item-button";
    
    // Marcar si ya estaba seleccionada
    const currentAnswerSelected = AppState.userExamAnswers[q.id];
    if (currentAnswerSelected === opt) {
      btn.classList.add("selected");
    }

    btn.innerHTML = `
      <span class="option-letter-index">${letter}</span>
      <span class="option-text">${opt}</span>
    `;

    btn.addEventListener("click", () => {
      // Guardar respuesta del usuario
      AppState.userExamAnswers[q.id] = opt;
      
      // Actualizar estilo visual en las opciones
      const siblingButtons = optionsContainer.querySelectorAll(".option-item-button");
      siblingButtons.forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      
      // Pasar a la siguiente pregunta automáticamente tras una breve pausa para fluidez
      setTimeout(() => {
        if (AppState.currentExamQuestionIndex === idx && AppState.currentExamQuestionIndex < AppState.examQuestions.length - 1) {
          AppState.currentExamQuestionIndex++;
          renderExamQuestion();
        }
      }, 350);
    });

    optionsContainer.appendChild(btn);
  });

  // Configuración de botones inferiores
  const prevBtn = document.getElementById("btn-exam-prev-question");
  const nextBtn = document.getElementById("btn-exam-next-question");

  prevBtn.disabled = idx === 0;

  if (idx === AppState.examQuestions.length - 1) {
    nextBtn.textContent = "Finalizar Examen";
    nextBtn.classList.add("btn-primary");
  } else {
    nextBtn.textContent = "Siguiente";
    nextBtn.classList.remove("btn-primary");
  }
}

// Inicia el cronómetro del examen
function startExamTimer() {
  const timerDisplay = document.getElementById("exam-timer-display");
  const timerSpan = timerDisplay.querySelector("span");

  // Limpiar cualquier intervalo activo anterior
  if (AppState.examTimerInterval) {
    clearInterval(AppState.examTimerInterval);
  }

  AppState.examTimerInterval = setInterval(() => {
    AppState.examSecondsElapsed++;
    const secondsLeft = AppState.examMaxSeconds - AppState.examSecondsElapsed;

    if (secondsLeft <= 0) {
      // Tiempo agotado, calificar examen de inmediato
      alert("¡El tiempo límite de 45 minutos se ha agotado! Tu examen será calificado automáticamente.");
      submitExam();
    } else {
      // Actualizar visual
      timerSpan.textContent = formatTime(secondsLeft);
      
      // Alerta de tiempo en rojo cuando faltan menos de 5 minutos
      if (secondsLeft < 300) {
        timerDisplay.style.backgroundColor = "#dc3545";
        timerDisplay.style.color = "#ffffff";
      } else {
        timerDisplay.style.backgroundColor = "var(--asphalt)";
        timerDisplay.style.color = "var(--yellow-road)";
      }
    }
  }, 1000);
}

// Detiene el temporizador
function stopExamTimer() {
  if (AppState.examTimerInterval) {
    clearInterval(AppState.examTimerInterval);
    AppState.examTimerInterval = null;
  }
}

// Califica y finaliza el examen, mostrando pantalla de resultados
function submitExam() {
  stopExamTimer();
  AppState.examActive = false;

  // Ocultar sección de examen
  document.getElementById("section-examen").classList.remove("active");
  document.getElementById("section-resultados").classList.add("active");

  // Sincronizar clases nav active
  document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));

  // Calcular puntaje
  let correctCount = 0;
  AppState.examQuestions.forEach(q => {
    const userAns = AppState.userExamAnswers[q.id];
    if (userAns === q.correctAnswer) {
      correctCount++;
    }
  });

  const totalQuestions = AppState.examQuestions.length;
  const scorePercentage = Math.round((correctCount / totalQuestions) * 100);
  const isApproved = scorePercentage >= 70; // 70% o superior aprueba

  // Determinar Rango y Medalla
  let medalClass = "practica";
  let medalLabel = "En Práctica";
  let medalSVG = "";

  if (scorePercentage >= 90) {
    medalClass = "oro";
    medalLabel = "Oro";
    // SVG Medalla Oro
    medalSVG = `<svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="30" fill="url(#goldGrad)" stroke="#b7950b" stroke-width="4"/>
      <polygon points="50,32 55,43 67,45 58,54 60,66 50,60 40,66 42,54 33,45 45,43" fill="#ffffff" stroke="#b7950b" stroke-width="1"/>
      <path d="M 30 20 L 50 45 L 70 20 Z" fill="#cc0000" />
      <path d="M 40 20 L 50 45 L 60 20 Z" fill="#ffffff" />
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffe066" />
          <stop offset="100%" stop-color="#f5b041" />
        </linearGradient>
      </defs>
    </svg>`;
  } else if (scorePercentage >= 80) {
    medalClass = "plata";
    medalLabel = "Plata";
    // SVG Medalla Plata
    medalSVG = `<svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="30" fill="url(#silverGrad)" stroke="#7f8c8d" stroke-width="4"/>
      <polygon points="50,32 55,43 67,45 58,54 60,66 50,60 40,66 42,54 33,45 45,43" fill="#ffffff" stroke="#7f8c8d" stroke-width="1"/>
      <path d="M 30 20 L 50 45 L 70 20 Z" fill="#0b58ca" />
      <path d="M 40 20 L 50 45 L 60 20 Z" fill="#ffffff" />
      <defs>
        <linearGradient id="silverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f8f9fa" />
          <stop offset="100%" stop-color="#bdc3c7" />
        </linearGradient>
      </defs>
    </svg>`;
  } else if (scorePercentage >= 70) {
    medalClass = "bronce";
    medalLabel = "Bronce";
    // SVG Medalla Bronce
    medalSVG = `<svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="30" fill="url(#bronzeGrad)" stroke="#a04000" stroke-width="4"/>
      <polygon points="50,32 55,43 67,45 58,54 60,66 50,60 40,66 42,54 33,45 45,43" fill="#ffffff" stroke="#a04000" stroke-width="1"/>
      <path d="M 30 20 L 50 45 L 70 20 Z" fill="#198754" />
      <path d="M 40 20 L 50 45 L 60 20 Z" fill="#ffffff" />
      <defs>
        <linearGradient id="bronzeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#e59866" />
          <stop offset="100%" stop-color="#ba4a00" />
        </linearGradient>
      </defs>
    </svg>`;
  } else {
    medalClass = "practica";
    medalLabel = "En Práctica";
    // SVG Medalla En Practica (Cono de transito)
    medalSVG = `<svg viewBox="0 0 100 100" width="100%" height="100%">
      <!-- Cono de transito -->
      <polygon points="50,15 35,75 65,75" fill="#ff7f00" stroke="#000000" stroke-width="2"/>
      <!-- Banda blanca reflectiva -->
      <polygon points="46,35 54,35 56,48 44,48" fill="#ffffff"/>
      <!-- Base negra -->
      <ellipse cx="50" cy="76" rx="22" ry="5" fill="#212529" stroke="#000000" stroke-width="1.5"/>
    </svg>`;
  }

  // Guardar récords locales
  if (AppState.bestScore === null || scorePercentage > AppState.bestScore) {
    AppState.bestScore = scorePercentage;
    localStorage.setItem("merlo_vial_best_score", scorePercentage.toString());
  }

  const timeUsed = AppState.examSecondsElapsed;
  if (isApproved && (AppState.bestTime === null || timeUsed < AppState.bestTime)) {
    AppState.bestTime = timeUsed;
    localStorage.setItem("merlo_vial_best_time", timeUsed.toString());
  }

  // Sincronizar estadísticas locales de Inicio
  updateUIStatistics();

  // Renderizar Cabecera de Resultados
  document.getElementById("results-meta-category").textContent = AppState.examScope === "particular" ? "Examen Particular" : "Examen Profesional";
  
  const statusTitle = document.getElementById("result-text-status");
  const statusSub = document.getElementById("result-status-subheading");
  
  if (isApproved) {
    statusTitle.textContent = "¡EXAMEN APROBADO!";
    statusTitle.className = "result-status-title aprobado";
    statusSub.textContent = `Puntaje suficiente para obtener la licencia en la Municipalidad de Merlo. ¡Felicitaciones!`;
  } else {
    statusTitle.textContent = "EXAMEN RECHAZADO";
    statusTitle.className = "result-status-title desaprobado";
    statusSub.textContent = `No se alcanzó el 70% de aciertos mínimos. Repasá la teoría y volvé a intentarlo.`;
  }

  // Medalla
  const badgeLabel = document.getElementById("result-medal-label-badge");
  badgeLabel.className = `medal-name-badge ${medalClass}`;
  badgeLabel.textContent = medalLabel;
  document.getElementById("result-medal-graphic-container").innerHTML = medalSVG;

  // Stats
  document.getElementById("result-stat-percentage").textContent = `${scorePercentage}%`;
  document.getElementById("result-stat-correct-count").textContent = `${correctCount}/${totalQuestions}`;
  document.getElementById("result-stat-time").textContent = formatTime(timeUsed);

  // Renderizar Correcciones detalladas
  renderRevisionCards();
}

// Renderiza la lista detallada de respuestas dadas y correctas
function renderRevisionCards() {
  const revisionContainer = document.getElementById("exam-revision-cards-list");
  revisionContainer.innerHTML = "";

  AppState.examQuestions.forEach((q, idx) => {
    const userAns = AppState.userExamAnswers[q.id];
    const isCorrect = userAns === q.correctAnswer;

    const revCard = document.createElement("div");
    revCard.className = `revision-card-item ${isCorrect ? "correct-item" : "incorrect-item"}`;

    // Buscar si esta pregunta tiene una señal de tránsito asociada en nuestra DB de señales
    // Para mostrar un apoyo visual en la revisión
    let signalGraphicHtml = "";
    const cleanQText = q.question.toLowerCase();
    
    // Buscar coincidencia en señales
    const matchingSignal = SIGNALS.find(s => {
      const nameWords = s.name.toLowerCase().split(/[ \(\)]+/);
      // Validar si alguna palabra clave de la señal aparece en la pregunta
      return nameWords.some(w => w.length > 3 && cleanQText.includes(w));
    });

    if (matchingSignal) {
      signalGraphicHtml = `
        <div class="signal-svg-container" style="width: 80px; height: 80px; margin-top: 1rem; background-color: var(--bg-color); border-radius: 6px; padding: 0.25rem;">
          ${matchingSignal.svg}
        </div>
      `;
    }

    revCard.innerHTML = `
      <div class="revision-status-banner">${isCorrect ? "Correcta ✓" : "Incorrecta ✗"}</div>
      <div class="revision-question-text">${idx + 1}. ${q.question}</div>
      
      <div class="revision-choice-info user-answer ${isCorrect ? "right" : "wrong"}">
        <strong>Tu Respuesta:</strong> ${userAns || "<em style='color:var(--text-muted);'>No respondida</em>"}
      </div>
      
      ${!isCorrect ? `
        <div class="revision-choice-info correct-answer">
          <strong>Respuesta Correcta:</strong> ${q.correctAnswer}
        </div>
      ` : ""}

      <div class="revision-explanation-box">
        <strong>Fundamento Vial:</strong> ${q.explanation}
      </div>
      
      ${signalGraphicHtml}
    `;

    revisionContainer.appendChild(revCard);
  });
}
