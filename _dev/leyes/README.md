# 📄 Leyes en PDF, para leerlas de verdad

Aquí se guardan los documentos oficiales con los que se escriben las misiones
del maestro. No es archivo muerto: es la fuente que hay que tener **delante**
antes de citar un artículo.

## Por qué existe esta carpeta

Las misiones del maestro citan artículos, decretos, plazos y números de La
Gaceta. Un maestro los va a usar para pedir un traslado o para contestar un
examen de nombramiento, así que un dato malo le cuesta caro.

Y se aprendió a golpes: al preparar la misión del Estatuto del Docente se
investigó con buscador y **no se pudo verificar nada**, porque el entorno de
desarrollo no alcanza los portales del Estado y porque un extracto de buscador
no acredita un número de artículo. Los resúmenes que circulan (Studocu, Scribd,
SlideShare, apuntes de estudiantes) citan mal los artículos y a veces
reproducen el proyecto de ley en vez del texto aprobado. Está contado entero en
`INVESTIGACION-ESTATUTO-DOCENTE.md`.

La regla que salió de ahí: **buscar no es leer**. Si la misión va a citar
artículos, el documento entra a esta carpeta y se lee.

## Cómo se agrega un documento

Desde la PC, copiando el archivo aquí. Desde una tablet o un teléfono, por la
web de GitHub: entrar a esta carpeta, «Add file», «Upload files», y confirmar.
Con el navegador en modo escritorio va más cómodo; la aplicación de GitHub para
Android no sube archivos.

Nómbrelos sin acentos ni espacios, con el número de la norma, para que se
reconozcan de un vistazo:

```
estatuto-docente-decreto-136-97.pdf
reglamento-estatuto-docente-acuerdo-0760-se-99.pdf
ley-fundamental-educacion-decreto-262-2011.pdf
reglamento-general-lfe-acuerdo-1358-se-2014.pdf
```

## Lo que ya está aquí

- [x] **Estatuto del Docente Hondureño**, Decreto 136-97 (`estatuto-docente-decreto-136-97.pdf`), 101 artículos.
- [x] **Reglamento General del Estatuto del Docente Hondureño**, Acuerdo 0760-SE-99
      (`reglamento-estatuto-docente-acuerdo-0760-se-99.pdf`), 229 artículos.
      Los dos son también la fuente de la misión D03
      (`misiones/directiva-d03-estatuto/`). Cómo se leen: los dos PDF son
      digitales y van a una columna (36 y 45 páginas); la capa de texto
      coincide con la imagen en las páginas que usa la misión, que se miraron
      una por una (`pdftoppm -r 105 -png`). Lo que hay que saber antes de
      citar: la Ley imprime «Estar escrito en el Escalafón» (art. 7, pág. 4)
      y «antes de (1) año… medida diciplinaria» (art. 29, págs. 13 y 14); el
      Reglamento imprime «Suspender las valores» (art. 23, numeral 2, pág. 9),
      numera 4, 5 y 6 a la Directiva Docente del centro (art. 63, págs. 16 y
      17), escribe «1. Leyes;» en la clasificación de las faltas (art. 134,
      págs. 24 y 25) y trae DOS «ARTÍCULO 141» en la pág. 28: el segundo se
      corta en «; y,» y no imprime la destitución, que está en la Ley,
      art. 38, pág. 16. La permuta temporal no dice lo mismo en la Ley
      (art. 27) que en el Reglamento (art. 106). El PDF de la Ley no trae la
      fecha ni el número de La Gaceta. El Reglamento numera sus artículos más
      allá del 229 que dice la línea de arriba: ese número no se ha vuelto a
      contar.
- [x] **Código de la Niñez y la Adolescencia**, Decreto 73-96
      (`codigo-ninez-adolescencia-decreto-73-96.pdf`), texto con reformas del Poder
      Judicial. Con él se escribió «Derechos de la niñez en la escuela».
- [x] **Manuales de usuario del SACE**, de la Unidad del Sistema Nacional de
      Información Educativa de Honduras (USINIEH), Secretaría de Educación:
      `Manual_de_usuario_SACE_Docente.pdf` (34 páginas, versión 2.0, junio de
      2019) y `sace_manual_de_usuario_director.pdf` (185 páginas, versión 2.0,
      septiembre de 2017). Con ellos se reescribió «M.E.T.A.S y SACE: qué hace
      cada uno».

      ⚠️ **Ojo con la fecha.** No son leyes: son manuales de un sistema vivo, y
      tienen entre siete y nueve años. De ahí se puede tomar el **flujo** (qué
      módulo, en qué orden, qué produce), que aguanta; **no** los plazos ni la
      certeza de que un botón siga llamándose igual. La misión lo dice en cada
      sitio donde nombra una pantalla, y le recuerda al maestro la línea de
      soporte del SACE: **104**.
- [x] **Dos manuales más del SACE**, llegados en diciembre de 2026 para la
      misión D10 del concurso (SACE). Esa misión todavía no se escribe. El
      aviso de fecha de arriba es solo de los manuales de 2017 y de 2019.

      **Manual de Usuario del SACE**, Unidad de Métodos y Procesos, elaborado
      por Lic. Nancy Melania Meza, creado el 1 de febrero de 2013
      (`manual-de-usuario-sace-2013.pdf`), 57 páginas.

      **Manual de usuario administrador de centro educativo (director)**,
      Unidad del Sistema Nacional de Información Educativa de Honduras, creado
      el 8 de marzo de 2022
      (`manual-usuario-administrador-centro-educativo-director-2022.pdf`),
      212 páginas. Es una edición más nueva que
      `sace_manual_de_usuario_director.pdf` (2017).

### Para el Concurso de Directiva Docente (entraron en diciembre de 2026)

Se bajaron de sus portales públicos y se comprobó cada uno con `pdfinfo` y
`pdftotext` (título y número de acuerdo o decreto) antes de guardarlo.

**Recortes de La Gaceta n.º 33,533, del 17 de septiembre de 2014.** La Gaceta
entera tiene 256 páginas y no se guarda: de ella salen estos cuatro recortes.
Las páginas son las del PDF de la Gaceta, contando desde 1.

- [x] **Reglamento General de la Ley Fundamental de Educación**, Acuerdo
      Ejecutivo 1358-SE-2014 (`reglamento-general-lfe-acuerdo-1358-se-2014.pdf`),
      páginas 1 a 19. La última hoja también abre el Acuerdo 1359-SE-2014.
- [x] **Reglamento de Financiamiento de la Educación Pública**, Acuerdo
      Ejecutivo 1369-SE-2014
      (`reglamento-financiamiento-educacion-publica-acuerdo-1369-se-2014.pdf`),
      páginas 157 a 163. La última hoja también abre el Acuerdo 1370-SE-2014.
- [x] **Reglamento de la Gestión de la Educación**, Acuerdo Ejecutivo
      1370-SE-2014 (`reglamento-gestion-educacion-acuerdo-1370-se-2014.pdf`),
      páginas 163 a 169, 43 artículos. La columna izquierda de la primera hoja
      trae el cierre del Acuerdo 1369-SE-2014: el reglamento empieza en la
      columna derecha.
- [x] **Reglamento de Centros Educativos**, Acuerdo Ejecutivo 1361-SE-2014
      (`reglamento-centros-educativos-acuerdo-1361-se-2014.pdf`), páginas 218 a
      226, 76 artículos.
      Es también la única fuente de la misión D09 del concurso, «Funciones y
      competencias del director; documentación y archivo escolar». Cómo se
      lee: el recorte tiene 9 hojas a dos columnas y el pie impreso va de
      A. 174 a A. 182; el texto extraído mezcla las columnas, así que cada
      dato se mira en la imagen (`pdftoppm -r 150 -png`). El artículo 65 está
      en la hoja 8, columna derecha, pie A. 181. Dice «El personal en función
      de Dirección Docente», no «el director», y trae trece incisos, de la a)
      a la m). Se copian con sus erratas: el b) dice «Plan Educativo de
      Centro» (el art. 61 dice «Proyecto»), el d) dice «de acuerdos a las
      necesidades» y «del centro educativo a y centros educativos en redes».
      El inciso k) no enumera los libros de registro y el art. 71 (hoja 9)
      deja el perfil de cada puesto para el Manual de Clasificación de
      Puestos y Salarios Docentes y Administrativos, que no está aquí.

Con los cuatro se escribió la misión D08 del concurso, «PEC, PCC, POA y
planificación estratégica». El 1369 no estaba en el encargo: entró a la misión
porque es el que define el plan operativo anual (art. 6) y el orden en que se
aprueban los planes y presupuestos (arts. 25 a 28).

**Documentos enteros:**

- [x] **Ley Fundamental de Educación**, Decreto 262-2011
      (`ley-fundamental-educacion-decreto-262-2011.pdf`), La Gaceta n.º 32,754
      del 22 de febrero de 2012, 15 páginas.

      ⚠️ **Es una imagen escaneada, sin capa de texto.** `pdftotext` no saca
      nada y `grep` no encuentra nada: hay que leerla hoja por hoja
      (`pdftoppm -r 100 -png`). Mientras no tenga texto, un artículo de esta
      ley se cita solo después de mirarlo en la imagen.
- [x] **Acuerdo 0158-SE-2025**, evaluación y ponderación
      (`acuerdo-0158-se-2025-evaluacion-ponderacion.pdf`), La Gaceta n.º 36,777
      del 27 de febrero de 2025, 8 páginas (la última ya abre un acuerdo de
      otra Secretaría). Es la fuente de la misión D14
      (`misiones/directiva-d14-evaluacion-0158/`). Cómo se lee: va a dos
      columnas; el acuerdo está fechado el 06 de febrero de 2025; en la
      página 8 solo es suya la columna izquierda (la derecha es el Acuerdo
      SEDS 1057-2024). Las tablas son imágenes y la capa de texto las trae
      revueltas: los puntos se leen ampliando la página
      (`pdftoppm -r 170 -png`). La tabla de la formación específica de Media
      (pág. 6) dice 60, 10, 10 y 20: valores y actitudes vale 10, no 5. Su
      columna «Actividades de taller/laboratorio*» lleva un asterisco sin
      nota al pie. El instructivo que anuncia el punto QUINTO no está aquí.
- [x] **Acuerdo 0707-SE-2022**, reglamentos internos de las juntas de
      selección (`acuerdo-0707-se-2022-juntas-seleccion.pdf`), La Gaceta n.º
      35,985 del 26 de julio de 2022, 116 páginas. Era la fuente pendiente de
      la misión D01: ya se puede leer.
- [x] **Código de Conducta Ética del Servidor Público**, Decreto 36-2007
      (`codigo-conducta-etica-servidor-publico.pdf`), La Gaceta n.º 31,439 del
      24 de octubre de 2007, 11 páginas. Escaneado con texto reconocido por
      máquina, con erratas: el número del decreto se lee en la imagen, no en
      el texto.
- [x] **Reforma de la Ley de Transparencia**, Decreto 60-2022
      (`ley-transparencia-reforma-decreto-60-2022.pdf`), La Gaceta n.º 35,965
      del 2 de julio de 2022, 3 páginas.
- [x] **Reglamento de Convivencia Escolar**, Acuerdo Ministerial 0766-SE-2019
      (`reglamento-convivencia-escolar-acuerdo-0766-se-2019.pdf`), La Gaceta
      n.º 35,016 del 7 de agosto de 2019, 12 páginas.

      ⚠️ **El texto sale con las letras corridas.** Los títulos se leen bien,
      pero el cuerpo sale en clave (cada letra 29 puestos atrás en la tabla) y
      sin tildes. Para buscar un artículo, mirar la hoja como imagen.
- [x] **Ley Contra el Acoso Escolar**, Decreto 96-2014
      (`ley-contra-acoso-escolar-decreto-96-2014.pdf`), La Gaceta n.º 33,637
      del 21 de enero de 2015, 5 páginas, escaneada con texto reconocido.

**Guías de la Secretaría de Educación (no son leyes):**

- [x] **Guía metodológica, proceso de elaboración del Proyecto Educativo de
      Centro (PEC)**, Secretaría de Educación, Subsecretaría Técnico
      Pedagógica, Dirección General de Servicios Pedagógicos, © 2008
      (`guia-metodologica-pec-2008.pdf`), 76 hojas. Es la guía metodológica
      del PEC de 2008: los 7 pasos para construir el PEC, en 3 fases, el
      glosario, la bibliografía y el anexo de instrumentos para el
      diagnóstico. Llegó en tres partes (hojas 1 a 25, 26 a 50 y 51 a 76) y
      aquí se unieron en ese orden con `pdfunite`, sin tocar las hojas. Las
      hojas 1 y 2 son anchas: la cubierta abierta (contraportada, lomo y
      portada) y su interior, con el «Cuadro de metas e indicadores
      EFA-FTI». Cada una de las demás es UNA página impresa, cuadrada y a
      dos columnas, no un pliego de dos. La página impresa es el número de
      hoja menos 2 (la hoja 5 es la página 03, la hoja 55 es la página 53);
      el Anexo sigue la misma cuenta (hojas 61 a 74, páginas 59 a 72). El
      índice de la propia guía va corrido dos páginas: para citar vale el
      número impreso al pie de cada página, no el del índice.

      ⚠️ **Es una imagen, sin capa de texto.** Salió de CorelDRAW con las
      letras convertidas en trazos: `pdftotext` no saca nada y `grep` no
      encuentra nada. Hay que leerla en la imagen, hoja por hoja
      (`pdftoppm -r 150 -png`), y un dato de esta guía se cita solo después
      de mirarlo en la imagen. Con ella se escribió la misión «Cómo se
      elabora el PEC, según la Guía metodológica de 2008».

      ⚠️ **Ojo con el permiso y con la fecha.** La página de créditos dice:
      «Se permite su reproducción parcial o total con el permiso por escrito
      de sus autores y el compromiso expreso de citar la fuente.» Está aquí
      porque es la fuente de la misión, que la cita; **no se enlaza desde la
      misión ni desde la ficha** para que el público la descargue. Y es de
      2008: sus metas apuntan a 2015 (Plan Educación para Todos) y sus
      cronogramas de ejemplo usan años de 2003 a 2008. Se enseñan como
      ejemplos de la guía, no como metas ni fechas vigentes.

**No se pudieron bajar** (el portal del Poder Judicial corta la conexión desde
el entorno de desarrollo; no es que el documento no exista):

- [ ] **Constitución de la República de Honduras**, Decreto 131 de 1982,
      edición del CEDIJ actualizada a 2025. Iría como
      `constitucion-republica-honduras.pdf`.
- [ ] **Ley de Transparencia y Acceso a la Información Pública**. Iría como
      `ley-transparencia-acceso-informacion-publica.pdf`. Sin ella, la reforma
      del Decreto 60-2022 se lee suelta: dice qué cambia, no qué decía la ley.

Mientras no entren, ninguna misión cita un artículo de esos dos documentos.

Con el Estatuto y su Reglamento se escribió la misión «Estatuto del Docente: sus derechos». El
antes y el después está contado en `INVESTIGACION-ESTATUTO-DOCENTE.md`: leer el
documento corrigió media docena de números de artículo que la búsqueda web daba
por buenos, y destapó un error ya publicado en la primera misión.

### Para la misión D11 del Concurso de Directiva (entraron en diciembre de 2026)

Llegaron en diciembre de 2026 para la misión D11, «Participación de la
comunidad educativa». Esa misión todavía no se escribe. Cada PDF se
comprobó con `pdfinfo` y `pdftotext -layout` antes de anotarlo. Donde no
hay capa de texto, la hoja se miró como imagen (`pdftoppm -r 150 -png`).
Dos de estas normas (este reglamento de participación y la ley de
fortalecimiento) son las que la misión D04 dejó pendientes: el PDF ya
está, y D04 no se reescribe aquí.

- [x] **Reglamento de Participación de la Comunidad Educativa**, Acuerdo
      Ejecutivo 1373-SE-2014
      (`reglamento-participacion-comunidad-educativa-acuerdo-1373-se-2014.pdf`),
      recorte de 6 hojas de La Gaceta n.º 33,533, del 17 de septiembre de
      2014. El pie impreso va de A. 136 a A. 141. En la hoja 1, columna
      derecha, el encabezado «ACUERDO EJECUTIVO No. 1373-SE-2014». Tiene
      31 artículos. Hay dos «TÍTULO II», así está impreso: «ESTRUCTURA
      ORGANIZATIVA» y «DE LAS DISPOSICIONES FINALES». Texto digital a dos
      columnas: se extrae por columna, porque `pdftotext` sin recorte
      mezcla las columnas. La columna izquierda de la hoja 1 cierra otro
      acuerdo (deporte educativo, artículos 49 a 52, dado en Choluteca el
      22 de agosto de 2013): este reglamento empieza en la columna derecha.
- [x] **Reglamento de las Asociaciones de Padres y Madres de Familia de
      Honduras**, Acuerdo Ejecutivo 0600-SE-2017
      (`reglamento-asociaciones-padres-madres-familia-acuerdo-0600-se-2017.pdf`),
      La Gaceta n.º 34,359, jueves 8 de junio de 2017, 8 hojas. La hoja 1
      es la portada de la Gaceta. El acuerdo está fechado en Comayagüela,
      el 22 de mayo de 2017, y el sumario lo da en A. 1 a A. 8. Tiene 45
      artículos. El POR TANTO cita el Acuerdo Ministerial No. 1395-SE-2015.
      Texto digital, a dos columnas en las ocho hojas (también la 7 y la
      8): `pdftotext` sin recorte mezcla las columnas.
- [x] **Reglamento de Gobiernos Estudiantiles**, Acuerdo Ministerial
      0501-SE-2018
      (`reglamento-gobiernos-estudiantiles-acuerdo-0501-se-2018.pdf`),
      La Gaceta n.º 34,789, jueves 8 de noviembre de 2018, 13 hojas.
      Comayagüela, 11 de junio de 2018. Diez capítulos y 50 artículos, más
      los puntos SEGUNDO y TERCERO. Imagen sin capa de texto (lo único que
      sale es «Scanned by CamScanner»): se lee hoja por hoja. El sumario
      de la hoja 1 dice que el acuerdo ocupa A. 1 a A. 12, y el archivo
      tiene 13 hojas; el articulado sigue en la hoja 13.

      Existe además un folleto de la Secretaría de Educación, «Reglamento
      de Gobiernos Estudiantiles», con «Edición 2018» en su página de
      créditos (el temario lo llama folleto de diciembre de 2017). Ese
      folleto no es la publicación oficial y no entra aquí. La norma que
      se cita es el Acuerdo 0501-SE-2018 publicado en La Gaceta.
- [x] **Acuerdo de creación del Programa de Escuela para Padres, Madres
      de Familia y Tutores**, Acuerdo 2113-SE-2014
      (`acuerdo-2113-se-2014-programa-escuela-para-padres.pdf`), La Gaceta
      n.º 33,608, del 16 de diciembre de 2014, 4 hojas. Comayagüela, 04 de
      diciembre de 2014. Diez puntos, de PRIMERO a DÉCIMO. El PRIMERO crea
      el «Programa de Escuela para Padres, Madres de Familia y Tutores».
      Es un escaneo: trae capa de texto de un OCR (EPSON Scan) que no
      sirve para citar, porque el número «2113-SE-2014» no sale en
      `pdftotext` y se lee en la imagen de la hoja 1. La hoja 3 repite la
      hoja 2. En la hoja 4, la columna derecha ya abre otros avisos.
- [x] **Normativa del Programa de Escuela para Padres, Madres de Familia,
      Tutores y/o Encargados**, Primera Edición 2015
      (`normativa-programa-escuela-para-padres-madres-tutores-encargados-2015.pdf`),
      34 páginas. Documento normativo de la Secretaría, no publicado en
      La Gaceta. Texto digital. Su lista de siglas no trae EPMFTE.

      La portada prohíbe la reproducción parcial o total sin permiso de
      la Secretaría, y dice «DISTRIBUCIÓN GRATUITA». Está aquí porque es
      la fuente de la misión, que la cita; no se enlaza desde la misión
      ni desde la ficha.
- [x] **Ley de Fortalecimiento a la Educación Pública y la Participación
      Comunitaria**, Decreto 35-2011
      (`ley-fortalecimiento-educacion-publica-participacion-comunitaria-decreto-35-2011.pdf`),
      La Gaceta n.º 32,524, miércoles 25 de mayo de 2011, 7 hojas (el
      sumario las da en A. 1 a A. 7). Artículos 1 a 24. Imagen sin capa
      de texto: se lee hoja por hoja.

La sigla E.P.M.T.E. del temario no aparece en estos seis documentos. El
Acuerdo 2113-SE-2014, en el PRIMERO, crea el «Programa de Escuela para
Padres, Madres de Familia y Tutores». En los puntos siguientes de ese
acuerdo, y en la Normativa de 2015, el programa se nombra también
«Programa de Escuela para Padres, Madres de Familia, Tutores y/o
Encargados» (en la portada de la normativa: «Programa Escuela para
Padres, Madres de Familia, Tutores y/o Encargados»). De estos documentos
no se saca la expansión de la sigla.

## Lo que haría falta después

Para cerrar la vigencia de hoy (régimen económico y carrera docente):

- [ ] Acuerdos de 2014 y de 2022 sobre carrera docente.

Para la misión D04 del concurso («Ley Fundamental de Educación, su Reglamento
General y el Reglamento de Centros Educativos», `misiones/directiva-d04-ley-fundamental/`)
se leyeron tres de los PDF de arriba, cada dato en la imagen de su página
(`pdftoppm -r 150 -png`). Cómo se leen:

- **La Ley** (`ley-fundamental-educacion-decreto-262-2011.pdf`) es un escaneo
  de 15 hojas sin capa de texto. La misión usa las hojas 1, 2, 5, 6 y 10:
  arts. 7 y 8 (hoja 2, columna derecha), 15 a 19 (hoja 5), 20 a 25 (hoja 6) y
  44 y 45 (hoja 10, columna derecha).
- **El Reglamento General** (`reglamento-general-lfe-acuerdo-1358-se-2014.pdf`)
  va a dos columnas y el texto extraído las mezcla. La misión usa las hojas
  1, 5 y 17: arts. 22 a 25 (hoja 5, columna derecha) y 140, 145 y 147
  (hoja 17).
- **El Reglamento de Centros** (`reglamento-centros-educativos-acuerdo-1361-se-2014.pdf`)
  también va a dos columnas. La misión usa las hojas 1, 2, 3 y 9: arts. 1 a 3
  (hoja 1), 7, 8 y 9 (hoja 2), 10 (hojas 2 y 3), 11 a 20 (hoja 3) y 72 y 75
  (hoja 9).

Lo que hay que saber antes de citar, porque la misión lo copia como está y
`_dev/verifica-directiva-d04.js` lo vigila:

- El artículo 7 del Reglamento de Centros empieza «Los Centros educativos, se
  clasifican:», con coma; «Fronterizos» (numeral 2) y «Especialidades»
  (numeral 4) cierran su línea sin punto y coma.
- El consejo se imprime de tres formas: «Consejo Escolar de Desarrollo»
  (Reglamento de Centros, art. 72), «Consejos de Desarrollo del Centro
  Educativo» (Ley, art. 16) y «Consejo Escolar de Desarrollo del Centro
  Educativo (CED)» (Reglamento General, arts. 140 y 145).
- El inciso c) del artículo 140 del Reglamento General dice «Proyecto
  Educativo Institucional»; el 145, «Proyecto Educativo de Centro (PEC)».
- El artículo 16 de la Ley dice «omitan cumplir con esta disposición
  incurren, en responsabilidad administrativa y civil»: «omitan», con «o».
- El artículo 45 de la Ley dice «en base a las necesidades del centro
  escolar». Es la única cita que `_dev/verifica-ortografia.js` deja pasar con
  esa forma, y solo en esta misión.
- El artículo 7 del Reglamento de Centros dice «Jornada doble» y el 15 define
  la «Jornada extendida»; el 7 dice «Rurales» y los artículos 11 y 12 empiezan
  «Centro educativo urbano en Zona Rural».
- El artículo 75 del Reglamento de Centros termina en coma y escribe «el
  gobierno escolar» con minúsculas. El artículo 10 cierra su lista con un
  inciso i) vacío.

Y lo que le falta a esa misión, que por eso no lo enseña:

- [ ] **Reglamento de Participación de la Comunidad Educativa.** El artículo
      72 del Reglamento de Centros le deja la participación de la Asociación
      de Padres de Familia y del Consejo Escolar de Desarrollo.
- [ ] **Reglamento de los Educandos.** El artículo 75 le deja el Gobierno
      Escolar. Sin él, la misión no dice cómo se forma.
- [ ] **Ley de Fortalecimiento a la Educación Pública y Participación
      Comunitaria** (la nombra el artículo 72) y **Reglamento de
      Instituciones Educativas No Gubernamentales** (lo nombra el artículo 8).
- [ ] **La organización del Consejo de Maestros.** Ninguna de las tres normas
      dice quién lo integra ni cada cuánto se reúne: el inciso c) del
      artículo 140 del Reglamento General solo lo nombra como vía de aporte.

Para la misión D09 del concurso (funciones de la Dirección Docente):

- [ ] **Manual de Clasificación de Puestos y Salarios Docentes y
      Administrativos.** El artículo 71 del Reglamento de Centros Educativos
      le deja el perfil, los requisitos y las funciones específicas de cada
      puesto. Sin él, la misión no enseña ninguna lista de competencias.
- [ ] **El documento oficial que enumere los libros de registro** y la
      documentación que lleva un centro. El inciso k) del artículo 65 los
      nombra sin decir cuáles son, y la misión tampoco los dice.

Y para el área «Dominar M.E.T.A.S», ahora que los manuales del SACE ya están:

- [ ] **Calendario oficial del año lectivo** (el acuerdo o la circular que fija
      las fechas de matrícula y de subida de notas por parcial).

  Es lo único que a la misión «M.E.T.A.S y SACE» le sigue faltando, y lo sabe:
  esas fechas no están en los manuales porque no salen de ahí, las fija la
  Secretaría de Educación cada año. Por eso la misión no da ninguna, y en su
  lugar le deja al maestro cuatro preguntas para hacer en su centro. Si algún
  día entra ese documento aquí, **hay que volver a mirar la fecha cada año**: un
  plazo derogado es peor que ningún plazo.

### Cómo se consiguieron los manuales del SACE, por si vuelve a pasar

El entorno de desarrollo **no alcanzaba los portales del Estado**: se.gob.hn,
sace.se.gob.hn y tsc.gob.hn contestaban 403 a través del proxy (desde diciembre
de 2026 tsc.gob.hn y siteal.iiep.unesco.org sí están permitidos, y de ahí
salieron los documentos del concurso), y así quedó
también la primera versión de esa misión, escrita sin citar nada. Los PDF los
subió el autor a mano, desde su equipo, por la web de GitHub. **Esa es la vía
cuando el entorno no alcanza una fuente**: no buscar más, sino pedir el
documento. La diferencia entre las dos versiones de esa misión está a la vista.

## Dos advertencias

**Solo documentos públicos.** Aquí van leyes, reglamentos y acuerdos publicados
en La Gaceta. Nunca datos de alumnos, de familias ni del centro: este
repositorio es público y se publica en el sitio.

**Esta carpeta no viaja a la aplicación de Android.** `npm run build:www`
excluye `_dev`, así que los PDF no le pesan al maestro en el teléfono.
