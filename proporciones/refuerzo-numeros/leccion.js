/* Refuerzo de biblioteca. Sin envíos ni calificaciones.
   registro.js guarda el avance local y permite descargar el trabajo. */
'use strict';
const actividades = {
  recta: [
    {q:'1. Mira la recta. ¿Cuál es mayor: −2 o 1?', opciones:['−2','1'], correcta:'1', bien:'1 está a la derecha de −2: 1 > −2.', ayuda:'Busca los dos números. El que está más a la derecha es el mayor.'},
    {q:'2. ¿Cuál es menor: −4 o −2?', opciones:['−4','−2'], correcta:'−4', bien:'−4 está a la izquierda de −2: −4 < −2.', ayuda:'Entre negativos también manda la posición en la recta. Busca el que está más a la izquierda.'},
    {q:'3. Elige el orden de menor a mayor.', opciones:['2 < 0 < −1','−1 < 0 < 2','0 < −1 < 2'], correcta:'−1 < 0 < 2', bien:'Lees la recta de izquierda a derecha: −1, 0, 2.', ayuda:'Empieza por el número que está más a la izquierda. El 0 es mayor que un negativo.'}
  ],
  fracciones: [
    {q:'1. Compara las áreas pintadas. ¿Cuál es mayor?', barras:['1/3','2/3'], opciones:['1/3','2/3','Son iguales'], correcta:'2/3', bien:'Dos partes de ese entero ocupan más que una: 2/3 > 1/3.', ayuda:'Los enteros tienen igual tamaño y cada uno tiene tres partes iguales. Cuenta las partes pintadas.'},
    {q:'2. ¿Cuál es menor?', barras:['1/2','1/4'], opciones:['1/2','1/4','Son iguales'], correcta:'1/4', bien:'Un cuarto es menor que una mitad: 1/4 < 1/2.', ayuda:'No compares solo el 2 y el 4. Mira cuánta superficie ocupa cada parte.'},
    {q:'3. ¿Qué relación hay entre estas fracciones?', barras:['2/4','1/2'], opciones:['2/4 < 1/2','2/4 = 1/2','2/4 > 1/2'], correcta:'2/4 = 1/2', bien:'Ocupan la misma superficie: son dos escrituras de la mitad.', ayuda:'Los rectángulos completos son iguales. Compara la superficie pintada, no la cantidad de divisiones.'}
  ],
  equivalencias: [
    {q:'1. ¿Qué decimal representa un cuarto?', opciones:['0,4','0,25','4'], correcta:'0,25', bien:'1/4 = 0,25. Puedes comprobarlo con 1 ÷ 4.', ayuda:'Un cuarto es menor que la mitad (0,5). Vuelve al dibujo y a la división 1 ÷ 4.'},
    {q:'2. Escribe el porcentaje que equivale a 0,5.', numero:50, unidad:'%', bien:'0,5 = 1/2 = 50 %.', ayuda:'0,5 representa la mitad del entero. El entero es el 100 %.'},
    {q:'3. Ordena de menor a mayor.', opciones:['0,75 < 0,25 < 0,5','0,25 < 0,5 < 0,75','0,5 < 0,75 < 0,25'], correcta:'0,25 < 0,5 < 0,75', bien:'Un cuarto < una mitad < tres cuartos.', ayuda:'Relaciona cada decimal con su dibujo: un cuarto, la mitad y tres cuartos.'},
    {q:'4. Escribe 75 % como número decimal.', numero:0.75, bien:'75 ÷ 100 = 0,75. También es 3/4.', ayuda:'Para volver del porcentaje al decimal, divide entre 100. Puedes escribir con coma o punto.'}
  ],
  porcentajes: [
    {q:'1. Sin hacer la cuenta exacta: el 25 % de 40 es…', opciones:['Menor que 20','Igual a 40','Mayor que 40'], correcta:'Menor que 20', bien:'Un cuarto es menor que la mitad. La mitad de 40 es 20.', ayuda:'25 % es un cuarto, y 50 % es la mitad. Compara esas partes.'},
    {q:'2. Busca el 50 % de 18.', numero:9, bien:'La mitad de 18 es 9: 18 ÷ 2 = 9.', ayuda:'Reparte las 18 unidades en dos grupos iguales. ¿Cuántas quedan en uno?'},
    {q:'3. Busca el 25 % de 12.', numero:3, bien:'Un cuarto de 12 es 3: 12 ÷ 4 = 3.', ayuda:'Dibuja 12 fichas y forma cuatro grupos iguales. Cuenta las fichas de un grupo.'},
    {q:'4. Busca el 10 % de 30.', numero:3, bien:'Un décimo de 30 es 3: 30 ÷ 10 = 3.', ayuda:'10 % equivale a 1/10. Divide el total en diez partes iguales.'},
    {q:'5. Sin calcular exactamente: el 75 % de 20 está…', opciones:['Entre 0 y 10','Entre 10 y 20','Por encima de 20'], correcta:'Entre 10 y 20', bien:'Tres cuartos son más que la mitad y menos que el total.', ayuda:'Compara 75 % con 50 % y con 100 %. La mitad de 20 es 10.'}
  ],
  vuelto: [
    {q:'1. Una tostada cuesta $28. Pagas con $50. ¿Cuánto vuelto debes recibir?', numero:22, unidad:'pesos', bien:'Recibes $22: 50 − 28 = 22. Comprueba: 28 + 22 = 50.', ayuda:'Completa desde 28 hasta 30 y desde 30 hasta 50. Suma lo que falta.'},
    {q:'2. Tienes $40 y la compra cuesta $55. ¿Cuánto dinero te falta?', numero:15, unidad:'pesos', bien:'Te faltan $15: 55 − 40 = 15.', ayuda:'La compra cuesta más de lo que tienes. Busca cuánto falta de 40 a 55.'}
  ],
  deudas: [
    {q:'3. Tu saldo es −$12 y pagas $7 de la deuda. Escribe el nuevo saldo, con su signo.', numero:-5, unidad:'pesos de saldo', bien:'−12 + 7 = −5. Tu saldo es −$5: debes $5.', ayuda:'Pagar reduce la deuda. Debías $12 y pagaste $7. Todavía no llegaste a saldo 0; el saldo sigue siendo negativo.'},
    {q:'4. ¿Cuál es el saldo mayor?', opciones:['−$15','−$5'], correcta:'−$5', bien:'−5 > −15. Deber $5 es tener un saldo mayor que deber $15.', ayuda:'Compara en una recta: −5 está más cerca del 0 y a la derecha de −15.'},
    {q:'5. Tu saldo es −$8. Entregas $10 y quedan en la cuenta. Escribe el nuevo saldo.', numero:2, unidad:'pesos de saldo', bien:'−8 + 10 = +2. Cubres los $8 de deuda y te quedan $2 a favor.', ayuda:'De los $10, usa $8 para cubrir la deuda. ¿Queda dinero a favor o queda deuda?'}
  ],
  cierre: [
    {q:'1. ¿Cuál es mayor?', opciones:['−3','0'], correcta:'0', bien:'0 > −3. El 0 está a la derecha de −3.', ayuda:'Vuelve a la recta del paso 1.'},
    {q:'2. Dos rectángulos iguales tienen pintados 1/4 y 3/4. ¿Cuál tiene más superficie pintada?', opciones:['1/4','3/4','Son iguales'], correcta:'3/4', bien:'Tres cuartos ocupan más superficie que un cuarto.', ayuda:'Dibuja cuatro partes iguales en cada entero y pinta lo indicado.'},
    {q:'3. Escribe 1/2 como número decimal.', numero:0.5, bien:'1 ÷ 2 = 0,5.', ayuda:'Recuerda la equivalencia de la mitad en el paso 3.'},
    {q:'4. Busca el 25 % de 40.', numero:10, bien:'40 ÷ 4 = 10. El 25 % de 40 es 10.', ayuda:'El total es 40. Reparte en cuatro grupos iguales y toma uno.'},
    {q:'5. Tu saldo es −$10 y pagas $6 de esa deuda. Escribe el nuevo saldo.', numero:-4, unidad:'pesos de saldo', bien:'−10 + 6 = −4: debes $4.', ayuda:'Pagar una parte de la deuda aumenta el saldo, pero no necesariamente lo vuelve positivo.'},
    {q:'6. Una compra cuesta $36. Pagas con $50. ¿Cuánto vuelto recibes?', numero:14, unidad:'pesos', bien:'50 − 36 = 14. Comprueba: 36 + 14 = 50.', ayuda:'Cuenta cuánto falta desde 36 hasta 40 y desde 40 hasta 50.'}
  ]
};

const svgNS='http://www.w3.org/2000/svg';
function svgNodo(nombre,attrs,texto){const n=document.createElementNS(svgNS,nombre);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(texto!==undefined)n.textContent=texto;return n;}
function barra(fraccion){
  const [n,d]=fraccion.split('/').map(Number),svg=svgNodo('svg',{viewBox:'0 0 300 58',role:'img','aria-label':`${n} de ${d} partes iguales pintadas en un entero`,'class':'barra-svg'});
  for(let i=0;i<d;i++)svg.append(svgNodo('rect',{x:2+i*296/d,y:3,width:296/d,height:50,fill:i<n?'#9cbd97':'#fff',stroke:'#2a1c12','stroke-width':2}));
  const modelo=document.createElement('div');modelo.className='barra-modelo';const etiqueta=document.createElement('span');etiqueta.className='fraccion';etiqueta.textContent=fraccion;modelo.append(svg,etiqueta);return modelo;
}
function recta(tipo){
  const racional=tipo==='racionales',valores=racional?['0','0,25','0,5','0,75','1']:['−4','−3','−2','−1','0','1','2','3','4'];
  const svg=svgNodo('svg',{viewBox:'0 0 560 100',role:'img','aria-label':racional?'Recta de 0 a 1 con marcas en 0; 0,25; 0,5; 0,75 y 1. Los valores aumentan hacia la derecha.':'Recta de −4 a 4, de uno en uno. Los valores aumentan hacia la derecha.'});
  svg.append(svgNodo('line',{x1:15,y1:38,x2:540,y2:38,stroke:'#2a1c12','stroke-width':2}));
  svg.append(svgNodo('path',{d:'M 531 32 L 541 38 L 531 44',fill:'none',stroke:'#2a1c12','stroke-width':2}));
  valores.forEach((v,i)=>{let x=35+i*490/(valores.length-1);svg.append(svgNodo('line',{x1:x,y1:30,x2:x,y2:46,stroke:'#2a1c12','stroke-width':2}));svg.append(svgNodo('text',{x,y:81,'text-anchor':'middle','font-size':30,fill:'#2a1c12'},v));});
  return svg;
}
document.querySelectorAll('[data-barra]').forEach(n=>n.append(barra(n.dataset.barra)));
document.querySelectorAll('[data-recta]').forEach(n=>n.append(recta(n.dataset.recta)));

// Acepta coma o punto decimal y el signo menos tipográfico; no evalúa código.
function leerNumero(texto){const limpio=texto.trim().replace(/−/g,'-').replace(',','.');return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(limpio)?Number(limpio):NaN;}
function respuesta(el,correcta,texto){el.classList.toggle('ok',correcta);el.textContent=(correcta?'Correcto. ':'Revisa. ')+texto;}
document.querySelectorAll('[data-ejercicios]').forEach(contenedor=>{
  actividades[contenedor.dataset.ejercicios].forEach((a,i)=>{
    const form=document.createElement('form');form.className='ejercicio';const id=`${contenedor.dataset.ejercicios}-${i}`;form.id=id;
    const field=document.createElement('fieldset'),legend=document.createElement('legend');legend.textContent=a.q;field.append(legend);
    if(a.barras){const div=document.createElement('div');div.className='comparacion';a.barras.forEach(f=>div.append(barra(f)));field.append(div);}
    if(a.opciones){const opciones=document.createElement('div');opciones.className='opciones';a.opciones.forEach((o,j)=>{
      const label=document.createElement('label');label.className='opcion';const input=document.createElement('input');input.type='radio';input.name=id;input.value=o;input.id=`${id}-${j}`;
      const texto=document.createElement('span');texto.textContent=o;label.append(input,texto);opciones.append(label);
    });field.append(opciones);}else{
      const label=document.createElement('label');label.htmlFor=`${id}-numero`;label.textContent='Tu respuesta'+(a.unidad?' ('+a.unidad+')':'');
      const input=document.createElement('input');input.type='text';input.inputMode=a.numero<0?'text':'decimal';input.autocomplete='off';input.maxLength=120;input.className='numero';input.id=`${id}-numero`;input.setAttribute('aria-describedby',id+'-feedback');field.append(label,input);
    }
    const boton=document.createElement('button');boton.type='submit';boton.textContent='Comprobar';
    const feedback=document.createElement('p');feedback.className='feedback';feedback.id=id+'-feedback';feedback.setAttribute('role','status');form.append(field,boton,feedback);
    form.addEventListener('submit',e=>{e.preventDefault();let correcto;
      if(a.opciones){const elegido=form.querySelector('input:checked');if(!elegido){feedback.classList.remove('ok');feedback.textContent='Elige una respuesta antes de comprobar.';window.RegistroLeccion?.intento(id,'sin respuesta',feedback.textContent);return;}correcto=elegido.value===a.correcta;}
      else{const valor=leerNumero(form.querySelector('input').value);if(!Number.isFinite(valor)){feedback.classList.remove('ok');feedback.textContent='Escribe un número. Puedes usar coma o punto para los decimales.';window.RegistroLeccion?.intento(id,'formato no válido',feedback.textContent);return;}correcto=Math.abs(valor-a.numero)<1e-9;}
      respuesta(feedback,correcto,correcto?a.bien:a.ayuda);
      window.RegistroLeccion?.intento(id,correcto?'correcta':'para revisar',feedback.textContent);
    });
    form.addEventListener('input',()=>{feedback.textContent='';feedback.classList.remove('ok');window.RegistroLeccion?.cambio(id);});contenedor.append(form);
  });
});
document.querySelectorAll('[data-pintar]').forEach(panel=>{
  const total=Number(panel.dataset.total),objetivo=Number(panel.dataset.objetivo),mosaico=panel.querySelector('.mosaico'),cuenta=panel.querySelector('.cuenta'),feedback=panel.querySelector('.feedback');
  function actualizar(){const n=mosaico.querySelectorAll('[aria-pressed="true"]').length;cuenta.textContent=`Pintaste ${n} de ${total} ${total===20?'casillas':'partes'}.`;feedback.textContent='';feedback.classList.remove('ok');window.RegistroLeccion?.cambio('pintura-'+panel.dataset.pintar);}
  for(let i=0;i<total;i++){const b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',`${total===20?'Casilla':'Parte'} ${i+1}`);b.addEventListener('click',()=>{const activo=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(activo));b.textContent=activo?'✓':'';actualizar();});mosaico.append(b);}
  panel.querySelector('.comprobar-pintura').addEventListener('click',()=>{const n=mosaico.querySelectorAll('[aria-pressed="true"]').length;respuesta(feedback,n===objetivo,n===objetivo?(total===20?'5 de 20 casillas representan un cuarto del total: 25 %.':'Pintaste 3 de 4 partes iguales: 3/4.'):(total===20?'El total es 20. Un cuarto se obtiene al repartir esas 20 casillas en cuatro grupos iguales.':'El número de abajo indica cuatro partes iguales; el de arriba indica cuántas pintar.'));window.RegistroLeccion?.intento('pintura-'+panel.dataset.pintar,n===objetivo?'correcta':'para revisar',feedback.textContent);});
  panel.querySelector('.borrar-pintura').addEventListener('click',()=>{mosaico.querySelectorAll('button').forEach(b=>{b.setAttribute('aria-pressed','false');b.textContent='';});actualizar();});
});

const secciones=[...document.querySelectorAll('.paso')],enlaces=[...document.querySelectorAll('.pasos a')];let actual=0;
function mostrar(i,enfocar=false){actual=Math.max(0,Math.min(i,secciones.length-1));secciones.forEach((s,j)=>s.hidden=j!==actual);enlaces.forEach((a,j)=>{if(j===actual)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current');});document.querySelector('#ubicacion').textContent=`Paso ${actual+1} de ${secciones.length}`;document.querySelector('#anterior').disabled=actual===0;document.querySelector('#siguiente').disabled=actual===secciones.length-1;window.RegistroLeccion?.paso(secciones[actual].id);if(enfocar)secciones[actual].querySelector('h2').focus();}
function desdeHash(enfocar){const i=secciones.findIndex(s=>'#'+s.id===location.hash);mostrar(i<0?0:i,enfocar);}
enlaces.forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();history.replaceState(null,'','#'+secciones[i].id);mostrar(i,true);}));
document.querySelector('#anterior').addEventListener('click',()=>{mostrar(actual-1,true);history.replaceState(null,'','#'+secciones[actual].id);});
document.querySelector('#siguiente').addEventListener('click',()=>{mostrar(actual+1,true);history.replaceState(null,'','#'+secciones[actual].id);});
window.addEventListener('hashchange',()=>desdeHash(true));
document.querySelectorAll('.imprimir').forEach(b=>b.addEventListener('click',()=>window.print()));
document.body.classList.add('con-js');desdeHash(false);
if(window.RegistroLeccion){
  window.RegistroLeccion.iniciar({mostrarPaso:id=>{const i=secciones.findIndex(s=>s.id===id);if(i>=0){mostrar(i);history.replaceState(null,'','#'+id);}}});
}else{
  document.querySelector('#estado-guardado').textContent='No se pudo cargar el guardado ni la descarga. Recarga la página; mientras tanto, conserva tus respuestas en el cuaderno.';
  document.querySelectorAll('.descargar-trabajo,.guardar-pdf').forEach(b=>b.disabled=true);
}
