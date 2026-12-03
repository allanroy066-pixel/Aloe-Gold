(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>'KSh '+Math.round(n).toLocaleString('en-KE');
const ccf=n=>(+n||0).toFixed(3);
let S=window.STORE,D=null;
const V=()=>D||S;
const ui={cat:'all',q:'',sort:'default',cart:{},ov:null,last:null,imgs:{}};
const sha=async s=>{try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('ag:'+s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return 'p:'+btoa(unescape(encodeURIComponent(s)))}};
try{ui.cart=JSON.parse(localStorage.getItem('ag-cart')||'{}')}catch(e){}
const saveCart=()=>{try{localStorage.setItem('ag-cart',JSON.stringify(ui.cart))}catch(e){}};
const I={
 cart:'<path d="M5 7h14l-1.4 9.2a2 2 0 0 1-2 1.8H8.4a2 2 0 0 1-2-1.8L5 7Zm0 0L4.4 4H2M9 7V6a3 3 0 0 1 6 0v1"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
 lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',
 truck:'<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>',
 shield:'<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
 chat:'<path d="M4 5h16v11H9l-5 4V5Z"/>',phone:'<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
 leaf:'<path d="M12 21V9M12 21c-5-1-8-5-8-11 5 0 8 3 8 8M12 21c5-1 8-5 8-11-5 0-8 3-8 8"/>',
 chart:'<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16v4ZM13 7l4 4"/>',
 img:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m4 18 5-5 4 4 3-3 4 4"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'
};
const ic=(n,c='ico')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const imgSrc=id=>!id?'':(ui.imgs[id]||id);
const catOf=id=>V().categories.find(c=>c.id===id)||{name:'',shape:'jar'};
const prod=id=>V().products.find(p=>p.id===id);
const toast=m=>{const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),3200)};
const copy=async t=>{try{await navigator.clipboard.writeText(t);toast('Copied')}catch(e){toast('Select and copy: '+t)}};
const mkRef=()=>{const a='23456789ABCDEFGHJKMNPQRSTUVWXYZ';let r='';for(let i=0;i<6;i++)r+=a[Math.floor(Math.random()*a.length)];return r};
const digits=s=>String(s||'').replace(/\D/g,'');

/* product art (placeholder until a photo is uploaded) */
function art(p){
 const sh=catOf(p.cat).shape,code=esc(p.code);
 const lab=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="var(--surface)"/><text x="${x+w/2}" y="${y+h/2-4}" text-anchor="middle" font-size="7" letter-spacing="2" font-weight="700" fill="var(--gold-deep)" font-family="Manrope,sans-serif">NO.</text><text x="${x+w/2}" y="${y+h/2+16}" text-anchor="middle" font-size="24" font-weight="600" fill="var(--ink)" font-family="Cormorant Garamond,serif">${code}</text>`;
 let g='';
 if(sh==='bottle')g=`<rect x="86" y="20" width="28" height="26" rx="5" fill="var(--forest)"/><rect x="84" y="40" width="32" height="7" rx="3" fill="var(--gold)"/><rect x="62" y="46" width="76" height="140" rx="22" fill="var(--olive)"/><rect x="68" y="52" width="14" height="128" rx="7" fill="#fff" opacity=".16"/>${lab(72,92,56,62)}`;
 else if(sh==='tube')g=`<rect x="72" y="20" width="56" height="9" rx="2" fill="var(--forest)"/><path d="M72 29h56l-7 118H79z" fill="var(--olive)"/><path d="M80 34h8l-4 108h-6z" fill="#fff" opacity=".16"/>${lab(78,70,44,56)}<rect x="82" y="147" width="36" height="34" rx="6" fill="var(--gold)"/>`;
 else if(sh==='box')g=`<rect x="38" y="64" width="124" height="112" rx="8" fill="var(--olive)"/><rect x="32" y="48" width="136" height="26" rx="6" fill="var(--gold)"/><rect x="44" y="70" width="14" height="100" rx="6" fill="#fff" opacity=".14"/>${lab(62,98,76,56)}`;
 else g=`<rect x="54" y="46" width="92" height="30" rx="8" fill="var(--gold)"/><rect x="46" y="72" width="108" height="108" rx="20" fill="var(--olive)"/><rect x="52" y="80" width="12" height="92" rx="6" fill="#fff" opacity=".16"/>${lab(64,100,72,56)}`;
 return `<svg viewBox="0 0 200 200" role="img" aria-label="${esc(p.name)}"><ellipse cx="100" cy="188" rx="58" ry="6" fill="#000" opacity=".12"/>${g}</svg>`;
}
const pic=p=>p.img?`<img src="${esc(imgSrc(p.img))}" alt="${esc(p.name)}" loading="lazy">`:art(p);
const heroArt=()=>`<svg viewBox="0 0 400 410" fill="none" stroke="#D4A017" stroke-width="1.5" aria-hidden="true"><circle cx="200" cy="205" r="188" stroke-opacity=".35"/><circle cx="200" cy="205" r="150" stroke-opacity=".18"/><g fill="rgba(212,160,23,.07)"><path d="M200 372C168 292 150 186 200 34c50 152 32 258 0 338Z"/><path d="M200 372C140 322 88 230 94 112c56 56 98 160 106 260Z"/><path d="M200 372c60-50 112-142 106-260-56 56-98 160-106 260Z"/><path d="M200 372C122 350 52 300 32 218c70 20 142 80 168 154Z"/><path d="M200 372c78-22 148-72 168-154-70 20-142 80-168 154Z"/></g><g stroke-opacity=".5"><path d="M200 372V70"/><path d="M200 372C170 300 128 220 98 140"/><path d="M200 372c30-72 72-152 102-232"/></g></svg>`;

/* ---------- storefront ---------- */
function brandHTML(){const s=V().settings;
 return `<a class="brand" href="#top" aria-label="${esc(s.shopName)}">${s.logo?`<img src="${esc(imgSrc(s.logo))}" alt="">`:`<svg class="mark" viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22.5" stroke="var(--gold)" stroke-width="1.6"/><circle cx="24" cy="24" r="19" stroke="var(--gold)" stroke-width=".7" opacity=".55"/><path d="M11.5 36C14 24 18.5 15 24 9.5 23 21 19 30.5 11.5 36Z" fill="var(--olive)"/><path d="M36.5 36C34 24 29.5 15 24 9.5 25 21 29 30.5 36.5 36Z" fill="var(--olive)" opacity=".78"/><path d="M16.5 29.5Q24 24.5 31.5 29.5" stroke="var(--gold)" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="6.2" r="1.7" fill="var(--gold)"/><path d="M14 40h20" stroke="var(--gold)" stroke-width="1.2" stroke-linecap="round"/></svg>`}<span style="min-width:0"><b>${esc(s.shopName).toUpperCase()}</b><small>${esc(s.tagline)}</small></span></a>`}
function render(){
 const v=V(),s=v.settings,n=Object.values(ui.cart).reduce((a,b)=>a+b,0);
 const cats=v.categories.map(c=>{const L=v.products.filter(p=>p.cat===c.id),pr=L.filter(p=>p.price>0).map(p=>p.price);
  return `<button class="cat" data-act="gocat" data-id="${esc(c.id)}"><div class="art${c.img?' has-img':''}">${c.img?`<img src="${esc(imgSrc(c.img))}" alt="" loading="lazy">`:art({cat:c.id,code:L[0]?L[0].code:'',name:c.name})}</div><h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p><div class="meta"><span>${L.length} products</span><span>${pr.length?'from '+fmt(Math.min(...pr)):''}</span></div></button>`}).join('');
 $('#app').innerHTML=`<span id="top"></span>${D?'<div class="draftbar">Previewing your unsaved draft. Only you see this until you export and redeploy.</div>':''}
<header class="hdr"><div class="wrap">${brandHTML()}
 <nav class="nav" aria-label="Sections"><a href="#shop">Shop</a><a href="#categories">Categories</a><a href="#pay">How to pay</a><a href="#contact">Contact</a></nav>
 <div class="hact"><label class="searchbox">${ic('search')}<input id="q" type="search" placeholder="Search products or code" value="${esc(ui.q)}" aria-label="Search products"></label>
 <button class="iconbtn" data-act="cart" aria-label="Open cart">${ic('cart')}<span class="badge" id="cartn" ${n?'':'hidden'}>${n}</span></button></div></div></header>
<section class="hero" style="padding:0"><div class="wrap"><div><span class="eyebrow" style="color:var(--gold)">${esc(s.tagline)}</span><h1 style="margin-top:16px">${heroTitle(s.heroTitle)}</h1><p class="sub">${esc(s.heroSub)}</p>
 <div class="cta"><a class="btn" href="#shop">Shop the range</a><a class="btn ghost" href="#pay">How to pay</a></div></div>
 <div class="heroart">${s.heroImg?`<img src="${esc(imgSrc(s.heroImg))}" alt="">`:heroArt()}${s.heroPay?`<div class="paycard"><small>Pay with M-Pesa</small><strong>Paybill ${esc(s.paybill)}</strong><span>Account ${esc(s.account)}</span></div>`:''}</div></div></section>
<div class="trust"><div class="wrap"><div>${ic('leaf')}<span>Genuine Forever products<small>${esc(s.priceDate)}</small></span></div><div>${ic('phone')}<span>Pay by M-Pesa<small>Paybill ${esc(s.paybill)}</small></span></div><div>${ic('truck')}<span>Delivery in Kenya<small>${esc(s.location)}</small></span></div><div>${ic('chat')}<span>Order help on WhatsApp<small>Fast confirmation</small></span></div></div></div>
<section id="categories"><div class="wrap"><div class="sechead"><div><span class="eyebrow">Browse</span><h2>Shop by category</h2></div></div><div class="cats">${cats}</div></div></section>
<section id="shop" style="padding-top:0"><div class="shopbar"><div class="wrap"><div class="pills" id="pills"></div><select class="sel" id="sort" aria-label="Sort products"><option value="default">Featured order</option><option value="plow">Price: low to high</option><option value="phigh">Price: high to low</option><option value="az">Name A to Z</option></select></div></div>
 <div class="wrap" id="grid"></div></section>
<section class="how" id="pay"><div class="wrap"><div><span class="eyebrow" style="color:var(--gold)">Ordering</span><h2 style="margin-top:10px">Order in minutes, <em>pay with M-Pesa.</em></h2>
 <div class="steps"><div><span><b>Choose your products</b><br>Add them to your cart and enter your delivery details.</span></div><div><span><b>Pay by M-Pesa Paybill</b><br>Use the Paybill and account number shown here, with your order total.</span></div><div><span><b>Send us your order</b><br>Share the order and M-Pesa message on WhatsApp. We confirm and arrange delivery.</span></div></div></div>
 <div class="paybox"><div class="row"><div><small>Business number (Paybill)</small><br><strong>${esc(s.paybill)}</strong></div><button class="copy" data-act="copy" data-v="${esc(s.paybill)}">Copy</button></div>
 <div class="row"><div><small>Account number</small><br><strong>${esc(s.account)}</strong></div><button class="copy" data-act="copy" data-v="${esc(s.account)}">Copy</button></div>
 <div class="row"><div><small>M-Pesa path</small><br><span>Lipa na M-Pesa › Pay Bill</span></div></div></div></div></section>
<footer id="contact"><div class="wrap"><div><div class="brand" style="margin-bottom:12px;color:var(--on-forest)">${brandHTML().replace(/<a /,'<span ').replace(/<\/a>/,'</span>').replace('class="brand"','class="brand" style="pointer-events:none"')}</div><p style="max-width:42ch">${esc(s.delivery)}</p></div>
 <div><h5>Contact</h5><p>${esc(s.location)}</p>${s.phone?`<p>${esc(s.phone)}</p>`:''}${s.whatsapp?`<p><a href="https://wa.me/${digits(s.whatsapp)}" target="_blank" rel="noopener">WhatsApp ${esc(s.whatsapp)}</a></p>`:''}${s.email?`<p>${esc(s.email)}</p>`:''}</div>
 <div><h5>Pay</h5><p>M-Pesa Paybill ${esc(s.paybill)}</p><p>Account ${esc(s.account)}</p><p>Forever ID ${esc(s.foreverId)}</p></div>
 <div class="fine"><span>Independent Forever Business Owner. This is not the official Forever Living Products website. Prices in KSh, ${esc(s.priceDate.toLowerCase())}.</span></div></div></footer>`;
 $('#sort').value=ui.sort;pills();renderGrid();
}
function heroTitle(t){const w=String(t).trim().split(/\s+/);if(w.length<3)return esc(t);const k=Math.ceil(w.length/2);return esc(w.slice(0,k).join(' '))+' <em>'+esc(w.slice(k).join(' '))+'</em>'}
function pills(){const v=V();$('#pills').innerHTML=[{id:'all',name:'All'}].concat(v.categories).map(c=>`<button class="pill" aria-pressed="${ui.cat===c.id}" data-act="pill" data-id="${esc(c.id)}">${esc(c.name)}</button>`).join('')}
function cardHTML(p){
 const showCC=V().settings.showCC,q=ui.cart[p.id]||0;
 let act;
 if(p.price<=0)act=`<button class="btn sm ghost" data-act="enquire" data-id="${esc(p.id)}">Ask for price</button>`;
 else if(!p.stock)act=`<button class="btn sm ghost" disabled>Sold out</button>`;
 else if(q)act=`<div class="qty"><button data-act="dec" data-id="${esc(p.id)}" aria-label="Remove one">−</button><span>${q}</span><button data-act="inc" data-id="${esc(p.id)}" aria-label="Add one">+</button></div>`;
 else act=`<button class="btn sm" data-act="inc" data-id="${esc(p.id)}">Add to cart</button>`;
 return `<article class="card"><button class="pic" data-act="open" data-id="${esc(p.id)}" aria-label="View ${esc(p.name)}">${pic(p)}<span class="tag${p.featured?' feat':''}">${p.featured?'Popular':'No. '+esc(p.code)}</span>${showCC?`<span class="tag cc">${ccf(p.cc)} CC</span>`:''}</button><div class="body"><h4>${esc(p.name)}</h4><div class="foot">${p.price>0?`<span class="price">${fmt(p.price)}</span>`:'<span class="price na">Price on request</span>'}${act}</div></div></article>`}
function renderGrid(){
 const v=V(),q=ui.q.trim().toLowerCase();
 let L=v.products.filter(p=>(ui.cat==='all'||p.cat===ui.cat)&&(!q||p.name.toLowerCase().includes(q)||String(p.code)===q||String(p.code).startsWith(q)));
 const el=$('#grid');
 if(!L.length){el.innerHTML='<div class="empty">No products match. Try a different word or product code.</div>';return}
 if(ui.sort!=='default'||q){
  if(ui.sort==='plow')L.sort((a,b)=>a.price-b.price);else if(ui.sort==='phigh')L.sort((a,b)=>b.price-a.price);else if(ui.sort==='az')L.sort((a,b)=>a.name.localeCompare(b.name));
  el.innerHTML=`<div class="grid" style="margin-top:20px">${L.map(cardHTML).join('')}</div>`;return}
 el.innerHTML=v.categories.map(c=>{const l=L.filter(p=>p.cat===c.id);return l.length?`<div class="catblock"><header><h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p></header><div class="grid">${l.map(cardHTML).join('')}</div></div>`:''}).join('');
}
function refreshCart(){const n=Object.values(ui.cart).reduce((a,b)=>a+b,0),b=$('#cartn');if(b){b.textContent=n;b.hidden=!n}renderGrid();if(ui.ov==='cart')ovCart()}

/* ---------- cart & checkout ---------- */
const cartLines=()=>Object.entries(ui.cart).map(([id,q])=>({p:prod(id),q})).filter(l=>l.p&&l.q>0);
const cartTotal=()=>cartLines().reduce((a,l)=>a+l.p.price*l.q,0);
function setOv(html,cls=''){ui.ovcls=cls;$('#ov').innerHTML=html;document.body.style.overflow=html?'hidden':''}
function closeOv(){ui.ov=null;setOv('')}
function ovCart(){ui.ov='cart';const L=cartLines();
 setOv(`<div class="scrim" data-scrim><aside class="drawer" role="dialog" aria-label="Your cart"><header><h3>Your cart</h3><button class="iconbtn" data-act="closeov" aria-label="Close">${ic('x')}</button></header>
 <div class="items">${L.length?L.map(l=>`<div class="line"><div class="thumb">${pic(l.p)}</div><div><b>${esc(l.p.name)}</b><span class="note">${fmt(l.p.price)} each</span></div><div style="text-align:right"><div class="qty"><button data-act="dec" data-id="${esc(l.p.id)}">−</button><span>${l.q}</span><button data-act="inc" data-id="${esc(l.p.id)}">+</button></div><div class="price" style="font-size:14px;margin-top:6px">${fmt(l.p.price*l.q)}</div></div></div>`).join(''):'<div class="empty" style="margin-top:24px">Your cart is empty.</div>'}</div>
 <footer class="tot"><div class="sumrow"><span>Subtotal</span><span>${fmt(cartTotal())}</span></div><p class="note">${esc(V().settings.delivery)}</p><button class="btn" data-act="checkout" ${L.length?'':'disabled'}>Checkout</button></footer></aside></div>`)}
function ovCheckout(){ui.ov='checkout';const s=V().settings,t=cartTotal();
 setOv(`<div class="scrim center" data-scrim><div class="modal" role="dialog" aria-label="Checkout"><header><h3>Checkout</h3><button class="iconbtn" data-act="closeov" aria-label="Close">${ic('x')}</button></header><div class="pad" style="display:grid;gap:16px">
 <div class="fgrid"><label class="field">Full name<input id="ck-name" autocomplete="name"></label><label class="field">Phone (M-Pesa number)<input id="ck-phone" inputmode="tel" autocomplete="tel" placeholder="07xx xxx xxx"></label>
 <label class="field full">Delivery location<input id="ck-loc" placeholder="Town, estate or pickup point"></label><label class="field full">Note (optional)<textarea id="ck-note"></textarea></label></div>
 <div class="callout">Order total <b>${fmt(t)}</b>. After you place the order we show the M-Pesa Paybill <b>${esc(s.paybill)}</b>, account <b>${esc(s.account)}</b>, to complete payment.</div>
 <div id="ck-err" class="bad note" role="alert"></div><button class="btn" data-act="place">Place order</button></div></div></div>`)}
function orderText(o){const s=V().settings;return `New order ${o.ref}\n`+o.items.map(i=>`${i.qty} x ${i.name} (No. ${i.code}) = ${fmt(i.price*i.qty)}`).join('\n')+`\nTotal: ${fmt(o.total)}\nName: ${o.customer.name}\nPhone: ${o.customer.phone}\nLocation: ${o.customer.loc}${o.customer.note?'\nNote: '+o.customer.note:''}\nPaid via Paybill ${s.paybill}, account ${s.account}. M-Pesa code: `}
async function place(){
 const name=$('#ck-name').value.trim(),phone=$('#ck-phone').value.trim(),loc=$('#ck-loc').value.trim();
 if(!name||digits(phone).length<9||!loc){$('#ck-err').textContent='Enter your name, a valid phone number and your delivery location.';return}
 const L=cartLines();if(!L.length)return;
 const ref='AG-'+mkRef();
 const o={ref,createdAt:Date.now(),customer:{name,phone,loc,note:$('#ck-note').value.trim()},items:L.map(l=>({id:l.p.id,code:l.p.code,name:l.p.name,qty:l.q,price:l.p.price,cc:l.p.cc})),total:cartTotal(),cc:L.reduce((a,l)=>a+l.p.cc*l.q,0),status:'pending',channel:'online'};
 ui.saved=false;
 
 ui.last=o;ui.cart={};saveCart();render();ovDone();
}
function ovDone(){ui.ov='done';const o=ui.last,s=V().settings,msg=orderText(o);
 const wa=digits(s.whatsapp)?`<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${digits(s.whatsapp)}?text=${encodeURIComponent(msg)}">Send order on WhatsApp</a>`:'';
 setOv(`<div class="scrim center" data-scrim><div class="modal" role="dialog" aria-label="Order placed"><header><h3>Order ${esc(o.ref)}</h3><button class="iconbtn" data-act="closeov" aria-label="Close">${ic('x')}</button></header><div class="pad" style="display:grid;gap:16px">
 <p><b>Step 1.</b> Pay <b>${fmt(o.total)}</b> with M-Pesa: Lipa na M-Pesa › Pay Bill.</p>
 <div class="paybox" style="background:var(--forest);color:var(--on-forest)"><div class="row"><div><small>Business number</small><br><strong>${esc(s.paybill)}</strong></div><button class="copy" data-act="copy" data-v="${esc(s.paybill)}">Copy</button></div><div class="row"><div><small>Account number</small><br><strong>${esc(s.account)}</strong></div><button class="copy" data-act="copy" data-v="${esc(s.account)}">Copy</button></div><div class="row"><div><small>Amount</small><br><strong>${fmt(o.total)}</strong></div><button class="copy" data-act="copy" data-v="${Math.round(o.total)}">Copy</button></div></div>
 <p><b>Step 2.</b> ${wa?'Send your order to us on WhatsApp together with the M-Pesa confirmation message.':'Copy your order details below and send them to us with the M-Pesa confirmation message.'} Your order is confirmed once we match your payment.</p>
 <div style="display:flex;gap:10px;flex-wrap:wrap">${wa}<button class="btn ghost" data-act="copyorder">Copy order details</button></div>
 ${!wa&&!s.phone?'<p class="note">Please send your order reference and M-Pesa confirmation to the shop owner.</p>':''}</div></div></div>`)}
function ovProduct(id){const p=prod(id);if(!p)return;ui.ov='product';const c=catOf(p.cat),showCC=V().settings.showCC,q=ui.cart[p.id]||0;
 setOv(`<div class="scrim center" data-scrim><div class="modal" role="dialog" aria-label="${esc(p.name)}"><div class="pm"><div class="pic">${pic(p)}</div><div class="info"><div style="display:flex;justify-content:space-between;align-items:center"><span class="eyebrow">${esc(c.name)} · No. ${esc(p.code)}</span><button class="iconbtn" data-act="closeov" aria-label="Close">${ic('x')}</button></div>
 <h2>${esc(p.name)}</h2><p class="price" style="font-size:26px">${p.price>0?fmt(p.price):'Price on request'}</p>${showCC?`<p class="note">${ccf(p.cc)} CC</p>`:''}
 <p style="color:var(--mute)">${esc(p.desc||c.blurb)}</p><div style="margin-top:auto;display:flex;gap:10px;flex-wrap:wrap">${p.price>0&&p.stock?(q?`<div class="qty"><button data-act="dec" data-id="${esc(p.id)}" data-re="1">−</button><span>${q}</span><button data-act="inc" data-id="${esc(p.id)}" data-re="1">+</button></div><button class="btn" data-act="cart">View cart</button>`:`<button class="btn" data-act="inc" data-id="${esc(p.id)}" data-re="1">Add to cart</button>`):`<button class="btn" data-act="enquire" data-id="${esc(p.id)}">${p.price>0?'Sold out. Ask when back':'Ask for price'}</button>`}</div></div></div></div></div>`)}
function enquire(id){const p=prod(id),s=V().settings,m=`Hello, I would like to ask about ${p.name} (No. ${p.code}).`;
 if(digits(s.whatsapp))window.open(`https://wa.me/${digits(s.whatsapp)}?text=${encodeURIComponent(m)}`,'_blank','noopener');else{copy(m);toast('Message copied. Send it to the shop on WhatsApp.')}}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
 const sc=e.target.closest('[data-scrim]');if(sc&&e.target===sc){closeOv();return}
 const t=e.target.closest('[data-act]');if(!t)return;const id=t.dataset.id,a=t.dataset.act;
 const A={
  cart:ovCart,checkout:ovCheckout,place,closeov:closeOv,
  open:()=>ovProduct(id),enquire:()=>enquire(id),
  inc:()=>{ui.cart[id]=(ui.cart[id]||0)+1;saveCart();refreshCart();if(ui.ov==='product')ovProduct(id)},
  dec:()=>{ui.cart[id]=Math.max(0,(ui.cart[id]||0)-1);if(!ui.cart[id])delete ui.cart[id];saveCart();refreshCart();if(ui.ov==='product')ovProduct(id)},
  pill:()=>{ui.cat=id;pills();renderGrid()},
  gocat:()=>{ui.cat=id;ui.q='';render();$('#shop').scrollIntoView()},
  copy:()=>copy(t.dataset.v),copyorder:()=>copy(orderText(ui.last))
 };
 if(A[a])A[a]();
});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='q'){ui.q=t.value;renderGrid()}});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='sort'){ui.sort=t.value;renderGrid()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(ui.ov)closeOv();}});

/* ---------- boot ---------- */
render();
})();
