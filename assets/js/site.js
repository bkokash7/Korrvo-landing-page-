(function () {
  'use strict';

  /* ── Mobile menu ──────────────────────────── */
  var ham = document.getElementById('ham');
  var mob = document.getElementById('mob');

  function setMenu(open) {
    if (!ham || !mob) return;
    mob.classList.toggle('open', open);
    ham.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (ham && mob) {
    ham.addEventListener('click', function () {
      setMenu(ham.getAttribute('aria-expanded') !== 'true');
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && ham.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        ham.focus();
      }
    });

    document.addEventListener('click', function (e) {
      if (ham.getAttribute('aria-expanded') !== 'true') return;
      if (!mob.contains(e.target) && !ham.contains(e.target)) setMenu(false);
    });

    window.matchMedia('(min-width: 960px)').addEventListener('change', function (e) {
      if (e.matches) setMenu(false);
    });
  }

  /* ── Copyright year ───────────────────────── */
  var year = String(new Date().getFullYear());
  Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) {
    el.textContent = year;
  });

  /* ── Contact form ─────────────────────────── */
  var form = document.getElementById('cform');
  if (!form) return;

  var ENDPOINT = 'https://formspree.io/f/xaqkepkj';
  var okNote = document.getElementById('form-ok');
  var errNote = document.getElementById('form-err');
  var btn = document.getElementById('send-btn');

  var FIELDS = [
    { id: 'cf-name',  message: 'Please enter your name.' },
    { id: 'cf-email', message: 'Please enter your email address.', check: isEmail, invalid: 'Please enter a valid email address.' },
    { id: 'cf-subj',  message: 'Please choose a topic.' },
    { id: 'cf-msg',   message: 'Please enter a message.' }
  ];

  function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function showError(field, text) {
    var input = document.getElementById(field.id);
    var slot = document.getElementById('err-' + field.id);
    input.setAttribute('aria-invalid', 'true');
    if (slot) {
      slot.textContent = text;
      slot.hidden = false;
    }
  }

  function clearError(field) {
    var input = document.getElementById(field.id);
    var slot = document.getElementById('err-' + field.id);
    input.removeAttribute('aria-invalid');
    if (slot) {
      slot.textContent = '';
      slot.hidden = true;
    }
  }

  function validate() {
    var firstInvalid = null;

    FIELDS.forEach(function (field) {
      var input = document.getElementById(field.id);
      var value = input.value.trim();

      clearError(field);

      if (!value) {
        showError(field, field.message);
        if (!firstInvalid) firstInvalid = input;
      } else if (field.check && !field.check(value)) {
        showError(field, field.invalid);
        if (!firstInvalid) firstInvalid = input;
      }
    });

    return firstInvalid;
  }

  FIELDS.forEach(function (field) {
    var input = document.getElementById(field.id);
    if (!input) return;
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') clearError(field);
    });
    input.addEventListener('change', function () {
      if (input.getAttribute('aria-invalid') === 'true') clearError(field);
    });
  });

  function finish(note) {
    form.hidden = true;
    note.classList.add('show');
    note.focus();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var firstInvalid = validate();
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Sending…';

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: document.getElementById('cf-name').value.trim(),
        email: document.getElementById('cf-email').value.trim(),
        topic: document.getElementById('cf-subj').value,
        message: document.getElementById('cf-msg').value.trim()
      })
    }).then(function (r) {
      finish(r.ok ? okNote : errNote);
    }).catch(function () {
      finish(errNote);
    });
  });
})();
