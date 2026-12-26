/* Fun layer for the Ankit & Priyanka invite. No libraries. */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var buzz=function(n){try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
var rnd=function(a,b){return a+Math.random()*(b-a)},pick=function(a){return a[Math.random()*a.length|0]};

/* ---------- particle engine ---------- */
var cv=$('#fx'),c=cv.getContext('2d'),W,H,D,P=[],running=false,last=0;
function size(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D}
size();addEventListener('resize',size);
function sprite(s,f){var k=document.createElement('canvas');k.width=k.height=s;f(k.getContext('2d'),s/2);return k}
function marigold(a,b){return sprite(64,function(g,m){for(var r=0;r<3;r++){var R=[24,17,9][r],n=[12,10,6][r];g.fillStyle=[a,b,a][r];for(var i=0;i<n;i++){var t=i/n*6.283+r*.3;g.beginPath();g.arc(m+Math.cos(t)*R*.72,m+Math.sin(t)*R*.72,R*.42,0,7);g.fill()}}})}
function petal(a,b){return sprite(64,function(g,m){var q=g.createLinearGradient(0,8,0,56);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.beginPath();g.moveTo(m,6);g.bezierCurveTo(m+30,18,m+20,54,m,58);g.bezierCurveTo(m-20,54,m-30,18,m,6);g.fill()})}
var SP={flowers:[marigold('#F28C1B','#FFB52E'),marigold('#FFC933','#F59B12')],rose:[petal('#F0506A','#A8142F'),petal('#FF9DB0','#D9405F')],leaf:[petal('#7CCB6B','#2F7D3B'),marigold('#FFC933','#F59B12')],
 powder:['255,196,20','245,150,10','255,222,90'].map(function(k){return sprite(128,function(g,m){var q=g.createRadialGradient(m,m,0,m,m,m);q.addColorStop(0,'rgba('+k+',.85)');q.addColorStop(.5,'rgba('+k+',.4)');q.addColorStop(1,'rgba('+k+',0)');g.fillStyle=q;g.fillRect(0,0,128,128)})})};
function add(o){if(P.length>900)P.splice(0,P.length-900);P.push(o);if(!running){running=true;last=performance.now();requestAnimationFrame(loop)}}
function loop(t){
 var dt=Math.min((t-last)/16.7,3);last=t;c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
 for(var i=P.length-1;i>=0;i--){var p=P[i];p.t+=dt;
  if(p.k==='rocket'){p.y+=p.vy*dt;p.vy+=.11*dt;c.fillStyle='#FFE9B0';c.beginPath();c.arc(p.x,p.y,2.4,0,7);c.fill();if(p.vy>-1.2){P.splice(i,1);boom(p.x,p.y)}continue}
  if(p.k==='name'){if(p.t<0)continue;var e=Math.min(p.t/62,1);e=1-Math.pow(1-e,3);
   if(p.t<p.hold){p.x=p.sx+(p.tx-p.sx)*e;p.y=p.sy+(p.ty-p.sy)*e}else{p.vy+=.05*dt;p.y+=p.vy*dt;p.x+=p.vx*dt;p.a-=.013*dt}
   if(p.a<=0){P.splice(i,1);continue}c.globalAlpha=p.a*(.72+.28*Math.sin(p.t*.22+p.ph));c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,p.s,0,7);c.fill();c.globalAlpha=1;continue}
  p.vx*=Math.pow(p.dr,dt);p.vy=p.vy*Math.pow(p.dr,dt)+p.g*dt;var ox=p.x,oy=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;
  if(p.t>p.life||p.y>H+40){P.splice(i,1);continue}
  var f=Math.min(1,(p.life-p.t)/(p.life*.35));c.globalAlpha=Math.max(0,f);
  if(p.k==='spark'){c.strokeStyle=p.c;c.lineWidth=p.s;c.beginPath();c.moveTo(ox-p.vx*2,oy-p.vy*2);c.lineTo(p.x,p.y);c.stroke()}
  else if(p.k==='note'){c.fillStyle=p.c;c.font='700 '+p.s+'px Georgia,serif';c.fillText(p.ch,p.x+Math.sin(p.t*.08)*12,p.y)}
  else if(p.k==='powder'){var z=p.s*(1+p.t*.035);c.drawImage(p.i,p.x-z/2,p.y-z/2,z,z)}
  else{p.r+=p.vr*dt;c.save();c.translate(p.x+Math.sin(p.t*.045+p.ph)*9,p.y);c.rotate(p.r);c.scale(1,.35+.65*Math.abs(Math.cos(p.t*.06+p.ph)));
   if(p.k==='conf'){c.fillStyle=p.c;c.fillRect(-p.s/2,-p.s/4,p.s,p.s/2)}else c.drawImage(p.i,-p.s/2,-p.s/2,p.s,p.s);c.restore()}
  c.globalAlpha=1}
 if(P.length)requestAnimationFrame(loop);else{running=false;c.clearRect(0,0,W,H)}
}
function burst(x,y,n,set,pow){n=calm?Math.min(n,8):n;for(var i=0;i<n;i++){var a=rnd(0,6.283),v=rnd(.3,1)*(pow||7);add({k:'p',i:pick(set),x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,g:.09,dr:.965,s:rnd(12,25),r:rnd(0,6),vr:rnd(-.1,.1),ph:rnd(0,6),t:0,life:rnd(110,200)})}}
function rain(n,set){n=calm?Math.min(n,10):n;for(var i=0;i<n;i++)add({k:'p',i:pick(set),x:rnd(0,W),y:rnd(-H*.9,-20),vx:rnd(-.6,.6),vy:rnd(1.5,3.6),g:.012,dr:.998,s:rnd(14,30),r:rnd(0,6),vr:rnd(-.05,.05),ph:rnd(0,6),t:0,life:620})}
var GOLD=['#FFE08A','#E9B94C','#FFF3C9','#D9405F','#F28C1B'];
function cannon(x,dir){for(var i=0;i<(calm?6:50);i++)add({k:'conf',x:x,y:H,vx:dir*rnd(1.5,9.5),vy:rnd(-21,-9),g:.21,dr:.982,s:rnd(7,14),c:pick(GOLD),r:rnd(0,6),vr:rnd(-.25,.25),ph:rnd(0,6),t:0,life:240})}
function boom(x,y){var n=calm?14:54,col=pick(['#FFD35A','#FF6B81','#7FE3FF','#C79BFF','#8CF0A4','#FFB347']);for(var i=0;i<n;i++){var a=i/n*6.283,v=rnd(2.6,6.2);add({k:'spark',x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.045,dr:.972,s:2.1,c:Math.random()<.25?'#FFF7DC':col,t:0,life:rnd(50,85)})}tone(rnd(60,80),.35,.16)}
function rocket(){add({k:'rocket',x:rnd(W*.12,W*.88),y:H,vy:-Math.sqrt(2*.11*H*rnd(.5,.86)),t:0})}
function spell(delay){
 var k=document.createElement('canvas'),fs=Math.min(W*.2,110);k.width=W;k.height=fs*3.5;var g=k.getContext('2d');g.textAlign='center';g.fillStyle='#fff';
 g.font='600 '+fs+'px "Playfair Display",Georgia,serif';g.fillText('Ankit',W/2,fs);g.fillText('Priyanka',W/2,fs*3.05);g.font=fs*.72+'px Georgia,serif';g.fillStyle='#f00';g.fillText('\u2665\uFE0E',W/2,fs*1.88);
 var d=g.getImageData(0,0,k.width,k.height).data,pts=[],st=Math.max(4,Math.round(fs/17));
 for(var y=0;y<k.height;y+=st)for(var x=0;x<k.width;x+=st){var q=(y*k.width+x)*4;if(d[q+3]>120)pts.push([x,y,d[q+1]<120])}
 while(pts.length>820)pts.splice(Math.random()*pts.length|0,1);
 var top=H*.4-k.height/2;pts.forEach(function(p){add({k:'name',sx:W/2,sy:H*.42,x:W/2,y:H*.42,tx:p[0],ty:p[1]+top,vx:rnd(-.6,.6),vy:rnd(-.3,.5),c:p[2]?'#FF5C7A':pick(['#FFE08A','#FFF3C9','#FFC94D']),s:st*.4,a:1,ph:rnd(0,6),t:-delay,hold:300+rnd(0,40)})})
}

/* ---------- sound (dhol, bells) ---------- */
var AC;function ac(){if(!AC){var A=window.AudioContext||window.webkitAudioContext;if(A)AC=new A()}if(AC&&AC.state==='suspended')AC.resume();return AC}
function quiet(){return typeof weddingAudio!=='undefined'&&weddingAudio.muted}
function tone(f,d,v,type,to){if(quiet()||!ac())return;var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d*.6);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}
function slap(v){if(quiet()||!ac())return;var n=AC.sampleRate*.07,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(var i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);var s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();f.type='bandpass';f.frequency.value=1900;g.gain.value=v;s.buffer=b;s.connect(f).connect(g).connect(AC.destination);s.start()}
function bell(i){tone([523,587,659,784,880,988,1047][i],1.3,.16);tone([523,587,659,784,880,988,1047][i]*2.01,.8,.05)}
function say(el,t){el.textContent=t;el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}

/* ---------- doors ---------- */
var doors=$('#doors');
doors.addEventListener('click',function(){
 if(doors.classList.contains('open'))return;ac();try{startMusic()}catch(e){}
 doors.classList.add('open');buzz([30,40,80]);tone(90,.7,.4,'sine',45);slap(.4);
 document.body.classList.remove('closed');
 setTimeout(function(){burst(W/2,H/2,70,SP.flowers.concat(SP.rose),15);rain(60,SP.flowers.concat(SP.rose))},450);
 setTimeout(function(){doors.remove();var b=$('.g-btn');b&&b.focus({preventScroll:true})},2300);
});
var inMain=false,enter0=window.enterSite;
window.enterSite=function(){if(inMain)return;inMain=true;enter0();cannon(0,1);cannon(W,-1);buzz(40);
 setTimeout(function(){setupScratch();rain(30,SP.flowers);ambient()},2050)};

/* ---------- scroll button ---------- */
$('button.scroll-cue').addEventListener('click',function(){$('#s-cd').scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})});
var prog=$('#prog');addEventListener('scroll',function(){var h=document.documentElement.scrollHeight-innerHeight;prog.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')'},{passive:true});

/* ---------- soft falling petals, themed per section ---------- */
function here(){var m=innerHeight/2,a=null;['s-haldi','s-mehndi','s-wedding'].forEach(function(id){var r=document.getElementById(id).getBoundingClientRect();if(r.top<m&&r.bottom>m)a=id});return a}
function theme(){return {'s-haldi':SP.flowers,'s-mehndi':SP.leaf,'s-wedding':SP.rose}[here()]||SP.flowers.concat(SP.rose)}
function ambient(){if(calm)return;setInterval(function(){if(document.hidden||P.length>60)return;add({k:'p',i:pick(theme()),x:rnd(0,W),y:-20,vx:rnd(-.4,.4),vy:rnd(1,1.9),g:.004,dr:1,s:rnd(11,20),r:rnd(0,6),vr:rnd(-.03,.03),ph:rnd(0,6),t:0,life:900})},900)}
$('#main').addEventListener('click',function(e){if(e.target.closest('button,a,canvas,.arch-frame'))return;burst(e.clientX,e.clientY,12,theme(),5)});

/* ---------- scratch card ---------- */
function setupScratch(){
 var box=$('.scratch'),k=$('canvas',box),g=k.getContext('2d'),r=box.getBoundingClientRect(),w=k.width=r.width*2,h=k.height=r.height*2,done=false,down=false,lp=null,moves=0;
 var q=g.createLinearGradient(0,0,w,h);['#B98526','#F7DE8F','#D9A640','#FFF0B8','#C08A2A'].forEach(function(x,i){q.addColorStop(i/4,x)});g.fillStyle=q;g.fillRect(0,0,w,h);
 for(var i=0;i<500;i++){g.fillStyle='rgba(255,255,255,'+rnd(.05,.4)+')';g.fillRect(rnd(0,w),rnd(0,h),2.5,2.5)}
 g.fillStyle='#6A0F18';g.textAlign='center';g.font='italic 600 46px "Cormorant Garamond",Georgia,serif';g.fillText('Scratch here',w/2,h/2-6);g.font='italic 500 36px "Cormorant Garamond",Georgia,serif';g.fillText('to reveal the big day',w/2,h/2+40);
 g.globalCompositeOperation='destination-out';g.lineCap='round';g.lineWidth=62;
 function pt(e){var b=k.getBoundingClientRect();return[(e.clientX-b.left)*w/b.width,(e.clientY-b.top)*h/b.height]}
 function finish(){if(done)return;done=true;k.classList.add('done');$('.sreveal').hidden=true;var b=box.getBoundingClientRect();cannon(0,1);cannon(W,-1);burst(b.left+b.width/2,b.top+b.height/2,36,SP.flowers,10);buzz([40,40,90]);[0,2,4,6].forEach(function(n,i){setTimeout(function(){bell(n)},i*110)})}
 k.addEventListener('pointerdown',function(e){down=true;lp=pt(e);try{k.setPointerCapture(e.pointerId)}catch(x){}g.beginPath();g.arc(lp[0],lp[1],31,0,7);g.fill()});
 k.addEventListener('pointermove',function(e){if(!down)return;var p=pt(e);g.beginPath();g.moveTo(lp[0],lp[1]);g.lineTo(p[0],p[1]);g.stroke();lp=p;
  if(++moves%3===0)add({k:'conf',x:e.clientX,y:e.clientY,vx:rnd(-2,2),vy:rnd(-3,0),g:.2,dr:.98,s:rnd(4,8),c:pick(GOLD),r:0,vr:.2,ph:0,t:0,life:50});
  if(moves%8===0){var d=g.getImageData(0,0,w,h).data,n=0,m=0;for(var i=3;i<d.length;i+=160){m++;if(d[i]<60)n++}if(n/m>.45)finish()}});
 ['pointerup','pointercancel'].forEach(function(n){k.addEventListener(n,function(){down=false})});
 $('.sreveal').addEventListener('click',finish);
}

/* ---------- photo tilt ---------- */
if(!calm)document.querySelectorAll('.arch-frame').forEach(function(f){
 f.addEventListener('pointermove',function(e){var b=f.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;f.style.transform='perspective(700px) rotateY('+x*16+'deg) rotateX('+-y*12+'deg)'});
 ['pointerleave','pointerup','pointercancel'].forEach(function(n){f.addEventListener(n,function(){f.style.transform=''})})});

/* ---------- haldi ---------- */
var hn=0,hs=$('#haldi-say'),frame=$('#s-haldi .arch-frame'),sp=$('.splats'),sg=sp.getContext('2d');sp.width=560;sp.height=717;
function haldi(px,py){
 var b=frame.getBoundingClientRect(),x=px==null?b.left+b.width*rnd(.32,.68):px,y=py==null?b.top+b.height*rnd(.62,.95):py;
 for(var i=0;i<(calm?5:20);i++){var a=rnd(0,6.283),v=rnd(.5,5.5);add({k:'powder',i:pick(SP.powder),x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,g:.03,dr:.93,s:rnd(26,72),t:0,life:rnd(36,72)})}
 burst(x,y,6,SP.flowers,6);
 var sx=(x-b.left)/b.width*560,sy=(y-b.top)/b.height*717;for(i=0;i<16;i++){var an=rnd(0,6.283),d=Math.pow(Math.random(),1.6)*58;sg.fillStyle='rgba('+pick(['255,196,20','245,165,10','255,214,60'])+','+rnd(.45,.85)+')';sg.beginPath();sg.arc(sx+Math.cos(an)*d,sy+Math.sin(an)*d,rnd(2,15)*(1-d/90),0,7);sg.fill()}
 hn++;buzz(18);slap(.35);tone(180,.14,.22,'sine',80);
 var L={1:'Haldi lag gayi!',3:'Thoda sa aur!',6:'Ankit is glowing!',10:'Full golden groom!',15:'Bas karo, nahana bhi hai!'};
 if(L[hn])say(hs,L[hn]);else if(hn>15)say(hs,'Haldi thrown '+hn+' times');
 if(hn===10){rain(50,SP.flowers);[0,2,4].forEach(function(n,i){setTimeout(function(){bell(n)},i*120)})}
}
$('#haldi-btn').addEventListener('click',function(){haldi()});frame.addEventListener('click',function(e){haldi(e.clientX,e.clientY)});

/* ---------- dhol ---------- */
var beats=0,ds=$('#dhol-say'),pt0=0;
document.querySelectorAll('.pad').forEach(function(p,i){
 function hit(){p.classList.add('hit');setTimeout(function(){p.classList.remove('hit')},90);
  if(i===0){tone(135,.42,.95,'sine',48);slap(.22)}else{tone(410,.13,.42,'triangle',250);slap(.8)}buzz(i?12:28);
  var b=p.getBoundingClientRect();for(var n=0;n<2;n++)add({k:'note',ch:pick(['\u266A','\u266B']),x:b.left+b.width/2,y:b.top,vx:rnd(-2.2,2.2),vy:rnd(-5.5,-3),g:0,dr:.985,s:rnd(22,38),c:pick(['#FFE08A','#FF8FA5','#A8F0B8','#8FE0FF']),t:0,life:85});
  beats++;if(beats===1)say(ds,'Keep the beat going!');if(beats===6)say(ds,'Aur zor se!');if(beats%12===0)party()}
 p.addEventListener('pointerdown',function(e){e.preventDefault();hit()});p.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();hit()}});
});
function party(){var o=$('#party'),s=$('#s-mehndi');say(ds,'Dance floor is on fire!');if(!calm){o.classList.add('on');s.classList.add('dance')}cannon(0,1);cannon(W,-1);clearTimeout(pt0);pt0=setTimeout(function(){o.classList.remove('on');s.classList.remove('dance')},5500)}

/* ---------- seven diyas ---------- */
var V=['Phera 1: for food and plenty','Phera 2: for strength together','Phera 3: for prosperity','Phera 4: for love and respect','Phera 5: for family','Phera 6: for health and long life','Phera 7: for friendship, forever'],lit=0,vs=$('#phera-say'),dy=[].slice.call(document.querySelectorAll('.diya')),sky=$('#sky-btn');
dy.forEach(function(d){d.addEventListener('click',function(){
 if(lit>=7)return;var n=dy[lit];n.classList.add('lit');n.classList.remove('next');bell(lit);buzz(20);
 var b=n.getBoundingClientRect();for(var i=0;i<16;i++){var a=rnd(0,6.283),v=rnd(1,3.4);add({k:'spark',x:b.left+b.width/2,y:b.top+18,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,g:.05,dr:.96,s:1.8,c:pick(GOLD),t:0,life:40})}
 say(vs,V[lit]);lit++;if(lit<7)dy[lit].classList.add('next');else setTimeout(show,1500)})});
var busy=false;function show(){if(busy)return;busy=true;sky.hidden=false;var N=$('#night');N.classList.add('on');
 var T=[];for(var i=0;i<(calm?3:15);i++)T.push(setTimeout(rocket,350+i*(i<6?270:480)));spell(105);
 function end(){T.forEach(clearTimeout);N.classList.remove('on');N.removeEventListener('click',end);setTimeout(function(){busy=false},900);P=P.filter(function(p){return p.k!=='name'});say(vs,'Ankit weds Priyanka!')}
 setTimeout(function(){N.addEventListener('click',end)},1200);T.push(setTimeout(end,9200))}
sky.addEventListener('click',show);

/* ---------- blessings, share ---------- */
var bl=0,bs=$('#bless-say');$('#bless-btn').addEventListener('click',function(){bl++;rain(45,SP.flowers.concat(SP.rose));bell(Math.min(6,bl%7));buzz(25);say(bs,bl===1?'Thank you for your blessings!':bl<5?'So much love!':'Ankit and Priyanka are truly blessed!')});
$('#share-btn').addEventListener('click',function(){var u=location.origin+location.pathname,t='You are invited to the wedding of Ankit and Priyanka! Open the doors:';if(navigator.share)navigator.share({title:'Ankit weds Priyanka',text:t,url:u}).catch(function(){});else open('https://wa.me/?text='+encodeURIComponent(t+' '+u),'_blank','noopener')});
})();
