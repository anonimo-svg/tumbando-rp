const DISCORD = ''; // pegar el enlace de invitación
const $ = s => document.querySelector(s);
if (DISCORD) { $('#discord').href = DISCORD; $('#discord').hidden = false; }
$('#cinta').textContent = 'ROLEPLAY ★ EVENTOS ★ FACCIONES ★ TUMBANDO RP ★ '.repeat(8);

const facciones = {
  PCBA: ['Policía de la Ciudad', 'Patrullaje, controles y respuesta urbana.'],
  PFA: ['Policía Federal Argentina', 'Investigaciones y procedimientos complejos.'],
  GNA: ['Gendarmería Nacional', 'Control de rutas y operativos de gran escala.'],
  SAME: ['Emergencias médicas', 'Asistencia y traslado de heridos.'],
  BDLC: ['Bomberos de la Ciudad', 'Incendios, rescates y accidentes.']
};
function mostrar(s) {
  $('#ficha').innerHTML = `<h3>${s}: ${facciones[s][0]}</h3><p>${facciones[s][1]}</p>`;
  document.querySelectorAll('#pestanas button').forEach(b => b.classList.toggle('activo', b.textContent === s));
}
for (const s of Object.keys(facciones)) {
  const b = document.createElement('button');
  b.textContent = s;
  b.onclick = () => mostrar(s);
  $('#pestanas').append(b);
}
mostrar('PCBA');

const preguntas = [
  ['Suena una alarma. ¿Qué hacés?', [['Salgo a patrullar','PCBA'], ['Investigo quién fue','PFA'], ['Corto la ruta','GNA'], ['Busco heridos','SAME'], ['Reviso si hay fuego','BDLC']]],
  ['¿Qué te define?', [['La rapidez','PCBA'], ['La observación','PFA'], ['La disciplina','GNA'], ['La calma','SAME'], ['El coraje','BDLC']]],
  ['Elegí una misión', [['Una persecución','PCBA'], ['Un caso misterioso','PFA'], ['Un gran operativo','GNA'], ['Salvar una vida','SAME'], ['Un rescate','BDLC']]]
];
let paso = 0, puntos = {};
function quiz() {
  const q = $('#quiz');
  if (paso < preguntas.length) {
    const [texto, opciones] = preguntas[paso];
    q.innerHTML = `<h3>${texto}</h3>` + opciones.map(([t, f]) => `<button data-f="${f}">${t}</button>`).join('');
  } else {
    const g = Object.keys(puntos).sort((a, b) => puntos[b] - puntos[a])[0];
    q.innerHTML = `<h3>Tu facción: ${facciones[g][0]} (${g})</h3><button data-f="">Repetir</button>`;
  }
}
$('#quiz').onclick = e => {
  const f = e.target.dataset.f;
  if (f === undefined) return;
  if (f) { puntos[f] = (puntos[f] || 0) + 1; paso++; } else { paso = 0; puntos = {}; }
  quiz();
};
quiz();

const normas = [
  'Respeto: sin insultos personales, acoso ni discriminación.',
  'RDM: prohibido matar o agredir sin motivo de rol.',
  'VDM: prohibido usar un vehículo como arma sin justificación.',
  'Metagaming: no usar información obtenida fuera del rol.',
  'Powergaming: sin acciones irreales ni resultados forzados.',
  'Valorar la vida: actuar con temor ante un peligro.',
  'Nueva vida: tras morir, no se recuerda lo ocurrido ni se regresa al lugar.',
  'Revenge kill: no vengarse de una muerte anterior.',
  'Combat log: no salir del servidor para evitar un rol.',
  'Evasión de rol: toda situación iniciada se completa.',
  'Zonas seguras: no se inician delitos ni agresiones.',
  'Conducción: realista según el vehículo y su estado.',
  'Robos y secuestros: requieren motivo e historia previa.',
  'Armas: se usan solo cuando la situación lo justifica.',
  'Facciones: cumplir la función y respetar la jerarquía.',
  'Uniformes y vehículos de facción: solo para sus miembros.',
  'Emergencias: no atacar al SAME ni a Bomberos mientras asisten.',
  'Trolling: prohibido arruinar el rol de otros.',
  'Trampas: prohibido aprovechar errores o usar programas externos.',
  'Reportes: al staff, con pruebas y fuera de la escena.'
];
const listar = (t = '') => $('#lista').innerHTML = normas.filter(n => n.toLowerCase().includes(t.toLowerCase())).map(n => `<li>${n}</li>`).join('');
listar();
$('#buscar').oninput = e => listar(e.target.value);
$('#ver').onclick = () => {
  $('#caja').hidden = !$('#caja').hidden;
  $('#ver').textContent = $('#caja').hidden ? 'Ver las normativas' : 'Ocultar las normativas';
};

const staff = [
  ['Davis⚡','offdeivid.','Owner','Por abrir las puertas y sostener el server incluso en los días difíciles.'],
  ['alex','alex102358','Sr. Admin','Por ser mano derecha y poner orden cuando hace falta.'],
  ['🐼','0x44594c414e','Jr. Admin','Por estar atento y dar una mano a quien la necesita.'],
  ['Yosee','22_yosee','Sr. Mod','Por moderar y también por vivir el rol como un jugador más.'],
  ['Dante','dante66801','Sr. Sop','Por el soporte y por las risas que nunca faltan.'],
  ['Eduoje897','exe096_','Sop.','Por responder dudas con paciencia.'],
  ['benja5302','','Jr. Mod','Por cuidar que cada escena se juegue en paz.'],
  ['rodrigo_rbl.02','','Jr. Sop','Por sumar ganas y compromiso al soporte.'],
  ['Santiagovac1232','santiagodiaz5422','Jr. Sop','Por estar cuando alguien pide ayuda.'],
  ['Wewen150','nehuen9oo_87561','Jr. Sop','Por poner su tiempo para que todo funcione.'],
  ['Liam','liam_12092','Helper','Por recibir a los nuevos y hacerlos sentir en casa.']
];
$('#equipo').innerHTML = staff.map(([n,u,r,t]) => `<button class="tarjeta"><span class="datos"><h3>${n}</h3>${r}<br><small>${u}</small></span><span class="texto">${t}</span></button>`).join('');
document.querySelectorAll('.tarjeta').forEach(c => c.onclick = () => c.classList.toggle('abierta'));

const fotos = typeof FOTOS === 'undefined' ? [] : FOTOS;
$('#galeria').innerHTML = fotos.map(f => `<img src="${f}" alt="Foto de la comunidad">`).join('');
$('#galeria').onclick = e => { if (e.target.src) { $('#visor img').src = e.target.src; $('#visor').style.display = 'grid'; } };
$('#visor').onclick = () => $('#visor').style.display = 'none';

$('#sirena').onclick = () => {
  const audio = new AudioContext(), osc = audio.createOscillator(), vol = audio.createGain();
  vol.gain.value = .08;
  osc.connect(vol).connect(audio.destination);
  for (let i = 0; i < 8; i++) osc.frequency.setValueAtTime(i % 2 ? 960 : 700, audio.currentTime + i * .4);
  osc.start(); osc.stop(audio.currentTime + 3.2);
  document.body.classList.add('alarma');
  osc.onended = () => { document.body.classList.remove('alarma'); audio.close(); };
};

const frases = ['Una gran ciudad se construye con grandes historias.', 'Cada rol bien jugado mejora la experiencia de todos.', 'Ganar una escena importa menos que disfrutarla juntos.', 'Siempre hay lugar para quien quiere sumar.'];
let f = 0;
const frase = () => $('#frase').textContent = frases[f++ % frases.length];
frase(); setInterval(frase, 5000);

const capas = document.querySelectorAll('.capa');
let n = 0;
function fondo() {
  capas[n % 2].style.backgroundImage = `url(fondo${n % 4 + 1}.png)`;
  capas[n % 2].classList.add('ver');
  capas[(n + 1) % 2].classList.remove('ver');
  n++;
}
fondo(); setInterval(fondo, 6000);