// ---- Charge rail: fills based on scroll progress ----
const fill = document.getElementById('chargeFill');
const pct  = document.getElementById('chargePct');

function updateCharge(){
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
  if (fill) fill.style.height = progress + '%';
  if (pct) pct.textContent = Math.round(progress) + '%';
}
window.addEventListener('scroll', updateCharge, { passive:true });
updateCharge();

// ---- Station dots light up + reveal animations via IntersectionObserver ----
const sectionIds = ['hero','about','education','experience'];
const stations = document.querySelectorAll('.station');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = entry.target.id;
    const station = document.querySelector('.station[data-for="' + id + '"]');
    if (entry.isIntersecting && station) {
      stations.forEach(s => s.classList.remove('lit'));
      station.classList.add('lit');
    }
  });
}, { threshold: 0.4 });

sectionIds.forEach(id => {
  const el = document.getElementById(id);
  if (el) sectionObserver.observe(el);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
