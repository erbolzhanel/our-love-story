const startDate = new Date(2026, 9, 3); // 03.10.2026
const today = new Date();
const days = Math.max(0, Math.floor((new Date(today.getFullYear(), today.getMonth(), today.getDate()) - startDate) / 86400000));
document.getElementById('daysTogether').textContent = days;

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
