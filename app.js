// ----- Data -----
// ===== NEW PRODUCT LIST =====
const PRODUCTS = [
  {
    id: 'r01',
    title: 'Yonex Nanoflare 700 (Racket)',
    category: 'racket',
    price: 11999,
    desc: 'Lightweight control racket — excellent repulsion and quick handling for singles & doubles.',
    img: 'https://images.unsplash.com/photo-1526403224740-5c5ae39d0e4c?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'r02',
    title: 'Victor Thruster K 9900 (Racket)',
    category: 'racket',
    price: 13999,
    desc: 'High-power frame for aggressive smashers. Stiff shaft for extra power.',
    img: 'https://images.unsplash.com/photo-1534367618495-09a4f6c6b2e5?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 's01',
    title: 'Yonex Aerosensa Feather Shuttle (12 pcs)',
    category: 'shuttle',
    price: 899,
    desc: 'Premium feather shuttlecocks — match grade, consistent flight and durability.',
    img: 'https://images.unsplash.com/photo-1509228627153-2d2d6f9f8b5b?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 's02',
    title: 'Li-Ning Synthetic Shuttle (12 pcs)',
    category: 'shuttle',
    price: 499,
    desc: 'Durable synthetic shuttles for training and practice sessions.',
    img: 'https://images.unsplash.com/photo-1542652734-9f9d2a3fde59?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'g01',
    title: 'Badminton Racket Grip (3 pcs)',
    category: 'accessory',
    price: 249,
    desc: 'Specifically a badminton racket grip — sweat-absorbent, tacky feel, fits most badminton rackets (3 grips per pack).',
    img: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'p01',
    title: '12-Week Training Plan (PDF)',
    category: 'plan',
    price: 799,
    desc: 'Structured 12-week badminton training plan with drills, weekly focuses and progress checks.',
    img: 'https://images.unsplash.com/photo-1549921296-3d2bfa3c9f3b?auto=format&fit=crop&w=1000&q=80'
  }
];



const INR = n => '₹' + n.toLocaleString('en-IN');
const getCart = () => JSON.parse(localStorage.getItem('bb_cart') || '{}');
const saveCart = c => { localStorage.setItem('bb_cart', JSON.stringify(c)); refresh(); };

// ----- Elements -----
const grid = document.getElementById('grid');
const filterSel = document.getElementById('filter');
const search = document.getElementById('q');
const drawer = document.getElementById('drawer');
const items = document.getElementById('items');
const sum = document.getElementById('sum');
const count = document.getElementById('cart-count');
const modal = document.getElementById('modal');
const mbody = document.getElementById('mbody');
const mtitle = document.getElementById('mtitle');
const pay = document.getElementById('pay');
const form = document.getElementById('form');
const result = document.getElementById('result');

// ----- Render products -----
function renderProducts(){
  const f = filterSel.value; const q = (search.value||'').toLowerCase();
  grid.innerHTML = '';
  const list = PRODUCTS.filter(p => (f==='all'||p.category===f) && (p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)));
  if(!list.length){ grid.innerHTML = '<p class="note">No products match.</p>'; return; }
  list.forEach(p=>{
    const card = document.createElement('div'); card.className = 'card product';
    card.innerHTML = `
      <div class="media"><img src="${p.img}" alt="${p.title}"></div>
      <h4>${p.title}</h4>
      <p class="note">${p.desc}</p>
      <div class="price">${INR(p.price)}</div>
      <div class="actions">
        <button class="btn small" data-add="${p.id}">Add</button>
        <button class="btn ghost small" data-detail="${p.id}">Details</button>
      </div>`;
    grid.appendChild(card);
  });
}

// ----- Cart UI -----
function renderCart(){
  const c = getCart();
  const ids = Object.keys(c);
  count.textContent = ids.reduce((s,k)=>s + c[k], 0);
  if(!ids.length){ items.innerHTML = '<p class="note">Your cart is empty.</p>'; sum.textContent = 'Subtotal: ₹0'; return; }
  items.innerHTML = '';
  let subtotal = 0;
  ids.forEach(id=>{
    const p = PRODUCTS.find(x=>x.id===id); if(!p) return;
    const q = c[id]; subtotal += p.price*q;
    const row = document.createElement('div'); row.className='row';
    row.innerHTML = `
      <div style="display:flex;gap:.6rem;align-items:center">
        <img src="${p.img}" alt="${p.title}" style="width:56px;height:40px;object-fit:cover;border-radius:6px;border:1px solid var(--border)">
        <div>
          <div>${p.title}</div>
          <div class="note">${INR(p.price)}</div>
        </div>
      </div>
      <div>
        <input type="number" min="0" value="${q}" data-qty="${id}" class="input" style="width:70px">
        <button class="btn ghost small" data-rem="${id}">Remove</button>
      </div>`;
    items.appendChild(row);
  });
  sum.textContent = `Subtotal: ${INR(subtotal)}`;
}
function refresh(){ renderProducts(); renderCart(); }

// ----- Event handlers -----
document.addEventListener('click', e=>{
  const add = e.target.getAttribute('data-add');
  const det = e.target.getAttribute('data-detail');
  const rem = e.target.getAttribute('data-rem');
  if(add){
    const c = getCart(); c[add]=(c[add]||0)+1; saveCart(c);
  }
  if(det){ openDetail(det); }
  if(rem){
    const c = getCart(); delete c[rem]; saveCart(c);
  }
  if(e.target.id==='open-cart'){ drawer.classList.add('open'); drawer.setAttribute('aria-hidden','false'); }
  if(e.target.id==='close-cart'){ drawer.classList.remove('open'); drawer.setAttribute('aria-hidden','true'); }
});

document.addEventListener('change', e=>{
  const id = e.target.getAttribute('data-qty');
  if(id!=null){
    const v = Math.max(0, parseInt(e.target.value)||0);
    const c = getCart(); if(v===0) delete c[id]; else c[id]=v; saveCart(c);
  }
});

filterSel.onchange = renderProducts;
search.oninput = ()=>{ clearTimeout(window._t); window._t=setTimeout(renderProducts, 250); };

// ----- Details modal -----
function openDetail(id){
  const p = PRODUCTS.find(x=>x.id===id); if(!p) return;
  mtitle.textContent = p.title;
  mbody.innerHTML = `
    <div class="grid-2" style="gap:1rem">
      <div class="media"><img src="${p.img}" alt="${p.title}" style="height:240px"></div>
      <div>
        <p>${p.desc}</p>
        <p class="price">${INR(p.price)}</p>
        <div class="actions">
          <button class="btn" data-add="${p.id}">Add to cart</button>
          <button class="btn ghost" id="buy-now" data-add="${p.id}">Buy now</button>
        </div>
        ${p.category==='plan' ? `<p class="note" style="margin-top:.5rem">After the mock checkout you’ll see a confirmation. (In production, deliver your PDF here.)</p>` : ``}
      </div>
    </div>`;
  modal.classList.add('open'); modal.setAttribute('aria-hidden','false');
  document.getElementById('buy-now').onclick = ()=>{ const c=getCart(); c[p.id]=(c[p.id]||0)+1; saveCart(c); openPay(); closeModal(); };
}
function closeModal(){ modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); }
document.getElementById('mclose').onclick = closeModal;
modal.addEventListener('click', e=>{ if(e.target===modal) closeModal(); });

// ----- Checkout modal (mock) -----
function openPay(){ pay.classList.add('open'); pay.setAttribute('aria-hidden','false'); }
function closePay(){ pay.classList.remove('open'); pay.setAttribute('aria-hidden','true'); result.textContent=''; form.reset(); }
document.getElementById('checkout').onclick = openPay;
document.getElementById('pcancel').onclick = closePay;
document.getElementById('pclose').onclick = closePay;
pay.addEventListener('click', e=>{ if(e.target===pay) closePay(); });

form.onsubmit = (e)=>{
  e.preventDefault();
  result.textContent = 'Processing payment...';
  setTimeout(()=>{
    const c = getCart();
    localStorage.setItem('bb_orders', JSON.stringify([...(JSON.parse(localStorage.getItem('bb_orders')||'[]')), {id:'order_'+Date.now(), items:c}]));
    localStorage.removeItem('bb_cart');
    refresh();
    result.textContent = 'Payment successful! (Demo) — Order confirmed.';
    setTimeout(closePay, 1500);
  }, 900);
};

// ----- Init -----
refresh();
document.addEventListener('keydown', e=>{
  if(e.key==='Escape'){ closeModal(); closePay(); drawer.classList.remove('open'); drawer.setAttribute('aria-hidden','true'); }
});
