/* Elumalai Wood and Furnitures – shared behaviour for every page */
(function () {
  document.documentElement.classList.add('js');
  var PHONE = '917708842001', BRAND = 'Elumalai Wood and Furnitures';
  var D = window.ED_DATA || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  /* ---------- storage (survives page changes) ---------- */
  function load(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var cart = load('ed_cart'), wish = load('ed_wish');

  function find(c) { return D.filter(function (d) { return d.code === c; })[0]; }
  function wa(t) { return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(t); }
  function abs(p) { try { return /^https?:/.test(location.href) ? new URL(p, location.href).href : ''; } catch (e) { return ''; } }
  function msg(ds, note, extra) {
    var m = 'Hello ' + BRAND + ', I am interested in ' + (ds.length > 1 ? 'these door designs:\n' : 'this door design:\n') +
      ds.map(function (d) { return '- ' + d.code + ' ' + d.name; }).join('\n');
    if (extra) m += '\n' + extra;
    if (note) m += '\nSize / notes: ' + note;
    if (ds.length === 1) { var u = abs(ds[0].page); if (u) m += '\nSeen here: ' + u; }
    return m + '\nPlease share the price and details.';
  }
  function toast(t) {
    var e = $('#toast'); if (!e) return;
    e.textContent = t; e.classList.add('on'); clearTimeout(toast.t);
    toast.t = setTimeout(function () { e.classList.remove('on'); }, 1900);
  }
  var GEN = wa('Hello ' + BRAND + ', I would like to enquire about your wooden doors.');
  $$('[data-gen]').forEach(function (a) { a.href = GEN; });
  $$('[data-ask]').forEach(function (a) { a.href = wa('Hello ' + BRAND + ', ' + a.dataset.ask); });
  $$('[data-wacode]').forEach(function (a) { var d = find(a.dataset.wacode); if (d) a.href = wa(msg([d])); });

  /* ---------- mobile menu ---------- */
  var menu = $('#menuBtn'), nav = $('#nav');
  if (menu) menu.onclick = function () { nav.classList.toggle('open'); menu.setAttribute('aria-expanded', nav.classList.contains('open')); };

  /* ---------- wishlist + enquiry list ---------- */
  function counts() {
    $('#wishN').textContent = Object.keys(wish).length;
    $('#cartN').textContent = Object.keys(cart).length;
  }
  function paintHearts() {
    $$('[data-w]').forEach(function (b) {
      var on = !!wish[b.dataset.w]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    });
  }
  function toggleWish(c) {
    if (wish[c]) delete wish[c]; else wish[c] = 1;
    save('ed_wish', wish); counts(); paintHearts();
    toast(wish[c] ? 'Saved to your designs' : 'Removed from saved');
    if (window.__shopApply) window.__shopApply();
  }
  function sel() { return D.filter(function (d) { return cart[d.code]; }); }
  function drawerRender(bump) {
    var s = sel();
    $('#items').innerHTML = s.length ? s.map(function (d) {
      return '<div class="item"><img src="' + d.src + '" alt=""><div><b><a href="' + d.page + '">' + d.name + '</a></b><span>' + d.code +
        '</span></div><button class="rm" data-rm="' + d.code + '" aria-label="Remove ' + d.name + '">×</button></div>';
    }).join('') : '<p class="empty">Your enquiry list is empty. Tap the cart button on a door to add it.</p>';
    $('#sendWa').href = s.length ? wa(msg(s, $('#dnote').value.trim())) : GEN;
    counts();
    if (bump) { var b = $('#cartN'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
    syncLb();
  }
  function addCart(c) { cart[c] = 1; save('ed_cart', cart); drawerRender(true); toast(find(c).name + ' added to enquiry list'); }
  function delCart(c) { delete cart[c]; save('ed_cart', cart); drawerRender(); }
  function drawer(o) { $('#drawer').classList.toggle('on', o); $('#ov').classList.toggle('on', o); }
  $('#cartBtn').onclick = function () { drawer(true); };
  $('#dclose').onclick = $('#ov').onclick = function () { drawer(false); };
  $('#dnote').addEventListener('input', function () { drawerRender(); });
  $('#items').addEventListener('click', function (e) { var r = e.target.closest('[data-rm]'); if (r) delCart(r.dataset.rm); });

  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-a]'), w = e.target.closest('[data-w]'), t = e.target.closest('[data-toggle-cart]');
    if (a) addCart(a.dataset.a);
    if (w) toggleWish(w.dataset.w);
    if (t) { var c = t.dataset.toggleCart; cart[c] ? delCart(c) : addCart(c); }
  });
  $('#wishBtn').onclick = function () {
    if (!Object.keys(wish).length) { toast('Tap the heart on a door to save it'); return; }
    if (window.__shopSaved) window.__shopSaved(); else location.href = 'shop.html?saved=1';
  };

  /* ---------- lightbox ---------- */
  var lbItems = [], cur = 0, lb = $('#lb');
  function openLb(items, i) {
    lbItems = items; cur = i; lb.classList.add('on'); document.body.style.overflow = 'hidden';
    var multi = items.length > 1; $('#lbP').style.display = $('#lbN').style.display = multi ? '' : 'none';
    showLb(); $('#lbX').focus();
  }
  function closeLb() { lb.classList.remove('on'); document.body.style.overflow = ''; }
  function showLb() {
    var d = lbItems[cur]; if (!d) return;
    var p = $('#lbPic'); p.style.animation = 'none'; void p.offsetWidth; p.style.animation = '';
    p.src = d.src; p.alt = d.name;
    $('#lbName').textContent = d.name; $('#lbMeta').textContent = d.meta || d.code;
    $('#lbCount').textContent = lbItems.length > 1 ? (cur + 1) + ' / ' + lbItems.length : '';
    var v = $('#lbView'); v.href = d.page; v.style.display = d.hideView ? 'none' : '';
    syncLb();
  }
  function syncLb() {
    var d = lbItems[cur]; if (!d || !lb.classList.contains('on')) return;
    $('#lbAdd').textContent = cart[d.code] ? '✓ In list' : '+ Enquiry list';
    $('#lbWa').href = wa(msg([find(d.code) || d], $('#lbNote').value.trim()));
  }
  function go(n) { cur = (cur + n + lbItems.length) % lbItems.length; showLb(); }
  $('#lbNote').addEventListener('input', syncLb);
  $('#lbAdd').onclick = function () { var d = lbItems[cur]; cart[d.code] ? delCart(d.code) : addCart(d.code); };
  $('#lbP').onclick = function () { go(-1); }; $('#lbN').onclick = function () { go(1); }; $('#lbX').onclick = closeLb;
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('on')) { if (e.key === 'Escape') drawer(false); return; }
    if (e.key === 'Escape') closeLb();
    if (lbItems.length > 1) { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); }
  });
  var sx = null;
  $('#lbImg').addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  $('#lbImg').addEventListener('touchend', function (e) {
    if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50 && lbItems.length > 1) go(dx < 0 ? 1 : -1);
  });
  function itemFor(code, hideView) {
    var d = find(code);
    return { code: d.code, name: d.name, src: d.src, page: d.page, hideView: hideView, meta: d.code + ' · ' + d.labels.slice(0, 3).join(' · ') };
  }
  /* any element with data-lb opens the viewer; siblings with the same data-lbgroup form the slideshow */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lb]'); if (!b) return;
    var grp = $$('[data-lb]' + (b.dataset.lbgroup ? '[data-lbgroup="' + b.dataset.lbgroup + '"]' : ''));
    var hide = b.dataset.lbhide === '1';
    openLb(grp.map(function (x) { return itemFor(x.dataset.lb, hide); }), grp.indexOf(b));
  });

  /* ---------- search from the header ---------- */
  var searches = $$('form.search input[name="q"]');
  var shopGrid = $('#pgrid');
  searches.forEach(function (i) {
    i.addEventListener('input', function () {
      searches.forEach(function (o) { if (o !== i) o.value = i.value; });
      if (shopGrid && window.__shopQuery) window.__shopQuery(i.value);
    });
    i.form.addEventListener('submit', function (e) { if (shopGrid) { e.preventDefault(); if (window.__shopQuery) window.__shopQuery(i.value); } });
  });

  /* ---------- shop page: filter / sort / saved ---------- */
  if (shopGrid) {
    var cards = $$('.prod', shopGrid), state = { c: 'all', q: '', sort: 'default', saved: false };
    var params = new URLSearchParams(location.search);
    state.c = params.get('c') || 'all'; state.q = (params.get('q') || '').toLowerCase().trim(); state.saved = params.get('saved') === '1';
    if (state.q) searches.forEach(function (i) { i.value = params.get('q'); });
    $('#sort').value = 'default';
    var apply = function () {
      var n = 0;
      cards.forEach(function (c) {
        var ok = (state.c === 'all' || c.dataset.cats.split(' ').indexOf(state.c) > -1) &&
          (!state.saved || wish[c.dataset.code]) &&
          (!state.q || (c.dataset.name + ' ' + c.dataset.code).toLowerCase().indexOf(state.q) > -1);
        c.hidden = !ok; if (ok) n++;
      });
      var arr = cards.slice();
      if (state.sort === 'az') arr.sort(function (a, b) { return a.dataset.name.localeCompare(b.dataset.name); });
      else arr.sort(function (a, b) { return +a.dataset.i - +b.dataset.i; });
      arr.forEach(function (c) { shopGrid.appendChild(c); });
      shopGrid.classList.toggle('none', n === 0);
      $('#count').textContent = n + (n === 1 ? ' design' : ' designs');
      $$('#chips .chip').forEach(function (b) { b.classList.toggle('on', b.dataset.c === state.c); });
      $('#savedbar').classList.toggle('on', state.saved);
      var p = new URLSearchParams();
      if (state.c !== 'all') p.set('c', state.c); if (state.q) p.set('q', state.q); if (state.saved) p.set('saved', '1');
      try { history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : '')); } catch (e) {}
    };
    window.__shopApply = apply;
    window.__shopQuery = function (v) { state.q = v.toLowerCase().trim(); apply(); };
    window.__shopSaved = function () { state.saved = !state.saved; state.c = 'all'; apply(); toast(state.saved ? 'Showing your saved designs' : 'Showing all designs'); };
    $('#chips').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) { state.c = b.dataset.c; state.saved = false; apply(); } });
    $('#sort').onchange = function (e) { state.sort = e.target.value; apply(); };
    $('#clearSaved').onclick = function () { state.saved = false; apply(); };
    apply();
  }

  /* ---------- carousel arrows (home) ---------- */
  var track = $('#track');
  if (track) {
    var step = function () { var p = $('.prod', track); return p ? p.offsetWidth + 14 : 300; };
    $('#pl').onclick = function () { track.scrollBy({ left: -step() * 2 }); };
    $('#pr').onclick = function () { track.scrollBy({ left: step() * 2 }); };
  }

  /* ---------- hero slider (home) ---------- */
  var hero = $('#hero');
  if (hero) {
    var slides = $$('.slide', hero), sc = 0, timer;
    $('#dots').innerHTML = slides.map(function (_, i) { return '<button aria-label="Slide ' + (i + 1) + '" class="' + (i ? '' : 'on') + '"></button>'; }).join('');
    var slide = function (i) {
      sc = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('on', k === sc); });
      $$('#dots button').forEach(function (d, k) { d.classList.toggle('on', k === sc); });
    };
    var bar = function () { hero.classList.remove('run'); void hero.offsetWidth; hero.classList.add('run'); };
    var auto = function () { clearInterval(timer); timer = setInterval(function () { slide(sc + 1); bar(); }, 5500); bar(); };
    $('#hp').onclick = function () { slide(sc - 1); auto(); }; $('#hn').onclick = function () { slide(sc + 1); auto(); };
    $('#dots').addEventListener('click', function (e) { var i = $$('#dots button').indexOf(e.target); if (i > -1) { slide(i); auto(); } });
    var hx = null;
    hero.addEventListener('touchstart', function (e) { hx = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) { if (hx === null) return; var dx = e.changedTouches[0].clientX - hx; hx = null; if (Math.abs(dx) > 50) { slide(sc + (dx < 0 ? 1 : -1)); auto(); } });
    hero.addEventListener('mouseenter', function () { clearInterval(timer); }); hero.addEventListener('mouseleave', auto); auto();
  }

  /* ---------- product page: enquiry form ---------- */
  var pf = $('#pform');
  if (pf) {
    var d0 = find(pf.dataset.code);
    var build = function () {
      var finish = $('#pfFinish').value, size = $('#pfSize').value.trim();
      var extra = finish ? 'Finish: ' + finish : '';
      return wa(msg([d0], size, extra));
    };
    pf.addEventListener('input', function () { $('#pfWa').href = build(); });
    $('#pfWa').href = build();
  }

  /* ---------- contact page form ---------- */
  var cf = $('#cform');
  if (cf) {
    cf.addEventListener('submit', function (e) {
      e.preventDefault();
      var g = function (n) { return (cf.elements[n].value || '').trim(); };
      var m = 'Hello ' + BRAND + ',';
      if (g('name')) m += '\nName: ' + g('name');
      if (g('type')) m += '\nLooking for: ' + g('type');
      if (g('size')) m += '\nOpening size: ' + g('size');
      m += '\n' + (g('message') || 'I would like to enquire about your doors.');
      window.open(wa(m), '_blank', 'noopener');
    });
  }

  /* ---------- footer message ---------- */
  var news = $('#news');
  if (news) news.addEventListener('submit', function (e) {
    e.preventDefault();
    var t = $('#msg').value.trim() || 'I would like to enquire about your doors.';
    window.open(wa('Hello ' + BRAND + ', ' + t), '_blank', 'noopener'); $('#msg').value = '';
  });

  /* ---------- scroll reveal ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in2'); io.unobserve(x.target); } }); }, { threshold: .1 });
    $$('.rv').forEach(function (el) { io.observe(el); });
  }
  setTimeout(function () { $$('.rv').forEach(function (el) { el.classList.add('in2'); }); }, 2500);

  /* ---------- 3D tilt on cards (mouse only) ---------- */
  if (window.matchMedia('(hover:hover)').matches && !window.matchMedia('(prefers-reduced-motion:reduce)').matches) {
    $$('.prod,.cat-card,.coll,.ask').forEach(function (el) {
      el.classList.add('tilt');
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = 'perspective(800px) rotateX(' + (-y * 7).toFixed(2) + 'deg) rotateY(' + (x * 9).toFixed(2) + 'deg) translateY(-5px)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- animated counters ---------- */
  var cnt = $$('[data-count]');
  if (cnt.length) {
    var run = function (el) {
      var to = +el.dataset.count, suf = el.dataset.suf || '', t0 = null;
      (function f(t) { if (!t0) t0 = t; var k = Math.min((t - t0) / 1200, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(f); })(performance.now());
    };
    if ('IntersectionObserver' in window) {
      var co = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { run(x.target); co.unobserve(x.target); } }); }, { threshold: .6 });
      cnt.forEach(function (el) { co.observe(el); });
    } else cnt.forEach(function (el) { el.textContent = el.dataset.count + (el.dataset.suf || ''); });
  }

  /* ---------- find your door ---------- */
  var fres = $('#fRes');
  if (fres) {
    var fs = { type: '', style: '' };
    var paint = function () {
      var m = D.filter(function (d) { return (!fs.type || d.cats.indexOf(fs.type) > -1) && (!fs.style || d.cats.indexOf(fs.style) > -1); });
      fres.innerHTML = m.length ? m.slice(0, 6).map(function (d, i) {
        return '<a href="' + d.page + '" style="animation-delay:' + i * 50 + 'ms"><img src="' + d.src + '" alt="' + d.name + '" loading="lazy"><span>' + d.name + '</span></a>';
      }).join('') : '<p class="none">No design matches both. Try changing one choice, or ask us on WhatsApp for a custom door.</p>';
      var c = fs.type || fs.style || 'all';
      $('#fAll').href = 'shop.html' + (c === 'all' ? '' : '?c=' + c);
      $('#fAll').firstChild.textContent = m.length > 6 ? 'See all ' + m.length + ' in the shop ' : 'See them in the shop ';
    };
    $$('#finder .chips').forEach(function (g) {
      g.addEventListener('click', function (e) {
        var b = e.target.closest('.chip'); if (!b) return;
        fs[g.dataset.f] = b.dataset.v;
        $$('.chip', g).forEach(function (x) { x.classList.toggle('on', x === b); }); paint();
      });
    });
    paint();
  }

  /* ---------- flip cards ---------- */
  $$('.flip').forEach(function (f) {
    f.addEventListener('click', function () { f.classList.toggle('on'); });
    f.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.classList.toggle('on'); } });
  });

  /* ---------- product image zoom ---------- */
  var pz = $('.pd-img');
  if (pz && window.matchMedia('(hover:hover)').matches) {
    var pi = $('img', pz);
    pz.addEventListener('mouseenter', function () { pz.classList.add('z'); });
    pz.addEventListener('mousemove', function (e) { var r = pz.getBoundingClientRect(); pi.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%'; });
    pz.addEventListener('mouseleave', function () { pz.classList.remove('z'); });
  }

  /* ---------- scroll progress + back to top ---------- */
  var sp = $('#sp'), tt = $('#totop');
  var onScroll = function () {
    var h = document.documentElement.scrollHeight - innerHeight, y = window.scrollY;
    sp.style.width = (h > 0 ? y / h * 100 : 0) + '%'; tt.classList.toggle('on', y > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  tt.onclick = function () { window.scrollTo({ top: 0, behavior: 'smooth' }); };

  counts(); paintHearts(); drawerRender();
})();
