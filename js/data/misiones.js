/* Rutas de aprendizaje: el alumno navega por rutas secuenciales (etapas),
   nunca por ciclos/grados. El ciclo (campo grade/cycle) se conserva SOLO
   como metadato docente (Evidencia de misiones, manuales, mapeo DCNB). */
const RUTAS = {
  numero:  { nombre: 'Ruta del Número',   emoji: '🧭', color: 'mat'  },
  forma:   { nombre: 'Ruta de la Forma',  emoji: '📐', color: 'mat'  },
  palabra: { nombre: 'Ruta de la Palabra', emoji: '✍️', color: 'esp'  },
  planeta: { nombre: 'Ruta del Planeta',  emoji: '🌎', color: 'csoc' },
  cuerpo:  { nombre: 'Ruta del Cuerpo',   emoji: '🧠', color: 'cnat' },
  vida:    { nombre: 'Ruta de la Vida',   emoji: '🌱', color: 'cnat' },
  materia: { nombre: 'Ruta de la Materia', emoji: '⚡', color: 'cnat' },
  tiempo:  { nombre: 'Ruta del Tiempo',   emoji: '🏛️', color: 'csoc' },
  codigo:  { nombre: 'Ruta del Código',   emoji: '💻', color: 'tec'  },
  robots:  { nombre: 'Ruta de los Robots', emoji: '🤖', color: 'tec'  },
  // Inglés (Pre-A1 → A2, alineadas a Cambridge Starters/Movers/Flyers)
  primeras: { nombre: 'Ruta de las Primeras Palabras', emoji: '🗣️', color: 'ing' },
  /* Ruta de la Patria: Educación Cívica. Va aparte de la Ruta del Tiempo
     (que es Historia) porque el civismo no se estudia como pasado: los
     símbolos, el Himno y las fechas cívicas se usan HOY, en el acto del
     lunes y en el desfile de septiembre. */
  patria: { nombre: 'Ruta de la Patria', emoji: '🇭🇳', color: 'civ' },
  /* Repaso General: las pruebas de fin de grado. Cada etapa será un grado
     (hoy arranca con 6º); la ruta junta TODAS las materias del año, por eso
     no cuelga de ninguna materia clásica sino de la materia 'repaso'. */
  meta: { nombre: 'Ruta de la Meta', emoji: '🎯', color: 'rep' },
  /* Ruta de la Máquina que Aprende: Inteligencia Artificial. Va aparte de la
     Ruta del Código y de la de los Robots, y no es reparto de contenido: un
     programa de siempre SIGUE reglas que alguien escribió, y esto SACA la regla
     de los ejemplos. Meterla en la Ruta del Código enseñaría que es lo mismo,
     que es justo el error del que salen todos los demás. El nombre dice lo que
     es, a propósito: la máquina no piensa, aprende de ejemplos. */
  maquina: { nombre: 'Ruta de la Máquina que Aprende', emoji: '✨', color: 'ia' },
  /* Ruta de la Raíz: Filosofía. El nombre dice dónde va, y no es adorno: cada
     asignatura de la escuela nació como una pregunta filosófica. La física
     empezó cuando alguien preguntó de qué está hecho el mundo; la gramática,
     cuando alguien preguntó qué es una palabra; la educación cívica, cuando
     alguien preguntó quién debe mandar. Así que esta ruta no va AL LADO de las
     demás materias: va DEBAJO, y por eso es la raíz y no otro árbol.
     Va aparte de la Ruta de la Patria, que es la otra candidata: aquella
     enseña qué DICE la norma —los símbolos, el Himno, los poderes, la
     Constitución— y esta enseña a preguntar POR QUÉ, que es lo que hace falta
     para leer una norma sin creérsela ni descartarla. */
  raiz: { nombre: 'Ruta de la Raíz', emoji: '🌳', color: 'filo' },
  /* Ruta de las Manitas: Prebásica (3.° Grado). Para que el niño trabaje
     sus técnicas gráficas y no gráficas en casa con papá y mamá. */
  manitas: { nombre: 'Ruta de las Manitas', emoji: '🖐️', color: 'preb' },
};

const MISSIONS = [
  { id:  1, title: 'Los Adjetivos',                             subject: 'español',     color: 'esp',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'palabra', etapa: 2, xp: 25, icon: '📝', pais: 'HN', url: 'misiones/2y3ciclo-adjetivos/adjetivos-II-IIICiclo.html' },
  { id:  2, title: 'Los Verbos',                                subject: 'español',     color: 'esp',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'palabra', etapa: 3, xp: 25, icon: '✍️', pais: 'HN', url: 'misiones/2y3ciclo-verbos/verbos-II-III-ciclo-basica.html' },
  { id:  3, title: 'Los Sustantivos',                           subject: 'español',     color: 'esp',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'palabra', etapa: 1, xp: 25, icon: '📖', pais: 'HN', url: 'misiones/2y3ciclo-sustantivos/sustantivos-II-III-ciclo-basica.html' },
  { id:  4, title: 'Los Pronombres',                            subject: 'español',     color: 'esp',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'palabra', etapa: 5, xp: 25, icon: '💬', pais: 'HN', url: 'misiones/2y3ciclo-pronombres/pronombres-II-III-ciclo-basica.html' },
  { id:  5, title: 'El Adjetivo Avanzado',                      subject: 'español',     color: 'bach', grade: 'Bachillerato',   cycle: 'bach',     ruta: 'palabra', etapa: 9, xp: 40, icon: '🎓', pais: 'HN', url: 'misiones/bach-uni-adjetivos/adjetivos-avanzado.html' },
  { id:  6, title: 'Números Grandes: del Cien al Millón',       subject: 'matemáticas', color: 'mat',  grade: 'I y II Ciclo',   cycle: '1ciclo',   ruta: 'numero',  etapa: 0, xp: 30, icon: '🔢', pais: 'HN', url: 'misiones/1ciclo-segundo-grado/numeros-hasta-999.html' },
  { id:  7, title: 'Ángulos y Bisectriz',                       subject: 'matemáticas', color: 'mat',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'forma',   etapa: 1, xp: 30, icon: '📐', pais: 'HN', url: 'misiones/2y3ciclo-angulo-bisectriz/angulos-bisectriz_II y III-Ciclo_Básica.html' },
  { id:  8, title: 'Números Decimales',                         subject: 'matemáticas', color: 'mat',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'numero',  etapa: 8, xp: 25, icon: '🔢', pais: 'HN', url: 'misiones/2y3ciclo-numeros-decimales/2y3ciclo-numeros-decimales.html' },
  { id: 63, title: 'Multiplicación de Decimales',                      subject: 'matemáticas', color: 'mat',  grade: '6º grado',        cycle: '2ciclo',   ruta: 'numero',  etapa: 9, xp: 30, icon: '🧾', pais: 'HN', url: 'misiones/2ciclo-multiplicacion-decimales/multiplicacion-decimales.html' },
  { id: 15, title: 'División de Decimales',                     subject: 'matemáticas', color: 'mat',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'numero',  etapa: 10, xp: 30, icon: '➗', pais: 'HN', url: 'misiones/2y3ciclo-division-decimales/division-decimales.html' },
  { id: 16, title: 'Área de Círculos y Polígonos',             subject: 'matemáticas', color: 'mat',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'forma',   etapa: 2, xp: 30, icon: '⭕', pais: 'HN', url: 'misiones/mat-2y3ciclo-area-circulo-y-poligonos-regulares/circulos-poligonos.html' },
  { id:  9, title: 'Las Eras Geológicas',                       subject: 'naturales',   color: 'cnat', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'planeta', etapa: 5, xp: 35, icon: '🦕', pais: 'HN', url: 'misiones/2y3ciclo-eras-geologicas/eras_geologicas.html' },
  { id: 10, title: 'Áreas Protegidas de Honduras',              subject: 'naturales',   color: 'cnat', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'planeta', etapa: 6, xp: 30, icon: '🌿', pais: 'HN', url: 'misiones/2y3ciclo-areas-protegidas-de-honduras/2y3ciclo-areas-protegidas-de-honduras.html' },
  { id: 14, title: 'El Sistema Nervioso',                        subject: 'naturales',   color: 'cnat', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'cuerpo',  etapa: 1, xp: 35, icon: '🧠', pais: 'HN', url: 'misiones/2y3ciclo-sistema-nervioso/sistema-nervioso.html' },
  { id: 19, title: 'El Sistema Endocrino',                       subject: 'naturales',   color: 'cnat', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'cuerpo',  etapa: 2, xp: 35, icon: '⚗️', pais: 'HN', url: 'misiones/2y3ciclo-sistema-endocrino/sistema-endocrino.html' },
  { id: 20, title: 'Desastres Naturales y el Huracán Mitch',     subject: 'naturales',   color: 'cnat', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'planeta', etapa: 4, xp: 35, icon: '🌀', pais: 'HN', url: 'misiones/2y3ciclo-desastres-naturales/desastres-naturales.html' },
  { id: 11, title: 'Geografía y Coordenadas',                   subject: 'sociales',    color: 'csoc', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'planeta', etapa: 1, xp: 25, icon: '🗺️', pais: 'HN', url: 'misiones/2y3ciclo-geografia-coordenadas/2y3ciclo_geografia-coordenadas.html' },
  { id: 12, title: 'Continentes: Europa, Asia y África',        subject: 'sociales',    color: 'csoc', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'planeta', etapa: 3, xp: 30, icon: '🌍', pais: 'HN', url: 'misiones/2y3ciclo-los-Continentes-Europa-Asia-y-Africa/2y3ciclo_geografia-continentes-eas.html' },
  { id: 13, title: 'Continentes: América, Oceanía y Antártida', subject: 'sociales',    color: 'csoc', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'planeta', etapa: 2, xp: 30, icon: '🌎', pais: 'HN', url: 'misiones/2y3ciclo-los-continentes-america-oceania-antartida/2y3ciclo-los-continentes-america-oceania-antartida.html' },
  { id: 17, title: 'Los Adverbios',                            subject: 'español',     color: 'esp',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'palabra', etapa: 4, xp: 25, icon: '🧭', pais: 'HN', url: 'misiones/2y3ciclo-adverbios/adverbios-II-III-ciclo-basica.html' },
  { id: 18, title: 'La Acentuación',                           subject: 'español',     color: 'esp',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'palabra', etapa: 6, xp: 35, icon: '🔤', pais: 'HN', url: 'misiones/2y3ciclo-acentuacion/acentuacion-II-III-ciclo-basica.html' },
  { id: 21, title: 'Los Tipos de Textos',                      subject: 'español',     color: 'esp',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'palabra', etapa: 8, xp: 30, icon: '📚', pais: 'HN', url: 'misiones/2y3ciclo-tipos-de-textos/tipos-de-textos.html' },
  { id: 22, title: 'Marcadores Textuales',                     subject: 'español',     color: 'esp',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'palabra', etapa: 7, xp: 30, icon: '🔗', pais: 'HN', url: 'misiones/2y3ciclo-marcadores-textuales/marcadores-textuales.html' },
  /* Español del primer parcial (febrero y marzo) de III Ciclo, con su
     apartado «Para Media»: seis misiones que se recorren en este orden, de
     N1 a N6. Una sola entrada por misión con «III Ciclo y Bachillerato»
     (decidido por Josué el 24 de noviembre): sirven de 7.º a 11.º y lo que
     cambia de un grado a otro es la hondura, no el tema. Van al final de la
     Ruta de la Palabra (etapas 10 a 15) para no mover las etapas que ya
     existen: el diagnóstico de la ruta y el progreso guardado las nombran
     por número. La página de cada una enlaza la anterior y la siguiente
     de esta lista. */
  { id: 86, title: 'Conversar en lengua estándar',                 subject: 'español',     color: 'esp',  grade: 'III Ciclo y Bachillerato', cycle: '3ciclo', ruta: 'palabra', etapa: 10, xp: 35, icon: '🗣️', pais: 'HN', url: 'misiones/3ciclo-n1-conversacion/n1-conversacion.html' },
  { id: 87, title: 'El cuento',                                    subject: 'español',     color: 'esp',  grade: 'III Ciclo y Bachillerato', cycle: '3ciclo', ruta: 'palabra', etapa: 11, xp: 35, icon: '🌙', pais: 'HN', url: 'misiones/3ciclo-n2-cuento/n2-cuento.html' },
  { id: 88, title: 'El periódico y los textos de todos los días',  subject: 'español',     color: 'esp',  grade: 'III Ciclo y Bachillerato', cycle: '3ciclo', ruta: 'palabra', etapa: 12, xp: 35, icon: '📰', pais: 'HN', url: 'misiones/3ciclo-n3-periodico/n3-periodico.html' },
  { id: 89, title: 'Leer para investigar',                         subject: 'español',     color: 'esp',  grade: 'III Ciclo y Bachillerato', cycle: '3ciclo', ruta: 'palabra', etapa: 13, xp: 35, icon: '🔎', pais: 'HN', url: 'misiones/3ciclo-n4-leer-para-investigar/n4-leer-para-investigar.html' },
  { id: 90, title: 'Escribir por etapas',                          subject: 'español',     color: 'esp',  grade: 'III Ciclo y Bachillerato', cycle: '3ciclo', ruta: 'palabra', etapa: 14, xp: 35, icon: '📝', pais: 'HN', url: 'misiones/3ciclo-n5-escribir/n5-escribir.html' },
  { id: 91, title: 'Las palabras y sus significados',              subject: 'español',     color: 'esp',  grade: 'III Ciclo y Bachillerato', cycle: '3ciclo', ruta: 'palabra', etapa: 15, xp: 35, icon: '🔤', pais: 'HN', url: 'misiones/3ciclo-n6-palabras/n6-palabras.html' },
  /* Español de Educación Media. El nivel va sin número de grado, igual que
     «III Ciclo»: qué año y qué bachillerato la usan se lee en la pestaña
     Recursos de la misión, en las tarjetas del docente. */
  { id: 92, title: 'Figuras retóricas en la poesía',               subject: 'español',     color: 'bach', grade: 'Bachillerato',   cycle: 'bach',     ruta: 'palabra', etapa: 16, xp: 35, icon: '🌹', pais: 'HN', url: 'misiones/media-figuras-retoricas/figuras-retoricas.html' },
  { id: 93, title: 'Técnicas grupales y entrevista',               subject: 'español',     color: 'bach', grade: 'Bachillerato',   cycle: 'bach',     ruta: 'palabra', etapa: 17, xp: 35, icon: '🎙️', pais: 'HN', url: 'misiones/media-tecnicas-grupales/tecnicas-grupales.html' },
  { id: 151, title: 'Publicidad y propaganda',                     subject: 'español',     color: 'bach', grade: 'Bachillerato',   cycle: 'bach',     ruta: 'palabra', etapa: 18, xp: 35, icon: '📣', pais: 'HN', url: 'misiones/media-publicidad-propaganda/publicidad-propaganda.html' },
  { id: 23, title: 'Las Fracciones',                           subject: 'matemáticas', color: 'mat',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'numero',  etapa: 6, xp: 30, icon: '🍕', pais: 'HN', url: 'misiones/2y3ciclo-fracciones/fracciones.html' },
  { id: 62, title: 'Multiplicación y División de Fracciones',        subject: 'matemáticas', color: 'mat',  grade: '6º grado',        cycle: '2ciclo',   ruta: 'numero',  etapa: 7, xp: 30, icon: '🍕', pais: 'HN', url: 'misiones/2ciclo-fracciones-multiplicar-dividir/fracciones-multiplicar-dividir.html' },
  { id: 24, title: 'Valor Posicional hasta el Millón',         subject: 'matemáticas', color: 'mat',  grade: 'II Ciclo',       cycle: '2ciclo',   ruta: 'numero',  etapa: 1, xp: 30, icon: '🔢', pais: 'HN', url: 'misiones/2ciclo-valor-posicional/valor-posicional.html' },
  { id: 25, title: 'Potencias y Raíces Cuadradas',              subject: 'matemáticas', color: 'mat',  grade: 'II Ciclo',       cycle: '2ciclo',   ruta: 'numero',  etapa: 5, xp: 30, icon: '🔲', pais: 'HN', url: 'misiones/2ciclo-potencias-raices/potencias-raices.html' },
  { id: 26, title: 'Teoría de Números: Divisibilidad, m.c.m. y M.C.D.', subject: 'matemáticas', color: 'mat', grade: 'II Ciclo', cycle: '2ciclo', ruta: 'numero', etapa: 3, xp: 30, icon: '🕵️', pais: 'HN', url: 'misiones/2ciclo-teoria-numeros/teoria-numeros.html' },
  { id: 27, title: 'Recta Numérica, Suma y Resta',                       subject: 'matemáticas', color: 'mat',  grade: 'II Ciclo',       cycle: '2ciclo',   ruta: 'numero',  etapa: 2, xp: 30, icon: '📏', pais: 'HN', url: 'misiones/2ciclo-recta-numerica/recta-numerica.html' },
  { id: 28, title: 'Múltiplos, Divisores y Primos',                      subject: 'matemáticas', color: 'mat',  grade: 'II Ciclo',       cycle: '2ciclo',   ruta: 'numero',  etapa: 4, xp: 30, icon: '🧮', pais: 'HN', url: 'misiones/2ciclo-multiplos-divisores-primos/multiplos-divisores-primos.html' },
  { id: 29, title: 'Ángulos: Tipos y Transportador',                     subject: 'matemáticas', color: 'mat',  grade: 'II Ciclo',       cycle: '2ciclo',   ruta: 'forma',   etapa: 3, xp: 30, icon: '📐', pais: 'HN', url: 'misiones/2ciclo-angulos-basicos/angulos-basicos.html' },
  { id: 30, title: 'Multiplicación Vertical',                            subject: 'matemáticas', color: 'mat',  grade: 'II Ciclo',       cycle: '2ciclo',   ruta: 'numero',  etapa: 11, xp: 30, icon: '✖️', pais: 'HN', url: 'misiones/2ciclo-multiplicacion-vertical/multiplicacion-vertical.html' },
  { id: 66, title: 'Numeración y Calendario Mayas',                    subject: 'matemáticas', color: 'mat',  grade: '6º grado',        cycle: '2ciclo',   ruta: 'numero',  etapa: 12, xp: 30, icon: '🏛️', pais: 'HN', url: 'misiones/2ciclo-numeracion-maya/numeracion-maya.html' },
  { id: 31, title: 'Perímetro y Área de Cuadriláteros',                  subject: 'matemáticas', color: 'mat',  grade: 'II Ciclo',       cycle: '2ciclo',   ruta: 'forma',   etapa: 4, xp: 30, icon: '🔲', pais: 'HN', url: 'misiones/2ciclo-perimetro-cuadrilateros/perimetro-cuadrilateros.html' },
  { id: 32, title: 'Área de Polígonos Regulares',                        subject: 'matemáticas', color: 'mat',  grade: 'II Ciclo',       cycle: '2ciclo',   ruta: 'forma',   etapa: 5, xp: 30, icon: '🔷', pais: 'HN', url: 'misiones/2ciclo-area-poligonos-regulares/area-poligonos-regulares.html' },
  { id: 64, title: 'Sólidos Geométricos',                              subject: 'matemáticas', color: 'mat',  grade: '6º grado',        cycle: '2ciclo',   ruta: 'forma',   etapa: 6, xp: 30, icon: '📦', pais: 'HN', url: 'misiones/2ciclo-solidos-geometricos/solidos-geometricos.html' },
  { id: 65, title: 'Volumen de Cuerpos: cubos, prismas y cilindros',   subject: 'matemáticas', color: 'mat',  grade: '6º grado',        cycle: '2ciclo',   ruta: 'forma',   etapa: 7, xp: 30, icon: '🧊', pais: 'HN', url: 'misiones/2ciclo-volumen-cuerpos/volumen-cuerpos.html' },
  { id: 33, title: 'La Célula',                                          subject: 'naturales',   color: 'cnat', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'vida',    etapa: 1, xp: 35, icon: '🔬', pais: 'HN', url: 'misiones/2y3ciclo-la-celula/la-celula.html' },
  { id: 34, title: 'Los Cinco Reinos',                                   subject: 'naturales',   color: 'cnat', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'vida',    etapa: 2, xp: 35, icon: '🌳', pais: 'HN', url: 'misiones/2y3ciclo-cinco-reinos/cinco-reinos.html' },
  { id: 35, title: 'Los Ecosistemas',                                    subject: 'naturales',   color: 'cnat', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'vida',    etapa: 3, xp: 35, icon: '🏞️', pais: 'HN', url: 'misiones/2y3ciclo-ecosistemas/ecosistemas.html' },
  { id: 36, title: 'El Sistema Digestivo',                               subject: 'naturales',   color: 'cnat', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'cuerpo',  etapa: 3, xp: 35, icon: '🍎', pais: 'HN', url: 'misiones/2y3ciclo-sistema-digestivo/sistema-digestivo.html' },
  { id: 37, title: 'El Sistema Respiratorio y Circulatorio',             subject: 'naturales',   color: 'cnat', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'cuerpo',  etapa: 4, xp: 35, icon: '🫁', pais: 'HN', url: 'misiones/2y3ciclo-respiratorio-circulatorio/respiratorio-circulatorio.html' },
  { id: 38, title: 'La Reproducción y el Desarrollo Humano',              subject: 'naturales',   color: 'cnat', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'cuerpo',  etapa: 5, xp: 35, icon: '👶', pais: 'HN', url: 'misiones/2y3ciclo-reproduccion-desarrollo/reproduccion-desarrollo.html' },
  { id: 39, title: 'El Universo y el Sistema Solar',                      subject: 'naturales',   color: 'cnat', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'planeta', etapa: 7, xp: 35, icon: '🪐', pais: 'HN', url: 'misiones/2y3ciclo-universo-sistema-solar/universo-sistema-solar.html' },
  { id: 40, title: 'La Materia',                                          subject: 'naturales',   color: 'cnat', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'materia', etapa: 1, xp: 35, icon: '🧪', pais: 'HN', url: 'misiones/2y3ciclo-la-materia/la-materia.html' },
  { id: 41, title: 'La Energía',                                          subject: 'naturales',   color: 'cnat', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'materia', etapa: 2, xp: 35, icon: '⚡', pais: 'HN', url: 'misiones/2y3ciclo-la-energia/la-energia.html' },
  { id: 42, title: 'Geografía de Honduras',                               subject: 'sociales',    color: 'csoc', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'planeta', etapa: 8, xp: 35, icon: '🇭🇳', pais: 'HN', url: 'misiones/2y3ciclo-geografia-de-honduras/geografia-de-honduras.html' },
  { id: 43, title: 'Los Mayas y las Culturas Precolombinas',              subject: 'sociales',    color: 'csoc', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'tiempo',  etapa: 1, xp: 35, icon: '🗿', pais: 'HN', url: 'misiones/2y3ciclo-mayas-precolombinas/mayas-precolombinas.html' },
  { id: 44, title: 'Secuencias: el Robot Mensajero',                      subject: 'programación', color: 'tec', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'codigo',  etapa: 2, xp: 35, icon: '💻', pais: 'HN', url: 'misiones/2y3ciclo-robot-mensajero/robot-mensajero.html' },
  { id: 46, title: 'El Pensamiento Computacional',                        subject: 'programación', color: 'tec', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'codigo',  etapa: 1, xp: 35, icon: '🧩', pais: 'HN', url: 'misiones/2y3ciclo-pensamiento-computacional/pensamiento-computacional.html' },
  { id: 47, title: 'Condicionales: el Robot Decide',                      subject: 'programación', color: 'tec', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'codigo',  etapa: 3, xp: 35, icon: '🚦', pais: 'HN', url: 'misiones/2y3ciclo-robot-decide/robot-decide.html' },
  { id: 48, title: 'Bucles: Repetir sin Cansarse',                        subject: 'programación', color: 'tec', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'codigo',  etapa: 4, xp: 35, icon: '🔁', pais: 'HN', url: 'misiones/2y3ciclo-bucles-repetir/bucles-repetir.html' },
  { id: 49, title: 'Variables: las Cajitas de Memoria',                   subject: 'programación', color: 'tec', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'codigo',  etapa: 5, xp: 35, icon: '📦', pais: 'HN', url: 'misiones/2y3ciclo-variables-cajitas/variables-cajitas.html' },
  { id: 50, title: 'Detective de Bugs: la Depuración',                    subject: 'programación', color: 'tec', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'codigo',  etapa: 6, xp: 35, icon: '🐞', pais: 'HN', url: 'misiones/2y3ciclo-detective-bugs/detective-bugs.html' },
  { id: 56, title: 'Mi Primer Programa Completo',                         subject: 'programación', color: 'tec', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'codigo',  etapa: 7, xp: 35, icon: '🚀', pais: 'HN', url: 'misiones/2y3ciclo-mi-primer-programa/mi-primer-programa.html' },
  { id: 45, title: '¿Qué es un Robot?',                                subject: 'robótica',    color: 'tec',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'robots',  etapa: 1, xp: 35, icon: '🤖', pais: 'HN', url: 'misiones/2y3ciclo-que-es-un-robot/que-es-un-robot.html' },
  { id: 51, title: 'Sensores: los Sentidos del Robot',                    subject: 'robótica',    color: 'tec',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'robots',  etapa: 2, xp: 35, icon: '📡', pais: 'HN', url: 'misiones/2y3ciclo-sensores-robot/sensores-robot.html' },
  { id: 52, title: 'Motores y Mecanismos',                              subject: 'robótica',    color: 'tec',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'robots',  etapa: 3, xp: 35, icon: '⚙️', pais: 'HN', url: 'misiones/2y3ciclo-motores-mecanismos/motores-mecanismos.html' },
  { id: 53, title: 'Electricidad para Robots',                            subject: 'robótica',    color: 'tec',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'robots',  etapa: 4, xp: 35, icon: '🔌', pais: 'HN', url: 'misiones/2y3ciclo-electricidad-robots/electricidad-robots.html' },
  { id: 54, title: 'Programando un Robot',                                subject: 'robótica',    color: 'tec',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'robots',  etapa: 5, xp: 35, icon: '🕹️', pais: 'HN', url: 'misiones/2y3ciclo-programando-robot/programando-robot.html' },
  { id: 55, title: 'Robots que Resuelven Problemas',                    subject: 'robótica',    color: 'tec',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'robots',  etapa: 6, xp: 35, icon: '🏆', pais: 'HN', url: 'misiones/2y3ciclo-robots-problemas/robots-problemas.html' },
  { id: 57, title: 'Hello! Saludos y Presentarme',                        subject: 'inglés',      color: 'ing',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'primeras', etapa: 1, xp: 30, icon: '🗣️', pais: 'HN', url: 'misiones/2y3ciclo-ingles-saludos/saludos-ingles.html' },
  /* Educación Cívica. La primera de la Ruta de la Patria: los símbolos, el
     Himno, los próceres y las fechas del Mes de la Patria, que es lo que el
     alumno de septiembre necesita estudiar. */
  { id: 67, title: 'Aspectos Cívicos de Honduras',                        subject: 'cívica',      color: 'civ',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'patria',  etapa: 1, xp: 35, icon: '🇭🇳', pais: 'HN', url: 'misiones/2y3ciclo-aspectos-civicos/aspectos-civicos.html' },
  /* La 67 abarca todos los símbolos; esta es SOLO el Himno, porque el examen
     de septiembre de 6º y 9º pide escribir una estrofa y explicarla, y eso
     necesita la letra entera, verso por verso, no un resumen. */
  { id: 68, title: 'El Himno Nacional de Honduras',                       subject: 'cívica',      color: 'civ',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'patria',  etapa: 2, xp: 35, icon: '🎵', pais: 'HN', url: 'misiones/2y3ciclo-himno-nacional/himno-nacional.html' },
  /* Los ocho que el DCNB nombra por su nombre. Va aparte de la 67 —que los
     resume en una tarjeta— porque de cada uno se pregunta qué HIZO y por qué
     se le recuerda, y eso no cabe en una línea. */
  { id: 69, title: 'Héroes y Próceres de Honduras',                       subject: 'cívica',      color: 'civ',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'patria',  etapa: 3, xp: 35, icon: '🏅', pais: 'HN', url: 'misiones/2y3ciclo-proceres-heroes/proceres-heroes.html' },
  { id: 70, title: 'Los Tres Poderes del Estado',                          subject: 'cívica',      color: 'civ',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'patria',  etapa: 4, xp: 35, icon: '⚖️', pais: 'HN', url: 'misiones/2y3ciclo-tres-poderes/tres-poderes.html' },
  { id: 71, title: 'La Constitución: mi Ley Fundamental',                  subject: 'cívica',      color: 'civ',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'patria',  etapa: 5, xp: 35, icon: '📕', pais: 'HN', url: 'misiones/2y3ciclo-constitucion/constitucion.html' },
  /* La Ruta de la Meta va POR GRADO, no por orden de llegada: la etapa 1 es 4º
     aunque la primera que se escribió fuera la de 6º. El maestro de cuarto
     entra por la etapa 1 y no por la mitad de la ruta. */
  { id: 59, title: 'Prueba de Fin de Grado: 4º Grado',                    subject: 'repaso',      color: 'rep',  grade: '4º grado',       cycle: '2ciclo',   ruta: 'meta',    etapa: 1, xp: 40, icon: '🎓', pais: 'HN', url: 'misiones/fin-de-grado-4to/fin-de-grado-4to.html' },
  { id: 60, title: 'Prueba de Fin de Grado: 5º Grado',                    subject: 'repaso',      color: 'rep',  grade: '5º grado',       cycle: '2ciclo',   ruta: 'meta',    etapa: 2, xp: 40, icon: '🎓', pais: 'HN', url: 'misiones/fin-de-grado-5to/fin-de-grado-5to.html' },
  { id: 58, title: 'Prueba de Fin de Grado: 6º Grado',                    subject: 'repaso',      color: 'rep',  grade: '6º grado',       cycle: '2ciclo',   ruta: 'meta',    etapa: 3, xp: 40, icon: '🎓', pais: 'HN', url: 'misiones/fin-de-grado-6to/fin-de-grado-6to.html' },
  /* Inteligencia Artificial. Es la única materia de la plataforma que NO está en
     el DCNB de Honduras, y entra igual: el alumno ya la usa todos los días sin
     que nadie se la haya explicado. Dónde la ancla el propio currículo, el marco
     internacional del que sale y lo que a propósito NO se enseña están en
     CURRICULA-INTELIGENCIA-ARTIFICIAL.md. Las etapas van de I a III Ciclo, con
     la historia en medio. */
  { id: 72, title: '¿Qué es la Inteligencia Artificial?',                subject: 'ia',          color: 'ia',   grade: 'I Ciclo',        cycle: '1ciclo',   ruta: 'maquina', etapa: 1, xp: 30, icon: '🧠', pais: 'HN', url: 'misiones/1ciclo-que-es-la-ia/que-es-la-ia.html' },
  { id: 73, title: 'Cómo Aprende una Máquina',                           subject: 'ia',          color: 'ia',   grade: 'II Ciclo',       cycle: '2ciclo',   ruta: 'maquina', etapa: 2, xp: 35, icon: '🧪', pais: 'HN', url: 'misiones/2ciclo-como-aprende-una-maquina/como-aprende-una-maquina.html' },
  { id: 74, title: 'La Historia de la Inteligencia Artificial',          subject: 'ia',          color: 'ia',   grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'maquina', etapa: 3, xp: 35, icon: '📜', pais: 'HN', url: 'misiones/2y3ciclo-historia-ia/historia-ia.html' },
  { id: 75, title: 'IA Generativa: úsala bien y no le creas todo',       subject: 'ia',          color: 'ia',   grade: 'III Ciclo',      cycle: '3ciclo',   ruta: 'maquina', etapa: 4, xp: 40, icon: '🔎', pais: 'HN', url: 'misiones/3ciclo-ia-generativa/ia-generativa.html' },
  { id: 76, title: 'Los Peligros de la Inteligencia Artificial',         subject: 'ia',          color: 'ia',   grade: 'III Ciclo',      cycle: '3ciclo',   ruta: 'maquina', etapa: 5, xp: 40, icon: '🛡️', pais: 'HN', url: 'misiones/3ciclo-peligros-ia/peligros-ia.html' },
  { id: 77, title: 'En los Albores de la Singularidad',                  subject: 'ia',          color: 'ia',   grade: 'III Ciclo',      cycle: '3ciclo',   ruta: 'maquina', etapa: 6, xp: 40, icon: '🧭', pais: 'HN', url: 'misiones/3ciclo-albores-singularidad/albores-singularidad.html' },
  { id: 78, title: 'Escenarios por venir',                                subject: 'ia',          color: 'ia',   grade: 'III Ciclo',      cycle: '3ciclo',   ruta: 'maquina', etapa: 7, xp: 40, icon: '🔮', pais: 'HN', url: 'misiones/3ciclo-escenarios-porvenir/escenarios-porvenir.html' },
  /* Filosofía, la Ruta de la Raíz. El currículo es HOLÍSTICO y eso se ve en el
     campo `grade`: las diez unidades son las mismas para I, II y III Ciclo y lo
     que cambia de un ciclo a otro es la profundidad, la actividad y el producto,
     no el contenido. Por eso «I, II y III Ciclo» no nombra un grado, y el
     ordenador de la vista del alumno —que lee `grade` quitando los no dígitos—
     no le pone rótulo: es lo correcto, porque esta misión es de todos.
     Es la segunda materia de la plataforma que no está en el DCNB. */
  { id: 79, title: 'El Asombro: por qué preguntamos',                     subject: 'filosofía',   color: 'filo', grade: 'I, II y III Ciclo', cycle: 'basica', ruta: 'raiz',    etapa: 1, xp: 30, icon: '❓', pais: 'HN', url: 'misiones/basica-el-asombro/el-asombro.html' },
  { id: 80, title: 'Pensar con Orden: cuándo una razón es buena',          subject: 'filosofía',   color: 'filo', grade: 'I, II y III Ciclo', cycle: 'basica', ruta: 'raiz',    etapa: 2, xp: 35, icon: '🧩', pais: 'HN', url: 'misiones/basica-pensar-con-orden/pensar-con-orden.html' },
  { id: 81, title: '¿De qué está hecho el mundo?',                        subject: 'filosofía',   color: 'filo', grade: 'I, II y III Ciclo', cycle: 'basica', ruta: 'raiz',    etapa: 3, xp: 35, icon: '🌌', pais: 'HN', url: 'misiones/basica-de-que-esta-hecho-el-mundo/de-que-esta-hecho-el-mundo.html' },
  { id: 82, title: '¿Cómo sé que sé?',                                     subject: 'filosofía',   color: 'filo', grade: 'I, II y III Ciclo', cycle: 'basica', ruta: 'raiz',    etapa: 4, xp: 35, icon: '🔬', pais: 'HN', url: 'misiones/basica-como-se-que-se/como-se-que-se.html' },
  { id: 83, title: 'Palabras que piensan: qué hace una frase',            subject: 'filosofía',   color: 'filo', grade: 'I, II y III Ciclo', cycle: 'basica', ruta: 'raiz',    etapa: 5, xp: 35, icon: '💬', pais: 'HN', url: 'misiones/basica-palabras-que-piensan/palabras-que-piensan.html' },
  { id: 84, title: 'Numbers and My Age',                                  subject: 'inglés',      color: 'ing',  grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'primeras', etapa: 2, xp: 30, icon: '🔢', pais: 'HN', url: 'misiones/2y3ciclo-ingles-numeros-edad/numeros-edad.html' },
  { id: 61, title: 'Prueba de Fin de Grado: 7º Grado',                    subject: 'repaso',      color: 'rep',  grade: '7º grado',       cycle: '3ciclo',   ruta: 'meta',    etapa: 4, xp: 40, icon: '🎓', pais: 'HN', url: 'misiones/fin-de-grado-7mo/fin-de-grado-7mo.html' },
  /* Prebásica (3.° Grado). Basada en el Libro 1 compilado por Evelyn S. Castellanos H.
     Trabajo guiado en casa con apoyo de un adulto. */
  { id: 85, title: 'Prebásica (3.° Grado): Técnicas Gráficas y No Gráficas · Libro 1', subject: 'prebasica', color: 'preb', grade: 'Prebásica (3.° Grado)', cycle: 'prebasica', ruta: 'manitas', etapa: 1, xp: 40, icon: '🐝', pais: 'HN', url: 'misiones/prebasica-tecnicas-libro1/prebasica-libro1.html', badgeAdult: true, subtitle: 'Técnicas Gráficas, Trazos, Letras y Rompecabezas · Libro 1 (Evelyn S. Castellanos H.)' },
  { id: 150, title: 'Suma y Resta de Fracciones Heterogéneas', subject: 'matemáticas', color: 'mat', grade: 'II y III Ciclo', cycle: '2y3ciclo', ruta: 'numero', etapa: 7, xp: 30, icon: '🍕', pais: 'HN', url: 'misiones/mate-fracciones-heterogeneas/index.html' },
];

/* ─────────────────────────────────────────────
   Misiones con traducción de autor al inglés
   ─────────────────────────────────────────────
   El alumno lo ve como un distintivo 🌐 EN en la tarjeta, ANTES de abrir
   la misión, para no entrar a buscar un botón que quizá no está.

   AL TRADUCIR UNA MISIÓN NUEVA: añadir aquí su id y ya. Es lo único que
   hay que tocar en el catálogo; la tarjeta, la vista de rutas y la lista
   de visitadas leen de esta misma lista.

   No se detecta solo (mirando si existe el archivo -en.js) a propósito:
   el catálogo tiene que funcionar sin internet y dentro del APK, y una
   comprobación por red mostraría el distintivo tarde o no lo mostraría. */
const MISIONES_EN = new Set([
  45,  // ¿Qué es un Robot?                 · Ruta de los Robots · Etapa 1
  51,  // Sensores: los Sentidos del Robot  · Ruta de los Robots · Etapa 2
  52,  // Motores y Mecanismos              · Ruta de los Robots · Etapa 3
  53,  // Electricidad para Robots          · Ruta de los Robots · Etapa 4
  54,  // Programando un Robot              · Ruta de los Robots · Etapa 5
  55,  // Robots que Resuelven Problemas   · Ruta de los Robots · Etapa 6 (cierra la ruta)
  46,  // El Pensamiento Computacional      · Ruta del Código    · Etapa 1
  47,  // Condicionales: el Robot Decide    · Ruta del Código    · Etapa 3
]);

function tieneIngles(m) {
  return !!(m && MISIONES_EN.has(m.id));
}

/* Helpers de rutas (globales: index los usa en app.js) */
function rutaEtapas(rutaKey) {
  return MISSIONS.filter(m => m.ruta === rutaKey).sort((a, b) => a.etapa - b.etapa);
}
function rutaMaxEtapa(rutaKey) {
  return rutaEtapas(rutaKey).reduce((mx, m) => Math.max(mx, m.etapa), 0);
}
/* Etiqueta visible del alumno: "🧭 Ruta del Número · Etapa 4 de 8".
   La etapa 0 se muestra como "Punto de partida" (nunca "nivel bajo"). */
function rutaLabel(m) {
  const r = m && RUTAS[m.ruta];
  if (!r) return m ? m.grade : '';
  const etapaTxt = m.etapa === 0 ? 'Punto de partida' : `Etapa ${m.etapa} de ${rutaMaxEtapa(m.ruta)}`;
  return `${r.emoji} ${r.nombre} · ${etapaTxt}`;
}
