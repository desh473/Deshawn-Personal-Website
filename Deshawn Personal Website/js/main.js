/* DeshAloof Productions interactions: mobile navigation, gallery filters and form validation. */
(function () {
  'use strict';

  // Update the copyright year on every page.
  document.querySelectorAll('[data-year]').forEach(function (node) {
    node.textContent = new Date().getFullYear();
  });

  // Mobile navigation toggle. The controls exist on every page.
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Filter portfolio cards by their data-category values.
  var chips = document.querySelectorAll('.chip');
  var items = document.querySelectorAll('.gallery-card');
  var status = document.getElementById('filter-status');
  if (chips.length && items.length) {
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var filter = chip.dataset.filter;
        var shown = 0;
        chips.forEach(function (button) {
          var active = button === chip;
          button.classList.toggle('is-active', active);
          button.setAttribute('aria-pressed', String(active));
        });
        items.forEach(function (item) {
          var categories = (item.dataset.category || '').split(' ');
          var match = filter === 'all' || categories.indexOf(filter) !== -1;
          item.hidden = !match;
          if (match) shown += 1;
        });
        if (status) status.textContent = 'Showing ' + shown + ' project' + (shown === 1 ? '' : 's') + '.';
      });
    });
  }

  // Preselect a service when a link contains a data-interest attribute.
  document.querySelectorAll('[data-interest]').forEach(function (link) {
    link.addEventListener('click', function () {
      var interest = document.getElementById('interest');
      if (interest) interest.value = link.dataset.interest;
    });
  });

  // Demo form validation. No backend is connected, so this does not send data.
  var form = document.querySelector('.contact-form');
  var message = document.getElementById('form-status');
  if (form && message) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var invalidFields = [];
      form.querySelectorAll('[required]').forEach(function (field) {
        var invalid = !field.value.trim() ||
          (field.type === 'email' && !/^\S+@\S+\.\S+$/.test(field.value));
        field.setAttribute('aria-invalid', String(invalid));
        if (invalid) invalidFields.push(field.labels[0].textContent.replace('*', '').trim());
      });
      if (invalidFields.length) {
        message.className = 'form-status error';
        message.textContent = 'Please check: ' + invalidFields.join(', ') + '.';
        return;
      }
      message.className = 'form-status ok';
      message.textContent = 'Thanks, ' + form.elements.name.value.trim() +
        '. Your details passed the demo validation. Please email deshaloof@gmail.com to submit your inquiry.';
      form.reset();
      form.querySelectorAll('[aria-invalid]').forEach(function (field) {
        field.removeAttribute('aria-invalid');
      });
    });
  }
})();