// ===== Theme toggle =====
const root = document.documentElement;
const themeBtn = document.getElementById('themeToggle');
const stored = localStorage.getItem('theme');
if (stored === 'dark' || (!stored && matchMedia('(prefers-color-scheme: dark)').matches)) {
  root.classList.add('dark'); themeBtn.textContent = '☀';
}
themeBtn.addEventListener('click', () => {
  root.classList.toggle('dark');
  const isDark = root.classList.contains('dark');
  themeBtn.textContent = isDark ? '☀' : '☾';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// ===== Mobile menu =====
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  menuBtn.textContent = mobileMenu.classList.contains('open') ? '✕' : '☰';
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileMenu.classList.remove('open'); menuBtn.textContent = '☰';
}));

// ===== Nav scroll state =====
const nav = document.querySelector('.nav');
const syncNavScrollState = () => {
  if (!nav) return;
  nav.classList.toggle('nav-scrolled', window.scrollY > 28);
};
syncNavScrollState();
window.addEventListener('scroll', syncNavScrollState, { passive: true });

// ===== Year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Skills data =====
const skills = [
  { n: '01', t: 'AUTOCAD', l: 'Intermediate', d: '2D drafting & layout optimization.' },
  { n: '02', t: 'ESTIMATION & COSTING', l: 'Advanced', d: 'Accurate BOQ and budgeting strategies.' },
  { n: '03', t: 'REINFORCED CONCRETE DESIGN', l: 'Intermediate', d: 'Safe & optimized structural layouts.' },
  { n: '04', t: 'STEEL DESIGN', l: 'Advanced', d: 'Structural member sizing & detailing.' },
  { n: '05', t: 'MS EXCEL (BOQ)', l: 'Intermediate', d: 'Formulas, sheets, quantity takeoffs.' },
  { n: '06', t: 'WORD / DOCS', l: 'Beginner', d: 'Reporting & documentation basics.' },
];
document.getElementById('skillsGrid').innerHTML = skills.map(s => `
  <div class="skill">
    <span class="skill-num">${s.n}</span>
    <div class="skill-body">
      <div class="skill-row"><h4>${s.t}</h4><span>${s.l}</span></div>
      <p>${s.d}</p>
    </div>
  </div>`).join('');

// ===== Spec grid =====
const specs = [
  ['₹75,795','TOTAL COST'],['50×18 ft','DIMENSIONS'],['900 sq ft','COVERAGE'],['MS + GI','MATERIALS'],
  ['2.5 MT','STEEL WEIGHT'],['M20','CONCRETE GRADE'],['12 ft','COLUMN HEIGHT'],['6 m³','FOUNDATION'],
];
document.getElementById('specGrid').innerHTML = specs.map(([v,l]) =>
  `<div><p>${v}</p><p class="text-minimal muted">${l}</p></div>`).join('');

// ===== Experience =====
const exp = [
  { period: 'UPCOMING', title: 'Site Engineer Intern', org: 'Seeking Opportunities',
    desc: 'Aiming to contribute to infrastructure projects with focus on planning efficiency, cost estimation accuracy, and structural design principles.',
    tags: ['AutoCAD','Estimation','Site Management'] },
  { period: '2024 — 2025', title: 'College Parking Project', org: 'Final Year Project',
    desc: 'Led design and cost analysis of a covered parking infrastructure with focus on structural integrity, drainage, and cost efficiency. Produced detailed BOQ and drawings.',
    tags: ['Design','BOQ','Cost Analysis'] },
  { period: '2022 — 2024', title: 'Academic Projects & Coursework', org: 'Government Polytechnic, Chhapar',
    desc: 'Built foundations in structural design, estimation, and drafting through projects and laboratory work. Hands-on experience with design software and material testing.',
    tags: ['Drafting','Lab Testing','Material Science'] },
];
document.getElementById('expList').innerHTML = exp.map(i => `
  <div class="exp-item">
    <p class="text-minimal muted">${i.period}</p>
    <div>
      <h4>${i.title}</h4>
      <p class="text-minimal muted mb-4">${i.org}</p>
      <p class="muted">${i.desc}</p>
    </div>
    <div class="exp-tags">${i.tags.map(t=>`<span>${t}</span>`).join('')}</div>
  </div>`).join('');

// ===== Education =====
const edu = [
  { period: '2025 — PRESENT', title: 'B.Tech in Civil Engineering', org: 'BM Group of Institutions, Gurgaon',
    desc: 'Currently pursuing second year with focus on advanced structural analysis, environmental engineering, and sustainable construction.', score: null },
  { period: '2022 — 2025', title: 'Diploma in Civil Engineering', org: 'Government Polytechnic, Chhapar',
    desc: 'Focused on construction management, structural design, quantity surveying & cost estimation through hands-on project work.', score: '70.85%' },
  { period: '2022', title: '10th Grade — Secondary Education', org: 'R.M.B Maranpur',
    desc: 'Foundation in mathematics & sciences supporting analytical and structural reasoning.', score: '68%' },
];
document.getElementById('eduList').innerHTML = edu.map((i, idx) => `
  <div class="edu-item ${idx % 2 === 1 ? 'alt' : ''}">
    <div class="left">
      <p class="text-minimal muted mb-4">${i.period}</p>
      ${i.score ? `<p class="score">${i.score}</p>` : ''}
    </div>
    <div class="right">
      <h4>${i.title}</h4>
      <p class="text-minimal muted mb-4">${i.org}</p>
      <p class="muted">${i.desc}</p>
    </div>
  </div>`).join('');

// ===== Contact form =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const statusEl = document.getElementById('formStatus');
  const initialBtnText = submitBtn ? submitBtn.textContent.trim() : 'SEND MESSAGE';
  let isSubmitting = false;

  const setFormStatus = (message, type = 'neutral') => {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.classList.remove('is-success', 'is-error');
    if (type === 'success') statusEl.classList.add('is-success');
    if (type === 'error') statusEl.classList.add('is-error');
  };

  const setSubmitState = (submitting) => {
    if (!submitBtn) return;
    submitBtn.disabled = submitting;
    submitBtn.classList.toggle('is-loading', submitting);
    submitBtn.textContent = submitting ? 'SENDING...' : initialBtnText;
  };

  contactForm.addEventListener('input', () => {
    if (statusEl && statusEl.classList.contains('is-error')) {
      setFormStatus('');
    }
  });

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!submitBtn || isSubmitting) return;

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      setFormStatus('Please complete all required fields.', 'error');
      return;
    }

    const formData = new FormData(contactForm);
    formData.set('access_key', '1eff2824-2645-4d9f-bfe4-d07cb9bbe93d');
    formData.set('from_name', 'Omkar Kumar Sharma Portfolio');

    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name || !email || !message) {
      setFormStatus('Please fill in name, email and message.', 'error');
      return;
    }

    isSubmitting = true;
    setSubmitState(true);
    setFormStatus('Sending your message...');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && data.success) {
        setFormStatus('Success! Your message has been sent.', 'success');
        contactForm.reset();
      } else {
        setFormStatus(data.message || 'Unable to send your message right now.', 'error');
      }
    } catch (error) {
      setFormStatus('Something went wrong. Please try again.', 'error');
    } finally {
      isSubmitting = false;
      setSubmitState(false);
    }
  });
}
