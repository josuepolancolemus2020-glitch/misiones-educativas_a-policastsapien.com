/* ============================================================
   M.E.T.A.S · Misión Figuras retóricas en la poesía · lo que es solo suyo
   ------------------------------------------------------------
   Lo común a todas las misiones está en js/motor-mision.js y lo que
   esta misión dice y pregunta está en js/contenido.js. Aquí queda el
   código que es de esta misión y de ninguna otra:

   · su laboratorio, «el taller de versos».

   Tiene tres paneles, y van de leer a escribir.

   En el primero («Caza la figura») el alumno elige unos versos, marca
   todas las figuras que cree que tienen y comprueba. Un verso puede
   tener varias, y por eso se marcan con botones que se quedan
   pulsados, no con una sola respuesta. De cada una que acierta, el
   taller le dice en qué palabras está y qué da a entender.

   Por qué a la que no coincide le dice «no la marcamos» y no «está
   mal»: en un verso caben más lecturas de las que trae una lista, y en
   el repositorio no hay un manual de retórica con qué acreditar que una
   figura NO está. Lo honrado es decir qué anotamos nosotros y mandar la
   duda a la clase.

   En el segundo («Arma tu verso») elige un tema y una figura, y arma
   el verso con piezas. El mismo tema con otra figura da otro verso: es
   la manera de ver, sin teoría, en qué se diferencia un símil de una
   metáfora.

   En el tercero («Tu poema») escribe el suyo. El revisor NO califica:
   una máquina no ve una metáfora ni sabe si un poema es bueno. Solo
   señala las marcas que se pueden contar (cuántos versos, una palabra
   de enlace, una onomatopeya, dos versos que empiezan igual, una
   pregunta, una letra que se repite) y lo dice así. Lo demás lo revisa
   el alumno con su lista, y lo valora su docente.

   Lo que el alumno escribe no se guarda ni se envía: vive en la caja
   mientras la página está abierta. Por eso no hay ninguna llave nueva
   de localStorage, y por eso la pantalla le pide copiarlo en el
   cuaderno.

   No es un juego de aciertos: no da XP ni lo quita. Todo se hace
   tocando, sin arrastrar. Y nada se dice solo con color: cada aviso
   lleva su marca (✓ o ✗) y sus palabras.

   Los datos (las figuras, los versos con su autor y lo que anotamos de
   cada uno, los temas, las piezas y las marcas del revisor) están en
   contenido.js, en `tallerVersos`.
   ============================================================ */

// ===================== LABORATORIO: EL TALLER DE VERSOS =====================
let tvVerso=null;
const tvMarcadas={};
const tvResueltos={};
let tvTema=null;
let tvMolde=null;
let tvPieza=-1;

function tvDatos(){return typeof tallerVersos!=='undefined'&&tallerVersos?tallerVersos:null;}
function tvVersoDe(id){const d=tvDatos();return (d?d.versos:[]).find(function(v){return v.id===id;})||null;}
function tvFiguraDe(id){const d=tvDatos();return (d?d.figuras:[]).find(function(f){return f.id===id;})||null;}
function tvMoldeDe(id){const d=tvDatos();return (d?d.moldes:[]).find(function(m){return m.figura===id;})||null;}
function tvTemaDe(id){const d=tvDatos();return (d?d.temas:[]).find(function(t){return t.id===id;})||null;}
function tvSuena(){if(typeof sfx==='function')sfx('click');}

function tvBoton(texto,sub,alTocar){
  const b=document.createElement('button');
  b.type='button';
  b.className='tv-op';
  b.setAttribute('aria-pressed','false');
  b.appendChild(document.createTextNode(texto));
  if(sub){const s=document.createElement('small');s.textContent=sub;b.appendChild(s);}
  b.onclick=alTocar;
  return b;
}

/* Todo aviso se arma con nodos y textContent, nunca pegando texto en
   innerHTML: en el tercer panel el texto lo escribe el alumno, y lo que
   escribe se muestra tal cual, no se interpreta. */
function tvAviso(etiqueta,clase,marca,texto){
  const n=document.createElement(etiqueta);
  n.className=(etiqueta==='li'?'':'tv-aviso ')+clase;
  if(marca){const m=document.createElement('span');m.className='tv-marca';m.textContent=marca;n.appendChild(m);}
  // El espacio va escrito, no solo como margen: quien oye la pantalla o
  // copia el texto no ve márgenes.
  n.appendChild(document.createTextNode((marca?' ':'')+texto.replace(/^ +/,'')));
  return n;
}

function tvVacia(caja){while(caja.firstChild)caja.removeChild(caja.firstChild);}

function tvMensaje(caja,titulo,texto){
  tvVacia(caja);
  const t=document.createElement('div');t.className='lab-asp-title';t.textContent=titulo;
  const i=document.createElement('div');i.className='lab-asp-info';i.textContent=texto;
  caja.appendChild(t);caja.appendChild(i);
}

/* Los botones se pintan desde los datos: un verso o un tema nuevo se
   escribe en contenido.js y aparece solo. */
function tvArma(){
  const d=tvDatos();
  if(!d)return;
  const cajaV=document.getElementById('tv-versos');
  if(cajaV){
    tvVacia(cajaV);
    d.versos.forEach(function(v){
      const b=tvBoton(v.corto,'',function(){tvEligeVerso(v.id);});
      b.dataset.verso=v.id;
      cajaV.appendChild(b);
    });
  }
  const cajaF=document.getElementById('tv-figuras');
  if(cajaF){
    tvVacia(cajaF);
    d.figuras.forEach(function(f){
      const b=tvBoton(f.nombre,f.breve,function(){tvMarcaFigura(f.id);});
      b.dataset.figura=f.id;
      cajaF.appendChild(b);
    });
  }
  const cajaT=document.getElementById('tv-temas');
  if(cajaT){
    tvVacia(cajaT);
    d.temas.forEach(function(t){
      const b=tvBoton(t.txt,'',function(){tvEligeTema(t.id);});
      b.dataset.tema=t.id;
      cajaT.appendChild(b);
    });
  }
  const cajaM=document.getElementById('tv-moldes');
  if(cajaM){
    tvVacia(cajaM);
    d.moldes.forEach(function(m){
      const f=tvFiguraDe(m.figura);
      const b=tvBoton(f?f.nombre:m.figura,'',function(){tvEligeMolde(m.figura);});
      b.dataset.molde=m.figura;
      cajaM.appendChild(b);
    });
  }
  const lista=document.getElementById('tv-lista');
  if(lista){
    tvVacia(lista);
    d.lista.forEach(function(txt){
      const li=document.createElement('li');
      const lab=document.createElement('label');
      const c=document.createElement('input');c.type='checkbox';
      const s=document.createElement('span');s.textContent=txt;
      lab.appendChild(c);lab.appendChild(s);li.appendChild(lab);lista.appendChild(li);
    });
  }
}

/* ── Primer panel: caza la figura ── */
function tvPintaMarcas(){
  document.querySelectorAll('[data-verso]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.verso===tvVerso?'true':'false');});
  document.querySelectorAll('[data-figura]').forEach(function(b){b.setAttribute('aria-pressed',tvMarcadas[b.dataset.figura]?'true':'false');});
}

function tvQuitaMarcas(){Object.keys(tvMarcadas).forEach(function(k){delete tvMarcadas[k];});}

function tvPintaVerso(){
  const caja=document.getElementById('lab-display');
  const d=tvDatos();
  if(!caja||!d)return;
  const v=tvVersoDe(tvVerso);
  if(!v){
    tvMensaje(caja,'Caza la figura','Elige arriba unos versos. Después marca todas las figuras que les veas y toca «Comprobar».');
    return;
  }
  tvVacia(caja);
  const verso=document.createElement('div');
  verso.className='tv-verso';
  v.lineas.forEach(function(l){const s=document.createElement('span');s.textContent=l;verso.appendChild(s);});
  const firma=document.createElement('div');
  firma.className='tv-firma';
  firma.textContent=v.autor?(v.autor+', '+v.obra):'Ejemplo nuestro';
  const cuantas=Object.keys(v.figuras).length;
  const pista=document.createElement('div');
  pista.className='lab-asp-info';
  pista.textContent=cuantas===1?'En estos versos anotamos una figura. ¿Cuál es?':'En estos versos anotamos '+cuantas+' figuras. ¿Cuáles son?';
  caja.appendChild(verso);caja.appendChild(firma);caja.appendChild(pista);
}

function tvEligeVerso(id){
  tvVerso=id;
  tvQuitaMarcas();
  tvSuena();
  tvPintaMarcas();
  tvPintaVerso();
  const res=document.getElementById('tv-resultado');
  if(res)tvVacia(res);
}

function tvMarcaFigura(id){
  if(tvMarcadas[id])delete tvMarcadas[id];else tvMarcadas[id]=true;
  tvSuena();
  tvPintaMarcas();
}

function tvLimpia(){
  tvQuitaMarcas();
  tvSuena();
  tvPintaMarcas();
  const res=document.getElementById('tv-resultado');
  if(res)tvVacia(res);
}

function tvCuenta(){
  const d=tvDatos();
  const c=document.createElement('div');
  c.className='tv-cuenta';
  c.textContent='Versos en los que ya cazaste todas las figuras: '+Object.keys(tvResueltos).length+' de '+d.versos.length;
  return c;
}

function tvComprueba(){
  const res=document.getElementById('tv-resultado');
  const d=tvDatos();
  if(!res||!d)return;
  tvVacia(res);
  const v=tvVersoDe(tvVerso);
  if(!v){res.appendChild(tvAviso('div','tv-falta','','Primero elige unos versos.'));return;}
  const marcadas=d.figuras.filter(function(f){return tvMarcadas[f.id];});
  if(!marcadas.length){res.appendChild(tvAviso('div','tv-falta','','Marca al menos una figura y vuelve a comprobar.'));return;}
  tvSuena();
  const lista=document.createElement('ul');
  lista.className='tv-res';
  let halladas=0;
  marcadas.forEach(function(f){
    if(v.figuras[f.id]){
      halladas++;
      lista.appendChild(tvAviso('li','tv-si','✓ '+f.nombre+'.',' '+v.figuras[f.id]));
    }else{
      lista.appendChild(tvAviso('li','tv-no','✗ '+f.nombre+'.',' '+d.noMarcada));
    }
  });
  const faltan=Object.keys(v.figuras).length-halladas;
  if(faltan>0){
    lista.appendChild(tvAviso('li','tv-falta','',faltan===1?'Te falta una figura por encontrar en estos versos.':'Te faltan '+faltan+' figuras por encontrar en estos versos.'));
  }else{
    tvResueltos[v.id]=true;
    lista.appendChild(tvAviso('li','tv-si','✓','Encontraste todas las que anotamos en estos versos. Prueba con otros.'));
  }
  res.appendChild(lista);
  if(faltan>0){
    // Quien se atasca no se queda sin saber: puede pedir las que faltan.
    const ver=document.createElement('button');
    ver.type='button';
    ver.className='lab-btn';
    ver.style.minHeight='44px';
    ver.style.marginTop='0.6rem';
    ver.textContent='👁 Ver las que me faltan';
    ver.onclick=function(){tvMuestraFaltantes();};
    res.appendChild(ver);
  }
  res.appendChild(tvCuenta());
}

function tvMuestraFaltantes(){
  const res=document.getElementById('tv-resultado');
  const d=tvDatos();
  const v=tvVersoDe(tvVerso);
  if(!res||!d||!v)return;
  tvSuena();
  tvVacia(res);
  const lista=document.createElement('ul');
  lista.className='tv-res';
  d.figuras.forEach(function(f){
    if(!v.figuras[f.id])return;
    lista.appendChild(tvAviso('li',tvMarcadas[f.id]?'tv-si':'tv-falta',(tvMarcadas[f.id]?'✓ ':'')+f.nombre+'.',' '+v.figuras[f.id]));
  });
  res.appendChild(lista);
  const nota=document.createElement('div');
  nota.className='tv-nota';
  nota.textContent='Las que llevan ✓ las encontraste tú. Vuelve a leer los versos en voz alta y busca las otras con el dedo.';
  res.appendChild(nota);
}

/* ── Segundo panel: arma tu verso ── */
function tvPintaArmado(){
  document.querySelectorAll('[data-tema]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.tema===tvTema?'true':'false');});
  document.querySelectorAll('[data-molde]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.molde===tvMolde?'true':'false');});
  document.querySelectorAll('[data-pieza]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.pieza===tvPieza?'true':'false');});
  const caja=document.getElementById('tv-armado');
  if(!caja)return;
  const tema=tvTemaDe(tvTema);
  const molde=tvMoldeDe(tvMolde);
  if(!tema||!molde){
    tvMensaje(caja,'Arma tu verso',!tema&&!molde?'Elige un tema y una figura.':(!tema?'Ahora elige un tema.':'Ahora elige una figura.'));
    return;
  }
  if(tvPieza<0){
    tvMensaje(caja,tema.txt+'...','Elige abajo cómo sigue el verso.');
    return;
  }
  const pieza=molde.piezas[tema.id][tvPieza];
  const lineas=[];
  if(molde.segunda&&molde.segunda[tema.id]){
    // La anáfora necesita dos versos: el segundo repite el comienzo.
    lineas.push(tema.txt+molde.enlace+pieza+',');
    lineas.push(tema.txt.charAt(0).toLowerCase()+tema.txt.slice(1)+molde.enlace+molde.segunda[tema.id]+'.');
  }else{
    lineas.push(tema.txt+molde.enlace+pieza+'.');
  }
  tvVacia(caja);
  const verso=document.createElement('div');
  verso.className='tv-verso';
  lineas.forEach(function(l){const s=document.createElement('span');s.textContent=l;verso.appendChild(s);});
  caja.appendChild(verso);
  const f=tvFiguraDe(molde.figura);
  const salvo=molde.salvo&&molde.salvo[tema.id];
  if(salvo){
    caja.appendChild(tvAviso('div','tv-no','✗ Aquí no hay '+(f?f.nombre.toLowerCase():'figura')+'.',' '+salvo));
  }else{
    caja.appendChild(tvAviso('div','tv-si','✓ '+(f?f.nombre:'')+'.',' '+molde.explica));
  }
  const nota=document.createElement('div');
  nota.className='tv-nota';
  nota.textContent='Ahora cambia la figura sin cambiar el tema, y mira qué le pasa al verso. Los que te gusten, cópialos en tu cuaderno: te sirven para tu poema.';
  caja.appendChild(nota);
}

function tvArmaPiezas(){
  const caja=document.getElementById('tv-piezas');
  if(!caja)return;
  tvVacia(caja);
  const tema=tvTemaDe(tvTema);
  const molde=tvMoldeDe(tvMolde);
  if(!tema||!molde)return;
  const t=document.createElement('div');
  t.className='tv-paso-t';
  t.textContent='🧩 '+molde.pide;
  caja.appendChild(t);
  const ops=document.createElement('div');
  ops.className='tv-ops tv-ops-col';
  ops.setAttribute('role','group');
  ops.setAttribute('aria-label','Piezas para el verso');
  molde.piezas[tema.id].forEach(function(p,i){
    const b=tvBoton(tema.txt+molde.enlace+p,'',function(){tvEligePieza(i);});
    b.dataset.pieza=i;
    ops.appendChild(b);
  });
  caja.appendChild(ops);
}

function tvEligeTema(id){tvTema=id;tvPieza=-1;tvSuena();tvArmaPiezas();tvPintaArmado();}
function tvEligeMolde(id){tvMolde=id;tvPieza=-1;tvSuena();tvArmaPiezas();tvPintaArmado();}
function tvEligePieza(i){tvPieza=i;tvSuena();tvPintaArmado();}

/* ── Tercer panel: tu poema ── */
/* Para comparar se quitan las tildes y las mayúsculas: «Cómo» y «como»
   son la misma marca para el revisor. */
function tvLlano(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');}
function tvPalabras(s){return tvLlano(s).match(/[a-z]+/g)||[];}

// Palabras cortas que empiezan muchos versos sin que haya figura.
const TV_HUECAS=['los','las','les','del','una','uno','unos','unas','que','con','por','para','sin','sus','mis','tus','mas','como','cuando','pero','porque'];

function tvRevisa(){
  const res=document.getElementById('tv-revision');
  const caja=document.getElementById('tv-poema');
  const d=tvDatos();
  if(!res||!caja||!d)return;
  tvVacia(res);
  const versos=caja.value.split(/\n/).map(function(l){return l.trim();}).filter(function(l){return l.length>0;});
  if(!versos.length){
    res.appendChild(tvAviso('div','tv-falta','','Escribe primero tu poema en la caja, un verso en cada renglón.'));
    return;
  }
  tvSuena();
  const lista=document.createElement('ul');
  lista.className='tv-res';
  const minimo=d.revisor.minimo;
  if(versos.length>=minimo){
    lista.appendChild(tvAviso('li','tv-si','✓','Tu poema tiene '+versos.length+' versos.'));
  }else{
    lista.appendChild(tvAviso('li','tv-falta','',versos.length===1?'Tu poema tiene un verso: escribe al menos '+minimo+', cada uno en su renglón.':'Tu poema tiene '+versos.length+' versos: escribe al menos '+minimo+'.'));
  }
  const todo=' '+tvLlano(versos.join(' \n ')).replace(/[^a-z\n]+/g,' ')+' ';
  let marcas=0;
  const enlace=d.revisor.enlaces.find(function(e){return todo.indexOf(' '+tvLlano(e)+' ')>=0;});
  if(enlace){
    marcas++;
    lista.appendChild(tvAviso('li','tv-si','✓','Encontré «'+enlace+'»: puede haber un símil. Comprueba que relacione dos cosas que se parecen.'));
  }
  const onom=d.revisor.onomatopeyas.find(function(o){return todo.indexOf(' '+tvLlano(o)+' ')>=0;});
  if(onom){
    marcas++;
    lista.appendChild(tvAviso('li','tv-si','✓','Encontré «'+onom+'»: es una onomatopeya.'));
  }
  const primeras={};
  let repetida='';
  versos.forEach(function(v){
    const p=tvPalabras(v)[0];
    if(!p)return;
    primeras[p]=(primeras[p]||0)+1;
    if(primeras[p]===2&&!repetida)repetida=p;
  });
  if(repetida){
    marcas++;
    lista.appendChild(tvAviso('li','tv-si','✓','Dos versos empiezan con «'+repetida+'»: puede ser una anáfora.'));
  }
  if(/[¿?]/.test(caja.value)){
    marcas++;
    lista.appendChild(tvAviso('li','tv-si','✓','Hay una pregunta. Si no espera respuesta, es una pregunta retórica.'));
  }
  let alit=null;
  versos.forEach(function(v,i){
    if(alit)return;
    const cuenta={};
    tvPalabras(v).forEach(function(p){
      if(p.length<3||TV_HUECAS.indexOf(p)>=0||/^[aeiou]/.test(p))return;
      cuenta[p.charAt(0)]=(cuenta[p.charAt(0)]||0)+1;
    });
    Object.keys(cuenta).forEach(function(letra){if(!alit&&cuenta[letra]>=3)alit={verso:i+1,letra:letra};});
  });
  if(alit){
    marcas++;
    lista.appendChild(tvAviso('li','tv-si','✓','En el verso '+alit.verso+', varias palabras empiezan con «'+alit.letra+'»: puede ser una aliteración. Léelo en voz alta para oírla.'));
  }
  if(!marcas){
    lista.appendChild(tvAviso('li','tv-falta','','No encontré ninguna de las marcas que sé buscar. Eso no quiere decir que tu poema no tenga figuras.'));
  }
  res.appendChild(lista);
  const nota=document.createElement('div');
  nota.className='tv-nota';
  nota.textContent='Esto no es una nota. El revisor solo cuenta marcas que se ven a simple vista: no reconoce una metáfora, una personificación, una hipérbole, una antítesis ni una ironía, y no sabe si tu poema es bueno. Eso lo revisas tú con la lista de abajo, y lo valora tu docente.';
  res.appendChild(nota);
}

MotorMisiones.registrarLaboratorio(function(){
  tvArma();
  tvPintaVerso();
  tvPintaArmado();
});
