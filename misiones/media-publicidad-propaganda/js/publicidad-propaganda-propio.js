/* ============================================================
   M.E.T.A.S · Misión Publicidad y propaganda · lo que es solo suyo
   ------------------------------------------------------------
   Lo común a todas las misiones está en js/motor-mision.js y lo que
   esta misión dice y pregunta está en js/contenido.js. Aquí queda el
   código que es de esta misión y de ninguna otra:

   · su laboratorio, «el taller del mensaje»;
   · la definición de falsificación profunda, que no se escribe aquí
     ni en la página: se pinta desde js/data/ia-conceptos.js para que
     la plataforma la diga con las mismas palabras en todas partes;
   · el panel «dónde se estudia», que después de calificar el examen
     le dice a quien estudia en qué tarjeta de la guía está cada
     pregunta que falló. Envuelve dos funciones del motor sin tocarlo.

   El taller tiene cinco paneles, y van de reconocer a crear lo propio.

   En el primero («¿Publicidad, propaganda o solo informa?») el alumno
   lee un mensaje y toca lo que es. Si falla, el taller no le dice cuál
   era: le dice en qué fijarse (qué quiere el mensaje de él) y lo deja
   probar otra vez. La respuesta regalada no enseña a mirar.

   En el segundo («Encuentra los recursos») ve un anuncio partido en
   piezas sin rótulo y el taller le pide una por una: el eslogan, la
   imagen, el color, el sonido, lo que pide hacer y la firma. Toca la
   pieza. Al fallar recibe una pista de cómo se reconoce ese recurso.

   En el tercero («Detecta el estereotipo») dice de qué tipo es (de
   género, étnico, religioso o ninguno) y después escoge, entre tres
   versiones, la que anuncia lo mismo con respeto. Si quiere, escribe
   su propia versión: el revisor solo mira si las palabras del
   estereotipo siguen ahí y cuenta las palabras. No sabe más que eso,
   y lo dice.

   En el cuarto («Pregúntale al mensaje») practica las preguntas de la
   lectura crítica con mensajes inventados.

   En el quinto («Tu campaña ética») arma su plan: qué anuncia, a
   quién le habla, qué quiere que haga, su eslogan, el formato, el
   texto, quién firma y qué normas se compromete a cumplir. El revisor
   NO califica: una máquina no sabe si una campaña dice la verdad ni si
   respeta a todos. Solo cuenta.

   Lo que el alumno escribe no se guarda ni se envía: vive en las cajas
   mientras la página está abierta. Por eso no hay ninguna llave nueva
   de localStorage, y por eso la pantalla le pide copiarlo en el
   cuaderno. Y en ninguna caja se pide un dato personal: la firma de la
   campaña es un nombre inventado, no el del alumno.

   No es un juego de aciertos: no da XP ni lo quita. Todo se hace
   tocando, sin arrastrar. Y nada se dice solo con color: cada aviso
   lleva su marca (✓ o ✗) y sus palabras.

   Los datos (los mensajes, los anuncios con sus piezas, los casos, las
   normas y las listas) están en contenido.js, en `laboratorioMensaje`.
   ============================================================ */

// ===================== LABORATORIO: EL TALLER DEL MENSAJE =====================
let ppMen=0;
const ppMenResueltos={};
let ppAn=0;
let ppPaso=0;
const ppAnResueltos={};
let ppEst=0;
const ppEstResueltos={};
let ppPre=0;
const ppPreResueltas={};
let ppPlanTipo='causa';
let ppPlanFormato='afiche';

function ppDatos(){return typeof laboratorioMensaje!=='undefined'&&laboratorioMensaje?laboratorioMensaje:null;}
function ppSuena(){if(typeof sfx==='function')sfx('click');}
function ppEl(id){return document.getElementById(id);}
function ppVacia(caja){while(caja&&caja.firstChild)caja.removeChild(caja.firstChild);}

/* Todo se arma con nodos y textContent, nunca pegando texto en
   innerHTML: en los paneles de escritura el texto lo pone el alumno, y
   lo que escribe se muestra tal cual, no se interpreta. */
function ppNodo(etiqueta,clase,texto){
  const n=document.createElement(etiqueta);
  if(clase)n.className=clase;
  if(texto!==undefined)n.textContent=texto;
  return n;
}

function ppAviso(etiqueta,clase,marca,texto){
  const n=ppNodo(etiqueta,(etiqueta==='li'?'':'pp-aviso ')+clase);
  if(marca)n.appendChild(ppNodo('span','pp-marca',marca));
  // El espacio va escrito, no solo como margen: quien oye la pantalla o
  // copia el texto no ve márgenes.
  n.appendChild(document.createTextNode((marca?' ':'')+texto));
  return n;
}

function ppBoton(texto,sub,alTocar){
  const b=ppNodo('button','pp-op');
  b.type='button';
  b.setAttribute('aria-pressed','false');
  b.appendChild(document.createTextNode(texto));
  if(sub)b.appendChild(ppNodo('small','',sub));
  b.onclick=alTocar;
  return b;
}

function ppSueltaBotones(caja){
  if(!caja)return;
  Array.prototype.forEach.call(caja.querySelectorAll('.pp-op'),function(b){b.setAttribute('aria-pressed','false');});
}

function ppCuantas(mapa){return Object.keys(mapa).length;}
function ppCuenta(id,mapa,total,que){
  const c=ppEl(id);
  if(c)c.textContent='Llevas '+ppCuantas(mapa)+' de '+total+' '+que+'.';
}

// ---------- Panel 1: ¿publicidad, propaganda o solo informa? ----------
function ppPintaMensaje(){
  const d=ppDatos(),caja=ppEl('lab-display');
  if(!d||!caja)return;
  const m=d.mensajes[ppMen];
  ppVacia(caja);
  caja.appendChild(ppNodo('div','lab-asp-title','Mensaje '+(ppMen+1)+' de '+d.mensajes.length));
  caja.appendChild(ppNodo('div','pp-caso',m.txt));
  caja.appendChild(ppNodo('div','pp-firma','Ejemplo nuestro: mensaje inventado para esta misión.'));
  ppSueltaBotones(ppEl('pp-clases'));
  ppVacia(ppEl('pp-res1'));
  ppCuenta('pp-cuenta1',ppMenResueltos,d.mensajes.length,'mensajes resueltos');
}

function ppEligeClase(id,boton){
  const d=ppDatos(),res=ppEl('pp-res1');
  if(!d||!res)return;
  ppSuena();
  ppSueltaBotones(ppEl('pp-clases'));
  boton.setAttribute('aria-pressed','true');
  const m=d.mensajes[ppMen];
  const elegida=d.clases.find(function(c){return c.id===id;});
  ppVacia(res);
  if(id===m.es){
    ppMenResueltos[ppMen]=true;
    res.appendChild(ppAviso('div','pp-si','✓','Así es: '+elegida.nombre.toLowerCase()+'. '+m.porque));
  }else{
    res.appendChild(ppAviso('div','pp-no','✗','No es eso. '+d.pistaClase+' Prueba otra vez.'));
  }
  ppCuenta('pp-cuenta1',ppMenResueltos,d.mensajes.length,'mensajes resueltos');
}

function ppOtroMensaje(){
  const d=ppDatos();
  if(!d)return;
  ppSuena();
  ppMen=(ppMen+1)%d.mensajes.length;
  ppPintaMensaje();
}

// ---------- Panel 2: encuentra los recursos ----------
function ppRecurso(id){
  const d=ppDatos();
  return d.recursos.find(function(r){return r.id===id;});
}

function ppPintaPide(){
  const d=ppDatos(),pide=ppEl('pp-pide');
  if(!d||!pide)return;
  const a=d.anuncios[ppAn];
  if(ppPaso>=a.pide.length){
    pide.textContent='Ya encontraste todos los recursos de este anuncio.';
    return;
  }
  pide.textContent='('+(ppPaso+1)+' de '+a.pide.length+') '+ppRecurso(a.pide[ppPaso]).pide;
}

function ppPintaAnuncio(){
  const d=ppDatos(),caja=ppEl('pp-partes');
  if(!d||!caja)return;
  const a=d.anuncios[ppAn];
  ppPaso=0;
  const t=ppEl('pp-anuncio-titulo');
  if(t)t.textContent=a.titulo+' ('+(ppAn+1)+' de '+d.anuncios.length+')';
  const nota=ppEl('pp-anuncio-nota');
  if(nota)nota.textContent=a.nota;
  ppVacia(caja);
  a.partes.forEach(function(parte,i){
    const b=ppBoton(parte.txt,'',function(){ppTocaParte(i,b);});
    b.classList.add('pp-parte');
    caja.appendChild(b);
  });
  ppVacia(ppEl('pp-res2'));
  ppPintaPide();
  ppCuenta('pp-cuenta2',ppAnResueltos,d.anuncios.length,'anuncios completos');
}

function ppTocaParte(i,boton){
  const d=ppDatos(),res=ppEl('pp-res2');
  if(!d||!res)return;
  ppSuena();
  const a=d.anuncios[ppAn];
  ppVacia(res);
  if(ppPaso>=a.pide.length){
    res.appendChild(ppAviso('div','pp-si','✓','Este anuncio ya está completo. Toca «Otro anuncio» para seguir.'));
    return;
  }
  const buscado=ppRecurso(a.pide[ppPaso]);
  if(a.partes[i].es===buscado.id){
    // La pieza encontrada queda marcada con su nombre, en palabras: el
    // color del botón solo acompaña.
    boton.setAttribute('aria-pressed','true');
    if(!boton.querySelector('small'))boton.appendChild(ppNodo('small','','✓ '+buscado.nombre));
    ppPaso++;
    if(ppPaso>=a.pide.length){
      ppAnResueltos[ppAn]=true;
      res.appendChild(ppAviso('div','pp-si','✓','Así es. Encontraste los '+a.pide.length+' recursos de este anuncio.'));
    }else{
      res.appendChild(ppAviso('div','pp-si','✓','Así es: eso es '+buscado.nombre+'. Sigue con el siguiente.'));
    }
    ppPintaPide();
    ppCuenta('pp-cuenta2',ppAnResueltos,d.anuncios.length,'anuncios completos');
  }else{
    res.appendChild(ppAviso('div','pp-no','✗','Esa pieza no es. '+buscado.pista+' Prueba otra vez.'));
  }
}

function ppOtroAnuncio(){
  const d=ppDatos();
  if(!d)return;
  ppSuena();
  ppAn=(ppAn+1)%d.anuncios.length;
  ppPintaAnuncio();
}

// ---------- Panel 3: detecta el estereotipo ----------
function ppPintaEstereotipo(){
  const d=ppDatos(),caja=ppEl('pp-estereo');
  if(!d||!caja)return;
  const e=d.estereotipos[ppEst];
  ppVacia(caja);
  caja.appendChild(ppNodo('div','lab-asp-title','Caso '+(ppEst+1)+' de '+d.estereotipos.length));
  caja.appendChild(ppNodo('div','pp-caso',e.txt));
  caja.appendChild(ppNodo('div','pp-firma','Ejemplo nuestro: anuncio inventado para esta misión.'));
  ppSueltaBotones(ppEl('pp-tipos'));
  ppVacia(ppEl('pp-res3'));
  ppVacia(ppEl('pp-res3b'));
  ppVacia(ppEl('pp-res3c'));
  ppVacia(ppEl('pp-versiones'));
  const paso=ppEl('pp-reescribe');
  if(paso)paso.hidden=true;
  const propia=ppEl('pp-e-propia');
  if(propia)propia.value='';
  ppCuenta('pp-cuenta3',ppEstResueltos,d.estereotipos.length,'casos resueltos');
}

function ppEligeTipo(id,boton){
  const d=ppDatos(),res=ppEl('pp-res3');
  if(!d||!res)return;
  ppSuena();
  ppSueltaBotones(ppEl('pp-tipos'));
  boton.setAttribute('aria-pressed','true');
  const e=d.estereotipos[ppEst];
  ppVacia(res);
  if(id!==e.tipo){
    res.appendChild(ppAviso('div','pp-no','✗','No es eso. '+d.pistaTipo+' Prueba otra vez.'));
    return;
  }
  res.appendChild(ppAviso('div','pp-si','✓','Así es. '+e.porque));
  if(!e.versiones.length){
    ppEstResueltos[ppEst]=true;
    ppCuenta('pp-cuenta3',ppEstResueltos,d.estereotipos.length,'casos resueltos');
    return;
  }
  const paso=ppEl('pp-reescribe'),caja=ppEl('pp-versiones');
  if(!paso||!caja)return;
  paso.hidden=false;
  ppVacia(caja);
  e.versiones.forEach(function(v){
    const b=ppBoton(v.txt,'',function(){ppEligeVersion(v,b);});
    caja.appendChild(b);
  });
}

function ppEligeVersion(version,boton){
  const d=ppDatos(),res=ppEl('pp-res3b');
  if(!d||!res)return;
  ppSuena();
  ppSueltaBotones(ppEl('pp-versiones'));
  boton.setAttribute('aria-pressed','true');
  ppVacia(res);
  if(version.ok){
    ppEstResueltos[ppEst]=true;
    res.appendChild(ppAviso('div','pp-si','✓','Esa es: anuncia lo mismo y no rebaja ni deja fuera a nadie.'));
  }else{
    res.appendChild(ppAviso('div','pp-no','✗','Esa todavía no. '+d.pistaVersion+' Prueba otra vez.'));
  }
  ppCuenta('pp-cuenta3',ppEstResueltos,d.estereotipos.length,'casos resueltos');
}

function ppValor(id){const c=ppEl(id);return c?String(c.value||'').trim():'';}
function ppPalabras(texto){return texto.split(/\s+/).filter(function(p){return /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]/.test(p);}).length;}
function ppNPalabras(n){return n+(n===1?' palabra':' palabras');}

function ppRevisaVersion(){
  const d=ppDatos(),res=ppEl('pp-res3c');
  if(!d||!res)return;
  ppSuena();
  ppVacia(res);
  const texto=ppValor('pp-e-propia');
  if(!texto){
    res.appendChild(ppAviso('div','pp-falta','','Todavía no hay nada escrito. Escribe tu versión y vuelve a tocar «Revisar mi versión».'));
    return;
  }
  const e=d.estereotipos[ppEst];
  const bajo=texto.toLowerCase();
  const quedan=e.vigila.filter(function(v){return bajo.indexOf(v.toLowerCase())>=0;});
  if(quedan.length){
    res.appendChild(ppAviso('div','pp-falta','','Tu versión tiene '+ppNPalabras(ppPalabras(texto))+' y todavía dice «'+quedan.join('» y «')+'». Prueba a anunciar lo mismo sin esas palabras.'));
  }else{
    res.appendChild(ppAviso('div','pp-si','✓','Tu versión tiene '+ppNPalabras(ppPalabras(texto))+' y ya no usa las palabras que señalamos.'));
  }
  res.appendChild(ppNodo('div','pp-nota','Esto no es una nota. El revisor solo busca esas palabras y cuenta: no sabe si tu versión respeta a todos. Léesela a un compañero y pregúntale si alguien queda fuera o rebajado.'));
}

function ppOtroCaso(){
  const d=ppDatos();
  if(!d)return;
  ppSuena();
  ppEst=(ppEst+1)%d.estereotipos.length;
  ppPintaEstereotipo();
}

// ---------- Panel 4: pregúntale al mensaje ----------
function ppPintaPregunta(){
  const d=ppDatos(),caja=ppEl('pp-preg-mensaje'),ops=ppEl('pp-preg-ops');
  if(!d||!caja||!ops)return;
  const p=d.preguntas[ppPre];
  ppVacia(caja);
  caja.appendChild(ppNodo('div','lab-asp-title','Mensaje '+(ppPre+1)+' de '+d.preguntas.length));
  caja.appendChild(ppNodo('div','pp-caso',p.mensaje));
  caja.appendChild(ppNodo('div','pp-firma','Ejemplo nuestro: mensaje inventado para esta misión.'));
  const t=ppEl('pp-preg-titulo');
  if(t)t.textContent='🔎 '+p.pregunta;
  ppVacia(ops);
  p.opciones.forEach(function(o){
    const b=ppBoton(o.txt,'',function(){ppEligeRespuesta(o,b);});
    ops.appendChild(b);
  });
  ppVacia(ppEl('pp-res4'));
  ppCuenta('pp-cuenta4',ppPreResueltas,d.preguntas.length,'mensajes resueltos');
}

function ppEligeRespuesta(opcion,boton){
  const d=ppDatos(),res=ppEl('pp-res4');
  if(!d||!res)return;
  ppSuena();
  ppSueltaBotones(ppEl('pp-preg-ops'));
  boton.setAttribute('aria-pressed','true');
  const p=d.preguntas[ppPre];
  ppVacia(res);
  if(opcion.ok){
    ppPreResueltas[ppPre]=true;
    res.appendChild(ppAviso('div','pp-si','✓','Así es. '+p.porque));
  }else{
    res.appendChild(ppAviso('div','pp-no','✗','No es eso. '+p.pista+' Prueba otra vez.'));
  }
  ppCuenta('pp-cuenta4',ppPreResueltas,d.preguntas.length,'mensajes resueltos');
}

function ppOtraPregunta(){
  const d=ppDatos();
  if(!d)return;
  ppSuena();
  ppPre=(ppPre+1)%d.preguntas.length;
  ppPintaPregunta();
}

// ---------- Panel 5: tu campaña ética ----------
function ppLista(idLista,puntos){
  const lista=ppEl(idLista);
  if(!lista)return;
  ppVacia(lista);
  puntos.forEach(function(texto,i){
    const li=document.createElement('li');
    // La casilla va DENTRO de su etiqueta: así el renglón entero se toca
    // (44 px) y no hace falta atinarle al cuadrito de 24.
    const etiqueta=document.createElement('label');
    const caja=document.createElement('input');
    caja.type='checkbox';
    caja.id=idLista+'-'+i;
    etiqueta.appendChild(caja);
    etiqueta.appendChild(ppNodo('span','',texto));
    li.appendChild(etiqueta);
    lista.appendChild(li);
  });
}

function ppTipoPlan(){
  const d=ppDatos();
  return d.plan.tipos.find(function(t){return t.id===ppPlanTipo;});
}
function ppFormatoPlan(){
  const d=ppDatos();
  return d.plan.formatos.find(function(f){return f.id===ppPlanFormato;});
}

function ppMarca(idCaja,atributo,valor){
  const caja=ppEl(idCaja);
  if(caja)Array.prototype.forEach.call(caja.querySelectorAll('.pp-op'),function(b){b.setAttribute('aria-pressed',b.getAttribute(atributo)===valor?'true':'false');});
}

function ppPintaPlan(){
  const d=ppDatos();
  if(!d)return;
  const pide=ppEl('pp-p-pide');
  if(pide)pide.textContent=ppTipoPlan().pide;
  const pideTexto=ppEl('pp-p-pide-texto');
  if(pideTexto)pideTexto.textContent=ppFormatoPlan().pide;
  ppMarca('pp-plan-tipo','data-tipo',ppPlanTipo);
  ppMarca('pp-plan-formato','data-formato',ppPlanFormato);
  ppVacia(ppEl('pp-revision'));
  ppVacia(ppEl('pp-hoja-plan'));
}

function ppEligeTipoPlan(id){ppSuena();ppPlanTipo=id;ppPintaPlan();}
function ppEligeFormato(id){ppSuena();ppPlanFormato=id;ppPintaPlan();}

function ppNormasElegidas(){
  const lista=ppEl('pp-plan-normas'),out=[];
  if(!lista)return out;
  Array.prototype.forEach.call(lista.querySelectorAll('input[type=checkbox]'),function(c){
    if(c.checked&&c.parentNode)out.push(c.parentNode.textContent);
  });
  return out;
}

function ppFaltantes(){
  const faltan=[];
  if(!ppValor('pp-p-que'))faltan.push(ppPlanTipo==='causa'?'qué quieres que cambie':'qué vas a anunciar');
  if(!ppValor('pp-p-publico'))faltan.push('a quién le hablas');
  if(!ppValor('pp-p-accion'))faltan.push('qué quieres que haga esa gente');
  if(!ppValor('pp-p-eslogan'))faltan.push('tu eslogan');
  if(!ppValor('pp-p-texto'))faltan.push('el texto de tu '+(ppPlanFormato==='afiche'?'afiche':ppPlanFormato==='cuna'?'cuña':'guion'));
  if(!ppValor('pp-p-firma'))faltan.push('quién firma');
  return faltan;
}

function ppRevisaPlan(){
  const d=ppDatos(),res=ppEl('pp-revision');
  if(!d||!res)return;
  ppSuena();
  ppVacia(res);
  const lista=ppNodo('ul','pp-res');
  const eslogan=ppValor('pp-p-eslogan'),texto=ppValor('pp-p-texto');
  const formato=ppFormatoPlan(),normas=ppNormasElegidas();
  if(eslogan){
    const n=ppPalabras(eslogan);
    if(n<=d.plan.palabrasEslogan)lista.appendChild(ppAviso('li','pp-si','✓','Tu eslogan tiene '+ppNPalabras(n)+': es corto.'));
    else lista.appendChild(ppAviso('li','pp-falta','','Tu eslogan tiene '+ppNPalabras(n)+'. Los que se recuerdan suelen tener '+d.plan.palabrasEslogan+' o menos: prueba a recortarlo.'));
  }
  if(texto){
    const n=ppPalabras(texto);
    if(formato.tope&&n>formato.tope)lista.appendChild(ppAviso('li','pp-falta','','Tu texto tiene '+ppNPalabras(n)+'. '+formato.aviso));
    else lista.appendChild(ppAviso('li','pp-si','✓','Tu texto tiene '+ppNPalabras(n)+'. '+formato.aviso));
  }
  if(normas.length>=3)lista.appendChild(ppAviso('li','pp-si','✓','Marcaste '+normas.length+' normas éticas.'));
  else lista.appendChild(ppAviso('li','pp-falta','','Llevas '+normas.length+(normas.length===1?' norma marcada':' normas marcadas')+'. Escoge al menos tres.'));
  const faltan=ppFaltantes();
  if(faltan.length)lista.appendChild(ppAviso('li','pp-falta','','Falta escribir: '+faltan.join(', ')+'.'));
  res.appendChild(lista);
  res.appendChild(ppNodo('div','pp-nota','Esto no es una nota. El revisor solo cuenta palabras y normas: no sabe si tu campaña dice la verdad, si convence ni si respeta a todos. Eso lo revisas tú con la lista de abajo, lo prueban tus compañeros y lo valora tu docente.'));
}

function ppFila(hoja,rotulo,texto){
  const f=ppNodo('div','pp-fila');
  f.appendChild(ppNodo('strong','',rotulo+' '));
  f.appendChild(document.createTextNode(texto));
  hoja.appendChild(f);
}

function ppArmaPlan(){
  const d=ppDatos(),caja=ppEl('pp-hoja-plan');
  if(!d||!caja)return;
  ppSuena();
  ppVacia(caja);
  const faltan=ppFaltantes(),normas=ppNormasElegidas();
  if(normas.length<3)faltan.push('al menos tres normas');
  if(faltan.length){
    caja.appendChild(ppAviso('div','pp-falta','','Para armar el plan falta: '+faltan.join(', ')+'.'));
    return;
  }
  const tipo=ppTipoPlan(),formato=ppFormatoPlan();
  const hoja=ppNodo('div','pp-hoja');
  hoja.appendChild(ppNodo('h4','','Plan de mi campaña'));
  ppFila(hoja,'Clase de campaña:',tipo.nombre+'.');
  ppFila(hoja,ppPlanTipo==='causa'?'Lo que quiero que cambie:':'Lo que anuncio:',ppValor('pp-p-que'));
  ppFila(hoja,'Le hablo a:',ppValor('pp-p-publico'));
  ppFila(hoja,'Quiero que:',ppValor('pp-p-accion'));
  ppFila(hoja,'Eslogan:',ppValor('pp-p-eslogan'));
  ppFila(hoja,'Formato:',formato.nombre+'.');
  ppFila(hoja,'Texto:','');
  // El texto se copia renglón por renglón, como lo escribió.
  const texto=ppNodo('div','pp-texto-plan');
  ppValor('pp-p-texto').split('\n').forEach(function(r){if(r.trim())texto.appendChild(ppNodo('div','',r.trim()));});
  hoja.appendChild(texto);
  ppFila(hoja,'Firma:',ppValor('pp-p-firma'));
  ppFila(hoja,'Normas que cumplo:','');
  const ul=document.createElement('ul');
  normas.forEach(function(n){ul.appendChild(ppNodo('li','',n));});
  hoja.appendChild(ul);
  ppFila(hoja,'Pasos:','');
  const pasos=document.createElement('ol');
  d.plan.pasos.forEach(function(p){pasos.appendChild(ppNodo('li','',p));});
  hoja.appendChild(pasos);
  ppFila(hoja,'Materiales:',d.plan.materiales);
  caja.appendChild(hoja);
  caja.appendChild(ppNodo('div','pp-nota','Cópialo en tu cuaderno y revísalo con la lista de abajo: aquí no se guarda.'));
}

function ppArma(){
  const d=ppDatos();
  if(!d)return;
  const clases=ppEl('pp-clases');
  if(clases){
    ppVacia(clases);
    d.clases.forEach(function(c){
      const b=ppBoton(c.nombre,c.breve,function(){ppEligeClase(c.id,b);});
      clases.appendChild(b);
    });
  }
  const tipos=ppEl('pp-tipos');
  if(tipos){
    ppVacia(tipos);
    d.tipos.forEach(function(t){
      const b=ppBoton(t.nombre,t.breve,function(){ppEligeTipo(t.id,b);});
      tipos.appendChild(b);
    });
  }
  const planTipo=ppEl('pp-plan-tipo');
  if(planTipo){
    ppVacia(planTipo);
    d.plan.tipos.forEach(function(t){
      const b=ppBoton(t.nombre,t.breve,function(){ppEligeTipoPlan(t.id);});
      b.setAttribute('data-tipo',t.id);
      planTipo.appendChild(b);
    });
  }
  const planFormato=ppEl('pp-plan-formato');
  if(planFormato){
    ppVacia(planFormato);
    d.plan.formatos.forEach(function(f){
      const b=ppBoton(f.nombre,f.breve,function(){ppEligeFormato(f.id);});
      b.setAttribute('data-formato',f.id);
      planFormato.appendChild(b);
    });
  }
  const materiales=ppEl('pp-p-materiales');
  if(materiales)materiales.textContent=d.plan.materiales;
  ppLista('pp-plan-normas',d.plan.normas);
  ppLista('pp-lista-plan',d.plan.lista);
}

// ===================== LA DEFINICIÓN QUE VIENE DEL VOCABULARIO DE IA =====================
/* La tarjeta de Inteligencia Artificial no repite la definición de
   falsificación profunda: la toma de js/data/ia-conceptos.js. Si ese
   archivo no cargó, la tarjeta se queda con el renglón que trae escrito
   y la misión sigue sirviendo. */
function ppPintaIA(){
  if(typeof IA_CONCEPTOS==='undefined'||!IA_CONCEPTOS)return;
  [['pp-deepfake','deepfake'],['pp-verificar','verificar']].forEach(function(par){
    const caja=ppEl(par[0]);
    const c=IA_CONCEPTOS.find(function(x){return x.clave===par[1];});
    if(!caja||!c)return;
    ppVacia(caja);
    caja.appendChild(ppNodo('strong','',c.emoji+' '+c.palabra+'. '));
    caja.appendChild(document.createTextNode(c.definicion));
  });
}
ppPintaIA();

// ===================== DÓNDE SE ESTUDIA LO QUE FALLÓ =====================
/* El motor califica y pinta; aquí solo se vuelve a mirar lo que quedó en
   pantalla para decirle a quien estudia en qué tarjeta de la guía está
   cada pregunta que falló. No se cambia ni un punto, y el panel no
   repite la respuesta: dice dónde ir a leerla. */
function ppFallosDeLaPrueba(){
  const d=window._evalPrintData;
  if(!d)return null;
  const fallos=[];
  d.cp.forEach(function(it,i){const c=document.querySelector('[data-cp="'+i+'"]');if(!c||!c.classList.contains('eval-input-ok'))fallos.push({n:i+1,it:it,texto:it.q});});
  d.tf.forEach(function(it,i){const m=document.querySelector('input[name="tf'+i+'"]:checked');if(!(m&&(m.value==='true')===it.a))fallos.push({n:i+6,it:it,texto:it.q});});
  d.mc.forEach(function(it,i){const m=document.querySelector('input[name="mc'+i+'"]:checked');if(!(m&&Number(m.value)===it.a))fallos.push({n:i+11,it:it,texto:it.q});});
  d.pr.terms.forEach(function(it,i){const s=document.querySelector('[data-pr="'+i+'"]');if(!s||!s.classList.contains('eval-input-ok'))fallos.push({n:i+16,it:it,texto:it.term});});
  return fallos;
}

/* El título de una tarjeta de la guía, sin su emoji. */
function ppTituloLimpio(h){return String(h.textContent||'').replace(/^[^A-Za-zÁÉÍÓÚáéíóú¿«]+/,'').trim();}
function ppTarjeta(titulo){
  const todas=document.querySelectorAll('#s-aprende .card h2, #s-estructura .card h2');
  return Array.prototype.find.call(todas,function(h){return ppTituloLimpio(h)===titulo;})||null;
}
function ppIrAGuia(titulo){
  const h=ppTarjeta(titulo);
  if(!h)return;
  const pestana=h.closest('.sec');
  if(pestana&&typeof go==='function')go(pestana.id);
  setTimeout(function(){
    h.setAttribute('tabindex','-1');
    h.scrollIntoView({block:'start'});
    h.focus({preventScroll:true});
  },250);
}

function ppPintaDonde(){
  const panel=ppEl('pp-donde');
  if(!panel)return;
  const fallos=ppFallosDeLaPrueba();
  ppVacia(panel);
  if(!fallos){panel.hidden=true;return;}
  panel.hidden=false;
  panel.appendChild(ppNodo('h3','pp-donde-t','📖 Dónde se estudia lo que falló'));
  if(!fallos.length){
    panel.appendChild(ppAviso('div','pp-si','✓','No fallaste ninguna en esta forma. Hay más formas: genera otra y comprueba que no fue suerte.'));
    return;
  }
  panel.appendChild(ppNodo('p','pp-nota','Fallaste '+fallos.length+(fallos.length===1?' pregunta.':' preguntas.')+' Aquí dice en qué tarjeta de la guía se estudia cada una.'));
  fallos.forEach(function(f){
    const fila=ppNodo('div','pp-donde-fila');
    fila.appendChild(ppAviso('div','pp-no pp-fallo','✗','Pregunta '+f.n+'. '+String(f.texto).replace(/_{2,}/,'________')));
    const sitios=String(f.it.estudia||f.it.fuente||'').split(' · ').filter(Boolean);
    let primera='';
    sitios.forEach(function(sitio){
      const guia=/^Guía \(Aprende\): (.+)$/.exec(sitio);
      if(guia){
        if(!primera)primera=guia[1];
        fila.appendChild(ppNodo('p','pp-donde-sitio','Se estudia en la guía, tarjeta «'+guia[1]+'».'));
      }else{
        fila.appendChild(ppNodo('p','pp-donde-sitio','Se practica en: '+sitio.replace(/^Actividad /,'')+'.'));
      }
    });
    if(primera&&ppTarjeta(primera)){
      const b=ppNodo('button','btn btn-pri pp-estudiar','📖 Ir a estudiarlo');
      b.type='button';
      b.onclick=function(){ppIrAGuia(primera);};
      fila.appendChild(b);
    }
    panel.appendChild(fila);
  });
  panel.appendChild(ppNodo('p','pp-nota','Estudia lo marcado y genera otra forma.'));
}

/* Se envuelven dos funciones del motor, sin tocarlo: calificar (para
   pintar el panel) y generar una forma nueva (para quitarlo, porque ya
   no habla de lo que está en pantalla). */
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
  despues('gradeEval',ppPintaDonde);
  despues('genEval',function(){const p=ppEl('pp-donde');if(p){ppVacia(p);p.hidden=true;}});
})();

MotorMisiones.registrarLaboratorio(function(){
  ppArma();
  ppPintaMensaje();
  ppPintaAnuncio();
  ppPintaEstereotipo();
  ppPintaPregunta();
  ppPintaPlan();
});
