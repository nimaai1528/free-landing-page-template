/* Landing Page Template Pack — tiny helper script (no dependencies).
   Features: dark/light toggle (remembered), mobile menu, current year,
   copy-to-clipboard buttons, demo form message. Safe to delete if unused. */
(function () {
  'use strict';
  var root = document.documentElement;
  var KEY = 'lp-theme';

  // ---- Theme toggle ----
  function currentTheme() {
    var attr = root.getAttribute('data-theme');
    if (attr) return attr;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function syncToggle(btn) {
    var dark = currentTheme() === 'dark';
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
    if (!root.getAttribute('data-theme')) root.setAttribute('data-theme', currentTheme());
    syncToggle(btn);
    btn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      syncToggle(btn);
    });
  });

  // ---- Mobile navigation ----
  var navBtn = document.querySelector('[data-nav-toggle]');
  var nav = document.getElementById('site-nav');
  if (navBtn && nav) {
    navBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navBtn.setAttribute('aria-expanded', String(open));
      navBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { nav.classList.remove('is-open'); navBtn.setAttribute('aria-expanded', 'false'); navBtn.setAttribute('aria-label', 'Open menu'); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open'); navBtn.setAttribute('aria-expanded', 'false'); navBtn.setAttribute('aria-label', 'Open menu'); navBtn.focus();
      }
    });
  }

  // ---- Current year in footer ----
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // ---- Copy to clipboard: <button data-copy="#element-id"> ----
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = document.querySelector(btn.getAttribute('data-copy'));
      if (!target) return;
      var text = (target.value || target.textContent || '').trim();
      var status = document.getElementById(btn.getAttribute('aria-describedby') || '');
      function done(ok) {
        var label = btn.getAttribute('data-label') || btn.textContent;
        btn.setAttribute('data-label', label);
        btn.textContent = ok ? 'Copied!' : 'Select & copy';
        if (status) status.textContent = ok ? 'Copied to clipboard.' : 'Copy failed, please select the text manually.';
        setTimeout(function () { btn.textContent = label; }, 1800);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      } else {
        var r = document.createRange(); r.selectNodeContents(target);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
        done(ok);
      }
    });
  });

  // ---- Demo forms: <form data-demo-form> shows a message instead of submitting.
  // Remove the data-demo-form attribute once you connect a real form handler
  // (for example Netlify Forms, see README).
  document.querySelectorAll('form[data-demo-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = form.querySelector('[data-form-status]');
      if (msg) msg.textContent = 'Thanks! This is a demo form. Connect it to a form service to receive messages.';
      form.reset();
    });
  });
})();
