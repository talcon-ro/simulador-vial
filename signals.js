const SIGNALS = [
  // ==========================================
  // SEÑALES DE REGLAMENTACION (Regulatory)
  // ==========================================
  {
    id: "reg-pare",
    category: "reglamentaria",
    name: "PARE (Detención obligatoria)",
    meaning: "Obligación de detener el vehículo por completo antes de cruzar la bocacalle o la línea de pare, y no reanudar la marcha hasta estar seguro de que no existe peligro.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <polygon points="30,5 70,5 95,30 95,70 70,95 30,95 5,70 5,30" fill="#cc0000" stroke="#ffffff" stroke-width="3"/>
      <text x="50" y="58" font-family="'Outfit', sans-serif" font-weight="900" font-size="22" fill="#ffffff" text-anchor="middle">PARE</text>
    </svg>`
  },
  {
    id: "reg-ceda",
    category: "reglamentaria",
    name: "Ceda el Paso",
    meaning: "Indica la obligación de ceder el paso a los vehículos que circulan por la vía a la que se aproxima, deteniendo la marcha si es necesario.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <polygon points="5,15 95,15 50,90" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <text x="50" y="32" font-family="'Outfit', sans-serif" font-weight="800" font-size="8" fill="#cc0000" text-anchor="middle">CEDA EL</text>
      <text x="50" y="42" font-family="'Outfit', sans-serif" font-weight="800" font-size="8" fill="#cc0000" text-anchor="middle">PASO</text>
    </svg>`
  },
  {
    id: "reg-contramano",
    category: "reglamentaria",
    name: "Contramano",
    meaning: "Prohibición de ingresar o circular en el sentido indicado por la señal, ya que la calle es de dirección contraria.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="45" fill="#cc0000" stroke="#ffffff" stroke-width="2"/>
      <rect x="15" y="40" width="70" height="20" rx="3" fill="#ffffff"/>
    </svg>`
  },
  {
    id: "reg-prohibido-girar-izquierda",
    category: "reglamentaria",
    name: "Prohibido girar a la izquierda",
    meaning: "Prohibición de realizar giros hacia el lado izquierdo en la próxima intersección.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <path d="M 65 65 L 65 48 C 65 40, 60 35, 50 35 L 42 35 L 42 27 L 25 38 L 42 49 L 42 41 L 50 41 C 55 41, 57 43, 57 48 L 57 65 Z" fill="#000000"/>
      <line x1="20" y1="20" x2="80" y2="80" stroke="#cc0000" stroke-width="8"/>
    </svg>`
  },
  {
    id: "reg-prohibido-u",
    category: "reglamentaria",
    name: "Prohibido girar en U",
    meaning: "Prohibición de dar media vuelta (girar 180 grados) para retornar en sentido opuesto sobre la misma calzada.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <path d="M 65 65 L 65 45 C 65 30, 35 30, 35 45 L 35 50 L 43 50 L 31 65 L 19 50 L 27 50 L 27 45 C 27 22, 73 22, 73 45 L 73 65 Z" fill="#000000"/>
      <line x1="20" y1="20" x2="80" y2="80" stroke="#cc0000" stroke-width="8"/>
    </svg>`
  },
  {
    id: "reg-prohibido-estacionar-detenerse",
    category: "reglamentaria",
    name: "Prohibido estacionar o detenerse",
    meaning: "Prohibición total de estacionar el vehículo y también de detenerse de manera temporal para ascenso/descenso de pasajeros.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <text x="50" y="62" font-family="'Outfit', sans-serif" font-weight="900" font-size="36" fill="#000000" text-anchor="middle">E</text>
      <line x1="20" y1="20" x2="80" y2="80" stroke="#cc0000" stroke-width="8"/>
      <line x1="80" y1="20" x2="20" y2="80" stroke="#cc0000" stroke-width="8"/>
    </svg>`
  },
  {
    id: "reg-prohibido-estacionar",
    category: "reglamentaria",
    name: "Prohibido estacionar",
    meaning: "Prohibición de estacionar el vehículo en el sector regulado, pero sí se autoriza la detención momentánea y controlada para operaciones breves.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <text x="50" y="62" font-family="'Outfit', sans-serif" font-weight="900" font-size="36" fill="#000000" text-anchor="middle">E</text>
      <line x1="20" y1="20" x2="80" y2="80" stroke="#cc0000" stroke-width="8"/>
    </svg>`
  },
  {
    id: "reg-estacionamiento-limitado",
    category: "reglamentaria",
    name: "Estacionamiento limitado",
    meaning: "Indica que se puede estacionar con restricciones (horarias, de tiempo máximo de permanencia, de abono, etc.).",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <text x="50" y="62" font-family="'Outfit', sans-serif" font-weight="900" font-size="36" fill="#000000" text-anchor="middle">E</text>
    </svg>`
  },
  {
    id: "reg-permitido-estacionar",
    category: "reglamentaria",
    name: "Permitido estacionar",
    meaning: "Área habilitada para el estacionamiento libre y seguro de vehículos de acuerdo a las reglamentaciones del lugar.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#0a58ca" stroke="#ffffff" stroke-width="6"/>
      <text x="50" y="62" font-family="'Outfit', sans-serif" font-weight="900" font-size="36" fill="#ffffff" text-anchor="middle">E</text>
    </svg>`
  },
  {
    id: "reg-prohibido-camiones",
    category: "reglamentaria",
    name: "Prohibido circular camiones",
    meaning: "Prohibición de circulación para vehículos de carga pesada (camiones, acoplados) en el tramo de la calzada señalizado.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <path d="M 28 50 L 32 40 L 52 40 L 52 46 L 68 46 L 72 52 L 72 60 L 68 60 L 68 57 C 68 55, 64 55, 64 57 L 64 60 L 36 60 L 36 57 C 36 55, 32 55, 32 57 L 32 60 L 28 60 Z" fill="#000000"/>
      <circle cx="34" cy="60" r="4" fill="#000000"/>
      <circle cx="66" cy="60" r="4" fill="#000000"/>
      <line x1="20" y1="20" x2="80" y2="80" stroke="#cc0000" stroke-width="8"/>
    </svg>`
  },
  {
    id: "reg-prohibido-automotores",
    category: "reglamentaria",
    name: "Prohibido circular automotores",
    meaning: "Prohibición de acceso y circulación para toda clase de vehículos motorizados de cuatro o más ruedas.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <path d="M 30 54 L 30 46 C 30 42, 33 42, 36 42 L 64 42 C 67 42, 70 42, 70 46 L 70 54 L 73 54 L 73 62 C 73 64, 71 64, 71 62 L 69 62 L 69 64 L 63 64 L 63 62 L 37 62 L 37 64 L 31 64 L 31 62 L 29 62 C 29 64, 27 64, 27 62 L 27 54 Z" fill="#000000"/>
      <rect x="34" y="45" width="32" height="6" fill="#ffffff"/>
      <circle cx="34" cy="54" r="2.5" fill="#ffffff"/>
      <circle cx="66" cy="54" r="2.5" fill="#ffffff"/>
      <line x1="20" y1="20" x2="80" y2="80" stroke="#cc0000" stroke-width="8"/>
    </svg>`
  },
  {
    id: "reg-prohibido-bicis",
    category: "reglamentaria",
    name: "Prohibido circular bicicletas",
    meaning: "Prohibición de circular con bicicletas u otros rodados similares por la calzada correspondiente.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <circle cx="35" cy="55" r="8" fill="none" stroke="#000000" stroke-width="2"/>
      <circle cx="65" cy="55" r="8" fill="none" stroke="#000000" stroke-width="2"/>
      <path d="M 35 55 L 45 42 L 58 42 M 65 55 L 58 42 M 45 42 L 48 35 M 58 42 L 56 35" fill="none" stroke="#000000" stroke-width="2"/>
      <line x1="20" y1="20" x2="80" y2="80" stroke="#cc0000" stroke-width="8"/>
    </svg>`
  },
  {
    id: "reg-prohibido-adelantar",
    category: "reglamentaria",
    name: "Prohibido adelantar",
    meaning: "Indica que está prohibido realizar la maniobra de sobrepaso a otros vehículos motorizados en este tramo del camino.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <!-- Car 1 (Black, right) -->
      <path d="M 52 56 C 52 52, 54 52, 56 52 L 68 52 C 70 52, 72 52, 72 56 L 72 63 C 72 65, 71 65, 71 63 L 69 63 L 69 65 L 67 65 L 67 63 L 57 63 L 57 65 L 55 65 L 55 63 L 53 63 C 53 65, 52 65, 52 63 Z" fill="#000000"/>
      <!-- Car 2 (Red, left) -->
      <path d="M 28 56 C 28 52, 30 52, 32 52 L 44 52 C 46 52, 48 52, 48 56 L 48 63 C 48 65, 47 65, 47 63 L 45 63 L 45 65 L 43 65 L 43 63 L 33 63 L 33 65 L 31 65 L 31 63 L 29 63 C 29 65, 28 65, 28 63 Z" fill="#cc0000"/>
      <line x1="20" y1="20" x2="80" y2="80" stroke="#cc0000" stroke-width="8"/>
    </svg>`
  },
  {
    id: "reg-carga-maxima",
    category: "reglamentaria",
    name: "Carga máxima permitida",
    meaning: "Prohibición de circular para vehículos cuyo peso de carga útil o peso máximo transmitido por eje supere el valor indicado (en toneladas).",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <text x="50" y="52" font-family="'Outfit', sans-serif" font-weight="900" font-size="28" fill="#000000" text-anchor="middle">6</text>
      <text x="50" y="70" font-family="'Outfit', sans-serif" font-weight="800" font-size="16" fill="#000000" text-anchor="middle">t</text>
    </svg>`
  },
  {
    id: "reg-altura-maxima",
    category: "reglamentaria",
    name: "Altura máxima permitida",
    meaning: "Prohibición de circular con vehículos cuya altura máxima, incluida la carga, supere la cifra establecida.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <text x="50" y="55" font-family="'Outfit', sans-serif" font-weight="900" font-size="16" fill="#000000" text-anchor="middle">3,50m</text>
      <!-- Arrow Up -->
      <polygon points="50,15 45,23 55,23" fill="#000000"/>
      <line x1="50" y1="18" x2="50" y2="35" stroke="#000000" stroke-width="2"/>
      <!-- Arrow Down -->
      <polygon points="50,85 45,77 55,77" fill="#000000"/>
      <line x1="50" y1="82" x2="50" y2="65" stroke="#000000" stroke-width="2"/>
    </svg>`
  },
  {
    id: "reg-ancho-maximo",
    category: "reglamentaria",
    name: "Ancho máximo permitido",
    meaning: "Prohibición de paso a vehículos cuya anchura total declarada sea superior a la cota indicada en el cartel.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <text x="50" y="55" font-family="'Outfit', sans-serif" font-weight="900" font-size="16" fill="#000000" text-anchor="middle">2,30m</text>
      <!-- Arrow Left -->
      <polygon points="15,50 23,45 23,55" fill="#000000"/>
      <line x1="18" y1="50" x2="28" y2="50" stroke="#000000" stroke-width="2"/>
      <!-- Arrow Right -->
      <polygon points="85,50 77,45 77,55" fill="#000000"/>
      <line x1="82" y1="50" x2="72" y2="50" stroke="#000000" stroke-width="2"/>
    </svg>`
  },
  {
    id: "reg-velocidad-maxima",
    category: "reglamentaria",
    name: "Velocidad máxima permitida",
    meaning: "Límite superior absoluto de velocidad permitida (en km/h) para transitar por la vía regulada, aplicable en condiciones normales.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <text x="50" y="60" font-family="'Outfit', sans-serif" font-weight="900" font-size="32" fill="#000000" text-anchor="middle">40</text>
    </svg>`
  },
  {
    id: "reg-prohibido-bocina",
    category: "reglamentaria",
    name: "Prohibido tocar bocina",
    meaning: "Prohibición de hacer uso de la bocina acústica o señales sonoras de advertencia, salvo situaciones de inminente riesgo de accidente.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <path d="M 30 45 L 42 45 L 55 35 L 55 65 L 42 55 L 30 55 Z" fill="#000000"/>
      <path d="M 60 42 C 63 45, 63 55, 60 58 M 65 38 C 70 43, 70 57, 65 62" fill="none" stroke="#000000" stroke-width="3" stroke-linecap="round"/>
      <line x1="20" y1="20" x2="80" y2="80" stroke="#cc0000" stroke-width="8"/>
    </svg>`
  },
  {
    id: "reg-conserve-derecha",
    category: "reglamentaria",
    name: "Conserve su derecha",
    meaning: "Obligación de mantener la circulación por el carril de la derecha, permitiendo el flujo de sobrepasos por el lado izquierdo.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <!-- Car icon -->
      <path d="M 30 54 C 30 50, 32 50, 34 50 L 48 50 C 50 50, 52 50, 52 54 L 52 61 L 30 61 Z" fill="#000000"/>
      <circle cx="34" cy="61" r="2" fill="#ffffff"/>
      <circle cx="48" cy="61" r="2" fill="#ffffff"/>
      <!-- Arrow pointing right -->
      <polygon points="68,55 58,48 58,62" fill="#000000"/>
      <line x1="42" y1="55" x2="60" y2="55" stroke="#000000" stroke-width="3"/>
    </svg>`
  },
  {
    id: "reg-doble-circulacion",
    category: "reglamentaria",
    name: "Doble circulación",
    meaning: "Indica que la calzada cambia o posee circulación de doble sentido de tránsito en el tramo siguiente.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <!-- Arrow Up -->
      <polygon points="35,25 28,35 42,35" fill="#000000"/>
      <line x1="35" y1="32" x2="35" y2="70" stroke="#000000" stroke-width="5"/>
      <!-- Arrow Down -->
      <polygon points="65,75 58,65 72,65" fill="#000000"/>
      <line x1="65" y1="68" x2="65" y2="30" stroke="#000000" stroke-width="5"/>
    </svg>`
  },
  {
    id: "reg-circulacion-obligatoria-a",
    category: "reglamentaria",
    name: "Circulación obligatoria (Giro derecha)",
    meaning: "Indica la dirección y sentido que los conductores deben seguir obligatoriamente.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <polygon points="75,50 50,30 50,42 25,42 25,58 50,58 50,70" fill="#000000"/>
    </svg>`
  },
  {
    id: "reg-circulacion-obligatoria-b",
    category: "reglamentaria",
    name: "Circulación obligatoria (Frente)",
    meaning: "Indica la obligación de continuar la marcha en la misma dirección de manera frontal.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#0a58ca" stroke="#ffffff" stroke-width="6"/>
      <polygon points="50,20 30,45 42,45 42,78 58,78 58,45 70,45" fill="#ffffff"/>
    </svg>`
  },
  {
    id: "reg-circulacion-obligatoria-c",
    category: "reglamentaria",
    name: "Sentido del tránsito (Cartel informativo)",
    meaning: "Cartel complementario indicativo del sentido obligatorio único en el que está habilitada la calle.",
    svg: `<svg viewBox="0 0 120 70" width="120" height="70">
      <rect x="5" y="5" width="110" height="60" rx="6" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <polygon points="95,35 65,15 65,27 25,27 25,43 65,43 65,55" fill="#ffffff"/>
    </svg>`
  },

  // ==========================================
  // SEÑALES DE PREVENCION (Warning)
  // ==========================================
  {
    id: "prev-ffcc-a",
    category: "prevencion",
    name: "Paso a nivel con locomotoras (A)",
    meaning: "Previene sobre la presencia cercana de un paso a nivel ferroviario de cualquier clase.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Steam Train Icon -->
      <path d="M 28 58 L 72 58 L 72 54 L 68 54 L 68 44 L 56 44 L 56 42 L 58 42 L 58 38 L 50 38 L 50 44 L 42 44 L 42 38 L 36 38 L 36 44 L 32 44 L 32 54 Z" fill="#000000"/>
      <circle cx="38" cy="61" r="4" fill="#000000"/>
      <circle cx="48" cy="61" r="4" fill="#000000"/>
      <circle cx="58" cy="61" r="4" fill="#000000"/>
      <text x="50" y="78" font-family="'Outfit', sans-serif" font-weight="900" font-size="8" fill="#000000" text-anchor="middle">A</text>
    </svg>`
  },
  {
    id: "prev-ffcc-b",
    category: "prevencion",
    name: "Paso a nivel con locomotoras (B - Triángulo)",
    meaning: "Señal de prevención de paso a nivel con forma especial triangular de estilo clásico.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <polygon points="50,10 92,85 8,85" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <!-- Steam Train Icon -->
      <path d="M 32 64 L 68 64 L 68 60 L 64 60 L 64 52 L 54 52 L 54 50 L 56 50 L 56 46 L 48 46 L 48 52 L 42 52 L 42 46 L 38 46 L 38 52 L 34 52 Z" fill="#000000"/>
      <circle cx="40" cy="67" r="3" fill="#000000"/>
      <circle cx="50" cy="67" r="3" fill="#000000"/>
      <circle cx="60" cy="67" r="3" fill="#000000"/>
      <text x="50" y="80" font-family="'Outfit', sans-serif" font-weight="900" font-size="8" fill="#000000" text-anchor="middle">B</text>
    </svg>`
  },
  {
    id: "prev-ffcc-c",
    category: "prevencion",
    name: "Paso a nivel sin barreras (C)",
    meaning: "Advierte la proximidad de un cruce ferroviario libre que no cuenta con portones o barreras mecánicas protectoras.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Tracks Icon -->
      <line x1="35" y1="35" x2="65" y2="65" stroke="#000000" stroke-width="4"/>
      <line x1="37" y1="33" x2="67" y2="63" stroke="#000000" stroke-width="4"/>
      <line x1="30" y1="50" x2="50" y2="30" stroke="#000000" stroke-width="3"/>
      <line x1="40" y1="60" x2="60" y2="40" stroke="#000000" stroke-width="3"/>
      <line x1="50" y1="70" x2="70" y2="50" stroke="#000000" stroke-width="3"/>
      <text x="50" y="78" font-family="'Outfit', sans-serif" font-weight="900" font-size="8" fill="#000000" text-anchor="middle">C</text>
    </svg>`
  },
  {
    id: "prev-ffcc-d",
    category: "prevencion",
    name: "Paso a nivel con barreras (D)",
    meaning: "Advierte la presencia de un cruce con vías de ferrocarril que cuenta con un sistema de barreras protectoras.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Fence/Gate icon -->
      <rect x="30" y="42" width="40" height="15" fill="none" stroke="#000000" stroke-width="3"/>
      <line x1="38" y1="42" x2="38" y2="57" stroke="#000000" stroke-width="2"/>
      <line x1="46" y1="42" x2="46" y2="57" stroke="#000000" stroke-width="2"/>
      <line x1="54" y1="42" x2="54" y2="57" stroke="#000000" stroke-width="2"/>
      <line x1="62" y1="42" x2="62" y2="57" stroke="#000000" stroke-width="2"/>
      <text x="50" y="78" font-family="'Outfit', sans-serif" font-weight="900" font-size="8" fill="#000000" text-anchor="middle">D</text>
    </svg>`
  },
  {
    id: "prev-curva-peligrosa",
    category: "prevencion",
    name: "Curva muy peligrosa",
    meaning: "Advierte sobre una curva extremadamente cerrada a la izquierda o derecha.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <polygon points="50,10 92,85 8,85" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <!-- Curve arrow -->
      <path d="M 60 70 L 60 55 C 60 45, 52 38, 42 38 L 35 38" fill="none" stroke="#000000" stroke-width="5" stroke-linecap="round"/>
      <polygon points="35,38 43,33 43,43" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-curva-pronunciada",
    category: "prevencion",
    name: "Curva pronunciada",
    meaning: "Advierte la aproximación de un giro o curva de radio reducido que exige disminuir la velocidad ordinaria.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <path d="M 40 65 L 40 45 C 40 38, 42 36, 50 36 L 62 36" fill="none" stroke="#000000" stroke-width="7" stroke-linejoin="round"/>
      <polygon points="62,36 54,30 54,42" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-curva",
    category: "prevencion",
    name: "Curva",
    meaning: "Prevención ante la proximidad de una curva convencional del camino en la dirección indicada.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <path d="M 35 65 C 35 45, 45 35, 60 35" fill="none" stroke="#000000" stroke-width="7" stroke-linecap="round"/>
      <polygon points="60,35 52,29 52,41" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-camino-sinuoso",
    category: "prevencion",
    name: "Camino sinuoso",
    meaning: "Advierte sobre una sucesión de tres o más curvas seguidas en sentidos opuestos del camino.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <path d="M 50 68 C 58 62, 58 58, 50 52 C 42 46, 42 42, 50 35 L 50 30" fill="none" stroke="#000000" stroke-width="7" stroke-linecap="round"/>
      <polygon points="50,26 44,34 56,34" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-curva-contracurva",
    category: "prevencion",
    name: "Curva y contracurva",
    meaning: "Advierte sobre dos curvas consecutivas de sentido contrario (surgiendo primero la que indica el vector).",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <path d="M 40 65 L 40 52 L 60 44 L 60 32" fill="none" stroke="#000000" stroke-width="7" stroke-linejoin="round"/>
      <polygon points="60,26 54,34 66,34" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-curva-contracurva-menor",
    category: "prevencion",
    name: "Curva y contracurva menor",
    meaning: "Dos curvas consecutivas de menor ángulo o menor riesgo vial relativo.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <path d="M 42 65 C 42 54, 58 54, 58 40 L 58 32" fill="none" stroke="#000000" stroke-width="6" stroke-linecap="round"/>
      <polygon points="58,26 53,34 63,34" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-cruce-caminos",
    category: "prevencion",
    name: "Cruce de caminos",
    meaning: "Advierte una intersección simple en cruz con otra vía vehicular de similar jerarquía sin semáforo.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <line x1="50" y1="28" x2="50" y2="72" stroke="#000000" stroke-width="8"/>
      <line x1="28" y1="50" x2="72" y2="50" stroke="#000000" stroke-width="8"/>
    </svg>`
  },
  {
    id: "prev-bifurcacion-t",
    category: "prevencion",
    name: "Bifurcación en T",
    meaning: "Advierte la aproximación a una calle que termina perpendicularmente sobre la que se transita, obligando a doblar.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <line x1="50" y1="50" x2="50" y2="72" stroke="#000000" stroke-width="8"/>
      <line x1="28" y1="50" x2="72" y2="50" stroke="#000000" stroke-width="8"/>
    </svg>`
  },
  {
    id: "prev-bifurcacion-y",
    category: "prevencion",
    name: "Bifurcación en Y",
    meaning: "Indica que la calzada se abre en dos vías en forma de horquilla inclinada, teniendo que elegir una dirección.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <path d="M 50 72 L 50 50 L 32 32 M 50 50 L 68 32" fill="none" stroke="#000000" stroke-width="8" stroke-linecap="square"/>
    </svg>`
  },
  {
    id: "prev-camino-lateral",
    category: "prevencion",
    name: "Camino lateral",
    meaning: "Advierte sobre la incorporación o empalme perpendicular de un camino lateral por el flanco derecho o izquierdo.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <line x1="50" y1="28" x2="50" y2="72" stroke="#000000" stroke-width="8"/>
      <line x1="50" y1="50" x2="72" y2="50" stroke="#000000" stroke-width="8"/>
    </svg>`
  },
  {
    id: "prev-camino-lateral-diagonal",
    category: "prevencion",
    name: "Camino lateral (diagonal)",
    meaning: "Advierte la incorporación o cruce diagonal de un camino secundario por el lateral del camino principal.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <line x1="50" y1="28" x2="50" y2="72" stroke="#000000" stroke-width="8"/>
      <line x1="50" y1="50" x2="68" y2="35" stroke="#000000" stroke-width="6"/>
    </svg>`
  },
  {
    id: "prev-empalmes-contrarios",
    category: "prevencion",
    name: "Empalmes contrarios sucesivos",
    meaning: "Indica la existencia próxima de dos cruces laterales consecutivos a muy corta distancia de lados opuestos.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <line x1="50" y1="28" x2="50" y2="72" stroke="#000000" stroke-width="8"/>
      <line x1="50" y1="58" x2="68" y2="58" stroke="#000000" stroke-width="6"/>
      <line x1="32" y1="42" x2="50" y2="42" stroke="#000000" stroke-width="6"/>
    </svg>`
  },
  {
    id: "prev-rotonda",
    category: "prevencion",
    name: "Rotonda",
    meaning: "Advierte la proximidad de una rotonda giratoria obligatoria donde los vehículos deben rodear la isla central.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Three circular arrows -->
      <path d="M 50 30 A 20 20 0 0 1 70 50" fill="none" stroke="#000000" stroke-width="5" stroke-linecap="round"/>
      <polygon points="70,50 65,42 75,42" fill="#000000"/>
      <path d="M 70 50 A 20 20 0 0 1 50 70" fill="none" stroke="#000000" stroke-width="5" stroke-linecap="round"/>
      <polygon points="50,70 55,65 55,75" fill="#000000"/>
      <path d="M 50 70 A 20 20 0 0 1 30 50" fill="none" stroke="#000000" stroke-width="5" stroke-linecap="round"/>
      <polygon points="30,50 35,58 25,58" fill="#000000"/>
      <path d="M 30 50 A 20 20 0 0 1 50 30" fill="none" stroke="#000000" stroke-width="5" stroke-linecap="round"/>
      <polygon points="50,30 45,35 45,25" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-incorporacion",
    category: "prevencion",
    name: "Incorporación de tránsito",
    meaning: "Advierte sobre una vía donde se incorporan vehículos desde un carril de aceleración lateral.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <line x1="45" y1="28" x2="45" y2="72" stroke="#000000" stroke-width="8"/>
      <!-- Merging curved path -->
      <path d="M 68 62 C 60 55, 52 50, 48 48" fill="none" stroke="#000000" stroke-width="5" stroke-linecap="round"/>
      <polygon points="45,45 53,42 53,52" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-semaforo",
    category: "prevencion",
    name: "Proximidad de semáforo",
    meaning: "Advierte sobre una intersección semaforizada a corta distancia donde deberá adecuar la velocidad.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Traffic Light Case -->
      <rect x="42" y="30" width="16" height="40" rx="4" fill="#333333"/>
      <circle cx="50" cy="37" r="5" fill="#ff3333"/>
      <circle cx="50" cy="50" r="5" fill="#ffcc00"/>
      <circle cx="50" cy="63" r="5" fill="#33cc33"/>
    </svg>`
  },
  {
    id: "prev-irregularidad-serrucho",
    category: "prevencion",
    name: "Irregularidad calzada (Serrucho)",
    meaning: "Advierte la cercanía de deformaciones periódicas y rugosidades transversales molestas en la calzada.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <path d="M 25 55 Q 31 43, 37 55 Q 43 43, 50 55 Q 56 43, 62 55 Q 68 43, 75 55" fill="none" stroke="#000000" stroke-width="5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "prev-lomo-burro",
    category: "prevencion",
    name: "Elevación transversal (Lomo de burro)",
    meaning: "Advierte una sobre-elevación artificial en la calzada destinada a obligar la reducción sustancial de velocidad.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <path d="M 25 55 L 40 55 Q 50 40, 60 55 L 75 55" fill="none" stroke="#000000" stroke-width="6" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "prev-baden",
    category: "prevencion",
    name: "Depresión transversal (Badén)",
    meaning: "Advierte una hondonada o canal transversal profundo en la calzada, recomendando disminuir la velocidad para no dañar el vehículo.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <path d="M 25 50 L 40 50 Q 50 65, 60 50 L 75 50" fill="none" stroke="#000000" stroke-width="6" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "prev-pendiente-bajada",
    category: "prevencion",
    name: "Pendiente peligrosa (Bajada)",
    meaning: "Señala una cuesta abajo empinada donde debe controlarse la velocidad mediante rebajes de marcha.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Ramp -->
      <polygon points="25,65 75,65 75,45" fill="#000000"/>
      <!-- Car silhouette going down -->
      <rect x="40" y="38" width="16" height="8" rx="2" transform="rotate(22 48 42)" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-pendiente-subida",
    category: "prevencion",
    name: "Pendiente peligrosa (Subida)",
    meaning: "Advierte una cuesta empinada ascendente donde los motores pueden exigir cambios de fuerza bajos.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Ramp -->
      <polygon points="25,65 75,65 25,45" fill="#000000"/>
      <!-- Car silhouette going up -->
      <rect x="40" y="38" width="16" height="8" rx="2" transform="rotate(-22 48 42)" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-calzada-estrecha",
    category: "prevencion",
    name: "Calzada estrecha",
    meaning: "Advierte que la calzada disminuye su ancho en ambos flancos laterales de circulación.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <path d="M 38 68 L 38 52 L 44 42 L 44 28 M 62 68 L 62 52 L 56 42 L 56 28" fill="none" stroke="#000000" stroke-width="5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "prev-puente-angosto",
    category: "prevencion",
    name: "Puente angosto",
    meaning: "Advierte que el puente que sigue posee un ancho de calzada inferior al de la vía por la que circula.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <path d="M 38 70 L 38 55 Q 38 50, 44 48 L 44 30 M 62 70 L 62 55 Q 62 50, 56 48 L 56 30" fill="none" stroke="#000000" stroke-width="5"/>
      <line x1="38" y1="50" x2="32" y2="50" stroke="#000000" stroke-width="3"/>
      <line x1="62" y1="50" x2="68" y2="50" stroke="#000000" stroke-width="3"/>
    </svg>`
  },
  {
    id: "prev-puente-movil",
    category: "prevencion",
    name: "Puente móvil",
    meaning: "Previene sobre la presencia de un puente levadizo u orientable que interrumpe temporalmente la vía terrestre.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Lifting bridge -->
      <line x1="25" y1="60" x2="75" y2="60" stroke="#000000" stroke-width="4"/>
      <line x1="45" y1="60" x2="60" y2="40" stroke="#000000" stroke-width="5"/>
      <path d="M 30 65 L 30 72 M 70 65 L 70 72" stroke="#000000" stroke-width="3"/>
    </svg>`
  },
  {
    id: "prev-obras",
    category: "prevencion",
    name: "Obras",
    meaning: "Advierte la presencia de obreros, maquinarias o trabajos temporales de reparación sobre la calzada.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Shovel worker icon -->
      <circle cx="48" cy="38" r="4" fill="#000000"/>
      <path d="M 40 48 L 52 46 L 60 56 L 68 56 M 52 46 L 50 55 L 42 66" fill="none" stroke="#000000" stroke-width="3"/>
      <!-- Shovel -->
      <line x1="58" y1="46" x2="68" y2="62" stroke="#000000" stroke-width="2"/>
      <polygon points="68,62 64,65 70,66" fill="#000000"/>
      <!-- Ground line -->
      <line x1="28" y1="66" x2="72" y2="66" stroke="#000000" stroke-width="3"/>
    </svg>`
  },
  {
    id: "prev-doble-circulacion-proxima",
    category: "prevencion",
    name: "Doble circulación próxima",
    meaning: "Advierte que más adelante la calzada pasará a ser de doble sentido de circulación obligatoria.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Up Arrow -->
      <polygon points="40,32 34,42 46,42" fill="#000000"/>
      <line x1="40" y1="40" x2="40" y2="68" stroke="#000000" stroke-width="5"/>
      <!-- Down Arrow -->
      <polygon points="60,68 54,58 66,58" fill="#000000"/>
      <line x1="60" y1="60" x2="60" y2="32" stroke="#000000" stroke-width="5"/>
    </svg>`
  },
  {
    id: "prev-sentido-a",
    category: "prevencion",
    name: "Sentido de circulación (A - Único)",
    meaning: "Indica la circulación obligatoria en una sola dirección horizontal.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="10" y="35" width="80" height="30" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <polygon points="75,50 55,40 55,46 25,46 25,54 55,54 55,60" fill="#000000"/>
      <text x="50" y="92" font-family="'Outfit', sans-serif" font-weight="900" font-size="10" fill="#000000" text-anchor="middle">A</text>
    </svg>`
  },
  {
    id: "prev-sentido-b",
    category: "prevencion",
    name: "Sentido de circulación (B - Doble)",
    meaning: "Indica que el sentido en la calle transversal es de doble circulación.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="10" y="35" width="80" height="30" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Arrow Left -->
      <polygon points="20,50 35,42 35,47 50,47 50,53 35,53 35,58" fill="#000000"/>
      <!-- Arrow Right -->
      <polygon points="80,50 65,42 65,47 50,47 50,53 65,53 65,58" fill="#000000"/>
      <text x="50" y="92" font-family="'Outfit', sans-serif" font-weight="900" font-size="10" fill="#000000" text-anchor="middle">B</text>
    </svg>`
  },
  {
    id: "prev-derrumbe",
    category: "prevencion",
    name: "Zona de derrumbe",
    meaning: "Advierte sobre la posible caída de rocas o materiales a la calzada, recomendando no detenerse.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Hill -->
      <polygon points="25,65 55,30 55,65" fill="#000000"/>
      <!-- Falling rocks -->
      <circle cx="62" cy="45" r="3" fill="#000000"/>
      <circle cx="68" cy="52" r="2.5" fill="#000000"/>
      <polygon points="58,58 64,55 60,62" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-calzada-resbaladiza",
    category: "prevencion",
    name: "Calzada resbaladiza",
    meaning: "Advierte tramos donde el pavimento pierde tracción en presencia de humedad o lluvia, pudiendo derrapar.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Slipping car -->
      <rect x="42" y="36" width="16" height="8" rx="2" fill="#000000"/>
      <path d="M 45 44 C 45 44, 48 55, 52 50 C 56 45, 60 58, 60 58 M 55 44 C 55 44, 58 55, 62 50" fill="none" stroke="#000000" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "prev-maquinaria-agricola",
    category: "prevencion",
    name: "Maquinaria agrícola",
    meaning: "Advierte la posible incorporación o circulación de tractores y cosechadoras a bajas velocidades.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Tractor silhouette -->
      <circle cx="62" cy="58" r="8" fill="none" stroke="#000000" stroke-width="3"/>
      <circle cx="38" cy="60" r="5" fill="none" stroke="#000000" stroke-width="2.5"/>
      <rect x="40" y="46" width="16" height="10" fill="#000000"/>
      <line x1="38" y1="60" x2="62" y2="58" stroke="#000000" stroke-width="3"/>
    </svg>`
  },
  {
    id: "prev-cruce-peatonal",
    category: "prevencion",
    name: "Cruce de peatones",
    meaning: "Previene la existencia próxima de un cruce prioritario para peatones (senda peatonal).",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Walking person on crosswalk -->
      <circle cx="50" cy="35" r="4" fill="#000000"/>
      <path d="M 44 48 L 50 44 L 56 49 L 60 58 M 50 44 L 50 54 L 42 65 M 50 54 L 56 65" fill="none" stroke="#000000" stroke-width="4"/>
      <!-- Crosswalk stripes -->
      <line x1="32" y1="68" x2="68" y2="68" stroke="#000000" stroke-width="3"/>
    </svg>`
  },
  {
    id: "prev-escuela",
    category: "prevencion",
    name: "Escuela / Zona escolar",
    meaning: "Advierte la cercanía de establecimientos educativos. Exige reducir drásticamente la velocidad por presencia de escolares.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Two children walking -->
      <circle cx="44" cy="40" r="3.5" fill="#000000"/>
      <path d="M 44 43.5 L 44 54 L 41 64 M 44 46 L 38 52 M 44 54 L 47 64" fill="none" stroke="#000000" stroke-width="3"/>
      <circle cx="58" cy="44" r="3" fill="#000000"/>
      <path d="M 58 47 L 58 55 L 56 64 M 58 49 L 63 54 M 58 55 L 61 64" fill="none" stroke="#000000" stroke-width="2.5"/>
    </svg>`
  },
  {
    id: "prev-animales-sueltos",
    category: "prevencion",
    name: "Animales sueltos",
    meaning: "Advierte sobre tramos con posible cruce de ganado o animales silvestres en la calzada.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Cow silhouette -->
      <path d="M 28 50 C 28 44, 34 44, 38 44 L 62 44 C 68 44, 72 48, 72 56 L 68 56 L 68 66 M 60 56 L 60 66 M 34 50 L 34 66 M 40 50 L 40 66" fill="none" stroke="#000000" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M 28 50 L 22 45 L 24 53 Z" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-altura-limitada",
    category: "prevencion",
    name: "Altura limitada (Prevención)",
    meaning: "Advierte sobre un obstáculo físico a corta distancia cuya altura máxima de paso es restringida.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <text x="50" y="55" font-family="'Outfit', sans-serif" font-weight="900" font-size="12" fill="#000000" text-anchor="middle">4m50</text>
      <polygon points="50,23 45,30 55,30" fill="#000000"/>
      <polygon points="50,77 45,70 55,70" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-ancho-limitada",
    category: "prevencion",
    name: "Ancho limitado (Prevención)",
    meaning: "Advierte la existencia próxima de un estrechamiento vial donde el ancho máximo está limitado.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <text x="50" y="55" font-family="'Outfit', sans-serif" font-weight="900" font-size="14" fill="#000000" text-anchor="middle">3m</text>
      <polygon points="23,50 30,45 30,55" fill="#000000"/>
      <polygon points="77,50 70,45 70,55" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-comienzo-camino-dividido",
    category: "prevencion",
    name: "Comienzo de camino dividido",
    meaning: "Advierte que la calzada se bifurca separada físicamente por un cantero central o divisor físico.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Divider wedge top -->
      <path d="M 46 28 C 46 36, 54 36, 54 28 L 50 22 Z" fill="#000000"/>
      <!-- Arrows passing left/right -->
      <path d="M 35 62 L 35 48 C 35 40, 42 36, 46 36" fill="none" stroke="#000000" stroke-width="4"/>
      <polygon points="46,36 42,32 42,40" fill="#000000"/>
      <path d="M 65 62 L 65 48 C 65 40, 58 36, 54 36" fill="none" stroke="#000000" stroke-width="4"/>
      <polygon points="54,36 58,32 58,40" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-fin-camino-dividido",
    category: "prevencion",
    name: "Fin de camino dividido",
    meaning: "Advierte que finaliza la separación física de calzadas, volviendo al régimen común de circulación.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Divider wedge bottom -->
      <path d="M 46 62 C 46 54, 54 54, 54 62 L 50 68 Z" fill="#000000"/>
      <!-- Arrows merging -->
      <path d="M 35 28 L 35 42 C 35 50, 42 54, 46 54" fill="none" stroke="#000000" stroke-width="4"/>
      <polygon points="46,54 42,50 42,58" fill="#000000"/>
      <path d="M 65 28 L 65 42 C 65 50, 58 54, 54 54" fill="none" stroke="#000000" stroke-width="4"/>
      <polygon points="54,54 58,50 58,58" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-aeropuerto",
    category: "prevencion",
    name: "Aeropuerto",
    meaning: "Advierte el sobrevuelo de aeronaves a baja altura debido a la cercanía de pistas de aterrizaje.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <!-- Airplane icon -->
      <path d="M 50 25 L 54 42 L 72 42 L 72 48 L 54 48 L 58 64 L 64 64 L 64 68 L 50 66 L 36 68 L 36 64 L 42 64 L 46 48 L 28 48 L 28 42 L 46 42 Z" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-cruz-san-andres",
    category: "prevencion",
    name: "Cruz de San Andrés",
    meaning: "Indica la presencia inmediata sobre la calzada de un cruce con vías de ferrocarril. Exige detención total ante el aviso sonoro o luminoso.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <!-- White X with red/black borders -->
      <polygon points="10,25 25,10 90,75 75,90" fill="#ffffff" stroke="#cc0000" stroke-width="4"/>
      <polygon points="90,25 75,10 10,75 25,90" fill="#ffffff" stroke="#cc0000" stroke-width="4"/>
      <polygon points="10,25 25,10 90,75 75,90" fill="none" stroke="#000000" stroke-width="1"/>
      <polygon points="90,25 75,10 10,75 25,90" fill="none" stroke="#000000" stroke-width="1"/>
    </svg>`
  },

  // ==========================================
  // SEÑALES DE INFORMACION (Informational)
  // ==========================================
  {
    id: "info-socorro",
    category: "informacion",
    name: "Puesto de socorro",
    meaning: "Indica la proximidad de un centro médico, hospital o puesto de primeros auxilios de emergencia.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="5" y="5" width="90" height="90" rx="8" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <rect x="25" y="25" width="50" height="50" rx="4" fill="#ffffff"/>
      <!-- Red Cross -->
      <rect x="44" y="32" width="12" height="36" fill="#cc0000"/>
      <rect x="32" y="44" width="36" height="12" fill="#cc0000"/>
    </svg>`
  },
  {
    id: "info-aeropuerto",
    category: "informacion",
    name: "Aeropuerto (Servicio)",
    meaning: "Informa sobre la dirección o proximidad a un aeropuerto comercial o aeródromo civil.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="5" y="5" width="90" height="90" rx="8" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <!-- Airplane icon -->
      <path d="M 50 20 L 55 40 L 78 40 L 78 47 L 55 47 L 60 68 L 68 68 L 68 73 L 50 71 L 32 73 L 32 68 L 40 68 L 45 47 L 22 47 L 22 40 L 45 40 Z" fill="#ffffff"/>
    </svg>`
  },
  {
    id: "info-camping",
    category: "informacion",
    name: "Camping",
    meaning: "Informa sobre la existencia próxima de un campamento o zona habilitada para acampar.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="5" y="5" width="90" height="90" rx="8" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <!-- Tent -->
      <polygon points="50,22 80,72 65,72 50,45 35,72 20,72" fill="#ffffff"/>
      <line x1="15" y1="72" x2="85" y2="72" stroke="#ffffff" stroke-width="3"/>
    </svg>`
  },
  {
    id: "info-mecanico",
    category: "informacion",
    name: "Servicio mecánico",
    meaning: "Informa sobre la existencia cercana de un taller de reparaciones mecánicas generales.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="5" y="5" width="90" height="90" rx="8" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <!-- Wrench icon -->
      <path d="M 28 65 L 55 38 C 55 38, 58 30, 68 30 C 78 30, 75 42, 68 45 L 42 71 Z" fill="#ffffff"/>
      <circle cx="68" cy="35" r="4" fill="#0a58ca"/>
      <text x="50" y="85" font-family="'Outfit', sans-serif" font-weight="800" font-size="10" fill="#ffffff" text-anchor="middle">1 Km.</text>
    </svg>`
  },
  {
    id: "info-telefono",
    category: "informacion",
    name: "Servicio telefónico",
    meaning: "Indica la ubicación o distancia a un teléfono público útil a la vera de la ruta.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="5" y="5" width="90" height="90" rx="8" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <!-- Phone receiver -->
      <path d="M 35 30 Q 32 30, 32 35 C 32 58, 42 68, 65 68 Q 68 68, 68 65 L 63 58 Q 60 55, 57 58 L 53 62 C 45 56, 44 55, 38 47 L 42 43 Q 45 40, 42 37 Z" fill="#ffffff"/>
      <text x="50" y="85" font-family="'Outfit', sans-serif" font-weight="800" font-size="10" fill="#ffffff" text-anchor="middle">500 m.</text>
    </svg>`
  },
  {
    id: "info-gasolinera",
    category: "informacion",
    name: "Estación de servicio",
    meaning: "Informa de una gasolinera o punto de expendio de combustible cercano.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="5" y="5" width="90" height="90" rx="8" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <!-- Fuel pump -->
      <rect x="35" y="32" width="22" height="35" rx="3" fill="#ffffff"/>
      <rect x="40" y="38" width="12" height="12" fill="#0a58ca"/>
      <path d="M 57 42 C 65 42, 68 48, 68 56 M 68 56 L 68 64" fill="none" stroke="#ffffff" stroke-width="3"/>
      <text x="50" y="85" font-family="'Outfit', sans-serif" font-weight="800" font-size="10" fill="#ffffff" text-anchor="middle">1 Km.</text>
    </svg>`
  },
  {
    id: "info-restaurante",
    category: "informacion",
    name: "Restaurante",
    meaning: "Informa sobre la proximidad de un local de comida o restaurante habilitado.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="5" y="5" width="90" height="90" rx="8" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <!-- Fork and knife crossed -->
      <path d="M 32 28 C 32 38, 42 38, 42 48 L 42 68 M 32 28 L 32 42 M 37 28 L 37 42 L 47 68" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <path d="M 52 68 L 52 48 C 52 35, 68 35, 68 28 Z" fill="#ffffff"/>
      <text x="50" y="85" font-family="'Outfit', sans-serif" font-weight="800" font-size="10" fill="#ffffff" text-anchor="middle">500 m.</text>
    </svg>`
  },
  {
    id: "info-hotel",
    category: "informacion",
    name: "Hotel",
    meaning: "Informa sobre la proximidad de un hotel o servicio de alojamiento habilitado.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="5" y="5" width="90" height="90" rx="8" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <!-- Person in Bed -->
      <rect x="25" y="50" width="50" height="15" fill="#ffffff"/>
      <rect x="25" y="38" width="8" height="25" fill="#ffffff"/>
      <circle cx="40" cy="40" r="5" fill="#ffffff"/>
      <path d="M 48 50 L 70 50 L 70 44 L 48 44 Z" fill="#ffffff"/>
    </svg>`
  },
  {
    id: "info-permitido",
    category: "informacion",
    name: "Estacionamiento permitido (Servicio)",
    meaning: "Informa sobre una zona o dársena reservada de estacionamiento vehicular.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="5" y="5" width="90" height="90" rx="8" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <text x="50" y="66" font-family="'Outfit', sans-serif" font-weight="900" font-size="52" fill="#ffffff" text-anchor="middle">E</text>
    </svg>`
  },
  {
    id: "info-casas-rodantes",
    category: "informacion",
    name: "Estacionamiento para casas rodantes",
    meaning: "Informa sobre un área acondicionada específicamente para el estacionamiento y pernocte de casas rodantes/trailers.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="5" y="5" width="90" height="90" rx="8" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <!-- Trailer caravan silhouette -->
      <rect x="35" y="38" width="38" height="24" rx="4" fill="#ffffff"/>
      <rect x="42" y="44" width="10" height="8" fill="#0a58ca"/>
      <circle cx="45" cy="62" r="5" fill="#ffffff"/>
      <circle cx="63" cy="62" r="5" fill="#ffffff"/>
      <line x1="28" y1="62" x2="35" y2="62" stroke="#ffffff" stroke-width="3"/>
    </svg>`
  },
  {
    id: "info-carretera-interrumpida",
    category: "informacion",
    name: "Señal para Carretera Interrumpida",
    meaning: "Informa del estado transitable ('ABIERTO') o bloqueado ('CERRADO') de pasos fronterizos o rutas de montaña.",
    svg: `<svg viewBox="0 0 140 90" width="140" height="90">
      <rect x="5" y="5" width="130" height="80" rx="6" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <!-- Puyehue Panel -->
      <rect x="15" y="15" width="110" height="60" fill="#000000"/>
      <text x="70" y="32" font-family="'Outfit', sans-serif" font-weight="900" font-size="11" fill="#ffffff" text-anchor="middle">PUYEHUE</text>
      <rect x="25" y="40" width="90" height="24" fill="#198754"/>
      <text x="70" y="56" font-family="'Outfit', sans-serif" font-weight="900" font-size="12" fill="#ffffff" text-anchor="middle">ABIERTO</text>
    </svg>`
  },
  {
    id: "info-ruta-nac",
    category: "informacion",
    name: "Ruta Nacional 9",
    meaning: "Escudo identificador de la red vial nacional, en este caso correspondiente a la Ruta Nacional N° 9.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <!-- Shield shape -->
      <path d="M 20 15 L 80 15 L 80 45 C 80 65, 50 85, 50 85 C 50 85, 20 65, 20 45 Z" fill="#ffffff" stroke="#000000" stroke-width="2"/>
      <!-- Top banner blue -->
      <path d="M 20 15 L 80 15 L 80 32 L 20 32 Z" fill="#0a58ca"/>
      <text x="50" y="27" font-family="'Outfit', sans-serif" font-weight="800" font-size="10" fill="#ffffff" text-anchor="middle">Ruta Nac.</text>
      <text x="50" y="68" font-family="'Outfit', sans-serif" font-weight="900" font-size="32" fill="#000000" text-anchor="middle">9</text>
    </svg>`
  },
  {
    id: "info-ruta-prov",
    category: "informacion",
    name: "Ruta Provincial 4",
    meaning: "Indicador rectangular con borde superior redondeado que identifica a la Ruta Provincial N° 4 en Buenos Aires.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="20" y="15" width="60" height="70" rx="6" fill="#ffffff" stroke="#000000" stroke-width="2"/>
      <rect x="20" y="15" width="60" height="24" rx="2" fill="#198754"/>
      <text x="50" y="30" font-family="'Outfit', sans-serif" font-weight="800" font-size="8" fill="#ffffff" text-anchor="middle">Ruta Prov.</text>
      <text x="50" y="72" font-family="'Outfit', sans-serif" font-weight="900" font-size="32" fill="#000000" text-anchor="middle">4</text>
    </svg>`
  },
  {
    id: "info-cartel-destino",
    category: "informacion",
    name: "Cartel de Destino / Distancias",
    meaning: "Informa sobre las localidades próximas, las distancias en kilómetros correspondientes y el sentido de giro recomendado.",
    svg: `<svg viewBox="0 0 150 90" width="150" height="90">
      <rect x="5" y="5" width="140" height="80" rx="4" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <!-- Destination text lines -->
      <text x="15" y="30" font-family="'Outfit', sans-serif" font-weight="800" font-size="12" fill="#ffffff">SAN LUIS</text>
      <text x="135" y="30" font-family="'Outfit', sans-serif" font-weight="800" font-size="12" fill="#ffffff" text-anchor="end">95</text>
      <line x1="10" y1="45" x2="140" y2="45" stroke="#ffffff" stroke-width="1" stroke-dasharray="3"/>
      <text x="15" y="65" font-family="'Outfit', sans-serif" font-weight="800" font-size="12" fill="#ffffff">MENDOZA</text>
      <text x="135" y="65" font-family="'Outfit', sans-serif" font-weight="800" font-size="12" fill="#ffffff" text-anchor="end">353</text>
    </svg>`
  },
  {
    id: "info-recorrido",
    category: "informacion",
    name: "Recorrido a seguir (Giro a la izquierda indirecto)",
    meaning: "Indica el circuito o trayecto de calles a realizar (girando tres veces a la derecha) para poder cruzar transversalmente a la izquierda en avenidas con giro prohibido directo.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="5" y="5" width="90" height="90" rx="8" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <!-- Intersection Diagram -->
      <line x1="50" y1="15" x2="50" y2="85" stroke="#ffffff" stroke-width="6"/>
      <line x1="15" y1="50" x2="85" y2="50" stroke="#ffffff" stroke-width="6"/>
      <!-- Red prohibido circle (simplified) -->
      <circle cx="50" cy="50" r="10" fill="none" stroke="#cc0000" stroke-width="3"/>
      <line x1="43" y1="43" x2="57" y2="57" stroke="#cc0000" stroke-width="3"/>
      <!-- Loop Path -->
      <path d="M 50 80 L 50 62 L 68 62 L 68 38 L 40 38 L 40 50" fill="none" stroke="#ffcc00" stroke-width="3" stroke-dasharray="2"/>
      <polygon points="40,50 35,42 45,42" fill="#ffcc00"/>
    </svg>`
  },
  {
    id: "info-educacion-vial",
    category: "informacion",
    name: "Educación Vial (Conjunto complementario)",
    meaning: "Señales de tipo cartel textual que concientizan a conductores y peatones sobre reglas de oro de la seguridad vial.",
    svg: `<svg viewBox="0 0 140 100" width="140" height="100">
      <rect x="5" y="5" width="130" height="90" rx="4" fill="#ffffff" stroke="#000000" stroke-width="3"/>
      <rect x="5" y="5" width="130" height="24" fill="#000000"/>
      <text x="70" y="21" font-family="'Outfit', sans-serif" font-weight="900" font-size="10" fill="#ffffff" text-anchor="middle">EDUCACIÓN VIAL</text>
      <!-- Sub-panels -->
      <rect x="15" y="36" width="110" height="22" fill="#ffffff" stroke="#000000" stroke-width="1.5"/>
      <text x="70" y="50" font-family="'Outfit', sans-serif" font-weight="800" font-size="7" fill="#000000" text-anchor="middle">NO ADELANTAR EN LAS CURVAS</text>
      <rect x="15" y="64" width="110" height="22" fill="#ffffff" stroke="#000000" stroke-width="1.5"/>
      <text x="70" y="78" font-family="'Outfit', sans-serif" font-weight="800" font-size="7" fill="#000000" text-anchor="middle">DESTRUIR SEÑALES ES DELITO</text>
    </svg>`
  }
,
  // NUEVAS SEÑALES DE REGLAMENTACIÓN
  {
    id: "reg-prohibido-motos",
    category: "reglamentaria",
    name: "Prohibido circular motocicletas",
    meaning: "Prohibición de acceso y circulación para motocicletas, ciclomotores y motovehículos similares.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#cc0000" stroke-width="8"/>
      <circle cx="34" cy="58" r="7" fill="none" stroke="#000000" stroke-width="2.5"/>
      <circle cx="66" cy="58" r="7" fill="none" stroke="#000000" stroke-width="2.5"/>
      <path d="M 34 58 L 48 45 L 66 58 M 48 45 L 56 36 L 62 36" fill="none" stroke="#000000" stroke-width="3"/>
      <line x1="20" y1="20" x2="80" y2="80" stroke="#cc0000" stroke-width="8"/>
    </svg>`
  },
  {
    id: "reg-cadenas-obligatorias",
    category: "reglamentaria",
    name: "Uso obligatorio de cadenas",
    meaning: "Obligación de circular con cadenas de nieve o barro instaladas en las ruedas motrices del vehículo.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#0a58ca" stroke="#ffffff" stroke-width="6"/>
      <circle cx="50" cy="50" r="24" fill="none" stroke="#ffffff" stroke-width="8"/>
      <circle cx="50" cy="50" r="24" fill="none" stroke="#000000" stroke-dasharray="4 6" stroke-width="9"/>
      <text x="50" y="54" font-family="'Outfit', sans-serif" font-weight="900" font-size="12" fill="#ffffff" text-anchor="middle">CHAIN</text>
    </svg>`
  },
  {
    id: "reg-velocidad-minima",
    category: "reglamentaria",
    name: "Velocidad mínima obligatoria",
    meaning: "Obligación de circular a una velocidad igual o superior (en km/h) a la cifra indicada en la señal.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#0a58ca" stroke="#ffffff" stroke-width="6"/>
      <text x="50" y="62" font-family="'Outfit', sans-serif" font-weight="900" font-size="34" fill="#ffffff" text-anchor="middle">35</text>
    </svg>`
  },
  {
    id: "reg-paso-obligado-der",
    category: "reglamentaria",
    name: "Paso obligado (Derecha)",
    meaning: "Obliga a los conductores a pasar únicamente por el lado derecho del obstáculo o divisor vial señalizado.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#0a58ca" stroke="#ffffff" stroke-width="6"/>
      <polygon points="66,66 40,56 50,46" fill="#ffffff"/>
      <line x1="34" y1="34" x2="55" y2="55" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "reg-giro-obligatorio-izq",
    category: "reglamentaria",
    name: "Giro obligatorio (Izquierda)",
    meaning: "Obliga a realizar un giro hacia el lado izquierdo en la próxima intersección vial de manera ineludible.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="42" fill="#0a58ca" stroke="#ffffff" stroke-width="6"/>
      <path d="M 62 68 L 62 48 C 62 38, 55 32, 45 32 L 32 32" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
      <polygon points="32,32 42,26 42,38" fill="#ffffff"/>
    </svg>`
  },
  // NUEVAS SEÑALES DE PREVENCIÓN
  {
    id: "prev-atencion",
    category: "prevencion",
    name: "Atención (Peligro indeterminado)",
    meaning: "Advierte sobre la proximidad de un peligro en la vía que no cuenta con una señal específica. Exige precaución extrema.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <path d="M 50 30 L 50 56" stroke="#000000" stroke-width="8" stroke-linecap="round"/>
      <circle cx="50" cy="68" r="4.5" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-curva-cerrada",
    category: "prevencion",
    name: "Curva cerrada (Giro de 180°)",
    meaning: "Advierte sobre una curva en U o giro cerrado de casi 180 grados, obligando a reducir críticamente la marcha.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <path d="M 38 65 L 38 42 C 38 28, 62 28, 62 42 L 62 65" fill="none" stroke="#000000" stroke-width="7" stroke-linecap="round"/>
      <polygon points="62,65 57,56 67,56" fill="#000000"/>
    </svg>`
  },
  {
    id: "prev-ciclistas",
    category: "prevencion",
    name: "Ciclistas en la vía",
    meaning: "Advierte sobre la cercanía de ciclovías o tramos de ruta frecuentados habitualmente por ciclistas.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <circle cx="36" cy="55" r="7" fill="none" stroke="#000000" stroke-width="2.5"/>
      <circle cx="64" cy="55" r="7" fill="none" stroke="#000000" stroke-width="2.5"/>
      <path d="M 36 55 L 45 42 L 56 42 M 64 55 L 56 42 M 45 42 L 48 35 M 56 42 L 54 35" fill="none" stroke="#000000" stroke-width="2.5"/>
    </svg>`
  },
  {
    id: "prev-viento-lateral",
    category: "prevencion",
    name: "Viento lateral",
    meaning: "Advierte sobre ráfagas de viento fuerte y cruzado que pueden desestabilizar la dirección del vehículo.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <line x1="36" y1="28" x2="36" y2="70" stroke="#000000" stroke-width="3" stroke-linecap="round"/>
      <polygon points="36,32 68,36 64,52 36,46" fill="#000000"/>
      <line x1="46" y1="33.5" x2="46" y2="48" stroke="#ffffff" stroke-width="2"/>
      <line x1="56" y1="35" x2="56" y2="50" stroke="#ffffff" stroke-width="2"/>
    </svg>`
  },
  {
    id: "prev-banderillero",
    category: "prevencion",
    name: "Banderillero de obras",
    meaning: "Advierte la presencia de personal de obra regulando temporalmente el paso con banderas. Obedezca sus indicaciones.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="15" y="15" width="70" height="70" rx="4" transform="rotate(45 50 50)" fill="#ffcc00" stroke="#000000" stroke-width="3"/>
      <circle cx="46" cy="32" r="4" fill="#000000"/>
      <line x1="46" y1="36" x2="46" y2="65" stroke="#000000" stroke-width="4"/>
      <line x1="46" y1="44" x2="68" y2="44" stroke="#000000" stroke-width="3"/>
      <rect x="62" y="32" width="15" height="12" fill="#000000"/>
      <line x1="41" y1="65" x2="41" y2="76" stroke="#000000" stroke-width="3"/>
      <line x1="51" y1="65" x2="51" y2="76" stroke="#000000" stroke-width="3"/>
    </svg>`
  },
  // NUEVAS SEÑALES DE INFORMACIÓN
  {
    id: "info-policia",
    category: "informacion",
    name: "Policía / Destacamento policial",
    meaning: "Informa sobre la ubicación cercana de un puesto, comisaría o destacamento de la Policía de la Provincia de Buenos Aires.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="5" y="5" width="90" height="90" rx="8" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <path d="M 32 30 L 68 30 L 68 50 C 68 62, 50 72, 50 72 C 50 72, 32 62, 32 50 Z" fill="#ffffff"/>
      <text x="50" y="48" font-family="'Outfit', sans-serif" font-weight="900" font-size="8" fill="#0a58ca" text-anchor="middle">POLICIA</text>
    </svg>`
  },
  {
    id: "info-sanitarios",
    category: "informacion",
    name: "Servicios sanitarios / Baños",
    meaning: "Informa sobre la disponibilidad de baños públicos o servicios sanitarios en el sector.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="5" y="5" width="90" height="90" rx="8" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <circle cx="38" cy="32" r="3.5" fill="#ffffff"/>
      <path d="M 34 38 L 42 38 L 40 56 L 36 56 Z" fill="#ffffff"/>
      <line x1="35" y1="56" x2="35" y2="68" stroke="#ffffff" stroke-width="2"/>
      <line x1="41" y1="56" x2="41" y2="68" stroke="#ffffff" stroke-width="2"/>
      <circle cx="62" cy="32" r="3.5" fill="#ffffff"/>
      <path d="M 58 38 L 66 38 L 68 56 L 56 56 Z" fill="#ffffff"/>
      <line x1="59" y1="56" x2="59" y2="68" stroke="#ffffff" stroke-width="2"/>
      <line x1="65" y1="56" x2="65" y2="68" stroke="#ffffff" stroke-width="2"/>
    </svg>`
  },
  {
    id: "info-discapacitados",
    category: "informacion",
    name: "Zona reservada para discapacitados",
    meaning: "Informa sobre espacios exclusivos de estacionamiento o rampas de acceso adaptados para personas con movilidad reducida.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="5" y="5" width="90" height="90" rx="8" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <circle cx="54" cy="28" r="4.5" fill="#ffffff"/>
      <path d="M 46 48 A 12 12 0 1 1 54 62" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
      <path d="M 48 36 L 54 44 L 64 44 M 54 44 L 50 54 L 58 64" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "info-correo",
    category: "informacion",
    name: "Correo / Oficina postal",
    meaning: "Informa sobre la proximidad de un buzón postal, estafeta o sucursal de correo público/privado.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="5" y="5" width="90" height="90" rx="8" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <rect x="25" y="32" width="50" height="32" rx="3" fill="#ffffff"/>
      <polygon points="25,32 50,50 75,32" fill="#0a58ca"/>
    </svg>`
  },
  {
    id: "info-gomeri",
    category: "informacion",
    name: "Gomería / Gomerías de auxilio",
    meaning: "Informa de un taller mecánico destinado a la reparación e inflado de neumáticos de vehículos a la vera de la vía.",
    svg: `<svg viewBox="0 0 100 100" width="100" height="100">
      <rect x="5" y="5" width="90" height="90" rx="8" fill="#0a58ca" stroke="#ffffff" stroke-width="2"/>
      <circle cx="50" cy="50" r="16" fill="none" stroke="#ffffff" stroke-width="5"/>
      <circle cx="50" cy="50" r="11" fill="none" stroke="#ffffff" stroke-width="1.5"/>
      <path d="M 32 32 L 68 68" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
      <polygon points="32,32 38,28 32,25" fill="#ffffff"/>
    </svg>`
  }
];
