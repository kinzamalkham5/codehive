export const part4 = [
  {
    title: "Pulse Admin Dashboard",
    slug: "pulse-admin-dashboard",
    category: "Dashboard",
    tags: ["dashboard", "admin", "analytics", "premium"],
    description: "A full analytics dashboard with animated stat cards, a canvas line chart and a live-updating activity feed.",
    thumbnailGradient: "linear-gradient(135deg,#1E293B,#0EA5E9)",
    isPremium: true,
    price: 12,
    priceLocal: 1500,
    featured: true,
    html: `
<div class="app">
  <aside class="sidebar">
    <div class="brand">Pulse</div>
    <nav>
      <a class="active">Overview</a><a>Customers</a><a>Revenue</a><a>Reports</a><a>Settings</a>
    </nav>
  </aside>
  <main>
    <header><h1>Overview</h1><span class="date">Aug 1, 2026</span></header>
    <section class="cards">
      <div class="card"><span class="label">Revenue</span><span class="value" data-target="48200">$0</span><span class="delta up">+12.4%</span></div>
      <div class="card"><span class="label">New users</span><span class="value" data-target="1204">0</span><span class="delta up">+4.1%</span></div>
      <div class="card"><span class="label">Churn</span><span class="value" data-target="2">0%</span><span class="delta down">-0.3%</span></div>
    </section>
    <section class="chart-wrap"><canvas id="chart" height="220"></canvas></section>
    <section class="feed">
      <h3>Live activity</h3>
      <ul id="feedList"></ul>
    </section>
  </main>
</div>
`,
    css: `
:root{--bg:#0B1120;--panel:#111A2E;--line:#1E293B;--text:#E2E8F0;--muted:#64748B;--accent:#38BDF8;--up:#4ADE80;--down:#F87171;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.app{display:grid;grid-template-columns:220px 1fr;min-height:100vh;}
.sidebar{background:var(--panel);border-right:1px solid var(--line);padding:28px 20px;}
.brand{font-weight:800;font-size:1.2rem;margin-bottom:32px;color:var(--accent);}
nav{display:flex;flex-direction:column;gap:4px;}
nav a{padding:10px 14px;border-radius:8px;color:var(--muted);text-decoration:none;font-size:.9rem;cursor:pointer;}
nav a.active,nav a:hover{background:rgba(56,189,248,.1);color:var(--accent);}
main{padding:32px 40px;}
header{display:flex;justify-content:space-between;align-items:center;margin-bottom:28px;}
header h1{font-size:1.5rem;}
.date{color:var(--muted);font-size:.85rem;}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-bottom:28px;}
.card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:20px;display:flex;flex-direction:column;gap:6px;}
.label{color:var(--muted);font-size:.8rem;text-transform:uppercase;letter-spacing:.04em;}
.value{font-size:1.8rem;font-weight:800;}
.delta{font-size:.8rem;font-weight:600;width:fit-content;padding:2px 8px;border-radius:6px;}
.delta.up{color:var(--up);background:rgba(74,222,128,.1);}
.delta.down{color:var(--down);background:rgba(248,113,113,.1);}
.chart-wrap{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:20px;margin-bottom:28px;}
.feed{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:20px;}
.feed h3{font-size:.95rem;margin-bottom:14px;color:var(--muted);}
.feed ul{list-style:none;}
.feed li{padding:10px 0;border-top:1px solid var(--line);font-size:.88rem;color:var(--text);opacity:0;animation:fadeIn .4s forwards;}
@keyframes fadeIn{to{opacity:1;}}
@media(max-width:800px){.app{grid-template-columns:1fr;}.sidebar{display:none;}.cards{grid-template-columns:1fr;}}
`,
    js: `
document.querySelectorAll('.value').forEach(function(el){
  var target = parseFloat(el.getAttribute('data-target'));
  var prefix = el.textContent.startsWith('$') ? '$' : '';
  var suffix = el.textContent.endsWith('%') ? '%' : '';
  var cur = 0;
  var step = target / 50;
  var timer = setInterval(function(){
    cur += step;
    if(cur >= target){ cur = target; clearInterval(timer); }
    el.textContent = prefix + Math.round(cur).toLocaleString() + suffix;
  }, 20);
});

var canvas = document.getElementById('chart');
var ctx = canvas.getContext('2d');
canvas.width = canvas.offsetWidth;
var data = [30,45,28,60,42,70,55,80,65,90,75,95];
function draw(){
  var w = canvas.width, h = canvas.height;
  ctx.clearRect(0,0,w,h);
  ctx.beginPath();
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 2;
  data.forEach(function(v, i){
    var x = (i / (data.length - 1)) * w;
    var y = h - (v / 100) * h;
    if(i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();
  ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath();
  var grad = ctx.createLinearGradient(0,0,0,h);
  grad.addColorStop(0, 'rgba(56,189,248,.3)');
  grad.addColorStop(1, 'rgba(56,189,248,0)');
  ctx.fillStyle = grad;
  ctx.fill();
}
draw();

var events = ['New signup from Berlin','Invoice #2291 paid','Server latency normalized','New comment on Report Q3','API key rotated'];
var feedList = document.getElementById('feedList');
function addEvent(){
  var li = document.createElement('li');
  li.textContent = events[Math.floor(Math.random() * events.length)] + ' — just now';
  feedList.prepend(li);
  if(feedList.children.length > 6) feedList.removeChild(feedList.lastChild);
}
addEvent();
setInterval(addEvent, 3000);
`,
  },
  {
    title: "Atelier Product Page",
    slug: "atelier-product-page",
    category: "E-commerce",
    tags: ["ecommerce", "product", "shop", "premium"],
    description: "A premium e-commerce product page with image gallery, size selector and animated add-to-cart.",
    thumbnailGradient: "linear-gradient(135deg,#292524,#57534E)",
    isPremium: true,
    price: 10,
    priceLocal: 1200,
    featured: false,
    html: `
<div class="wrap">
  <div class="gallery">
    <div class="main-img" id="mainImg"></div>
    <div class="thumbs">
      <div class="thumb active" data-c="#57534E"></div>
      <div class="thumb" data-c="#78716C"></div>
      <div class="thumb" data-c="#292524"></div>
    </div>
  </div>
  <div class="info">
    <p class="cat">Outerwear</p>
    <h1>Wool Overcoat</h1>
    <p class="price">$340</p>
    <p class="desc">Tailored from 100% Italian wool with a half-belt back and horn buttons. Cut for a relaxed, structured silhouette.</p>
    <div class="sizes">
      <span>Size</span>
      <div class="size-row">
        <button class="size">XS</button><button class="size active">S</button><button class="size">M</button><button class="size">L</button><button class="size">XL</button>
      </div>
    </div>
    <button class="add-cart" id="addCart">Add to bag — $340</button>
  </div>
</div>
`,
    css: `
:root{--bg:#FAFAF9;--text:#1C1917;--muted:#78716C;--accent:#292524;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.wrap{display:grid;grid-template-columns:1fr 1fr;gap:60px;max-width:1000px;margin:0 auto;padding:60px 24px;}
.main-img{height:480px;border-radius:16px;background:#57534E;transition:background .3s;}
.thumbs{display:flex;gap:12px;margin-top:16px;}
.thumb{width:64px;height:64px;border-radius:10px;cursor:pointer;opacity:.6;border:2px solid transparent;}
.thumb.active{opacity:1;border-color:var(--accent);}
.cat{color:var(--muted);font-size:.85rem;text-transform:uppercase;letter-spacing:.05em;margin-bottom:8px;}
.info h1{font-size:2rem;margin-bottom:12px;}
.price{font-size:1.4rem;font-weight:700;margin-bottom:20px;}
.desc{color:var(--muted);line-height:1.7;margin-bottom:28px;}
.sizes span{display:block;font-size:.85rem;color:var(--muted);margin-bottom:10px;}
.size-row{display:flex;gap:8px;margin-bottom:32px;}
.size{width:44px;height:44px;border:1px solid #E7E5E4;background:#fff;border-radius:8px;cursor:pointer;font-weight:600;}
.size.active{background:var(--accent);color:#fff;border-color:var(--accent);}
.add-cart{width:100%;background:var(--accent);color:#fff;border:none;padding:16px;border-radius:10px;font-weight:700;font-size:1rem;cursor:pointer;transition:transform .2s;}
.add-cart.added{background:#16A34A;}
@media(max-width:800px){.wrap{grid-template-columns:1fr;}}
`,
    js: `
document.querySelectorAll('.thumb').forEach(function(t){
  t.addEventListener('click', function(){
    document.querySelectorAll('.thumb').forEach(function(x){ x.classList.remove('active'); });
    t.classList.add('active');
    document.getElementById('mainImg').style.background = t.getAttribute('data-c');
  });
});
document.querySelectorAll('.size').forEach(function(s){
  s.addEventListener('click', function(){
    document.querySelectorAll('.size').forEach(function(x){ x.classList.remove('active'); });
    s.classList.add('active');
  });
});
document.getElementById('addCart').addEventListener('click', function(){
  this.textContent = 'Added to bag ✓';
  this.classList.add('added');
  var self = this;
  setTimeout(function(){ self.textContent = 'Add to bag — $340'; self.classList.remove('added'); }, 1800);
});
`,
  },
  {
    title: "Swift Checkout",
    slug: "swift-checkout",
    category: "E-commerce",
    tags: ["checkout", "payment", "cart", "premium"],
    description: "A polished multi-step checkout flow with an order summary, card-input formatting and progress indicator.",
    thumbnailGradient: "linear-gradient(135deg,#1D4ED8,#7C3AED)",
    isPremium: true,
    price: 14,
    priceLocal: 1800,
    featured: true,
    html: `
<div class="wrap">
  <div class="steps">
    <div class="step active" data-s="1"><span>1</span>Shipping</div>
    <div class="step" data-s="2"><span>2</span>Payment</div>
    <div class="step" data-s="3"><span>3</span>Confirm</div>
  </div>
  <div class="grid">
    <form id="checkoutForm">
      <div class="panel" data-panel="1">
        <input type="text" placeholder="Full name" required/>
        <input type="text" placeholder="Address" required/>
        <div class="row"><input type="text" placeholder="City"/><input type="text" placeholder="ZIP"/></div>
        <button type="button" class="next">Continue to payment</button>
      </div>
      <div class="panel" data-panel="2" hidden>
        <input type="text" id="card" placeholder="Card number" maxlength="19"/>
        <div class="row"><input type="text" placeholder="MM/YY" maxlength="5"/><input type="text" placeholder="CVC" maxlength="3"/></div>
        <button type="button" class="next">Review order</button>
      </div>
      <div class="panel" data-panel="3" hidden>
        <p class="confirm-msg">Everything looks good — click below to place your order.</p>
        <button type="submit" class="place">Place order — $128.00</button>
      </div>
    </form>
    <aside class="summary">
      <h3>Order summary</h3>
      <div class="line"><span>Wool Overcoat</span><span>$340</span></div>
      <div class="line muted"><span>Shipping</span><span>Free</span></div>
      <div class="line muted"><span>Tax</span><span>$27.20</span></div>
      <div class="line total"><span>Total</span><span>$367.20</span></div>
    </aside>
  </div>
</div>
`,
    css: `
:root{--bg:#F8FAFC;--panel:#fff;--text:#0F172A;--muted:#64748B;--accent:#4338CA;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.wrap{max-width:900px;margin:0 auto;padding:60px 24px;}
.steps{display:flex;gap:24px;margin-bottom:40px;}
.step{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:.9rem;font-weight:600;}
.step span{width:26px;height:26px;border-radius:50%;background:#E2E8F0;color:#fff;display:flex;align-items:center;justify-content:center;font-size:.8rem;}
.step.active{color:var(--accent);}
.step.active span{background:var(--accent);}
.grid{display:grid;grid-template-columns:1.4fr 1fr;gap:40px;}
.panel{display:flex;flex-direction:column;gap:14px;}
.panel input{padding:14px 16px;border:1px solid #E2E8F0;border-radius:10px;font-size:1rem;}
.row{display:flex;gap:14px;}
.next,.place{background:var(--accent);color:#fff;border:none;padding:14px;border-radius:10px;font-weight:600;cursor:pointer;margin-top:8px;}
.confirm-msg{color:var(--muted);margin-bottom:16px;}
.summary{background:var(--panel);border:1px solid #E2E8F0;border-radius:16px;padding:24px;height:fit-content;}
.summary h3{margin-bottom:16px;font-size:1rem;}
.line{display:flex;justify-content:space-between;padding:10px 0;font-size:.92rem;}
.line.muted{color:var(--muted);}
.line.total{border-top:1px solid #E2E8F0;margin-top:8px;padding-top:14px;font-weight:800;font-size:1.05rem;}
@media(max-width:800px){.grid{grid-template-columns:1fr;}}
`,
    js: `
var steps = document.querySelectorAll('.step');
var panels = document.querySelectorAll('.panel');
function goTo(n){
  steps.forEach(function(s){ s.classList.toggle('active', s.getAttribute('data-s') === String(n)); });
  panels.forEach(function(p){ p.hidden = p.getAttribute('data-panel') !== String(n); });
}
document.querySelectorAll('.next').forEach(function(btn, i){
  btn.addEventListener('click', function(){ goTo(i + 2); });
});
var card = document.getElementById('card');
if(card){
  card.addEventListener('input', function(){
    var digits = card.value.replace(/\\D/g,'').slice(0,16);
    card.value = digits.replace(/(.{4})/g,'$1 ').trim();
  });
}
document.getElementById('checkoutForm').addEventListener('submit', function(e){
  e.preventDefault();
  var btn = e.target.querySelector('.place');
  btn.textContent = 'Order placed ✓';
  btn.style.background = '#16A34A';
});
`,
  },
  {
    title: "Flow Kanban Board",
    slug: "flow-kanban-board",
    category: "Productivity",
    tags: ["kanban", "board", "drag and drop", "premium"],
    description: "A fully draggable kanban board with three columns, add-task inputs and persistent card counts.",
    thumbnailGradient: "linear-gradient(135deg,#7C2D12,#EA580C)",
    isPremium: true,
    price: 13,
    priceLocal: 1600,
    featured: false,
    html: `
<div class="board">
  <div class="column" data-status="todo">
    <h3>To do <span class="count">0</span></h3>
    <div class="cards" id="todo"></div>
    <div class="add"><input placeholder="Add a task..." id="todoInput"/></div>
  </div>
  <div class="column" data-status="progress">
    <h3>In progress <span class="count">0</span></h3>
    <div class="cards" id="progress"></div>
    <div class="add"><input placeholder="Add a task..." id="progressInput"/></div>
  </div>
  <div class="column" data-status="done">
    <h3>Done <span class="count">0</span></h3>
    <div class="cards" id="done"></div>
    <div class="add"><input placeholder="Add a task..." id="doneInput"/></div>
  </div>
</div>
`,
    css: `
:root{--bg:#FFF7ED;--panel:#fff;--text:#431407;--muted:#9A3412;--accent:#EA580C;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.board{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;padding:48px;max-width:1000px;margin:0 auto;}
.column{background:#FFEDD5;border-radius:16px;padding:16px;min-height:400px;}
.column h3{font-size:.9rem;margin-bottom:14px;display:flex;align-items:center;gap:8px;}
.count{background:var(--accent);color:#fff;font-size:.7rem;padding:2px 8px;border-radius:999px;}
.cards{display:flex;flex-direction:column;gap:10px;min-height:60px;margin-bottom:12px;}
.card{background:var(--panel);border-radius:10px;padding:12px 14px;font-size:.9rem;cursor:grab;box-shadow:0 1px 2px rgba(0,0,0,.05);}
.card.dragging{opacity:.4;}
.column.drag-over{outline:2px dashed var(--accent);outline-offset:-4px;}
.add input{width:100%;border:1px dashed #FDBA74;background:transparent;padding:10px 12px;border-radius:8px;font-size:.85rem;}
`,
    js: `
var seed = { todo: ['Design onboarding flow','Write Q3 report'], progress: ['Fix checkout bug'], done: ['Ship dark mode'] };
function updateCounts(){
  document.querySelectorAll('.column').forEach(function(col){
    var status = col.getAttribute('data-status');
    var n = document.getElementById(status).children.length;
    col.querySelector('.count').textContent = n;
  });
}
function makeCard(text){
  var card = document.createElement('div');
  card.className = 'card';
  card.draggable = true;
  card.textContent = text;
  card.addEventListener('dragstart', function(){ card.classList.add('dragging'); });
  card.addEventListener('dragend', function(){ card.classList.remove('dragging'); updateCounts(); });
  return card;
}
Object.keys(seed).forEach(function(status){
  seed[status].forEach(function(text){
    document.getElementById(status).appendChild(makeCard(text));
  });
});
document.querySelectorAll('.column').forEach(function(col){
  col.addEventListener('dragover', function(e){
    e.preventDefault();
    col.classList.add('drag-over');
  });
  col.addEventListener('dragleave', function(){ col.classList.remove('drag-over'); });
  col.addEventListener('drop', function(e){
    e.preventDefault();
    col.classList.remove('drag-over');
    var dragging = document.querySelector('.dragging');
    if(dragging) col.querySelector('.cards').appendChild(dragging);
    updateCounts();
  });
});
['todo','progress','done'].forEach(function(status){
  var input = document.getElementById(status + 'Input');
  input.addEventListener('keydown', function(e){
    if(e.key === 'Enter' && input.value.trim()){
      document.getElementById(status).appendChild(makeCard(input.value.trim()));
      input.value = '';
      updateCounts();
    }
  });
});
updateCounts();
`,
  },
  {
    title: "Waveform Music Player",
    slug: "waveform-music-player",
    category: "Media",
    tags: ["music player", "widget", "audio ui", "premium"],
    description: "An animated music player widget with a pulsing waveform, play/pause and a draggable progress bar.",
    thumbnailGradient: "linear-gradient(135deg,#4C1D95,#DB2777)",
    isPremium: true,
    price: 9,
    priceLocal: 1100,
    featured: false,
    html: `
<div class="player">
  <div class="art"></div>
  <div class="meta">
    <h3>Midnight Drive</h3>
    <p>Nova Collective</p>
  </div>
  <div class="wave" id="wave"></div>
  <div class="progress-bar"><div class="fill" id="fill"></div></div>
  <div class="times"><span id="cur">0:00</span><span>3:42</span></div>
  <div class="controls">
    <button id="prev">⏮</button>
    <button id="play">▶</button>
    <button id="next">⏭</button>
  </div>
</div>
`,
    css: `
:root{--bg:#180B2E;--panel:#241340;--text:#F3E8FF;--muted:#B794D4;--accent:#DB2777;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;}
.player{background:var(--panel);border-radius:24px;padding:28px;width:300px;text-align:center;}
.art{width:100%;height:180px;border-radius:16px;background:linear-gradient(135deg,#4C1D95,#DB2777);margin-bottom:20px;}
.meta h3{font-size:1.1rem;}
.meta p{color:var(--muted);font-size:.85rem;margin-bottom:16px;}
.wave{display:flex;align-items:flex-end;gap:3px;height:36px;justify-content:center;margin-bottom:16px;}
.wave span{width:3px;background:var(--accent);border-radius:2px;animation:wave 1.2s ease-in-out infinite;}
@keyframes wave{0%,100%{height:20%;}50%{height:100%;}}
.progress-bar{height:4px;background:#3B1F5C;border-radius:4px;margin-bottom:8px;cursor:pointer;}
.fill{height:100%;width:0%;background:var(--accent);border-radius:4px;}
.times{display:flex;justify-content:space-between;font-size:.75rem;color:var(--muted);margin-bottom:20px;}
.controls{display:flex;justify-content:center;gap:20px;align-items:center;}
.controls button{background:none;border:none;color:var(--text);font-size:1.2rem;cursor:pointer;}
#play{width:48px;height:48px;background:var(--accent);border-radius:50%;font-size:1rem;}
`,
    js: `
var waveEl = document.getElementById('wave');
for(var i=0;i<24;i++){
  var bar = document.createElement('span');
  bar.style.animationDelay = (i * 0.05) + 's';
  waveEl.appendChild(bar);
}
var playing = false;
var playBtn = document.getElementById('play');
var fill = document.getElementById('fill');
var cur = document.getElementById('cur');
var progress = 0;
var timer = null;
function formatTime(sec){
  var m = Math.floor(sec / 60);
  var s = Math.floor(sec % 60);
  return m + ':' + (s < 10 ? '0' : '') + s;
}
playBtn.addEventListener('click', function(){
  playing = !playing;
  playBtn.textContent = playing ? '⏸' : '▶';
  waveEl.style.opacity = playing ? '1' : '.3';
  if(playing){
    timer = setInterval(function(){
      progress = Math.min(100, progress + 0.46);
      fill.style.width = progress + '%';
      cur.textContent = formatTime((progress/100) * 222);
      if(progress >= 100) clearInterval(timer);
    }, 1000);
  } else {
    clearInterval(timer);
  }
});
document.querySelector('.progress-bar').addEventListener('click', function(e){
  var rect = this.getBoundingClientRect();
  progress = ((e.clientX - rect.left) / rect.width) * 100;
  fill.style.width = progress + '%';
  cur.textContent = formatTime((progress/100) * 222);
});
`,
  },
];
