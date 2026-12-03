*{box-sizing:border-box}
:root{--bg:#1b1110;--panel:#281a17;--cream:#f4e9dc;--muted:#c3aa98;--gold:#d4ad7a;--rose:#d99b9d}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--cream);font-family:"DM Sans",sans-serif;font-weight:300}
a{color:inherit;text-decoration:none}
.top-nav{height:68px;position:absolute;z-index:5;top:0;left:0;width:100%;display:flex;align-items:center;justify-content:space-between;padding:0 6vw;border-bottom:1px solid #ffffff20}
.brand{font-family:"Playfair Display",serif;font-size:23px;letter-spacing:2px}
.brand span{color:var(--rose)}
.nav-links{display:flex;gap:25px;font-size:12px;color:#f2e5d9}
.nav-links a{opacity:.85}
.nav-links a:hover{color:var(--gold)}
.hero{min-height:100svh;position:relative;display:grid;place-items:center;text-align:center;overflow:hidden;padding:100px 20px 70px}
.hero-photo{position:absolute;inset:0;background:url("images/cover.jpg") center 42%/cover no-repeat;transform:scale(1.02)}
.hero-overlay{position:absolute;inset:0;background:linear-gradient(180deg,#120b0ac0 0%,#120b0a45 36%,#120b0a9c 78%,var(--bg) 100%)}
.hero-copy{position:relative;z-index:1;max-width:760px}
.eyebrow{font-size:10px;letter-spacing:.24em;color:var(--gold);font-weight:600}
h1,h2,h3,.clock-unit strong{font-family:"Playfair Display",serif;font-weight:400}
h1{font-size:clamp(48px,10vw,100px);line-height:1.02;margin:28px 0 18px}
h1 em,h2 em{color:var(--gold);font-weight:400}
.hero-sub{font-size:15px;letter-spacing:.04em;color:#f0e4d9;margin:0 0 34px}
.pill,.surprise-btn{display:inline-block;border:1px solid #d4ad7a99;border-radius:40px;padding:14px 23px;font-size:12px;letter-spacing:.04em;background:#1b111066;color:var(--cream);cursor:pointer;transition:.25s}
.pill:hover,.surprise-btn:hover{background:var(--gold);color:#211613}
.pill span{margin-left:12px}
.hero-bottom{position:absolute;bottom:34px;z-index:1;font-size:9px;letter-spacing:.3em;color:#ead8c7}
.hero-bottom span{color:var(--rose);padding:0 12px}
.section{padding:100px 22px;text-align:center;max-width:1000px;margin:auto}
h2{font-size:clamp(37px,7vw,62px);line-height:1.12;margin:16px 0 20px}
.section-lead{color:var(--muted);font-size:14px;line-height:1.8;max-width:560px;margin:0 auto 42px}
.time-card{max-width:760px;margin:0 auto;background:linear-gradient(145deg,#34231e,#211614);border:1px solid #d4ad7a45;border-radius:18px;padding:30px 20px;box-shadow:0 22px 60px #0004}
.time-heading,.distance-note{font-size:9px;letter-spacing:.22em;color:var(--gold)}
.clock-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:28px 0 18px}
.clock-unit{border-right:1px solid #ffffff20;display:flex;flex-direction:column;gap:8px}
.clock-unit:last-child{border:0}
.clock-unit strong{font-size:clamp(29px,6vw,52px);font-variant-numeric:tabular-nums;color:#f3dfc8;text-shadow:0 2px 18px #d4ad7a35}
.clock-unit span{font-size:9px;letter-spacing:.16em;color:var(--muted)}
.since{font-size:11px;color:var(--muted);margin:0}
.milestones{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:30px auto 0;max-width:760px}
.milestones article{padding:24px;border:1px solid #ffffff20;border-radius:14px;background:#ffffff06}
.milestones article span{font-size:10px;color:var(--gold);letter-spacing:.15em}
.milestones h3{font-size:21px;margin:12px 0 6px}
.milestones p{font-size:12px;color:var(--muted);margin:0}
.distance{max-width:none;background:linear-gradient(180deg,#211614,#2b1c18,#1b1110)}
.route-card{max-width:720px;margin:42px auto 0;padding:38px 25px;border:1px solid #d4ad7a55;border-radius:20px;background:radial-gradient(ellipse at center,#3b2922,#211614 70%)}
.city-row{display:flex;align-items:center;justify-content:space-between;gap:15px}
.city-row>div:not(.route-line){display:flex;flex-direction:column;gap:7px;min-width:90px}
.pin{color:var(--rose);font-size:18px}
.city-row b{font-family:"Playfair Display",serif;font-size:21px;font-weight:400}
.city-row small{color:var(--muted);font-size:11px}
.route-line{height:1px;background:linear-gradient(90deg,var(--gold),var(--rose));flex:1;position:relative}
.route-heart{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#30201c;color:var(--rose);padding:0 12px;font-size:24px;animation:pulse 1.5s infinite}
@keyframes pulse{50%{transform:translate(-50%,-50%) scale(1.25)}}
.route-caption{font-family:"Playfair Display",serif;font-size:19px;line-height:1.6;margin:42px 0 30px;color:#f0dfcf}
.distance-value{font-family:"Playfair Display",serif;font-size:52px;color:var(--gold);margin-top:8px}
.distance-value small{font-size:17px}
.distance-foot{font-size:10px;color:var(--muted)}
.gallery-section{max-width:1100px}
.gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;text-align:left}
.gallery figure{margin:0;position:relative;overflow:hidden;border-radius:13px;background:#2a1c18;min-height:220px;cursor:pointer}
.gallery figure.wide{grid-column:span 2}
.gallery img{width:100%;height:100%;min-height:250px;max-height:460px;object-fit:cover;display:block;transition:transform .5s}
.gallery figure.wide img{max-height:520px}
.gallery figure:hover img{transform:scale(1.035)}
.gallery figcaption{position:absolute;bottom:0;left:0;right:0;padding:35px 18px 16px;background:linear-gradient(transparent,#100a09c9);font-family:"Playfair Display",serif;font-size:18px}
.letter-section{padding-bottom:115px}
.letter-card{max-width:650px;margin:35px auto 25px;padding:42px 35px;background:#f0e3d3;color:#3a2820;border-radius:5px;box-shadow:0 20px 55px #0004;transform:rotate(-.5deg)}
.envelope{font-size:30px;color:#a65c5c}
.letter-card p{font-family:"Playfair Display",serif;font-size:19px;line-height:1.9}
.sign{text-align:right;font-family:"Playfair Display",serif;font-style:italic;color:#80594a}
.surprise-message{font-family:"Playfair Display",serif;color:var(--gold);font-size:21px;margin-top:25px;animation:fadeIn .7s}
@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
footer{text-align:center;padding:27px 15px;border-top:1px solid #ffffff18;color:#bda797;font-size:9px;letter-spacing:.2em}
footer span{color:var(--rose);padding:0 7px}
.lightbox{position:fixed;inset:0;background:#090605f2;z-index:20;display:none;align-items:center;justify-content:center;flex-direction:column;padding:55px 18px 25px}
.lightbox.open{display:flex}
.lightbox img{max-width:min(92vw,850px);max-height:78vh;object-fit:contain;border-radius:8px}
.lightbox p{color:var(--cream);font-family:"Playfair Display",serif}
.close-lightbox{position:absolute;right:22px;top:12px;border:0;background:none;color:white;font-size:40px;cursor:pointer}
@media(max-width:650px){
.top-nav{height:58px;padding:0 18px}
.nav-links{gap:11px;font-size:9px}
.brand{font-size:19px}
.hero{min-height:92svh}
.hero-photo{background-position:51% center}
.section{padding:75px 17px}
.clock-grid{gap:3px}
.clock-unit strong{font-size:29px}
.clock-unit span{font-size:7px;letter-spacing:.08em}
.time-card{padding:25px 10px}
.milestones{grid-template-columns:1fr}
.route-card{padding:30px 14px}
.city-row b{font-size:17px}
.route-caption{font-size:17px}
.gallery{gap:9px}
.gallery figure{min-height:160px}
.gallery img{min-height:180px}
.gallery figure.wide img{max-height:350px}
.letter-card{padding:30px 22px}
.letter-card p{font-size:17px}
}
@media(prefers-reduced-motion:reduce){
*,*:before,*:after{scroll-behavior:auto!important;animation:none!important;transition:none!important}
}const music = document.getElementById("loveMusic");
const musicToggle = document.getElementById("musicToggle");

if (music && musicToggle) {
  musicToggle.addEventListener("click", () => {
    if (music.paused) {
      music.play();
      musicToggle.textContent = "Ⅱ";
    } else {
      music.pause();
      musicToggle.textContent = "▶";
    }
  });

  music.addEventListener("ended", () => {
    musicToggle.textContent = "▶";
  });
}