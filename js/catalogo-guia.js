/*
 * Catálogo ampliado de ejercicios.
 * Los nombres y su agrupación por zona muscular están indexados de la «Guía de ejercicios para
 * hipertrofia» (Sergio M. Coach, 2021). Las explicaciones (pasos y claves) e ilustraciones son propias
 * de esta app y se escriben por patrón de movimiento, con notas según el material o la variante.
 */
(function (global) {
  'use strict';
  const F = global.Figuras;
  const LISTA = [
  ["Pectoral", "Press con mancuernas ligera inclinación", "press_horizontal"],
  ["Pectoral", "Press inclinado con mancuernas", "press_horizontal"],
  ["Pectoral", "Press plano mancuernas", "press_horizontal"],
  ["Pectoral", "Press declinado con barra", "press_horizontal"],
  ["Pectoral", "Press declinado mancuernas", "press_horizontal"],
  ["Pectoral", "Press plano en multipower", "press_horizontal"],
  ["Pectoral", "Press ligera inclinación en multipower", "press_horizontal"],
  ["Pectoral", "Press inclinado en multipower", "press_horizontal"],
  ["Pectoral", "Press inclinado con barra", "press_horizontal"],
  ["Pectoral", "Press inverso en multipower", "press_horizontal"],
  ["Pectoral", "Press estrecho en multipower", "press_horizontal"],
  ["Pectoral", "Press estrecho con barra", "press_horizontal"],
  ["Pectoral", "Press en máquina prono", "press_horizontal"],
  ["Pectoral", "Cruces en polea sentado", "aperturas"],
  ["Pectoral", "Cruces en polea de pie", "aperturas"],
  ["Pectoral", "Bayesian flyes", "aperturas"],
  ["Pectoral", "High cable crossover", "aperturas"],
  ["Pectoral", "Low cable flyes", "aperturas"],
  ["Pectoral", "Aperturas en banco inclinado polea baja", "aperturas"],
  ["Pectoral", "Aperturas banco inclinado con mancuerna", "aperturas"],
  ["Pectoral", "Aperturas en banco plano desde polea baja", "aperturas"],
  ["Pectoral", "Aperturas banco plano mancuernas", "aperturas"],
  ["Pectoral", "Pec-fly", "aperturas"],
  ["Pectoral", "Fondos en paralelas agarre ancho", "fondos"],
  ["Pectoral", "Fondos máquina agarre ancho", "fondos"],
  ["Pectoral", "Hex press con mancuernas", "press_horizontal"],
  ["Pectoral", "Hex press en multipower", "press_horizontal"],
  ["Pectoral", "Aperturas con mancuerna en banco declinado", "aperturas"],
  ["Pectoral", "Aperturas desde polea baja en banco declinado", "aperturas"],
  ["Pectoral", "Press declinado en multipower", "press_horizontal"],
  ["Espalda", "Dominadas pronas", "dominadas"],
  ["Espalda", "Dominadas supinas", "dominadas"],
  ["Espalda", "Dominadas neutras", "dominadas"],
  ["Espalda", "Jalón al pecho prono", "jalon"],
  ["Espalda", "Jalón al pecho supino", "jalon"],
  ["Espalda", "Jalón al pecho neutro", "jalon"],
  ["Espalda", "Jalón al pecho en banco inclinado", "jalon"],
  ["Espalda", "Jalón unilateral en banco inclinado", "jalon"],
  ["Espalda", "Remo con barra supino", "remo_inclinado"],
  ["Espalda", "Remo Gironda alto", "remo_sentado"],
  ["Espalda", "Remo Gironda", "remo_sentado"],
  ["Espalda", "Remo en máquina prono", "remo_sentado"],
  ["Espalda", "Remo en máquina neutro", "remo_sentado"],
  ["Espalda", "Remo en máquina de pie", "remo_sentado"],
  ["Espalda", "Remo Gironda unilateral", "remo_sentado"],
  ["Espalda", "Seal row con mancuernas en banco inclinado", "remo_inclinado"],
  ["Espalda", "Remo en polea unilateral – bench cable row", "remo_sentado"],
  ["Espalda", "Pull over unilateral desde polea alta", "pullover"],
  ["Espalda", "Pull over de pie con cuerda", "pullover"],
  ["Espalda", "Remo con mancuerna unilateral", "remo_inclinado"],
  ["Espalda", "Remo desde polea baja con cuerda en banco inclinado", "remo_inclinado"],
  ["Espalda", "Meadows row", "remo_inclinado"],
  ["Espalda", "Aducción en polea para dorsal", "pullover"],
  ["Espalda", "Jalón al pecho focus espalda alta", "jalon"],
  ["Espalda", "Remo en polea plano transversal", "remo_sentado"],
  ["Espalda", "Jalón unilateral sentado", "jalon"],
  ["Espalda", "Remo Gironda agarres independientes", "remo_sentado"],
  ["Espalda", "Dante row", "remo_inclinado"],
  ["Espalda", "Back-boob pull down", "jalon"],
  ["Trapecio", "Encogimientos con mancuernas", "encogimientos"],
  ["Trapecio", "Encogimientos con barra", "encogimientos"],
  ["Trapecio", "Encogimientos desde polea baja", "encogimientos"],
  ["Trapecio", "Encogimientos en máquina de press", "encogimientos"],
  ["Trapecio", "Encogimientos en banco inclinado con mancuernas", "encogimientos"],
  ["Hombro", "Pájaros con mancuernas de pie apoyado en banco", "pajaros"],
  ["Hombro", "Pájaros desde polea baja", "pajaros"],
  ["Hombro", "Pájaros tumbado en banco inclinado con mancuernas", "pajaros"],
  ["Hombro", "Reverse cable cross", "pajaros"],
  ["Hombro", "Abducción unilateral polea", "pajaros"],
  ["Hombro", "Contractora invertida – máquina deltoides posterior", "pajaros"],
  ["Hombro", "Hang & swing con mancuernas", "pajaros"],
  ["Hombro", "Hang & swing en polea con banco inclinado", "pajaros"],
  ["Hombro", "Reverse cable cross en banco inclinado desde polea baja", "pajaros"],
  ["Hombro", "Pájaros unilaterales polea baja", "pajaros"],
  ["Hombro", "Elevaciones laterales con mancuernas de pie", "elevacion_lateral"],
  ["Hombro", "Elevaciones laterales con mancuernas sentado", "elevacion_lateral"],
  ["Hombro", "Elevaciones laterales en banco inclinado con mancuernas", "elevacion_lateral"],
  ["Hombro", "Elevaciones laterales en polea baja unilateral", "elevacion_lateral"],
  ["Hombro", "Elevaciones laterales en polea baja a 2 manos", "elevacion_lateral"],
  ["Hombro", "Elevaciones laterales en máquina", "elevacion_lateral"],
  ["Hombro", "Elevaciones laterales en polea tumbado", "elevacion_lateral"],
  ["Hombro", "Elevaciones laterales y en polea", "elevacion_lateral"],
  ["Hombro", "Remo al mentón en multipower", "remo_menton"],
  ["Hombro", "Remo al mentón con barra", "remo_menton"],
  ["Hombro", "Remo al mentón desde polea baja", "remo_menton"],
  ["Hombro", "Remo al mentón con mancuernas", "remo_menton"],
  ["Hombro", "Elevaciones laterales en polea baja estilo egipcio", "elevacion_lateral"],
  ["Hombro", "Butterfly lateral raises", "elevacion_lateral"],
  ["Hombro", "Elevaciones laterales con torso inclinado + rotación interna", "elevacion_lateral"],
  ["Hombro", "Press militar sentado en multipower", "press_vertical"],
  ["Hombro", "Press militar con mancuernas banco muy inclinado", "press_vertical"],
  ["Hombro", "High incline multipower shoulder press", "press_vertical"],
  ["Hombro", "Press militar en máquina", "press_vertical"],
  ["Hombro", "Half-kneeling dumbbell shoulder press", "press_vertical"],
  ["Hombro", "Elevaciones frontales con barra", "elevacion_frontal"],
  ["Hombro", "Elevaciones frontales desde polea baja", "elevacion_frontal"],
  ["Hombro", "Press militar en máquina inverso", "press_vertical"],
  ["Hombro", "Elevaciones frontales con barra en banco inclinado", "elevacion_frontal"],
  ["Tríceps", "Extensiones trasnuca con mancuerna sentado", "triceps_trasnuca"],
  ["Tríceps", "Extensión trasnuca desde polea baja con cuerda sentado", "triceps_trasnuca"],
  ["Tríceps", "Press francés con mancuernas tumbado", "press_frances"],
  ["Tríceps", "Press francés con barra tumbado", "press_frances"],
  ["Tríceps", "Press francés de pie con mancuernas", "triceps_trasnuca"],
  ["Tríceps", "Rompecráneos skullcrusher con barra", "press_frances"],
  ["Tríceps", "Fondos en paralelas agarre estrecho", "fondos"],
  ["Tríceps", "Extensiones desde polea alta en x o cruzadas", "triceps_polea"],
  ["Tríceps", "Extensión lateral desde polea alta", "triceps_polea"],
  ["Tríceps", "Extensiones de codo sentado desde polea alta", "triceps_polea"],
  ["Tríceps", "Extensión unilateral en polea alta de pie a 90º", "triceps_polea"],
  ["Tríceps", "Extensiones katana", "triceps_trasnuca"],
  ["Tríceps", "Tate press en polea", "press_frances"],
  ["Tríceps", "Kaz press", "press_frances"],
  ["Tríceps", "JM press", "press_frances"],
  ["Tríceps", "Extensiones trasnuca desde polea alta cuerda/barra", "triceps_trasnuca"],
  ["Tríceps", "Extensiones desde polea alta con barra (V1)", "triceps_polea"],
  ["Tríceps", "Extensiones desde polea alta con barra V2", "triceps_polea"],
  ["Tríceps", "Extensiones desde polea alta con barra V3", "triceps_polea"],
  ["Tríceps", "Press francés desde polea baja", "press_frances"],
  ["Tríceps", "Tate press con mancuernas", "press_frances"],
  ["Bíceps", "Curl de bíceps con barra de pie", "curl"],
  ["Bíceps", "Curl martillo con mancuernas", "curl"],
  ["Bíceps", "Curl con barra romana", "curl"],
  ["Bíceps", "Curl de bíceps mancuernas", "curl"],
  ["Bíceps", "Drag curl con barra", "curl"],
  ["Bíceps", "Curl tumbado en banco inclinado con mancuernas", "curl"],
  ["Bíceps", "Curl Bayesian en polea sentado", "curl"],
  ["Bíceps", "Curl predicador con mancuerna unilateral", "curl"],
  ["Bíceps", "Curl predicador en máquina", "curl"],
  ["Bíceps", "Curl predicador en polea unilateral", "curl"],
  ["Bíceps", "Curl desde polea baja con barra", "curl"],
  ["Bíceps", "Curl araña con mancuernas", "curl"],
  ["Bíceps", "Curl araña con barra", "curl"],
  ["Bíceps", "Curl araña en polea", "curl"],
  ["Bíceps", "Curl en máquina sentado", "curl"],
  ["Bíceps", "Curl predicador de pie desde polea baja", "curl"],
  ["Bíceps", "Doble bíceps en polea", "curl"],
  ["Bíceps", "Curl concentrado con mancuerna", "curl"],
  ["Bíceps", "Curl martillo desde polea baja", "curl"],
  ["Antebrazo", "Extensión de muñeca con barra en banco", "antebrazo"],
  ["Antebrazo", "Extensión de muñeca con mancuernas en banco", "antebrazo"],
  ["Antebrazo", "Curl de muñeca con barra en banco", "antebrazo"],
  ["Antebrazo", "Curl de muñeca con mancuernas supino en banco", "antebrazo"],
  ["Antebrazo", "Curl de muñeca desde polea baja de pie", "antebrazo"],
  ["Antebrazo", "Rolling barbell twist", "antebrazo"],
  ["Antebrazo", "Curl de muñeca desde polea baja sentado", "antebrazo"],
  ["Abdomen", "Ab-roll out / ab-wheel", "rueda_abdominal"],
  ["Abdomen", "Body saw", "plancha_dinamica"],
  ["Abdomen", "V-ups", "crunch"],
  ["Abdomen", "Stir the pot", "plancha_dinamica"],
  ["Abdomen", "Crunch desde polea alta", "crunch"],
  ["Abdomen", "Crunch abdominal en máquina", "crunch"],
  ["Abdomen", "Hanging leg raises", "elevacion_piernas"],
  ["Abdomen", "Encogimientos de piernas en banco plano", "crunch"],
  ["Abdomen", "Crunch abdominal", "crunch"],
  ["Abdomen", "Wood chopper", "antirrotacion"],
  ["Abdomen", "Press Pallof", "antirrotacion"],
  ["Glúteos", "Hip thrust", "hip_thrust"],
  ["Glúteos", "Skorcher hip thrust", "hip_thrust"],
  ["Glúteos", "Glute bridge", "puente"],
  ["Glúteos", "Hip thrust unilateral con mancuerna", "hip_thrust"],
  ["Glúteos", "Hip thrust unilateral con barra", "hip_thrust"],
  ["Glúteos", "Extensión de cadera o hip thrust en máquina", "hip_thrust"],
  ["Glúteos", "Cable pull through", "bisagra"],
  ["Glúteos", "Cable kick back", "patada_gluteo"],
  ["Glúteos", "Leg swing", "patada_gluteo"],
  ["Glúteos", "Abducciones en máquina", "abduccion"],
  ["Glúteos", "Clam shell 3D", "abduccion"],
  ["Glúteos", "Reverse glute hyperextensions en multipower", "hiperextension"],
  ["Glúteos", "Patada en cuadrupedia multipower", "patada_gluteo"],
  ["Glúteos", "Extensiones en banco inclinado 45º focus glúteo", "hiperextension"],
  ["Glúteos", "Clam shell", "abduccion"],
  ["Glúteos", "Abducciones con miniband", "abduccion"],
  ["Glúteos", "Patada de glúteo en polea baja en cuadrupedia", "patada_gluteo"],
  ["Glúteos", "Frog pumps", "puente"],
  ["Glúteos", "Kick back en máquina", "patada_gluteo"],
  ["Cuádriceps", "Sentadilla en multipower", "sentadilla"],
  ["Cuádriceps", "Sentadilla hack", "sentadilla"],
  ["Cuádriceps", "Split squat en multipower", "zancada"],
  ["Cuádriceps", "Split squat libre", "zancada"],
  ["Cuádriceps", "Prensa 45º", "prensa"],
  ["Cuádriceps", "Prensa horizontal", "prensa"],
  ["Cuádriceps", "Sentadilla búlgara en multipower", "zancada"],
  ["Cuádriceps", "Sentadilla búlgara con mancuernas + apoyo", "zancada"],
  ["Cuádriceps", "Leg extensions", "extension_cuadriceps"],
  ["Cuádriceps", "Zancadas", "zancada"],
  ["Cuádriceps", "Pendulum squat", "sentadilla"],
  ["Cuádriceps", "Prensa horizontal plate-loaded", "prensa"],
  ["Cuádriceps", "Belt squat", "sentadilla"],
  ["Cuádriceps", "Sentadilla búlgara con barra libre", "zancada"],
  ["Isquiosurales", "Peso muerto rumano - RDL", "bisagra"],
  ["Isquiosurales", "Peso muerto piernas rígidas – SLDL", "bisagra"],
  ["Isquiosurales", "Peso muerto unilateral con mancuerna", "bisagra"],
  ["Isquiosurales", "Buenos días multipower", "bisagra"],
  ["Isquiosurales", "Leg curl tumbado", "curl_femoral"],
  ["Isquiosurales", "Leg curl sentado", "curl_femoral"],
  ["Isquiosurales", "Leg curl con mancuerna tumbado", "curl_femoral"],
  ["Isquiosurales", "Extensiones banco inclinado focus isquiosural", "hiperextension"],
  ["Isquiosurales", "Buenos días con barra", "bisagra"],
  ["Isquiosurales", "Peso muerto unilateral con barra", "bisagra"],
  ["Isquiosurales", "Leg curl en polea de pie", "curl_femoral"],
  ["Isquiosurales", "Leg curl en máquina de pie", "curl_femoral"],
  ["Gemelos", "Elevaciones de puntillas sobre step en multipower", "gemelos"],
  ["Gemelos", "Elevaciones unilaterales de puntillas con mancuerna", "gemelos"],
  ["Gemelos", "Sóleo sentado con mancuernas", "gemelos"],
  ["Gemelos", "Gemelo en prensa", "gemelos"],
  ["Gemelos", "Gemelo en máquina inclinada", "gemelos"],
  ["Gemelos", "Gemelo unilateral en déficit en multipower", "gemelos"],
  ["Aductores", "Aductor en máquina sentado V1", "aductor"],
  ];

  /* ---------- Explicaciones por patrón de movimiento ---------- */
  const P = {
    press_horizontal: {
      anim: 'press_banca', musculos: 'Pectoral, tríceps y deltoides anterior',
      pasos: ['Túmbate con los pies firmes en el suelo, junta las escápulas y saca pecho.', 'Baja la carga controlando hasta la altura del pecho, con los codos a unos 45–70° del cuerpo.', 'Empuja hacia arriba hasta estirar los brazos sin perder la posición de los hombros.'],
      claves: ['Los glúteos no se despegan del banco.', 'Muñecas firmes, alineadas con el antebrazo.', 'Controla la bajada; sin rebotar en el pecho.'],
    },
    aperturas: {
      anim: 'aperturas', musculos: 'Pectoral',
      pasos: ['Colócate con los brazos abiertos y los codos ligeramente doblados.', 'Cierra los brazos en arco, como si abrazaras un árbol, hasta que las manos se acerquen delante del pecho.', 'Vuelve abriendo despacio hasta notar estiramiento en el pecho.'],
      claves: ['El ángulo del codo no cambia: no es un press.', 'Hombros atrás y abajo durante todo el recorrido.', 'Prioriza el estiramiento controlado sobre el peso.'],
    },
    fondos: {
      anim: 'fondos', musculos: 'Pectoral inferior, tríceps y hombro',
      pasos: ['Sujétate en las paralelas con los brazos estirados.', 'Baja doblando los codos hasta que el hombro quede a la altura del codo o algo por debajo.', 'Empuja hasta volver a estirar los brazos.'],
      claves: ['Inclinar el tronco hacia delante carga más el pecho; vertical, más el tríceps.', 'No dejes que los hombros suban hacia las orejas.', 'Si cuesta, usa una goma o la máquina asistida.'],
    },
    dominadas: {
      anim: 'dominadas', musculos: 'Dorsal ancho, espalda media y bíceps',
      pasos: ['Cuélgate de la barra con los brazos estirados.', 'Baja los hombros y tira llevando los codos hacia abajo y hacia los lados del cuerpo.', 'Sube hasta que la barbilla pase la barra y baja despacio hasta estirar los brazos.'],
      claves: ['Sin balanceos.', 'Piensa en llevar los codos a los bolsillos.', 'Con goma o máquina asistida si aún no salen.'],
    },
    jalon: {
      anim: 'jalon', musculos: 'Dorsal ancho, redondo mayor y bíceps',
      pasos: ['Siéntate con los muslos bien sujetos bajo el rodillo y agarra la barra con los brazos estirados.', 'Inclina un poco el tronco hacia atrás y tira de la barra hacia la parte alta del pecho, llevando los codos hacia abajo.', 'Sube controlando hasta estirar los brazos.'],
      claves: ['No tires con el cuerpo hacia atrás para mover más peso.', 'Hombros abajo antes de empezar a tirar.', 'Siente el estiramiento arriba en cada repetición.'],
    },
    remo_sentado: {
      anim: 'remo_polea', musculos: 'Dorsal ancho, espalda media, deltoides posterior y bíceps',
      pasos: ['Siéntate con el pecho erguido y los brazos estirados hacia el agarre.', 'Tira llevando los codos hacia atrás, cerca del cuerpo, hasta que el agarre llegue al abdomen.', 'Vuelve despacio dejando que los hombros se estiren hacia delante.'],
      claves: ['El tronco apenas se mueve: no balancees.', 'Junta las escápulas al final del tirón.', 'Controla la vuelta.'],
    },
    remo_inclinado: {
      anim: 'remo_barra', musculos: 'Dorsal ancho, espalda media, deltoides posterior y bíceps',
      pasos: ['Inclina el tronco hacia delante con la espalda recta (o apóyate en el banco si el ejercicio lo indica).', 'Con los brazos colgando, tira de la carga llevando los codos hacia atrás.', 'Junta las escápulas arriba y baja controlando.'],
      claves: ['Espalda neutra durante toda la serie.', 'Sin tirones ni impulso con las piernas.', 'Tira con los codos, no con las manos.'],
    },
    pullover: {
      anim: 'pullover', musculos: 'Dorsal ancho',
      pasos: ['De pie frente a la polea, inclina un poco el tronco con los brazos casi estirados y el agarre arriba.', 'Lleva el agarre en arco hacia los muslos sin doblar los codos.', 'Vuelve arriba despacio hasta notar el estiramiento del dorsal.'],
      claves: ['Los codos mantienen el mismo ángulo todo el recorrido.', 'El movimiento sale del hombro, no de los brazos.', 'No arquees la zona lumbar.'],
    },
    encogimientos: {
      anim: 'encogimientos', musculos: 'Trapecio superior',
      pasos: ['De pie (o apoyado, según la variante), con la carga en las manos y los brazos estirados.', 'Sube los hombros hacia las orejas, recto hacia arriba.', 'Mantén un instante arriba y baja despacio.'],
      claves: ['No hagas círculos con los hombros.', 'Los brazos solo sujetan: no dobles los codos.', 'Recorrido completo, arriba y abajo.'],
    },
    pajaros: {
      anim: 'pajaros', musculos: 'Deltoides posterior y espalda alta',
      pasos: ['Inclina el tronco hacia delante (o apóyalo en el banco) con los brazos colgando.', 'Abre los brazos hacia los lados y ligeramente hacia atrás, con los codos un poco doblados.', 'Baja despacio sin dejar caer la carga.'],
      claves: ['Peso ligero y sin impulso.', 'Piensa en llevar las manos lejos, no en juntar las escápulas.', 'El cuello relajado, mirando al suelo.'],
    },
    elevacion_lateral: {
      anim: 'elevacion_lateral', musculos: 'Deltoides lateral',
      pasos: ['De pie (o según la variante) con la carga junto a los muslos.', 'Sube los brazos hacia los lados, con los codos un poco doblados, hasta la altura de los hombros.', 'Baja despacio controlando la carga.'],
      claves: ['Sube con los codos, no con las manos.', 'Sin balancear el tronco.', 'Los hombros no suben hacia las orejas.'],
    },
    remo_menton: {
      anim: 'remo_menton', musculos: 'Deltoides lateral y trapecio',
      pasos: ['De pie, con la carga delante de los muslos y las manos algo más abiertas que los hombros.', 'Tira hacia arriba llevando los codos altos y hacia los lados.', 'Para a la altura del pecho o los hombros y baja despacio.'],
      claves: ['Los codos siempre por encima de las manos.', 'Un agarre más abierto suele ser más cómodo para el hombro.', 'Si molesta el hombro, reduce el recorrido.'],
    },
    elevacion_frontal: {
      anim: 'elevacion_frontal', musculos: 'Deltoides anterior',
      pasos: ['De pie, con la carga delante de los muslos.', 'Sube los brazos al frente, casi estirados, hasta la altura de los hombros.', 'Baja despacio.'],
      claves: ['Sin balanceos del tronco.', 'Abdomen firme.', 'No hace falta subir por encima de los hombros.'],
    },
    press_vertical: {
      anim: 'press_militar', musculos: 'Deltoides anterior y lateral, y tríceps',
      pasos: ['Coloca la carga a la altura de los hombros, con los codos un poco por delante del cuerpo.', 'Empuja hacia arriba hasta casi estirar los brazos.', 'Baja controlando hasta la posición inicial.'],
      claves: ['Abdomen y glúteos firmes: no arquees la espalda.', 'La carga sube en línea recta.', 'En banco, la espalda pegada al respaldo.'],
    },
    triceps_polea: {
      anim: 'triceps_polea', musculos: 'Tríceps',
      pasos: ['Frente a la polea alta, con los codos pegados al cuerpo y doblados.', 'Estira los codos empujando el agarre hacia abajo.', 'Vuelve despacio hasta que los antebrazos queden por encima de la horizontal.'],
      claves: ['Los codos no se mueven: solo trabajan los antebrazos.', 'No eches el cuerpo encima del agarre.', 'Estira del todo abajo.'],
    },
    triceps_trasnuca: {
      anim: 'triceps_trasnuca', musculos: 'Tríceps (sobre todo la cabeza larga)',
      pasos: ['Con los brazos por encima de la cabeza y los codos apuntando al techo.', 'Baja la carga por detrás de la cabeza doblando los codos.', 'Estira los brazos hasta arriba sin mover los codos.'],
      claves: ['Codos cerca de la cabeza.', 'Abdomen firme para no arquear la espalda.', 'Busca el estiramiento abajo.'],
    },
    press_frances: {
      anim: 'press_frances', musculos: 'Tríceps',
      pasos: ['Tumbado, con los brazos estirados por encima del pecho.', 'Dobla los codos y baja la carga hacia la frente o detrás de la cabeza.', 'Estira los codos para volver arriba.'],
      claves: ['Los brazos casi no se mueven: trabaja el codo.', 'Controla la bajada cerca de la cabeza.', 'Codos apuntando al techo, no abiertos.'],
    },
    curl: {
      anim: 'curl', musculos: 'Bíceps y braquial',
      pasos: ['Con la carga en las manos y los brazos estirados.', 'Dobla los codos subiendo la carga sin mover los brazos.', 'Baja despacio hasta estirar los brazos del todo.'],
      claves: ['Los codos quietos.', 'Sin balancear el tronco.', 'Recorrido completo: abajo, brazos estirados.'],
    },
    antebrazo: {
      anim: null, musculos: 'Flexores y extensores del antebrazo',
      pasos: ['Apoya los antebrazos en el banco o los muslos, con las muñecas por fuera del borde.', 'Mueve solo la muñeca: sube y baja la carga en todo su recorrido.', 'Controla la bajada.'],
      claves: ['El antebrazo no se mueve.', 'Peso moderado y muchas repeticiones suele funcionar bien.', 'Sin tirones.'],
    },
    rueda_abdominal: {
      anim: 'rueda_abdominal', musculos: 'Abdomen (recto y transverso)',
      pasos: ['De rodillas, con las manos en la rueda debajo de los hombros.', 'Rueda hacia delante estirando el cuerpo mientras aprietas abdomen y glúteos.', 'Vuelve tirando con el abdomen hasta la posición inicial.'],
      claves: ['La zona lumbar no se hunde.', 'Avanza solo hasta donde controles.', 'Respira de forma controlada.'],
    },
    plancha_dinamica: {
      anim: 'plancha', musculos: 'Abdomen y zona media',
      pasos: ['Colócate en plancha sobre los antebrazos, con el cuerpo recto.', 'Haz el pequeño movimiento que indica el ejercicio (desplazarte adelante y atrás o hacer círculos con los antebrazos).', 'Mantén la cadera quieta durante todo el tiempo.'],
      claves: ['Abdomen y glúteos apretados.', 'Movimientos pequeños y controlados.', 'Para si se hunde la cadera.'],
    },
    elevacion_piernas: {
      anim: 'elevacion_piernas', musculos: 'Abdomen inferior y flexores de cadera',
      pasos: ['Cuélgate de la barra con los brazos estirados.', 'Sube las piernas (rectas o dobladas) llevando la pelvis hacia arriba.', 'Baja despacio sin balancearte.'],
      claves: ['Enrolla la pelvis al final: no solo subas las piernas.', 'Sin impulso.', 'Más fácil con las rodillas dobladas.'],
    },
    crunch: {
      anim: 'crunch', musculos: 'Recto abdominal',
      pasos: ['Colócate en la posición del ejercicio (en el suelo, en la máquina o frente a la polea).', 'Acerca las costillas a la pelvis enrollando la columna.', 'Vuelve despacio sin perder la tensión del abdomen.'],
      claves: ['El movimiento es de enrollar la espalda, no de tirar con los brazos.', 'Exhala al contraer.', 'Recorrido controlado.'],
    },
    antirrotacion: {
      anim: 'antirrotacion', musculos: 'Oblicuos y abdomen',
      pasos: ['De lado a la polea o goma, con los pies a la anchura de los hombros.', 'Lleva el agarre (empujando al frente o en diagonal, según el ejercicio) sin dejar que el tronco gire.', 'Vuelve despacio a la posición inicial.'],
      claves: ['La cadera y el tronco no rotan con la carga.', 'Abdomen firme y respiración controlada.', 'Haz las mismas repeticiones con los dos lados.'],
    },
    hip_thrust: {
      anim: 'hip_thrust', musculos: 'Glúteo mayor',
      pasos: ['Apoya la parte alta de la espalda en el banco, con la carga sobre la cadera y los pies firmes.', 'Empuja con los talones y sube la cadera hasta que el tronco quede horizontal.', 'Aprieta los glúteos arriba y baja controlando.'],
      claves: ['Barbilla algo metida y mirada al frente.', 'Rodillas a unos 90° arriba.', 'No arquees la zona lumbar para subir más.'],
    },
    puente: {
      anim: 'puente', musculos: 'Glúteos',
      pasos: ['Tumbado boca arriba, con las rodillas dobladas y los pies apoyados.', 'Sube la cadera apretando los glúteos.', 'Baja despacio y repite.'],
      claves: ['Empuja con los talones.', 'La zona lumbar no se arquea.', 'Pausa de un segundo arriba.'],
    },
    bisagra: {
      anim: 'rumano', musculos: 'Isquiosurales, glúteos y espalda baja',
      pasos: ['De pie, con la carga y las rodillas un poco flexionadas.', 'Lleva la cadera hacia atrás inclinando el tronco con la espalda recta.', 'Baja hasta notar tensión detrás del muslo y vuelve empujando la cadera al frente.'],
      claves: ['El movimiento es de cadera, no de espalda.', 'La carga baja cerca de las piernas.', 'No redondees la espalda.'],
    },
    patada_gluteo: {
      anim: 'patada_gluteo', musculos: 'Glúteo mayor',
      pasos: ['En cuadrupedia (o de pie frente a la polea/máquina, según la variante).', 'Lleva la pierna hacia atrás y arriba extendiendo la cadera.', 'Vuelve despacio sin apoyar del todo.'],
      claves: ['La zona lumbar no se arquea.', 'Mueve la pierna desde la cadera.', 'Pausa arriba apretando el glúteo.'],
    },
    abduccion: {
      anim: 'abduccion', musculos: 'Glúteo medio y menor',
      pasos: ['Colócate en la posición del ejercicio (sentado en la máquina, tumbado de lado o con la minibanda).', 'Separa las rodillas o la pierna hacia fuera contra la resistencia.', 'Vuelve despacio sin perder la tensión.'],
      claves: ['La pelvis no se mueve.', 'Recorrido controlado, sin rebotes.', 'Busca sentir el lateral del glúteo.'],
    },
    hiperextension: {
      anim: 'hiperextension', musculos: 'Glúteos, isquiosurales y espalda baja',
      pasos: ['Colócate en el banco con la cadera apoyada en el borde y los pies sujetos.', 'Baja el tronco flexionando la cadera.', 'Sube hasta alinear tronco y piernas, sin pasarte.'],
      claves: ['No hiperextiendas la zona lumbar arriba.', 'Con la espalda algo redondeada se carga más el glúteo; recta, más el isquiosural.', 'Controla la bajada.'],
    },
    sentadilla: {
      anim: 'sentadilla', musculos: 'Cuádriceps y glúteos',
      pasos: ['Colócate con los pies a la anchura de los hombros (en la máquina, según su apoyo).', 'Baja flexionando rodillas y cadera, con el pecho erguido.', 'Sube empujando con todo el pie.'],
      claves: ['Rodillas en la dirección de los pies.', 'Talones en el suelo o la plataforma.', 'Profundidad que puedas controlar.'],
    },
    zancada: {
      anim: 'zancada', musculos: 'Cuádriceps y glúteos',
      pasos: ['Con un pie adelantado (y el de atrás en el suelo o sobre un banco, según la variante).', 'Baja recto hasta que la rodilla de atrás se acerque al suelo.', 'Sube empujando con el pie de delante.'],
      claves: ['El tronco erguido.', 'La rodilla de delante no se va hacia dentro.', 'Haz las mismas repeticiones con cada pierna.'],
    },
    prensa: {
      anim: 'prensa', musculos: 'Cuádriceps y glúteos',
      pasos: ['Siéntate con la espalda apoyada y los pies en la plataforma a la anchura de la cadera.', 'Quita los seguros y baja la plataforma doblando las rodillas.', 'Empuja hasta casi estirar las piernas.'],
      claves: ['La zona lumbar no se despega del respaldo abajo.', 'No bloquees las rodillas arriba.', 'Pies más abajo: más cuádriceps; más arriba: más glúteo.'],
    },
    extension_cuadriceps: {
      anim: 'extension_cuadriceps', musculos: 'Cuádriceps',
      pasos: ['Ajusta la máquina: rodilla alineada con el eje y rodillo sobre los tobillos.', 'Estira las piernas hasta arriba.', 'Baja despacio.'],
      claves: ['Agárrate al asiento para no levantar la cadera.', 'Pausa arriba.', 'Sin rebotar abajo.'],
    },
    curl_femoral: {
      anim: 'curl_femoral', musculos: 'Isquiosurales',
      pasos: ['Ajusta la máquina con la rodilla alineada con el eje y el rodillo sobre los tobillos.', 'Dobla las rodillas llevando los talones hacia los glúteos.', 'Vuelve despacio hasta estirar.'],
      claves: ['La cadera no se levanta.', 'Controla la vuelta.', 'Recorrido completo.'],
    },
    gemelos: {
      anim: 'gemelos', musculos: 'Gemelos y sóleo',
      pasos: ['Apoya la punta de los pies (en el escalón, la plataforma o el suelo).', 'Sube sobre las puntas todo lo que puedas.', 'Baja despacio hasta estirar bien el gemelo.'],
      claves: ['Pausa arriba y abajo.', 'Sin rebotes.', 'Sentado o con la rodilla doblada trabaja más el sóleo.'],
    },
    aductor: {
      anim: 'aductor', musculos: 'Aductores',
      pasos: ['Siéntate en la máquina con las piernas abiertas y los apoyos en la cara interna de las rodillas.', 'Cierra las piernas contra la resistencia.', 'Abre despacio hasta notar el estiramiento.'],
      claves: ['Espalda apoyada.', 'Movimiento controlado.', 'Busca un estiramiento cómodo, sin forzar.'],
    },
  };

  /* ---------- Material y notas según el nombre ---------- */
  function material(n) {
    const m = [];
    if (/mancuerna/i.test(n)) m.push('Mancuernas');
    if (/barra romana/i.test(n)) m.push('Barra Z');
    else if (/barra|barbell/i.test(n)) m.push('Barra');
    if (/multipower/i.test(n)) m.push('Multipower (máquina Smith)');
    if (/polea|cable|jal[oó]n|pull down|gironda|pull over/i.test(n)) m.push('Polea');
    if (/m[aá]quina|pec-fly|prensa|hack|pendulum|belt squat|leg extensions|leg curl|contractora/i.test(n)) m.push('Máquina');
    if (/banco/i.test(n)) m.push('Banco');
    if (/miniband/i.test(n)) m.push('Minibanda');
    if (/ab-wheel|ab-roll/i.test(n)) m.push('Rueda abdominal');
    if (/paralelas|dominadas|hanging/i.test(n)) m.push(/paralelas/i.test(n) ? 'Paralelas' : 'Barra fija');
    return m.length ? m.join(' · ') : 'Peso corporal';
  }
  function notas(n, patron) {
    const c = [];
    if (/declinad/i.test(n) && /press|apertura/.test(patron)) c.push('Banco declinado: más trabajo de la parte baja del pecho.');
    else if (/inclinad|inclinación|incline/i.test(n) && /press_horizontal|aperturas/.test(patron)) c.push('Banco inclinado: más trabajo de la parte alta del pecho. Cuanto más vertical, más interviene el hombro.');
    if (/unilateral|half-kneeling|concentrado/i.test(n)) c.push('Unilateral: trabaja un lado cada vez; empieza por el más débil y haz las mismas repeticiones con el otro.');
    if (/multipower/i.test(n)) c.push('Multipower: la barra va guiada; coloca bien banco y pies antes de empezar y ajusta los topes de seguridad.');
    if (/polea|cable/i.test(n)) c.push('Polea: la tensión se mantiene en todo el recorrido; ajusta la altura de la polea antes de empezar.');
    if (/m[aá]quina|pec-fly|contractora/i.test(n)) c.push('Máquina: ajusta asiento y apoyos para que la articulación que trabaja quede alineada con el eje.');
    if (/supin/i.test(n)) c.push('Agarre supino (palmas hacia ti): más participación del bíceps.');
    if (/\bprono\b|pronas/i.test(n)) c.push('Agarre prono (palmas hacia delante o hacia abajo).');
    if (/neutr/i.test(n)) c.push('Agarre neutro (palmas enfrentadas): suele ser el más cómodo para hombros y muñecas.');
    if (/estrecho/i.test(n)) c.push('Agarre estrecho: más trabajo de tríceps.');
    if (/ancho/i.test(n)) c.push('Agarre ancho: más trabajo de pecho.');
    if (/martillo/i.test(n)) c.push('Agarre martillo (neutro): más trabajo del braquial y del braquiorradial.');
    if (/predicador|araña|araña/i.test(n)) c.push('Brazo apoyado: evita el impulso y aísla mejor el bíceps.');
    if (/sentado/i.test(n) && !/máquina/i.test(n)) c.push('Sentado: el tronco no ayuda; usa algo menos de peso.');
    if (/tumbado|seal|apoyado/i.test(n) && !/press franc/i.test(n)) c.push('Con el tronco apoyado eliminas el impulso y te centras en el músculo.');
    return c;
  }

  /* ---------- Construcción de las fichas ---------- */
  const GRUPO = { Pectoral: 'Empuje', Hombro: 'Empuje', Tríceps: 'Empuje', Espalda: 'Tracción', Trapecio: 'Tracción', Bíceps: 'Tracción', Antebrazo: 'Tracción', Abdomen: 'Core', Glúteos: 'Cadera', Isquiosurales: 'Cadera', Aductores: 'Cadera', Cuádriceps: 'Piernas', Gemelos: 'Piernas' };
  const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const dibujo = (clave) => {
    if (!clave) return {};
    const d = F.PATRONES[clave] || F.CATALOGO.find((e) => e.id === clave);
    return d ? { poses: d.poses, muebles: d.muebles, accesorios: d.accesorios, ciclo: d.ciclo, frente: d.frente, mov: d.mov, pausa: d.pausa, notaDibujo: d.nota } : {};
  };
  const vistos = new Set(F.CATALOGO.map((e) => e.id));
  const normal = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const nombresBase = new Set(F.CATALOGO.map((e) => normal(e.nombre)));
  LISTA.forEach(([zona, nombre, patron]) => {
    if (nombresBase.has(normal(nombre))) return; // ya existe en el catálogo base con su propia ficha
    const info = P[patron];
    let id = 'g-' + slug(nombre);
    while (vistos.has(id)) id += '-2';
    vistos.add(id);
    const extra = notas(nombre, patron);
    const grupo = zona === 'Hombro' && patron === 'pajaros' ? 'Tracción' : GRUPO[zona];
    const ej = {
      id,
      nombre,
      zona,
      grupo,
      material: material(nombre),
      musculos: info.musculos,
      pasos: info.pasos,
      claves: [...extra, ...info.claves],
      porDefecto: true,
      origen: 'guia',
      patron,
      ...dibujo(info.anim),
    };
    if (ej.notaDibujo) ej.claves = [ej.notaDibujo, ...ej.claves];
    if (ej.poses) ej.dibujoAproximado = true;
    F.CATALOGO.push(ej);
  });

  // Zona muscular de los ejercicios de serie (para filtrar en el buscador)
  const ZONA_BASE = {
    sentadilla: 'Cuádriceps', goblet: 'Cuádriceps', zancada: 'Cuádriceps', step_up: 'Cuádriceps', peso_muerto: 'Isquiosurales', rumano: 'Isquiosurales',
    hip_thrust: 'Glúteos', puente: 'Glúteos', gemelos: 'Gemelos', press_banca: 'Pectoral', flexiones: 'Pectoral', press_militar: 'Hombro', fondos_banco: 'Tríceps',
    remo_barra: 'Espalda', dominadas: 'Espalda', curl: 'Bíceps', plancha: 'Abdomen', crunch: 'Abdomen', escaladores: 'Abdomen',
    salto_cajon: 'Potencia', sentadilla_salto: 'Potencia', swing: 'Potencia', burpee: 'Potencia', carrera: 'Carrera',
  };
  F.CATALOGO.forEach((e) => (e.zona = e.zona || ZONA_BASE[e.id] || e.grupo));
  F.ZONAS = ['Pectoral', 'Espalda', 'Hombro', 'Trapecio', 'Bíceps', 'Tríceps', 'Antebrazo', 'Abdomen', 'Glúteos', 'Cuádriceps', 'Isquiosurales', 'Gemelos', 'Aductores', 'Potencia', 'Carrera'];
})(window);
