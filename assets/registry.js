// maw-studio — registry fetch stub.
//
// When Soul-Brews-Studio/maw-plugin-registry ships a registry.json with
// a stable schema, this module will fetch it client-side and render
// plugin cards into any element with [data-registry-slot].
//
// For now it is a stub: logs intent, renders a placeholder line so the
// page still reads naturally. No network calls, no deps.

(function () {
  'use strict';

  var REGISTRY_URL = 'https://raw.githubusercontent.com/Soul-Brews-Studio/maw-plugin-registry/main/registry.json';
  var WIRED = false; // flip to true once registry.json schema is stable.

  function placeholder(slot) {
    var el = document.createElement('p');
    el.className = 'registry-placeholder';
    var kind = slot.getAttribute('data-registry-slot') || 'plugins';
    el.textContent = '(' + kind + ' will render here once maw-plugin-registry ships a registry.json — see README.)';
    slot.appendChild(el);
  }

  function renderCard(plugin) {
    var card = document.createElement('article');
    card.className = 'plugin-card';

    var title = document.createElement('h3');
    title.textContent = plugin.name || 'unnamed';
    card.appendChild(title);

    var meta = document.createElement('p');
    meta.className = 'meta';
    meta.textContent = (plugin.author || 'unknown') + ' · v' + (plugin.version || '?');
    card.appendChild(meta);

    if (plugin.summary) {
      var summary = document.createElement('p');
      summary.textContent = plugin.summary;
      card.appendChild(summary);
    }

    var install = document.createElement('pre');
    var code = document.createElement('code');
    code.textContent = 'maw plugin install ' + (plugin.name || '<name>');
    install.appendChild(code);
    card.appendChild(install);

    return card;
  }

  function render(slots, plugins) {
    for (var i = 0; i < slots.length; i++) {
      var slot = slots[i];
      var grid = document.createElement('div');
      grid.className = 'plugin-grid';
      for (var j = 0; j < plugins.length; j++) {
        grid.appendChild(renderCard(plugins[j]));
      }
      slot.appendChild(grid);
    }
  }

  function boot() {
    var slots = document.querySelectorAll('[data-registry-slot]');
    if (!slots.length) return;

    if (!WIRED) {
      console.log('[maw-studio] registry fetch will be wired when maw-plugin-registry ships — placeholder only for now.');
      for (var i = 0; i < slots.length; i++) placeholder(slots[i]);
      return;
    }

    fetch(REGISTRY_URL)
      .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)); })
      .then(function (data) { render(slots, data.plugins || []); })
      .catch(function (err) {
        console.warn('[maw-studio] registry fetch failed:', err);
        for (var i = 0; i < slots.length; i++) placeholder(slots[i]);
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
