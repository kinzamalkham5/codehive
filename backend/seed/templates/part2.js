export const part2 = [
  {
    title: "Aurora Login",
    slug: "aurora-login",
    category: "Auth",
    tags: ["login", "auth", "form", "animated"],
    description: "A split-screen login page with an animated aurora gradient panel and floating-label form.",
    thumbnailGradient: "linear-gradient(135deg,#4C1D95,#0EA5E9)",
    isPremium: false,
    price: 0,
    priceLocal: 0,
    featured: false,
    html: `
<div class="wrap">
  <div class="panel">
    <div class="aurora"></div>
    <h2>Welcome back to<br/>your workspace.</h2>
  </div>
  <div class="form-side">
    <form id="loginForm">
      <h1>Sign in</h1>
      <div class="field"><input type="email" required placeholder=" "/><label>Email</label></div>
      <div class="field"><input type="password" required placeholder=" "/><label>Password</label></div>
      <button type="submit">Continue</button>
      <p class="alt">No account? <a href="#">Create one</a></p>
    </form>
  </div>
</div>
`,
    css: `
:root{--bg:#0B0713;--text:#F4F0FF;--muted:#A79FC2;--accent:#8B5CF6;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.wrap{display:grid;grid-template-columns:1fr 1fr;min-height:100vh;}
.panel{position:relative;overflow:hidden;display:flex;align-items:flex-end;padding:48px;}
.panel h2{font-size:2rem;line-height:1.3;position:relative;z-index:1;}
.aurora{position:absolute;inset:-40%;background:conic-gradient(from 0deg,#8B5CF6,#0EA5E9,#4C1D95,#8B5CF6);filter:blur(60px);opacity:.5;animation:spin 12s linear infinite;}
@keyframes spin{to{transform:rotate(360deg);}}
.form-side{display:flex;align-items:center;justify-content:center;padding:48px;}
form{width:100%;max-width:340px;}
form h1{margin-bottom:32px;font-size:1.8rem;}
.field{position:relative;margin-bottom:22px;}
.field input{width:100%;background:transparent;border:none;border-bottom:1px solid #362B4D;padding:12px 0;color:var(--text);font-size:1rem;outline:none;}
.field label{position:absolute;left:0;top:12px;color:var(--muted);transition:all .2s;pointer-events:none;}
.field input:focus + label,.field input:not(:placeholder-shown) + label{top:-14px;font-size:.75rem;color:var(--accent);}
.field input:focus{border-color:var(--accent);}
button{width:100%;background:var(--accent);color:#fff;border:none;padding:14px;border-radius:10px;font-weight:600;cursor:pointer;margin-top:8px;transition:transform .2s;}
button:hover{transform:translateY(-2px);}
.alt{margin-top:20px;color:var(--muted);font-size:.9rem;}
.alt a{color:var(--accent);}
@media(max-width:800px){.wrap{grid-template-columns:1fr;}.panel{display:none;}}
`,
    js: `
document.getElementById('loginForm').addEventListener('submit', function(e){
  e.preventDefault();
  var btn = e.target.querySelector('button');
  btn.textContent = 'Signing in...';
  setTimeout(function(){ btn.textContent = 'Signed in ✓'; }, 900);
});
`,
  },
  {
    title: "Aurora Signup",
    slug: "aurora-signup",
    category: "Auth",
    tags: ["signup", "register", "auth", "form"],
    description: "Matching signup page to Aurora Login, with password strength meter and terms checkbox.",
    thumbnailGradient: "linear-gradient(135deg,#0EA5E9,#4C1D95)",
    isPremium: false,
    price: 0,
    priceLocal: 0,
    featured: false,
    html: `
<div class="wrap">
  <div class="form-side">
    <form id="signupForm">
      <h1>Create your account</h1>
      <div class="field"><input type="text" required placeholder=" "/><label>Full name</label></div>
      <div class="field"><input type="email" required placeholder=" "/><label>Email</label></div>
      <div class="field"><input type="password" id="pw" required placeholder=" "/><label>Password</label></div>
      <div class="strength"><div class="bar" id="bar"></div></div>
      <label class="check"><input type="checkbox" required/> I agree to the Terms</label>
      <button type="submit">Create account</button>
    </form>
  </div>
  <div class="panel"><div class="aurora"></div><h2>Join thousands of<br/>teams building faster.</h2></div>
</div>
`,
    css: `
:root{--bg:#0B0713;--text:#F4F0FF;--muted:#A79FC2;--accent:#0EA5E9;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.wrap{display:grid;grid-template-columns:1fr 1fr;min-height:100vh;}
.panel{position:relative;overflow:hidden;display:flex;align-items:flex-end;padding:48px;}
.panel h2{font-size:2rem;line-height:1.3;position:relative;z-index:1;}
.aurora{position:absolute;inset:-40%;background:conic-gradient(from 90deg,#0EA5E9,#8B5CF6,#4C1D95,#0EA5E9);filter:blur(60px);opacity:.5;animation:spin 12s linear infinite;}
@keyframes spin{to{transform:rotate(360deg);}}
.form-side{display:flex;align-items:center;justify-content:center;padding:48px;}
form{width:100%;max-width:340px;}
form h1{margin-bottom:32px;font-size:1.8rem;}
.field{position:relative;margin-bottom:22px;}
.field input{width:100%;background:transparent;border:none;border-bottom:1px solid #362B4D;padding:12px 0;color:var(--text);font-size:1rem;outline:none;}
.field label{position:absolute;left:0;top:12px;color:var(--muted);transition:all .2s;pointer-events:none;}
.field input:focus + label,.field input:not(:placeholder-shown) + label{top:-14px;font-size:.75rem;color:var(--accent);}
.strength{height:4px;background:#241B36;border-radius:4px;margin-bottom:20px;overflow:hidden;}
.bar{height:100%;width:0%;background:#EF4444;transition:all .3s;}
.check{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:.85rem;margin-bottom:20px;}
button{width:100%;background:var(--accent);color:#fff;border:none;padding:14px;border-radius:10px;font-weight:600;cursor:pointer;}
@media(max-width:800px){.wrap{grid-template-columns:1fr;}.panel{display:none;}}
`,
    js: `
var pw = document.getElementById('pw');
var bar = document.getElementById('bar');
pw.addEventListener('input', function(){
  var val = pw.value;
  var score = 0;
  if(val.length > 5) score += 33;
  if(/[A-Z]/.test(val)) score += 33;
  if(/[0-9]/.test(val)) score += 34;
  bar.style.width = score + '%';
  bar.style.background = score > 66 ? '#22C55E' : score > 33 ? '#F59E0B' : '#EF4444';
});
document.getElementById('signupForm').addEventListener('submit', function(e){
  e.preventDefault();
  alert('Account created! (demo)');
});
`,
  },
  {
    title: "Lost Signal 404",
    slug: "lost-signal-404",
    category: "Utility",
    tags: ["404", "error", "utility", "animated"],
    description: "An animated 404 page with a floating satellite illustration built in pure CSS.",
    thumbnailGradient: "linear-gradient(135deg,#1E1B4B,#4338CA)",
    isPremium: false,
    price: 0,
    priceLocal: 0,
    featured: false,
    html: `
<div class="stars"></div>
<div class="scene">
  <div class="planet"></div>
  <div class="satellite">
    <div class="body"></div>
    <div class="panel left"></div>
    <div class="panel right"></div>
  </div>
</div>
<div class="copy">
  <h1>404</h1>
  <p>This page drifted out of orbit.</p>
  <a href="#" class="btn">Return to base</a>
</div>
`,
    css: `
:root{--bg:#0A0A17;--text:#E6E6FA;--accent:#818CF8;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;position:relative;}
.stars{position:absolute;inset:0;background-image:radial-gradient(1px 1px at 20% 30%,#fff,transparent),radial-gradient(1px 1px at 70% 60%,#fff,transparent),radial-gradient(1px 1px at 40% 80%,#fff,transparent),radial-gradient(2px 2px at 90% 20%,#fff,transparent);background-size:200px 200px;opacity:.5;}
.scene{position:relative;width:200px;height:200px;margin-bottom:20px;}
.planet{position:absolute;bottom:0;left:20px;width:120px;height:120px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#6366F1,#1E1B4B);}
.satellite{position:absolute;top:0;right:0;animation:float 4s ease-in-out infinite;}
.body{width:40px;height:24px;background:#CBD5E1;border-radius:6px;}
.panel{position:absolute;top:6px;width:26px;height:12px;background:var(--accent);}
.panel.left{left:-30px;}
.panel.right{right:-30px;}
@keyframes float{0%,100%{transform:translateY(0) rotate(0deg);}50%{transform:translateY(-16px) rotate(8deg);}}
.copy{text-align:center;z-index:1;}
.copy h1{font-size:6rem;font-weight:900;background:linear-gradient(135deg,#818CF8,#C4B5FD);-webkit-background-clip:text;background-clip:text;color:transparent;}
.copy p{color:#A5A0C7;margin:8px 0 24px;}
.btn{background:var(--accent);color:#0A0A17;padding:12px 28px;border-radius:999px;text-decoration:none;font-weight:700;}
`,
    js: ``,
  },
  {
    title: "Horizon Coming Soon",
    slug: "horizon-coming-soon",
    category: "Utility",
    tags: ["coming soon", "launch", "countdown", "waitlist"],
    description: "A coming-soon page with a live countdown timer and animated waitlist form.",
    thumbnailGradient: "linear-gradient(135deg,#0F172A,#334155)",
    isPremium: false,
    price: 0,
    priceLocal: 0,
    featured: false,
    html: `
<div class="grid-bg"></div>
<div class="content">
  <p class="eyebrow">Launching soon</p>
  <h1>Something new<br/>is on the horizon.</h1>
  <div class="countdown">
    <div class="unit"><span id="d">00</span><small>Days</small></div>
    <div class="unit"><span id="h">00</span><small>Hours</small></div>
    <div class="unit"><span id="m">00</span><small>Min</small></div>
    <div class="unit"><span id="s">00</span><small>Sec</small></div>
  </div>
  <form id="waitlist">
    <input type="email" placeholder="Enter your email" required/>
    <button type="submit">Notify me</button>
  </form>
  <p class="confirm" id="confirm"></p>
</div>
`,
    css: `
:root{--bg:#0B0F19;--text:#F1F5F9;--muted:#64748B;--accent:#38BDF8;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;min-height:100vh;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;}
.grid-bg{position:absolute;inset:0;background-image:linear-gradient(rgba(56,189,248,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(56,189,248,.06) 1px,transparent 1px);background-size:40px 40px;mask-image:radial-gradient(circle at center,black,transparent 75%);}
.content{text-align:center;z-index:1;padding:24px;}
.eyebrow{color:var(--accent);letter-spacing:.1em;text-transform:uppercase;font-size:.8rem;margin-bottom:12px;}
h1{font-size:2.8rem;line-height:1.2;font-weight:800;margin-bottom:36px;}
.countdown{display:flex;gap:20px;justify-content:center;margin-bottom:40px;}
.unit{background:#111827;border:1px solid #1F2937;border-radius:12px;padding:16px 20px;min-width:76px;}
.unit span{display:block;font-size:1.8rem;font-weight:800;color:var(--accent);}
.unit small{color:var(--muted);font-size:.7rem;text-transform:uppercase;}
form{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;}
form input{background:#111827;border:1px solid #1F2937;color:var(--text);padding:12px 16px;border-radius:10px;min-width:220px;}
form button{background:var(--accent);color:#0B0F19;border:none;padding:12px 24px;border-radius:10px;font-weight:700;cursor:pointer;}
.confirm{color:#4ADE80;margin-top:14px;font-size:.9rem;height:1em;}
`,
    js: `
var launch = new Date().getTime() + (5*24*60*60*1000 + 13*60*60*1000);
function tick(){
  var now = new Date().getTime();
  var diff = Math.max(0, launch - now);
  document.getElementById('d').textContent = String(Math.floor(diff/86400000)).padStart(2,'0');
  document.getElementById('h').textContent = String(Math.floor(diff%86400000/3600000)).padStart(2,'0');
  document.getElementById('m').textContent = String(Math.floor(diff%3600000/60000)).padStart(2,'0');
  document.getElementById('s').textContent = String(Math.floor(diff%60000/1000)).padStart(2,'0');
}
tick();
setInterval(tick, 1000);
document.getElementById('waitlist').addEventListener('submit', function(e){
  e.preventDefault();
  document.getElementById('confirm').textContent = "You're on the list!";
  e.target.reset();
});
`,
  },
  {
    title: "Tiers Pricing Table",
    slug: "tiers-pricing-table",
    category: "Pricing",
    tags: ["pricing", "table", "toggle", "saas"],
    description: "A three-tier pricing table with a monthly/yearly toggle and highlighted recommended plan.",
    thumbnailGradient: "linear-gradient(135deg,#065F46,#10B981)",
    isPremium: false,
    price: 0,
    priceLocal: 0,
    featured: false,
    html: `
<div class="wrap">
  <h1>Simple, transparent pricing</h1>
  <div class="toggle">
    <span>Monthly</span>
    <label class="switch"><input type="checkbox" id="cycle"/><span class="slider"></span></label>
    <span>Yearly <em>-20%</em></span>
  </div>
  <div class="plans">
    <div class="plan">
      <h3>Starter</h3>
      <p class="price"><span>$</span><span class="amount" data-m="9" data-y="7">9</span><span>/mo</span></p>
      <ul><li>3 projects</li><li>Community support</li><li>1 GB storage</li></ul>
      <button>Choose Starter</button>
    </div>
    <div class="plan featured">
      <p class="badge">Most popular</p>
      <h3>Pro</h3>
      <p class="price"><span>$</span><span class="amount" data-m="29" data-y="23">29</span><span>/mo</span></p>
      <ul><li>Unlimited projects</li><li>Priority support</li><li>50 GB storage</li><li>Team collaboration</li></ul>
      <button>Choose Pro</button>
    </div>
    <div class="plan">
      <h3>Enterprise</h3>
      <p class="price"><span>$</span><span class="amount" data-m="99" data-y="79">99</span><span>/mo</span></p>
      <ul><li>Unlimited everything</li><li>Dedicated manager</li><li>SLA guarantee</li></ul>
      <button>Contact sales</button>
    </div>
  </div>
</div>
`,
    css: `
:root{--bg:#F8FAFC;--text:#0F172A;--muted:#64748B;--accent:#059669;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.wrap{padding:80px 24px;text-align:center;}
h1{font-size:2.2rem;margin-bottom:24px;}
.toggle{display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:48px;color:var(--muted);font-size:.9rem;}
.toggle em{color:var(--accent);font-style:normal;font-weight:700;}
.switch{position:relative;width:44px;height:24px;}
.switch input{opacity:0;width:0;height:0;}
.slider{position:absolute;inset:0;background:#CBD5E1;border-radius:999px;cursor:pointer;transition:.3s;}
.slider::before{content:'';position:absolute;width:18px;height:18px;left:3px;top:3px;background:#fff;border-radius:50%;transition:.3s;}
input:checked + .slider{background:var(--accent);}
input:checked + .slider::before{transform:translateX(20px);}
.plans{display:flex;gap:24px;justify-content:center;flex-wrap:wrap;max-width:1000px;margin:0 auto;}
.plan{background:#fff;border:1px solid #E2E8F0;border-radius:20px;padding:36px 28px;width:280px;text-align:left;position:relative;transition:transform .25s;}
.plan:hover{transform:translateY(-6px);}
.plan.featured{border-color:var(--accent);box-shadow:0 20px 40px -20px rgba(5,150,105,.3);}
.badge{position:absolute;top:-12px;right:24px;background:var(--accent);color:#fff;font-size:.7rem;padding:4px 12px;border-radius:999px;}
.plan h3{font-size:1.1rem;margin-bottom:12px;}
.price{font-size:2.4rem;font-weight:800;margin-bottom:20px;}
.price span:first-child,.price span:last-child{font-size:1rem;font-weight:600;color:var(--muted);}
.plan ul{list-style:none;margin-bottom:28px;}
.plan li{padding:8px 0;color:var(--muted);font-size:.92rem;border-top:1px solid #F1F5F9;}
.plan button{width:100%;background:var(--text);color:#fff;border:none;padding:12px;border-radius:10px;font-weight:600;cursor:pointer;}
.plan.featured button{background:var(--accent);}
`,
    js: `
var toggle = document.getElementById('cycle');
var amounts = document.querySelectorAll('.amount');
toggle.addEventListener('change', function(){
  amounts.forEach(function(el){
    el.textContent = toggle.checked ? el.getAttribute('data-y') : el.getAttribute('data-m');
  });
});
`,
  },
];
