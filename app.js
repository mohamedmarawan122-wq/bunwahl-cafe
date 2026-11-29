(function(){
var PHONE='201000000000';
var CATS=['قهوة ساخنة','مثلجة','حلويات','فطار'];
var M=[
{c:0,n:'إسبريسو',d:'شوت مركّز بكريما دهبية.',p:55,k:'hot',col:'#3a1f10',bg:'#f3dcc0'},
{c:0,n:'فلات وايت',d:'إسبريسو مزدوج بحليب مخملي.',p:85,k:'hot',col:'#8a5230',bg:'#f1d3b0'},
{c:0,n:'كابتشينو',d:'رغوة كثيفة وكاكاو خفيف.',p:80,k:'hot',col:'#a8734a',bg:'#efd9bd'},
{c:0,n:'قهوة تركي بالهيل',d:'على الطريقة القديمة وبهيل طازة.',p:60,k:'hot',col:'#4a2a17',bg:'#f6e2c4'},
{c:1,n:'آيس سبانش لاتيه',d:'حليب مكثف وإسبريسو وتلج.',p:105,k:'ice',col:'#c8793a',bg:'#fbe6cf'},
{c:1,n:'كولد برو',d:'متخمر ١٢ ساعة، ناعم وقوي.',p:95,k:'ice',col:'#3a1f10',bg:'#e9dcc8'},
{c:1,n:'آيس موكا',d:'شوكولاتة وقهوة وكريم.',p:110,k:'ice',col:'#7a4a2c',bg:'#f2dcc4'},
{c:1,n:'موهيتو الليمون',d:'ليمون ونعناع منعش.',p:75,k:'ice',col:'#9bc46a',bg:'#e8efd2'},
{c:2,n:'كرواسون زبدة',d:'طبقات مقرمشة من الفرن.',p:65,k:'cro',col:'#d9964a',bg:'#f8e3c1'},
{c:2,n:'تشيز كيك لوتس',d:'قطعة غنية بصوص اللوتس.',p:120,k:'cake',col:'#e8c9a0',bg:'#f3dccb'},
{c:2,n:'براوني دافي',d:'شوكولاتة داكنة وآيس كريم.',p:100,k:'cake',col:'#4a2a17',bg:'#ecd6bf'},
{c:2,n:'كوكيز كبيرة',d:'رقائق شوكولاتة وطرية من جوه.',p:45,k:'cookie',col:'#c58a4a',bg:'#f5e0c0'},
{c:3,n:'فطار بن وهيل',d:'بيض، جبنة، فول، وعيش بلدي.',p:140,k:'plate',col:'#f4c542',bg:'#f6e6c8'},
{c:3,n:'توست أفوكادو',d:'عيش مقرمش وأفوكادو وبيض.',p:130,k:'plate',col:'#8fb55a',bg:'#e9eed4'},
{c:3,n:'شكشوكة',d:'صلصة طماطم وبيض وفلفل.',p:115,k:'plate',col:'#d9573a',bg:'#f8dccb'},
{c:3,n:'بان كيك العسل',d:'٣ طبقات بعسل وزبدة.',p:110,k:'plate',col:'#e8b06a',bg:'#f6e2c0'}
];
function art(m){var c=m.col,k=m.k;
if(k=='hot')return '<svg viewBox="0 0 120 120"><ellipse cx="60" cy="98" rx="46" ry="9" fill="#d9c6a6"/><path d="M26 48h66v26a28 28 0 0 1-28 28h-10a28 28 0 0 1-28-28z" fill="#fffaf1" stroke="#2b160a" stroke-width="3"/><path d="M92 56h6a9 9 0 0 1 0 20h-8" fill="none" stroke="#2b160a" stroke-width="3"/><ellipse cx="59" cy="48" rx="33" ry="6" fill="'+c+'" stroke="#2b160a" stroke-width="3"/><path d="M48 34c-5-6 5-9 0-16M62 34c-5-6 5-9 0-16M76 34c-5-6 5-9 0-16" fill="none" stroke="#2b160a" stroke-width="3" stroke-linecap="round" opacity=".55"/></svg>';
if(k=='ice')return '<svg viewBox="0 0 120 120"><path d="M34 30h52l-6 72a6 6 0 0 1-6 5H46a6 6 0 0 1-6-5z" fill="#fffaf1" stroke="#2b160a" stroke-width="3"/><path d="M38 52h44l-4 50H44z" fill="'+c+'" opacity=".9"/><rect x="48" y="58" width="14" height="14" rx="3" fill="#fff" opacity=".7" transform="rotate(12 55 65)"/><rect x="64" y="72" width="13" height="13" rx="3" fill="#fff" opacity=".7" transform="rotate(-10 70 78)"/><path d="M70 28l12-22" stroke="#c8793a" stroke-width="5" stroke-linecap="round"/></svg>';
if(k=='cro')return '<svg viewBox="0 0 120 120"><path d="M14 78c4-30 24-44 46-44s42 14 46 44c-8-4-14-6-20-4-6-14-14-20-26-20s-20 6-26 20c-6-2-12 0-20 4z" fill="'+c+'" stroke="#2b160a" stroke-width="3"/><path d="M60 34v40M42 40l8 34M78 40l-8 34" stroke="#2b160a" stroke-width="3" opacity=".5"/></svg>';
if(k=='cake')return '<svg viewBox="0 0 120 120"><path d="M16 96V58l88-24v62z" fill="'+c+'" stroke="#2b160a" stroke-width="3" stroke-linejoin="round"/><path d="M16 74l88-24" stroke="#2b160a" stroke-width="3" opacity=".5"/><path d="M16 58l88-24-10 14z" fill="#fffaf1" stroke="#2b160a" stroke-width="3" stroke-linejoin="round"/><circle cx="92" cy="32" r="7" fill="#c8793a" stroke="#2b160a" stroke-width="3"/></svg>';
if(k=='cookie')return '<svg viewBox="0 0 120 120"><circle cx="60" cy="62" r="40" fill="'+c+'" stroke="#2b160a" stroke-width="3"/><g fill="#3a1f10"><circle cx="46" cy="48" r="5"/><circle cx="72" cy="44" r="5"/><circle cx="80" cy="70" r="5"/><circle cx="52" cy="76" r="5"/><circle cx="64" cy="60" r="4"/></g></svg>';
return '<svg viewBox="0 0 120 120"><circle cx="60" cy="64" r="44" fill="#fffaf1" stroke="#2b160a" stroke-width="3"/><circle cx="60" cy="64" r="32" fill="none" stroke="#d9c6a6" stroke-width="2"/><circle cx="52" cy="58" r="14" fill="#fff" stroke="#2b160a" stroke-width="2.5"/><circle cx="52" cy="58" r="7" fill="'+c+'"/><circle cx="76" cy="74" r="12" fill="'+c+'" stroke="#2b160a" stroke-width="2.5"/><path d="M40 82c8 8 18 10 26 4" fill="none" stroke="#8fb55a" stroke-width="4" stroke-linecap="round"/></svg>';}
var $=function(s){return document.querySelector(s)},cart={},cur=-1;
// beans
var B=$('#beans'),bh='';for(var i=0;i<14;i++){bh+='<i class="bean" style="left:'+(Math.random()*96)+'%;top:'+(Math.random()*92)+'%;--s:'+(14+Math.random()*26)+'px;--t:'+(4+Math.random()*5)+'s;--r:'+(Math.random()*80-40)+'deg"></i>'}B.innerHTML=bh;
// marquee
var mw=['قهوة مختصة','فلات وايت','كرواسون طازة','آيس سبانش','محمصة يوميا','براوني دافي','قهوة تركي بالهيل','تشيز كيك'],mh='';for(i=0;i<2;i++)mw.forEach(function(x){mh+='<span>'+x+'</span><span>✦</span>'});$('#mt').innerHTML=mh+mh;
// words index
document.querySelectorAll('.w').forEach(function(w,i){w.style.setProperty('--i',i)});
// tabs
var T=$('#tabs');T.innerHTML='<button data-c="-1" class="on">الكل</button>'+CATS.map(function(c,i){return '<button data-c="'+i+'">'+c+'</button>'}).join('');
function render(){var G=$('#grid'),h='';M.forEach(function(m,i){if(cur>=0&&m.c!=cur)return;h+='<div class="item" data-i="'+i+'"><div class="art" style="--bgc:'+m.bg+'">'+art(m)+'</div><h3>'+m.n+'</h3><p>'+m.d+'</p><div class="row"><span class="price">'+m.p+' <small>ج.م</small></span><button class="add" data-i="'+i+'" aria-label="أضف '+m.n+'">+</button></div></div>'});G.innerHTML=h;G.querySelectorAll('.item').forEach(function(e,j){e.style.setProperty('--d',(j*.06)+'s');requestAnimationFrame(function(){requestAnimationFrame(function(){e.classList.add('in')})})});}
T.onclick=function(e){var b=e.target.closest('button');if(!b)return;cur=+b.dataset.c;T.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x==b)});render()};
$('#grid').onclick=function(e){var b=e.target.closest('.add');if(!b)return;add(+b.dataset.i)};
render();
// cart
function add(i){cart[i]=(cart[i]||0)+1;upd();toast('اتضاف: '+M[i].n);var cb=$('#cartbtn');cb.classList.remove('bump');void cb.offsetWidth;cb.classList.add('bump')}
function upd(){var n=0,t=0,h='';Object.keys(cart).forEach(function(i){var q=cart[i];if(!q)return;n+=q;t+=q*M[i].p;h+='<div class="ci"><span>'+M[i].n+'</span><div class="q"><button data-a="-" data-i="'+i+'">−</button><b>'+q+'</b><button data-a="+" data-i="'+i+'">+</button></div><em>'+q*M[i].p+'</em></div>'});$('#items').innerHTML=h||'<div class="empty">السلة فاضية. ضيف حاجة حلوة.</div>';$('#tot').textContent=t+' ج.م';var c=$('#cnt');c.textContent=n;c.classList.toggle('on',n>0)}
$('#items').onclick=function(e){var b=e.target.closest('button');if(!b)return;var i=b.dataset.i;cart[i]+=b.dataset.a=='+'?1:-1;if(cart[i]<=0)delete cart[i];upd()};
function open(v){$('#cart').classList.toggle('on',v);$('#shade').classList.toggle('on',v)}
$('#cartbtn').onclick=function(){open(true)};$('#cx').onclick=$('#shade').onclick=function(){open(false)};
$('#send').onclick=function(){var l=[],t=0;Object.keys(cart).forEach(function(i){l.push('- '+M[i].n+' × '+cart[i]+' = '+cart[i]*M[i].p+' ج.م');t+=cart[i]*M[i].p});if(!l.length){toast('السلة فاضية');return}var msg='أهلا بن وهيل، عايز أطلب:\n'+l.join('\n')+'\nالإجمالي: '+t+' ج.م\nالعنوان: ';window.open('https://wa.me/'+PHONE+'?text='+encodeURIComponent(msg),'_blank')};
$('#vwa').href='https://wa.me/'+PHONE;
var tt;function toast(s){var e=$('#toast');e.textContent=s;e.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){e.classList.remove('on')},1600)}
upd();
// preloader
var f=$('#fill'),p=0,pc=$('#pct');var iv=setInterval(function(){p+=Math.random()*9+3;if(p>=100){p=100;clearInterval(iv);setTimeout(function(){$('#pre').classList.add('out');document.body.classList.add('go');setTimeout(function(){$('#pre').remove()},1000)},300)}pc.textContent=Math.round(p);f.setAttribute('y',100-p*0.6)},70);
// scroll
var nav=$('#nav'),bar=$('#bar');addEventListener('scroll',function(){nav.classList.toggle('sc',scrollY>30);var h=document.documentElement.scrollHeight-innerHeight;bar.style.width=(scrollY/h*100)+'%';B.style.transform='translateY('+(scrollY*.25)+'px)'},{passive:true});
// reveal + counters
document.querySelectorAll('.head,.stp,blockquote,.stats,.vbox').forEach(function(e){e.classList.add('rv')});
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(!x.isIntersecting)return;x.target.classList.add('in');x.target.querySelectorAll&&x.target.querySelectorAll('[data-n]').forEach(count);io.unobserve(x.target)})},{threshold:.15});document.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
function count(e){var n=+e.dataset.n,s=performance.now();(function t(now){var k=Math.min(1,(now-s)/1600),v=Math.round(n*(1-Math.pow(1-k,3)));e.textContent=(n>=1000?v.toLocaleString('en'):v)+'+';if(k<1)requestAnimationFrame(t)})(s)}
// magnetic + tilt (desktop)
if(matchMedia('(hover:hover)').matches){document.querySelectorAll('.mag').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.2)+'px,'+((e.clientY-r.top-r.height/2)*.3)+'px)'});b.addEventListener('mouseleave',function(){b.style.transform=''})});
$('#grid').addEventListener('mousemove',function(e){var c=e.target.closest('.item');if(!c)return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(700px) rotateY('+x*8+'deg) rotateX('+-y*8+'deg) translateY(-4px)'});$('#grid').addEventListener('mouseout',function(e){var c=e.target.closest('.item');if(c)c.style.transform=''})}
window.__app={add:add};
})();
