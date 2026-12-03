/* ============================================================
   M.E.T.A.S · Misión Técnicas grupales y entrevista · lo que es solo suyo
   ------------------------------------------------------------
   Lo común a todas las misiones está en js/motor-mision.js y lo que
   esta misión dice y pregunta está en js/contenido.js. Aquí queda el
   código que es de esta misión y de ninguna otra:

   · su laboratorio, «el taller de la palabra».

   Tiene cinco paneles, y van de reconocer a preparar lo propio.

   En el primero («¿Qué técnica es?») el alumno lee una situación y
   toca la técnica. Si falla, el taller no le dice cuál era: le dice en
   qué fijarse (quiénes hablan, si hay bandos, quién dirige) y lo deja
   probar otra vez. La respuesta regalada no enseña a mirar.

   En el segundo («Ordena la entrevista») sube y baja ocho acciones
   con dos botones. Se da por bueno cuando las ETAPAS quedan en orden
   (preparación, apertura, desarrollo y cierre). Dos acciones de la
   misma etapa valen en cualquier orden entre sí: en una entrevista de
   verdad también se puede pedir permiso para grabar antes o después
   de decir para qué es. Exigir un solo orden sería inventar una regla.

   En el tercero («¿Abierta o cerrada?») decide de qué clase es cada
   pregunta. Aquí sí se dice la respuesta al fallar: con dos opciones,
   callarla no deja nada por pensar; lo que enseña es el porqué.

   En el cuarto («Tu guía de entrevista») escribe la suya. El revisor
   NO califica: una máquina no sabe si una pregunta sirve para el
   propósito ni si es respetuosa. Solo cuenta las preguntas y mira cómo
   empieza cada una, y por eso dice «suele ser abierta», no «es».

   En el quinto («Tu plan») arma el plan de un debate o de una mesa
   redonda sobre un tema de su comunidad: tema, quién modera, quiénes
   participan, tiempo de cada turno y normas.

   Lo que el alumno escribe no se guarda ni se envía: vive en las cajas
   mientras la página está abierta. Por eso no hay ninguna llave nueva
   de localStorage, y por eso la pantalla le pide copiarlo en el
   cuaderno.

   No es un juego de aciertos: no da XP ni lo quita. Todo se hace
   tocando, sin arrastrar. Y nada se dice solo con color: cada aviso
   lleva su marca (✓ o ✗) y sus palabras.

   Los datos (las situaciones, las acciones con su etapa, las
   preguntas, las listas y las normas) están en contenido.js, en
   `laboratorioOral`.
   ============================================================ */

// ===================== LABORATORIO: EL TALLER DE LA PALABRA =====================
let ltSit=0;
const ltSitResueltas={};
let ltCaso=0;
let ltOrden=[];
let ltOrdenVisto=false;
let ltPreg=0;
const ltPregResueltas={};
let ltPlanTec='debate';

function ltDatos(){return typeof laboratorioOral!=='undefined'&&laboratorioOral?laboratorioOral:null;}
function ltSuena(){if(typeof sfx==='function')sfx('click');}
function ltEl(id){return document.getElementById(id);}
function ltVacia(caja){while(caja&&caja.firstChild)caja.removeChild(caja.firstChild);}

/* Todo se arma con nodos y textContent, nunca pegando texto en
   innerHTML: en los dos últimos paneles el texto lo escribe el alumno, y
   lo que escribe se muestra tal cual, no se interpreta. */
function ltNodo(etiqueta,clase,texto){
  const n=document.createElement(etiqueta);
  if(clase)n.className=clase;
  if(texto!==undefined)n.textContent=texto;
  return n;
}

function ltAviso(etiqueta,clase,marca,texto){
  const n=ltNodo(etiqueta,(etiqueta==='li'?'':'lt-aviso ')+clase);
  if(marca)n.appendChild(ltNodo('span','lt-marca',marca));
  // El espacio va escrito, no solo como margen: quien oye la pantalla o
  // copia el texto no ve márgenes.
  n.appendChild(document.createTextNode((marca?' ':'')+texto));
  return n;
}

function ltBoton(texto,sub,alTocar){
  const b=ltNodo('button','lt-op');
  b.type='button';
  b.setAttribute('aria-pressed','false');
  b.appendChild(document.createTextNode(texto));
  if(sub)b.appendChild(ltNodo('small','',sub));
  b.onclick=alTocar;
  return b;
}

function ltSueltaBotones(caja){
  if(!caja)return;
  Array.prototype.forEach.call(caja.querySelectorAll('.lt-op'),function(b){b.setAttribute('aria-pressed','false');});
}

function ltCuantas(mapa){return Object.keys(mapa).length;}

// ---------- Panel 1: ¿qué técnica es? ----------
function ltPintaSituacion(){
  const d=ltDatos(),caja=ltEl('lab-display');
  if(!d||!caja)return;
  const s=d.situaciones[ltSit];
  ltVacia(caja);
  caja.appendChild(ltNodo('div','lab-asp-title','Situación '+(ltSit+1)+' de '+d.situaciones.length));
  caja.appendChild(ltNodo('div','lt-caso',s.txt));
  caja.appendChild(ltNodo('div','lt-firma','Situación inventada para esta misión.'));
  ltSueltaBotones(ltEl('lt-tecnicas'));
  ltVacia(ltEl('lt-res1'));
  const c=ltEl('lt-cuenta1');
  if(c)c.textContent='Llevas '+ltCuantas(ltSitResueltas)+' de '+d.situaciones.length+' situaciones resueltas.';
}

function ltEligeTecnica(id,boton){
  const d=ltDatos(),res=ltEl('lt-res1');
  if(!d||!res)return;
  ltSuena();
  ltSueltaBotones(ltEl('lt-tecnicas'));
  boton.setAttribute('aria-pressed','true');
  const s=d.situaciones[ltSit];
  const elegida=d.tecnicas.find(function(t){return t.id===id;});
  ltVacia(res);
  if(id===s.es){
    ltSitResueltas[ltSit]=true;
    res.appendChild(ltAviso('div','lt-si','✓','Así es: '+elegida.nombre+'. '+s.porque));
  }else{
    res.appendChild(ltAviso('div','lt-no','✗','No es '+elegida.nombre.toLowerCase()+'. Fíjate en tres cosas: quiénes hablan, si hay dos bandos y quién dirige. Prueba otra vez.'));
  }
  const c=ltEl('lt-cuenta1');
  if(c)c.textContent='Llevas '+ltCuantas(ltSitResueltas)+' de '+d.situaciones.length+' situaciones resueltas.';
}

function ltOtraSituacion(){
  const d=ltDatos();
  if(!d)return;
  ltSuena();
  ltSit=(ltSit+1)%d.situaciones.length;
  ltPintaSituacion();
}

// ---------- Panel 2: ordena la entrevista ----------
function ltEtapaDe(id){
  const d=ltDatos();
  for(let i=0;i<d.etapas.length;i++)if(d.etapas[i].id===id)return i;
  return -1;
}

function ltIniciaOrden(){
  const d=ltDatos();
  if(!d)return;
  ltOrden=d.ordena[ltCaso].desorden.slice();
  ltOrdenVisto=false;
  ltPintaOrden(-1,0);
  ltVacia(ltEl('lt-res2'));
  const t=ltEl('lt-orden-titulo');
  if(t)t.textContent=d.ordena[ltCaso].titulo;
}

/* `foco` y `dir` devuelven el foco al botón que se acaba de usar: al
   repintar la lista, quien va con teclado se quedaría sin sitio. */
function ltPintaOrden(foco,dir){
  const d=ltDatos(),lista=ltEl('lt-orden');
  if(!d||!lista)return;
  const caso=d.ordena[ltCaso];
  ltVacia(lista);
  let aEnfocar=null;
  ltOrden.forEach(function(pos,i){
    const paso=caso.pasos[pos];
    const li=document.createElement('li');
    li.appendChild(ltNodo('span','lt-num',String(i+1)));
    const txt=ltNodo('span','lt-txt',paso.txt);
    if(ltOrdenVisto){
      txt.appendChild(document.createTextNode(' '));
      txt.appendChild(ltNodo('span','lt-etapa',d.etapas[ltEtapaDe(paso.etapa)].nombre));
    }
    li.appendChild(txt);
    const sube=ltNodo('button','lt-flecha','▲');
    sube.type='button';
    sube.setAttribute('aria-label','Subir: '+paso.txt);
    sube.disabled=i===0;
    sube.onclick=function(){ltMueve(i,-1);};
    const baja=ltNodo('button','lt-flecha','▼');
    baja.type='button';
    baja.setAttribute('aria-label','Bajar: '+paso.txt);
    baja.disabled=i===ltOrden.length-1;
    baja.onclick=function(){ltMueve(i,1);};
    li.appendChild(sube);
    li.appendChild(baja);
    lista.appendChild(li);
    if(i===foco)aEnfocar=dir<0?(sube.disabled?baja:sube):(baja.disabled?sube:baja);
  });
  if(aEnfocar)aEnfocar.focus();
}

function ltMueve(i,delta){
  const j=i+delta;
  if(j<0||j>=ltOrden.length)return;
  ltSuena();
  const x=ltOrden[i];
  ltOrden[i]=ltOrden[j];
  ltOrden[j]=x;
  ltOrdenVisto=false;
  ltVacia(ltEl('lt-res2'));
  ltPintaOrden(j,delta);
}

function ltCompruebaOrden(){
  const d=ltDatos(),res=ltEl('lt-res2');
  if(!d||!res)return;
  ltSuena();
  const caso=d.ordena[ltCaso];
  ltVacia(res);
  let tope=-1,topeEn=-1,mal=-1;
  for(let i=0;i<ltOrden.length&&mal<0;i++){
    const e=ltEtapaDe(caso.pasos[ltOrden[i]].etapa);
    if(e<tope)mal=i;
    else if(e>tope){tope=e;topeEn=i;}
  }
  if(mal<0){
    ltOrdenVisto=true;
    ltPintaOrden(-1,0);
    res.appendChild(ltAviso('div','lt-si','✓','Así es. Las etapas quedaron en orden: preparación, apertura, desarrollo y cierre. Al lado de cada acción puedes leer su etapa.'));
    res.appendChild(ltNodo('div','lt-nota','Dos acciones de la misma etapa pueden cambiar de lugar entre sí: lo que no cambia es el orden de las etapas.'));
  }else{
    res.appendChild(ltAviso('div','lt-no','✗','Todavía no. Mira la acción '+(mal+1)+': «'+caso.pasos[ltOrden[mal]].txt+'». ¿De verdad va después de la acción '+(topeEn+1)+'? Piensa qué se hace antes de ver a la persona, qué al llegar, qué durante la conversación y qué al final.'));
  }
}

function ltOtraEntrevista(){
  const d=ltDatos();
  if(!d)return;
  ltSuena();
  ltCaso=(ltCaso+1)%d.ordena.length;
  ltIniciaOrden();
}

// ---------- Panel 3: ¿abierta o cerrada? ----------
function ltPintaPregunta(){
  const d=ltDatos(),caja=ltEl('lt-pregunta');
  if(!d||!caja)return;
  const p=d.preguntas[ltPreg];
  ltVacia(caja);
  caja.appendChild(ltNodo('div','lab-asp-title','Pregunta '+(ltPreg+1)+' de '+d.preguntas.length));
  caja.appendChild(ltNodo('div','lt-caso','«'+p.txt+'»'));
  caja.appendChild(ltNodo('div','lt-firma','Pregunta inventada para esta misión.'));
  ltSueltaBotones(ltEl('lt-tipos'));
  ltVacia(ltEl('lt-res3'));
  const c=ltEl('lt-cuenta3');
  if(c)c.textContent='Llevas '+ltCuantas(ltPregResueltas)+' de '+d.preguntas.length+' preguntas acertadas.';
}

function ltEligeTipo(tipo,boton){
  const d=ltDatos(),res=ltEl('lt-res3');
  if(!d||!res)return;
  ltSuena();
  ltSueltaBotones(ltEl('lt-tipos'));
  boton.setAttribute('aria-pressed','true');
  const p=d.preguntas[ltPreg];
  ltVacia(res);
  if(tipo===p.tipo){
    ltPregResueltas[ltPreg]=true;
    res.appendChild(ltAviso('div','lt-si','✓','Así es: es '+p.tipo+'. '+p.porque));
  }else{
    res.appendChild(ltAviso('div','lt-no','✗','No: es '+p.tipo+'. '+p.porque));
  }
  const c=ltEl('lt-cuenta3');
  if(c)c.textContent='Llevas '+ltCuantas(ltPregResueltas)+' de '+d.preguntas.length+' preguntas acertadas.';
}

function ltOtraPregunta(){
  const d=ltDatos();
  if(!d)return;
  ltSuena();
  ltPreg=(ltPreg+1)%d.preguntas.length;
  ltPintaPregunta();
}

// ---------- Panel 4: tu guía de entrevista ----------
function ltValor(id){const c=ltEl(id);return c?String(c.value||'').trim():'';}

function ltRenglones(id){
  return ltValor(id).split('\n').map(function(r){return r.trim();}).filter(function(r){return r.length>0;});
}

/* Quita el número o el guion con que el alumno haya numerado y el signo
   que abre, para mirar con qué palabras empieza la pregunta. */
function ltComienzo(renglon){
  return renglon.toLowerCase().replace(/^[\s\d.)\-•*]+/,'').replace(/^¿\s*/,'');
}

function ltSueleSerAbierta(renglon){
  const d=ltDatos(),c=ltComienzo(renglon);
  return d.guia.abre.some(function(a){return c.indexOf(a+' ')===0||c===a||c.indexOf(a+',')===0;});
}

function ltLista(idLista,puntos){
  const lista=ltEl(idLista);
  if(!lista)return;
  ltVacia(lista);
  puntos.forEach(function(texto,i){
    const li=document.createElement('li');
    // La casilla va DENTRO de su etiqueta: así el renglón entero se toca
    // (44 px) y no hace falta atinarle al cuadrito de 24.
    const etiqueta=document.createElement('label');
    const caja=document.createElement('input');
    caja.type='checkbox';
    caja.id=idLista+'-'+i;
    etiqueta.appendChild(caja);
    etiqueta.appendChild(ltNodo('span','',texto));
    li.appendChild(etiqueta);
    lista.appendChild(li);
  });
}

function ltRevisaGuia(){
  const d=ltDatos(),res=ltEl('lt-revision');
  if(!d||!res)return;
  ltSuena();
  ltVacia(res);
  const renglones=ltRenglones('lt-g-preguntas');
  if(!renglones.length){
    res.appendChild(ltAviso('div','lt-falta','','Todavía no hay preguntas. Escribe una en cada renglón y vuelve a tocar «Revisar mi guía».'));
    return;
  }
  const preguntas=renglones.filter(function(r){return r.indexOf('?')>=0;});
  const sinSigno=renglones.length-preguntas.length;
  const sinAbrir=preguntas.filter(function(r){return r.indexOf('¿')<0;}).length;
  const abiertas=preguntas.filter(ltSueleSerAbierta).length;
  const cerradas=preguntas.length-abiertas;
  const lista=ltNodo('ul','lt-res');
  if(preguntas.length>=d.guia.minimo)lista.appendChild(ltAviso('li','lt-si','✓','Tu guía tiene '+preguntas.length+' preguntas.'));
  else lista.appendChild(ltAviso('li','lt-falta','','Llevas '+preguntas.length+(preguntas.length===1?' pregunta':' preguntas')+'. Para una entrevista completa, procura llegar a '+d.guia.minimo+'.'));
  if(sinSigno)lista.appendChild(ltAviso('li','lt-falta','',(sinSigno===1?'Hay 1 renglón':'Hay '+sinSigno+' renglones')+' sin signo de interrogación: revisa si de verdad '+(sinSigno===1?'es una pregunta.':'son preguntas.')));
  if(sinAbrir)lista.appendChild(ltAviso('li','lt-falta','',(sinAbrir===1?'A 1 pregunta le falta':'A '+sinAbrir+' preguntas les falta')+' el signo que abre (¿).'));
  if(preguntas.length){
    lista.appendChild(ltAviso('li',abiertas>=cerradas?'lt-si':'lt-falta',abiertas>=cerradas?'✓':'','Por la manera en que empiezan, '+abiertas+(abiertas===1?' suele ser abierta':' suelen ser abiertas')+' y '+cerradas+(cerradas===1?' suele ser cerrada.':' suelen ser cerradas.')));
    if(abiertas<cerradas)lista.appendChild(ltAviso('li','lt-falta','','Si casi todas son cerradas, vas a recibir respuestas muy cortas. Prueba a empezar alguna con «¿Cómo…?», «¿Por qué…?» o «¿Qué opina de…?».'));
  }
  if(!ltValor('lt-g-persona'))lista.appendChild(ltAviso('li','lt-falta','','Falta decir a quién vas a entrevistar.'));
  if(!ltValor('lt-g-proposito'))lista.appendChild(ltAviso('li','lt-falta','','Falta decir para qué es la entrevista: de eso dependen tus preguntas.'));
  res.appendChild(lista);
  res.appendChild(ltNodo('div','lt-nota','Esto no es una nota. El revisor solo cuenta y mira con qué palabras empieza cada pregunta: no sabe si tus preguntas sirven para tu propósito ni si son respetuosas. Eso lo revisas tú con la lista de abajo, y lo valora tu docente.'));
}

function ltFila(hoja,rotulo,texto){
  const f=ltNodo('div','lt-fila');
  f.appendChild(ltNodo('strong','',rotulo+' '));
  f.appendChild(document.createTextNode(texto));
  hoja.appendChild(f);
}

function ltArmaGuia(){
  const caja=ltEl('lt-hoja-guia');
  if(!caja)return;
  ltSuena();
  ltVacia(caja);
  const persona=ltValor('lt-g-persona'),proposito=ltValor('lt-g-proposito');
  const preguntas=ltRenglones('lt-g-preguntas');
  const faltan=[];
  if(!persona)faltan.push('a quién vas a entrevistar');
  if(!proposito)faltan.push('para qué es la entrevista');
  if(!preguntas.length)faltan.push('tus preguntas');
  if(faltan.length){
    caja.appendChild(ltAviso('div','lt-falta','','Para armar la hoja falta escribir '+faltan.join(', ')+'.'));
    return;
  }
  const hoja=ltNodo('div','lt-hoja');
  hoja.appendChild(ltNodo('h4','','Guía de entrevista'));
  ltFila(hoja,'Persona entrevistada:',persona);
  ltFila(hoja,'Propósito:',proposito);
  ltFila(hoja,'Apertura:','saludo, digo quién soy, explico para qué es la entrevista y pido permiso para tomar notas.');
  ltFila(hoja,'Desarrollo:','mis preguntas.');
  const ol=document.createElement('ol');
  preguntas.forEach(function(p){ol.appendChild(ltNodo('li','',p.replace(/^[\s\d.)\-•*]+/,'')));});
  hoja.appendChild(ol);
  ltFila(hoja,'Cierre:','pregunto si quiere agregar algo, doy las gracias y me despido.');
  caja.appendChild(hoja);
  caja.appendChild(ltNodo('div','lt-nota','Cópiala en tu cuaderno: aquí no se guarda.'));
}

// ---------- Panel 5: tu plan de debate o de mesa redonda ----------
function ltPintaPlan(){
  const d=ltDatos();
  if(!d)return;
  const tec=d.plan.tecnicas.find(function(t){return t.id===ltPlanTec;});
  const pide=ltEl('lt-p-pide');
  if(pide)pide.textContent=tec.pide;
  const debate=ltEl('lt-p-solo-debate'),mesa=ltEl('lt-p-solo-mesa');
  if(debate)debate.hidden=ltPlanTec!=='debate';
  if(mesa)mesa.hidden=ltPlanTec!=='mesa';
  const caja=ltEl('lt-plan-tec');
  if(caja)Array.prototype.forEach.call(caja.querySelectorAll('.lt-op'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-tec')===ltPlanTec?'true':'false');});
  ltVacia(ltEl('lt-hoja-plan'));
}

function ltEligePlan(id){
  ltSuena();
  ltPlanTec=id;
  ltPintaPlan();
}

function ltNormasElegidas(){
  const lista=ltEl('lt-plan-normas'),out=[];
  if(!lista)return out;
  Array.prototype.forEach.call(lista.querySelectorAll('input[type=checkbox]'),function(c){
    if(c.checked&&c.parentNode)out.push(c.parentNode.textContent);
  });
  return out;
}

function ltArmaPlan(){
  const d=ltDatos(),caja=ltEl('lt-hoja-plan');
  if(!d||!caja)return;
  ltSuena();
  ltVacia(caja);
  const tec=d.plan.tecnicas.find(function(t){return t.id===ltPlanTec;});
  const tema=ltValor('lt-p-tema'),modera=ltValor('lt-p-modera');
  const favor=ltValor('lt-p-favor'),contra=ltValor('lt-p-contra'),mesa=ltValor('lt-p-participantes');
  const tiempo=ltEl('lt-p-tiempo')?ltEl('lt-p-tiempo').value:'';
  const normas=ltNormasElegidas();
  const faltan=[];
  if(!tema)faltan.push('el tema');
  if(!modera)faltan.push('quién modera');
  if(ltPlanTec==='debate'&&(!favor||!contra))faltan.push('los dos equipos');
  if(ltPlanTec==='mesa'&&!mesa)faltan.push('quiénes participan');
  if(normas.length<3)faltan.push('al menos tres normas');
  if(faltan.length){
    caja.appendChild(ltAviso('div','lt-falta','','Para armar el plan falta: '+faltan.join(', ')+'.'));
    return;
  }
  const hoja=ltNodo('div','lt-hoja');
  hoja.appendChild(ltNodo('h4','','Plan de '+(ltPlanTec==='debate'?'debate':'mesa redonda')));
  ltFila(hoja,'Técnica:',tec.nombre+'.');
  ltFila(hoja,ltPlanTec==='debate'?'Pregunta que se discute:':'Tema:',tema);
  ltFila(hoja,'Modera:',modera);
  if(ltPlanTec==='debate'){
    ltFila(hoja,'Equipo a favor:',favor);
    ltFila(hoja,'Equipo en contra:',contra);
  }else{
    ltFila(hoja,'Participantes:',mesa);
  }
  ltFila(hoja,'Tiempo de cada turno:',tiempo+'.');
  ltFila(hoja,'Pasos:','');
  const pasos=document.createElement('ol');
  d.plan.pasos[ltPlanTec].forEach(function(p){pasos.appendChild(ltNodo('li','',p));});
  hoja.appendChild(pasos);
  ltFila(hoja,'Normas:','');
  const ul=document.createElement('ul');
  normas.forEach(function(n){ul.appendChild(ltNodo('li','',n));});
  hoja.appendChild(ul);
  caja.appendChild(hoja);
  caja.appendChild(ltNodo('div','lt-nota','Cópialo en tu cuaderno y revísalo con la lista de abajo: aquí no se guarda.'));
}

function ltArma(){
  const d=ltDatos();
  if(!d)return;
  const tecnicas=ltEl('lt-tecnicas');
  if(tecnicas){
    ltVacia(tecnicas);
    d.tecnicas.forEach(function(t){
      const b=ltBoton(t.nombre,t.breve,function(){ltEligeTecnica(t.id,b);});
      tecnicas.appendChild(b);
    });
  }
  const tipos=ltEl('lt-tipos');
  if(tipos){
    ltVacia(tipos);
    [['abierta','Abierta','pide contar, explicar u opinar'],['cerrada','Cerrada','sí, no o un dato corto']].forEach(function(t){
      const b=ltBoton(t[1],t[2],function(){ltEligeTipo(t[0],b);});
      tipos.appendChild(b);
    });
  }
  const planTec=ltEl('lt-plan-tec');
  if(planTec){
    ltVacia(planTec);
    d.plan.tecnicas.forEach(function(t){
      const b=ltBoton(t.nombre,t.breve,function(){ltEligePlan(t.id);});
      b.setAttribute('data-tec',t.id);
      planTec.appendChild(b);
    });
  }
  const tiempo=ltEl('lt-p-tiempo');
  if(tiempo){
    ltVacia(tiempo);
    d.plan.tiempos.forEach(function(t,i){
      const o=ltNodo('option','',t);
      o.value=t;
      if(i===1)o.selected=true;
      tiempo.appendChild(o);
    });
  }
  ltLista('lt-lista-guia',d.guia.lista);
  ltLista('lt-plan-normas',d.plan.normas);
  ltLista('lt-lista-plan',d.plan.lista);
}

MotorMisiones.registrarLaboratorio(function(){
  ltArma();
  ltPintaSituacion();
  ltIniciaOrden();
  ltPintaPregunta();
  ltPintaPlan();
});
