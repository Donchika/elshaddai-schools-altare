'use strict';
document.documentElement.classList.add('js');

/* Hero photo slideshow: 4.5s crossfade, arrows + dots, pause on
   hover/focus/touch, no auto-advance for reduced-motion users. */
(function () {
  var box = document.getElementById('slideshow');
  if (!box) return;
  var slides = Array.prototype.slice.call(box.querySelectorAll('.slide'));
  var caption = document.getElementById('slide-caption');
  var dotsBox = document.getElementById('slide-dots');
  if (!slides.length) return;

  var captions = slides.map(function (s) {
    var img = s.querySelector('img');
    return img ? img.alt : '';
  });

  var dots = captions.map(function (text, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'slide-dot' + (i === 0 ? ' is-active' : '');
    b.setAttribute('aria-label', 'Show photo ' + (i + 1) + ': ' + text);
    b.addEventListener('click', function () { go(i); restart(); });
    dotsBox.appendChild(b);
    return b;
  });

  var index = 0;
  var timer = null;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function go(i) {
    index = (i + slides.length) % slides.length;
    slides.forEach(function (s, j) { s.classList.toggle('is-active', j === index); });
    dots.forEach(function (d, j) { d.classList.toggle('is-active', j === index); });
    if (caption) caption.textContent = captions[index];
  }
  function start() {
    if (reduced || timer) return;
    timer = window.setInterval(function () { go(index + 1); }, 4500);
  }
  function stop() {
    if (timer) { window.clearInterval(timer); timer = null; }
  }
  function restart() { stop(); start(); }

  box.querySelector('.slide-prev').addEventListener('click', function () { go(index - 1); restart(); });
  box.querySelector('.slide-next').addEventListener('click', function () { go(index + 1); restart(); });

  box.addEventListener('mouseenter', stop);
  box.addEventListener('mouseleave', start);
  box.addEventListener('focusin', stop);
  box.addEventListener('focusout', start);
  box.addEventListener('touchstart', stop, { passive: true });
  box.addEventListener('touchend', function () {
    window.setTimeout(start, 6000);
  }, { passive: true });

  go(0);
  start();
})();

/* Admission enquiry: builds a WhatsApp message on the visitor's phone.
   Nothing is stored on this website. */
(function () {
  var form = document.getElementById('enquiry-form');
  if (!form) return;
  var error = document.getElementById('form-error');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var parent = form.elements.parent.value.trim();
    var child = form.elements.child.value.trim();
    var klass = form.elements['class'].value.trim();
    var message = form.elements.message.value.trim();

    if (!parent || !klass) {
      error.hidden = false;
      (parent ? form.elements['class'] : form.elements.parent).focus();
      return;
    }
    error.hidden = true;

    var lines = [
      'Hello Elshaddai Schools, my name is ' + parent + '.',
      'I want to ask about admission' + (child ? ' for ' + child : '') + ' into ' + klass + '.'
    ];
    if (message) lines.push(message);

    window.open(
      'https://wa.me/2348068686217?text=' + encodeURIComponent(lines.join('\n')),
      '_blank',
      'noopener'
    );
  });
})();
