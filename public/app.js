'use strict';
document.documentElement.classList.add('js');

// Current year in footer
var yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Header shadow on scroll
var header = document.querySelector('.site-header');
function onScroll() {
  if (header) header.classList.toggle('scrolled', window.scrollY > 8);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile navigation
var toggle = document.getElementById('navToggle');
var nav = document.getElementById('siteNav');
if (toggle && nav) {
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    }
  });
}

// Reveal-on-scroll animation (content stays visible without JS)
var revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(function (el) { observer.observe(el); });
} else {
  revealEls.forEach(function (el) { el.classList.add('in'); });
}

// Admission enquiry -> WhatsApp. Nothing is sent to or stored on this website.
var form = document.getElementById('enquiryForm');
if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = document.getElementById('parentName').value.trim();
    var childClass = document.getElementById('childClass').value.trim();
    var message = document.getElementById('message').value.trim();
    var error = document.getElementById('formError');

    if (!name || !childClass) {
      if (error) error.hidden = false;
      (!name ? document.getElementById('parentName') : document.getElementById('childClass')).focus();
      return;
    }
    if (error) error.hidden = true;

    var lines = [
      'Hello Elshaddai Schools, I want to ask about admission.',
      'My name: ' + name,
      'Class: ' + childClass
    ];
    if (message) lines.push('Message: ' + message);

    var url = 'https://wa.me/2348068686217?text=' + encodeURIComponent(lines.join('\n'));
    window.open(url, '_blank', 'noopener');
  });
}
