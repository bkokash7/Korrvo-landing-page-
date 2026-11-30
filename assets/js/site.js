(function () {
  'use strict';

  /* ── Loop demo (home page) ────────────────── */
  var lane = document.getElementById('lane');
  if (lane) {
    // The lane shows 48 seconds of an 8 second recording on loop.
    var SPAN = 48, REC = 8, PASSES = 6;
    var readout = document.getElementById('readout');
    var gapButtons = document.querySelectorAll('#demo .seg button');
    var voices = [], gaps = [];

    for (var i = 0; i < PASSES; i++) {
      var v = document.createElement('div');
      v.className = 'tl__bar tl__bar--voice';
      v.innerHTML = '<span>Listen</span>';
      var g = document.createElement('div');
      g.className = 'tl__bar tl__bar--gap';
      g.innerHTML = '<span>Recite</span>';
      lane.appendChild(v);
      lane.appendChild(g);
      voices.push(v);
      gaps.push(g);
    }

    var pct = function (sec) { return (sec / SPAN * 100) + '%'; };

    var render = function (gap) {
      var laneWidth = lane.getBoundingClientRect().width;
      var px = function (sec) { return sec / SPAN * laneWidth; };
      for (var n = 0; n < PASSES; n++) {
        var start = n * (REC + gap);
        voices[n].style.left = pct(start);
        voices[n].style.width = pct(REC);
        voices[n].classList.toggle('is-tiny', px(REC) < 52);
        gaps[n].style.left = pct(start + REC);
        gaps[n].style.width = pct(gap);
        gaps[n].classList.toggle('is-empty', gap === 0);
        gaps[n].classList.toggle('is-tiny', px(gap) < 56);
      }
      var perWalk = Math.floor(600 / (REC + gap));
      var lead = gap === 0
        ? 'An 8 second recording with no gap. The verse plays back to back.'
        : gap === REC
          ? 'An 8 second recording, with a gap to match. You hear the verse, then get <strong>8 seconds</strong> to say it back.'
          : 'An 8 second recording with a <strong>' + gap + ' second</strong> gap. You hear the verse, then get a short pause before it plays again.';
      readout.innerHTML = lead + ' On a 10 minute walk, that is <strong>' + perWalk + ' times</strong> through.';
    };

    var currentGap = function () {
      var on = document.querySelector('#demo .seg [aria-pressed="true"]');
      return on ? +on.getAttribute('data-gap') : REC;
    };

    Array.prototype.forEach.call(gapButtons, function (b) {
      b.addEventListener('click', function () {
        Array.prototype.forEach.call(gapButtons, function (x) {
          x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
        });
        render(+b.getAttribute('data-gap'));
      });
    });
    window.addEventListener('resize', function () { render(currentGap()); });
    render(currentGap());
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
