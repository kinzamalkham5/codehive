export const part1 = [
  {
    title: "Orbit SaaS Landing",
    slug: "orbit-saas-landing",
    category: "SaaS",
    tags: ["saas", "landing", "animated", "gradient"],
    description: "A dark, animated SaaS landing page with a glowing gradient hero, feature grid and scroll-reveal sections.",
    thumbnailGradient: "linear-gradient(135deg,#6366F1,#22D3EE)",
    isPremium: false,
    price: 0,
    priceLocal: 0,
    featured: true,
    html: `
<nav class="nav">
  <div class="logo">Orbit</div>
  <div class="nav-links"><a href="#">Product</a><a href="#">Pricing</a><a href="#">Docs</a></div>
  <button class="btn-ghost">Sign in</button>
</nav>
<header class="hero">
  <div class="badge">Now in public beta</div>
  <h1>Ship product decisions<br/>at the speed of thought</h1>
  <p>Orbit turns scattered feedback into a single, prioritized roadmap your whole team trusts.</p>
  <div class="hero-actions">
    <button class="btn-primary">Start free trial</button>
    <button class="btn-ghost">Watch demo</button>
  </div>
  <div class="glow"></div>
</header>
<section class="features">
  <div class="feature-card reveal"><span>01</span><h3>Unified inbox</h3><p>Every request, review and ticket lands in one triaged queue.</p></div>
  <div class="feature-card reveal"><span>02</span><h3>Smart scoring</h3><p>Automatic impact scoring ranks what to build next.</p></div>
  <div class="feature-card reveal"><span>03</span><h3>Live roadmap</h3><p>Share a roadmap that updates itself as work ships.</p></div>
</section>
`,
    css: `
:root{--bg:#0B0E17;--panel:#131826;--line:#232B40;--text:#EDEFF7;--muted:#8B93AC;--accent:#6366F1;--accent2:#22D3EE;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',system-ui,sans-serif;}
.nav{display:flex;align-items:center;justify-content:space-between;padding:24px 48px;}
.logo{font-weight:800;font-size:1.3rem;letter-spacing:-0.02em;}
.nav-links{display:flex;gap:32px;}
.nav-links a{color:var(--muted);text-decoration:none;font-size:.9rem;transition:color .2s;}
.nav-links a:hover{color:var(--text);}
.btn-primary{background:linear-gradient(135deg,var(--accent),var(--accent2));border:none;color:#0B0E17;font-weight:700;padding:12px 22px;border-radius:10px;cursor:pointer;transition:transform .2s;}
.btn-primary:hover{transform:translateY(-2px);}
.btn-ghost{background:transparent;border:1px solid var(--line);color:var(--text);padding:11px 20px;border-radius:10px;cursor:pointer;}
.hero{position:relative;text-align:center;padding:100px 24px 140px;overflow:hidden;}
.badge{display:inline-block;font-size:.75rem;color:var(--accent2);border:1px solid var(--line);padding:6px 14px;border-radius:999px;margin-bottom:24px;}
.hero h1{font-size:3.4rem;line-height:1.1;letter-spacing:-0.03em;font-weight:800;}
.hero p{max-width:520px;margin:24px auto 36px;color:var(--muted);font-size:1.1rem;}
.hero-actions{display:flex;gap:14px;justify-content:center;}
.glow{position:absolute;top:-100px;left:50%;transform:translateX(-50%);width:600px;height:600px;background:radial-gradient(circle,rgba(99,102,241,.35),transparent 70%);z-index:-1;animation:pulse 6s ease-in-out infinite;}
@keyframes pulse{0%,100%{opacity:.6}50%{opacity:1}}
.features{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;padding:0 48px 100px;}
.feature-card{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:32px;opacity:0;transform:translateY(24px);transition:all .6s ease;}
.feature-card.in{opacity:1;transform:translateY(0);}
.feature-card span{color:var(--accent2);font-weight:700;font-size:.85rem;}
.feature-card h3{margin:12px 0 8px;font-size:1.2rem;}
.feature-card p{color:var(--muted);font-size:.92rem;line-height:1.5;}
@media(max-width:800px){.features{grid-template-columns:1fr;}.hero h1{font-size:2.2rem;}.nav-links{display:none;}}
`,
    js: `
var cards = document.querySelectorAll('.reveal');
var obs = new IntersectionObserver(function(entries){
  entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); } });
}, { threshold: .2 });
cards.forEach(function(c){ obs.observe(c); });
`,
  },
  {
    title: "Nova Portfolio",
    slug: "nova-portfolio",
    category: "Portfolio",
    tags: ["portfolio", "personal", "minimal", "animated"],
    description: "A minimal personal portfolio with animated intro text, project grid and hover-tilt cards.",
    thumbnailGradient: "linear-gradient(135deg,#F5A623,#F76B1C)",
    isPremium: false,
    price: 0,
    priceLocal: 0,
    featured: false,
    html: `
<header class="intro">
  <p class="eyebrow">Product Designer & Developer</p>
  <h1 id="typed"></h1>
  <p class="sub">I design and build interfaces that feel inevitable.</p>
</header>
<section class="grid">
  <div class="card tilt"><div class="thumb t1"></div><h3>Aperture</h3><p>Photo editing suite</p></div>
  <div class="card tilt"><div class="thumb t2"></div><h3>Ledger</h3><p>Finance dashboard</p></div>
  <div class="card tilt"><div class="thumb t3"></div><h3>Wander</h3><p>Travel planning app</p></div>
</section>
`,
    css: `
:root{--bg:#0E0E10;--card:#18181B;--text:#F4F4F5;--muted:#A1A1AA;--accent:#F5A623;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.intro{padding:120px 48px 60px;}
.eyebrow{color:var(--accent);font-size:.85rem;font-weight:600;letter-spacing:.08em;text-transform:uppercase;}
#typed{font-size:3rem;font-weight:800;margin:16px 0;letter-spacing:-0.02em;min-height:1.2em;border-right:3px solid var(--accent);}
.sub{color:var(--muted);font-size:1.1rem;max-width:480px;}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;padding:40px 48px 100px;}
.card{background:var(--card);border-radius:18px;padding:20px;transition:transform .25s;}
.thumb{height:160px;border-radius:12px;margin-bottom:16px;}
.t1{background:linear-gradient(135deg,#F5A623,#F76B1C);}
.t2{background:linear-gradient(135deg,#22D3EE,#6366F1);}
.t3{background:linear-gradient(135deg,#4ADE80,#22C55E);}
.card h3{font-size:1.1rem;margin-bottom:4px;}
.card p{color:var(--muted);font-size:.9rem;}
@media(max-width:800px){.grid{grid-template-columns:1fr;}#typed{font-size:2rem;}}
`,
    js: `
var text = "Hi, I'm Nova.";
var target = document.getElementById('typed');
var i = 0;
function type(){
  if(i <= text.length){
    target.textContent = text.slice(0, i);
    i++;
    setTimeout(type, 80);
  } else {
    target.style.borderRight = 'none';
  }
}
type();

document.querySelectorAll('.tilt').forEach(function(card){
  card.addEventListener('mousemove', function(e){
    var r = card.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width - .5;
    var y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = 'rotateY(' + (x*10) + 'deg) rotateX(' + (-y*10) + 'deg)';
  });
  card.addEventListener('mouseleave', function(){ card.style.transform = 'none'; });
});
`,
  },
  {
    title: "Ember Bistro",
    slug: "ember-bistro",
    category: "Restaurant",
    tags: ["restaurant", "food", "landing", "menu"],
    description: "A warm restaurant landing page with animated menu reveal and reservation form.",
    thumbnailGradient: "linear-gradient(135deg,#7C2D12,#DC2626)",
    isPremium: false,
    price: 0,
    priceLocal: 0,
    featured: false,
    html: `
<nav class="nav"><div class="logo">Ember</div><a class="reserve-link" href="#reserve">Reserve a table</a></nav>
<header class="hero"><h1>Fire-cooked,<br/>farm-sourced.</h1><p>An open-flame kitchen in the heart of the city.</p></header>
<section class="menu">
  <h2>Tonight's menu</h2>
  <div class="menu-item"><span>Charred octopus</span><span class="dots"></span><span>$24</span></div>
  <div class="menu-item"><span>Wood-fired lamb</span><span class="dots"></span><span>$36</span></div>
  <div class="menu-item"><span>Smoked beet salad</span><span class="dots"></span><span>$18</span></div>
</section>
<section class="reserve" id="reserve">
  <h2>Reserve a table</h2>
  <form>
    <input type="text" placeholder="Full name" required/>
    <input type="date"/>
    <button type="submit">Confirm reservation</button>
  </form>
</section>
`,
    css: `
:root{--bg:#1C1210;--panel:#2A1A16;--text:#FBEAE3;--muted:#C9A99C;--accent:#DC2626;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:Georgia,'Times New Roman',serif;}
.nav{display:flex;justify-content:space-between;align-items:center;padding:28px 48px;font-family:'Inter',sans-serif;}
.logo{font-family:Georgia,serif;font-size:1.4rem;font-weight:700;}
.reserve-link{color:var(--accent);text-decoration:none;font-size:.9rem;border:1px solid var(--accent);padding:8px 16px;border-radius:999px;}
.hero{padding:80px 48px;}
.hero h1{font-size:3.2rem;line-height:1.15;}
.hero p{color:var(--muted);margin-top:16px;font-size:1.15rem;font-family:'Inter',sans-serif;}
.menu{padding:40px 48px;max-width:640px;}
.menu h2{font-family:'Inter',sans-serif;color:var(--accent);font-size:.9rem;letter-spacing:.1em;text-transform:uppercase;margin-bottom:20px;}
.menu-item{display:flex;align-items:baseline;gap:8px;padding:14px 0;border-bottom:1px dashed rgba(255,255,255,.1);font-size:1.1rem;opacity:0;transform:translateX(-10px);animation:slideIn .5s forwards;}
.menu-item:nth-child(2){animation-delay:.1s;}
.menu-item:nth-child(3){animation-delay:.2s;}
.menu-item:nth-child(4){animation-delay:.3s;}
@keyframes slideIn{to{opacity:1;transform:translateX(0);}}
.dots{flex:1;border-bottom:2px dotted var(--muted);height:1px;transform:translateY(-6px);}
.reserve{padding:60px 48px 100px;background:var(--panel);font-family:'Inter',sans-serif;}
.reserve h2{margin-bottom:20px;}
.reserve form{display:flex;gap:12px;flex-wrap:wrap;}
.reserve input{background:var(--bg);border:1px solid #4A2F27;color:var(--text);padding:12px 16px;border-radius:8px;flex:1;min-width:180px;}
.reserve button{background:var(--accent);border:none;color:#fff;padding:12px 24px;border-radius:8px;cursor:pointer;font-weight:600;}
`,
    js: `
document.querySelector('.reserve form').addEventListener('submit', function(e){
  e.preventDefault();
  var btn = e.target.querySelector('button');
  var original = btn.textContent;
  btn.textContent = 'Table reserved!';
  btn.style.background = '#16A34A';
  setTimeout(function(){ btn.textContent = original; btn.style.background = ''; }, 2200);
});
`,
  },
  {
    title: "Forge Fitness",
    slug: "forge-fitness",
    category: "Gym",
    tags: ["gym", "fitness", "landing", "bold"],
    description: "A high-contrast gym landing page with animated stat counters and class schedule.",
    thumbnailGradient: "linear-gradient(135deg,#111827,#EF4444)",
    isPremium: false,
    price: 0,
    priceLocal: 0,
    featured: false,
    html: `
<nav class="nav"><div class="logo">FORGE</div><button class="btn">Join now</button></nav>
<header class="hero"><h1>TRAIN<br/><span>WITHOUT LIMITS</span></h1><p>24/7 strength & conditioning gym.</p></header>
<section class="stats">
  <div class="stat"><div class="num" data-target="1200">0</div><div class="label">Active members</div></div>
  <div class="stat"><div class="num" data-target="18">0</div><div class="label">Weekly classes</div></div>
  <div class="stat"><div class="num" data-target="24">0</div><div class="label">Hours open</div></div>
</section>
<section class="schedule">
  <h2>This week</h2>
  <div class="row"><span>Mon</span><span>Strength — 6:00 AM</span></div>
  <div class="row"><span>Wed</span><span>HIIT — 7:00 PM</span></div>
  <div class="row"><span>Fri</span><span>Mobility — 6:30 AM</span></div>
</section>
`,
    css: `
:root{--bg:#0A0A0B;--text:#F5F5F5;--muted:#8A8A8E;--accent:#EF4444;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.nav{display:flex;justify-content:space-between;align-items:center;padding:28px 48px;}
.logo{font-weight:900;letter-spacing:.05em;}
.btn{background:var(--accent);border:none;color:#fff;font-weight:700;padding:12px 24px;border-radius:4px;cursor:pointer;}
.hero{padding:80px 48px 60px;}
.hero h1{font-size:5rem;font-weight:900;line-height:.95;letter-spacing:-0.02em;}
.hero h1 span{color:var(--accent);}
.hero p{color:var(--muted);margin-top:20px;font-size:1.2rem;}
.stats{display:flex;gap:60px;padding:60px 48px;border-top:1px solid #222;border-bottom:1px solid #222;}
.num{font-size:3rem;font-weight:900;color:var(--accent);}
.label{color:var(--muted);margin-top:6px;font-size:.9rem;text-transform:uppercase;letter-spacing:.05em;}
.schedule{padding:60px 48px 100px;max-width:600px;}
.schedule h2{margin-bottom:20px;text-transform:uppercase;letter-spacing:.05em;font-size:1rem;color:var(--muted);}
.row{display:flex;justify-content:space-between;padding:16px 0;border-bottom:1px solid #1e1e1e;font-size:1.1rem;font-weight:600;}
@media(max-width:800px){.hero h1{font-size:3rem;}.stats{flex-direction:column;gap:24px;}}
`,
    js: `
function animateCount(el){
  var target = parseInt(el.getAttribute('data-target'), 10);
  var current = 0;
  var step = Math.max(1, Math.round(target / 60));
  var timer = setInterval(function(){
    current += step;
    if(current >= target){ current = target; clearInterval(timer); }
    el.textContent = current;
  }, 20);
}
var nums = document.querySelectorAll('.num');
var observer = new IntersectionObserver(function(entries){
  entries.forEach(function(entry){
    if(entry.isIntersecting){ animateCount(entry.target); observer.unobserve(entry.target); }
  });
}, { threshold: .5 });
nums.forEach(function(n){ observer.observe(n); });
`,
  },
  {
    title: "Haven Real Estate",
    slug: "haven-real-estate",
    category: "Real Estate",
    tags: ["real estate", "property", "listing", "landing"],
    description: "A clean property listing landing page with an image carousel and inquiry form.",
    thumbnailGradient: "linear-gradient(135deg,#0F766E,#134E4A)",
    isPremium: false,
    price: 0,
    priceLocal: 0,
    featured: false,
    html: `
<nav class="nav"><div class="logo">Haven</div><span class="tag">Real Estate</span></nav>
<header class="hero">
  <div class="slide-wrap"><div class="slide active"></div><div class="slide"></div><div class="slide"></div>
    <div class="dots"><span class="dot active"></span><span class="dot"></span><span class="dot"></span></div>
  </div>
  <div class="info">
    <p class="price">$845,000</p>
    <h1>4 Bed Modern Villa, Lakeside</h1>
    <p class="meta">4 bed &middot; 3 bath &middot; 2,400 sqft</p>
    <button class="btn">Request a viewing</button>
  </div>
</header>
`,
    css: `
:root{--bg:#F7F5F0;--text:#0F172A;--muted:#64748B;--accent:#0F766E;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.nav{display:flex;justify-content:space-between;align-items:center;padding:24px 48px;}
.logo{font-weight:800;font-size:1.2rem;}
.tag{color:var(--accent);font-size:.85rem;font-weight:600;}
.hero{display:grid;grid-template-columns:1.2fr 1fr;gap:40px;padding:20px 48px 80px;align-items:center;}
.slide-wrap{position:relative;height:420px;border-radius:20px;overflow:hidden;background:#ddd;}
.slide{position:absolute;inset:0;opacity:0;transition:opacity .6s;background:linear-gradient(135deg,#0F766E,#5EEAD4);}
.slide:nth-child(2){background:linear-gradient(135deg,#134E4A,#2DD4BF);}
.slide:nth-child(3){background:linear-gradient(135deg,#065F46,#6EE7B7);}
.slide.active{opacity:1;}
.dots{position:absolute;bottom:16px;left:50%;transform:translateX(-50%);display:flex;gap:8px;}
.dot{width:8px;height:8px;border-radius:999px;background:rgba(255,255,255,.5);cursor:pointer;}
.dot.active{background:#fff;}
.price{color:var(--accent);font-weight:800;font-size:1.4rem;}
.info h1{font-size:2rem;margin:8px 0 12px;line-height:1.2;}
.meta{color:var(--muted);margin-bottom:24px;}
.btn{background:var(--accent);color:#fff;border:none;padding:14px 28px;border-radius:10px;font-weight:600;cursor:pointer;}
@media(max-width:800px){.hero{grid-template-columns:1fr;}}
`,
    js: `
var slides = document.querySelectorAll('.slide');
var dots = document.querySelectorAll('.dot');
var current = 0;
function show(i){
  slides.forEach(function(s){ s.classList.remove('active'); });
  dots.forEach(function(d){ d.classList.remove('active'); });
  slides[i].classList.add('active');
  dots[i].classList.add('active');
  current = i;
}
dots.forEach(function(dot, i){ dot.addEventListener('click', function(){ show(i); }); });
setInterval(function(){ show((current + 1) % slides.length); }, 4000);
`,
  },
];
