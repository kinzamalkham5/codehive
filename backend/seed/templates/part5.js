export const part5 = [
  {
    title: "Ledger Crypto Dashboard",
    slug: "ledger-crypto-dashboard",
    category: "Dashboard",
    tags: ["crypto", "dashboard", "finance", "premium"],
    description: "A crypto portfolio dashboard with live-simulated price ticker, holdings table and animated sparklines.",
    thumbnailGradient: "linear-gradient(135deg,#052E16,#16A34A)",
    isPremium: true,
    price: 15,
    priceLocal: 1900,
    featured: true,
    html: `
<div class="app">
  <header class="topbar">
    <div class="logo">Ledger</div>
    <div class="ticker" id="ticker">BTC $0</div>
  </header>
  <main>
    <section class="balance">
      <p>Total balance</p>
      <h1 id="total">$0</h1>
      <span class="change up">+3.24% today</span>
    </section>
    <table class="holdings">
      <thead><tr><th>Asset</th><th>Price</th><th>Holdings</th><th>Value</th><th>Trend</th></tr></thead>
      <tbody id="holdingsBody"></tbody>
    </table>
  </main>
</div>
`,
    css: `
:root{--bg:#04140A;--panel:#0B1F13;--line:#123420;--text:#E7FCE9;--muted:#5F9C77;--accent:#22C55E;--down:#F87171;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.topbar{display:flex;justify-content:space-between;align-items:center;padding:24px 40px;border-bottom:1px solid var(--line);}
.logo{font-weight:800;color:var(--accent);}
.ticker{font-family:monospace;color:var(--muted);font-size:.9rem;}
main{padding:40px;max-width:820px;margin:0 auto;}
.balance{text-align:center;margin-bottom:40px;}
.balance p{color:var(--muted);margin-bottom:8px;}
.balance h1{font-size:3rem;font-weight:800;}
.change{display:inline-block;margin-top:8px;font-size:.85rem;padding:4px 12px;border-radius:999px;}
.change.up{color:var(--accent);background:rgba(34,197,94,.1);}
.holdings{width:100%;border-collapse:collapse;background:var(--panel);border-radius:14px;overflow:hidden;}
.holdings th{text-align:left;padding:14px 18px;color:var(--muted);font-size:.75rem;text-transform:uppercase;border-bottom:1px solid var(--line);}
.holdings td{padding:16px 18px;border-bottom:1px solid var(--line);font-size:.92rem;}
.trend{width:60px;height:24px;}
.up-text{color:var(--accent);}
.down-text{color:var(--down);}
`,
    js: `
var assets = [
  {name:'Bitcoin', sym:'BTC', price:64230, qty:0.42, dir:1},
  {name:'Ethereum', sym:'ETH', price:3180, qty:2.1, dir:1},
  {name:'Solana', sym:'SOL', price:142, qty:18, dir:-1},
];
function render(){
  var body = document.getElementById('holdingsBody');
  body.innerHTML = '';
  var total = 0;
  assets.forEach(function(a){
    var value = a.price * a.qty;
    total += value;
    var tr = document.createElement('tr');
    tr.innerHTML = '<td>' + a.name + ' <span style="color:#5F9C77">' + a.sym + '</span></td>' +
      '<td>$' + a.price.toLocaleString() + '</td>' +
      '<td>' + a.qty + ' ' + a.sym + '</td>' +
      '<td>$' + value.toLocaleString(undefined,{maximumFractionDigits:0}) + '</td>' +
      '<td class="' + (a.dir > 0 ? 'up-text' : 'down-text') + '">' + (a.dir > 0 ? '▲' : '▼') + ' ' + (Math.random()*4).toFixed(1) + '%</td>';
    body.appendChild(tr);
  });
  document.getElementById('total').textContent = '$' + total.toLocaleString(undefined,{maximumFractionDigits:0});
  document.getElementById('ticker').textContent = 'BTC $' + assets[0].price.toLocaleString();
}
render();
setInterval(function(){
  assets.forEach(function(a){
    var delta = (Math.random() - 0.5) * a.price * 0.01;
    a.price = Math.max(1, a.price + delta);
    a.dir = delta >= 0 ? 1 : -1;
  });
  render();
}, 2500);
`,
  },
  {
    title: "Palm Hotel Booking",
    slug: "palm-hotel-booking",
    category: "Travel",
    tags: ["hotel", "booking", "travel", "premium"],
    description: "A resort booking page with a date-range picker, guest counter and animated price calculator.",
    thumbnailGradient: "linear-gradient(135deg,#0C4A6E,#0EA5E9)",
    isPremium: true,
    price: 11,
    priceLocal: 1400,
    featured: false,
    html: `
<header class="hero">
  <nav class="nav"><div class="logo">Palm & Tide</div><span>Maldives</span></nav>
  <h1>Your escape<br/>begins here.</h1>
</header>
<section class="booking">
  <div class="field"><label>Check in</label><input type="date" id="checkin"/></div>
  <div class="field"><label>Check out</label><input type="date" id="checkout"/></div>
  <div class="field guests">
    <label>Guests</label>
    <div class="counter">
      <button id="minus">−</button><span id="guestCount">2</span><button id="plus">+</button>
    </div>
  </div>
  <div class="summary">
    <p><span id="nights">0</span> nights &times; $420</p>
    <h3 id="totalPrice">$0</h3>
    <button class="cta">Book stay</button>
  </div>
</section>
`,
    css: `
:root{--bg:#F0F9FF;--panel:#fff;--text:#0C4A6E;--muted:#0369A1;--accent:#0EA5E9;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.hero{background:linear-gradient(135deg,#0C4A6E,#0EA5E9);color:#fff;padding:28px 48px 80px;}
.nav{display:flex;justify-content:space-between;align-items:center;margin-bottom:60px;}
.logo{font-weight:800;}
.hero h1{font-size:2.6rem;line-height:1.2;}
.booking{background:var(--panel);max-width:900px;margin:-48px auto 60px;border-radius:20px;box-shadow:0 20px 50px -20px rgba(14,165,233,.4);padding:28px;display:grid;grid-template-columns:1fr 1fr 1fr 1.3fr;gap:20px;align-items:end;}
.field{display:flex;flex-direction:column;gap:8px;}
.field label{font-size:.75rem;color:var(--muted);text-transform:uppercase;letter-spacing:.04em;}
.field input{padding:10px 12px;border:1px solid #BAE6FD;border-radius:8px;font-family:inherit;}
.counter{display:flex;align-items:center;gap:14px;border:1px solid #BAE6FD;border-radius:8px;padding:8px 12px;}
.counter button{background:var(--accent);color:#fff;border:none;width:26px;height:26px;border-radius:50%;cursor:pointer;font-size:1rem;}
.summary{background:#F0F9FF;border-radius:12px;padding:16px;text-align:center;}
.summary p{font-size:.8rem;color:var(--muted);}
.summary h3{font-size:1.4rem;margin:6px 0 10px;}
.cta{width:100%;background:var(--accent);color:#fff;border:none;padding:12px;border-radius:8px;font-weight:700;cursor:pointer;}
@media(max-width:900px){.booking{grid-template-columns:1fr;}}
`,
    js: `
var guestCount = 2;
document.getElementById('plus').addEventListener('click', function(){
  guestCount++;
  document.getElementById('guestCount').textContent = guestCount;
});
document.getElementById('minus').addEventListener('click', function(){
  guestCount = Math.max(1, guestCount - 1);
  document.getElementById('guestCount').textContent = guestCount;
});
function calc(){
  var inDate = new Date(document.getElementById('checkin').value);
  var outDate = new Date(document.getElementById('checkout').value);
  var nights = Math.round((outDate - inDate) / 86400000);
  if(isNaN(nights) || nights < 0) nights = 0;
  document.getElementById('nights').textContent = nights;
  document.getElementById('totalPrice').textContent = '$' + (nights * 420).toLocaleString();
}
document.getElementById('checkin').addEventListener('change', calc);
document.getElementById('checkout').addEventListener('change', calc);
`,
  },
  {
    title: "Vitalis Clinic Landing",
    slug: "vitalis-clinic-landing",
    category: "Medical",
    tags: ["medical", "clinic", "healthcare", "premium"],
    description: "A calm, trustworthy medical clinic landing page with an appointment booking widget and doctor cards.",
    thumbnailGradient: "linear-gradient(135deg,#134E4A,#2DD4BF)",
    isPremium: true,
    price: 10,
    priceLocal: 1300,
    featured: false,
    html: `
<nav class="nav"><div class="logo">Vitalis Clinic</div><button class="btn">Book appointment</button></nav>
<header class="hero">
  <h1>Care that listens<br/>before it treats.</h1>
  <p>Same-week appointments with board-certified physicians.</p>
</header>
<section class="doctors">
  <div class="doc"><div class="photo p1"></div><h4>Dr. Amara Osei</h4><p>General Physician</p></div>
  <div class="doc"><div class="photo p2"></div><h4>Dr. Felix Grant</h4><p>Cardiologist</p></div>
  <div class="doc"><div class="photo p3"></div><h4>Dr. Sana Malik</h4><p>Pediatrician</p></div>
</section>
<section class="booking">
  <h2>Book an appointment</h2>
  <form id="apptForm">
    <select id="doctor"><option>Dr. Amara Osei</option><option>Dr. Felix Grant</option><option>Dr. Sana Malik</option></select>
    <input type="date" required/>
    <button type="submit">Confirm booking</button>
  </form>
  <p class="confirm" id="confirmMsg"></p>
</section>
`,
    css: `
:root{--bg:#F0FDFA;--panel:#fff;--text:#134E4A;--muted:#0F766E;--accent:#14B8A6;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.nav{display:flex;justify-content:space-between;align-items:center;padding:24px 48px;}
.logo{font-weight:800;}
.btn{background:var(--accent);color:#fff;border:none;padding:11px 20px;border-radius:8px;font-weight:600;cursor:pointer;}
.hero{padding:60px 48px 80px;text-align:center;}
.hero h1{font-size:2.6rem;line-height:1.2;}
.hero p{color:var(--muted);margin-top:16px;}
.doctors{display:flex;gap:24px;justify-content:center;padding:0 48px 80px;flex-wrap:wrap;}
.doc{background:var(--panel);border-radius:16px;padding:24px;width:180px;text-align:center;box-shadow:0 10px 30px -20px rgba(20,184,166,.4);}
.photo{width:70px;height:70px;border-radius:50%;margin:0 auto 12px;}
.p1{background:linear-gradient(135deg,#5EEAD4,#14B8A6);}
.p2{background:linear-gradient(135deg,#99F6E4,#0D9488);}
.p3{background:linear-gradient(135deg,#67E8F9,#0891B2);}
.doc h4{font-size:.95rem;}
.doc p{color:var(--muted);font-size:.8rem;margin-top:4px;}
.booking{background:var(--panel);padding:60px 48px;text-align:center;}
.booking h2{margin-bottom:24px;}
.booking form{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;max-width:520px;margin:0 auto;}
.booking select,.booking input{padding:12px 14px;border:1px solid #CCFBF1;border-radius:8px;font-family:inherit;flex:1;min-width:160px;}
.booking button{background:var(--accent);color:#fff;border:none;padding:12px 24px;border-radius:8px;font-weight:600;cursor:pointer;}
.confirm{color:#059669;margin-top:16px;font-weight:600;}
`,
    js: `
document.getElementById('apptForm').addEventListener('submit', function(e){
  e.preventDefault();
  var doc = document.getElementById('doctor').value;
  document.getElementById('confirmMsg').textContent = 'Appointment requested with ' + doc + '. We will confirm by email.';
  e.target.reset();
});
`,
  },
  {
    title: "Beacon Chat UI",
    slug: "beacon-chat-ui",
    category: "Productivity",
    tags: ["chat", "messaging", "ui", "premium"],
    description: "A messaging app UI with a conversation list, live typing indicator and animated message bubbles.",
    thumbnailGradient: "linear-gradient(135deg,#1E1B4B,#4F46E5)",
    isPremium: true,
    price: 12,
    priceLocal: 1500,
    featured: false,
    html: `
<div class="app">
  <aside class="convos">
    <div class="convo active"><div class="avatar a1"></div><div><h4>Maya Chen</h4><p>Sounds good, see you then!</p></div></div>
    <div class="convo"><div class="avatar a2"></div><div><h4>Design Team</h4><p>Ravi: pushed the new mockups</p></div></div>
    <div class="convo"><div class="avatar a3"></div><div><h4>Sam Torres</h4><p>Can you review the PR?</p></div></div>
  </aside>
  <main class="chat">
    <header><div class="avatar a1"></div><div><h4>Maya Chen</h4><p class="status">Online</p></div></header>
    <div class="messages" id="messages">
      <div class="msg them">Hey! Are we still on for the 3pm sync?</div>
      <div class="msg me">Yes, I'll send the agenda in a bit</div>
      <div class="msg them">Perfect, sounds good, see you then!</div>
    </div>
    <div class="typing" id="typing" hidden><span></span><span></span><span></span></div>
    <form id="msgForm"><input type="text" id="msgInput" placeholder="Type a message..."/><button type="submit">Send</button></form>
  </main>
</div>
`,
    css: `
:root{--bg:#0B0A1F;--panel:#141330;--line:#221F45;--text:#EDECFB;--muted:#8A85BE;--accent:#4F46E5;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.app{display:grid;grid-template-columns:280px 1fr;height:100vh;}
.convos{background:var(--panel);border-right:1px solid var(--line);overflow-y:auto;}
.convo{display:flex;gap:12px;padding:16px 20px;cursor:pointer;border-bottom:1px solid var(--line);}
.convo.active,.convo:hover{background:rgba(79,70,229,.12);}
.convo h4{font-size:.9rem;}
.convo p{color:var(--muted);font-size:.78rem;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:170px;}
.avatar{width:40px;height:40px;border-radius:50%;flex-shrink:0;}
.a1{background:linear-gradient(135deg,#F472B6,#4F46E5);}
.a2{background:linear-gradient(135deg,#34D399,#3B82F6);}
.a3{background:linear-gradient(135deg,#FBBF24,#F87171);}
.chat{display:flex;flex-direction:column;}
.chat header{display:flex;gap:12px;align-items:center;padding:18px 24px;border-bottom:1px solid var(--line);}
.status{color:#4ADE80;font-size:.75rem;}
.messages{flex:1;padding:24px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;}
.msg{max-width:60%;padding:12px 16px;border-radius:16px;font-size:.9rem;opacity:0;transform:translateY(10px);animation:pop .3s forwards;}
@keyframes pop{to{opacity:1;transform:translateY(0);}}
.msg.them{background:var(--panel);align-self:flex-start;border-bottom-left-radius:4px;}
.msg.me{background:var(--accent);align-self:flex-end;border-bottom-right-radius:4px;}
.typing{display:flex;gap:4px;padding:0 24px 12px;}
.typing span{width:6px;height:6px;background:var(--muted);border-radius:50%;animation:blink 1.2s infinite;}
.typing span:nth-child(2){animation-delay:.2s;}
.typing span:nth-child(3){animation-delay:.4s;}
@keyframes blink{0%,100%{opacity:.2;}50%{opacity:1;}}
#msgForm{display:flex;gap:10px;padding:16px 24px;border-top:1px solid var(--line);}
#msgInput{flex:1;background:var(--panel);border:1px solid var(--line);color:var(--text);padding:12px 16px;border-radius:10px;}
#msgForm button{background:var(--accent);color:#fff;border:none;padding:12px 20px;border-radius:10px;cursor:pointer;font-weight:600;}
`,
    js: `
var messages = document.getElementById('messages');
var typing = document.getElementById('typing');
document.getElementById('msgForm').addEventListener('submit', function(e){
  e.preventDefault();
  var input = document.getElementById('msgInput');
  if(!input.value.trim()) return;
  var div = document.createElement('div');
  div.className = 'msg me';
  div.textContent = input.value;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
  input.value = '';
  typing.hidden = false;
  setTimeout(function(){
    typing.hidden = true;
    var reply = document.createElement('div');
    reply.className = 'msg them';
    reply.textContent = 'Got it, thanks!';
    messages.appendChild(reply);
    messages.scrollTop = messages.scrollHeight;
  }, 1600);
});
`,
  },
  {
    title: "Matrix Feature Comparison",
    slug: "matrix-feature-comparison",
    category: "Pricing",
    tags: ["pricing", "comparison", "feature matrix", "premium"],
    description: "A detailed feature-comparison pricing matrix across three plans with animated checkmarks and sticky header.",
    thumbnailGradient: "linear-gradient(135deg,#1E293B,#475569)",
    isPremium: true,
    price: 8,
    priceLocal: 1000,
    featured: false,
    html: `
<div class="wrap">
  <h1>Compare plans</h1>
  <div class="table-wrap">
    <table>
      <thead>
        <tr><th>Feature</th><th>Starter</th><th class="highlight">Pro</th><th>Enterprise</th></tr>
      </thead>
      <tbody>
        <tr><td>Projects</td><td>3</td><td class="highlight">Unlimited</td><td>Unlimited</td></tr>
        <tr><td>Team members</td><td>1</td><td class="highlight">10</td><td>Unlimited</td></tr>
        <tr><td>API access</td><td class="no">—</td><td class="highlight yes">✓</td><td class="yes">✓</td></tr>
        <tr><td>Custom domain</td><td class="no">—</td><td class="highlight yes">✓</td><td class="yes">✓</td></tr>
        <tr><td>SSO</td><td class="no">—</td><td class="highlight no">—</td><td class="yes">✓</td></tr>
        <tr><td>SLA</td><td class="no">—</td><td class="highlight no">—</td><td class="yes">✓</td></tr>
        <tr><td>Priority support</td><td class="no">—</td><td class="highlight yes">✓</td><td class="yes">✓</td></tr>
      </tbody>
    </table>
  </div>
</div>
`,
    css: `
:root{--bg:#F8FAFC;--text:#0F172A;--muted:#64748B;--accent:#334155;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.wrap{max-width:800px;margin:0 auto;padding:70px 24px;text-align:center;}
h1{font-size:2rem;margin-bottom:36px;}
.table-wrap{overflow-x:auto;}
table{width:100%;border-collapse:collapse;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.06);}
th,td{padding:16px 20px;text-align:center;border-bottom:1px solid #F1F5F9;font-size:.92rem;}
th:first-child,td:first-child{text-align:left;color:var(--muted);}
thead th{background:var(--accent);color:#fff;font-size:.85rem;}
.highlight{background:#F0FDF4;}
thead .highlight{background:#059669;}
.yes{color:#059669;font-weight:800;opacity:0;animation:pop .4s forwards;}
.no{color:#CBD5E1;}
@keyframes pop{to{opacity:1;}}
`,
    js: `
var checks = document.querySelectorAll('.yes');
checks.forEach(function(c, i){ c.style.animationDelay = (i * 0.08) + 's'; });
`,
  },
];
