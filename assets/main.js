// OPTIS · JS mínimo, sin dependencias ni terceros.
(function () {
  // Animación de entrada al hacer scroll (solo si hay IntersectionObserver y no se pide menos movimiento).
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !calm) {
    document.documentElement.classList.add('js');
    var targets = document.querySelectorAll('.section .card, .section .panel, .section .feature, .section .cta-box, .section .steps-big li, .section .faq details');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var form = document.getElementById('contact-form');
  if (!form) return;
  var error = document.getElementById('form-error');
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var get = function (id) { return (document.getElementById(id).value || '').trim(); };
    var problems = [];
    if (!get('f-name')) problems.push('el nombre');
    if (!get('f-message')) problems.push('el mensaje');
    var email = get('f-email');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) problems.push('un email válido');
    if (!document.getElementById('f-consent').checked) problems.push('aceptar la política de privacidad');
    if (problems.length) {
      error.textContent = 'Revisa: ' + problems.join(', ') + '.';
      error.hidden = false;
      return;
    }
    error.hidden = true;
    var text = 'Hola OPTIS, os escribo desde la web.\n\n' +
      'Nombre: ' + get('f-name') + '\n' +
      (get('f-company') ? 'Empresa: ' + get('f-company') + '\n' : '') +
      (email ? 'Email: ' + email + '\n' : '') +
      'Me interesa: ' + get('f-interest') + '\n\n' +
      get('f-message') + '\n\n' +
      '(He aceptado la política de privacidad de optis.es)';
    var via = event.submitter && event.submitter.value;
    if (via === 'whatsapp') {
      window.open('https://wa.me/34614851507?text=' + encodeURIComponent(text), '_blank', 'noopener');
      return;
    }
    var subject = 'Consulta desde optis.es: ' + get('f-interest');
    window.location.href = 'mailto:info@optis.es?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(text.replace(/\n/g, '\r\n'));
  });
})();
