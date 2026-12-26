/*
 * The Blade Archive — fan-made Irelia skin gallery.
 * One hand-curated entry per actual skin (including distinct Prestige editions).
 * Chromas are not included. Images are served from Riot's Data Dragon CDN.
 * Video IDs point to individual skin showcases; no all-skins compilations.
 */
const CDN = 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Irelia_';
const SKINS = [
  {id:0, name:'Irelia Original',short:'Original',universe:'Runeterra / Ionia',category:'Clássica',cost:'VISUAL BASE',available:'CAMPEÃ',color:'#dfb88e',rgb:'223,184,142',light:'#f3dfc2',line:'Uma dança por Ionia.',quote:'A liberdade de Ionia vive em cada lâmina.',heading:'O espírito de Ionia.',story:'Nascida em Navori, Irelia fez da dança tradicional de sua terra uma forma de resistência à invasão noxiana. Movendo antigas lâminas como extensões do próprio corpo, tornou-se símbolo de uma nação que se recusa a se curvar.',video:'SGxQAs9ULWY',videoBy:'RIOT GAMES · CHAMPION SPOTLIGHT'},
  {id:1,name:'Irelia Lâmina Noturna',short:'Lâmina Noturna',universe:'Legado / Sombras',category:'Comum',cost:'520 RP',available:'LEGADO',color:'#b7b4cc',rgb:'183,180,204',light:'#e1dff2',line:'A resistência veste a noite.',quote:'Até a escuridão aprende a temer suas lâminas.',heading:'Uma lâmina entre sombras.',story:'Uma interpretação sombria da Dançarina das Lâminas, revestida de aço e mistério. A silhueta austera e o metal frio revelam uma guerreira determinada, mesmo longe das cores familiares de Ionia.',video:'qqozSlnKQOg'},
  {id:2,name:'Irelia Aviadora',short:'Aviadora',universe:'Emprego Fixo / Céus',category:'Comum',cost:'520 RP',available:'LOJA',color:'#e6c08a',rgb:'230,192,138',light:'#ffebc7',line:'O céu não tem fronteiras.',quote:'Toda grande aventura começa com um salto.',heading:'Nenhum céu é alto demais.',story:'Em um mundo de aventuras aéreas, Irelia é uma aviadora audaciosa que encara os céus com a mesma elegância com que domina suas lâminas. A liberdade, aqui, também tem asas.',video:'SSJayk0d28c'},
  {id:3,name:'Irelia Infiltradora',short:'Infiltradora',universe:'Era de Prata / Vigilantes',category:'Comum',cost:'975 RP',available:'LEGADO',color:'#f26e97',rgb:'242,110,151',light:'#ffd3e0',line:'A cidade nunca a vê chegar.',quote:'Velocidade. Precisão. Nenhuma testemunha.',heading:'Uma missão nas sombras.',story:'Em uma cidade de histórias em quadrinhos e vigilantes, Irelia atravessa a noite com agilidade sobrenatural. Sua identidade é um segredo — o movimento de suas lâminas, não.',video:'-2JoUr-T8iM'},
  {id:4,name:'Irelia Lâminas Gélidas',short:'Lâminas Gélidas',universe:'Inverno Mágico / Gelo',category:'Comum',cost:'975 RP',available:'LOJA',color:'#81d9f2',rgb:'129,217,242',light:'#d5f9ff',line:'O inverno também dança.',quote:'Quando tudo congela, só o aço se move.',heading:'O coração do inverno.',story:'Gelo translúcido, reflexos azulados e a precisão de uma tempestade de neve. Nesta versão, o frio transforma cada movimento numa coreografia cortante.',video:'tmEEA0Cphv4'},
  {id:5,name:'Irelia Ordem do Lótus',short:'Ordem do Lótus',universe:'Ordem do Lótus / Ritual',category:'Comum',cost:'750 RP',available:'LOJA',color:'#e1b7d6',rgb:'225,183,214',light:'#ffe8fa',line:'A serenidade possui uma lâmina.',quote:'Até a flor mais delicada pode resistir.',heading:'A flor e a guerreira.',story:'Sob ornamentos de lótus e delicadas cores de primavera, Irelia evoca o equilíbrio entre disciplina, espiritualidade e força. Seus movimentos parecem uma cerimônia em plena batalha.',video:'qgarJGAJPxs'},
  {id:6,name:'Irelia Espada Divina',short:'Espada Divina',universe:'Jornada Imortal / Celestial',category:'Épica',cost:'1.350 RP',available:'LOJA',color:'#e8cb96',rgb:'232,203,150',light:'#fff0cc',line:'Uma lenda forjada entre os céus.',quote:'Entre os céus e a terra, uma lenda toma forma.',heading:'O fio entre o céu e a terra.',story:'No universo Jornada Imortal, espadas místicas e antigas forças celestiais se entrelaçam. Irelia ascende como uma figura de beleza e poder sobrenatural, como se cada lâmina guardasse uma constelação inteira.',video:'ckPXOsfVyxw'},
  {id:15,name:'iG Irelia',short:'iG Irelia',universe:'Campeões Mundiais / 2018',category:'Épica',cost:'1.350 RP',available:'LEGADO',color:'#dae4f0',rgb:'218,228,240',light:'#ffffff',line:'A glória pertence aos campeões.',quote:'A vitória se torna eterna quando vira lenda.',heading:'Imortalizada na vitória.',story:'Criada para celebrar o título mundial da Invictus Gaming em 2018, esta skin homenageia a conquista de Duke com uma estética de asas, branco e preto e uma assinatura visual digna dos campeões.',video:'JG4SFsrggyU'},
  {id:16,name:'PROJETO: Irelia',short:'PROJETO',universe:'PROJECT / Resistência',category:'Épica',cost:'1.350 RP',available:'LOJA',color:'#f26180',rgb:'242,97,128',light:'#ffbdca',line:'A rebelião tem lâminas.',quote:'Você não pode programar a liberdade.',heading:'Lâminas contra o sistema.',story:'Em um futuro controlado por megacorporações, Irelia se junta à resistência contra um mundo construído para obedecer. Suas lâminas tecnológicas rasgam a cidade de neon como um protesto impossível de silenciar.',video:'yeN_69aKzyA'},
  {id:17,name:'PROJETO: Irelia de Prestígio',short:'PROJETO Prestígio',universe:'PROJECT / Prestígio',category:'Mítica',cost:'SEM PREÇO EM RP',available:'MÍTICA',color:'#efd08d',rgb:'239,208,141',light:'#fff0c2',line:'A resistência, elevada ao máximo.',quote:'O futuro reluz em ouro e revolução.',heading:'A revolução em outro patamar.',story:'A estética da resistência PROJECT ganha um acabamento refinado em dourado e branco. Esta edição de Prestígio apresenta uma versão distinta da combatente de neon, com identidade visual própria.',video:'jjRtFO0xPGg'},
  {id:18,name:'Irelia Velho Oeste',short:'Velho Oeste',universe:'High Noon / Fronteira',category:'Épica',cost:'1.350 RP',available:'LOJA',color:'#f6a867',rgb:'246,168,103',light:'#ffdfb8',line:'Lâminas no fim do mundo.',quote:'Sob o sol do deserto, nenhuma alma está a salvo.',heading:'Fogo, poeira e destino.',story:'No universo Velho Oeste, a fronteira mistura lendas sobrenaturais e foras da lei. Irelia se move entre poeira, chamas e aço, mantendo a elegância em um mundo brutal.',video:'nO0Ofpxnwag'},
  {id:26,name:'Irelia Sentinela',short:'Sentinela',universe:'Sentinelas da Luz / Ruína',category:'Épica',cost:'1.350 RP',available:'LOJA',color:'#b4e1cd',rgb:'180,225,205',light:'#e7fff1',line:'A luz nunca recua.',quote:'Pelo mundo. Por Ionia. Pela luz.',heading:'Quando a escuridão avança.',story:'A Ruína ameaça tudo que Irelia deseja proteger. Ao lado dos Sentinelas da Luz, ela empunha armas reluzentes contra a névoa sombria, lutando por um mundo que ainda merece ser salvo.',video:'Fz_ff80qmpc'},
  {id:36,name:'PROJETO: Irelia de Prestígio (2022)',short:'Prestígio (2022)',universe:'PROJECT / Edição 2022',category:'Mítica',cost:'NÃO VENDIDA EM RP',available:'LIMITADA',color:'#b6d4e5',rgb:'182,212,229',light:'#eafaff',line:'Uma memória reconstruída.',quote:'Até em ruínas, a resistência sobrevive.',heading:'O eco de uma rebelião.',story:'Esta edição comemorativa de 2022 reimagina a Irelia PROJECT de Prestígio com um novo acabamento. Foi concedida aos donos elegíveis da versão original — uma lembrança rara de outra era do projeto.',video:'RbPln_cqZt0',videoBy:'AZUSA · GAMEPLAY INDIVIDUAL'},
  {id:37,name:'Irelia Criadora de Mitos',short:'Criadora de Mitos',universe:'Criadores de Mitos / Fábulas',category:'Lendária',cost:'1.820 RP',available:'LOJA',color:'#f39ab6',rgb:'243,154,182',light:'#ffe2ed',line:'A história está em suas mãos.',quote:'Toda grande lenda começa com uma escolha.',heading:'Entre páginas e destinos.',story:'No mundo dos Criadores de Mitos, histórias e personagens ganham vida entre papel, magia e imaginação. Irelia deixa sua própria marca sobre narrativas que se recusam a ter um fim predefinido.',video:'EXHMIJ5gI-0'},
  {id:45,name:'Irelia de Porcelana',short:'Porcelana',universe:'Porcelana / Relíquias',category:'Épica',cost:'1.350 RP',available:'LOJA',color:'#9dcfea',rgb:'157,207,234',light:'#dcf7ff',line:'A delicadeza pode cortar.',quote:'Uma obra de arte jamais feita para quebrar.',heading:'O poder das relíquias.',story:'O brilho refinado da porcelana ancestral encontra a força de Irelia. Traços azulados, ouro e detalhes delicados transformam suas armas em fragmentos de uma obra de arte em movimento.',video:'Vv8WxA8kZnw'},
  {id:55,name:'Irelia Florescer Espiritual',short:'Florescer Espiritual',universe:'Florescer Espiritual / Espíritos',category:'Lendária',cost:'1.820 RP',available:'LOJA',color:'#d9b9f3',rgb:'217,185,243',light:'#f8e5ff',line:'Há beleza entre dois mundos.',quote:'Toda pétala conhece a dança dos espíritos.',heading:'Onde os mundos florescem.',story:'No universo Florescer Espiritual, o mundo material e o reino dos espíritos se encontram entre jardins encantados. Irelia assume uma presença onírica, leve como pétalas e implacável como as lâminas que a acompanham.',video:'UemwZkEOzOk'},
  {id:63,name:'Irelia Pão Quentinho',short:'Pão Quentinho',universe:'Emprego Fixo / Trattoria',category:'Épica',cost:'1.350 RP',available:'LOJA',color:'#edbb7c',rgb:'237,187,124',light:'#ffedce',line:'Uma receita com muito estilo.',quote:'Até os pãezinhos podem ser lendários.',heading:'A arte de servir... com estilo.',story:'Na Trattoria Pomodoro, Irelia é a atendente que entrega pãezinhos sempre quentinhos — e que guarda um segredo sobre o que eles são capazes de fazer. Um universo divertido, com a mesma precisão de sempre.',video:'ZSkGK048jpU'}
];
const byId = id => document.getElementById(id);
const site = byId('site');
const splash = (id) => `${CDN}${id}.jpg`;

/* Verified matching MP4 live wallpapers for existing Riot splash arts.
   Skins not present use a gentle animation of their exact Riot image. */
const ANIMATED_SPLASHES = Object.freeze({
  0:['6485','irelia'],
  2:['5153','aviator-irelia'],
  6:['4827','divine-sword-irelia'],
  16:['6502','project-irelia-lol'],
  18:['1224','high-noon-irelia-lol'],
  26:['4966','irelia-sentinel-of-light'],
  37:['9497','mythmaker-irelia-lol'],
  55:['7714','spirit-blossom-irelia-lol']
});
const motionVideo=byId('hero-video');
const motionCredit=byId('motion-credit');
const saveData=!!navigator.connection?.saveData;
const poorConnection=/^(slow-2g|2g)$/.test(navigator.connection?.effectiveType||'');
const allowMotionVideo=()=>!reduceMotion.matches&&!saveData&&!poorConnection;
let heroVisible=true;
function stopHeroMotion(){
  motionVideo.pause();
  motionVideo.removeAttribute('src');
  motionVideo.removeAttribute('poster');
  motionVideo.load();
  byId('hero-figure').classList.remove('has-motion','motion-fallback');
  motionCredit.hidden=true;
}
function updateHeroMotion(s,token){
  if(token!==transitionToken)return;
  const figure=byId('hero-figure'),asset=ANIMATED_SPLASHES[s.id];
  figure.classList.remove('has-motion','motion-fallback');
  if(!asset||!allowMotionVideo()){
    motionCredit.hidden=true;
    if(!reduceMotion.matches)figure.classList.add('motion-fallback');
    return;
  }
  const [fileId,slug]=asset;
  motionCredit.href='https://motionbgs.com/'+slug;
  motionCredit.hidden=false;
  motionVideo.poster=splash(s.id);
  motionVideo.src='https://motionbgs.com/dl/hd/'+fileId+'/';
  motionVideo.load();
  motionVideo.addEventListener('loadeddata',()=>{
    if(token!==transitionToken||getCurrent()!==s)return;
    if(motionVideo.readyState<HTMLMediaElement.HAVE_CURRENT_DATA)return;
    figure.classList.add('has-motion');
    if(heroVisible)motionVideo.play().catch(()=>{figure.classList.remove('has-motion');figure.classList.add('motion-fallback')});
  },{once:true});
  motionVideo.addEventListener('error',()=>{
    if(token!==transitionToken)return;
    motionCredit.hidden=true;
    figure.classList.remove('has-motion');
    figure.classList.add('motion-fallback');
  },{once:true});
}

const thumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const $rail = byId('skin-strip');
let current = 6;
let transitionToken = 0;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const number = i => String(i+1).padStart(2,'0');
const getCurrent = () => SKINS[current];

function buildRail(){
  const fragment = document.createDocumentFragment();
  SKINS.forEach((skin, index) => {
    const btn = document.createElement('button'); btn.type='button'; btn.className='skin-card';
    btn.dataset.index=String(index);btn.setAttribute('aria-label',`Selecionar ${skin.name}`);btn.setAttribute('aria-pressed','false');
    const image = document.createElement('img');image.src=splash(skin.id);image.alt='';image.loading=index===current?'eager':'lazy';
    const top=document.createElement('span');top.className='card-top';
    const count=document.createElement('span');count.textContent=number(index);const diamond=document.createElement('span');diamond.className='card-dot';top.append(count,diamond);
    const bottom=document.createElement('span');bottom.className='card-bottom';
    const title=document.createElement('strong');title.textContent=skin.short;
    const label=document.createElement('small');label.textContent=skin.cost;
    bottom.append(title,label);btn.append(image,top,bottom);
    btn.addEventListener('click',()=>selectSkin(index));fragment.appendChild(btn);
  });
  $rail.replaceChildren(fragment);
}

function text(id,value){byId(id).textContent=value;}
function setColor(s){
  site.style.setProperty('--accent',s.color);
  site.style.setProperty('--accent-rgb',s.rgb);
  site.style.setProperty('--accent-light',s.light);
  const [r,g,b] = s.rgb.split(',').map(Number);
  // A dark, skin-specific tint follows the entire site, not only the hero.
  const tint = [r,g,b].map(v=>Math.round(v*0.19+8*0.81));
  site.style.setProperty('--surface-tint',tint.join(','));
  document.querySelector('meta[name="theme-color"]').setAttribute('content',`rgb(${tint.join(',')})`);
}
function resetVideo(s){
 const player=byId('video-player');player.replaceChildren();player.hidden=true;
 const cover=byId('video-cover');cover.hidden=false;
 text('video-no',number(current));text('video-skin',s.name.toUpperCase());
 text('video-creator',s.videoBy||'SKINSPOTLIGHTS · VÍDEO INDIVIDUAL');
 byId('video-thumb').src=thumb(s.video);byId('video-thumb').alt=`Miniatura do vídeo: ${s.name}`;
 cover.setAttribute('aria-label',`Reproduzir vídeo específico de ${s.name}`);
 byId('video-direct').href=`https://www.youtube.com/watch?v=${s.video}`;
}
function selectSkin(index,{scroll=true}={}){
 current=(index+SKINS.length)%SKINS.length;
 const s=getCurrent();const order=number(current),token=++transitionToken;
 setColor(s);
 text('hero-skin-title',s.short.toUpperCase());text('hero-quote',s.quote);text('hero-current',order);text('side-skin',`SKIN ${order} / ${SKINS.length}`);
 text('rail-position',`${order} / ${SKINS.length}`);
 text('lore-category',`${s.universe.toUpperCase()} · ${s.category.toUpperCase()}`);
 text('story-heading',s.heading);text('story-body',s.story);
 text('story-note','Sinopse editorial inspirada no universo da skin; não substitui o texto oficial da Riot Games.');
 text('skin-price',s.cost);text('skin-rarity',s.category.toUpperCase());text('skin-availability',s.available);
 text('lore-art-index',`ARCHIVE / ${String(current+1).padStart(3,'0')}`);
 resetVideo(s);
 document.querySelectorAll('.skin-card').forEach((card,i)=>{
   const active=i===current;card.classList.toggle('active',active);card.setAttribute('aria-pressed',String(active));
 });
 const active = document.querySelector('.skin-card.active');
 if(active){
   const targetX = active.offsetLeft - $rail.offsetLeft - ($rail.clientWidth-active.offsetWidth)/2;
   if(scroll) $rail.scrollTo({left:targetX,behavior:reduceMotion.matches?'auto':'smooth'});
   else $rail.scrollLeft = targetX;
 }
 const figure=byId('hero-figure'),lore=byId('lore-image'),blur=byId('scene-blur');
 stopHeroMotion();
 figure.classList.add('is-changing');lore.classList.add('is-changing');
 // Small staggered entrance for copy; never animate if the visitor opts out.
 if(!reduceMotion.matches){
   [byId('hero-skin-title'),byId('hero-quote'),byId('story-body'),byId('video-skin')].forEach((el,i)=>{
     if(el?.animate) el.animate([{opacity:.3,transform:'translateY(8px)',filter:'blur(3px)'},{opacity:1,transform:'translateY(0)',filter:'blur(0)'}],{duration:480,delay:i*50,easing:'cubic-bezier(.22,1,.36,1)'});
   });
 }
 blur.classList.add('is-transitioning');
 const nextImage=new Image();
 const apply=()=>{
   if(token!==transitionToken)return;
   byId('hero-art').src=splash(s.id);
   lore.src=splash(s.id);lore.alt=`Splash art de ${s.name}`;
   blur.style.backgroundImage=`url("${splash(s.id)}")`;
   updateHeroMotion(s,token);
   window.requestAnimationFrame(()=>{
     figure.classList.remove('is-changing');lore.classList.remove('is-changing');
     blur.classList.remove('is-transitioning');
     figure.classList.remove('figure-arriving');void figure.offsetWidth;figure.classList.add('figure-arriving');
   });
 };
 nextImage.onload=apply;
 nextImage.onerror=()=>{if(token===transitionToken){figure.classList.remove('is-changing');lore.classList.remove('is-changing');blur.classList.remove('is-transitioning');updateHeroMotion(s,token)}};
 nextImage.src=splash(s.id);
 if(nextImage.complete&&nextImage.naturalWidth>0)apply();
}

function openVideo(){
 const s=getCurrent();const frame=document.createElement('iframe');
 frame.title=`Vídeo de ${s.name}`;
 frame.src=`https://www.youtube-nocookie.com/embed/${s.video}?autoplay=1&rel=0`;
 frame.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
 frame.referrerPolicy='strict-origin-when-cross-origin';frame.allowFullscreen=true;
 const player=byId('video-player');player.replaceChildren(frame);player.hidden=false;byId('video-cover').hidden=true;
}
byId('video-cover').addEventListener('click',openVideo);
byId('previous-skin').addEventListener('click',()=>selectSkin(current-1));
byId('next-skin').addEventListener('click',()=>selectSkin(current+1));
window.addEventListener('keydown',ev=>{
 const tag=document.activeElement?.tagName;
 if(ev.altKey||ev.ctrlKey||ev.metaKey||['INPUT','TEXTAREA','SELECT'].includes(tag))return;
 if(ev.key==='ArrowRight')selectSkin(current+1);
 if(ev.key==='ArrowLeft')selectSkin(current-1);
});
text('hero-total',String(SKINS.length).padStart(2,'0'));
text('collection-count',`${SKINS.length} VISUAIS · 01 LENDA`);
buildRail();selectSkin(current,{scroll:false});

// Subtle pointer-driven motion in the hero. The blur remains a background,
// while the sharp illustration reacts independently above it.
const hero=byId('inicio');
if(hero&&'IntersectionObserver' in window){
 new IntersectionObserver(([entry])=>{
  heroVisible=entry.isIntersecting;
  if(!heroVisible)motionVideo.pause();
  else if(byId('hero-figure').classList.contains('has-motion')&&allowMotionVideo())motionVideo.play().catch(()=>{});
 },{threshold:0}).observe(hero);
}
reduceMotion.addEventListener?.('change',()=>{stopHeroMotion();updateHeroMotion(getCurrent(),transitionToken)});
if(hero && !reduceMotion.matches && window.matchMedia('(pointer: fine)').matches){
  let frame=0;
  hero.addEventListener('pointermove',event=>{
    if(frame) return;
    frame=requestAnimationFrame(()=>{
      const rect=hero.getBoundingClientRect();
      const x=(event.clientX-rect.left)/rect.width-.5;
      const y=(event.clientY-rect.top)/rect.height-.5;
      hero.style.setProperty('--parallax-x',`${(x*15).toFixed(1)}px`);
      hero.style.setProperty('--parallax-y',`${(y*11).toFixed(1)}px`);
      hero.style.setProperty('--glow-x',`${((x+.5)*100).toFixed(1)}%`);
      hero.style.setProperty('--glow-y',`${((y+.5)*100).toFixed(1)}%`);
      frame=0;
    });
  },{passive:true});
  hero.addEventListener('pointerleave',()=>{
    hero.style.setProperty('--parallax-x','0px');
    hero.style.setProperty('--parallax-y','0px');
  });
}
// Lazy scroll reveal with an accessible static fallback.
if('IntersectionObserver' in window && !reduceMotion.matches){
 const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target);}});
 },{threshold:.10,rootMargin:'0px 0px -28px 0px'});
 document.querySelectorAll('.scroll-reveal').forEach(el=>observer.observe(el));
}else document.querySelectorAll('.scroll-reveal').forEach(el=>el.classList.add('in-view'));


/* Cinematic blade-dance opening: user-skippable and replayable.
   The rest of the page is kept accessible if motion is disabled. */
(function initBladeIntro(){
 const intro=byId('blade-intro');
 const skip=byId('intro-skip');
 const replay=byId('intro-replay');
 if(!intro)return;
 if(reduceMotion.matches){intro.hidden=true;return;}
 let finishTimer=0,removeTimer=0;
 let playing=false;
 function finish(){
   if(!playing)return;
   playing=false;
   window.clearTimeout(finishTimer);
   intro.classList.add('is-finishing');
   site.inert=false;
   document.body.classList.remove('intro-active');
   removeTimer=window.setTimeout(()=>{intro.hidden=true;intro.classList.remove('is-playing','is-finishing')},280);
 }
 function start(){
   window.clearTimeout(finishTimer);window.clearTimeout(removeTimer);
   playing=true;
   intro.hidden=false;
   intro.classList.remove('is-playing','is-finishing');
   site.inert=true;
   document.body.classList.add('intro-active');
   // Force a new animation timeline on replay without cloning interactive nodes.
   void intro.offsetWidth;
   requestAnimationFrame(()=>intro.classList.add('is-playing'));
   finishTimer=window.setTimeout(finish,3300);
 }
 skip?.addEventListener('click',finish);
 replay?.addEventListener('click',()=>{
   if(reduceMotion.matches)return;
   window.scrollTo({top:0,behavior:'instant'});
   start();
 });
 document.addEventListener('keydown',event=>{
   if(!playing)return;
   if(event.key==='Escape'){event.preventDefault();finish();}
 });
 document.addEventListener('visibilitychange',()=>{
   // If the tab is backgrounded halfway through, never leave an invisible mask.
   if(document.hidden&&playing)finish();
 });
 start();
})();