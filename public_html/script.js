const WHATSAPP_NUMBER = "918427745439"; // business WhatsApp (from the Grace Mills logo)

const PRODUCTS = [
  {
    id:'groundnut-oil', name:'Wood-Pressed Groundnut Oil', category:'Kitchen', featured:true,
    short:'Classic wooden-pressed groundnut oil with a rich, nutty aroma for everyday cooking.',
    sizes:[{label:'500ml',price:450},{label:'1 Ltr',price:850}],
    image:'images/groundnut.jpeg',
    detail:'Our signature oil. Fresh groundnut kernels are pressed slowly in a wooden ghani at low temperature, keeping the natural nutty aroma, golden colour and vitamin E intact. A dependable everyday oil for frying, tadka and daily meals.',
    seeds:['100% sun-dried groundnut kernels','Wooden ghani pressed below 40°C','No refining or bleaching','Unfiltered, naturally settled','No preservatives or additives'],
    benefits:['Ideal for everyday cooking & frying','Rich in natural vitamin E','Heart-friendly good fats (MUFA & PUFA)','Distinct nutty aroma & taste','Cholesterol-free & chemical-free']
  },
  {
    id:'coconut-oil', name:'Cold-Pressed Coconut Oil', category:'Kitchen', featured:true,
    short:'Aromatic cold-pressed coconut oil for cooking, hair and skin care.',
    sizes:[{label:'200ml',price:200},{label:'400ml',price:400},{label:'500ml',price:500},{label:'1 Ltr',price:900}],
    image:'images/coconut.jpeg',
    detail:'Pressed from fresh, mature coconuts within hours of de-husking. Cold-pressing preserves the gentle coconut aroma and the natural MCT fats this oil is loved for. Equally at home in your kitchen and your dressing table.',
    seeds:['Fresh mature coconut copra','Cold pressed below 40°C','No refining or heating','Naturally settled, no filtering aids','No preservatives or additives'],
    benefits:['Rich in natural MCT fats','Great for sautéing & South Indian cooking','Nourishes hair & scalp','Gentle moisturiser for skin','100% edible-grade & chemical-free']
  },
  {
    id:'sesame-oil', name:'Sesame (Gingelly) Oil', category:'Kitchen', featured:true,
    short:'Traditional gingelly oil with a deep, toasty aroma — the taste of classic home cooking.',
    sizes:[{label:'200ml',price:300},{label:'500ml',price:650},{label:'1 Ltr',price:1200}],
    image:'images/sesame.jpeg',
    detail:'The grandmother of all Indian oils. Roasted-style aroma, deep amber colour and the warmth only real gingelly oil brings to pickles, dosa batter and traditional dishes. Naturally rich in sesamol, a powerful antioxidant.',
    seeds:['Premium dried sesame seeds','Wooden ghani pressed below 40°C','No refining or blending','Naturally settled','No preservatives or additives'],
    benefits:['Signature aroma for traditional dishes','Naturally rich in antioxidants (sesamol)','Supports warm oil massages','Balances Vata in Ayurvedic practice','Perfect for pickles & podis']
  },
  {
    id:'mustard-oil', name:'Cold-Pressed Mustard Oil', category:'Kitchen', featured:true,
    short:'Pungent, sharp kachi ghani mustard oil for curries, pickles and fries.',
    sizes:[{label:'1 Ltr',price:350},{label:'2 Ltr',price:700},{label:'5 Ltr',price:1750}],
    image:'images/mustard.jpeg',
    detail:'Kachi ghani mustard oil with the sharp, familiar pungency that makes Bengali and North Indian dishes sing. Cold-pressing keeps its natural allyl isothiocyanate and plant omega-3s exactly where they should be.',
    seeds:['Bold mustard seeds (rai)','Kachi ghani cold pressed','No refining or heating','Naturally settled','No preservatives or additives'],
    benefits:['Natural plant omega-3 (ALA)','Classic pungency for pickles & curries','Ideal for deep frying & wok cooking','Natural antibacterial properties','Strong aroma, zero blending']
  },
  {
    id:'almond-oil', name:'Cold-Pressed Almond Oil', category:'Skin & Hair', featured:true,
    short:'Sweet almond oil for glowing skin, stronger hair and gentle massage.',
    sizes:[{label:'100ml',price:500},{label:'250ml',price:1250},{label:'500ml',price:2200}],
    image:'images/almond.jpeg',
    detail:'A kitchen-grade, cold-pressed sweet almond oil prized by generations for skin, hair and massage. Light, vitamin-E rich and easily absorbed — also food-safe for drizzling and baking.',
    seeds:['Sweet almond kernels','Cold pressed below 40°C','No mineral oil or blending','Food-grade & cosmetic-grade','No preservatives or fragrance'],
    benefits:['Deep, gentle skin moisturiser','Strengthens hair & soothes scalp','Rich in natural vitamin E','Ideal for baby massage','Food-safe & multipurpose']
  }
];

/* ============================================================ */
const INR = n => '₹' + Number(n).toLocaleString('en-IN');

function waLink(message){
  return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
}
function productOrderMessage(p, v){
  return "Hello Grace Mills! I would like to place an order for the following product:\n\n" + p.name + "\nSize: " + v.label + "\nPrice: " + INR(v.price) + "\nPlease confirm availability and delivery. Thank you!";
}
/* reuse the modal's WhatsApp icon on the card order buttons */
const WA_ICON = (document.querySelector('#mWa svg')||{outerHTML:''}).outerHTML;

/* ---------- render product cards ---------- */
function productCardHTML(p){
  return ''
  + '<article class="prod-card reveal" data-id="'+p.id+'" tabindex="0" role="button" aria-label="View details of '+p.name+'">'
    + '<div class="prod-img">'
      + (p.featured?'<span class="prod-badge">Bestseller</span>':'')
      + '<img src="'+p.image+'" alt="'+p.name+'" loading="lazy" />'
    + '</div>'
    + '<div class="prod-body">'
      + '<h3 class="prod-name">'+p.name+'</h3>'
      + '<p class="prod-desc">'+p.short+'</p>'
      + '<div class="prod-foot">'
        + '<span class="prod-price"><span class="cur">Price</span><span class="amt">'+INR(p.sizes[0].price)+'</span><span class="sz">/ '+p.sizes[0].label+'</span></span>'
        + '<span class="prod-view">View Details →</span>'
      + '</div>'
      + '<div class="prod-order">'
        + '<div class="card-size-label">Select Size</div>'
        + '<div class="card-sizes">'
          + p.sizes.map((v,i)=>'<button type="button" class="card-size-btn'+(i===0?' active':'')+'" data-size-idx="'+i+'" aria-label="Select size '+v.label+'">'+v.label+' — '+INR(v.price)+'</button>').join('')
        + '</div>'
        + '<a class="btn btn-wa card-order-btn" href="'+waLink(productOrderMessage(p,p.sizes[0]))+'" target="_blank" rel="noopener">'+WA_ICON+'Order on WhatsApp</a>'
      + '</div>'
    + '</div>'
  + '</article>';
}
function renderProducts(){
  const grid=document.getElementById('prodGrid');
  grid.innerHTML = PRODUCTS.map(productCardHTML).join('');
  attachCardEvents();
  attachCardOrderEvents();
  observeReveals();
}

/* ---------- card click → open modal ---------- */
function attachCardEvents(sel){
  document.querySelectorAll(sel||'.prod-card[data-id]').forEach(el=>{
    if(el.dataset.bound) return; el.dataset.bound='1';
    const open=()=>openModal(el.dataset.id);
    el.addEventListener('click',open);
    el.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault();open();} });
  });
}

/* ---------- card quick order: size pills + WhatsApp button (no modal) ---------- */
function attachCardOrderEvents(){
  document.querySelectorAll('.prod-card[data-id]').forEach(card=>{
    if(card.dataset.orderBound) return; card.dataset.orderBound='1';
    const p=PRODUCTS.find(x=>x.id===card.dataset.id); if(!p) return;
    const orderBtn=card.querySelector('.card-order-btn');
    card.querySelectorAll('.card-size-btn').forEach(btn=>{
      btn.addEventListener('click',e=>{
        e.stopPropagation(); /* don't open the details modal */
        const v=p.sizes[Number(btn.dataset.sizeIdx)]; if(!v) return;
        card.querySelectorAll('.card-size-btn').forEach(b=>b.classList.toggle('active', b===btn));
        const amt=card.querySelector('.prod-price .amt'); if(amt) amt.textContent=INR(v.price);
        const sz=card.querySelector('.prod-price .sz'); if(sz) sz.textContent='/ '+v.label;
        if(orderBtn) orderBtn.href=waLink(productOrderMessage(p,v));
      });
    });
    /* let WhatsApp open in a new tab, but don't also open the modal */
    if(orderBtn) orderBtn.addEventListener('click',e=>{ e.stopPropagation(); });
  });
}

/* ---------- modal ---------- */
const modal=document.getElementById('modal');
function selectVariant(p, idx){
  const v=p.sizes[idx];
  document.querySelectorAll('#mSizes .m-size-btn').forEach((b,i)=>b.classList.toggle('active', i===idx));
  document.getElementById('mPrice').textContent=INR(v.price);
  document.getElementById('mWa').href=waLink(productOrderMessage(p, v));
}
function openModal(id){
  const p=PRODUCTS.find(x=>x.id===id); if(!p) return;
  document.getElementById('mImg').src=p.image;
  document.getElementById('mImg').alt=p.name;
  const badge=document.getElementById('mBadge');
  badge.textContent = p.featured?'Bestseller':'';
  badge.style.display = p.featured?'block':'none';
  document.getElementById('mName').textContent=p.name;
  document.getElementById('mDesc').textContent=p.detail;
  document.getElementById('mIng').innerHTML=p.seeds.map(i=>'<li>'+i+'</li>').join('');
  document.getElementById('mBen').innerHTML=p.benefits.map(i=>'<li>'+i+'</li>').join('');
  const sizesEl=document.getElementById('mSizes');
  sizesEl.innerHTML='';
  p.sizes.forEach((v,i)=>{
    const b=document.createElement('button');
    b.type='button';
    b.className='m-size m-size-btn';
    b.textContent=v.label+' — '+INR(v.price);
    b.addEventListener('click',()=>selectVariant(p,i));
    sizesEl.appendChild(b);
  });
  selectVariant(p,0);
  modal.classList.add('open'); modal.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
}
function closeModal(){
  modal.classList.remove('open'); modal.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
}
modal.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',closeModal));
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&modal.classList.contains('open')) closeModal(); });

/* ---------- nav: scroll style + active link ---------- */
const nav=document.getElementById('nav');
const navLinks=document.getElementById('navLinks');
function onScroll(){ nav.classList.toggle('scrolled', window.scrollY>40); }
window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

const sections=[...document.querySelectorAll('section[id]')];
const navAnchors=[...navLinks.querySelectorAll('a')];
window.addEventListener('scroll',()=>{
  let cur='home'; const y=window.scrollY+120;
  sections.forEach(s=>{ if(y>=s.offsetTop) cur=s.id; });
  navAnchors.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur));
},{passive:true});

/* ---------- reveal on scroll ---------- */
let io;
function observeReveals(){
  if(!io){
    io=new IntersectionObserver(entries=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{threshold:.12, rootMargin:'0px 0px -40px 0px'});
  }
  document.querySelectorAll('.reveal:not(.in)').forEach(el=>io.observe(el));
}

/* ---------- number count-up (on page open) ---------- */
function animateCounters(){
  const els=[...document.querySelectorAll('[data-count]')];
  if(!els.length) return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; /* final values already in markup */
  const DURATION=1500;
  els.forEach((el,i)=>{
    const target=parseInt(el.dataset.count,10)||0;
    const suffix=el.dataset.suffix||'';
    setTimeout(()=>{
      const start=performance.now();
      function tick(now){
        const p=Math.min((now-start)/DURATION,1);
        const eased=1-Math.pow(1-p,3); /* easeOutCubic */
        el.textContent=Math.round(target*eased)+suffix;
        if(p<1) requestAnimationFrame(tick); else el.textContent=target+suffix;
      }
      requestAnimationFrame(tick);
    }, i*180);
  });
}

/* ---------- init ---------- */
renderProducts();
observeReveals();
animateCounters();
