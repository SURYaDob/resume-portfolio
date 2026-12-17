/* =============================================
   CREATIVE FEATURES - Suraj Dobale Portfolio
   ============================================= */

// ---------- Toast system ----------
window.showToast = function (message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast ' + type;
  const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ';
  toast.innerHTML = `<span style="font-weight:700;">${icon}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 260);
  }, 2600);
};

// ---------- Command Palette ----------
class CommandPalette {
  constructor() {
    this.palette = document.getElementById('cmd-palette');
    this.input = document.getElementById('cmd-input');
    this.results = document.getElementById('cmd-results');
    this.trigger = document.querySelector('.cmd-trigger');
    if (!this.palette) return;
    this.commands = this.buildCommands();
    this.filtered = [...this.commands];
    this.activeIndex = 0;
    this.bind();
    this.render();
  }

  buildCommands() {
    const sections = [
      { icon: '🏠', label: 'Home', hint: 'section', action: () => this.go('#home') },
      { icon: '👤', label: 'About', hint: 'section', action: () => this.go('#about') },
      { icon: '⚙️', label: 'Skills', hint: 'section', action: () => this.go('#skills') },
      { icon: '📁', label: 'Projects', hint: 'section', action: () => this.go('#projects') },
      { icon: '🎓', label: 'Education', hint: 'section', action: () => this.go('#education') },
      { icon: '💼', label: 'Experience', hint: 'section', action: () => this.go('#experience') },
      { icon: '🏆', label: 'Achievements', hint: 'section', action: () => this.go('#achievements') },
      { icon: '⌨️', label: 'Terminal', hint: 'section', action: () => this.go('#terminal') },
      { icon: '⏱️', label: 'Now', hint: 'section', action: () => this.go('#now') },
      { icon: '🐙', label: 'GitHub', hint: 'section', action: () => this.go('#github') },
      { icon: '✉️', label: 'Contact', hint: 'section', action: () => this.go('#contact') },
    ];
    const projects = Array.from(document.querySelectorAll('.project-card h3')).map((h) => ({
      icon: '📦', label: h.textContent.trim(), hint: 'project', action: () => this.go('#projects'),
    }));
    const actions = [
      { icon: '🌙', label: 'Toggle theme', hint: 'action', action: () => document.querySelector('.theme-toggle')?.click() },
      { icon: '📋', label: 'Copy email', hint: 'action', action: () => { navigator.clipboard?.writeText('surajdobale29@gmail.com'); showToast('Email copied!', 'success'); } },
      { icon: '📄', label: 'Download resume', hint: 'action', action: () => { window.open('Suraj_Dobale.pdf', '_blank'); } },
      { icon: '⬆️', label: 'Scroll to top', hint: 'action', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
      { icon: '🎨', label: 'Accent: purple', hint: 'action', action: () => window.setAccent?.('purple') },
      { icon: '🎨', label: 'Accent: teal', hint: 'action', action: () => window.setAccent?.('teal') },
      { icon: '🎨', label: 'Accent: pink', hint: 'action', action: () => window.setAccent?.('pink') },
    ];
    return [...sections, ...projects, ...actions];
  }

  bind() {
    this.trigger?.addEventListener('click', () => this.open());
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.toggle();
      }
      if (e.key === 'Escape' && !this.palette.hidden) this.close();
      if (!this.palette.hidden) {
        if (e.key === 'ArrowDown') { e.preventDefault(); this.move(1); }
        if (e.key === 'ArrowUp') { e.preventDefault(); this.move(-1); }
        if (e.key === 'Enter') { e.preventDefault(); this.select(); }
      }
    });
    this.palette.querySelector('.cmd-palette-backdrop')?.addEventListener('click', () => this.close());
    this.input?.addEventListener('input', () => this.filter());
  }

  toggle() { this.palette.hidden ? this.open() : this.close(); }
  open() { this.palette.hidden = false; this.input.value = ''; this.filter(); setTimeout(() => this.input.focus(), 50); }
  close() { this.palette.hidden = true; }

  filter() {
    const q = (this.input.value || '').toLowerCase().trim();
    this.filtered = q
      ? this.commands.filter((c) => c.label.toLowerCase().includes(q))
      : this.commands;
    this.activeIndex = 0;
    this.render();
  }

  move(delta) {
    this.activeIndex = (this.activeIndex + delta + this.filtered.length) % this.filtered.length;
    this.render();
  }

  select() {
    const cmd = this.filtered[this.activeIndex];
    if (cmd) { this.close(); cmd.action(); }
  }

  go(sel) {
    const el = document.querySelector(sel);
    if (el) {
      const pos = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: pos, behavior: 'smooth' });
    }
  }

  render() {
    if (!this.results) return;
    this.results.innerHTML = this.filtered.map((c, i) => `
      <div class="cmd-result ${i === this.activeIndex ? 'active' : ''}" data-i="${i}">
        <span class="cmd-result-icon">${c.icon}</span>
        <span class="cmd-result-label">${c.label}</span>
        <span class="cmd-result-hint">${c.hint}</span>
      </div>
    `).join('');
    this.results.querySelectorAll('.cmd-result').forEach((el) => {
      el.addEventListener('click', () => {
        const i = parseInt(el.dataset.i);
        const cmd = this.filtered[i];
        if (cmd) { this.close(); cmd.action(); }
      });
    });
  }
}

// ---------- Project Filter ----------
class ProjectFilter {
  constructor() {
    this.chips = document.querySelectorAll('.filter-chip');
    this.search = document.getElementById('project-search-input');
    this.cards = document.querySelectorAll('.project-card');
    if (!this.chips.length) return;
    this.bind();
    this.apply();
  }

  techOf(card) {
    return (card.querySelector('.project-techs')?.textContent || '').toLowerCase();
  }

  bind() {
    this.chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        this.chips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        this.apply();
      });
    });
    this.search?.addEventListener('input', () => this.apply());
  }

  apply() {
    const active = document.querySelector('.filter-chip.active')?.dataset.filter || 'all';
    const q = (this.search?.value || '').toLowerCase().trim();
    this.cards.forEach((card) => {
      const tech = this.techOf(card);
      const text = (card.textContent || '').toLowerCase();
      let show = true;
      if (active !== 'all') {
        const map = {
          java: /java/,
          spring: /spring/,
          react: /react/,
          javascript: /javascript|js\b/,
          database: /mysql|sqlite|database|jpa|hibernate|jdbc|oracle/,
        };
        const re = map[active];
        if (re && !re.test(tech)) show = false;
      }
      if (q && !text.includes(q)) show = false;
      card.classList.toggle('hidden', !show);
    });
  }
}

// ---------- Interactive Terminal ----------
class Terminal {
  constructor() {
    this.output = document.getElementById('terminal-output');
    this.input = document.getElementById('terminal-input');
    if (!this.output || !this.input) return;
    this.history = [];
    this.histIndex = -1;
    this.commands = {
      help: () => [
        'Available commands:',
        '  about       - who I am',
        '  skills      - my tech stack',
        '  projects    - featured projects',
        '  experience  - work history',
        '  education   - academic background',
        '  contact     - get in touch',
        '  github      - open GitHub profile',
        '  linkedin    - open LinkedIn',
        '  resume      - download resume',
        '  theme       - cycle theme (dark/light)',
        '  accent      - change accent color (e.g. accent pink)',
        '  clear       - clear terminal',
        '  whoami      - current user',
        '  date        - current date',
        '  echo <msg>  - echo a message',
        '  matrix      - toggle matrix rain',
        '  party       - confetti burst',
        '  fireworks   - launch fireworks',
        '  snow        - snowfall',
        '  hearts      - floating hearts',
        '  stars       - twinkling stars',
        '  spin        - spin the page',
        '  shake       - shake the page',
        '  rainbow     - rainbow text effect',
        '  boom        - big boom effect',
        '  dance       - make buttons dance',
        '  dog         - woof dog',
        '  robot       - beeping robot',
        '  ghost       - spooky ghost',
        '  unicorn     - rainbow unicorn',
        '  rocket      - launch rocket',
        '  pizza       - pizza party',
        '  ninja       - ninja star',
        '  alien       - alien invasion',
        '  smiley      - big smiley',
        '  clown       - clown parade',
        '  dragon      - dragon fire',
        '  frog        - ribbit frog',
        '  penguin     - waddle penguin',
        '  monkey      - monkey business',
        '  owl         - hoot owl',
        '  butterfly   - flutter butterfly',
        '  balloon     - floating balloons',
        '  cake        - birthday cake',
        '  trophy      - you win trophy',
        '  rainbow2    - double rainbow',
        '  galaxy2     - mini galaxy',
        '  vortex      - swirl vortex',
        '  wave        - wave emoji',
      ],
      about: () => ['Suraj Dobale — Full Stack Java Developer at Dreamzhub.', 'PG-DAC certified. Java, Spring Boot, React, TypeScript, MySQL.', 'Based in Nagpur, Maharashtra.'],
      skills: () => ['Java, Spring Boot, Spring Security, REST APIs', 'React, TypeScript, JavaScript, HTML/CSS', 'MySQL, SQLite, Hibernate, JPA', 'Git, Docker, Maven, Vite, Postman'],
      projects: () => ['Featured: DreamzHub Ops Hub, Product Page Studio,', 'Storefront Event & Alert, JobPortal, Task Manager,', 'Inventory System, StockMate Pro, and more.', 'Scroll to #projects for details.'],
      experience: () => ['Dreamzhub — Web & Full Stack Developer (Jan 2026 – Present)', 'Unisoft Technologies — Software Trainee (2022)'],
      education: () => ['PG-DAC (CDAC) — IACSD Akurdi', 'M.Sc. Computer Science — G.H. Raisoni College', 'B.Sc. Computer Science — Hislop College'],
      contact: () => ['Email: surajdobale29@gmail.com', 'Phone: +91 9172567835', 'LinkedIn: linkedin.com/in/suraj-dobale-b713b91a6'],
      github: () => { window.open('https://github.com/SURYaDob', '_blank'); return ['Opening GitHub profile...']; },
      linkedin: () => { window.open('https://www.linkedin.com/in/suraj-dobale-b713b91a6/', '_blank'); return ['Opening LinkedIn...']; },
      resume: () => { window.open('Suraj_Dobale.pdf', '_blank'); return ['Opening resume PDF...']; },
      theme: () => { document.querySelector('.theme-toggle')?.click(); return ['Theme cycled.']; },
      clear: () => { this.output.innerHTML = ''; return null; },
      whoami: () => ['suraj (Full Stack Developer)'],
      date: () => [new Date().toString()],
      echo: (args) => [args.join(' ')],
      matrix: () => { this.toggleMatrix(); return ['Matrix rain toggled.']; },
      party: () => { this.confetti(); return ['🎉 Party time!']; },
      confetti: () => { this.confetti(); return ['🎊 Confetti!']; },
      fireworks: () => { this.fireworks(); return ['🎆 Fireworks!']; },
      snow: () => { this.snow(); return ['❄️ Snowfall started.']; },
      hearts: () => { this.hearts(); return ['❤️ Hearts!']; },
      stars: () => { this.stars(); return ['✨ Stars!']; },
      spin: () => { this.spin(); return ['🌀 Spinning!']; },
      shake: () => { this.shake(); return ['📳 Shaking!']; },
      rainbow: () => { this.rainbow(); return ['🌈 Rainbow!']; },
      boom: () => { this.boom(); return ['💥 Boom!']; },
      dance: () => { this.dance(); return ['💃 Dancing buttons!']; },
      dog: () => { this.emojiBurst(['🐶','🐕','🦮','🐕‍🦺','🐾']); return ['🐶 Woof!']; },
      robot: () => { this.emojiBurst(['🤖','⚙️','🔩','🛞']); return ['🤖 Beep boop!']; },
      ghost: () => { this.emojiBurst(['👻','🦇','🕷️','🕸️']); return ['👻 Boo!']; },
      unicorn: () => { this.emojiBurst(['🦄','🌈','⭐','✨']); return ['🦄 Magic!']; },
      rocket: () => { this.rocket(); return ['🚀 Liftoff!']; },
      pizza: () => { this.emojiBurst(['🍕','🧀','🍅','🌶️']); return ['🍕 Pizza party!']; },
      ninja: () => { this.emojiBurst(['🥷','⚔️','🗡️','🌟']); return ['🥷 Hiya!']; },
      alien: () => { this.emojiBurst(['👽','🛸','⭐','🌌']); return ['👽 Take me to your leader!']; },
      smiley: () => { this.emojiBurst(['😀','😃','😄','😁','😆','😊']); return ['😊 Smile!']; },
      clown: () => { this.emojiBurst(['🤡','🎈','🎪','🎭']); return ['🤡 Honk honk!']; },
      dragon: () => { this.emojiBurst(['🐉','🔥','⚔️','🏔️']); return ['🐉 Roar!']; },
      frog: () => { this.emojiBurst(['🐸','🍃','💧','🌿']); return ['🐸 Ribbit!']; },
      penguin: () => { this.emojiBurst(['🐧','❄️','🧊','🌨️']); return ['🐧 Waddle!']; },
      monkey: () => { this.emojiBurst(['🐒','🍌','🌴','🌿']); return ['🐒 Ooh ooh!']; },
      owl: () => { this.emojiBurst(['🦉','🌙','⭐','🌲']); return ['🦉 Hoot!']; },
      butterfly: () => { this.emojiBurst(['🦋','🌸','🌺','🌼']); return ['🦋 Flutter!']; },
      balloon: () => { this.balloons(); return ['🎈 Floating!']; },
      cake: () => { this.emojiBurst(['🎂','🕯️','🎉','🎁']); return ['🎂 Happy birthday!']; },
      trophy: () => { this.emojiBurst(['🏆','🥇','🎉','⭐']); return ['🏆 You win!']; },
      rainbow2: () => { this.rainbow2(); return ['🌈🌈 Double rainbow!']; },
      galaxy2: () => { this.miniGalaxy(); return ['🌌 Mini galaxy!']; },
      vortex: () => { this.vortex(); return ['🌀 Vortex!']; },
      wave: () => { this.emojiBurst(['👋','🌊','🏄','🐚']); return ['👋 Wave!']; },
    };
    this.bind();
    document.querySelectorAll('.sample-cmd').forEach((b) => {
      b.addEventListener('click', () => {
        this.input.value = b.dataset.cmd;
        this.input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
      });
    });
    this.print('Welcome to suraj@portfolio terminal. Type "help" to begin.', 'ok');
  }

  bind() {
    this.input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const val = this.input.value.trim();
        this.input.value = '';
        if (!val) return;
        this.history.unshift(val);
        this.histIndex = -1;
        this.print('$ ' + val, 'cmd');
        this.run(val);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (this.histIndex < this.history.length - 1) {
          this.histIndex++;
          this.input.value = this.history[this.histIndex];
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (this.histIndex > 0) {
          this.histIndex--;
          this.input.value = this.history[this.histIndex];
        } else {
          this.histIndex = -1;
          this.input.value = '';
        }
      }
    });
  }

  run(val) {
    const parts = val.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);
    if (cmd === 'accent') {
      const c = args[0] || 'purple';
      window.setAccent?.(c);
      this.print('Accent set to ' + c, 'ok');
      return;
    }
    const handler = this.commands[cmd];
    if (!handler) {
      this.print(`command not found: ${cmd}. Type "help".`, 'err');
      return;
    }
    const res = handler.call(this, args);
    if (res === null) return;
    if (Array.isArray(res)) res.forEach((l) => this.print(l, 'out'));
  }

  print(text, cls) {
    const div = document.createElement('div');
    div.className = 'line ' + (cls || 'out');
    div.textContent = text;
    this.output.appendChild(div);
    this.output.scrollTop = this.output.scrollHeight;
  }

  matrixCanvas = null;
  toggleMatrix() {
    if (this.matrixCanvas) {
      this.matrixCanvas.remove();
      this.matrixCanvas = null;
      return;
    }
    const c = document.createElement('canvas');
    c.id = 'matrix-canvas';
    c.style.cssText = 'position:fixed;inset:0;z-index:9998;pointer-events:none;opacity:0.35;';
    document.body.appendChild(c);
    this.matrixCanvas = c;
    const ctx = c.getContext('2d');
    const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);
    const chars = '01アイウエオカキクケコサシスセソ';
    const fontSize = 16;
    let columns = Math.floor(c.width / fontSize);
    let drops = Array(columns).fill(1);
    const draw = () => {
      if (!this.matrixCanvas) return;
      ctx.fillStyle = 'rgba(0,0,0,0.05)';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--secondary').trim() || '#0f0';
      ctx.font = fontSize + 'px monospace';
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > c.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
      requestAnimationFrame(draw);
    };
    draw();
  }

  // ---- Fun animations ----
  _overlay() {
    const c = document.createElement('canvas');
    c.style.cssText = 'position:fixed;inset:0;z-index:9999;pointer-events:none;';
    document.body.appendChild(c);
    c.width = window.innerWidth; c.height = window.innerHeight;
    window.addEventListener('resize', () => { c.width = window.innerWidth; c.height = window.innerHeight; }, { once: true });
    return c;
  }
  confetti() {
    const c = this._overlay(); const ctx = c.getContext('2d');
    const pieces = [];
    for (let i = 0; i < 150; i++) pieces.push({ x: c.width/2, y: c.height/2, vx: (Math.random()-0.5)*12, vy: Math.random()*-12-2, g: 0.35, r: Math.random()*6+2, col: `hsl(${Math.random()*360},90%,60%)`, rot: Math.random()*6, vr: (Math.random()-0.5)*0.3 });
    let f = 0;
    const anim = () => {
      ctx.clearRect(0,0,c.width,c.height);
      pieces.forEach(p => { p.x+=p.vx; p.y+=p.vy; p.vy+=p.g; p.rot+=p.vr; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot); ctx.fillStyle=p.col; ctx.fillRect(-p.r,-p.r/2,p.r*2,p.r); ctx.restore(); });
      f++;
      if (f < 180) requestAnimationFrame(anim); else c.remove();
    };
    anim();
  }
  fireworks() {
    const c = this._overlay(); const ctx = c.getContext('2d');
    const rockets = [];
    for (let i = 0; i < 6; i++) rockets.push({ x: Math.random()*c.width, y: c.height, vy: -12-Math.random()*4, t: 40+Math.random()*20, col: `hsl(${Math.random()*360},90%,60%)`, exploded: false, parts: [] });
    let f = 0;
    const anim = () => {
      ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(0,0,c.width,c.height);
      rockets.forEach(r => {
        if (!r.exploded) {
          r.y += r.vy; r.t--;
          ctx.fillStyle = r.col; ctx.beginPath(); ctx.arc(r.x,r.y,3,0,Math.PI*2); ctx.fill();
          if (r.t <= 0) { r.exploded = true; for (let i=0;i<60;i++){ const a=Math.random()*Math.PI*2, s=Math.random()*6+2; r.parts.push({x:r.x,y:r.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:60,col:r.col}); } }
        } else {
          r.parts.forEach(p => { p.x+=p.vx; p.y+=p.vy; p.vy+=0.15; p.life--; ctx.globalAlpha=Math.max(0,p.life/60); ctx.fillStyle=p.col; ctx.beginPath(); ctx.arc(p.x,p.y,2,0,Math.PI*2); ctx.fill(); ctx.globalAlpha=1; });
        }
      });
      f++;
      if (f < 220) requestAnimationFrame(anim); else c.remove();
    };
    anim();
  }
  snow() {
    const c = this._overlay(); const ctx = c.getContext('2d');
    const flakes = [];
    for (let i=0;i<120;i++) flakes.push({ x: Math.random()*c.width, y: Math.random()*c.height, r: Math.random()*3+1, v: Math.random()*1.5+0.5, w: Math.random()*1-0.5 });
    let f=0;
    const anim = () => {
      ctx.clearRect(0,0,c.width,c.height);
      flakes.forEach(fl => { fl.y += fl.v; fl.x += fl.w; if (fl.y > c.height) { fl.y = -5; fl.x = Math.random()*c.width; } ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.arc(fl.x,fl.y,fl.r,0,Math.PI*2); ctx.fill(); });
      f++;
      if (f < 300) requestAnimationFrame(anim); else c.remove();
    };
    anim();
  }
  hearts() {
    const c = this._overlay(); const ctx = c.getContext('2d');
    const items = [];
    for (let i=0;i<40;i++) items.push({ x: Math.random()*c.width, y: c.height+Math.random()*200, v: Math.random()*2+1, s: Math.random()*18+10, col: `hsl(${330+Math.random()*30},90%,65%)` });
    let f=0;
    const drawHeart = (x,y,s) => { ctx.beginPath(); ctx.moveTo(x,y); ctx.bezierCurveTo(x,y-s/2,x-s/2,y-s/2,x-s/2,y); ctx.bezierCurveTo(x-s/2,y+s/2,x,y+s,x,y+s*1.6); ctx.bezierCurveTo(x,y+s,x+s/2,y+s/2,x+s/2,y); ctx.bezierCurveTo(x+s/2,y-s/2,x,y-s/2,x,y); ctx.fill(); };
    const anim = () => {
      ctx.clearRect(0,0,c.width,c.height);
      items.forEach(h => { h.y -= h.v; ctx.fillStyle = h.col; drawHeart(h.x,h.y,h.s); });
      f++;
      if (f < 240) requestAnimationFrame(anim); else c.remove();
    };
    anim();
  }
  stars() {
    const c = this._overlay(); const ctx = c.getContext('2d');
    const items = [];
    for (let i=0;i<80;i++) items.push({ x: Math.random()*c.width, y: Math.random()*c.height, r: Math.random()*2+0.5, phase: Math.random()*Math.PI*2 });
    let f=0;
    const anim = () => {
      ctx.clearRect(0,0,c.width,c.height);
      items.forEach(s => { const a = 0.3+0.7*Math.abs(Math.sin(f*0.05+s.phase)); ctx.globalAlpha=a; ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fill(); });
      ctx.globalAlpha=1;
      f++;
      if (f < 200) requestAnimationFrame(anim); else c.remove();
    };
    anim();
  }
  spin() {
    document.body.style.transition = 'transform 1.2s ease';
    document.body.style.transform = 'rotate(360deg)';
    setTimeout(() => { document.body.style.transform = ''; }, 1300);
  }
  shake() {
    document.body.style.animation = 'shake 0.5s';
    const st = document.createElement('style'); st.textContent = '@keyframes shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-8px)} 75%{transform:translateX(8px)} }'; document.head.appendChild(st);
    setTimeout(() => { document.body.style.animation = ''; st.remove(); }, 600);
  }
  rainbow() {
    const st = document.createElement('style'); st.textContent = '@keyframes rainbow { 0%{filter:hue-rotate(0deg)} 100%{filter:hue-rotate(360deg)} }'; document.head.appendChild(st);
    document.body.style.animation = 'rainbow 3s linear';
    setTimeout(() => { document.body.style.animation = ''; st.remove(); }, 3100);
  }
  boom() {
    const c = this._overlay(); const ctx = c.getContext('2d');
    let r = 0;
    const anim = () => {
      ctx.clearRect(0,0,c.width,c.height);
      const grad = ctx.createRadialGradient(c.width/2,c.height/2,0,c.width/2,c.height/2,r);
      grad.addColorStop(0,'rgba(255,200,50,0.9)'); grad.addColorStop(0.5,'rgba(255,80,0,0.5)'); grad.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(c.width/2,c.height/2,r,0,Math.PI*2); ctx.fill();
      r += 18;
      if (r < Math.max(c.width,c.height)*0.7) requestAnimationFrame(anim); else c.remove();
    };
    anim();
  }
  dance() {
    document.querySelectorAll('.btn').forEach((b,i) => { b.style.animation = `dance 0.6s ease ${i*0.05}s 3`; });
    const st = document.createElement('style'); st.textContent = '@keyframes dance { 0%,100%{transform:translateY(0) rotate(0)} 25%{transform:translateY(-8px) rotate(-5deg)} 75%{transform:translateY(-8px) rotate(5deg)} }'; document.head.appendChild(st);
    setTimeout(() => { document.querySelectorAll('.btn').forEach(b => b.style.animation=''); st.remove(); }, 2000);
  }

  emojiBurst(emojis) {
    const c = this._overlay(); const ctx = c.getContext('2d');
    const items = [];
    for (let i = 0; i < 30; i++) {
      items.push({ x: Math.random()*c.width, y: c.height+20, vy: -(Math.random()*6+3), vx: (Math.random()-0.5)*4, e: emojis[Math.floor(Math.random()*emojis.length)], size: 24+Math.random()*20, rot: (Math.random()-0.5)*0.4, vr: (Math.random()-0.5)*0.1 });
    }
    let f = 0;
    const anim = () => {
      ctx.clearRect(0,0,c.width,c.height);
      items.forEach(it => { it.x += it.vx; it.y += it.vy; it.vy += 0.08; it.rot += it.vr; ctx.save(); ctx.translate(it.x,it.y); ctx.rotate(it.rot); ctx.font = it.size+'px serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(it.e,0,0); ctx.restore(); });
      f++;
      if (f < 220) requestAnimationFrame(anim); else c.remove();
    };
    anim();
  }
  doodle() {
    const c = this._overlay(); const ctx = c.getContext('2d');
    const strokes = [];
    for (let i=0;i<8;i++) {
      const pts = []; let x = Math.random()*c.width; let y = Math.random()*c.height;
      for (let j=0;j<20;j++){ x += (Math.random()-0.5)*40; y += (Math.random()-0.5)*40; pts.push({x,y}); }
      strokes.push({pts, col: `hsl(${Math.random()*360},80%,60%)`, w: 2+Math.random()*4});
    }
    let f=0;
    const anim = () => {
      ctx.clearRect(0,0,c.width,c.height);
      strokes.forEach(s => {
        ctx.strokeStyle = s.col; ctx.lineWidth = s.w; ctx.lineCap='round'; ctx.beginPath();
        const n = Math.min(s.pts.length, Math.floor(f/3)+1);
        s.pts.slice(0,n).forEach((p,i) => { if(i===0) ctx.moveTo(p.x,p.y); else ctx.lineTo(p.x,p.y); });
        ctx.stroke();
      });
      f++;
      if (f < 120) requestAnimationFrame(anim); else setTimeout(()=>c.remove(), 1200);
    };
    anim();
  }
  rocket() {
    const c = this._overlay(); const ctx = c.getContext('2d');
    let y = c.height; let x = c.width/2; let f=0;
    const trail = [];
    const anim = () => {
      ctx.clearRect(0,0,c.width,c.height);
      trail.push({x,y}); if (trail.length>40) trail.shift();
      trail.forEach((t,i) => { ctx.globalAlpha = i/trail.length*0.6; ctx.fillStyle='#ff8800'; ctx.beginPath(); ctx.arc(t.x,t.y,4,0,Math.PI*2); ctx.fill(); });
      ctx.globalAlpha=1;
      ctx.font='48px serif'; ctx.textAlign='center'; ctx.fillText('🚀', x, y);
      y -= 12; f++;
      if (y > -60) requestAnimationFrame(anim); else { ctx.font='64px serif'; ctx.fillText('💥', x, 60); setTimeout(()=>c.remove(), 900); }
    };
    anim();
  }
  balloons() {
    const c = this._overlay(); const ctx = c.getContext('2d');
    const items = [];
    const cols = ['#ff5f56','#ffbd2e','#27c93f','#5b4cff','#ff6bcb'];
    for (let i=0;i<18;i++) items.push({ x: Math.random()*c.width, y: c.height+Math.random()*200, v: Math.random()*2+1, col: cols[Math.floor(Math.random()*cols.length)], r: 18+Math.random()*12, w: (Math.random()-0.5)*0.5 });
    let f=0;
    const anim = () => {
      ctx.clearRect(0,0,c.width,c.height);
      items.forEach(b => { b.y -= b.v; b.x += b.w; ctx.fillStyle = b.col; ctx.beginPath(); ctx.ellipse(b.x,b.y,b.r,b.r*1.2,0,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.moveTo(b.x,b.y+b.r*1.2); ctx.lineTo(b.x,b.y+b.r*1.2+20); ctx.stroke(); });
      f++;
      if (f < 260) requestAnimationFrame(anim); else c.remove();
    };
    anim();
  }
  rainbow2() {
    const c = this._overlay(); const ctx = c.getContext('2d');
    let f=0;
    const anim = () => {
      ctx.clearRect(0,0,c.width,c.height);
      const cols = ['#ff0000','#ff7f00','#ffff00','#00ff00','#0000ff','#4b0082','#9400d3'];
      cols.forEach((col,i) => { ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(c.width/2, c.height, 200+i*22, Math.PI, 0); ctx.stroke(); });
      ctx.globalAlpha = 0.3 + 0.3*Math.sin(f*0.1); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fillRect(0,0,c.width,c.height); ctx.globalAlpha=1;
      f++;
      if (f < 180) requestAnimationFrame(anim); else c.remove();
    };
    anim();
  }
  miniGalaxy() {
    const c = this._overlay(); const ctx = c.getContext('2d');
    const stars = [];
    for (let i=0;i<200;i++) stars.push({ a: Math.random()*Math.PI*2, r: Math.random()*180, s: Math.random()*2+0.5, speed: 0.02+Math.random()*0.03 });
    let f=0;
    const anim = () => {
      ctx.fillStyle='rgba(0,0,0,0.15)'; ctx.fillRect(0,0,c.width,c.height);
      stars.forEach(s => { s.a += s.speed; const x = c.width/2 + Math.cos(s.a)*s.r; const y = c.height/2 + Math.sin(s.a)*s.r*0.4; ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(x,y,s.s,0,Math.PI*2); ctx.fill(); });
      f++;
      if (f < 240) requestAnimationFrame(anim); else c.remove();
    };
    anim();
  }
  vortex() {
    const c = this._overlay(); const ctx = c.getContext('2d');
    let f=0;
    const anim = () => {
      ctx.fillStyle='rgba(0,0,0,0.08)'; ctx.fillRect(0,0,c.width,c.height);
      for (let i=0;i<60;i++) {
        const a = (i/60)*Math.PI*2 + f*0.05;
        const r = 50 + i*4;
        const x = c.width/2 + Math.cos(a)*r;
        const y = c.height/2 + Math.sin(a)*r;
        ctx.fillStyle = `hsl(${(i*6+f)%360},90%,60%)`;
        ctx.beginPath(); ctx.arc(x,y,4,0,Math.PI*2); ctx.fill();
      }
      f++;
      if (f < 200) requestAnimationFrame(anim); else c.remove();
    };
    anim();
  }
}

// ---------- GitHub Live Stats ----------
class GitHubStats {
  constructor() {
    const grid = document.getElementById('github-stats');
    if (!grid) return;
    this.load();
  }

  async load() {
    try {
      const res = await fetch('https://api.github.com/users/SURYaDob');
      if (!res.ok) throw new Error('fail');
      const data = await res.json();
      this.set('gh-repos', data.public_repos);
      this.set('gh-followers', data.followers);
      this.set('gh-following', data.following);

      // stars: sum across repos (first page)
      let stars = 0;
      try {
        const r2 = await fetch('https://api.github.com/users/SURYaDob/repos?per_page=100&sort=updated');
        if (r2.ok) {
          const repos = await r2.json();
          stars = repos.reduce((s, r) => s + (r.stargazers_count || 0), 0);
          // recent activity
          const recent = document.getElementById('gh-recent');
          if (recent) {
            const evRes = await fetch('https://api.github.com/users/SURYaDob/events/public?per_page=8');
            let items = [];
            if (evRes.ok) {
              const evs = await evRes.json();
              items = evs.slice(0, 6).map((e) => `<li><span class="ev-type">${e.type.replace('Event','')}</span> — ${e.repo?.name || ''} <span style="opacity:.6">${new Date(e.created_at).toLocaleDateString()}</span></li>`).join('');
            }
            recent.innerHTML = `<h4>Recent Activity</h4><ul>${items || '<li>No recent public activity.</li>'}</ul>`;
          }
        }
      } catch (e) { /* ignore */ }
      this.set('gh-stars', stars);
    } catch (e) {
      ['gh-repos','gh-followers','gh-following','gh-stars'].forEach((id) => this.set(id, '—'));
      const recent = document.getElementById('gh-recent');
      if (recent) recent.innerHTML = '<h4>Recent Activity</h4><p style="color:var(--text-muted)">Could not load live data.</p>';
    }
  }

  set(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }
}

// ---------- Accent Picker ----------
window.setAccent = function (name) {
  const map = {
    purple: { primary: '#6c63ff', secondary: '#00d4aa', accent3: '#6bcbff' },
    teal: { primary: '#00d4aa', secondary: '#6c63ff', accent3: '#6bcbff' },
    pink: { primary: '#ff2d95', secondary: '#ffd700', accent3: '#6bcbff' },
    amber: { primary: '#ffd700', secondary: '#ff2d95', accent3: '#6bcbff' },
    blue: { primary: '#6bcbff', secondary: '#6c63ff', accent3: '#00d4aa' },
  };
  const c = map[name];
  if (!c) return;
  const root = document.documentElement;
  root.style.setProperty('--primary', c.primary);
  root.style.setProperty('--primary-light', c.primary);
  root.style.setProperty('--secondary', c.secondary);
  root.style.setProperty('--accent3', c.accent3);
  localStorage.setItem('accent', name);
  document.querySelectorAll('.accent-picker-menu button').forEach((b) => {
    b.classList.toggle('active', b.dataset.accent === name);
  });
};

class AccentPicker {
  constructor() {
    const toggle = document.querySelector('.accent-picker-toggle');
    const menu = document.querySelector('.accent-picker-menu');
    if (!toggle || !menu) return;
    toggle.addEventListener('click', (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.accent-picker')) menu.hidden = true;
    });
    menu.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => { window.setAccent(b.dataset.accent); menu.hidden = true; });
    });
    const saved = localStorage.getItem('accent');
    if (saved) window.setAccent(saved);
  }
}

// ---------- Copy email ----------
class CopyEmail {
  constructor() {
    document.querySelectorAll('.contact-copy').forEach((el) => {
      el.addEventListener('click', async () => {
        const text = el.dataset.copy;
        try {
          await navigator.clipboard.writeText(text);
          showToast('Email copied to clipboard!', 'success');
        } catch (e) {
          showToast('Could not copy. Email: ' + text, 'error');
        }
      });
    });
  }
}

// ---------- Konami code easter egg ----------
class Konami {
  constructor() {
    const seq = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
    let pos = 0;
    document.addEventListener('keydown', (e) => {
      if (e.key === seq[pos]) {
        pos++;
        if (pos === seq.length) { pos = 0; this.celebrate(); }
      } else {
        pos = 0;
      }
    });
  }

  celebrate() {
    showToast('🎉 Konami code activated!', 'success');
    const canvas = document.createElement('canvas');
    canvas.id = 'confetti-canvas';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const pieces = [];
    const colors = ['#6c63ff','#00d4aa','#ff6b6b','#ffd700','#6bcbff','#ff2d95'];
    for (let i = 0; i < 180; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height,
        w: Math.random() * 8 + 4,
        h: Math.random() * 6 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        vy: Math.random() * 3 + 2,
        vx: (Math.random() - 0.5) * 2,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.2,
      });
    }
    let frames = 0;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.vy += 0.05;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frames++;
      if (frames < 260) requestAnimationFrame(animate);
      else canvas.remove();
    };
    animate();
  }
}

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', () => {
  new CommandPalette();
  new ProjectFilter();
  new Terminal();
  new GitHubStats();
  new AccentPicker();
  new CopyEmail();
  new Konami();
});
