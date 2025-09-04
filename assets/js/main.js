document.getElementById('year').textContent = new Date().getFullYear();

function createStars() {
    const stars = document.getElementById('stars');
    const count = 150;
    
    for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.width = `${Math.random() * 3}px`;
    star.style.height = star.style.width;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 5}s`;
    stars.appendChild(star);
    }
}

document.querySelectorAll('.tilt').forEach(element => {
    element.addEventListener('mouseenter', () => {
    element.style.transform = 'translateY(-5px)';
    element.style.boxShadow = '0 10px 20px rgba(0, 230, 118, 0.2)';
    });
    
    element.addEventListener('mouseleave', () => {
    element.style.transform = '';
    element.style.boxShadow = '';
    });
});

const c = document.createElement('canvas');
c.id = 'stars-canvas';
document.body.appendChild(c);
const ctx = c.getContext('2d');
let w, h, stars;

function resize() {
    w = c.width = window.innerWidth; 
    h = c.height = window.innerHeight; 
    initStars();
}

window.addEventListener('resize', resize);

function initStars() {
    const count = Math.min(300, Math.floor((w * h) / 9000));
    stars = Array.from({length: count}, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    z: Math.random() * 1 + .2,
    s: Math.random() * 1.6 + .2
    }));
}

function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const st of stars) {
    const alpha = .2 + st.z * .8;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#74c69d';
    ctx.fillRect(st.x, st.y, st.s, st.s);
    st.x += st.z * .15; 
    st.y -= st.z * .05;
    if (st.x > w) st.x = 0; 
    if (st.y < 0) st.y = h;
    }
    requestAnimationFrame(draw);
}

resize(); 
draw();

const floats = document.querySelectorAll('.float');
window.addEventListener('mousemove', (e) => {
    const rx = (e.clientX / window.innerWidth - .5) * 10;
    const ry = (e.clientY / window.innerHeight - .5) * 10;
    floats.forEach((el, i) => {
    const d = (i + 1) * .6;
    el.style.transform = `translate(${rx * d}px, ${ry * d}px) rotate(${(i + 1) * 12}deg)`;
    });
});

const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show') });
}, {threshold: .12});

document.querySelectorAll('.reveal').forEach(el => io.observe(el));

const FALLBACK_GLB = 'https://modelviewer.dev/shared-assets/models/Astronaut.glb';

async function checkAvailability(url) {
    try {
    const res = await fetch(url, { method: 'GET' });
    return res.ok;
    } catch(err) {
    return false;
    }
}

async function resolveSrc(el) {
    const desired = el.getAttribute('data-src');
    if (!desired) {
    return el.getAttribute('src') || FALLBACK_GLB;
    }
    const ok = await checkAvailability(desired);
    return ok ? desired : FALLBACK_GLB;
}

async function initGallery() {
    const tiles = document.querySelectorAll('#gallery model-viewer');
    let okCount = 0; 
    let total = 0;
    
    for (const el of tiles) {
    total++;
    const src = await resolveSrc(el);
    el.setAttribute('src', src);
    if (src !== FALLBACK_GLB) okCount++;
    }
    
    badge('#t-gallery', true, `${okCount}/${total} con ruta local, resto en fallback`);
}

async function initMain() {
    const mv = document.getElementById('main-viewer');
    const src = await resolveSrc(mv);
    mv.setAttribute('src', src);
    badge('#t-main', src !== FALLBACK_GLB ? true : 'warn', src !== FALLBACK_GLB ? 'usando campus.glb' : 'usando modelo de respaldo');

    const btnAuto = document.getElementById('btn-autorotate');
    btnAuto.addEventListener('click', () => {
    const enabled = mv.hasAttribute('auto-rotate');
    if (enabled) mv.removeAttribute('auto-rotate'); 
    else mv.setAttribute('auto-rotate', '');
    btnAuto.textContent = enabled ? '▶ Auto-rotate' : '⏸ Detener giro';
    });

    const btnWire = document.getElementById('btn-wireframe');
    let low = false;
    btnWire.addEventListener('click', () => {
    low = !low;
    mv.environmentImage = low ? 'legacy' : 'neutral';
    mv.exposure = low ? 0.9 : 1.2;
    btnWire.textContent = low ? 'Calidad baja activada' : 'Calidad baja (rendimiento)';
    });

    const fileGLB = document.getElementById('fileGLB');
    fileGLB.addEventListener('change', async (ev) => {
    const file = ev.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    mv.src = url;
    badge('#t-main', true, 'archivo local cargado');
    });
}

function badge(sel, pass, msg) {
    const el = document.querySelector(sel);
    if (!el) return;
    const span = el.querySelector('span');
    el.classList.remove('ok', 'fail');
    if (pass === true) { 
    el.classList.add('ok'); 
    span.textContent = `PASS — ${msg || ''}`; 
    } else if (pass === 'warn') { 
    el.classList.add('ok'); 
    span.textContent = `OK (fallback) — ${msg || ''}`; 
    } else { 
    el.classList.add('fail'); 
    span.textContent = `FAIL — ${msg || ''}`; 
    }
}

function runTests() {
    const loaded = !!customElements.get('model-viewer');
    badge('#t-webc', loaded, loaded ? 'custom element registrado' : 'no registrado');

    resolveSrc({ getAttribute: (k) => k === 'data-src' ? 'assets/models/__missing__.glb' : null })
    .then(res => {
        badge('#t-fallback', res === FALLBACK_GLB, res === FALLBACK_GLB ? 'fallback correcto' : 'fallback no aplicado');
    });
}

(async function() {
    createStars();
    await Promise.all([initGallery(), initMain()]);
    runTests();
})();

document.querySelectorAll('a, button, input, model-viewer').forEach(el => {
    el.setAttribute('tabindex', el.tabIndex >= 0 ? el.tabIndex : 0);
});