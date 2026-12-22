/* ===== EDITAR ACÁ ===== */
const CONFIG={
  whatsapp:"5493764728174",          // 549 + área + número, sin espacios
  instagram:"",                      // usuario sin @
  direccion:"Posadas, Misiones",
  horario:"A confirmar",
  portada:"img/portada.jpg",
  precios:{"10 a 12":0,"20 a 25":0,"30 a 40":0,"50 o más":0} // "desde", en pesos; 0 = a confirmar
};
const PRODUCTOS=[ // [categoría, nombre, descripción, foto]
 ["Tortas","Torta de cumpleaños","Diseño y colores a elección.","img/torta-cumple.jpg","center 63%"],
 ["Tortas","Torta para eventos","Para casamientos, bautismos y celebraciones.","img/torta-evento.jpg","center 95%"],
 ["Dulces","Cupcakes","Ideales para mesas dulces.","img/cupcakes.jpg"],
 ["Dulces","Boxes dulces","Una selección para regalar.","img/boxes.jpg"],
 ["Panadería","Facturas","Consultá las variedades y rellenos disponibles.","img/facturas.jpg"],
 ["Packaging","Packaging","Cajas y detalles con la marca.","img/packaging.jpg"]
];
/* ====================== */
const $=s=>document.querySelector(s), wa=t=>`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
const foto=(el,src)=>{el.style.backgroundImage=src?`url("${src}")`:"";if(src)el.textContent=""};
document.querySelectorAll(".wa").forEach(a=>a.href=wa("¡Hola C & C! Quiero hacer una consulta."));
if(CONFIG.portada)foto($("#portada"),CONFIG.portada);

const nav=$("nav"),menu=$("#menu");
menu.onclick=()=>menu.setAttribute("aria-expanded",nav.classList.toggle("open"));
nav.onclick=()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded",false)};
addEventListener("scroll",()=>$("header").classList.toggle("on",scrollY>10),{passive:true});

let visibles=PRODUCTOS,actual=0;
function galeria(cat){
  visibles=PRODUCTOS.filter(p=>cat==="Todo"||p[0]===cat);
  $("#galeria").replaceChildren(...visibles.map((p,i)=>{
    const b=document.createElement("button");b.className="item";
    b.innerHTML=`<div class="foto">Foto: ${p[1]}</div><h3>${p[1]}</h3>`;
    foto(b.firstChild,p[3]);b.firstChild.style.backgroundPosition=p[4]||"center";b.onclick=()=>ver(i);
    b.animate([{opacity:0,transform:"scale(.96)"},{opacity:1,transform:"none"}],{duration:matchMedia("(prefers-reduced-motion:reduce)").matches?0:450,delay:i*60,fill:"backwards"});
    return b}));
}
["Todo",...new Set(PRODUCTOS.map(p=>p[0]))].forEach((c,i)=>{
  const b=document.createElement("button");b.textContent=c;b.setAttribute("aria-pressed",!i);
  b.onclick=()=>{document.querySelectorAll("#filtros button").forEach(x=>x.setAttribute("aria-pressed",x===b));galeria(c)};
  $("#filtros").append(b)});
galeria("Todo");

const modal=$("#modal"),ok=$("#ok");
function modo(producto){["#mf","#ant","#sig"].forEach(s=>$(s).hidden=!producto);$("#mm").hidden=producto;if(!modal.open)modal.showModal()}
function ver(i){
  actual=(i+visibles.length)%visibles.length;const p=visibles[actual];
  $("#mf").textContent="Foto: "+p[1];foto($("#mf"),p[3]);
  $("#mt").textContent=p[1];$("#md").textContent=p[2];
  ok.textContent="Consultar precio";ok.href=wa(`¡Hola C & C! Quiero saber el precio de: ${p[1]}.`);modo(true);
}
$("#ant").onclick=()=>ver(actual-1);$("#sig").onclick=()=>ver(actual+1);
$("#cerrar").onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};

const form=$("#form"),porc=$("#porc");
Object.keys(CONFIG.precios).forEach(k=>porc.add(new Option(k+" porciones",k)));
const hoy=new Date();form.fecha.min=new Date(hoy-hoy.getTimezoneOffset()*6e4).toISOString().slice(0,10);
function actualizar(){
  const n=porc.selectedIndex;
  document.querySelectorAll(".torta i").forEach((t,i)=>{
    const on=i>=2-Math.min(n,2);t.style.opacity=on?1:0;t.style.height=on?"50px":"0";
    t.style.width=(80+i*40+(n===3?30:0))+"px"});
  const p=CONFIG.precios[porc.value];
  $("#resumen").textContent=`${porc.value} porciones, ${form.sabor.value.toLowerCase()}`;
  $("#precio").textContent=p?`Desde $${p.toLocaleString("es-AR")}. El total depende de la decoración.`:"Te confirmamos el precio por WhatsApp.";
}
form.oninput=actualizar;actualizar();
form.onsubmit=e=>{
  e.preventDefault();const d=Object.fromEntries(new FormData(form));
  const msg=`¡Hola C & C! Soy ${d.nombre} y quiero cotizar una torta.\n\nOcasión: ${d.ocasion}\nFecha: ${d.fecha.split("-").reverse().join("/")}\nPorciones: ${d.porc}\nBizcochuelo: ${d.sabor}\nRelleno: ${d.relleno}\nIdea: ${d.idea||"A conversar"}`;
  $("#mt").textContent="Tu consulta está lista";$("#md").textContent="Revisala y enviala. Si tenés una foto de referencia, adjuntala en el chat.";
  $("#mm").textContent=msg;ok.textContent="Enviar por WhatsApp";ok.href=wa(msg);modo(false);
};

const datos=[["Dirección",CONFIG.direccion],["Horario",CONFIG.horario],["WhatsApp","+54 9 3764 72-8174"],["Instagram",CONFIG.instagram&&"@"+CONFIG.instagram]];
datos.filter(d=>d[1]).forEach(([k,v])=>{
  const li=document.createElement("li");li.textContent=`${k}: ${v}`;
  if(k==="Instagram"){const a=document.createElement("a");a.href="https://instagram.com/"+CONFIG.instagram;a.textContent=li.textContent;li.replaceChildren(a)}else if(k==="WhatsApp"){const a=document.createElement("a");a.href=wa("¡Hola C & C! Quiero hacer una consulta.");a.target="_blank";a.rel="noopener";a.textContent=li.textContent;li.replaceChildren(a)}
  $("#datos").append(li)});
