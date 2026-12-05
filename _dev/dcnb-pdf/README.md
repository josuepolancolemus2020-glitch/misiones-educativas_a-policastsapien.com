# 📘 DCNB en PDF — súbalos aquí

Esta carpeta es el buzón: aquí entran los PDF del **Diseño Curricular Nacional
Básico** y de las Programaciones Educativas Nacionales, tal como los publica la
Secretaría de Educación. De aquí salen, convertidos, a `_dev/dcnb/`.

## Cómo subirlos

Desde la PC, copiando los archivos aquí. Desde tablet o teléfono, por la web de
GitHub: entrar a esta carpeta, «Add file» → «Upload files», y confirmar. Con el
navegador en modo escritorio va más cómodo; la aplicación de GitHub para
Android no sube archivos.

**Se pueden subir varios de una vez.** No hace falta esperar a tenerlos todos:
lo que vaya llegando se va convirtiendo.

## El nombre del archivo importa

De él salen los nombres de los trozos convertidos, así que un PDF llamado
`documento (1).pdf` produce diez archivos ilegibles. Sin acentos ni espacios, y
que se entienda de un vistazo **de qué nivel, ciclo y área** es:

```
dcnb-prebasica.pdf
dcnb-basica-i-ciclo.pdf
dcnb-basica-ii-ciclo-matematicas.pdf
dcnb-basica-iii-ciclo-espanol.pdf
programacion-ciencias-naturales-5.pdf
cnb-media-bachillerato-humanidades.pdf
```

Si el archivo oficial viene con otro nombre, se puede renombrar al subirlo.

## Qué pasa después

```
python3 _dev/dcnb-a-markdown.py _dev/dcnb-pdf/*.pdf
```

Convierte a Markdown **troceado** en `_dev/dcnb/`, con un `INDICE.md` que dice
qué hay en cada archivo.

Se trocea porque el DCNB completo son miles de páginas y no se pueden leer de
una sentada. Con el índice, una consulta concreta —«¿qué dice de fracciones en
5º?»— abre el índice y **un** archivo de unos 3.000 tokens, en vez del
documento entero. Medido con los PDF de `_dev/leyes/`: consultarlos como PDF
cuesta 816.000 tokens; troceados en Markdown, lo que de verdad se abre son
2.000 o 3.000.

**Antes de convertir un lote nuevo, se prueba una página:**

```
python3 _dev/dcnb-a-markdown.py _dev/dcnb-pdf/dcnb-basica-ii-ciclo.pdf --prueba 40
```

Si las tablas de esa página salen ilegibles, no vale la pena convertir mil.

## Los PDF se quedan, no se borran

El Markdown es para **trabajar**; el PDF es el que **acredita**. Igual que con
`_dev/leyes/`: si una misión va a citar una expectativa de logro o un bloque de
contenido, el número se confirma en el PDF. La conversión es automática y puede
equivocarse; el documento oficial, no.

Hay un caso en que el Markdown directamente no sirve: las páginas cuyo
contenido es una **imagen** (un esquema, una malla curricular dibujada, una hoja
escaneada). Ahí no hay texto que extraer. El conversor las detecta, las cuenta
y las anota en el índice; esas se ven en el PDF.

## Dos advertencias, las mismas de siempre

**Solo documentos públicos.** Currículo, programaciones y acuerdos publicados.
Nunca datos de alumnos, de familias ni del centro: este repositorio es público.

**Esta carpeta no viaja a la aplicación de Android.** `npm run build:www`
excluye `_dev`, así que ni los PDF ni el Markdown le pesan al maestro en el
teléfono.

## cnb-2003-completo.pdf

Currículo Nacional Básico (versión completa) de la Secretaría de Educación de
Honduras, 2003. 69 páginas. Título interno «PORTADA CNB». Es la versión
completa, distinta de `cnb-sintetizado.pdf` (Versión Sintetizada de 2004,
15 páginas). Los dos archivos se quedan.

### Cómo lo lee la misión D13 del concurso

Para la misión D13 del concurso («Currículo Nacional Básico y estructura del
sistema», `misiones/directiva-d13-cnb/`) se leyó este PDF, cada dato en la
imagen de su página (`pdftoppm -r 150 -png`). Lo que hay que saber antes de
citarlo, porque la misión lo copia como está y `_dev/verifica-directiva-d13.js`
lo vigila:

- **La hoja es el número impreso más uno**: la página que lleva impreso el 13
  es la hoja 14 del PDF. Cada cita dice las dos: «CNB, 2.1, pág. 13 impresa,
  hoja 14 del PDF». La portada interior es la hoja 2 y dice «Año 2003»; la hoja
  de las referencias bibliográficas es la 68 y no lleva número impreso (la
  anterior lleva el 66).
- La misión usa las hojas 2, 14 a 23 (apartados 2.1 a 2.11), 24 a 29
  (capítulo 3: niveles, áreas, ejes y estándares), 35 (esquema 5.1), 38
  (5.6.1), 49 (6.6), 64 (capítulo 9) y 68. La tabla de qué apartado está en
  qué página vive en la sonda (`TABLA`): un apartado que no está allí no se
  leyó, y citarlo es un fallo.
- El fundamento legal (2.2, inciso a) llama «vigente» a la Ley Orgánica de
  Educación. Esa ley fue derogada por el artículo 90, numeral 1), de la Ley
  Fundamental de Educación (`_dev/leyes/ley-fundamental-educacion-decreto-262-2011.pdf`,
  hoja 15, pie A. 15, columna izquierda). La misión lo avisa siempre.
- Lo impreso no se arregla: «Vygoysky» (2.2, inciso d), «Jackes Dellors»
  (2.2, inciso e; las referencias dicen «Delors Jacques. (1996)»), «en base a
  las normativas y regulaciones generales» (2.9.1), «Pre Básica» (capítulo 3),
  «ciclos y/o modalidades» (2.1) y las dos cifras del I Ciclo de Prebásica:
  «0 – 3 años» en el texto (3.1) y «1 a 3 Años de Edad» en el rótulo de la
  tabla (3.1.1).
- `cnb-sintetizado.pdf` solo se usa para avisar dónde cambia la redacción:
  cuatro objetivos frente a once, cuatro principios definidos frente a doce,
  cuatro políticas en lista frente a seis, «puedan» por «pueda», «cultural»
  por «cultura» y «ciclos y modalidades» por «ciclos y/o modalidades».
- Fuentes pendientes: el acuerdo que aprobó el CNB de 2003, si existe un CNB
  posterior a la Ley Fundamental de Educación, el texto de la Constitución y
  la vigencia de los documentos de Media de 2025.
