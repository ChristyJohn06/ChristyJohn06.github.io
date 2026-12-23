/* ================= DATA ================= */
var DATA = {
  projects: [
    { id:"leadkart", title:"Lead Kart — College E-Commerce App", category:"Flutter | Supabase | E-Commerce",
      context:"Personal project", tags:['flutter'],
      description:"A Flutter-based college e-commerce application for students and staff — customers browse, search and order products while sellers manage products, orders and availability.",
      tech:["Flutter","Dart","Supabase","PostgreSQL","Cloudinary","Provider"],
      github:"https://github.com/ChristyJohn06/Lead-Kart", demo:null, visual:"shop",
      case:{
        overview:"Lead Kart is a Flutter-based college e-commerce application designed for students and staff. Customers can browse products, search and filter, place orders and track order status, while sellers manage products, orders and availability.",
        features:[
          "Customer — Email/password authentication",
          "Customer — Product browsing with Food/Other categories, search and filtering",
          "Customer — Product details, order placement and order tracking",
          "Customer — Seller contact info and real-time seller availability",
          "Seller — Dashboard to add, edit and delete products with image management",
          "Seller — Order management with status updates",
          "Seller — Online/offline status with real-time notifications"
        ],
        technologies:"Supabase (PostgreSQL, Authentication, Realtime, Row Level Security) as the backend, Cloudinary for image management, and Provider for state management — with customer/seller role separation built on top.",
        architecture:["Flutter App","Provider (state)","Supabase Auth / PostgreSQL / Realtime","Cloudinary"]
      }},
    { id:"diagramtool", title:"AI-Assisted Collaborative Diagramming Tool", category:"Full Stack | Real-Time Collaboration | AI-Assisted",
      context:"Infotact Solutions internship project", tags:['python','react','realtime','ai'],
      description:"A real-time collaborative whiteboard where multiple users draw together on a shared canvas, with AI-assisted cleanup of hand-drawn diagrams.",
      tech:["Python","FastAPI","React","Vite","WebSockets","SQLite","REST APIs"],
      github:"https://github.com/ChristyJohn06/ai-assisted-collaborative-diagramming-tool", demo:null, visual:"canvas",
      case:{
        overview:"A real-time collaborative whiteboard application that allows multiple users to draw together on a shared canvas while providing AI-assisted cleanup of hand-drawn diagrams.",
        features:["Real-time collaborative drawing on a shared canvas via WebSockets","AI-assisted cleanup: grid snapping, stroke simplification, structured redraw","Save and load previous diagrams","Public diagram sharing with a dashboard for My Diagrams / Shared Diagrams","Timestamped history"],
        technologies:"Python and FastAPI for the backend, React + Vite for the frontend, WebSockets for real-time communication, and SQLite for storage.",
        architecture:["React/Vite Frontend","WebSocket Communication","FastAPI Backend","SQLite Database"]
      }},
    { id:"servershepherd", title:"Server Shepherd — Gamified Log Monitoring Dashboard", category:"Python | FastAPI | React | Real-Time Monitoring",
      context:"Infotact Solutions internship project", tags:['python','react','realtime'],
      description:"A gamified real-time log monitoring dashboard: a Python agent tails log files, a FastAPI backend processes events, and a React + p5.js dashboard visualizes them live.",
      tech:["Python","FastAPI","React","p5.js","WebSockets","Docker","Docker Compose"],
      github:"https://github.com/ChristyJohn06/server-shepherd-log-monitoring-system", demo:null, visual:"sheep",
      case:{
        overview:"Server Shepherd is a gamified real-time log monitoring dashboard. A Python agent tails log files and sends newly generated entries to a FastAPI backend, which processes and broadcasts them to a React dashboard through WebSockets.",
        features:["Python log-tailing agent with parsing","WebSocket-driven live updates","Server health, request and error visualization","Interactive gamified sheep visualization","Event acknowledgement","Docker Compose deployment"],
        technologies:"Python for the log agent, FastAPI for the backend, WebSockets for real-time broadcast, React + p5.js for the visualization, and Docker Compose for deployment.",
        architecture:["Python Log Agent","FastAPI Server","Log Parser","WebSocket Broadcast","React + p5.js Dashboard"]
      }},
    { id:"field-tracking", title:"ExecTrack Pro — Field Tracking System for Sales Executives", category:"Flutter | Django | Field operations",
      context:"MCA final project · Tzahu Private Limited", tags:['flutter','python','react','realtime'],
      description:"Field executives record attendance and customer visits in a Flutter app. Managers assign tasks, track locations and review performance on the web.",
      tech:["Flutter","Django REST Framework","Next.js","Redis","JWT","AWS"],
      github:"https://github.com/ChristyJohn06/ExecTrack-Pro-docs", demo:null, visual:"map",
      case:{
        overview:"A cross-platform mobile application designed to help organizations manage field sales employees through real-time location tracking, attendance management and task assignment.",
        features:["Secure JWT authentication with role-based access control","GPS-based real-time tracking","Attendance management","Task assignment","Responsive mobile interface with backend integration and data synchronization","API validation, testing and debugging"],
        technologies:"Flutter, Django REST Framework, Next.js, SQLite, Redis, JWT and AWS.",
        architecture:["Flutter + Next.js","Django REST API","Storage + Redis"]
      }},
    { id:"storycompanion", title:"AI-Powered Assistive Story Companion", category:"Generative AI | React | OpenAI API",
      context:"Built for Buds School, Dhoni", tags:['react','ai'],
      description:"An AI-powered educational application that generates personalized interactive stories from user prompts, built as a support/educational tool for Buds School.",
      tech:["React.js","OpenAI API","Prompt Engineering","Generative AI"],
      github:null, demo:null, visual:"story",
      case:{
        overview:"An AI-powered educational application designed to generate personalized interactive stories based on user prompts, built as a support/educational tool for Buds School, Dhoni. No medical, therapeutic or clinical outcomes are claimed.",
        features:["Personalized story generation from user prompts","Interactive interface for educational storytelling","Generative AI integration via the OpenAI API","UX optimization for younger users"],
        technologies:"React.js for the interface, the OpenAI API for story generation, and prompt engineering to keep output age-appropriate.",
        architecture:["User Prompt","OpenAI API","Generated Story","React Interface"]
      }},
    { id:"investguru", title:"InvestGuru — Stock Analysis and Prediction System", category:"Python | Django | Machine Learning | LSTM",
      context:"Personal / published research", tags:['python','ai'], research:true,
      description:"Stock analysis and prediction system using Python, Django, machine learning and LSTM algorithms — published in IJFMR.",
      tech:["Python","Django","Machine Learning","LSTM","Kaggle datasets","Predictive analytics"],
      github:"https://github.com/ChristyJohn06/InvestGuru", demo:null, visual:"chart",
      case:{
        overview:"A stock analysis and prediction system developed using Python, Django, machine learning and LSTM algorithms, with findings published in the International Journal for Multidisciplinary Research (IJFMR).",
        features:["Data preprocessing and feature engineering","Stock trend analysis with an LSTM-based prediction model","Predictive analytics and data visualization","Analytical dashboard for model evaluation"],
        technologies:"Python for data processing and modeling, an LSTM neural network for sequence prediction, and Django to serve results through a dashboard.",
        architecture:["Kaggle Dataset","Preprocessing","LSTM Model","Django Dashboard"]
      }}
  ],
  filters: [
    {key:'all', label:'All'}, {key:'python', label:'Python / Backend'}, {key:'ai', label:'AI / ML'},
    {key:'flutter', label:'Flutter / Mobile'}, {key:'react', label:'React / Frontend'}, {key:'realtime', label:'Real-Time Systems'}
  ],
  capabilities:[
    {t:"Web Applications", d:"Responsive web interfaces and application workflows."},
    {t:"Mobile Applications", d:"Flutter-based apps with API integration."},
    {t:"Backend APIs", d:"REST API development using Python, Django and FastAPI."},
    {t:"Data & ML Projects", d:"Data analysis and machine learning experimentation."},
    {t:"AI-Powered Applications", d:"Generative AI and prompt engineering."},
    {t:"Real-Time Systems", d:"WebSocket-driven live dashboards and collaboration tools."}
  ],
  skills: [
    { cat:"Programming Languages", items:["Python","Java","JavaScript","SQL"]},
    { cat:"Backend Development", items:["Django","FastAPI","REST APIs","JWT Authentication","API Development"]},
    { cat:"Frontend Development", items:["React.js","HTML5","CSS3","Responsive Web Dev"]},
    { cat:"Mobile Development", items:["Flutter","Dart","Android","Cross-Platform Dev"]},
    { cat:"AI / Machine Learning", items:["Machine Learning","Generative AI","Prompt Engineering","OpenAI API","LSTM","Predictive Analytics","NLP Fundamentals"]},
    { cat:"Databases", items:["MySQL","MongoDB","PostgreSQL","SQLite","Database Design"]},
    { cat:"Real-Time / Systems", items:["WebSockets","Linux","Application Support","Technical Troubleshooting"]},
    { cat:"Cloud / Tools", items:["AWS Fundamentals","Git","GitHub","VS Code","Jupyter Notebook"]},
    { cat:"Development Practices", items:["OOP","SDLC","Agile Methodology","Debugging","Code Review"]}
  ],
  experience: [
    { date:"Apr — May 2026", role:"Business Development Associate", org:"Tzahu Private Limited",
      desc:"Client relationship management, business operations, internal team coordination, reports and documentation, customer interactions and workflow management." },
    { date:"Jan — Mar 2026", role:"Business Development Associate", org:"Tedora Hacker Academy Pvt. Ltd., Kerala",
      desc:"Client communication, customer engagement, lead generation, collaboration with technical/business teams, CRM management, sales documentation and operational workflows." },
    { date:"Sep — Dec 2025", role:"Data Associate L1 — Python Development Intern", org:"Infotact Solutions, Bengaluru",
      desc:"Python backend development, enterprise data processing, application workflow development, debugging, testing, SDLC and Agile methodology, QA/testing, troubleshooting, technical documentation and code review.",
      projects:["diagramtool","servershepherd"] }
  ],
  education: [
    { date:"2024 — 2026", role:"Master of Computer Applications (MCA) — Graduate", org:"LEAD College (Autonomous), Palakkad, Kerala", desc:"Completed 2026." },
    { date:"Completed 2024", role:"Bachelor of Computer Applications (BCA)", org:"University of Calicut, Kerala", desc:"Completed 2024." }
  ],
  certifications: [
    { name:"Data Analytics", org:"Signa Tech", year:"2023" },
    { name:"Web Development", org:"Malaaq Tech", year:"2023" },
    { name:"Android Development using Flutter", org:"Srishti Innovative Educational Services", year:"2025" },
    { name:"Python Development Internship", org:"Infotact Solutions", year:"Issued Sep 2025" },
    { name:"Generative AI for Software Developers Specialization", org:"IBM · Coursera", year:"Completed" , url:"https://www.coursera.org/specializations/generative-ai-for-software-developers" },
    {
      id:'cyber-first-responder', name:'Cyber First Responder', org:'Kerala Police',
      programme:'Cyber First Responder Awareness Programme', credential:'87713000039133397',
      category:'Cybersecurity Awareness', year:'Completed',
      description:'Successfully completed the Cyber First Responder Awareness Programme conducted by Kerala Police and took the Cyber Safety Pledge, demonstrating a commitment to responsible digital practices, online safety and cybersecurity awareness.',
      skills:['Cybersecurity Awareness','Cyber Safety','Information Security Awareness','Responsible Digital Practices']
    }
  ]
};

function el(html){ var t=document.createElement('template'); t.innerHTML=html.trim(); return t.content.firstElementChild; }

/* ---------- project visuals (placeholder mockups by type) ---------- */
function mockFrame(inner){ return '<div class="phone-mock"><div class="phone-notch"></div><div class="phone-screen">'+inner+'</div></div>'; }
function visualFor(v){
  if (v==='map'){
    return mockFrame('<div class="phone-topbar"><span>FieldTracker</span><span>09:41</span></div>'+
      '<div class="phone-block"><svg viewBox="0 0 140 110"><path d="M8 95 C 35 55, 60 80, 78 35 S 120 15, 130 8" stroke="#2dd4bf" stroke-width="2" fill="none" stroke-dasharray="5 5"/><circle cx="8" cy="95" r="4" fill="#f5a524"/><circle cx="130" cy="8" r="4" fill="#2dd4bf"/></svg></div>'+
      '<div class="phone-card"><div><div class="name">Anjali R.</div><div class="role">Field Exec</div></div><span class="phone-dot"></span></div>'+
      '<div class="phone-navbar"><span class="active"></span><span></span><span></span></div>');
  }
  if (v==='shop'){
    return mockFrame('<div class="phone-topbar"><span>Lead Kart</span><span>09:41</span></div>'+
      '<div class="phone-block" style="display:grid; grid-template-columns:1fr 1fr; gap:5px; padding:6px;">'+
      [1,2,3,4].map(function(){return '<div style="background:rgba(255,255,255,0.06); border-radius:6px;"></div>';}).join('')+'</div>'+
      '<div class="phone-card"><div><div class="name">Cart</div><div class="role">2 items</div></div><span class="phone-dot" style="background:#f5a524;"></span></div>'+
      '<div class="phone-navbar"><span></span><span class="active"></span><span></span></div>');
  }
  if (v==='story'){
    return mockFrame('<div class="phone-topbar"><span>Story Companion</span><span>09:41</span></div>'+
      '<div class="phone-block" style="padding:8px; display:flex; flex-direction:column; gap:5px;">'+
      '<div style="background:rgba(45,212,191,0.12); border-radius:8px; padding:6px 8px; font-size:7px; color:#5eead4; align-self:flex-start;">Tell me a story about a curious fox…</div>'+
      '<div style="background:rgba(255,255,255,0.06); border-radius:8px; padding:6px 8px; font-size:6.5px; color:#8b96a5; align-self:flex-end;">Once upon a time, in a quiet forest…</div>'+
      '</div><div class="phone-navbar"><span></span><span></span><span class="active"></span></div>');
  }
  return '';
}
function dashMockup(kind){
  var body;
  if (kind==='chart'){
    body = '<div class="dash-stats"><div class="dash-stat"><div class="lbl">TREND</div><div class="val up">Upward</div></div><div class="dash-stat"><div class="lbl">MODEL</div><div class="val">LSTM</div></div></div>'+
      '<div class="dash-chart"><svg viewBox="0 0 260 100" preserveAspectRatio="none"><polyline points="0,70 20,60 40,65 60,40 80,50 100,30 120,45 140,20 160,35 180,15 200,28 220,10 240,22 260,8" fill="none" stroke="#2dd4bf" stroke-width="2"/><polyline points="0,70 20,60 40,65 60,40 80,50 100,30 120,45 140,20 160,35 180,15 200,28 220,10 240,22 260,8 260,100 0,100" fill="rgba(45,212,191,0.12)" stroke="none"/></svg></div>';
  } else if (kind==='canvas'){
    body = '<div class="dash-stats"><div class="dash-stat"><div class="lbl">USERS ONLINE</div><div class="val up">Live</div></div><div class="dash-stat"><div class="lbl">SYNC</div><div class="val">WebSocket</div></div></div>'+
      '<div class="dash-chart" style="display:flex; align-items:center; justify-content:center;"><svg viewBox="0 0 200 90"><path d="M20 70 Q 60 20 100 50 T 180 30" stroke="#2dd4bf" stroke-width="2" fill="none"/><circle cx="20" cy="70" r="4" fill="#f5a524"/><circle cx="180" cy="30" r="4" fill="#2dd4bf"/></svg></div>';
  } else if (kind==='sheep'){
    body = '<div class="dash-stats"><div class="dash-stat"><div class="lbl">SERVER HEALTH</div><div class="val up">Stable</div></div><div class="dash-stat"><div class="lbl">EVENTS</div><div class="val">Live</div></div></div>'+
      '<div class="dash-chart" style="display:flex; align-items:center; justify-content:center;"><div class="sheep-row"><span class="sheep">🐑</span><span class="sheep">🐑</span><span class="sheep">🐑</span></div></div>';
  }
  return '<div class="dash-mock"><div class="dash-bar"><span></span><span></span><span></span></div><div class="dash-body">'+body+'</div></div>';
}

var activeFilter = 'all';
function renderFilters(){
  var bar = document.getElementById('filterBar');
  DATA.filters.forEach(function(f){
    var chip = el('<button class="filter-chip'+(f.key==='all'?' active':'')+'" data-key="'+f.key+'">'+f.label+'</button>');
    chip.addEventListener('click', function(){
      activeFilter = f.key;
      document.querySelectorAll('.filter-chip').forEach(function(c){ c.classList.remove('active'); });
      chip.classList.add('active');
      applyFilter();
    });
    bar.appendChild(chip);
  });
}
function applyFilter(){
  document.querySelectorAll('.project-card').forEach(function(card){
    var tags = (card.getAttribute('data-tags')||'').split(',');
    var show = activeFilter==='all' || tags.indexOf(activeFilter)>-1;
    card.classList.toggle('hidden', !show);
  });
}

function renderProjects(){
  var list = document.getElementById('projectsList');
  DATA.projects.forEach(function(p){
    var badgeHtml = p.tech.map(function(t){return '<span class="badge">'+t+'</span>';}).join('');
    var researchHtml = p.research ? '<div class="research-badge">✓ Published Research</div>' : '';
    var visual = (p.visual==='map'||p.visual==='shop'||p.visual==='story') ? visualFor(p.visual) : dashMockup(p.visual);
    var card = el(
      '<div class="project-card card" data-id="'+p.id+'" data-tags="'+p.tags.join(',')+'">'+
        '<div class="project-top">'+
          '<div class="project-visual">'+visual+'</div>'+
          '<div class="project-body">'+
            '<div class="project-context">'+p.context+'</div>'+
            '<div class="project-cat">'+p.category+'</div>'+
            '<h3>'+p.title+'</h3>'+
            '<p>'+p.description+'</p>'+
            researchHtml+
            '<div class="badges">'+badgeHtml+'</div>'+
            '<div class="project-actions"><button class="btn btn-outline btn-sm case-btn">View Details</button></div>'+
          '</div>'+
        '</div>'+
      '</div>'
    );
    card.querySelector('.case-btn').addEventListener('click', function(){ openCase(p); });
    list.appendChild(card);
  });
}

/* ---------- case study modal ---------- */
var overlay = document.getElementById('modalOverlay');
var modalTitle = document.getElementById('modalTitle');
var modalSubtitle = document.getElementById('modalSubtitle');
var modalBody = document.getElementById('modalBody');
function archDiagramHtml(stages){
  var boxes = ['<span class="arch-box">'+stages[0]+'</span>'];
  for (var i=1;i<stages.length;i++){ boxes.push('<span class="arch-arrow">→</span><span class="arch-box">'+stages[i]+'</span>'); }
  return '<div class="arch-diagram">'+boxes.join('')+'</div>';
}
let previousFocus;
function openCase(p){
 previousFocus=document.activeElement;modalBody.scrollTop=0;requestAnimationFrame(()=>document.getElementById('modalClose').focus());
  modalTitle.textContent = p.title; modalSubtitle.textContent = p.category+' · '+p.context;
  var c = p.case;
  var linksHtml = p.github ? '<p>GitHub: <a href="'+p.github+'" target="_blank" rel="noopener" style="color:var(--cyan-soft);">'+(p.id==='field-tracking'?'Project documentation':p.id==='investguru'?'Stock analysis files':'View repository')+' ↗</a></p>' : '<p>No public repository link available for this project yet.</p>';
  var rows = [
    ["01","Overview","<p>"+c.overview+"</p>"],
    ["02","Key Features","<ul>"+c.features.map(function(f){return "<li>"+f+"</li>";}).join('')+"</ul>"],
    ["03","Technology Stack","<p>"+c.technologies+"</p>"],
    ["04","Architecture",archDiagramHtml(c.architecture)],
    ["05","Links",linksHtml]
  ];
  modalBody.innerHTML = rows.map(function(r){
    return '<div class="case-row"><div class="case-num">'+r[0]+'</div><div><h4>'+r[1]+'</h4>'+r[2]+'</div></div>';
  }).join('');
  overlay.classList.add('open'); document.body.style.overflow = 'hidden';
}
function closeCase(){ if(!overlay.classList.contains('open'))return;previousFocus?.focus({preventScroll:true});overlay.classList.remove('open'); document.body.style.overflow = ''; }
document.getElementById('modalClose').addEventListener('click', closeCase);
overlay.addEventListener('click', function(e){ if(e.target===overlay) closeCase(); });
document.addEventListener('keydown', function(e){ if (e.key==='Escape'){ closeCase(); closeCmdk(); } });

/* ---------- capabilities / skills / timelines / certs ---------- */
function renderCapabilities(){
  var grid = document.getElementById('capGrid');
  DATA.capabilities.forEach(function(c){
    grid.appendChild(el('<div style="padding:12px 0; border-bottom:1px solid var(--border);"><strong style="font-size:13.5px;">'+c.t+'</strong><div style="font-size:12.5px; color:var(--text-dim); margin-top:4px;">'+c.d+'</div></div>'));
  });
}
function renderSkills(){
  var grid = document.getElementById('skillsGrid');
  DATA.skills.forEach(function(group){
    var chips = group.items.map(function(i){ return '<div class="skill-chip">'+i+'</div>'; }).join('');
    grid.appendChild(el('<div class="skill-cat card"><h3>'+group.cat+'</h3><div class="skill-list">'+chips+'</div></div>'));
  });
}
function renderTimeline(id, entries){
  var wrap = document.getElementById(id);
  entries.forEach(function(e){
    var projLinks = '';
    if (e.projects){
      projLinks = '<div class="tl-projects">'+e.projects.map(function(pid){
        var proj = DATA.projects.filter(function(p){return p.id===pid;})[0];
        return proj ? '<a class="tl-proj-link" data-pid="'+pid+'">↳ '+proj.title+'</a>' : '';
      }).join('')+'</div>';
    }
    var entryEl = el('<div class="tl-entry"><div class="tl-dot"></div><div class="tl-card card"><div class="tl-date">'+e.date+'</div><h4>'+e.role+'</h4><div class="tl-org">'+e.org+'</div><p>'+e.desc+'</p>'+projLinks+'</div></div>');
    entryEl.querySelectorAll('.tl-proj-link').forEach(function(a){
      a.addEventListener('click', function(){
        var proj = DATA.projects.filter(function(p){return p.id===a.getAttribute('data-pid');})[0];
        if (proj) openCase(proj);
      });
    });
    wrap.appendChild(entryEl);
  });
}
function renderCerts(){
  var grid = document.getElementById('certsGrid');
  DATA.certifications.forEach(function(c){
    var verify = c.url ? '<div style="margin-top:12px;"><a class="btn btn-outline btn-sm" href="'+c.url+'" target="_blank" rel="noopener">View on Coursera ↗</a></div>' : '';
    if(c.credential){
      verify = '<small>'+c.category+' · Awareness programme completion</small><small>Credential ID: '+c.credential+'</small>'+
        '<details><summary>Programme details</summary><p>'+c.description+'</p><p>Skills: '+c.skills.join(', ')+'</p></details>';
    }
    grid.appendChild(el('<div class="cert-card card"><h4>'+c.name+'</h4><div class="cert-org">'+c.org+'</div><span class="cert-year">'+c.year+'</span>'+verify+'</div>'));
  });
}
renderFilters(); renderProjects(); applyFilter(); renderCapabilities(); renderSkills();
renderTimeline('experienceTimeline', DATA.experience); renderTimeline('educationTimeline', DATA.education); renderCerts();

/* ---------- nav / mobile / scroll spy / progress / journey marker ---------- */
var navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
var sections = Array.prototype.slice.call(document.querySelectorAll('section[id]'));
var journeyPath = document.getElementById('journeyPath');
var journeyMarker = document.getElementById('journeyMarker');
var journeyLen = journeyPath ? journeyPath.getTotalLength() : 0;
var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function onScrollSpy(){
  var y = window.scrollY + 140; var current = sections[0] ? sections[0].id : '';
  sections.forEach(function(s){ if (y >= s.offsetTop) current = s.id; });
  navLinks.forEach(function(a){ a.classList.toggle('active', a.getAttribute('href') === '#'+current); });
  var docH = document.documentElement.scrollHeight - window.innerHeight;
  var pct = docH>0 ? (window.scrollY/docH) : 0;
  document.getElementById('scrollProgress').style.width = (pct*100)+'%';
  if (journeyPath && journeyLen && !reduceMotion){
    var pt = journeyPath.getPointAtLength(journeyLen*pct);
    journeyMarker.style.left = pt.x+'px'; journeyMarker.style.top = pt.y+'px';
  }
}
window.addEventListener('scroll', onScrollSpy, {passive:true}); onScrollSpy();
window.addEventListener('resize', function(){ if(journeyPath) journeyLen = journeyPath.getTotalLength(); });

var hamburger = document.getElementById('hamburger');
var mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', function(){ hamburger.classList.toggle('open'); mobileMenu.classList.toggle('open'); });
mobileMenu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ hamburger.classList.remove('open'); mobileMenu.classList.remove('open'); }); });

/* ---------- reveal on scroll ---------- */
var revealEls = document.querySelectorAll('.reveal');
if (reduceMotion){ revealEls.forEach(function(e){ e.classList.add('in'); }); }
else if ('IntersectionObserver' in window){
  var io = new IntersectionObserver(function(entries){ entries.forEach(function(entry){ if (entry.isIntersecting){ entry.target.classList.add('in'); io.unobserve(entry.target); } }); }, {threshold:0.1});
  revealEls.forEach(function(e){ io.observe(e); });
} else { revealEls.forEach(function(e){ e.classList.add('in'); }); }

var processSteps = document.querySelectorAll('.process-step');
if ('IntersectionObserver' in window){
  var io2 = new IntersectionObserver(function(entries){ entries.forEach(function(entry){ if (entry.isIntersecting) entry.target.classList.add('in-view'); }); }, {threshold:0.5});
  processSteps.forEach(function(e){ io2.observe(e); });
}

/* ---------- hero terminal typing ---------- */
var heroLines = [
  {p:true, t:'whoami'}, {p:false, t:'Christy John', hl:true}, {p:false, t:'Software Developer | Python Developer | MCA Graduate'},
  {p:true, t:'skills'}, {p:false, t:'Python · Django · FastAPI · Flutter'}, {p:false, t:'React.js · MongoDB · MySQL · AI/ML'},
  {p:true, t:'status'}, {p:false, t:'Open to Software Development Opportunities', hl:true}
];
function typeHeroTerminal(){
  var container = document.getElementById('heroTerminal');
  if (reduceMotion){
    container.innerHTML = heroLines.map(function(l){
      return l.p ? '<div><span class="prompt">christy@portfolio</span>:~$ '+l.t+'</div>' : '<div class="'+(l.hl?'hl':'out')+'">'+l.t+'</div>';
    }).join('') + '<span class="term-cursor"></span>';
    return;
  }
  var li = 0;
  function nextLine(){
    if (li >= heroLines.length){ container.innerHTML += '<span class="term-cursor"></span>'; return; }
    var l = heroLines[li];
    if (!l.p){ var d = document.createElement('div'); d.className = l.hl?'hl':'out'; container.appendChild(d); d.textContent = l.t; li++; setTimeout(nextLine, 230); return; }
    var lineEl = document.createElement('div'); container.appendChild(lineEl);
    var prefix = '<span class="prompt">christy@portfolio</span>:~$ '; var i = 0;
    function typeChar(){ lineEl.innerHTML = prefix + l.t.slice(0,i); if (i < l.t.length){ i++; setTimeout(typeChar, 32); } else { li++; setTimeout(nextLine, 280); } }
    typeChar();
  }
  nextLine();
}
typeHeroTerminal();

/* ---------- interactive terminal ---------- */
var termOutput = document.getElementById('termOutput');
var termInput = document.getElementById('termInput');
function termPrint(text, cls){ var d = document.createElement('div'); d.className = 'line ' + (cls||''); d.textContent = text; termOutput.appendChild(d); termOutput.scrollTop = termOutput.scrollHeight; }
function termPrompt(cmd){ var d = document.createElement('div'); d.className = 'line'; d.textContent = 'christy@portfolio:~$ '+cmd; termOutput.appendChild(d); }
var termCommands = {
  help: function(){ termPrint('Commands: help, about, skills, projects, experience, education, publications, certifications, github, contact, resume, clear'); },
  about: function(){ termPrint('Christy John — Software Developer, MCA graduate from Kerala, India.'); termPrint('Python, backend, AI/ML, Flutter and real-time applications.'); },
  skills: function(){ termPrint('Python, Django, FastAPI, Flutter, React.js, MongoDB, MySQL, PostgreSQL, WebSockets, AI/ML', 'amb'); },
  projects: function(){ DATA.projects.forEach(function(p){ termPrint('- '+p.title+' ('+p.category+')'); }); },
  experience: function(){ DATA.experience.forEach(function(e){ termPrint('- '+e.role+' @ '+e.org+' ['+e.date+']'); }); },
  education: function(){ DATA.education.forEach(function(e){ termPrint('- '+e.role+' — '+e.org+' ['+e.date+']'); }); },
  certifications: function(){
    termPrint('Certifications ('+DATA.certifications.length+')');
    DATA.certifications.forEach(function(c){ termPrint('- '+c.name+' — '+c.org); });
  },
  publications: function(){ termPrint('- InvestGuru — IJFMR Vol.6 Issue 2, Mar–Apr 2024 (DOI: 10.36948/ijfmr.2024.v06i02.15402)'); },
  contact: function(){ termPrint('Email: christyjohn0607@gmail.com'); termPrint('Phone: +91 9495870142'); termPrint('LinkedIn: linkedin.com/in/christy-john-4ab98224a'); },
  github: function(){ termPrint('github.com/ChristyJohn06', 'amb'); window.open('https://github.com/ChristyJohn06','_blank'); },
  clear: function(){ termOutput.innerHTML = ''; },
  resume: function(){ termPrint('Triggering resume download…'); handleResumeDownload(); }
};
termPrint("Type 'help' to see available commands.");
termInput.addEventListener('keydown', function(e){
  if (e.key !== 'Enter') return;
  var val = termInput.value.trim(); if (!val) return;
  termPrompt(val);
  var fn = termCommands[val.toLowerCase()];
  if (typeof fn==='function'&&Object.prototype.hasOwnProperty.call(termCommands,val.toLowerCase())) fn(); else termPrint("Command not found: '"+val+"'. Type 'help' for options.");
  termInput.value = '';
});

/* ---------- command palette ---------- */
var cmdkOverlay = document.getElementById('cmdkOverlay');
var cmdkInput = document.getElementById('cmdkInput');
var cmdkList = document.getElementById('cmdkList');
var cmdkActions = [
  {label:'Go to Home', run:function(){ scrollToSel('#home'); }}, {label:'Go to About', run:function(){ scrollToSel('#about'); }},
  {label:'View Projects', run:function(){ scrollToSel('#projects'); }}, {label:'View Skills', run:function(){ scrollToSel('#skills'); }},
  {label:'View Experience', run:function(){ scrollToSel('#experience'); }}, {label:'View Education', run:function(){ scrollToSel('#education'); }},
  {label:'View Publications', run:function(){ scrollToSel('#publications'); }}, {label:'View Certifications', run:function(){ scrollToSel('#certifications'); }},
  {label:'Open GitHub', run:function(){ window.open('https://github.com/ChristyJohn06','_blank'); }},
  {label:'Open LinkedIn', run:function(){ window.open('https://www.linkedin.com/in/christy-john-4ab98224a','_blank'); }},
  {label:'Download Resume', run:function(){ handleResumeDownload(); }}, {label:'Contact Me', run:function(){ scrollToSel('#contact'); }}
];
DATA.certifications.forEach(function(c,i){
  cmdkActions.push({label:c.name+' — '+c.org, keywords:[c.programme,c.category,c.credential,c.skills].join(' '),
    run:function(){ document.querySelectorAll('#certsGrid .proof')[i].click(); }});
});
function scrollToSel(sel){ var t = document.querySelector(sel); if (t) t.scrollIntoView({behavior: reduceMotion?'auto':'smooth'}); }
function renderCmdk(filter){
  cmdkList.innerHTML = '';
  cmdkActions.filter(function(a){ return !filter || (a.label+' '+(a.keywords||'')).toLowerCase().indexOf(filter.toLowerCase())>-1; }).forEach(function(a){
    var item = el('<button class="cmdk-item"><span>'+a.label+'</span><span class="k">↵</span></button>');
    item.addEventListener('click', function(){ a.run(); closeCmdk(); });
    cmdkList.appendChild(item);
  });
}
function openCmdk(){ cmdkOverlay.classList.add('open'); cmdkInput.value=''; renderCmdk(''); setTimeout(function(){ cmdkInput.focus(); }, 50); }
function closeCmdk(){ cmdkOverlay.classList.remove('open'); }
document.addEventListener('keydown', function(e){ if (!document.querySelector('dialog[open]') && (e.ctrlKey || e.metaKey) && e.key.toLowerCase()==='k'){ e.preventDefault(); openCmdk(); } });
cmdkInput.addEventListener('input', function(){ renderCmdk(cmdkInput.value); });
cmdkOverlay.addEventListener('click', function(e){ if (e.target===cmdkOverlay) closeCmdk(); });
document.getElementById('cmdkBtnDesktop').addEventListener('click', openCmdk);
document.getElementById('cmdkBtnMobile').addEventListener('click', openCmdk);

/* ---------- contact form ---------- */
var form = document.getElementById('contactForm');
form.addEventListener('submit', function(e){
  e.preventDefault();
  var name=document.getElementById('cf-name'), email=document.getElementById('cf-email'), message=document.getElementById('cf-message');
  var errName=document.getElementById('err-name'), errEmail=document.getElementById('err-email'), errMessage=document.getElementById('err-message');
  var success=document.getElementById('formSuccess');
  errName.textContent=''; errEmail.textContent=''; errMessage.textContent=''; success.classList.remove('show');
  var valid = true;
  if (name.value.trim().length < 2){ errName.textContent = 'Please enter your name.'; valid = false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())){ errEmail.textContent = 'Please enter a valid email.'; valid = false; }
  if (message.value.trim().length < 10){ errMessage.textContent = 'Message should be at least 10 characters.'; valid = false; }
  if (!valid) return;
  var subject = encodeURIComponent('Portfolio contact from ' + name.value.trim());
  var body = encodeURIComponent(message.value.trim() + '\n\n— ' + name.value.trim() + ' (' + email.value.trim() + ')');
  window.open('https://mail.google.com/mail/?view=cm&fs=1&to=christyjohn0607@gmail.com&subject=' + subject + '&body=' + body, '_blank', 'noopener');
  success.textContent='Review the draft in Gmail. No message has been sent.';success.classList.add('show');
});
function handleResumeDownload(){const a=document.createElement('a');a.download='Christy_John_Resume.pdf';a.href='documents/resume.pdf';a.click()}
for(const id of ['downloadResumeBtn1','downloadResumeBtn2'])document.getElementById(id).onclick=handleResumeDownload
