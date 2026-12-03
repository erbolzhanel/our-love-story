// Күнтізбелік ай, күн, сағат, минут және секунд есептегіші
const startDate = new Date(2026, 9, 3, 0, 0, 0); // 03.10.2026, жергілікті уақыт

function addMonths(date, months) {
  const d = new Date(date);
  const day = d.getDate();
  d.setDate(1);
  d.setMonth(d.getMonth() + months);
  const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  d.setDate(Math.min(day, lastDay));
  return d;
}
function updateCounter() {
  const now = new Date();
  if (now < startDate) {
    ['months','days','hours','minutes','seconds'].forEach(id => document.getElementById(id).textContent = '00');
    return;
  }
  let months = (now.getFullYear() - startDate.getFullYear()) * 12 + now.getMonth() - startDate.getMonth();
  let anchor = addMonths(startDate, months);
  if (anchor > now) { months--; anchor = addMonths(startDate, months); }
  let rest = Math.floor((now - anchor) / 1000);
  const days = Math.floor(rest / 86400); rest %= 86400;
  const hours = Math.floor(rest / 3600); rest %= 3600;
  const minutes = Math.floor(rest / 60);
  const seconds = rest % 60;
  const values = {months, days, hours, minutes, seconds};
  Object.entries(values).forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(2, '0');
  });
}
updateCounter();
setInterval(updateCounter, 1000);

// Галереяны басқанда толық экранда ашу
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
document.querySelectorAll('.gallery figure').forEach(figure => {
  figure.addEventListener('click', () => {
    const img = figure.querySelector('img');
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = figure.querySelector('figcaption').textContent;
    lightbox.classList.add('open');
  });
});
function closeLightbox(){ lightbox.classList.remove('open'); lightboxImage.src = ''; }
document.getElementById('closeLightbox').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if(e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeLightbox(); });

// Шағын тосынсый
document.getElementById('surpriseBtn').addEventListener('click', () => {
  document.getElementById('surpriseMessage').hidden = false;
  document.getElementById('surpriseBtn').textContent = 'Тосынсый ашылды ♥';
});
