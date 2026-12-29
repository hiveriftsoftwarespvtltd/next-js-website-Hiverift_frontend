/* HiveRift Standalone Runtime (Replaces WP AJAX, Search, Forms, Newsletter & Media Reveal) */
(function () {
  'use strict';

  function initNewsletterForms() {
    var forms = document.querySelectorAll('#mc-embedded-subscribe-form, form.hiverift-newsletter-form, form[action*="/api/newsletter"]');
    forms.forEach(function (form) {
      if (form.dataset.hrBound) return;
      form.dataset.hrBound = '1';
      form.removeAttribute('target');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = form.querySelector('input[type="email"]');
        var email = input ? input.value.trim() : '';
        var respBox = form.querySelector('#mce-responses, .hr-form-feedback');
        if (!respBox) {
          respBox = document.createElement('div');
          respBox.className = 'hr-form-feedback';
          form.appendChild(respBox);
        }
        fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email })
        })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            if (data && data.ok) {
              respBox.className = 'hr-form-feedback ok';
              respBox.textContent = data.message || 'Thank you for subscribing to HiveRift updates!';
              if (input) input.value = '';
            } else {
              respBox.className = 'hr-form-feedback err';
              respBox.textContent = (data && data.error) || 'Please enter a valid email address.';
            }
          })
          .catch(function () {
            respBox.className = 'hr-form-feedback err';
            respBox.textContent = 'Could not submit right now. Please try again.';
          });
      });
    });
  }

  function initContactForms() {
    var forms = document.querySelectorAll('form.wpcf7-form, form.hiverift-contact-form, form[action*="/api/contact"]');
    forms.forEach(function (form) {
      if (form.dataset.hrBound) return;
      form.dataset.hrBound = '1';
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var fd = new FormData(form);
        var payload = {};
        fd.forEach(function (val, key) { payload[key] = val; });
        var respBox = form.querySelector('.wpcf7-response-output, .hr-form-feedback');
        if (!respBox) {
          respBox = document.createElement('div');
          form.appendChild(respBox);
        }
        fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            if (data && data.ok) {
              respBox.className = 'hr-form-feedback ok';
              respBox.style.display = 'block';
              respBox.textContent = data.message;
              form.reset();
            } else {
              respBox.className = 'hr-form-feedback err';
              respBox.style.display = 'block';
              respBox.textContent = (data && data.error) || 'Please check your details and try again.';
            }
          })
          .catch(function () {
            respBox.className = 'hr-form-feedback err';
            respBox.style.display = 'block';
            respBox.textContent = 'Network error. Please call +91 88149 30229 or email info@hiverift.com.';
          });
      });
    });
  }

  function initLiveSearch() {
    var searchOuter = document.getElementById('search-outer');
    if (!searchOuter) return;
    var form = searchOuter.querySelector('form');
    var input = searchOuter.querySelector('input[type="text"], input[name="s"]');
    if (!form || !input) return;

    form.setAttribute('action', '/search/');
    input.setAttribute('name', 'q');
    input.setAttribute('autocomplete', 'off');

    var container = searchOuter.querySelector('#search-box .col');
    var resultsBox = document.getElementById('hr-live-search-results');
    if (!resultsBox && container) {
      resultsBox = document.createElement('div');
      resultsBox.id = 'hr-live-search-results';
      container.appendChild(resultsBox);
    }

    var timer = null;
    input.addEventListener('input', function () {
      var q = input.value.trim();
      clearTimeout(timer);
      if (!q) {
        if (resultsBox) resultsBox.innerHTML = '';
        return;
      }
      timer = setTimeout(function () {
        fetch('/api/search?limit=9&q=' + encodeURIComponent(q))
          .then(function (r) { return r.json(); })
          .then(function (data) {
            if (!resultsBox) return;
            if (!data.results || !data.results.length) {
              resultsBox.innerHTML = '<div class="hr-search-card"><span class="hr-search-title">No matching pages found for "' + q.replace(/</g, '&lt;') + '"</span></div>';
              return;
            }
            resultsBox.innerHTML = data.results.map(function (it) {
              return (
                '<a class="hr-search-card" href="' + it.url + '">' +
                '<span class="hr-search-cat">' + (it.category || 'Page') + '</span>' +
                '<span class="hr-search-title">' + it.title + '</span>' +
                (it.description ? '<span class="hr-search-desc">' + it.description.slice(0, 95) + '</span>' : '') +
                '</a>'
              );
            }).join('');
          })
          .catch(function () {});
      }, 180);
    });
  }

  function hydrateLazyMedia() {
    document.querySelectorAll('video source[data-nectar-video-src]').forEach(function (srcEl) {
      if (!srcEl.getAttribute('src')) {
        srcEl.setAttribute('src', srcEl.getAttribute('data-nectar-video-src'));
        var v = srcEl.closest('video');
        if (v && typeof v.load === 'function') {
          try {
            v.load();
            if (v.hasAttribute('autoplay') || v.closest('.active')) {
              v.play().catch(function () {});
            }
          } catch (_) {}
        }
      }
    });
    document.querySelectorAll('img[data-nectar-img-src], img.nectar-lazy').forEach(function (img) {
      var realSrc = img.getAttribute('data-nectar-img-src');
      if (realSrc && (!img.getAttribute('src') || img.getAttribute('src').indexOf('data:image/svg+xml') === 0)) {
        img.setAttribute('src', realSrc);
      }
      img.classList.remove('nectar-lazy');
      img.classList.add('loaded');
    });
    document.querySelectorAll('.nectar-lazy-wrap').forEach(function (wrap) {
      wrap.classList.add('loaded');
    });
  }

  function initStickyMediaSwitcher() {
    var root = document.querySelector('#features .nectar-sticky-media-sections');
    if (!root) return;
    var wraps = root.querySelectorAll('.nectar-sticky-media-section__media-wrap');
    // Native Salient sticky media uses 1 media-wrap per section; observe class transitions & keep videos playing.
    if (wraps.length > 1) {
      var mo = new MutationObserver(function () {
        wraps.forEach(function (w) {
          var v = w.querySelector('video');
          if (!v) return;
          if (w.classList.contains('active')) {
            if (v.paused) {
              try { v.play().catch(function () {}); } catch (_) {}
            }
          }
        });
      });
      wraps.forEach(function (w) {
        mo.observe(w, { attributes: true, attributeFilter: ['class'] });
      });
      return;
    }

    var mediaWrap = wraps[0];
    var medias = mediaWrap ? mediaWrap.querySelectorAll('.nectar-sticky-media-section__media') : [];
    var sections = root.querySelectorAll('.nectar-sticky-media-section__content-section');
    if (!medias.length || !sections.length) return;

    var currentIdx = -1;
    function activate(idx) {
      if (mediaWrap) {
        mediaWrap.classList.add('active');
        mediaWrap.style.opacity = '1';
        mediaWrap.style.visibility = 'visible';
      }
      if (idx === currentIdx) return;
      currentIdx = idx;
      medias.forEach(function (m, i) {
        if (i === idx) {
          m.classList.add('hr-active-media');
          m.classList.remove('hr-hidden-media');
          var v = m.querySelector('video');
          if (v && typeof v.play === 'function') {
            v.play().catch(function () {});
          }
        } else {
          m.classList.remove('hr-active-media');
          m.classList.add('hr-hidden-media');
        }
      });
    }

    function updateActiveFromScroll() {
      var anchorY = window.innerHeight * 0.45;
      var bestIdx = 0;
      var bestDist = Infinity;
      sections.forEach(function (sec, idx) {
        if (idx >= medias.length) return;
        var rect = sec.getBoundingClientRect();
        var center = rect.top + rect.height * 0.5;
        var dist = Math.abs(center - anchorY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      activate(bestIdx);
    }

    activate(0);
    var ticking = false;
    function onScrollOrResize() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        updateActiveFromScroll();
      });
    }
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
  }

  function initPostGridFilters() {
    document.querySelectorAll('.nectar-post-grid-wrap').forEach(function (wrap) {
      var filterLinks = wrap.querySelectorAll('.nectar-post-grid-filters a[data-filter]');
      var items = Array.from(wrap.querySelectorAll('.nectar-post-grid-item'));
      if (!items.length) return;

      var batchSize = parseInt(wrap.getAttribute('data-hr-batch') || '8', 10);
      if (!batchSize || isNaN(batchSize)) batchSize = 8;
      var activeFilter = '-1';
      var shownLimit = batchSize;

      function itemMatches(item, filterKey) {
        if (filterKey === '-1' || filterKey === 'all') return true;
        var catsAttr = (item.getAttribute('data-hr-cats') || '').toLowerCase();
        var catClasses = Array.from(item.querySelectorAll('.meta-category a')).map(function (a) {
          return (a.className + ' ' + a.textContent).toLowerCase();
        }).join(' ');
        return (catsAttr + ' ' + catClasses).indexOf(filterKey) !== -1;
      }

      function ensureLoadMoreWrap() {
        var lmWrap = wrap.querySelector('.load-more-wrap');
        if (!lmWrap && wrap.getAttribute('data-load-more-text')) {
          lmWrap = document.createElement('div');
          lmWrap.className = 'load-more-wrap';
          var btn = document.createElement('a');
          btn.href = '#';
          btn.setAttribute('role', 'button');
          btn.className = 'load-more';
          btn.textContent = wrap.getAttribute('data-load-more-text') || 'Load More';
          lmWrap.appendChild(btn);
          wrap.appendChild(lmWrap);
        }
        return lmWrap;
      }

      function applyView() {
        var matched = items.filter(function (it) { return itemMatches(it, activeFilter); });
        items.forEach(function (it) {
          it.classList.add('hr-pg-hidden');
          it.style.display = 'none';
        });
        matched.forEach(function (it, idx) {
          if (idx < shownLimit) {
            it.classList.remove('hr-pg-hidden');
            it.style.display = '';
            it.classList.add('animated-in');
          }
        });
        var lmWrap = ensureLoadMoreWrap();
        if (lmWrap) {
          if (matched.length > shownLimit) {
            lmWrap.classList.remove('inactive', 'hr-all-loaded');
            wrap.classList.remove('all-loaded');
          } else {
            lmWrap.classList.add('inactive', 'hr-all-loaded');
            wrap.classList.add('all-loaded');
          }
        }
      }

      // Initialize initial batch if pagination is load-more
      var settingsAttr = wrap.getAttribute('data-el-settings') || '';
      if (settingsAttr.indexOf('"load-more"') !== -1 || wrap.hasAttribute('data-hr-batch')) {
        applyView();
        // Re-sync right after Salient init.js injects .load-more-wrap
        setTimeout(applyView, 120);
        window.addEventListener('load', applyView, { once: true });
      }

      // Capture-phase delegation handles both filter clicks and Load More without WP AJAX
      wrap.addEventListener('click', function (e) {
        var filterLink = e.target.closest('.nectar-post-grid-filters a[data-filter]');
        if (filterLink) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          activeFilter = (filterLink.getAttribute('data-filter') || '-1').toLowerCase();
          shownLimit = batchSize;
          filterLinks.forEach(function (a) { a.classList.remove('active'); });
          filterLink.classList.add('active');
          applyView();
          return;
        }
        var loadMoreBtn = e.target.closest('.load-more-wrap .load-more');
        if (loadMoreBtn) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          shownLimit += batchSize;
          applyView();
          try { window.dispatchEvent(new Event('resize')); } catch (_) {}
        }
      }, true);
    });
  }

  function boot() {
    initNewsletterForms();
    initContactForms();
    initLiveSearch();
    hydrateLazyMedia();
    initStickyMediaSwitcher();
    initPostGridFilters();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
