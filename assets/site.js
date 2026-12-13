/* Shared header, footer, theme toggle, mobile menu and image lightbox. Each page sets <body data-page="...">. */
(function () {
  const NAV = [
    ['home', 'index.html', 'Home'],
    ['about', 'index.html#about-me', 'About Me'],
    ['research', 'research.html', 'Research Lab'],
    ['fpga', 'fpga-projects.html', 'FPGA Projects'],
    ['asic', 'asic-projects.html', 'ASIC Projects'],
    ['demos', 'demos.html', 'Interactive Demos'],
    ['teaching', 'teaching.html', 'Teaching'],
    ['github', 'teaching.html#github', 'GitHub'],
    ['contact', 'contact.html', 'CV & Contact'],
  ];
  const page = document.body.dataset.page || 'home';
  const link = ([id, href, label]) =>
    `<a href="${href}" class="nav-link${id === page ? ' active' : ''}"${id === page ? ' aria-current="page"' : ''}>${label}</a>`;

  const header = document.getElementById('site-header');
  if (header) {
    header.outerHTML = `
<header class="sticky top-0 z-50 border-b line backdrop-blur-md" style="background:color-mix(in srgb, var(--surface) 88%, transparent)">
  <div class="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg h-16 flex items-center justify-between gap-gutter-md">
    <a href="index.html" class="flex items-center gap-gutter-sm shrink-0">
      <div class="w-9 h-9 rounded flex items-center justify-center" style="background:var(--primary);color:var(--on-primary)">
        <span class="material-symbols-outlined text-title-lg" aria-hidden="true">memory</span>
      </div>
      <div class="flex flex-col">
        <span class="font-headline text-title-md leading-none">Dr. Babu Illuri</span>
        <span class="font-mono text-label-sm accent">FPGA &amp; ASIC Lab</span>
      </div>
    </a>
    <nav aria-label="Primary navigation" class="hidden xl:flex items-center gap-gutter-xs">${NAV.filter(([id]) => id !== 'about' && id !== 'github').map(link).join('')}</nav>
    <div class="flex items-center gap-gutter-sm shrink-0">
      <button id="theme-toggle" type="button" aria-label="Switch between dark and light theme" class="btn-ghost w-9 h-9 rounded inline-flex items-center justify-center">
        <span id="theme-icon" class="material-symbols-outlined text-title-md" aria-hidden="true">light_mode</span>
      </button>
      <a href="contact.html#cv" class="hidden sm:inline-flex btn btn-primary" style="font-size:12.5px;padding:7px 14px">
        <span class="material-symbols-outlined" aria-hidden="true">download</span><span>Download CV</span>
      </a>
      <button id="mobile-menu-btn" type="button" aria-label="Open navigation menu" aria-expanded="false" class="xl:hidden btn-ghost w-9 h-9 rounded inline-flex items-center justify-center">
        <span class="material-symbols-outlined text-title-lg" aria-hidden="true">menu</span>
      </button>
    </div>
  </div>
  <div id="mobile-nav" hidden class="xl:hidden border-t line px-gutter-md py-gutter-md" style="background:var(--surface)">
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm">${NAV.map(link).join('')}</div>
  </div>
</header>`;
  }

  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.outerHTML = `
<footer class="border-t line mt-section" style="background:var(--surface-low)">
  <div class="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-xl grid gap-gutter-lg md:grid-cols-3">
    <div class="flex flex-col gap-gutter-xs md:col-span-2">
      <span class="font-headline text-title-md">Dr. Babu Illuri — FPGA &amp; ASIC Intelligent Hardware Research Lab</span>
      <span class="text-label-sm muted">Associate Professor, Vardhaman College of Engineering, Hyderabad, India</span>
      <span class="hallmark mt-gutter-sm">© ${new Date().getFullYear()} Babu Illuri, Associate Professor. Course material and project content on this site are the author's own.</span>
    </div>
    <div class="flex flex-wrap md:justify-end content-start gap-x-gutter-md gap-y-gutter-xs text-label-sm primary">
      <a href="index.html" class="hover:underline">Home</a>
      <a href="research.html" class="hover:underline">Research</a>
      <a href="teaching.html" class="hover:underline">Teaching</a>
      <a href="demos.html" class="hover:underline">Demos</a>
      <a href="contact.html" class="hover:underline">Contact</a>
      <a href="https://www.linkedin.com/in/babu-illuri-07a7a8216/" target="_blank" rel="noopener" class="hover:underline">LinkedIn</a>
      <a href="https://github.com/babuilluri" target="_blank" rel="noopener" class="hover:underline">GitHub</a>
    </div>
  </div>
</footer>`;
  }

  // Theme: dark by default (the design's default), remembered across pages.
  const html = document.documentElement;
  const icon = document.getElementById('theme-icon');
  function applyTheme(mode) {
    html.classList.toggle('dark', mode !== 'light');
    if (icon) icon.textContent = mode === 'light' ? 'dark_mode' : 'light_mode';
    try { localStorage.setItem('illuri-theme', mode); } catch (e) {}
    document.dispatchEvent(new CustomEvent('themechange'));
  }
  let saved = 'dark';
  try { saved = localStorage.getItem('illuri-theme') || 'dark'; } catch (e) {}
  applyTheme(saved);
  document.getElementById('theme-toggle')?.addEventListener('click', () =>
    applyTheme(html.classList.contains('dark') ? 'light' : 'dark'));

  const mBtn = document.getElementById('mobile-menu-btn');
  const mNav = document.getElementById('mobile-nav');
  mBtn?.addEventListener('click', () => {
    const open = mNav.hasAttribute('hidden');
    mNav.toggleAttribute('hidden', !open);
    mBtn.setAttribute('aria-expanded', String(open));
  });

  // Links to files that may not be present in every copy of the site (CV, lecture-note PDFs):
  // if the file is missing, grey the link out and explain instead of leading to an error page.
  if (location.protocol.startsWith('http')) {
    document.querySelectorAll('a[href$=".pdf"]').forEach((a) => {
      fetch(a.href, { method: 'HEAD' }).then((r) => { if (!r.ok) throw 0; }).catch(() => {
        a.removeAttribute('href');
        a.setAttribute('aria-disabled', 'true');
        a.title = 'This file is not included in this copy of the site';
        a.style.opacity = '.5';
        a.style.cursor = 'not-allowed';
        const note = document.createElement('span');
        note.className = 'block text-label-sm muted mt-1';
        note.textContent = 'Available on request.';
        a.insertAdjacentElement('afterend', note);
      });
    });
  }

  // Click any figure image to enlarge it.
  document.addEventListener('click', (e) => {
    const img = e.target.closest('figure.fig img');
    if (img) {
      const box = document.createElement('div');
      box.id = 'lightbox';
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-label', img.alt || 'Figure');
      box.innerHTML = `<img src="${img.src}" alt="${img.alt}">`;
      box.addEventListener('click', () => box.remove());
      document.body.appendChild(box);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { document.getElementById('lightbox')?.remove(); document.getElementById('pay-box')?.remove(); }
  });

  // Lecture notes: students email a request; the notes are sent by email.
  const NOTES_EMAIL = 'ibuilluri@gmail.com';
  const NOTES = { verilog: 'Verilog HDL lecture notes', fpga: 'FPGA & PYNQ-Z2 lecture notes' };
  const mailLink = (note) => `mailto:${NOTES_EMAIL}?subject=${encodeURIComponent(`Request: ${note}`)}&body=${encodeURIComponent(
    `Dear Sir,\n\nI would like to request the ${note} (PDF).\n\nName:\nCollege / organisation:\nCourse / year:\n\nPlease send the notes to this email address.\n\nThank you.`)}`;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-notes]');
    if (!a) return;
    e.preventDefault();
    const title = NOTES[a.dataset.notes] || 'Lecture notes';
    const box = document.createElement('div');
    box.id = 'pay-box';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Request ' + title);
    box.style.cssText = 'position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.7)';
    box.innerHTML = `
      <div class="card p-gutter-lg flex flex-col gap-gutter-md text-center" style="max-width:380px;width:100%;max-height:100%;overflow:auto">
        <span class="eyebrow">Lecture notes · PDF</span>
        <h2 class="font-headline text-title-lg"></h2>
        <p class="text-body-md">The notes are shared by email. Send a short request with your name and college, and the PDF will be emailed to you.</p>
        <a class="btn btn-primary justify-center" data-mail><span class="material-symbols-outlined" aria-hidden="true">mail</span>Email my request</a>
        <p class="text-label-sm">Or write to <span class="font-code primary">${NOTES_EMAIL}</span>
          <button type="button" class="primary hover:underline ml-1" data-copy="${NOTES_EMAIL}">Copy</button></p>
        <button type="button" class="text-label-sm muted hover:underline" data-close>Close</button>
      </div>`;
    box.querySelector('h2').textContent = title;
    box.querySelector('[data-mail]').href = mailLink(title);
    box.querySelector('[data-close]').addEventListener('click', () => box.remove());
    box.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', () => {
      navigator.clipboard?.writeText(b.dataset.copy).then(() => { b.textContent = 'Copied'; }).catch(() => {});
    }));
    box.addEventListener('click', (ev) => { if (ev.target === box) box.remove(); });
    document.body.appendChild(box);
    box.querySelector('[data-mail]').focus();
  });
})();
