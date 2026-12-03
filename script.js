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
function setMusicState(isPlaying){
 musicToggle.textContent=isPlaying?"Ⅱ":"♫";
 musicToggle.classList.toggle("playing",isPlaying);
 musicToggle.setAttribute("aria-label",isPlaying?"Әуенді тоқтату":"Әуенді қосу");
 musicToggle.title=isPlaying?"Әуенді тоқтату":"Әуенді қосу";
}
musicToggle.addEventListener("click",async()=>{
 if(!music) return;
 if(music.paused){
  try{
   // play() is called directly from the user's tap so mobile browsers allow playback.
   await music.play();
   setMusicState(true);
  }catch(error){
   console.error("Music playback failed:",error);
   alert("Әуен қосылмады. GitHub-та sen-turaly.mp3 файлы index.html тұрған негізгі бумада бар екенін тексер.");
   setMusicState(false);
  }
 }else{
  music.pause();
  setMusicState(false);
 }
});
music.addEventListener("play",()=>setMusicState(true));
music.addEventListener("pause",()=>setMusicState(false));
music.addEventListener("ended",()=>{music.currentTime=0;setMusicState(false);});
music.addEventListener("error",()=>{
 console.error("Audio file could not be loaded:",music.currentSrc);
 setMusicState(false);
});
if(window.L&&$("loveMap")){
 const a=[43.2389,76.8897],k=[44.8488,65.4823],map=L.map("loveMap",{scrollWheelZoom:false});
 L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:'&copy; OpenStreetMap contributors',maxZoom:18}).addTo(map);
 map.fitBounds(L.latLngBounds(a,k).pad(.4));
 const icon=L.divIcon({className:"",html:'<span style="display:block;width:18px;height:18px;border:4px solid white;border-radius:50%;background:#e85d86;box-shadow:0 2px 10px #6b332b80"></span>',iconSize:[18,18],iconAnchor:[9,9]});
 L.marker(a,{icon}).addTo(map).bindPopup("<b>Алматы</b><br>Ербол");L.marker(k,{icon}).addTo(map).bindPopup("<b>Қызылорда</b><br>Жанель");
 L.polyline([a,k],{color:"#e85d86",weight:3,dashArray:"8 9"}).addTo(map);
}
const box=$("lightbox"),big=$("lightboxImage"),caption=$("lightboxCaption");
document.querySelectorAll(".gallery figure").forEach(fig=>fig.addEventListener("click",()=>{const img=fig.querySelector("img");big.src=img.src;big.alt=img.alt;caption.textContent=fig.querySelector("figcaption").textContent;box.classList.add("open");}));
function closeBox(){box.classList.remove("open");big.src="";}
$("closeLightbox").addEventListener("click",closeBox);box.addEventListener("click",e=>{if(e.target===box)closeBox();});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeBox();});
$("surpriseBtn").addEventListener("click",()=>{$("surpriseMessage").hidden=false;$("surpriseBtn").textContent="Саған әрдайым ♥";});


// Жұмсақ анимациялық жұлдыздар, жүрекшелер және қар ұлпалары
(function addAmbientEffects(){
 const layer=document.getElementById("ambientEffects");
 if(!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
 const symbols=[
  {char:"✦",kind:"star",tone:"#e6b75f"},
  {char:"✧",kind:"star",tone:"#f0c9a2"},
  {char:"♥",kind:"heart",tone:"#df8f91"},
  {char:"❄",kind:"snow",tone:"#b9d9e8"},
  {char:"❅",kind:"snow",tone:"#d8e9ef"}
 ];
 for(let i=0;i<24;i++){
  const item=symbols[i%symbols.length];
  const node=document.createElement("span");
  node.className="ambient-particle "+item.kind;
  node.textContent=item.char;
  node.style.setProperty("--x",(Math.random()*100)+"%");
  node.style.setProperty("--size",(12+Math.random()*13)+"px");
  node.style.setProperty("--tone",item.tone);
  node.style.setProperty("--duration",(15+Math.random()*16)+"s");
  node.style.setProperty("--delay",(-Math.random()*28)+"s");
  node.style.setProperty("--drift",(-45+Math.random()*90)+"px");
  layer.appendChild(node);
 }
})();
