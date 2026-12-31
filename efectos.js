(() => {
const q = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
const menu = q('#menu'), links = q('#links');
menu.onclick = () => menu.setAttribute('aria-expanded', links.classList.toggle('abierto'));
links.addEventListener('click', () => links.classList.remove('abierto'));

addEventListener('scroll', () => {
  q('#progreso').style.width = scrollY / Math.max(1, document.body.scrollHeight - innerHeight) * 100 + '%';
  all('.capa').forEach(c => c.style.setProperty('--y', Math.min(scrollY, innerHeight) * .12 + 'px'));
  let id = '';
  all('section').forEach(s => { if (s.getBoundingClientRect().top < innerHeight / 2) id = s.id; });
  all('#links a').forEach(a => a.classList.toggle('activo', a.hash === '#' + id));
}, { passive: true });

// Revelado: se observa el padre, porque un elemento recortado por completo no se detecta
const ver = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.querySelectorAll(':scope > .revela').forEach(x => x.classList.remove('oculto'));
  ver.unobserve(e.target);
}), { threshold: .05 });
all('.revela').forEach(x => { x.classList.add('oculto'); ver.observe(x.parentElement); });

// Foto por facción: faccion-pcba.png, faccion-pfa.png, etc. Sin ella se usa fondo3
const foto = () => {
  const activo = q('#pestanas .activo');
  if (activo) q('#ficha').style.setProperty('--fac', `url(faccion-${activo.textContent.toLowerCase()}.png)`);
};
q('#pestanas').addEventListener('click', foto);
foto();

const cats = { Todas: null, Convivencia: [0, 17, 18, 19], Conducta: [1, 3, 4, 5, 6, 7, 8, 9], 'En la ciudad': [2, 10, 11, 12, 13], Facciones: [14, 15, 16] };
const todas = all('#lista li').map(li => li.textContent);
let cat = 'Todas';
const filtrar = () => all('#lista li').forEach(li => li.hidden = !!cats[cat] && !cats[cat].includes(todas.indexOf(li.textContent)));
for (const nombre in cats) {
  const b = document.createElement('button');
  b.textContent = nombre;
  if (nombre === cat) b.className = 'activo';
  b.onclick = () => { cat = nombre; all('#categorias button').forEach(x => x.classList.toggle('activo', x === b)); filtrar(); };
  q('#categorias').append(b);
}
q('#buscar').addEventListener('input', filtrar);

const fotos = all('#galeria img'), visor = q('#visor');
let i = 0;
const abrir = n => { i = (n + fotos.length) % fotos.length; q('#visor img').src = fotos[i].src; visor.style.display = 'flex'; };
q('#galeria').onclick = e => { const n = fotos.indexOf(e.target); if (n >= 0) abrir(n); };
visor.onclick = e => e.target.dataset.p ? abrir(i + +e.target.dataset.p) : visor.style.display = 'none';
addEventListener('keydown', e => {
  if (visor.style.display !== 'flex') return;
  if (e.key === 'Escape') visor.style.display = 'none';
  if (e.key === 'ArrowLeft') abrir(i - 1);
  if (e.key === 'ArrowRight') abrir(i + 1);
});
})();
