/* Anniversary page data */
const initialState = {"photos":["images/photo-01.webp","images/photo-02.webp","images/photo-03.webp","images/photo-04.webp","images/photo-05.webp","images/photo-06.webp","images/photo-07.webp","images/photo-08.webp","images/photo-09.webp","images/photo-10.webp","images/photo-11.webp","images/photo-12.webp","images/photo-13.webp","images/photo-14.webp","images/photo-15.webp","images/photo-16.webp","images/photo-17.webp","images/photo-18.webp","images/photo-19.webp","images/photo-20.webp","images/photo-21.webp","images/photo-22.webp"],"poems":[{"t":"Poem 1","b":"Your poem goes here.\nEvery line break stays just as you type it."},{"t":"Poem 2","b":"Your poem goes here.\nEvery line break stays just as you type it."},{"t":"Poem 3","b":"Your poem goes here.\nEvery line break stays just as you type it."},{"t":"Poem 4","b":"Your poem goes here.\nEvery line break stays just as you type it."},{"t":"Poem 5","b":"Your poem goes here.\nEvery line break stays just as you type it."},{"t":"Poem 6","b":"Your poem goes here.\nEvery line break stays just as you type it."}]};

/* Page interactions */
var st=structuredClone(initialState),orig=JSON.stringify(st);
var shellEl=document.getElementById('shell');if(shellEl&&shellEl.content)document.body.insertBefore(shellEl.content.cloneNode(true),document.body.firstChild);
var box=document.getElementById('heart'),sh=document.getElementById('shelf'),dl=document.getElementById('dl'),ti=document.getElementById('ti'),bd=document.getElementById('bd');
var editing=false,tapped=-1,art=null,B=null,M=null,fi=null;

/* The heart: photos sit evenly along a heart curve. */
function draw(){try{
var P=st.photos,N=P.length||24,pts=[],L=[0],i,j=0,t,x,y;
box.querySelectorAll('.t').forEach(function(n){n.remove();});
for(i=0;i<=400;i++){t=i/400*2*Math.PI;x=16*Math.pow(Math.sin(t),3);y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);pts.push([x,y]);if(i)L.push(L[i-1]+Math.hypot(x-pts[i-1][0],y-pts[i-1][1]));}
var tot=L[400],s=Math.min(16,262/N);
for(i=0;i<N;i++){var d=i/N*tot;while(L[j+1]<d)j++;var p=pts[j],e=document.createElement('div');
e.className='t';
e.style.cssText='left:'+(50+p[0]*2.7)+'%;top:'+((0.384-p[1]*0.027)/0.92*100)+'%;width:'+s+'%;--r:'+(((i*7)%11-5)*1.4)+'deg;--m:'+(12+(i*13)%34)+';animation-delay:'+(i*40)+'ms';
if(P[i]){var im=new Image();im.loading='lazy';im.decoding='async';im.src=P[i];im.alt='';e.appendChild(im);e.className+=' has';e.tabIndex=0;e.setAttribute('role','button');e.setAttribute('aria-label','Enlarge photo '+(i+1));e.onkeydown=function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();this.click();}};}
e.onclick=(function(k){return function(){if(!editing){if(P[k])lbShow(k,this);return;}tapped=k<P.length?k:-1;fi.click();};})(i);
box.appendChild(e);}
setTimeout(function(){box.classList.add('still');},N*40+800);
}catch(err){}}
draw();

/* The folded papers. Clicking one plays the letter-opening animation, then the poem opens. */
var fx=document.getElementById('letterFx'),fxT=document.getElementById('fxTitle'),fxBusy=false;
function openPoem(p){ti.textContent=p.t;bd.textContent=p.b;dl.querySelector('.sheet').scrollTop=0;var show=function(){if(dl.showModal)dl.showModal();else dl.setAttribute('open','');};
if(fxBusy||!fx||matchMedia('(prefers-reduced-motion: reduce)').matches){show();return;}
fxBusy=true;fxT.textContent=p.t;fx.hidden=false;fx.classList.remove('go');void fx.offsetWidth;fx.classList.add('go');
setTimeout(function(){fx.hidden=true;fx.classList.remove('go');fxBusy=false;show();},1850);}
st.poems.forEach(function(p,i){
var b=document.createElement('button');b.className='fold';b.type='button';
b.style.setProperty('--r',((i%3)-1)*3+'deg');b.setAttribute('aria-label','Open '+p.t);
b.innerHTML='<span class="pp"></span><span class="lbl"></span>';b.lastChild.textContent=p.t;
b.onclick=function(){openPoem(p);};
sh.appendChild(b);});
dl.querySelector('.x').onclick=function(){if(dl.close)dl.close();else dl.removeAttribute('open');};
dl.addEventListener('click',function(e){if(e.target===dl&&dl.close)dl.close();});

/* Photo viewer: tap a heart photo to see it large. */
var lb=document.getElementById('lb'),lbi=document.getElementById('lbi'),cur=0,sx=0;
function shut(){if(lb.close)lb.close();else lb.removeAttribute('open');}
function lbShow(k,el){var P=st.photos,s=lbi.style;if(!P.length)return;cur=(k+P.length)%P.length;lbi.src=P[cur];s.animation='none';
if(el){var r=el.getBoundingClientRect();s.setProperty('--fx',(r.left+r.width/2-innerWidth/2)+'px');s.setProperty('--fy',(r.top+r.height/2-innerHeight/2)+'px');s.setProperty('--fs','.15');s.setProperty('--fr',el.style.getPropertyValue('--r')||'0deg');if(lb.showModal)lb.showModal();else lb.setAttribute('open','');}
else{s.setProperty('--fx','0px');s.setProperty('--fy','0px');s.setProperty('--fs','.94');s.setProperty('--fr','0deg');}
void lbi.offsetWidth;s.animation='';
lb.querySelectorAll('.ln').forEach(function(b){b.hidden=P.length<2;});}
lb.querySelector('.lx').onclick=shut;
lb.querySelector('.lp').onclick=function(){lbShow(cur-1);};
lb.querySelector('.nx').onclick=function(){lbShow(cur+1);};
lb.addEventListener('click',function(e){if(e.target===lb)shut();});
lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')lbShow(cur-1);if(e.key==='ArrowRight')lbShow(cur+1);});
lb.addEventListener('touchstart',function(e){sx=e.changedTouches[0].clientX;},{passive:true});
lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>60)lbShow(cur+(d<0?1:-1));},{passive:true});

/* Song player: autoplay on load. Browsers block autoplay with sound, so if that
   is rejected the song starts muted and the speaker icon shows "unmute". */
var song=document.getElementById('bgSong'),player=document.getElementById('player'),muteBtn=document.getElementById('muteBtn'),playerMain=document.getElementById('playerMain');
if(song&&player&&muteBtn){
function syncPlayer(){var m=song.muted||song.volume===0;player.classList.toggle('is-muted',m);player.classList.toggle('is-paused',song.paused);muteBtn.setAttribute('aria-label',m?'Unmute song':'Mute song');}
var attempt=song.play();if(attempt)attempt.catch(function(){song.muted=true;player.classList.add('needs-tap');var p2=song.play();if(p2)p2.catch(function(){});});
song.addEventListener('volumechange',syncPlayer);song.addEventListener('play',syncPlayer);song.addEventListener('pause',syncPlayer);syncPlayer();
muteBtn.onclick=function(ev){ev.stopPropagation();player.classList.remove('needs-tap');song.muted=!song.muted;if(song.paused)song.play().catch(function(){});syncPlayer();};
playerMain.onclick=function(){player.classList.remove('needs-tap');if(song.paused)song.play().catch(function(){});else song.pause();};
}

/* Random love GIFs: shuffle which GIF sits in which edge spot, with a random tilt, each load. */
var gifSlots=document.querySelectorAll('.gif-note');
if(gifSlots.length){
var gifFiles=['love-01.gif','love-03.gif','love-04.gif','love-06.gif','love-07.gif','love-08.gif','love-09.gif'];/* 7 unique files for 7 edge slots; love-02 & love-05 are the section stickers, so nothing repeats */
for(var gi=gifFiles.length-1;gi>0;gi--){var gj=Math.floor(Math.random()*(gi+1)),gt=gifFiles[gi];gifFiles[gi]=gifFiles[gj];gifFiles[gj]=gt;}
gifSlots.forEach(function(g,k){g.src='images/gifs/'+gifFiles[k%gifFiles.length];g.style.setProperty('--rot',((Math.random()*14-7).toFixed(1))+'deg');g.style.animationDelay=(-Math.random()*4).toFixed(1)+'s';});
}

/* Dating timer under the hero title (counts up every second). Edit START_DATE to change the start date. */
var START_DATE=new Date(2026,1,20);/* 20 February 2026 */
var dc=document.getElementById('dayCounter');
function tickCounter(){if(!dc)return;var diff=Math.max(0,Date.now()-START_DATE.getTime());var days=Math.floor(diff/864e5);var yrs=Math.floor(days/365),rem=days%365;var secs=Math.floor(diff/1e3)%60,mins=Math.floor(diff/6e4)%60,hrs=Math.floor(diff/36e5)%24;var pad=function(n){return(n<10?"0":"")+n;};dc.textContent=(yrs>0?("♥ "+yrs+(yrs>1?" years":" year")+", "+rem+(rem===1?" day":" days")):("♥ "+days+(days===1?" day":" days")+" of you"))+", "+pad(hrs)+":"+pad(mins)+":"+pad(secs);}
tickCounter();setInterval(tickCounter,1000);
