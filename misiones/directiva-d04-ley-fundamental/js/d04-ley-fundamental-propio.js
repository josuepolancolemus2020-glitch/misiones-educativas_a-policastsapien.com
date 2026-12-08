/* ============================================================
   M.E.T.A.S · Misión D04 · Ley Fundamental de Educación, su
   Reglamento General y el Reglamento de Centros Educativos · lo que
   es solo suyo
   ------------------------------------------------------------
   Lo común a todas las misiones está en js/motor-mision.js y lo que
   esta misión dice y pregunta está en js/contenido.js. Aquí queda el
   código que es de esta misión y de ninguna otra. Son cuatro cosas:

   1. EL LABORATORIO, «aplique las tres normas en su centro».
      Casos de director: quien estudia dirige un centro inventado y
      decide qué hacer en cada situación. No se pregunta de memoria: se
      decide. Al tocar una opción, el laboratorio dice por qué sí o por
      qué no, y cuando se acierta enseña la norma y el artículo que
      resuelven el caso. Si se falla no se cierra el caso: se deja
      probar otra vez, porque la razón de cada opción equivocada ya
      enseña algo. No da XP ni lo quita. La estrella de la sección se
      gana resolviendo todos.
      La Ley NO escribe «el director»: habla de «La Dirección del
      centro educativo». Y hay cosas que estas tres normas no
      resuelven (cómo se integra el Consejo de Maestros, cómo se elige
      el Gobierno Escolar, con qué reglamento se sanciona un cobro).
      Por eso los avisos del laboratorio dicen «así se aplica la
      norma» y «eso no sale de estas normas»: lo que se compara es lo
      que el artículo imprime, no lo que se acostumbra.

   2. EL DIAGNÓSTICO DE ENTRADA. Cuarenta preguntas mixtas, diez por
      tema, salteadas para que no se sepa de qué tema es cada una. Al
      calificar dice, tema por tema, cuántas faltan, en qué norma
      y artículo está cada una y dónde se estudia. Lo que no se contesta cuenta como no sabido: en un
      diagnóstico, no saber también es un dato. Guarda solo el último
      resultado (aciertos por tema y fecha) en su propia llave, para
      que al volver se vea de dónde se partió.

   3. EL PANEL DE «QUÉ FALTA PARA EL 100 %». Quien se prepara para
      ganar necesita saber qué le faltó, no solo cuánto sacó. Después
      de cada calificación de la prueba, el panel lista cada fallo con
      su tema, su norma y su artículo y la tarjeta donde se estudia. En
      la prueba de pensamiento crítico dice qué secciones no llegaron
      a 20. Aquí no se nombra ningún listón de aprobación para quien
      estudia: el listón del concurso se estudia en la misión D01.

   4. «AFIANZA LO APRENDIDO», la última sección de estudio. Aquí solo
      se monta: las actividades son datos (js/afianza-datos.js) y quien
      las pinta es el motor compartido de js/afianza/. En la pantalla
      de una actividad no sale ningún número; lo que se acierta a la
      primera se guarda por actividad y este archivo lo suma, por tema,
      a lo de la prueba en el panel de «qué falta para el 100 %», que
      es el único sitio donde se usa: para decir qué tema repasar.

   Nada se pinta con texto escrito por quien estudia metido como HTML:
   todo son nodos y textContent. Todo se hace tocando, sin arrastrar,
   y nada se dice solo con color: cada aviso lleva su marca (✓ o ✗) y
   sus palabras.

   El código es hermano del de las misiones D01, D08, la de la Guía
   del PEC de 2008, D14, D03 y D09 (mismo laboratorio, mismo diagnóstico,
   mismo panel). Va copiado y no compartido a propósito: cada misión
   carga solo sus dos archivos y se puede corregir una sin mover la
   otra. El campo `norma` de los datos guarda aquí la norma (Ley,
   Reglamento General o Reglamento de Centros) y el artículo, sin
   página: la página queda en Recursos.
   ============================================================ */

// ===================== UTILIDADES =====================
function ddNodo(etiqueta,clase,texto){
  const n=document.createElement(etiqueta);
  if(clase)n.className=clase;
  if(texto!==undefined)n.textContent=texto;
  return n;
}
function ddAviso(clase,marca,texto){
  const n=ddNodo('p','lt-aviso '+clase);
  if(marca)n.appendChild(ddNodo('span','lt-marca',marca));
  // El espacio va escrito, no solo como margen: quien oye la pantalla
  // o copia el texto no ve márgenes.
  n.appendChild(document.createTextNode((marca?' ':'')+texto));
  return n;
}
function ddVacia(el){while(el&&el.firstChild)el.removeChild(el.firstChild);}
// Para comparar lo que se escribe: sin tildes, sin mayúsculas y sin
// espacios de sobra. Quien sabe la respuesta no pierde por una tilde.
function ddLlano(s){return String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/\s+/g,' ').trim();}
function ddTema(id){return temasDirectiva.find(t=>t.id===id)||{id:id,nombre:id,emoji:'',seccion:'',normas:''};}

/* De «Guía (Aprende): Ingreso a la carrera docente» a la tarjeta de la guía que se
   llama así. Si no la encuentra, deja a quien estudia arriba de la
   guía: perderse en la pestaña correcta es mejor que no ir. */
function ddIrAGuia(donde){
  const titulo=String(donde||'').replace(/^Guía \(Aprende\):\s*/,'');
  go('s-aprende');
  const h=[...document.querySelectorAll('#s-aprende .card h2')].find(x=>titulo&&x.textContent.indexOf(titulo)>=0);
  if(h){
    setTimeout(()=>{
      h.setAttribute('tabindex','-1');
      h.scrollIntoView({behavior:'smooth',block:'start'});
      h.focus({preventScroll:true});
      ddAcomoda(h);
    },250);
  }
}
/* La barra de pestañas se mueve mientras la página se desliza, y el
   deslizamiento se calculó antes de que terminara de moverse: en el
   teléfono el título quedaba unos píxeles por encima de la pantalla y
   quien estudia veía la tarjeta empezada. Cuando la página deja de
   moverse se mira dónde quedó el título y, si no se ve, se acomoda de
   una vez, sin otra animación. */
function ddAcomoda(h){
  let antes=-1,vueltas=0;
  const mira=()=>{
    if(window.scrollY!==antes&&vueltas++<25){antes=window.scrollY;setTimeout(mira,150);return;}
    const r=h.getBoundingClientRect();
    if(r.top<0||r.top>window.innerHeight/2)h.scrollIntoView({block:'start'});
  };
  setTimeout(mira,150);
}
function ddBotonEstudiar(donde){
  const b=ddNodo('button','btn btn-pri dd-estudiar','📖 Ir a estudiarlo');
  b.type='button';
  b.onclick=()=>ddIrAGuia(donde);
  return b;
}

// ===================== LABORATORIO: APLIQUE LA LEY Y EL REGLAMENTO EN SU CENTRO =====================
let ddCaso=0;
const ddResueltos={};

function ddPintaLab(){
  const raiz=document.getElementById('labDirector');
  if(!raiz||typeof laboratorioDirector==='undefined')return;
  const casos=laboratorioDirector.casos;
  const caso=casos[ddCaso];
  ddVacia(raiz);

  // Todos los casos, a un toque: cada botón dice su número y si ya se resolvió.
  const tira=ddNodo('div','dd-tira');
  tira.setAttribute('role','group');
  tira.setAttribute('aria-label','Casos del laboratorio');
  casos.forEach((c,i)=>{
    const hecho=!!ddResueltos[c.k];
    const b=ddNodo('button','dd-chip'+(i===ddCaso?' dd-chip-aqui':''),(hecho?'✓ ':'')+(i+1));
    b.type='button';
    b.setAttribute('aria-label','Caso '+(i+1)+': '+c.titulo+(hecho?' (resuelto)':''));
    if(i===ddCaso)b.setAttribute('aria-current','true');
    b.onclick=()=>{ddCaso=i;ddPintaLab();};
    tira.appendChild(b);
  });
  raiz.appendChild(tira);

  raiz.appendChild(ddNodo('h3','dd-caso-titulo','Caso '+(ddCaso+1)+' de '+casos.length+' · '+caso.titulo));
  raiz.appendChild(ddNodo('p','dd-situacion',caso.situacion));
  raiz.appendChild(ddNodo('p','dd-pregunta',caso.pregunta));

  const ops=ddNodo('div','lt-ops dd-ops');
  const res=ddNodo('div','dd-res');
  res.setAttribute('role','status');
  res.setAttribute('aria-live','polite');
  caso.opciones.forEach(op=>{
    const b=ddNodo('button','lt-op dd-op',op.t);
    b.type='button';
    b.setAttribute('aria-pressed','false');
    b.onclick=()=>{
      ops.querySelectorAll('.lt-op').forEach(x=>x.setAttribute('aria-pressed','false'));
      b.setAttribute('aria-pressed','true');
      ddVacia(res);
      if(op.ok){
        res.appendChild(ddAviso('lt-si','✓','Así se aplica la norma. '+op.porque));
        res.appendChild(ddNodo('p','dd-norma','📜 '+caso.norma));
        ddResueltos[caso.k]=true;
        ddCierraLab(res);
      }else{
        res.appendChild(ddAviso('lt-no','✗','Eso no sale de estas normas. '+op.porque+' Pruebe con otra opción.'));
      }
      // La tira de arriba se actualiza sin repintar el caso: repintarlo
      // borraría el aviso que se acaba de leer.
      tira.querySelectorAll('.dd-chip').forEach((chip,i)=>{
        const hecho=!!ddResueltos[casos[i].k];
        chip.textContent=(hecho?'✓ ':'')+(i+1);
        chip.setAttribute('aria-label','Caso '+(i+1)+': '+casos[i].titulo+(hecho?' (resuelto)':''));
      });
    };
    ops.appendChild(b);
  });
  raiz.appendChild(ops);
  raiz.appendChild(res);

  const nav=ddNodo('div','dd-nav');
  const ant=ddNodo('button','btn btn-d','◀ Caso anterior');
  ant.type='button';
  ant.disabled=ddCaso===0;
  ant.onclick=()=>{ddCaso=Math.max(0,ddCaso-1);ddPintaLab();};
  const sig=ddNodo('button','btn btn-pri','Caso siguiente ▶');
  sig.type='button';
  sig.disabled=ddCaso===casos.length-1;
  sig.onclick=()=>{ddCaso=Math.min(casos.length-1,ddCaso+1);ddPintaLab();};
  nav.appendChild(ant);nav.appendChild(sig);
  raiz.appendChild(nav);
}

function ddCierraLab(res){
  const casos=laboratorioDirector.casos;
  const faltan=casos.filter(c=>!ddResueltos[c.k]).length;
  if(faltan>0){
    res.appendChild(ddNodo('p','lt-nota','Le faltan '+faltan+' de '+casos.length+' casos por resolver.'));
    return;
  }
  res.appendChild(ddAviso('lt-si','✓','Resolvió los '+casos.length+' casos. Su centro no será el de Cerro de Tinta, que es inventado, pero la manera de decidir es esta: primero la norma y el artículo, con las palabras del impreso, después la decisión, y lo que la norma no dice no se inventa.'));
  fin('s-lab');
}

// ===================== DIAGNÓSTICO DE ENTRADA =====================
/* Las cuarenta van salteadas: una de cada tema, por turnos. Así quien
   contesta no sabe de qué tema es cada una hasta que califica, y el
   orden es siempre el mismo: el diagnóstico de hoy se puede comparar
   con el de la semana que viene. */
function ddOrdenDiagnostico(){
  const porTema={};
  temasDirectiva.forEach(t=>{porTema[t.id]=diagnosticoBanco.filter(q=>q.tema===t.id);});
  const orden=[];
  const largo=Math.max.apply(null,temasDirectiva.map(t=>porTema[t.id].length));
  for(let i=0;i<largo;i++)temasDirectiva.forEach(t=>{if(porTema[t.id][i])orden.push(porTema[t.id][i]);});
  return orden;
}
function ddLlaveDiag(){return SAVE_KEY+'_diag';}

function ddPintaDiagnostico(){
  const out=document.getElementById('diagOut');
  if(!out||typeof diagnosticoBanco==='undefined')return;
  ddVacia(out);
  ddVacia(document.getElementById('diagResultado'));
  ddOrdenDiagnostico().forEach((q,i)=>{
    const caja=ddNodo('fieldset','dg-item');
    caja.dataset.k=q.k;
    const enun=q.tipo==='comp'?q.q.replace(/_{2,}/,'________'):q.q;
    caja.appendChild(ddNodo('legend','dg-q',(i+1)+'. '+enun));
    if(q.tipo==='comp'){
      const et=ddNodo('label','dg-etq','Escriba la palabra que falta:');
      et.setAttribute('for','dg-in-'+q.k);
      const inp=ddNodo('input','dg-entrada');
      inp.type='text';inp.id='dg-in-'+q.k;inp.autocomplete='off';inp.setAttribute('autocapitalize','none');inp.spellcheck=false;
      caja.appendChild(et);caja.appendChild(inp);
    }else{
      const opciones=q.tipo==='vf'?['Verdadero','Falso']:q.o;
      const fila=ddNodo('div','dg-ops');
      opciones.forEach((txt,j)=>{
        const lab=ddNodo('label','dg-op');
        const r=document.createElement('input');
        r.type='radio';r.name='dg-'+q.k;r.value=String(j);
        lab.appendChild(r);
        lab.appendChild(document.createTextNode(' '+(q.tipo==='sel'?'abcd'[j]+') ':'')+txt));
        fila.appendChild(lab);
      });
      caja.appendChild(fila);
    }
    const fb=ddNodo('div','dg-fb');
    fb.id='dg-fb-'+q.k;
    caja.appendChild(fb);
    out.appendChild(caja);
  });
  ddPintaUltimoDiagnostico();
}

/* Lo que contestó y si acertó. `vacia` es no haber contestado. */
function ddRevisaItem(q){
  if(q.tipo==='comp'){
    const inp=document.getElementById('dg-in-'+q.k);
    const dicho=ddLlano(inp?inp.value:'');
    if(!dicho)return{vacia:true,ok:false};
    return{vacia:false,ok:[q.a].concat(q.acc||[]).some(a=>ddLlano(a)===dicho)};
  }
  const marcado=document.querySelector('input[name="dg-'+q.k+'"]:checked');
  if(!marcado)return{vacia:true,ok:false};
  if(q.tipo==='vf')return{vacia:false,ok:(marcado.value==='0')===q.a};
  return{vacia:false,ok:Number(marcado.value)===q.a};
}
function ddRespuestaDe(q){
  if(q.tipo==='comp')return q.a;
  if(q.tipo==='vf')return q.a?'Verdadero':'Falso';
  return 'abcd'[q.a]+') '+q.o[q.a];
}

function ddCalificaDiagnostico(){
  const orden=ddOrdenDiagnostico();
  const porTema={};
  temasDirectiva.forEach(t=>{porTema[t.id]={ok:0,total:0,fallos:[]};});
  let aciertos=0,vacias=0;
  orden.forEach(q=>{
    const r=ddRevisaItem(q);
    const fb=document.getElementById('dg-fb-'+q.k);
    porTema[q.tema].total++;
    if(r.vacia)vacias++;
    if(r.ok){aciertos++;porTema[q.tema].ok++;}
    else porTema[q.tema].fallos.push(q);
    if(fb){
      ddVacia(fb);
      if(r.ok)fb.appendChild(ddAviso('lt-si','✓','Correcto. '+q.norma+'.'));
      else fb.appendChild(ddAviso('lt-no','✗',(r.vacia?'Sin contestar. ':'No. ')+'Respuesta: '+ddRespuestaDe(q)+'. '+q.norma+'.'));
    }
  });
  ddPintaResultadoDiagnostico(aciertos,orden.length,vacias,porTema);
  ddGuardaDiagnostico(aciertos,orden.length,porTema);
  // La estrella es por haberlo hecho entero, no por la nota: un
  // diagnóstico con 12 de 40 cumple su trabajo igual que uno con 40.
  if(vacias===0)fin('s-diagnostico');
}

function ddPintaResultadoDiagnostico(aciertos,total,vacias,porTema){
  const res=document.getElementById('diagResultado');
  if(!res)return;
  ddVacia(res);
  const pct=Math.round(aciertos*100/total);
  res.appendChild(ddNodo('h3','dg-res-titulo','Su diagnóstico: '+aciertos+' de '+total+' ('+pct+' %)'));
  if(aciertos===total){
    res.appendChild(ddAviso('lt-si','✓','No le falta ninguna. Pase a la evaluación: ahí las preguntas son de aplicar, no de recordar.'));
  }else{
    // Sin listón de aprobado: aquí la única meta es 100, y lo que se
    // dice es cuánto falta. La marca ✗ acompaña a «le faltan», no a un
    // «reprobado»: ninguna norma le pone una nota a quien estudia
    // esta misión.
    res.appendChild(ddAviso('lt-no','✗','La meta aquí es 100. Le faltan '+(total-aciertos)+(total-aciertos===1?' pregunta':' preguntas')+' para el 100 %.'));
  }
  if(vacias>0)res.appendChild(ddNodo('p','lt-nota','Dejó '+vacias+' sin contestar: cuentan como no sabidas. La estrella del diagnóstico se gana contestando las '+total+'.'));

  temasDirectiva.forEach(t=>{
    const d=porTema[t.id];
    const caja=ddNodo('div','dg-tema');
    caja.dataset.tema=t.id;
    const falta=d.total-d.ok;
    caja.appendChild(ddNodo('h4','dg-tema-titulo',t.emoji+' '+t.nombre+': '+d.ok+' de '+d.total));
    // La barra repite con el ancho lo que el título ya dice con números.
    const barra=ddNodo('div','dg-barra');
    barra.setAttribute('aria-hidden','true');
    const lleno=ddNodo('div','dg-barra-lleno');
    lleno.style.width=Math.round(d.ok*100/Math.max(1,d.total))+'%';
    barra.appendChild(lleno);
    caja.appendChild(barra);
    if(falta===0){
      caja.appendChild(ddAviso('lt-si','✓','Tema completo: no le falta nada.'));
    }else{
      caja.appendChild(ddAviso('lt-no','✗','Le faltan '+falta+'. Lo que hay que estudiar:'));
      const ul=ddNodo('ul','dg-faltas');
      d.fallos.forEach(q=>ul.appendChild(ddNodo('li','',q.norma+': '+q.q.replace(/_{2,}/,'________'))));
      caja.appendChild(ul);
      caja.appendChild(ddNodo('p','dg-donde','Está en '+t.seccion.replace('Guía (Aprende): ','la sección Aprende, tarjeta «')+'». En el impreso: '+t.normas+'.'));
      caja.appendChild(ddBotonEstudiar(t.seccion));
    }
    res.appendChild(caja);
  });
  res.scrollIntoView({behavior:'smooth',block:'start'});
}

function ddGuardaDiagnostico(aciertos,total,porTema){
  const guardado={fecha:new Date().toISOString().slice(0,10),aciertos:aciertos,total:total,temas:{}};
  temasDirectiva.forEach(t=>{guardado.temas[t.id]=porTema[t.id].ok;});
  try{localStorage.setItem(ddLlaveDiag(),JSON.stringify(guardado));}catch(e){/* sin espacio o en privado: el resultado se ve igual */}
}
function ddPintaUltimoDiagnostico(){
  const el=document.getElementById('diagResumen');
  if(!el)return;
  ddVacia(el);
  let g=null;
  try{g=JSON.parse(localStorage.getItem(ddLlaveDiag()));}catch(e){g=null;}
  if(!g||typeof g.aciertos!=='number')return;
  const partes=temasDirectiva.map(t=>t.nombre+': '+((g.temas&&g.temas[t.id])||0)+' de 10').join(' · ');
  el.appendChild(ddNodo('p','lt-nota','Su último diagnóstico ('+g.fecha+'): '+g.aciertos+' de '+g.total+'. '+partes+'.'));
}

// ===================== QUÉ FALTA PARA EL 100 % =====================
/* El motor califica y pinta; aquí solo se vuelve a mirar lo que quedó
   en pantalla para decir qué falló. Se revisa igual que el motor, con
   las mismas marcas, y no se cambia ni un punto. */
function ddFallosDeLaPrueba(){
  const d=window._evalPrintData;
  if(!d)return null;
  const fallos=[];
  d.cp.forEach((it,i)=>{const inp=document.querySelector('[data-cp="'+i+'"]');if(!inp||!inp.classList.contains('eval-input-ok'))fallos.push({n:i+1,it:it,texto:it.q});});
  d.tf.forEach((it,i)=>{const m=document.querySelector('input[name="tf'+i+'"]:checked');if(!(m&&(m.value==='true')===it.a))fallos.push({n:i+6,it:it,texto:it.q});});
  d.mc.forEach((it,i)=>{const m=document.querySelector('input[name="mc'+i+'"]:checked');if(!(m&&Number(m.value)===it.a))fallos.push({n:i+11,it:it,texto:it.q});});
  d.pr.terms.forEach((it,i)=>{const s=document.querySelector('[data-pr="'+i+'"]');if(!s||!s.classList.contains('eval-input-ok'))fallos.push({n:i+16,it:it,texto:it.term});});
  return fallos;
}

/* Lo que quedó guardado de «Afianza lo aprendido», tema por tema. Si
   el motor o los datos no cargaron, no hay nada que sumar y el panel
   habla solo de la prueba, como antes. */
const DD_LLAVE_AFIANZA='afianza_d04_v1';
function ddAfianzaPorTema(){
  try{
    if(window.MetasAfianza&&Array.isArray(window.AFIANZA_D04))return MetasAfianza.resumenPorTema(window.AFIANZA_D04,DD_LLAVE_AFIANZA);
  }catch(e){/* el panel es un añadido: sin Afianza sigue diciendo lo de la prueba */}
  return null;
}
function ddComillas(titulos){return titulos.map(x=>'«'+x+'»').join(', ');}

/* Cuántas preguntas de la forma que está en pantalla son de cada tema. */
function ddPreguntasPorTema(){
  const d=window._evalPrintData,n={};
  if(!d)return n;
  [].concat(d.cp,d.tf,d.mc,d.pr.terms).forEach(it=>{n[it.tema]=(n[it.tema]||0)+1;});
  return n;
}

/* La parte de Afianza de un tema: lo acertado a la primera sumado a lo
   de la prueba, lo que falta por hacer y lo que conviene repetir.
   Devuelve cuánto le falta al tema entre las dos cosas. */
function ddAfianzaEnTema(caja,t,af,enPrueba,fallosPrueba){
  const a=af&&af[t.id];
  if(!a)return fallosPrueba;
  const p=ddNodo('p','dg-donde falta-afianza');
  if(a.total>0){
    p.textContent='Sumando esta prueba y «Afianza lo aprendido»: '+((enPrueba-fallosPrueba)+a.ok)+' de '+(enPrueba+a.total)+' a la primera.';
  }else if(a.hechas===0){
    p.textContent='En «Afianza lo aprendido» todavía no ha hecho las actividades de este tema.';
  }else{
    p.textContent='En «Afianza lo aprendido» ya hizo actividades de este tema.';
  }
  if(a.flojas.length)p.textContent+=' Conviene repetir: '+ddComillas(a.flojas)+'.';
  if(a.pendientes.length)p.textContent+=' Le quedan por hacer: '+ddComillas(a.pendientes)+'.';
  caja.appendChild(p);
  return fallosPrueba+(a.total-a.ok);
}

/* El cierre del panel cuando hay Afianza: qué tema repasar primero
   (al que más le falta entre la prueba y las actividades) y el botón
   para ir. */
function ddCierreAfianza(panel,af,faltaPorTema){
  if(!af)return;
  let peor=null;
  temasDirectiva.forEach(t=>{if((faltaPorTema[t.id]||0)>0&&(!peor||faltaPorTema[t.id]>faltaPorTema[peor.id]))peor=t;});
  const quedan=temasDirectiva.some(t=>af[t.id]&&af[t.id].pendientes.length);
  if(peor){
    panel.appendChild(ddAviso('lt-no','✗','Tema para repasar primero: '+peor.emoji+' '+peor.nombre+'. Es al que más le falta, sumando la prueba y «Afianza lo aprendido».'));
  }else if(quedan){
    panel.appendChild(ddNodo('p','lt-nota','En lo que ya hizo no le falta nada. Le quedan actividades de «Afianza lo aprendido» por hacer.'));
  }else{
    panel.appendChild(ddAviso('lt-si','✓','Entre esta prueba y «Afianza lo aprendido» no le falta nada en ningún tema.'));
  }
  const b=ddNodo('button','btn btn-pri dd-estudiar','🎯 Ir a Afianza lo aprendido');
  b.type='button';
  b.onclick=()=>go('s-afianza');
  panel.appendChild(b);
}

function ddPintaFalta(){
  const panel=document.getElementById('faltaPanel');
  if(!panel)return;
  const fallos=ddFallosDeLaPrueba();
  ddVacia(panel);
  if(!fallos){panel.hidden=true;return;}
  panel.hidden=false;
  const nota=100-fallos.length*5;
  const af=ddAfianzaPorTema(),enPrueba=ddPreguntasPorTema(),faltaPorTema={};
  panel.appendChild(ddNodo('h3','falta-titulo','🎯 Qué le falta para el 100 %'));
  if(!fallos.length){
    panel.appendChild(ddAviso('lt-si','✓','100 de 100 en esta forma: no le falta nada. Hay 50 formas; genere otra y compruebe que no fue suerte.'));
    /* Con la prueba perfecta todavía puede quedar algo flojo o sin
       hacer en Afianza: se dice por tema, sin filas de fallos. */
    if(af){
      temasDirectiva.forEach(t=>{
        const caja=ddNodo('div','dg-tema');
        caja.dataset.tema=t.id;
        caja.appendChild(ddNodo('h4','dg-tema-titulo',t.emoji+' '+t.nombre));
        faltaPorTema[t.id]=ddAfianzaEnTema(caja,t,af,enPrueba[t.id]||0,0);
        panel.appendChild(caja);
      });
      ddCierreAfianza(panel,af,faltaPorTema);
    }
    return;
  }
  panel.appendChild(ddAviso('lt-no','✗',
    'Sacó '+nota+' de 100. La meta aquí es 100: le faltan '+(100-nota)+' puntos, que son '+fallos.length+(fallos.length===1?' respuesta.':' respuestas.')));
  temasDirectiva.forEach(t=>{
    const suyos=fallos.filter(f=>f.it.tema===t.id);
    const caja=ddNodo('div','dg-tema');
    caja.dataset.tema=t.id;
    caja.appendChild(ddNodo('h4','dg-tema-titulo',t.emoji+' '+t.nombre+': '+(suyos.length?suyos.length+(suyos.length===1?' fallo':' fallos'):'sin fallos')));
    if(!suyos.length){
      caja.appendChild(ddAviso('lt-si','✓','En esta forma no falló nada de este tema.'));
    }else{
      suyos.forEach(f=>{
        const donde=f.it.estudia||f.it.fuente||t.seccion;
        const fila=ddNodo('div','falta-fila');
        fila.appendChild(ddAviso('lt-no','✗','Pregunta '+f.n+'. '+f.texto.replace(/_{2,}/,'________')));
        fila.appendChild(ddNodo('p','dg-donde','Lo dice: '+f.it.norma+'. Se estudia en: '+String(donde).replace('Guía (Aprende): ','la sección Aprende, tarjeta «')+'».'));
        fila.appendChild(ddBotonEstudiar(donde));
        caja.appendChild(fila);
      });
    }
    faltaPorTema[t.id]=ddAfianzaEnTema(caja,t,af,enPrueba[t.id]||0,suyos.length);
    panel.appendChild(caja);
  });
  ddCierreAfianza(panel,af,faltaPorTema);
  panel.appendChild(ddNodo('p','lt-nota','Estudie lo marcado y genere otra forma. La meta no es pasar: es que este panel salga vacío.'));
}

/* Las cinco secciones de la prueba de pensamiento crítico, con lo que
   entrena cada una. El puntaje se lo pone quien estudia, comparando
   con la pauta. */
const ddSeccionesCriticas=[
  'I. Caso de análisis: ver qué disposición se dejó de cumplir y en qué artículo está',
  'II. Corrija el error: tener exactos los números y las palabras del impreso',
  'III. Toma de decisiones: pesar cada camino con el artículo que lo respalda',
  'IV. Comparación razonada: distinguir dos casos parecidos',
  'V. Causas y efectos: saber qué consecuencia trae cada decisión'
];
function ddPintaFaltaCritica(){
  const panel=document.getElementById('faltaCritPanel');
  if(!panel)return;
  const casillas=[...document.querySelectorAll('#evalCritOut .crit-score-input')];
  ddVacia(panel);
  if(!casillas.length){panel.hidden=true;return;}
  panel.hidden=false;
  const notas=casillas.map(c=>Math.max(0,Math.min(20,parseInt(c.value,10)||0)));
  const total=notas.reduce((a,b)=>a+b,0);
  panel.appendChild(ddNodo('h3','falta-titulo','🎯 Qué le falta para el 100 %'));
  if(total===100){
    panel.appendChild(ddAviso('lt-si','✓','Se anotó 100 de 100. Si comparó con la pauta sin regalarse nada, genere otra prueba: hay 50 formas.'));
    return;
  }
  panel.appendChild(ddAviso('lt-no','✗','Se anotó '+total+' de 100. Le faltan '+(100-total)+' puntos para el 100.'));
  const ul=ddNodo('ul','dg-faltas');
  notas.forEach((n,i)=>{if(n<20)ul.appendChild(ddNodo('li','',(ddSeccionesCriticas[i]||('Sección '+(i+1)))+'. Le faltan '+(20-n)+' de 20.'));});
  panel.appendChild(ul);
  panel.appendChild(ddNodo('p','lt-nota','Vuelva a la pauta de esas secciones, anote qué norma y qué artículo le faltó citar y repase el Laboratorio.'));
}

/* Se envuelven tres funciones del motor: calificar la prueba, calcular
   el total crítico y generar una forma nueva (que borra el panel, porque
   ya no habla de lo que está en pantalla). Se envuelven aquí, al cargar,
   antes de que js/estrella-ganada.js ponga su propio envoltorio encima:
   así los dos conviven. */
(function(){
  function despues(nombre,hacer){
    if(typeof window[nombre]!=='function')return;
    const original=window[nombre];
    window[nombre]=function(){
      const r=original.apply(this,arguments);
      try{hacer();}catch(e){/* el panel es un añadido: si falla, la prueba sigue calificada */}
      return r;
    };
  }
  function oculta(id){const p=document.getElementById(id);if(p){ddVacia(p);p.hidden=true;}}
  despues('gradeEval',ddPintaFalta);
  despues('calcCritTotal',ddPintaFaltaCritica);
  despues('genEval',()=>oculta('faltaPanel'));
  despues('genEvalCrit',()=>oculta('faltaCritPanel'));
})();

// ===================== ARRANQUE =====================
MotorMisiones.registrarLaboratorio(function(){
  ddPintaLab();
  ddPintaDiagnostico();
  const cal=document.getElementById('diagCalificar');
  if(cal)cal.onclick=ddCalificaDiagnostico;
  const rei=document.getElementById('diagReiniciar');
  if(rei)rei.onclick=()=>{ddPintaDiagnostico();const s=document.getElementById('s-diagnostico');if(s)s.scrollIntoView({behavior:'smooth',block:'start'});};
  /* Las dos secciones de leer se le dicen al motor aquí, en el arranque.
     js/estrella-ganada.js no las da por hechas: toma nota de cuáles son
     y pone la estrella cuando quien estudia llega de verdad al final. */
  fin('s-aprende',false);
  fin('s-estructura',false);
  /* «Afianza lo aprendido» NO se le anuncia al motor aquí: su estrella
     se gana al terminar la última actividad, y la pone el motor de
     js/afianza/ cuando eso pasa. */
  ddMontaAfianza();
});

// ===================== AFIANZA LO APRENDIDO =====================
/* Dos puntos por actividad, una sola vez cada una (la llave es su
   `xp_clave`). Si el motor o los datos no cargan, la sección lo dice
   con palabras en vez de quedarse en blanco, y el resto de la misión
   sigue igual. */
const DD_PUNTOS_AFIANZA=2;
function ddMontaAfianza(){
  const el=document.getElementById('afianzaD04');
  if(!el)return;
  try{
    if(!window.MetasAfianza||!Array.isArray(window.AFIANZA_D04)||!window.AFIANZA_D04_META)throw new Error('no cargó el motor de Afianza o sus datos');
    MetasAfianza.montarSeccion(el,window.AFIANZA_D04,window.AFIANZA_D04_META,{
      llave:DD_LLAVE_AFIANZA,
      base:'',
      seccion:'s-afianza',
      puntos:DD_PUNTOS_AFIANZA,
      /* La barra de secciones va pegada arriba: se le dice al motor
         cuánto mide para que no tape lo que la sección lleva arriba. */
      tope:()=>{const n=document.querySelector('.nav');return n&&getComputedStyle(n).position==='sticky'?n.offsetHeight:0;}
    });
  }catch(e){
    ddVacia(el);
    el.appendChild(ddAviso('lt-no','✗','Esta sección no cargó. Recargue la página; si sigue igual, cuéntenoslo por el buzón.'));
    if(window.console)console.error(e);
  }
}

/* Una tabla ancha se desliza dentro de su caja, y en un teléfono eso
   esconde las últimas columnas (justo las del examen y el total) sin que
   nada lo diga. Se avisa con palabras, y solo en la tabla que de verdad no
   cabe: se mide cuando la caja se ve, porque escondida mide cero. La caja
   que se desliza también se puede alcanzar con el teclado, para moverla
   con las flechas. */
(function(){
  const AVISO='👉 Deslice la tabla con el dedo: sigue hacia la derecha.';
  function cajas(){
    return Array.from(document.querySelectorAll('table.tabla-guia')).map(t=>t.parentElement).filter(Boolean);
  }
  function revisa(caja){
    if(!caja.clientWidth)return; // escondida: no se sabe si cabe
    const antes=caja.previousElementSibling;
    const tiene=!!(antes&&antes.classList&&antes.classList.contains('tabla-aviso'));
    const sobra=caja.scrollWidth>caja.clientWidth+8;
    if(sobra&&!tiene)caja.parentNode.insertBefore(ddNodo('p','tabla-aviso',AVISO),caja);
    if(!sobra&&tiene)antes.remove();
    if(sobra){caja.tabIndex=0;caja.setAttribute('role','region');caja.setAttribute('aria-label','Tabla que se desliza de lado');}
    else{caja.removeAttribute('tabindex');caja.removeAttribute('role');caja.removeAttribute('aria-label');}
  }
  function todas(){cajas().forEach(revisa);}
  function arranca(){
    todas();
    if('IntersectionObserver' in window){
      const ojo=new IntersectionObserver(vistas=>vistas.forEach(v=>{if(v.isIntersecting)revisa(v.target);}));
      cajas().forEach(c=>ojo.observe(c));
    }
    window.addEventListener('resize',todas);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',arranca);else arranca();
})();

/* ===================== DE USTED =====================
   El motor compartido se escribió para el alumno y le habla de tú:
   «Selecciona una respuesta», «anota tu puntaje (0–20)», «Corrige el
   error». Aquí estudia un maestro que se prepara para dirigir, y a él se
   le habla de usted. El motor no se toca, porque lo usan todas las
   misiones: lo que se hace es corregir cada frase suya en cuanto aparece,
   en la pantalla y en la hoja que se manda a imprimir. De paso se quitan
   sus rayas («0–20», «1–5»), que en esta misión no van.

   La lista es cerrada: cada par es una frase que el motor escribe hoy y
   su forma de usted. La sonda rápida comprueba que la primera siga en el
   motor (si el motor cambia la frase, avisa) y que la segunda no tutee. */
/* DE_TU:INICIO */
const DD_DE_TU_A_USTED=[
  ['Primero toca «Verificar».','Primero toque «Verificar».'],
  ['Selecciona una respuesta.','Seleccione una respuesta.'],
  ['Selecciona una opción.','Seleccione una opción.'],
  ['Incorrecto. Revisa la respuesta correcta.','Incorrecto. Revise la respuesta correcta.'],
  ['Incorrecto. Revisa bien la respuesta.','Incorrecto. Revise bien la respuesta.'],
  ['Hay pasos fuera de orden. Revisa el arreglo.','Hay pasos fuera de orden. Revise el arreglo.'],
  ['Vas bien, sigue practicando.','Va bien, siga practicando.'],
  ['Todavía no. Repasa y vuelve a intentarlo.','Todavía no. Repase y vuelva a intentarlo.'],
  ['Copia y resuelve en tu cuaderno. Cada oración tiene un espacio ___. Elige y escribe la opción correcta.','Copie y resuelva en su cuaderno. Cada oración tiene un espacio ___. Elija y escriba la opción correcta.'],
  ['Copia las siguientes preguntas en tu cuaderno y responde cada una de forma clara y completa.','Copie las siguientes preguntas en su cuaderno y responda cada una de forma clara y completa.'],
  ['¡Encontraste: ','¡Encontró: '],
  ['Busca: ','Busque: '],
  [' responde en pantalla y presiona ',' responda en pantalla y presione '],
  ['Revisa las respuestas marcadas.','Revise las respuestas marcadas.'],
  ['Genera una evaluación primero','Genere una evaluación primero'],
  ['Genera una prueba primero','Genere una prueba primero'],
  ['Activa las ventanas emergentes para imprimir','Active las ventanas emergentes para imprimir'],
  ['Cargando... intenta de nuevo','Cargando... intente de nuevo'],
  ['Elige la forma','Elija la forma'],
  ['1–5 (Completar)','1 a 5 (Completar)'],
  ['6–10: V=A','6 a 10: V=A'],
  ['para escanear alumnos usa la hoja oficial de ZipGrade','para escanear se usa la hoja oficial de ZipGrade'],
  ['Identifica dos errores y corrígelos con tus propias palabras:','Identifique dos errores y corríjalos con sus propias palabras:'],
  ['Identifica <strong>dos errores</strong> y corrígelos con tus propias palabras:','Identifique <strong>dos errores</strong> y corríjalos con sus propias palabras:'],
  [' y corrígelos con tus propias palabras:',' y corríjalos con sus propias palabras:'],
  ['II. Corrige el error','II. Corrija el error'],
  ['Escribe el efecto...','Escriba el efecto...'],
  ['Escribe la causa...','Escriba la causa...'],
  [' responde cada sección, compara con la ',' responda cada sección, compare con la '],
  [' y anota tu puntaje (0–20) en cada casilla. Luego presiona ',' y anote su puntaje (de 0 a 20) en cada casilla. Luego presione '],
  ['Compara siempre tus respuestas con la Pauta antes de anotar el puntaje de cada sección.','Compare siempre sus respuestas con la Pauta antes de anotar el puntaje de cada sección.'],
  ['¡Sigue practicando!','¡Siga practicando!'],
  ['Sigue completando secciones para desbloquear logros','Siga completando secciones para desbloquear logros'],
];
/* DE_TU:FIN */
function ddAUsted(texto){
  let s=texto;
  for(const par of DD_DE_TU_A_USTED){if(s.indexOf(par[0])!==-1)s=s.split(par[0]).join(par[1]);}
  return s;
}
(function(){
  const NO_SE_TOCA={SCRIPT:1,STYLE:1,TEXTAREA:1};
  const ATRIBUTOS=['placeholder','aria-label','title'];
  function texto(n){
    const v=n.nodeValue;
    if(!v||v.length<3||(n.parentNode&&NO_SE_TOCA[n.parentNode.nodeName]))return;
    /* «Identifica» suelto es también el nombre de una pestaña: solo se
       cambia el que abre la instrucción «Identifica dos errores…». */
    const sig=n.nextSibling;
    let s=(v==='Identifica '&&sig&&sig.nodeName==='STRONG'&&sig.textContent==='dos errores')?'Identifique ':ddAUsted(v);
    /* Los grupos del selector de formas («1–10») llevan raya entre dos
       números: se leen «1 a 10», como ya dice su etiqueta para el lector
       de pantalla. El motor los reconoce por su atributo, no por el texto. */
    if(/^\d+\u2013\d+$/.test(s))s=s.replace('\u2013',' a ');
    if(s!==v)n.nodeValue=s;
  }
  function atributos(el){
    for(const a of ATRIBUTOS){
      const v=el.getAttribute&&el.getAttribute(a);
      if(v){const s=ddAUsted(v);if(s!==v)el.setAttribute(a,s);}
    }
  }
  function rama(raiz){
    if(!raiz)return;
    if(raiz.nodeType===3){texto(raiz);return;}
    if(raiz.nodeType!==1||NO_SE_TOCA[raiz.nodeName])return;
    atributos(raiz);
    const camina=document.createTreeWalker(raiz,NodeFilter.SHOW_TEXT);
    let n;while((n=camina.nextNode()))texto(n);
    raiz.querySelectorAll('[placeholder],[aria-label],[title]').forEach(atributos);
  }
  function arranca(){
    rama(document.body);
    /* El motor pinta cuando quien estudia toca algo: se mira lo que va
       apareciendo. Corregir una frase no vuelve a despertar nada, porque
       la frase corregida ya no está en la lista. */
    /* Las sondas rápidas cargan este guion fuera de un navegador, donde no
       hay nada que vigilar: sin vigilante, se deja como está. */
    if(typeof MutationObserver!=='function')return;
    new MutationObserver(cambios=>{
      for(const c of cambios){
        if(c.type==='characterData')texto(c.target);
        else c.addedNodes.forEach(rama);
      }
    }).observe(document.body,{childList:true,subtree:true,characterData:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',arranca);else arranca();

  /* La hoja impresa se escribe en una ventana aparte, donde no llega el
     vigilante de arriba: se corrige el texto antes de escribirlo. */
  const abre=window.open;
  if(typeof abre==='function')window.open=function(){
    const w=abre.apply(window,arguments);
    try{
      if(w&&w.document){
        const escribe=w.document.write;
        w.document.write=function(html){return escribe.call(w.document,ddAUsted(String(html)));};
      }
    }catch(e){/* una ventana de otro sitio no es nuestra hoja: se deja como está */}
    return w;
  };
})();
