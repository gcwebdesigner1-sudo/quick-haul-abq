(()=>{const $=(q,e=document)=>e.querySelector(q),A=(q,e=document)=>[...e.querySelectorAll(q)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,c=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const hd=()=>$('header').offsetHeight;const hero=$('.hero'),load=$('.load'),L=[['$119','Minimum pickup','One item, or up to 5 bags'],['$225','Quarter load','A couch and a few boxes'],['$315','Half load','A bedroom set'],['$445','Three-quarter load','A packed garage corner'],['$590','Full load','A full garage or estate room']];
let cur=-1;const items=A('.ld'),bt=A('.steps button');
function show(x){const k=c(Math.floor(x+.02),0,4);items.forEach(g=>{const t=+g.dataset.t,l=t?c((x-t+.06)/.32):1,e=1-Math.pow(1-l,3);g.style.transform=`translateY(${(1-e)*-420}px)`;g.style.opacity=c(l*4)});
if(k!=cur){cur=k;$('.now .pr').textContent=L[k][0];$('.now b').textContent=L[k][1];$('.now span').textContent=L[k][2];bt.forEach((b,i)=>{b.classList.toggle('on',i==k);b.setAttribute('aria-pressed',i==k)})}}
function span(){return load.offsetHeight-$('.pin').offsetHeight}
function tick(){q=0;const y=scrollY;if(hero&&!still)hero.style.setProperty('--s',c(y/hero.offsetHeight).toFixed(4));if(load&&!still){const p=c((y-load.offsetTop+hd())/span());show(p*5.15)}}
let q=0;const on=()=>{q||(q=requestAnimationFrame(tick))};addEventListener('scroll',on,{passive:true});addEventListener('resize',on);
if(load){bt.forEach((b,i)=>b.onclick=()=>still?show(i+.9):scrollTo({top:load.offsetTop-hd()+span()*(i?(i+.62)/5.15:0),behavior:'smooth'}));if(still)show(4.95)}tick();
})();
(()=>{const b=document.getElementById('mb'),n=document.getElementById('nav');b.onclick=()=>b.setAttribute('aria-expanded',n.classList.toggle('op'));n.onclick=()=>{n.classList.remove('op');b.setAttribute('aria-expanded',false)};
const f=document.getElementById('tf');f.onsubmit=async e=>{e.preventDefault();const z=f.zip.value.trim(),d=f.more.value.trim(),m=`Hi, I'd like a price for junk removal.\nWhat: ${f.what.value}\nZIP: ${z||'-'}\nWhen: ${f.when.value}${d?'\nDetails: '+d:''}`,s=document.getElementById('msg');
if(matchMedia('(pointer:coarse)').matches){location.href='sms:+15052263070?&body='+encodeURIComponent(m)}else{try{await navigator.clipboard.writeText(m);s.textContent='Copied. Paste it into a text to (505) 226-3070 and add your photos.'}catch(_){s.textContent='Text your photos to (505) 226-3070.'}}}})();
