/* Delfa Frost — Portfolio premium : motion design, WebGL, interactions.
   Amélioration progressive : sans JS ou sans CDN, tout le contenu reste visible. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  var hasGsap = typeof window.gsap !== 'undefined';
  if (hasGsap && typeof window.ScrollTrigger !== 'undefined') {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }
  var hasST = hasGsap && typeof window.ScrollTrigger !== 'undefined';

  var isEn = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- découpage typographique du hero ---------- */
  document.querySelectorAll('[data-split]').forEach(function (line) {
    var text = line.textContent;
    line.textContent = '';
    line.setAttribute('aria-hidden', 'true');
    text.split('').forEach(function (ch) {
      var s = document.createElement('span');
      s.className = 'char';
      s.textContent = ch === ' ' ? '\u00A0' : ch;
      line.appendChild(s);
    });
  });

  /* ---------- Lenis smooth scroll ---------- */
  var lenis = null;
  if (!reduced && typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
    if (hasST) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      var rafLoop = function (time) { lenis.raf(time); requestAnimationFrame(rafLoop); };
      requestAnimationFrame(rafLoop);
    }
  }

  function scrollToTarget(target) {
    if (target === '#top') {
      if (lenis) lenis.scrollTo(0, { duration: 1.4 });
      else window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      return;
    }
    var el = document.querySelector(target);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.4 });
    else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }

  /* ---------- menu mobile ---------- */
  var burger = document.getElementById('burger');
  var mobileMenu = document.getElementById('mobileMenu');
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? (isEn ? 'Close menu' : 'Fermer le menu') : (isEn ? 'Open menu' : 'Ouvrir le menu'));
    mobileMenu.setAttribute('aria-hidden', String(!open));
    if (lenis) { if (open) lenis.stop(); else lenis.start(); }
  }
  burger.addEventListener('click', function () {
    setMenu(!document.body.classList.contains('menu-open'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) setMenu(false);
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href');
      if (href.length > 1 && document.querySelector(href)) {
        e.preventDefault();
        if (document.body.classList.contains('menu-open')) setMenu(false);
        scrollToTarget(href);
        history.replaceState(null, '', href);
      } else if (href === '#top') {
        e.preventDefault();
        if (lenis) lenis.scrollTo(0, { duration: 1.4 });
        else window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      }
    });
  });

  /* ---------- nav + progression ---------- */
  var nav = document.querySelector('.nav');
  var progress = document.getElementById('scrollProgress');
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    nav.classList.toggle('scrolled', y > 40);
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- compteurs ---------- */
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (reduced || !target) { el.textContent = target; return; }
    var start = null, dur = 1600;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- préloader + intro cinématographique ---------- */
  var preloader = document.getElementById('preloader');
  var heroPlayed = false;
  function playHero() {
    if (heroPlayed) return;
    heroPlayed = true;
    document.querySelectorAll('[data-count]').forEach(animateCount);
    if (!hasGsap || reduced) return;
    var tl = window.gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.from('.nav', { y: -70, opacity: 0, duration: .9 })
      .from('.hero-kicker', { y: 26, opacity: 0, duration: .7 }, '-=.55')
      .from('.hero-line .char', {
        yPercent: 115, rotate: 6, duration: 1.05, stagger: .045, ease: 'power4.out'
      }, '-=.4')
      .from('.reveal-hero:not(.hero-kicker)', { y: 34, opacity: 0, duration: .85, stagger: .12 }, '-=.6')
      .from('.hero-stat', { y: 30, opacity: 0, duration: .7, stagger: .09 }, '-=.55')
      .from('.scroll-hint', { opacity: 0, duration: .6 }, '-=.35');
  }

  function hidePreloader() {
    if (!preloader || preloader.dataset.done) { playHero(); return; }
    preloader.dataset.done = '1';
    if (hasGsap && !reduced) {
      window.gsap.to(preloader, {
        yPercent: -100, duration: .9, ease: 'power4.inOut',
        onStart: playHero,
        onComplete: function () { preloader.style.display = 'none'; }
      });
    } else {
      preloader.style.display = 'none';
      playHero();
    }
  }

  var seenPreloader = false;
  try { seenPreloader = sessionStorage.getItem('delfa-preloader') === '1'; sessionStorage.setItem('delfa-preloader', '1'); } catch (e) {}
  if (reduced || !preloader || seenPreloader) {
    if (preloader) preloader.style.display = 'none';
    playHero();
  } else {
    var countEl = document.getElementById('preloaderCount');
    var barEl = document.getElementById('preloaderBar');
    var start = null, dur = 650;
    var tick = function (ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      countEl.textContent = Math.round(eased * 100);
      barEl.style.transform = 'scaleX(' + eased + ')';
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(hidePreloader, 140);
    };
    requestAnimationFrame(tick);
    setTimeout(hidePreloader, 1800); /* failsafe absolu */
  }

  /* ---------- révélations au scroll ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (hasST && !reduced) {
    revealEls.forEach(function (el) {
      el.classList.add('will-reveal');
      window.gsap.fromTo(el,
        { opacity: 0, y: 56, rotate: .6, clipPath: 'inset(0 0 12% 0)' },
        {
          opacity: 1, y: 0, rotate: 0, clipPath: 'inset(0 0 0% 0)',
          duration: 1.05, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onComplete: function () { el.classList.remove('will-reveal'); el.style.clipPath = ''; }
        });
    });
    /* parallax multicouche */
    window.gsap.to('.hero-title', {
      yPercent: 16, opacity: .25, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    window.gsap.to('.hero-stats', {
      y: -34, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    document.querySelectorAll('.project-visual img').forEach(function (img) {
      window.gsap.fromTo(img, { yPercent: -4 }, {
        yPercent: 4, ease: 'none',
        scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
    window.gsap.to('.marquee-track', {
      xPercent: -6, ease: 'none',
      scrollTrigger: { trigger: '.marquee', start: 'top bottom', end: 'bottom top', scrub: true }
    });
  } else if (!reduced && 'IntersectionObserver' in window) {
    revealEls.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(36px)';
      el.style.transition = 'opacity .8s ease, transform .8s cubic-bezier(.22,1,.36,1)';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'none';
          io.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    revealEls.forEach(function (el) { io.observe(el); });
  }


  /* ---------- expertise : explorateur de stack (onglets accessibles) ---------- */
  (function initStackTabs() {
    var tablist = document.querySelector('.stack-tabs');
    if (!tablist) return;
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (tab) {
      return document.getElementById(tab.getAttribute('aria-controls'));
    });
    if (!tabs.length || panels.indexOf(null) !== -1) return;

    function activate(index, focus) {
      tabs.forEach(function (tab, i) {
        var active = i === index;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        panels[i].classList.toggle('is-active', active);
        if (active) panels[i].removeAttribute('hidden');
        else panels[i].setAttribute('hidden', '');
      });
      if (focus) tabs[index].focus();
      var panel = panels[index];
      if (hasGsap && !reduced) {
        window.gsap.fromTo(panel.children,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: .55, stagger: .07, ease: 'power3.out', overwrite: 'auto', clearProps: 'transform' });
      }
      if (hasST) window.ScrollTrigger.refresh();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { activate(i, false); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next !== null) { e.preventDefault(); activate(next, true); }
      });
    });

    /* état initial : premier panneau actif, les autres masqués proprement */
    var initial = tabs.findIndex(function (t) { return t.classList.contains('is-active'); });
    activate(initial === -1 ? 0 : initial, false);
  })();

  /* ---------- curseur personnalisé + boutons magnétiques ---------- */
  if (finePointer && !reduced) {
    document.body.classList.add('has-cursor');
    var dot = document.getElementById('cursorDot');
    var ring = document.getElementById('cursorRing');
    var mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    window.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    }, { passive: true });
    (function cursorLoop() {
      rx += (mx - rx) * .16; ry += (my - ry) * .16;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(cursorLoop);
    })();
    document.querySelectorAll('a, button, .stack-skills li, .tags li').forEach(function (el) {
      el.addEventListener('mouseenter', function () { ring.classList.add('is-link'); });
      el.addEventListener('mouseleave', function () { ring.classList.remove('is-link'); });
    });
    document.querySelectorAll('.project-visual').forEach(function (el) {
      el.addEventListener('mouseenter', function () { ring.classList.add('is-view'); });
      el.addEventListener('mouseleave', function () { ring.classList.remove('is-view'); });
    });

    document.querySelectorAll('.magnetic').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        if (hasGsap) window.gsap.to(el, { x: x * .32, y: y * .32, duration: .4, ease: 'power3.out' });
        else el.style.transform = 'translate(' + x * .32 + 'px,' + y * .32 + 'px)';
      });
      el.addEventListener('mouseleave', function () {
        if (hasGsap) window.gsap.to(el, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.45)' });
        else el.style.transform = '';
      });
    });

    /* tilt 3D + reflet sur les visuels projets */
    document.querySelectorAll('.tilt').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', (px * 100) + '%');
        card.style.setProperty('--my', (py * 100) + '%');
        var rotX = (0.5 - py) * 7, rotY = (px - 0.5) * 9;
        if (hasGsap) {
          window.gsap.to(card, {
            rotateX: rotX, rotateY: rotY, transformPerspective: 1100,
            duration: .5, ease: 'power2.out'
          });
        } else {
          card.style.transform = 'perspective(1100px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg)';
        }
      });
      card.addEventListener('mouseleave', function () {
        if (hasGsap) window.gsap.to(card, { rotateX: 0, rotateY: 0, duration: .9, ease: 'elastic.out(1,.5)' });
        else card.style.transform = '';
      });
    });
  }

  /* ---------- fond WebGL : aurore glacée réactive à la souris ---------- */
  (function initWebGL() {
    var canvas = document.getElementById('webgl');
    if (navigator.connection && navigator.connection.saveData) return; /* économie de données : pas de WebGL */
    if (!canvas || reduced || window.innerWidth < 760) {
      if (canvas) canvas.style.display = 'none';
      return;
    }
    var gl = canvas.getContext('webgl', { alpha: true, antialias: false });
    if (!gl) { canvas.style.display = 'none'; return; }

    var vert = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    var frag = [
      'precision highp float;',
      'uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;',
      'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
      'float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);',
      'return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}',
      'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p*=2.03;a*=.55;}return v;}',
      'void main(){',
      'vec2 uv=gl_FragCoord.xy/uRes;',
      'vec2 p=uv;p.x*=uRes.x/uRes.y;',
      'float t=uTime*.055;',
      'vec2 m=uMouse;m.x*=uRes.x/uRes.y;',
      'float d=distance(p,m);',
      'float warp=fbm(p*1.6+vec2(t,-t*.7));',
      'float aurora=fbm(p*2.1+vec2(warp*1.7-t,warp*1.2+t*.6));',
      'float glow=smoothstep(.85,.0,d)*.55;',
      'vec3 ink=vec3(.02,.027,.051);',
      'vec3 frost=vec3(.37,.91,1.);',
      'vec3 violet=vec3(.49,.36,1.);',
      'vec3 pink=vec3(1.,.31,.81);',
      'vec3 col=ink;',
      'col+=violet*smoothstep(.42,.92,aurora)*.5;',
      'col+=frost*smoothstep(.55,1.02,aurora+glow*.55)*.55;',
      'col+=pink*smoothstep(.78,1.15,aurora)*.22;',
      'col+=frost*glow*.28;',
      'float vig=smoothstep(1.25,.35,distance(uv,vec2(.5,.42)));',
      'col*=mix(.55,1.,vig);',
      'gl_FragColor=vec4(col,1.);}'
    ].join('\n');

    function shader(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    }
    var vs = shader(gl.VERTEX_SHADER, vert);
    var fs = shader(gl.FRAGMENT_SHADER, frag);
    if (!vs || !fs) { canvas.style.display = 'none'; return; }
    var prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.style.display = 'none'; return; }
    gl.useProgram(prog);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    var uRes = gl.getUniformLocation(prog, 'uRes');
    var uTime = gl.getUniformLocation(prog, 'uTime');
    var uMouse = gl.getUniformLocation(prog, 'uMouse');
    var mouse = { x: .72, y: .68 }, target = { x: .72, y: .68 };
    var running = true;

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1 : 1.5);
      var w = canvas.clientWidth, h = canvas.clientHeight;
      canvas.width = Math.max(2, Math.floor(w * dpr));
      canvas.height = Math.max(2, Math.floor(h * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    resize();
    window.addEventListener('resize', resize);

    window.addEventListener('mousemove', function (e) {
      target.x = e.clientX / window.innerWidth;
      target.y = 1 - e.clientY / window.innerHeight;
    }, { passive: true });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        running = entries[0].isIntersecting;
      }).observe(canvas);
    }
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && running) requestAnimationFrame(frame);
    });

    var start = performance.now();
    function frame(now) {
      if (!running || document.hidden) return;
      mouse.x += (target.x - mouse.x) * .045;
      mouse.y += (target.y - mouse.y) * .045;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  })();

  /* ---------- statut live des produits (ping léger, non bloquant) ---------- */
  document.querySelectorAll('[data-status-url]').forEach(function (badge) {
    var url = badge.getAttribute('data-status-url');
    var ctrl = ('AbortController' in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 4000) : null;
    fetch(url, { method: 'HEAD', mode: 'no-cors', cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
      .then(function () { badge.dataset.status = 'online'; badge.textContent = isEn ? '● Online' : '● En ligne'; })
      .catch(function () { badge.dataset.status = 'unknown'; badge.textContent = '● Live'; })
      .then(function () { if (timer) clearTimeout(timer); });
  });
})();
