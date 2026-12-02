// Күндерді жергілікті уақытпен есептеу
function daysSince(year, month, day) {
  const start = new Date(year, month - 1, day);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.floor((today - start) / 86400000));
}

document.getElementById('daysKnown').textContent = daysSince(2026, 8, 26);
document.getElementById('daysTogether').textContent = daysSince(2026, 10, 3);

const container = document.querySelector('.floating-hearts');
function makeHeart(){
  const heart=document.createElement('span');
  heart.className='heart';
  heart.textContent=Math.random()>.5?'♥':'♡';
  heart.style.left=Math.random()*100+'%';
  heart.style.fontSize=(12+Math.random()*18)+'px';
  heart.style.animationDuration=(8+Math.random()*7)+'s';
  container.appendChild(heart);
  setTimeout(()=>heart.remove(),16000);
}
setInterval(makeHeart,850);
