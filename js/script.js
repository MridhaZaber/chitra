const products = [
  {badge:"-30%",icon:"fa-microphone-lines",title:"Medodo Voice Charger",sub:"With Ipc Protection",price:"799",old:"999",rating:"4.8 (120)"},
  {badge:"-15%",icon:"fa-plug-circle-bolt",title:"60W Fast Charging",sub:"Data Cable",price:"495",old:"650",rating:"4.9 (68)"},
  {badge:"",icon:"fa-microphone",title:"K9 Wireless",sub:"Microphone",price:"600",old:"",rating:"4.7 (65)"},
  {badge:"",icon:"fa-print",title:"Mini Printer",sub:"Portable Wireless",price:"1,450",old:"",rating:"4.8 (48)"},
  {badge:"",icon:"fa-video",title:"Video Making Kit Set",sub:"Vlogging Kit",price:"1,890",old:"",rating:"4.9 (77)"},
  {badge:"",icon:"fa-video",title:"Video Making Kit Set",sub:"Vlogging Kit",price:"1,890",old:"",rating:"4.9 (77)"},
  {badge:"",icon:"fa-video",title:"Video Making Kit Set",sub:"Vlogging Kit",price:"1,890",old:"",rating:"4.9 (77)"},
  {badge:"",icon:"fa-video",title:"Video Making Kit Set",sub:"Vlogging Kit",price:"1,890",old:"",rating:"4.9 (77)"},

];

const grid = document.getElementById('productGrid');
grid.innerHTML = products.map(p => `
  <div class="col-lg-3 col-md-4 col-sm-6">
    <div class="product-card">
      ${p.badge?`<span class="product-badge">${p.badge}</span>`:''}
      <span class="product-wish"><i class="fa-regular fa-heart"></i></span>
      <div class="product-img"><i class="fa-solid ${p.icon}"></i></div>
      <div class="product-body">
        <div class="product-title">${p.title}</div>
        <div class="product-sub">${p.sub}</div>
        <div class="product-price">
          <div><span class="price-cur">৳ ${p.price}</span>${p.old?`<span class="price-old">৳${p.old}</span>`:''}</div>
          <span class="rating"><i class="fa-solid fa-star"></i> ${p.rating}</span>
        </div>
        <div class="product-btns">
          <button class="btn-cart">Add to Cart</button>
          <button class="btn-buy">Buy Now</button>
        </div>
      </div>
    </div>
  </div>
`).join('');

document.querySelectorAll('.tab-btn').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.tab-btn').forEach(x=>x.classList.remove('active'));
  b.classList.add('active');
}));

/* ===== Hero Slider ===== */
const heroSlides = [
  {
    title: 'Top Tech. Best Deals.',
    gradient: 'Upgrade',
    tail: ' Your Everyday',
    sub: 'Discover premium gadgets &amp; accessories<br>with up to 30% OFF!',
    icon: 'fa-headphones-simple',
    off: '30%'
  },
  {
    title: 'Smart Sound. Bigger Bass.',
    gradient: 'Wireless',
    tail: ' Freedom Everywhere',
    sub: 'Grab the latest earbuds &amp; speakers<br>at unbeatable prices!',
    icon: 'fa-headphones',
    off: '25%'
  },
  {
    title: 'Charge Fast. Live Faster.',
    gradient: 'Power',
    tail: ' In Your Pocket',
    sub: 'Premium power banks &amp; chargers<br>flat 20% OFF today!',
    icon: 'fa-bolt',
    off: '20%'
  },
  {
    title: 'Capture Every Moment.',
    gradient: 'Vlog',
    tail: ' Like A Pro',
    sub: 'Cameras, mics &amp; vlog kits<br>starting from ৳499 only!',
    icon: 'fa-camera-retro',
    off: '35%'
  }
];

const slidesEl = document.querySelector('#heroSlider .hero-slides');
const dotsEl = document.getElementById('heroDots');

slidesEl.innerHTML = heroSlides.map((s,i)=>`
  <div class="hero-slide ${i===0?'active':''}">
    <div class="row align-items-center h-100 g-0">
      <div class="col-md-6 p-5">
        <h1 class="hero-title">${s.title}<br><span class="text-gradient">${s.gradient}</span>${s.tail}</h1>
        <p class="hero-sub">${s.sub}</p>
        <div class="d-flex gap-3 mt-4">
          <button class="btn btn-shop-now">Shop Now <i class="fa-solid fa-caret-down"></i></button>
          <button class="btn btn-watch"><i class="fa-solid fa-circle-play"></i> Watch Video</button>
        </div>
      </div>
      <div class="col-md-6 position-relative text-center">
        <div class="hero-visual"><i class="fa-solid ${s.icon}"></i></div>
        <div class="off-badge">UP TO<br><strong>${s.off}</strong><br>OFF</div>
      </div>
    </div>
  </div>
`).join('');

dotsEl.innerHTML = heroSlides.map((_,i)=>`<span class="${i===0?'active':''}" data-idx="${i}"></span>`).join('');

let heroIdx = 0;
let heroTimer;
const slideEls = () => document.querySelectorAll('.hero-slide');
const dotEls = () => document.querySelectorAll('#heroDots span');

function goHero(n){
  heroIdx = (n + heroSlides.length) % heroSlides.length;
  slideEls().forEach((el,i)=>el.classList.toggle('active', i===heroIdx));
  dotEls().forEach((el,i)=>el.classList.toggle('active', i===heroIdx));
}
function startHero(){ heroTimer = setInterval(()=>goHero(heroIdx+1), 4000); }
function resetHero(){ clearInterval(heroTimer); startHero(); }

document.getElementById('heroPrev').addEventListener('click',()=>{goHero(heroIdx-1); resetHero();});
document.getElementById('heroNext').addEventListener('click',()=>{goHero(heroIdx+1); resetHero();});
dotEls().forEach(d=>d.addEventListener('click',e=>{goHero(+e.target.dataset.idx); resetHero();}));

const heroEl = document.getElementById('heroSlider');
heroEl.addEventListener('mouseenter',()=>clearInterval(heroTimer));
heroEl.addEventListener('mouseleave',startHero);
startHero();
