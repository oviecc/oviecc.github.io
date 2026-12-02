document.querySelectorAll('.js-email').forEach(function(el) {
  var addr = el.dataset.user + '@' + el.dataset.domain;
  el.href = 'mailto:' + addr;
  var handle = el.querySelector('.contact-handle');
  if (handle) handle.textContent = addr;
});

// The phone number is never in this page: it's added only from a private link, ovie.cc/#phone=+234…
function showPhone() {
  var pp = document.querySelector('.js-print-phone');
  var m = location.hash.match(/phone=([^&]*)/);
  var phone = m ? decodeURIComponent(m[1]) : '';
  var ok = pp && phone && /^[+0-9 ()-]{7,20}$/.test(phone);
  if (pp) {
    pp.textContent = ok ? phone : '';
    pp.hidden = !ok;
  }
}
showPhone();
window.addEventListener('hashchange', showPhone); // added to a page already open

window.addEventListener('beforeprint', function () { document.title = 'Ovie Ukorigho'; });
window.addEventListener('afterprint', function () { document.title = 'Ovie'; });

var pe = document.querySelector('.js-print-email');
if (pe) {
  pe.textContent = 'ovi' + 'ecc' + '@' + 'proton.me';
  pe.href = 'mailto:' + pe.textContent;
}

