const announcements = [
  { pill: 'Spotlight Day', title: 'Data Fluency Spotlight opens this week', desc: 'Earn hours through talks, activities, and quick challenges.' },
  { pill: 'New course', title: 'AI + Digital Savviness learning path added', desc: 'Build confidence using digital tools and AI-enabled workflows.' },
  { pill: 'Recognition', title: 'FutureSmarts badge wall is coming soon', desc: 'Complete learning moments and showcase your progress.' }
];
let announcementIndex = 0;
const slide = document.getElementById('announcementSlide');
function renderAnnouncement(){
  const item = announcements[announcementIndex];
  slide.innerHTML = `<span class="pill">${item.pill}</span><strong>${item.title}</strong><p>${item.desc}</p>`;
}
document.getElementById('nextAnnounce').addEventListener('click',()=>{announcementIndex=(announcementIndex+1)%announcements.length;renderAnnouncement();});
document.getElementById('prevAnnounce').addEventListener('click',()=>{announcementIndex=(announcementIndex-1+announcements.length)%announcements.length;renderAnnouncement();});

const hours = 8.5;
const percentage = Math.round((hours / 16) * 100);
document.getElementById('hoursCompleted').textContent = hours;
document.getElementById('percentageText').textContent = `${percentage}%`;
setTimeout(()=> document.getElementById('progressFill').style.width = `${percentage}%`, 350);

const capabilities = [
  { icon:'🤝', name:'Customer Experience', line:'Anticipating stakeholder needs.', example:"That's Customer Experience. That's FutureSmarts." },
  { icon:'📊', name:'Data Fluency', line:'Turning raw data into insights.', example:"That's Data Fluency. That's FutureSmarts." },
  { icon:'💻', name:'Digital Savviness', line:'Letting tech do the heavy lifting.', example:"That's Digital Savviness. That's FutureSmarts." },
  { icon:'🚀', name:'Driving Change', line:'Translating strategy into action.', example:"That's Driving Change. That's FutureSmarts." },
  { icon:'🔁', name:'E2E Process Management', line:'Making a process easier for the next person.', example:"That's E2E Process Management. That's FutureSmarts." },
  { icon:'🛡️', name:'NFR & Operational Resilience', line:'Flagging risks before they become issues.', example:"That's NFR Management & Operational Resilience. That's FutureSmarts." },
  { icon:'🧠', name:'Critical Thinking', line:'Checking assumptions before deciding.', example:"That's Critical Thinking. That's FutureSmarts." },
  { icon:'🌏', name:'Cultural Agility', line:'Working across time zones.', example:"That's Cultural Agility. That's FutureSmarts." },
  { icon:'💪', name:'Resilience', line:'Staying calm when timelines shift.', example:"That's Resilience. That's FutureSmarts." }
];
const capGrid = document.getElementById('capabilityGrid');
const preview = document.getElementById('capabilityPreview');
function renderCapabilities(){
  capGrid.innerHTML = capabilities.map((cap, index)=>`
    <button class="capability-card ${index===1?'active':''}" data-index="${index}">
      <span class="icon">${cap.icon}</span>
      <strong>${cap.name}</strong>
      <small>${cap.line}</small>
    </button>`).join('');
}
function renderPreview(index){
  const cap = capabilities[index];
  preview.innerHTML = `
    <div class="preview-icon">${cap.icon}</div>
    <p class="eyebrow">${cap.name}</p>
    <h3>${cap.line}</h3>
    <p>${cap.example}</p>
    <div class="temp-image"></div>
    <a class="button secondary" href="#events">See related events</a>`;
  document.querySelectorAll('.capability-card').forEach(btn => btn.classList.remove('active'));
  document.querySelector(`.capability-card[data-index="${index}"]`).classList.add('active');
}
renderCapabilities();
capGrid.addEventListener('click', event => {
  const card = event.target.closest('.capability-card');
  if(!card) return;
  renderPreview(Number(card.dataset.index));
});

const events = [
  { title:'Data Fluency Workshop', mode:'online', capability:'Data Fluency', hours:'+2 hrs', cta:'Register' },
  { title:'AI + Digital Savviness Session', mode:'onsite', capability:'Digital Savviness', hours:'+1.5 hrs', cta:'Register' },
  { title:'Critical Thinking Bite', mode:'online', capability:'Critical Thinking', hours:'+1 hr', cta:'Join' },
  { title:'Customer Experience Lab', mode:'onsite', capability:'Customer Experience', hours:'+2 hrs', cta:'Register' },
  { title:'Resilience Microlearning', mode:'online', capability:'Resilience', hours:'+0.5 hr', cta:'Open' },
  { title:'Process Improvement Clinic', mode:'onsite', capability:'E2E Process', hours:'+2 hrs', cta:'Register' }
];
const eventGrid = document.getElementById('eventGrid');
function renderEvents(filter='all'){
  const filtered = filter === 'all' ? events : events.filter(event => event.mode === filter);
  eventGrid.innerHTML = filtered.map(event => `
    <article class="event-card ${event.mode}">
      <span class="mode">${event.mode.toUpperCase()}</span>
      <h3>${event.title}</h3>
      <p>${event.capability}</p>
      <div class="hours">${event.hours}</div>
      <button class="button primary">${event.cta}</button>
    </article>`).join('');
}
renderEvents();
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(filter => filter.classList.remove('active'));
    button.classList.add('active');
    renderEvents(button.dataset.filter);
  });
});

const ambassadors = [
  { initials:'CE', name:'Capability Ambassador', area:'Customer Experience' },
  { initials:'DF', name:'Capability Ambassador', area:'Data Fluency' },
  { initials:'DS', name:'Capability Ambassador', area:'Digital Savviness' },
  { initials:'CT', name:'Capability Ambassador', area:'Critical Thinking' }
];
document.getElementById('ambassadorList').innerHTML = ambassadors.map(person => `
  <div class="ambassador">
    <div class="avatar">${person.initials}</div>
    <div><strong>${person.name}</strong><small>${person.area}</small></div>
    <div class="ambassador-actions"><a class="icon-button" href="#" aria-label="Chat">💬</a><a class="icon-button" href="mailto:futuresmartsPH@ing.com" aria-label="Email">✉️</a></div>
  </div>`).join('');

const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => link.addEventListener('click', () => {
  navLinks.forEach(item => item.classList.remove('active'));
  link.classList.add('active');
}));
