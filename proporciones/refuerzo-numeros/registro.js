/* Guardado local y exportación de la práctica. No hay servidor ni envío.
   La clave incluye la lección; no afecta otros recursos del Reino. */
(() => {
  'use strict';
  const CLAVE='reino.refuerzo-numeros.trabajo.v1';
  const VERSION='2026-12-07-pdf-2';
  const TITULO='Números para comparar, repartir y comprar';
  const resultados=new Set(['correcta','para revisar','sin respuesta','formato no válido']);
  let estado,activo=false,almacenamiento=true,ultimoGuardado=null,aviso='',mostrarPaso,items=[];
  const $=s=>document.querySelector(s);
  const ahora=()=>new Date().toISOString();
  const copia=v=>JSON.parse(JSON.stringify(v));
  const fecha=v=>{const d=new Date(v);return Number.isNaN(d.getTime())?'Fecha no disponible':d.toLocaleString('es-UY');};
  function nuevoEstado(){return {schema:1,leccion:'refuerzo-numeros',version:VERSION,id:globalThis.crypto?.randomUUID?.()||String(Date.now())+'-'+Math.random().toString(36).slice(2),nombre:'',inicio:ahora(),actualizado:ahora(),paso:document.querySelector('.paso:not([hidden])')?.id||'recta',respuestas:{}};}
  function avisoGuardado(texto,error=false){$('#estado-guardado').textContent=texto;$('#estado-guardado').classList.toggle('problema',error);}
  function guardar(){
    if(!activo)return;
    estado.actualizado=ahora();
    if(!almacenamiento){avisoGuardado(aviso,true);return;}
    try{
      // Si otra pestaña modificó el registro, no sobreescribirla con datos viejos.
      if(localStorage.getItem(CLAVE)!==ultimoGuardado){almacenamiento=false;aviso='El trabajo guardado cambió en otra pestaña. Descarga esta copia antes de recargar para elegir cuál continuar.';avisoGuardado(aviso,true);return;}
      const json=JSON.stringify(estado);localStorage.setItem(CLAVE,json);ultimoGuardado=json;
      avisoGuardado('Avance guardado en este navegador. Puedes continuar aquí después.');
    }catch(e){almacenamiento=false;aviso='No se pudo guardar en este navegador. Descarga tu trabajo antes de cerrar; puedes seguir trabajando en esta página.';avisoGuardado(aviso,true);}
  }
  function buscar(id){return items.find(x=>x.id===id);}
  function valorActual(item){
    if(item.tipo==='pintura')return [...item.el.querySelectorAll('.mosaico button')].flatMap((b,i)=>b.getAttribute('aria-pressed')==='true'?[i]:[]);
    const radios=item.el.querySelectorAll('input[type=radio]');
    return radios.length?(item.el.querySelector('input:checked')?.value||''):item.el.querySelector('input').value;
  }
  function cambio(id){
    if(!activo)return;const item=buscar(id);if(!item)return;
    const r=estado.respuestas[id]||(estado.respuestas[id]={valor:item.tipo==='pintura'?[]:'',intentos:[],ultimo:null});
    r.valor=valorActual(item);r.ultimo=null;guardar();
  }
  function intento(id,resultado,devolucion){
    if(!activo)return;const item=buscar(id);if(!item)return;
    const r=estado.respuestas[id]||(estado.respuestas[id]={valor:item.tipo==='pintura'?[]:'',intentos:[],ultimo:null});
    r.valor=valorActual(item);const registro={fecha:ahora(),valor:copia(r.valor),resultado,devolucion};
    r.intentos.push(registro);r.ultimo=copia(registro);guardar();
  }
  function paso(id){if(activo&&estado.paso!==id){estado.paso=id;guardar();}}
  function valorValido(v,item){return item.tipo==='pintura'?Array.isArray(v)&&v.length<=item.total&&v.every((n,i)=>Number.isInteger(n)&&n>=0&&n<item.total&&v.indexOf(n)===i):typeof v==='string'&&v.length<=120&&(!item.opciones.length||v===''||item.opciones.includes(v));}
  function validar(datos){
    if(!datos||datos.schema!==1||datos.leccion!=='refuerzo-numeros'||typeof datos.id!=='string'||typeof datos.nombre!=='string'||datos.nombre.length>80||!datos.respuestas||typeof datos.respuestas!=='object')return false;
    if(!Number.isFinite(Date.parse(datos.inicio))||!Number.isFinite(Date.parse(datos.actualizado)))return false;
    for(const [id,r] of Object.entries(datos.respuestas)){
      const item=buscar(id);if(!item||!r||!valorValido(r.valor,item)||!Array.isArray(r.intentos))return false;
      const intentoValido=a=>a&&valorValido(a.valor,item)&&resultados.has(a.resultado)&&typeof a.devolucion==='string'&&a.devolucion.length<2000&&Number.isFinite(Date.parse(a.fecha));
      if(!r.intentos.every(intentoValido)||(r.ultimo!==null&&!intentoValido(r.ultimo)))return false;
      // Una comprobación anterior no valida una respuesta que se haya cambiado.
      if(r.ultimo&&JSON.stringify(r.ultimo.valor)!==JSON.stringify(r.valor))return false;
    }
    return true;
  }
  function restaurar(){
    $('#nombre-estudiante').value=estado.nombre;
    items.forEach(item=>{
      const r=estado.respuestas[item.id];if(!r)return;
      if(item.tipo==='pintura'){
        item.el.querySelectorAll('.mosaico button').forEach((b,i)=>{const pintado=r.valor.includes(i);b.setAttribute('aria-pressed',String(pintado));b.textContent=pintado?'✓':'';});
        item.el.querySelector('.cuenta').textContent=`Pintaste ${r.valor.length} de ${item.total} ${item.total===20?'casillas':'partes'}.`;
      }else if(item.opciones.length){item.el.querySelectorAll('input').forEach(input=>input.checked=input.value===r.valor);}
      else item.el.querySelector('input').value=r.valor;
      if(r.ultimo){const f=item.el.querySelector('.feedback');f.textContent=r.ultimo.devolucion;f.classList.toggle('ok',r.ultimo.resultado==='correcta');}
    });
    mostrarPaso(estado.paso);
  }
  function habilitar(){
    $('#recuperar-trabajo').hidden=true;$('#datos-trabajo').hidden=false;
    document.querySelector('.layout').inert=false;document.querySelector('.layout').hidden=false;
    activo=true;restaurar();guardar();
  }
  function comenzarOtro(){
    if(!window.confirm('Comenzar un trabajo nuevo borra el avance guardado de esta lección en este navegador. Si quieres conservarlo, cancela y descárgalo primero. ¿Quieres comenzar un trabajo nuevo?'))return;
    // Recarga primero para no dejar respuestas de la persona anterior en pantalla.
    try{localStorage.removeItem(CLAVE);}catch(e){/* Se advertirá que no se puede guardar. */}
    location.reload();
  }
  function limpiarLinea(texto){return String(texto).replace(/[\r\n\t]+/g,' ').trim();}
  function valorTexto(item,valor){
    if(item.tipo!=='pintura')return valor.trim()?limpiarLinea(valor)+(item.unidad?' '+item.unidad:''):'(sin respuesta)';
    return `${valor.length} de ${item.total} partes pintadas. Casillas: ${valor.length?valor.map(n=>n+1).join(', '):'ninguna'}.`;
  }
  function estadoRespuesta(r,item){
    if(!r)return 'Pendiente: sin empezar';
    if(r.ultimo)return 'Última comprobación: '+r.ultimo.resultado;
    if(item.tipo!=='pintura'&&!r.valor.trim())return 'Pendiente: sin respuesta actual';
    return 'Respuesta actual sin comprobar';
  }
  function crearRegistro(){
    const linea='='.repeat(66),texto=[TITULO,'REGISTRO DE PRÁCTICA PARA ENTREGAR',linea,
      'Nombre: '+limpiarLinea(estado.nombre),'Inicio: '+fecha(estado.inicio),'Última actualización: '+fecha(estado.actualizado),
      'Descarga: '+fecha(ahora()),'Versión de la lección: '+VERSION,'Identificador del trabajo: '+estado.id,
      'Registro generado en el dispositivo del estudiante. No es una calificación.',
      'Cada intento corresponde a pulsar «Comprobar». Las respuestas editadas después quedan sin comprobar.',
      'Descargar este archivo no lo envía: adjúntalo en CREA o entrégalo por la vía indicada.',linea];
    let seccion='';let pendientes=0,revision=0;
    items.forEach((item,i)=>{
      const r=estado.respuestas[item.id];if(!r?.ultimo||r.ultimo.resultado==='sin respuesta'||r.ultimo.resultado==='formato no válido')pendientes++;
      else if(r.ultimo.resultado==='para revisar')revision++;
      if(item.seccion!==seccion){seccion=item.seccion;texto.push('',seccion.toUpperCase(),'-'.repeat(66));}
      texto.push('',`Actividad ${i+1} · ${item.id}`,item.consigna);
      if(item.opciones.length)texto.push('Opciones: '+item.opciones.join(' | '));
      if(item.representaciones)texto.push('Dibujos comparados: '+item.representaciones);
      texto.push(estadoRespuesta(r,item),'Respuesta actual: '+valorTexto(item,r?.valor??(item.tipo==='pintura'?[]:'')));
      if(item.tipo==='pintura'){
        texto.push('Área: [X] pintado; [ ] sin pintar. Numeración de izquierda a derecha y de arriba abajo.');
        for(let fila=0;fila<Math.ceil(item.total/item.columnas);fila++)texto.push(Array.from({length:Math.min(item.columnas,item.total-fila*item.columnas)},(_,col)=>r?.valor.includes(fila*item.columnas+col)?'[X]':'[ ]').join(' '));
      }
      texto.push('Intentos al comprobar: '+(r?.intentos.length||0));
      (r?.intentos||[]).forEach((a,n)=>texto.push(`  ${n+1}. ${fecha(a.fecha)} | ${valorTexto(item,a.valor)} | ${a.resultado}`,'     Devolución mostrada: '+limpiarLinea(a.devolucion)));
    });
    texto.push('',linea,`Pendientes o sin comprobar: ${pendientes} de ${items.length}.`,`Con respuesta para revisar: ${revision}.`,
      pendientes?'Estado: trabajo con actividades pendientes.':'Estado: todas las actividades tienen una comprobación válida.',
      'Las producciones y explicaciones del cuaderno se entregan según la indicación de la profesora.',linea);
    return '\uFEFF'+texto.join('\r\n')+'\r\n';
  }
  function prepararEntrega(){
    if(!activo)return false;
    estado.nombre=$('#nombre-estudiante').value.trim();
    if(!estado.nombre){$('#estado-descarga').textContent='Escribe tu nombre antes de descargar el trabajo.';$('#nombre-estudiante').focus();return false;}
    guardar();
    return true;
  }
  function descargar(){
    if(!prepararEntrega())return;
    const nombre=estado.nombre.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9_-]+/g,'_').replace(/^_+|_+$/g,'').slice(0,60)||'estudiante';
    const fechaArchivo=new Date().toISOString().replace(/[:.]/g,'-');
    const blob=new Blob([crearRegistro()],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download=`Trabajo_numeros_${nombre}_${fechaArchivo}.txt`;document.body.append(a);a.click();a.remove();
    // No revocar inmediatamente: algunos navegadores completan la descarga después.
    setTimeout(()=>URL.revokeObjectURL(url),60000);
    $('#estado-descarga').textContent='Se solicitó la descarga de tu archivo. Búscalo en Descargas y adjúntalo en CREA o entrégalo por la vía indicada. Todavía no se ha enviado a tu profesora.';
  }
  // Documento autónomo para la impresión nativa: solo registro, sin la lección.
  // Los textos del estudiante se escapan; los SVG proceden de dibujos del recurso.
  const escapar=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function areaPintada(item,valor){
    const lado=40,filas=Math.ceil(item.total/item.columnas),ancho=item.columnas*lado+4,alto=filas*lado+4;
    let dibujo=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ancho} ${alto}" width="${ancho}" height="${alto}" role="img" aria-label="${valor.length} de ${item.total} casillas pintadas">`;
    for(let i=0;i<item.total;i++){
      const x=2+(i%item.columnas)*lado,y=2+Math.floor(i/item.columnas)*lado,pintado=valor.includes(i);
      dibujo+=`<rect x="${x}" y="${y}" width="${lado}" height="${lado}" fill="${pintado?'#c7ddc2':'#fff'}" stroke="#222" stroke-width="1.5"/>`;
      // La cruz permite identificar la selección incluso al imprimir sin color.
      if(pintado)dibujo+=`<path d="M${x+11} ${y+11}l18 18m0 -18l-18 18" fill="none" stroke="#23452a" stroke-width="2"/>`;
    }
    return dibujo+'</svg>';
  }
  function crearDocumentoPDF(){
    let seccion='',contenido='',pendientes=0,revision=0;
    items.forEach((item,i)=>{
      const r=estado.respuestas[item.id],valor=r?.valor??(item.tipo==='pintura'?[]:'');
      if(!r?.ultimo||r.ultimo.resultado==='sin respuesta'||r.ultimo.resultado==='formato no válido')pendientes++;
      else if(r.ultimo.resultado==='para revisar')revision++;
      if(item.seccion!==seccion){
        seccion=item.seccion;
        const recta=item.el.closest('section').querySelector('[data-recta] svg');
        contenido+=`<h2>${escapar(seccion)}</h2>${recta?'<div class="recta">'+recta.outerHTML+'</div>':''}`;
      }
      const comparacion=item.el.querySelector('.comparacion');
      contenido+=`<article class="actividad"><div class="principal"><p class="numero">Actividad ${i+1}</p><h3>${escapar(item.consigna)}</h3>`;
      if(comparacion)contenido+=comparacion.outerHTML;
      if(item.opciones.length)contenido+=`<p class="opciones"><strong>Opciones:</strong> ${item.opciones.map(escapar).join(' · ')}</p>`;
      if(item.tipo==='pintura')contenido+=`<figure class="pintura">${areaPintada(item,valor)}<figcaption>Pintó ${valor.length} de ${item.total} ${item.total===20?'casillas':'partes'}. Las cruces señalan lo pintado.</figcaption></figure>`;
      contenido+=`<p class="respuesta"><strong>Respuesta actual:</strong> ${escapar(valorTexto(item,valor))}</p><p class="estado">${escapar(estadoRespuesta(r,item))}</p></div>`;
      contenido+=`<div class="historial"><h4>Intentos al comprobar: ${r?.intentos.length||0}</h4>`;
      if(r?.intentos.length){
        contenido+='<ol>';
        r.intentos.forEach(a=>contenido+=`<li><p><strong>${escapar(valorTexto(item,a.valor))}</strong> — ${escapar(a.resultado)}</p><p class="devolucion">${escapar(a.devolucion)}</p><p class="fecha">${escapar(fecha(a.fecha))}</p></li>`);
        contenido+='</ol>';
      }else contenido+='<p class="sin-intentos">Todavía no pulsó «Comprobar» en esta actividad.</p>';
      contenido+='</div></article>';
    });
    const titulo='Trabajo de números - '+limpiarLinea(estado.nombre);
    return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapar(titulo)}</title><style>
      @page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;color:#202820;background:white;font:11pt/1.4 Arial,sans-serif;overflow-wrap:anywhere}header{border-bottom:2px solid #355d3a;padding-bottom:12px;margin-bottom:16px}header p{margin:4px 0}h1{font-size:20pt;line-height:1.2;margin:10px 0 12px}h2{font-size:15pt;margin:24px 0 12px;break-after:avoid}h3{font-size:11.5pt;line-height:1.4;margin:5px 0 10px}h4{font-size:10pt;margin:0 0 6px}.institucion,.fecha,.version{font-size:9pt;color:#4a514a}.resumen{padding:10px;border:1px solid #888;margin:12px 0}.actividad{border:1px solid #aab5a6;border-radius:5px;padding:12px;margin:0 0 14px;break-inside:avoid}.principal{break-inside:avoid}.numero{font-size:9pt;color:#455d3d;margin:0}.respuesta{padding:8px;border:1px solid #74896d;margin:10px 0 5px;font-size:11pt}.estado{margin:4px 0 10px;font-size:10pt}.opciones{font-size:10pt;margin:8px 0}.historial{border-top:1px solid #c4ccc1;padding-top:8px;font-size:10pt}.historial p{margin:3px 0}.historial li{margin:6px 0 10px;break-inside:avoid}.historial ol{padding-left:22px;margin:4px 0}.devolucion{color:#344132}.fecha{font-size:8.5pt}.sin-intentos{font-style:italic}.comparacion{display:flex;gap:18px;margin:10px 0;max-width:420px}.barra-modelo{width:50%;min-width:0}.barra-svg{width:100%;height:auto}.fraccion{display:block;text-align:center;font-size:11pt}.recta{max-width:520px;break-inside:avoid;break-after:avoid;margin-bottom:12px}.recta svg{width:100%;height:auto}.pintura{margin:12px 0;break-inside:avoid}.pintura svg{display:block;max-width:220px;width:100%;height:auto}.pintura figcaption{font-size:10pt;margin-top:8px}footer{border-top:1px solid #999;margin-top:8px;padding-top:6px;font-size:8.5pt;line-height:1.25;break-inside:avoid}footer p{margin:3px 0}@media screen{body{max-width:800px;padding:24px;margin:auto}}@media(max-width:500px){body{padding:14px;font-size:11pt}.actividad{padding:10px}}
      /* Los espacios se integran al documento: algunos cuadros de impresión
         de páginas incrustadas descartan el margen de @page. Cabecera y pie
         de esta tabla de presentación reservan el espacio en cada hoja. */
      .papel{width:100%;border-collapse:collapse;table-layout:fixed}.contenido{padding:0;vertical-align:top}
      @media screen{.papel-margen{display:none}}
      @media print{body{padding:0!important;max-width:none!important;margin:0!important}.papel thead{display:table-header-group;break-inside:avoid}.papel tfoot{display:table-footer-group;break-inside:avoid}.papel-margen td{height:20mm;padding:0;font-size:0;line-height:0}.papel .contenido{padding:0 20mm}}
      </style></head><body id="registro-pdf"><table class="papel" role="presentation"><thead class="papel-margen" aria-hidden="true"><tr><td></td></tr></thead><tbody><tr class="fila-contenido"><td class="contenido"><header><p class="institucion">Liceo de Médanos · Matemática · 8.º EBI · 2026</p><h1>${escapar(TITULO)}</h1><p><strong>Registro de práctica · ${escapar(estado.nombre)}</strong></p><p>Inicio: ${escapar(fecha(estado.inicio))}</p><p>Registro preparado: ${escapar(fecha(ahora()))}</p></header><div class="resumen"><p>Pendientes o sin comprobar: <strong>${pendientes} de ${items.length}</strong>. Con respuesta para revisar: <strong>${revision}</strong>.</p><p>${pendientes?'Trabajo con actividades pendientes.':'Todas las actividades tienen una comprobación válida.'} Este registro no es una calificación.</p><p>Las respuestas editadas después de comprobarlas quedan sin comprobar. Cada intento registra la devolución que se mostró.</p></div>${contenido}<footer><p>Adjunta este PDF en CREA o entrégalo por la vía indicada. Guardarlo no lo envía a tu profesora.</p><p>Las producciones y explicaciones del cuaderno se entregan por separado.</p><p>Autora pedagógica: Gabriela Michelle Fernández · Reino Matemático. Crónicas de los Exploradores de 8.º · Liceo de Médanos.</p><p class="version">Versión ${VERSION} · Trabajo ${escapar(estado.id)}</p></footer></td></tr></tbody><tfoot class="papel-margen" aria-hidden="true"><tr><td></td></tr></tfoot></table></body></html>`;
  }
  function abrirPDF(){
    if(!prepararEntrega())return;
    let dialogo=$('#vista-registro');
    if(!dialogo){
      dialogo=document.createElement('dialog');dialogo.id='vista-registro';dialogo.setAttribute('aria-labelledby','titulo-vista-registro');
      dialogo.innerHTML='<div class="barra-registro"><h2 id="titulo-vista-registro">Tu registro para entregar</h2><p>En la impresión del navegador, elige «Guardar como PDF». Si cancelas, puedes volver a abrirla con el botón de abajo.</p><div class="acciones-trabajo"><button type="button" id="imprimir-registro">Imprimir / guardar PDF</button><button type="button" id="cerrar-registro" class="secundario">Volver a la lección</button></div></div><iframe title="Registro de preguntas y respuestas para guardar en PDF"></iframe>';
      document.body.append(dialogo);
      $('#cerrar-registro').addEventListener('click',()=>dialogo.close());
    }
    const marco=dialogo.querySelector('iframe');
    function imprimirRegistro(){
      try{marco.contentWindow.focus();marco.contentWindow.print();}
      catch(e){$('#estado-descarga').textContent='No se pudo abrir la impresión. Puedes volver a intentarlo o usar «Descargar en texto».';}
    }
    // Se reasigna también al reutilizar el diálogo, para imprimir la copia actual.
    $('#imprimir-registro').onclick=imprimirRegistro;
    marco.onload=()=>{
      if(!marco.contentDocument?.getElementById('registro-pdf'))return;
      // Escape también vuelve a la lección cuando el foco está en el documento.
      marco.contentDocument.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();dialogo.close();}});
      imprimirRegistro();
    };
    marco.srcdoc=crearDocumentoPDF();
    if(!dialogo.open)dialogo.showModal();
    $('#estado-descarga').textContent='Se preparó tu registro. Elige «Guardar como PDF» y después adjunta el archivo en CREA o entrégalo por la vía indicada. Todavía no se ha enviado.';
  }
  function iniciar(opciones){
    mostrarPaso=opciones.mostrarPaso;
    items=[...document.querySelectorAll('form.ejercicio,[data-pintar]')].map(el=>{
      const pintura=el.hasAttribute('data-pintar');return {el,id:pintura?'pintura-'+el.dataset.pintar:el.id,tipo:pintura?'pintura':'respuesta',
        seccion:el.closest('section').querySelector('h2').textContent,
        consigna:pintura?el.querySelector('h3').textContent+'. '+el.querySelector('p').textContent:el.querySelector('legend').textContent,
        opciones:[...el.querySelectorAll('input[type=radio]')].map(n=>n.value),
        unidad:el.querySelector('label[for]')?.textContent.match(/\((.*)\)/)?.[1]||'',
        representaciones:[...el.querySelectorAll('.fraccion')].map(n=>n.textContent).join(' y '),
        total:Number(el.dataset.total)||0,columnas:el.querySelector('.veinte')?5:4};
    });
    $('#nombre-estudiante').addEventListener('input',()=>{if(activo){estado.nombre=$('#nombre-estudiante').value;$('#estado-descarga').textContent='';guardar();}});
    document.querySelectorAll('.descargar-trabajo').forEach(b=>b.addEventListener('click',descargar));
    document.querySelectorAll('.guardar-pdf').forEach(b=>b.addEventListener('click',abrirPDF));
    $('#nuevo-trabajo').addEventListener('click',comenzarOtro);
    $('#nuevo-desde-inicio').addEventListener('click',comenzarOtro);
    let recuperado=null,fallo=false;
    try{ultimoGuardado=localStorage.getItem(CLAVE);if(ultimoGuardado){recuperado=JSON.parse(ultimoGuardado);if(!validar(recuperado))fallo=true;}}
    catch(e){if(ultimoGuardado){fallo=true;}else{almacenamiento=false;aviso='Este navegador no permite guardar el avance. Descarga tu trabajo antes de cerrar; puedes seguir trabajando aquí.';}}
    if(ultimoGuardado){
      $('#recuperar-trabajo').hidden=false;document.querySelector('.layout').hidden=true;document.querySelector('.layout').inert=true;
      if(fallo){$('#trabajo-encontrado').textContent='No se pudo recuperar el trabajo guardado. Para empezar otro, usa «Comenzar un trabajo nuevo». El registro anterior no se reemplazará sin esa decisión.';$('#continuar-trabajo').hidden=true;avisoGuardado('Trabajo guardado no recuperable.',true);}
      else{
        $('#trabajo-encontrado').textContent=`Hay un trabajo guardado${recuperado.nombre?' de '+recuperado.nombre:''}, actualizado el ${fecha(recuperado.actualizado)}. Elige si quieres continuarlo o comenzar otro.`;
        $('#continuar-trabajo').addEventListener('click',()=>{estado=recuperado;habilitar();});
        avisoGuardado('Elige cómo continuar antes de trabajar.');
      }
    }else{estado=nuevoEstado();habilitar();}
  }
  window.RegistroLeccion={iniciar,cambio,intento,paso};
})();
