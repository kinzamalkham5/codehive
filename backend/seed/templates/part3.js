export const part3 = [
  {
    title: "Field Notes Blog Post",
    slug: "field-notes-blog-post",
    category: "Blog",
    tags: ["blog", "article", "reading", "typography"],
    description: "A reading-focused blog post layout with a progress bar, drop cap and pull quote.",
    thumbnailGradient: "linear-gradient(135deg,#78350F,#B45309)",
    isPremium: false,
    price: 0,
    priceLocal: 0,
    featured: false,
    html: `
<div class="progress" id="progress"></div>
<article>
  <p class="eyebrow">Design &middot; 7 min read</p>
  <h1>The quiet discipline of good spacing</h1>
  <p class="lede">Most interfaces don't fail because of color. They fail because of rhythm.</p>
  <p class="dropcap">Spacing is the part of design nobody notices when it's right, and everybody feels when it's wrong. It is the pause between words in a sentence &mdash; remove it and meaning collapses.</p>
  <blockquote>"Whitespace is not empty space. It is the shape of attention."</blockquote>
  <p>Consistent spacing systems, built on a single base unit, give an interface its heartbeat. Every margin and padding value should trace back to that unit, so the eye never has to recalibrate.</p>
</article>
`,
    css: `
:root{--bg:#FCFAF7;--text:#1C1917;--muted:#78716C;--accent:#B45309;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:Georgia,serif;}
.progress{position:fixed;top:0;left:0;height:3px;background:var(--accent);width:0%;z-index:10;transition:width .1s;}
article{max-width:680px;margin:0 auto;padding:100px 24px 140px;}
.eyebrow{font-family:'Inter',sans-serif;color:var(--accent);font-size:.8rem;letter-spacing:.08em;text-transform:uppercase;margin-bottom:16px;}
h1{font-size:2.6rem;line-height:1.2;margin-bottom:20px;}
.lede{font-size:1.3rem;color:var(--muted);margin-bottom:40px;line-height:1.5;}
.dropcap::first-letter{font-size:4rem;float:left;line-height:.8;padding-right:10px;color:var(--accent);font-weight:700;}
article p{font-size:1.15rem;line-height:1.8;margin-bottom:24px;}
blockquote{border-left:3px solid var(--accent);padding:8px 0 8px 24px;font-size:1.4rem;font-style:italic;margin:36px 0;color:#44403C;}
`,
    js: `
window.addEventListener('scroll', function(){
  var h = document.documentElement;
  var scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  document.getElementById('progress').style.width = scrolled + '%';
});
`,
  },
  {
    title: "Summit Event Landing",
    slug: "summit-event-landing",
    category: "Event",
    tags: ["event", "conference", "landing", "speakers"],
    description: "A conference landing page with animated speaker cards and a schedule tab switcher.",
    thumbnailGradient: "linear-gradient(135deg,#312E81,#6D28D9)",
    isPremium: false,
    price: 0,
    priceLocal: 0,
    featured: false,
    html: `
<nav class="nav"><div class="logo">SUMMIT '26</div><button class="btn">Get tickets</button></nav>
<header class="hero"><p class="date">March 14&ndash;16, San Francisco</p><h1>Where builders<br/>meet the future.</h1></header>
<section class="speakers">
  <h2>Speakers</h2>
  <div class="grid">
    <div class="speaker"><div class="avatar a1"></div><h4>Maya Chen</h4><p>CTO, Fluxwave</p></div>
    <div class="speaker"><div class="avatar a2"></div><h4>Ravi Patel</h4><p>Founder, Quiver</p></div>
    <div class="speaker"><div class="avatar a3"></div><h4>Lena Ortiz</h4><p>VP Design, Northlane</p></div>
  </div>
</section>
<section class="schedule">
  <h2>Schedule</h2>
  <div class="tabs">
    <button class="tab active" data-day="1">Day 1</button>
    <button class="tab" data-day="2">Day 2</button>
    <button class="tab" data-day="3">Day 3</button>
  </div>
  <div class="day-content" data-day="1"><p>9:00 &mdash; Opening keynote</p><p>11:00 &mdash; The next decade of interfaces</p></div>
  <div class="day-content" data-day="2" hidden><p>9:00 &mdash; Workshops begin</p><p>2:00 &mdash; Panel: scaling design teams</p></div>
  <div class="day-content" data-day="3" hidden><p>10:00 &mdash; Closing fireside chat</p></div>
</section>
`,
    css: `
:root{--bg:#0B0A1A;--panel:#151330;--text:#EDECFB;--muted:#9491C4;--accent:#8B5CF6;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.nav{display:flex;justify-content:space-between;align-items:center;padding:28px 48px;}
.logo{font-weight:800;letter-spacing:.02em;}
.btn{background:var(--accent);color:#fff;border:none;padding:12px 22px;border-radius:8px;font-weight:600;cursor:pointer;}
.hero{padding:60px 48px 90px;}
.date{color:var(--accent);font-weight:600;margin-bottom:16px;}
.hero h1{font-size:3.2rem;line-height:1.15;}
.speakers,.schedule{padding:60px 48px;}
h2{font-size:1rem;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);margin-bottom:28px;}
.grid{display:flex;gap:24px;flex-wrap:wrap;}
.speaker{background:var(--panel);border-radius:16px;padding:24px;width:180px;text-align:center;transition:transform .25s;}
.speaker:hover{transform:translateY(-6px);}
.avatar{width:64px;height:64px;border-radius:50%;margin:0 auto 12px;}
.a1{background:linear-gradient(135deg,#F472B6,#8B5CF6);}
.a2{background:linear-gradient(135deg,#34D399,#3B82F6);}
.a3{background:linear-gradient(135deg,#FBBF24,#F87171);}
.speaker h4{font-size:.95rem;}
.speaker p{color:var(--muted);font-size:.8rem;margin-top:4px;}
.tabs{display:flex;gap:10px;margin-bottom:24px;}
.tab{background:var(--panel);border:1px solid #2A2760;color:var(--muted);padding:10px 20px;border-radius:8px;cursor:pointer;}
.tab.active{background:var(--accent);color:#fff;border-color:var(--accent);}
.day-content p{padding:12px 0;border-bottom:1px solid #201D45;color:var(--muted);}
`,
    js: `
var tabs = document.querySelectorAll('.tab');
var contents = document.querySelectorAll('.day-content');
tabs.forEach(function(tab){
  tab.addEventListener('click', function(){
    tabs.forEach(function(t){ t.classList.remove('active'); });
    tab.classList.add('active');
    var day = tab.getAttribute('data-day');
    contents.forEach(function(c){ c.hidden = c.getAttribute('data-day') !== day; });
  });
});
`,
  },
  {
    title: "Voices Testimonials",
    slug: "voices-testimonials",
    category: "Marketing",
    tags: ["testimonials", "carousel", "reviews", "social proof"],
    description: "An auto-rotating testimonial carousel with quote fade transitions and star ratings.",
    thumbnailGradient: "linear-gradient(135deg,#FDE68A,#F59E0B)",
    isPremium: false,
    price: 0,
    priceLocal: 0,
    featured: false,
    html: `
<section class="wrap">
  <h2>Loved by teams everywhere</h2>
  <div class="carousel">
    <div class="slide active">
      <div class="stars">★★★★★</div>
      <p>"This tool cut our release cycle in half. It's the calmest our team has ever felt."</p>
      <div class="author">Dana Reyes, Head of Product</div>
    </div>
    <div class="slide">
      <div class="stars">★★★★★</div>
      <p>"Setup took ten minutes. Adoption took a day. Everyone just gets it."</p>
      <div class="author">Marcus Lee, Engineering Lead</div>
    </div>
    <div class="slide">
      <div class="stars">★★★★★</div>
      <p>"We evaluated six tools. This was the only one the whole team agreed on."</p>
      <div class="author">Priya Nair, COO</div>
    </div>
  </div>
  <div class="dots"><span class="dot active"></span><span class="dot"></span><span class="dot"></span></div>
</section>
`,
    css: `
:root{--bg:#FFFBEB;--text:#1C1917;--muted:#78716C;--accent:#D97706;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.wrap{max-width:640px;margin:0 auto;padding:100px 24px;text-align:center;}
h2{font-size:1.8rem;margin-bottom:48px;}
.carousel{position:relative;min-height:180px;}
.slide{position:absolute;inset:0;opacity:0;transform:translateY(10px);transition:all .5s ease;}
.slide.active{opacity:1;transform:translateY(0);position:relative;}
.stars{color:var(--accent);font-size:1.2rem;margin-bottom:16px;}
.slide p{font-size:1.4rem;line-height:1.5;font-weight:500;margin-bottom:20px;}
.author{color:var(--muted);font-size:.9rem;font-weight:600;}
.dots{display:flex;gap:8px;justify-content:center;margin-top:36px;}
.dot{width:8px;height:8px;border-radius:999px;background:#E7DFC8;cursor:pointer;}
.dot.active{background:var(--accent);}
`,
    js: `
var slides = document.querySelectorAll('.slide');
var dots = document.querySelectorAll('.dot');
var idx = 0;
function show(i){
  slides.forEach(function(s){ s.classList.remove('active'); });
  dots.forEach(function(d){ d.classList.remove('active'); });
  slides[i].classList.add('active');
  dots[i].classList.add('active');
  idx = i;
}
dots.forEach(function(d, i){ d.addEventListener('click', function(){ show(i); }); });
setInterval(function(){ show((idx + 1) % slides.length); }, 4500);
`,
  },
  {
    title: "Signal Newsletter",
    slug: "signal-newsletter",
    category: "Marketing",
    tags: ["newsletter", "email", "subscribe", "minimal"],
    description: "A minimal newsletter signup page with an animated envelope icon and inline validation.",
    thumbnailGradient: "linear-gradient(135deg,#082F49,#0369A1)",
    isPremium: false,
    price: 0,
    priceLocal: 0,
    featured: false,
    html: `
<section class="wrap">
  <div class="envelope"><div class="flap"></div></div>
  <h1>Weekly signal, not noise.</h1>
  <p>One sharp email every Friday. No fluff, unsubscribe anytime.</p>
  <form id="subForm">
    <input type="email" id="email" placeholder="you@example.com" required/>
    <button type="submit">Subscribe</button>
  </form>
  <p class="msg" id="msg"></p>
  <p class="count"><strong>4,213</strong> readers already subscribed</p>
</section>
`,
    css: `
:root{--bg:#F0F9FF;--text:#0C4A6E;--muted:#0369A1;--accent:#0284C7;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;min-height:100vh;display:flex;align-items:center;justify-content:center;}
.wrap{text-align:center;max-width:440px;padding:24px;}
.envelope{width:70px;height:48px;background:#fff;border:2px solid var(--accent);border-radius:6px;margin:0 auto 28px;position:relative;overflow:hidden;animation:bob 3s ease-in-out infinite;}
.flap{position:absolute;top:0;left:0;right:0;height:0;border-left:35px solid transparent;border-right:35px solid transparent;border-top:24px solid var(--accent);}
@keyframes bob{0%,100%{transform:translateY(0);}50%{transform:translateY(-6px);}}
h1{font-size:2rem;margin-bottom:12px;}
p{color:var(--muted);margin-bottom:28px;}
form{display:flex;gap:10px;}
form input{flex:1;padding:13px 16px;border:1px solid #BAE6FD;border-radius:10px;font-size:1rem;}
form button{background:var(--accent);color:#fff;border:none;padding:13px 22px;border-radius:10px;font-weight:600;cursor:pointer;}
.msg{color:#059669;font-weight:600;margin-top:14px;height:1.2em;}
.count{margin-top:24px;font-size:.85rem;color:var(--muted);}
`,
    js: `
document.getElementById('subForm').addEventListener('submit', function(e){
  e.preventDefault();
  var email = document.getElementById('email').value;
  document.getElementById('msg').textContent = 'You\\'re subscribed as ' + email;
  e.target.reset();
});
`,
  },
  {
    title: "Reach Contact Page",
    slug: "reach-contact-page",
    category: "Utility",
    tags: ["contact", "form", "map", "utility"],
    description: "A two-column contact page with a form, office details and animated submit confirmation.",
    thumbnailGradient: "linear-gradient(135deg,#334155,#0F172A)",
    isPremium: false,
    price: 0,
    priceLocal: 0,
    featured: false,
    html: `
<div class="wrap">
  <div class="info">
    <h1>Let's talk</h1>
    <p>Have a question, a project, or just want to say hi? We read every message.</p>
    <div class="detail"><strong>Email</strong><span>hello@studio.co</span></div>
    <div class="detail"><strong>Phone</strong><span>+1 (555) 012-3456</span></div>
    <div class="detail"><strong>Office</strong><span>142 Market St, San Francisco</span></div>
  </div>
  <form id="contactForm">
    <input type="text" placeholder="Name" required/>
    <input type="email" placeholder="Email" required/>
    <textarea rows="4" placeholder="Message" required></textarea>
    <button type="submit">Send message</button>
    <p class="success" id="success"></p>
  </form>
</div>
`,
    css: `
:root{--bg:#F8FAFC;--text:#0F172A;--muted:#64748B;--accent:#334155;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.wrap{display:grid;grid-template-columns:1fr 1fr;gap:60px;max-width:1000px;margin:0 auto;padding:100px 24px;}
.info h1{font-size:2.4rem;margin-bottom:16px;}
.info p{color:var(--muted);margin-bottom:32px;line-height:1.6;}
.detail{padding:16px 0;border-top:1px solid #E2E8F0;display:flex;flex-direction:column;gap:4px;}
.detail strong{font-size:.8rem;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);}
form{display:flex;flex-direction:column;gap:14px;}
form input,form textarea{padding:14px 16px;border:1px solid #E2E8F0;border-radius:10px;font-family:inherit;font-size:1rem;resize:none;}
form button{background:var(--accent);color:#fff;border:none;padding:14px;border-radius:10px;font-weight:600;cursor:pointer;}
.success{color:#059669;font-weight:600;height:1.2em;}
@media(max-width:800px){.wrap{grid-template-columns:1fr;}}
`,
    js: `
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  document.getElementById('success').textContent = 'Message sent — we will reply within 24 hours.';
  e.target.reset();
});
`,
  },
];
