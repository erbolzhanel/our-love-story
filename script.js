const $ = id => document.getElementById(id);
const startDate = new Date(2026, 9, 3, 0, 0, 0);
const pad = n => String(n).padStart(2, "0");
function updateCounter(){
 const now=new Date();
 if(now<startDate){["months","days","hours","minutes","seconds"].forEach(id=>$(id).textContent="00");return;}
 let months=(now.getFullYear()-startDate.getFullYear())*12+now.getMonth()-startDate.getMonth();
 let anchor=new Date(startDate);anchor.setMonth(anchor.getMonth()+months);
 if(anchor>now){months--;anchor=new Date(startDate);anchor.setMonth(anchor.getMonth()+months);}
 let rest=now-anchor,days=Math.floor(rest/86400000);rest%=86400000;
 const hours=Math.floor(rest/3600000);rest%=3600000;
 const minutes=Math.floor(rest/60000),seconds=Math.floor(rest%60000/1000);
 $("months").textContent=pad(months);$("days").textContent=pad(days);$("hours").textContent=pad(hours);$("minutes").textContent=pad(minutes);$("seconds").textContent=pad(seconds);
}
updateCounter();setInterval(updateCounter,1000);
const music=$("loveMusic"),musicToggle=$("musicToggle");
musicToggle.addEventListener("click",async()=>{if(music.paused){try{await music.play();musicToggle.textContent="Ⅱ";musicToggle.classList.add("playing");}catch(e){alert("Әуен ашылмады. sen-turaly.mp3 файлы негізгі бумада тұрғанын тексер.");}}else{music.pause();musicToggle.textContent="♫";musicToggle.classList.remove("playing");}});
music.addEventListener("ended",()=>{musicToggle.textContent="♫";musicToggle.classList.remove("playing");});
if(window.L&&$("loveMap")){
 const a=[43.2389,76.8897],k=[44.8488,65.4823],map=L.map("loveMap",{scrollWheelZoom:false});
 L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:'&copy; OpenStreetMap contributors',maxZoom:18}).addTo(map);
 map.fitBounds(L.latLngBounds(a,k).pad(.4));
 const icon=L.divIcon({className:"",html:'<span style="display:block;width:18px;height:18px;border:4px solid white;border-radius:50%;background:#e85d86;box-shadow:0 2px 10px #6b332b80"></span>',iconSize:[18,18],iconAnchor:[9,9]});
 L.marker(a,{icon}).addTo(map).bindPopup("<b>Алматы</b><br>Ербол");L.marker(k,{icon}).addTo(map).bindPopup("<b>Қызылорда</b><br>Жанель");
 L.polyline([a,k],{color:"#d8b36a",weight:3,dashArray:"5 10",opacity:.95}).addTo(map);
 const movingStar=L.marker(a,{icon:L.divIcon({className:"route-star",html:'<span>✦</span>',iconSize:[22,22],iconAnchor:[11,11]})}).addTo(map);
 let step=0;setInterval(()=>{step=(step+1)%101;movingStar.setLatLng([a[0]+(k[0]-a[0])*step/100,a[1]+(k[1]-a[1])*step/100]);},90);
}
const box=$("lightbox"),big=$("lightboxImage"),caption=$("lightboxCaption");
document.querySelectorAll(".gallery figure").forEach(fig=>fig.addEventListener("click",()=>{const img=fig.querySelector("img");big.src=img.src;big.alt=img.alt;caption.textContent=fig.querySelector("figcaption").textContent;box.classList.add("open");}));
function closeBox(){box.classList.remove("open");big.src="";}
$("closeLightbox").addEventListener("click",closeBox);box.addEventListener("click",e=>{if(e.target===box)closeBox();});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeBox();});
$("surpriseBtn").addEventListener("click",()=>{$("surpriseMessage").hidden=false;$("surpriseBtn").textContent="Саған әрдайым ♥";});


// Subtle decorative illustrations (not emoji characters).
(function addAmbientDecor(){
 const layer=document.querySelector(".ambient-effects");
 if(!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
 const shapes=[
  {glyph:"♥",color:"#e8a0ad",size:17},
  {glyph:"✧",color:"#e5bd70",size:22},
  {glyph:"❄",color:"#eadccf",size:17},
  {glyph:"❋",color:"#e6a7b4",size:19},
  {glyph:"♫",color:"#d8b36a",size:18},
  {glyph:"✦",color:"#f2d9a0",size:16},
  {glyph:"❧",color:"#b9c99c",size:24}
 ];
 for(let i=0;i<23;i++){
  const shape=shapes[i%shapes.length],el=document.createElement("span");
  el.className="ambient-particle";el.textContent=shape.glyph;
  el.style.setProperty("--x",(Math.random()*100)+"%");
  el.style.setProperty("--duration",(16+Math.random()*18)+"s");
  el.style.setProperty("--delay",(-Math.random()*30)+"s");
  el.style.setProperty("--drift",(-45+Math.random()*90)+"px");
  el.style.setProperty("--opacity",(0.22+Math.random()*.32).toFixed(2));
  el.style.setProperty("--particle",shape.color);
  el.style.fontSize=shape.size+"px";
  layer.appendChild(el);
 }
})();

music.addEventListener("pause",()=>{musicToggle.textContent="♫";musicToggle.classList.remove("playing");});
music.addEventListener("play",()=>{musicToggle.textContent="Ⅱ";musicToggle.classList.add("playing");});
