/* ---- sparkles (three.js) + statue image ---- */
addEventListener('load', () => {
  const ld = $('#loader'),
    bar = $('#bar');
  let fin = false,
    pr = 0,
    tk;
  const end = () => {
      if (fin) return;
      fin = true;
      clearInterval(tk);
      bar.style.width = '100%';
      setTimeout(() => ld.classList.add('off'), 350);
    },
    still = () => {
      fin = true;
      clearInterval(tk);
      document.body.classList.add('still');
      ld.classList.add('off');
    };
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || !window.THREE) return still();
  tk = setInterval(() => {
    pr += (88 - pr) * 0.07;
    bar.style.width = pr + '%';
  }, 120);
  setTimeout(() => {
    if (!fin) still();
  }, 20000);
  const cv = $('#gl'),
    r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  r.outputEncoding = THREE.sRGBEncoding;
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.25;
  const sc = new THREE.Scene(),
    cam = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  cam.position.set(0, 0, 3.4);
  /* sparkles span the whole page: field is as tall as the page, camera travels with scroll */
  const VH = 0.85,
    asp = Math.max(innerWidth / innerHeight, 0.5),
    pages = Math.min(14, Math.max(1, document.documentElement.scrollHeight / innerHeight)),
    span = pages * 2 * VH,
    n = Math.min(2000, Math.round(150 * pages)),
    pg = new THREE.BufferGeometry(),
    pp = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    pp[i * 3] = (Math.random() - 0.5) * 2 * VH * asp * 1.1;
    pp[i * 3 + 1] = VH - Math.random() * span;
    pp[i * 3 + 2] = (Math.random() - 0.5) * 2.2;
  }
  pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const pm = new THREE.PointsMaterial({
      color: 0xffd18a,
      size: 0.014,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
    pts = new THREE.Points(pg, pm);
  sc.add(pts);
  const sw = $('.sw');
  let vis = true;
  const gl = document.querySelector('.glow').style;
  const size = () => {
    const w = cv.clientWidth,
      h = cv.clientHeight;
    r.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  };
  addEventListener('resize', size);
  size();
  end();
  const k = new THREE.Clock();
  (function a() {
    requestAnimationFrame(a);
    if (!vis) return;
    const t = k.getElapsedTime();
    const mx = Math.max(1, document.documentElement.scrollHeight - innerHeight),
      pr = Math.min(1, Math.max(0, scrollY / mx));
    cam.position.y = -pr * Math.max(0, span - 2 * VH);
    const ty = 'translateY(' + Math.min(scrollY, innerHeight) * 0.3 + 'px)';
    sw.style.transform = ty;
    gl.setProperty('--gy', 15 + pr * 70 + '%');
    gl.setProperty('--gx', 75 - pr * 40 + '%');
    gl.setProperty('--go', 1 - pr * 0.45);
    pm.opacity = 0.85 - pr * pr * 0.4;
    pts.rotation.y = t * 0.04;
    pts.position.y = Math.sin(t * 0.3) * 0.06;
    r.render(sc, cam);
  })();
});
