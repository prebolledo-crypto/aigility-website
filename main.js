document.getElementById('year').textContent = new Date().getFullYear();

const menuToggle = document.getElementById('menuToggle');
const siteNav = document.querySelector('.site-nav');
menuToggle?.addEventListener('click', () => siteNav.classList.toggle('open'));
siteNav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => siteNav.classList.remove('open')));

const form = document.getElementById('contactForm');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const nombre = fd.get('nombre') || '';
  const empresa = fd.get('empresa') || '';
  const correo = fd.get('correo') || '';
  const mensaje = fd.get('mensaje') || '';

  const subject = `Solicitud de cotización - ${nombre}${empresa ? ' (' + empresa + ')' : ''}`;
  const body = `Nombre: ${nombre}\nEmpresa: ${empresa}\nCorreo: ${correo}\n\nMensaje:\n${mensaje}`;

  window.location.href = `mailto:ntoloza@aigility.cl?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
