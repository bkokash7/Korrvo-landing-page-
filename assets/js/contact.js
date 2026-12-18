/* Contact page only. The email address is kept out of every page's source so crawlers
   cannot collect it. It is put together here when a visitor presses the button.
   To change an address, replace its numbers: each one is a character code XOR 83. */
(function () {
  var KEY = 83, BOX = { info: [58,61,53,60,19,56,60,33,33,37,60,43,125,48,60,62] };
  Array.prototype.forEach.call(document.querySelectorAll('[data-show-email]'), function (btn) {
    btn.hidden = false;
    btn.addEventListener('click', function (e) {
      if (!e.isTrusted || navigator.webdriver) return;
      var a = BOX[btn.getAttribute('data-show-email')].map(function (n) { return String.fromCharCode(n ^ KEY); }).join('');
      var link = document.createElement('a');
      link.className = btn.className;
      link.href = 'mailto:' + a;
      link.textContent = a;
      link.style.textTransform = 'none';
      btn.parentNode.replaceChild(link, btn);
      link.focus();
    });
  });
})();
