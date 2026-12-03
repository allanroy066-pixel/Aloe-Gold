(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>'KSh '+Math.round(n).toLocaleString('en-KE');
const ccf=n=>(+n||0).toFixed(3);
let S=window.STORE,D=null;
const V=()=>D||S;
const ROLE={edit:false,owner:false,db:null,assets:null,art:null};
const ui={cat:'all',q:'',sort:'default',cart:{},ov:null,layer:null,tab:'products',selP:null,selC:null,dash:'this',dirty:false,del:null,orders:[],cfg:{ranks:[],ccRate:0,pointsPerCC:1},dbErr:'',sale:null,last:null,pick:null,psearch:'',imgs:{}};
const lget=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const lset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){toast('Could not save on this device. Storage may be full or blocked.');return false}};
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
 const staff=ROLE.edit||ROLE.owner;
 const cats=v.categories.map(c=>{const L=v.products.filter(p=>p.cat===c.id),pr=L.filter(p=>p.price>0).map(p=>p.price);
  return `<button class="cat" data-act="gocat" data-id="${esc(c.id)}"><div class="art${c.img?' has-img':''}">${c.img?`<img src="${esc(imgSrc(c.img))}" alt="" loading="lazy">`:art({cat:c.id,code:L[0]?L[0].code:'',name:c.name})}</div><h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p><div class="meta"><span>${L.length} products</span><span>${pr.length?'from '+fmt(Math.min(...pr)):''}</span></div></button>`}).join('');
 $('#app').innerHTML=`<span id="top"></span>${D?'<div class="draftbar">Previewing your unsaved draft. Only you see this until you export and redeploy.</div>':''}
<header class="hdr"><div class="wrap">${brandHTML()}
 <nav class="nav" aria-label="Sections"><a href="#shop">Shop</a><a href="#categories">Categories</a><a href="#pay">How to pay</a><a href="#contact">Contact</a></nav>
 <div class="hact"><label class="searchbox">${ic('search')}<input id="q" type="search" placeholder="Search products or code" value="${esc(ui.q)}" aria-label="Search products"></label>
 ${ROLE.edit?`<button class="btn ghost sm" data-act="studio">${ic('edit')} Studio</button>`:''}
 ${ROLE.owner?`<button class="btn ghost sm" data-act="dash">${ic('chart')} My business</button>`:''}
 ${ROLE.edit?`<button class="btn ghost sm" data-act="lock">Lock</button>`:''}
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
 <div class="fine"><span>Independent Forever Business Owner. This is not the official Forever Living Products website. Prices in KSh, ${esc(s.priceDate.toLowerCase())}.</span><button class="link" data-act="staff">Staff sign in</button></div></div></footer>`;
 $('#sort').value=ui.sort;pills();renderGrid();
}
function heroTitle(t){const w=String(t).trim().split(/\s+/);if(w.length<3)return esc(t);const k=Math.ceil(w.length/2);return esc(w.slice(0,k).join(' '))+' <em>'+esc(w.slice(k).join(' '))+'</em>'}
function pills(){const v=V();$('#pills').innerHTML=[{id:'all',name:'All'}].concat(v.categories).map(c=>`<button class="pill" aria-pressed="${ui.cat===c.id}" data-act="pill" data-id="${esc(c.id)}">${esc(c.name)}</button>`).join('')}
function cardHTML(p){
 const showCC=V().settings.showCC||ROLE.edit||ROLE.owner,q=ui.cart[p.id]||0;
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
 ${!wa&&!s.phone?'<p class="note">The shop owner can add a WhatsApp number in the Studio so this button appears.</p>':''}</div></div></div>`)}
function ovProduct(id){const p=prod(id);if(!p)return;ui.ov='product';const c=catOf(p.cat),showCC=V().settings.showCC||ROLE.edit||ROLE.owner,q=ui.cart[p.id]||0;
 setOv(`<div class="scrim center" data-scrim><div class="modal" role="dialog" aria-label="${esc(p.name)}"><div class="pm"><div class="pic">${pic(p)}</div><div class="info"><div style="display:flex;justify-content:space-between;align-items:center"><span class="eyebrow">${esc(c.name)} · No. ${esc(p.code)}</span><button class="iconbtn" data-act="closeov" aria-label="Close">${ic('x')}</button></div>
 <h2>${esc(p.name)}</h2><p class="price" style="font-size:26px">${p.price>0?fmt(p.price):'Price on request'}</p>${showCC?`<p class="note">${ccf(p.cc)} CC · visible to staff${V().settings.showCC?'':' only'}</p>`:''}
 <p style="color:var(--mute)">${esc(p.desc||c.blurb)}</p><div style="margin-top:auto;display:flex;gap:10px;flex-wrap:wrap">${p.price>0&&p.stock?(q?`<div class="qty"><button data-act="dec" data-id="${esc(p.id)}" data-re="1">−</button><span>${q}</span><button data-act="inc" data-id="${esc(p.id)}" data-re="1">+</button></div><button class="btn" data-act="cart">View cart</button>`:`<button class="btn" data-act="inc" data-id="${esc(p.id)}" data-re="1">Add to cart</button>`):`<button class="btn" data-act="enquire" data-id="${esc(p.id)}">${p.price>0?'Sold out. Ask when back':'Ask for price'}</button>`}</div></div></div></div></div>`)}
function enquire(id){const p=prod(id),s=V().settings,m=`Hello, I would like to ask about ${p.name} (No. ${p.code}).`;
 if(digits(s.whatsapp))window.open(`https://wa.me/${digits(s.whatsapp)}?text=${encodeURIComponent(m)}`,'_blank','noopener');else{copy(m);toast('Message copied. Send it to the shop on WhatsApp.')}}

/* ---------- staff access ---------- */
function layerAccess(){ui.layer='access';const has=!!lget('ag-pass',''),f=(id,l)=>`<label class="field">${l}<input id="${id}" type="password" autocomplete="${has?'current-password':'new-password'}"></label>`;
 $('#studio').innerHTML=`<div class="scrim center" data-scrim style="z-index:90"><div class="modal" style="width:min(460px,100%)"><header><h3>${has?'Staff sign in':'Create a staff passcode'}</h3><button class="iconbtn" data-act="closelayer" aria-label="Close">${ic('x')}</button></header><div class="pad" style="display:grid;gap:12px">
 <p class="note">${has?'Enter your passcode to open the Studio and My business.':'Choose a passcode of at least 4 characters. It is kept on this device only.'}</p>${f('pw','Passcode')}${has?'':f('pw2','Confirm passcode')}<div id="pw-err" class="bad note" role="alert"></div><button class="btn" data-act="unlock">${has?'Sign in':'Save passcode and sign in'}</button>
 <p class="note">This lock keeps the editing tools out of sight. It is not a security boundary, because the shop is a static site.</p></div></div></div>`;document.body.style.overflow='hidden';setTimeout(()=>{const i=$('#pw');i&&i.focus()},50)}
async function unlock(){const has=lget('ag-pass',''),pw=$('#pw').value;
 if(pw.length<4){$('#pw-err').textContent='Use at least 4 characters.';return}
 if(has){if(await sha(pw)!==has){$('#pw-err').textContent='That passcode is not right.';return}}
 else{if(pw!==$('#pw2').value){$('#pw-err').textContent='The two passcodes do not match.';return}lset('ag-pass',await sha(pw))}
 try{sessionStorage.setItem('ag-admin','1')}catch(e){}
 enterStaff();ui.layer=null;$('#studio').innerHTML='';document.body.style.overflow='';render();toast('Signed in')}
function enterStaff(){ROLE.edit=ROLE.owner=ROLE.assets=true;ui.orders=lget('ag-orders',[]);ui.cfg=Object.assign(ui.cfg,lget('ag-cfg',{}));const d=lget('ag-draft',null);if(d&&!D){D=d;ui.dirty=true}ui.imgs=lget('ag-imgs',{});ui.gh=Object.assign({repo:'allanroy066-pixel/Aloe-Gold',branch:'main',token:''},lget('ag-gh',{}))}
function lockStaff(){try{sessionStorage.removeItem('ag-admin')}catch(e){}ROLE.edit=ROLE.owner=ROLE.assets=false;D=null;ui.layer=null;$('#studio').innerHTML='';document.body.style.overflow='';render()}
function closeLayer(){ui.layer=null;$('#studio').innerHTML='';document.body.style.overflow='';render()}

/* ---------- studio (editor) ---------- */
const setPath=(o,p,v)=>{const k=p.split('.');let t=o;while(k.length>1)t=t[k.shift()];t[k[0]]=v};
let dt;const markDirty=()=>{ui.dirty=true;const b=$('#dirty');if(b)b.hidden=false;clearTimeout(dt);dt=setTimeout(()=>{if(D)lset('ag-draft',D)},400)};
function openStudio(){if(!D)D=JSON.parse(JSON.stringify(S));ui.layer='studio';if(!ui.selP)ui.selP=D.products[0]&&D.products[0].id;ui.selC=ui.selC||(D.categories[0]&&D.categories[0].id);renderStudio()}
function studioShell(inner){return `<div class="studio" role="dialog" aria-label="Studio"><header><h3>Studio</h3><span class="note" id="dirty" ${ui.dirty?'':'hidden'}>Draft kept on this device. Publish to make it live.</span><span class="sp"></span><button class="btn ghost sm" data-act="discard">Discard changes</button><button class="btn ghost sm" data-act="closestudio">Close</button><button class="btn ghost sm" data-act="export">Download zip</button><button class="btn sm" data-act="ghpub">Publish to GitHub</button></header>
 <div class="tabs" role="tablist">${[['products','Products'],['categories','Categories'],['shop','Shop and payment'],['publish','Publish']].map(t=>`<button class="tab" role="tab" aria-selected="${ui.tab===t[0]}" data-act="tab" data-id="${t[0]}">${t[1]}</button>`).join('')}</div><div class="main">${inner}</div></div>`}
function plistHTML(){const q=ui.psearch.toLowerCase();return D.products.filter(p=>!q||p.name.toLowerCase().includes(q)||String(p.code).includes(q)).map(p=>`<button class="li" data-act="selp" data-id="${esc(p.id)}" aria-current="${ui.selP===p.id}"><span class="t">${pic(p)}</span><span><b>${esc(p.name)}</b><small>No. ${esc(p.code)} · ${esc(catOf(p.cat).name)}</small></span><small>${p.price>0?fmt(p.price):'No price'}</small></button>`).join('')}
function uploadBlock(kind,cur,label,ph){return `<div class="imgbox"><div class="prev">${cur?`<img src="${esc(imgSrc(cur))}" alt="">`:ph}</div><div style="display:grid;gap:8px"><b style="font-size:14px">${label}</b>${ROLE.assets?`<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm" data-act="upload" data-kind="${kind}">${ic('img')} ${cur?'Replace image':'Upload image'}</button>${cur?`<button class="btn sm ghost" data-act="rmimg" data-kind="${kind}">Remove</button>`:''}</div><span class="note">Wide photos (4:3) suit category tiles; PNG with a transparent background suits products. Images are resized, and saved into the images folder when you export.</span>`:'<span class="note">Image upload is available to editors signed in to claude.ai.</span>'}</div></div>`}
function productForm(){const p=D.products.find(x=>x.id===ui.selP);if(!p)return '<div class="panel"><p>Select a product to edit, or add a new one.</p></div>';
 return `<div class="panel"><h4>${esc(p.name)}</h4>${uploadBlock('p:'+p.id,p.img,'Product image',art(p))}
 <div class="fgrid"><label class="field full">Product name<input data-pb="name" value="${esc(p.name)}"></label>
 <label class="field">Product code<input data-pb="code" value="${esc(p.code)}"></label><label class="field">Category<select data-pb="cat">${D.categories.map(c=>`<option value="${esc(c.id)}" ${c.id===p.cat?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>
 <label class="field">Retail price (KSh)<input data-pb="price" type="number" min="0" step="1" value="${p.price}"></label><label class="field">CC value<input data-pb="cc" type="number" min="0" step="0.001" value="${p.cc}"></label>
 <label class="field full">Description shown to shoppers<textarea data-pb="desc" placeholder="Short, factual description">${esc(p.desc)}</textarea></label></div>
 <div style="display:flex;gap:22px;flex-wrap:wrap"><label class="switch"><input type="checkbox" data-pb="stock" ${p.stock?'checked':''}> In stock</label><label class="switch"><input type="checkbox" data-pb="featured" ${p.featured?'checked':''}> Mark as popular</label></div>
 <div><button class="btn sm ghost" data-act="delp" style="${ui.del===p.id?'border-color:var(--bad);color:var(--bad)':''}">${ui.del===p.id?'Click again to delete':'Delete product'}</button></div></div>`}
function studioProducts(){return `<div class="split"><div class="list"><div class="lh"><input id="psearch" type="search" placeholder="Search products" value="${esc(ui.psearch)}" aria-label="Search products"><button class="btn sm" data-act="addp">${ic('plus')} Add</button></div><div class="ls" id="plist">${plistHTML()}</div></div><div id="pform">${productForm()}</div></div>`}
function studioCats(){return `<div style="max-width:900px;margin:0 auto;display:grid;gap:14px">${D.categories.map((c,i)=>`<div class="panel">${uploadBlock('c:'+c.id,c.img,'Category image (shown on the homepage tile)',art({cat:c.id,code:'',name:c.name}))}<div class="fgrid"><label class="field">Category name<input data-cb="${i}.name" value="${esc(c.name)}"></label><label class="field">Product shape (placeholder art)<select data-cb="${i}.shape">${['bottle','jar','tube','box'].map(s=>`<option ${c.shape===s?'selected':''}>${s}</option>`).join('')}</select></label><label class="field full">Short description<input data-cb="${i}.blurb" value="${esc(c.blurb)}"></label></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm ghost" data-act="cup" data-i="${i}" ${i?'':'disabled'}>Move up</button><button class="btn sm ghost" data-act="cdown" data-i="${i}" ${i<D.categories.length-1?'':'disabled'}>Move down</button><button class="btn sm ghost" data-act="cdel" data-i="${i}" ${D.products.some(p=>p.cat===c.id)?'disabled title="Move its products first"':''}>Delete</button></div></div>`).join('')}<div><button class="btn" data-act="addc">${ic('plus')} Add category</button></div></div>`}
function studioShop(){const s=D.settings,f=(k,l,t='text',ph='')=>`<label class="field">${l}<input data-sb="settings.${k}" type="${t}" value="${esc(s[k])}" placeholder="${esc(ph)}"></label>`;
 return `<div style="max-width:900px;margin:0 auto;display:grid;gap:16px">
 <div class="panel"><h4>Brand</h4>${uploadBlock('logo',s.logo,'Shop logo (optional)',ic('leaf'))}<div class="fgrid">${f('shopName','Shop name')}${f('tagline','Tagline')}</div></div>
 <div class="panel"><h4>Homepage</h4><div class="fgrid">${f('heroTitle','Headline')}<label class="field full">Introduction<textarea data-sb="settings.heroSub">${esc(s.heroSub)}</textarea></label></div>${uploadBlock('hero',s.heroImg,'Hero image (optional)',heroArt())}</div>
 <div class="panel"><h4>Payment details</h4><div class="fgrid">${f('paybill','M-Pesa Paybill number')}${f('account','Paybill account number')}${f('foreverId','Forever ID')}</div><p class="note">These appear on the homepage, in the cart confirmation and in the footer.</p></div>
 <div class="panel"><h4>Contact and delivery</h4><div class="fgrid">${f('whatsapp','WhatsApp number (with country code)','text','2547XXXXXXXX')}${f('phone','Phone')}${f('email','Email','email')}${f('location','Location')}<label class="field full">Delivery note<textarea data-sb="settings.delivery">${esc(s.delivery)}</textarea></label>${f('priceDate','Price list label')}</div></div>
 <div class="panel"><h4>Display</h4><label class="switch"><input type="checkbox" data-sb="settings.heroPay" ${s.heroPay?'checked':''}> Show the M-Pesa Paybill card on the homepage banner</label><label class="switch"><input type="checkbox" data-sb="settings.showCC" ${s.showCC?'checked':''}> Show CC values to shoppers (staff always see them)</label></div></div>`}
function studioPublish(){const g=ui.gh;return `<div style="max-width:760px;margin:0 auto;display:grid;gap:16px"><div class="panel"><h4>Publish to GitHub</h4>
 <p class="note">One click saves your changes (products, prices, photos, category images, payment details) to your GitHub repo as a single commit. Vercel then redeploys the site, usually within a minute.</p>
 <div class="fgrid"><label class="field">Repository (owner/name)<input data-gh="repo" value="${esc(g.repo)}"></label><label class="field">Branch<input data-gh="branch" value="${esc(g.branch)}"></label>
 <label class="field full">GitHub access token<input data-gh="token" type="password" autocomplete="off" value="${esc(g.token)}" placeholder="github_pat_..."></label></div>
 <div class="callout"><b>Create the token once:</b> GitHub, Settings, Developer settings, Fine-grained tokens, Generate new token. Under Repository access choose "Only select repositories" and pick this repo. Under Permissions set <b>Contents: Read and write</b>. Paste it above. It is kept on this device only, so use a token limited to this one repo.</div>
 <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-act="ghpub">Publish to GitHub</button></div><div id="gh-msg" class="note" role="status"></div></div></div>`}
function renderStudio(){const t=ui.tab;$('#studio').innerHTML=studioShell(t==='products'?studioProducts():t==='categories'?studioCats():t==='publish'?studioPublish():studioShop());document.body.style.overflow='hidden'}
function newId(){return 'n'+Date.now().toString(36)}
async function shrink(file,max=1100){if(file.type==='image/svg+xml')return file;
 const bmp=await createImageBitmap(file),k=Math.min(1,max/Math.max(bmp.width,bmp.height)),c=document.createElement('canvas');c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
 return await new Promise(r=>c.toBlob(b=>r(b&&b.size?b:file),'image/webp',.9))}
const slug=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'img';
const blobToData=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});
async function onFile(file){const kind=ui.pick;if(!file||!kind)return;toast('Processing image…');
 try{const b=await shrink(file),data=await blobToData(b),ext=b.type==='image/svg+xml'?'svg':b.type==='image/png'?'png':'webp';
  let name=kind==='logo'?'logo':kind==='hero'?'hero':kind.startsWith('c:')?'category-'+slug(kind.slice(2)):slug((D.products.find(x=>x.id===kind.slice(2))||{}).code||kind.slice(2));
  const path='images/'+name+'.'+ext;ui.imgs[path]=data;lset('ag-imgs',ui.imgs);
  if(kind==='logo')D.settings.logo=path;else if(kind==='hero')D.settings.heroImg=path;else if(kind.startsWith('c:')){const c=D.categories.find(x=>x.id===kind.slice(2));if(c)c.img=path}else{const p=D.products.find(x=>x.id===kind.slice(2));if(p)p.img=path}
  markDirty();renderStudio();toast('Image added to your draft. Export when ready.')}catch(e){toast('Could not use that image. Try a PNG or JPG.')}}
async function ghApi(path,opt={}){const g=ui.gh,r=await fetch('https://api.github.com/repos/'+g.repo+path,Object.assign({},opt,{headers:Object.assign({Authorization:'Bearer '+g.token,Accept:'application/vnd.github+json','Content-Type':'application/json'},opt.headers||{})}));
 if(!r.ok){let m='';try{m=(await r.json()).message}catch(e){}throw new Error(r.status===401?'The token was not accepted.':r.status===403||r.status===404?'No access to that repo with this token (check the repo name and Contents permission).':(m||'GitHub error '+r.status))}return r.json()}
async function ghPublish(){const g=ui.gh,msg=t=>{const m=$('#gh-msg');if(m)m.textContent=t;toast(t)};
 if(!g.token||!/^[^/\s]+\/[^/\s]+$/.test(g.repo||'')){ui.tab='publish';renderStudio();msg('Add your repository and access token first.');return}
 const st=D||S,files=[{path:'data/store.js',content:'window.STORE = '+JSON.stringify(st,null,2)+';\n',enc:'utf-8'}];
 const used=new Set([st.settings.logo,st.settings.heroImg].concat(st.products.map(p=>p.img)).concat(st.categories.map(c=>c.img)).filter(Boolean));
 used.forEach(p=>{const d=ui.imgs[p];if(d&&d.startsWith('data:'))files.push({path:p,content:d.split(',')[1],enc:'base64'})});
 const btns=$$('[data-act=ghpub]');btns.forEach(b=>b.disabled=true);
 try{msg('Publishing…');
  const ref=await ghApi('/git/ref/heads/'+encodeURIComponent(g.branch)),head=ref.object.sha,commit=await ghApi('/git/commits/'+head);
  const tree=[];for(const f of files){const b=await ghApi('/git/blobs',{method:'POST',body:JSON.stringify({content:f.content,encoding:f.enc})});tree.push({path:f.path,mode:'100644',type:'blob',sha:b.sha})}
  const nt=await ghApi('/git/trees',{method:'POST',body:JSON.stringify({base_tree:commit.tree.sha,tree})});
  const nc=await ghApi('/git/commits',{method:'POST',body:JSON.stringify({message:'Update shop from Studio',tree:nt.sha,parents:[head]})});
  await ghApi('/git/refs/heads/'+encodeURIComponent(g.branch),{method:'PATCH',body:JSON.stringify({sha:nc.sha})});
  S=JSON.parse(JSON.stringify(st));D=null;ui.dirty=false;try{localStorage.removeItem('ag-draft')}catch(e){}
  renderStudio();msg('Published. Vercel is redeploying; refresh the site in about a minute.');
 }catch(e){msg(e.message||'Could not publish.')}finally{btns.forEach(b=>b.disabled=false)}}
function download(name,blob){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
async function exportZip(){if(!window.JSZip){toast('The zip library did not load. Check your connection.');return}
 const z=new JSZip(),st=D||S;z.file('data/store.js','window.STORE = '+JSON.stringify(st,null,2)+';\n');
 const used=new Set([st.settings.logo,st.settings.heroImg].concat(st.products.map(p=>p.img)).concat(st.categories.map(c=>c.img)).filter(Boolean));let n=0;
 used.forEach(p=>{const d=ui.imgs[p];if(d&&d.startsWith('data:')){z.file(p,d.split(',')[1],{base64:true});n++}});
 z.file('README.txt','Unzip over your project folder so data/store.js and images/ replace the old ones, then redeploy (git push, or run: vercel --prod).\n');
 download('aloe-gold-update.zip',await z.generateAsync({type:'blob'}));toast('Exported. Unzip it into your project, then redeploy.')}
/* ---------- owner dashboard (private) ---------- */
const isPaid=o=>o.status==='paid'||o.status==='delivered';
function range(k){const d=new Date(),y=d.getFullYear(),m=d.getMonth();return k==='this'?[new Date(y,m,1).getTime(),Infinity]:k==='last'?[new Date(y,m-1,1).getTime(),new Date(y,m,1).getTime()]:[0,Infinity]}
function stats(k){const [a,b]=range(k),L=ui.orders.filter(o=>o.createdAt>=a&&o.createdAt<b);const P=L.filter(isPaid),pend=L.filter(o=>o.status==='pending');
 return {L,sales:P.reduce((x,o)=>x+o.total,0),cc:P.reduce((x,o)=>x+o.cc,0),pcc:pend.reduce((x,o)=>x+o.cc,0),n:P.length,pn:pend.length}}
function monthBars(){const out=[],d=new Date();for(let i=5;i>=0;i--){const a=new Date(d.getFullYear(),d.getMonth()-i,1).getTime(),b=new Date(d.getFullYear(),d.getMonth()-i+1,1).getTime();
 out.push({l:new Date(a).toLocaleString('en',{month:'short'}),v:ui.orders.filter(o=>isPaid(o)&&o.createdAt>=a&&o.createdAt<b).reduce((x,o)=>x+o.cc,0)})}return out}
function dashHTML(){const st=stats(ui.dash),cfg=ui.cfg,pts=st.cc*(+cfg.pointsPerCC||1),com=st.cc*(+cfg.ccRate||0),bars=monthBars(),mx=Math.max(...bars.map(b=>b.v),.001);
 const ranks=(cfg.ranks||[]).slice().sort((a,b)=>a.cc-b.cc),next=ranks.find(r=>r.cc>st.cc);
 const rk=ranks.length?ranks.map(r=>{const pc=Math.min(100,st.cc/(r.cc||1)*100),done=st.cc>=r.cc;return `<div class="rank ${done?'done':''}"><div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(r.name)}</b><span class="note">${ccf(Math.min(st.cc,r.cc))} / ${ccf(r.cc)} CC${done?'':' · '+ccf(r.cc-st.cc)+' to go'}</span></div><div class="prog"><i style="width:${pc}%"></i></div></div>`}).join(''):'<p class="note">No rank requirements yet. Add them below once you have them. Progress then shows here automatically.</p>';
 const rows=ui.orders.slice().sort((a,b)=>b.createdAt-a.createdAt).map(o=>`<tr><td><b>${esc(o.ref)}</b><br><span class="note">${new Date(o.createdAt).toLocaleDateString('en-KE',{day:'numeric',month:'short',year:'numeric'})} · ${esc(o.channel==='online'?'Website':'Recorded')}</span></td><td>${esc((o.customer||{}).name)}<br><span class="note">${esc((o.customer||{}).phone||'')}</span></td><td>${(o.items||[]).map(i=>`${i.qty} × ${esc(i.name)}`).join('<br>')}</td><td>${fmt(o.total)}</td><td>${ccf(o.cc)}</td><td><select class="sel" data-os="${esc(o.id)}" aria-label="Order status">${['pending','paid','delivered','cancelled'].map(s=>`<option ${o.status===s?'selected':''}>${s}</option>`).join('')}</select></td></tr>`).join('');
 return `<div class="studio" role="dialog" aria-label="My business"><header><h3>My business</h3><span class="note">${ic('lock','ico" style="width:14px;height:14px;vertical-align:-2px')} Private to this device</span><span class="sp"></span><button class="btn ghost sm" data-act="backup">Backup</button><button class="btn ghost sm" data-act="restore">Restore</button><button class="btn sm" data-act="sale">${ic('plus')} Record a sale</button><button class="btn ghost sm" data-act="closelayer">Close</button></header>
 <div class="main"><div class="dash"><div class="callout">Your records are stored in this browser only. Use Backup regularly, and Restore to move them to another device.</div>
 <div style="display:flex;gap:8px;flex-wrap:wrap">${[['this','This month'],['last','Last month'],['all','All time']].map(x=>`<button class="pill" aria-pressed="${ui.dash===x[0]}" data-act="period" data-id="${x[0]}">${x[1]}</button>`).join('')}</div>
 <div class="kpis"><div class="kpi hi"><small>CC earned</small><strong>${ccf(st.cc)}</strong><span>${ccf(st.pcc)} CC pending payment</span></div><div class="kpi"><small>Points</small><strong>${ccf(pts)}</strong><span>${cfg.pointsPerCC}× CC</span></div><div class="kpi"><small>Est. commission</small><strong>${fmt(com)}</strong><span>${cfg.ccRate?fmt(cfg.ccRate)+' per CC':'Set your rate below'}</span></div><div class="kpi"><small>Sales</small><strong>${fmt(st.sales)}</strong><span>${st.n} paid order${st.n===1?'':'s'}</span></div><div class="kpi"><small>Awaiting payment</small><strong>${st.pn}</strong><span>order${st.pn===1?'':'s'}</span></div></div>
 <div class="two"><div class="panel"><h4>CC by month</h4><div class="bars">${bars.map(b=>`<div><em>${b.v?ccf(b.v):''}</em><i style="height:${Math.max(2,b.v/mx*130)}px"></i>${b.l}</div>`).join('')}</div></div>
 <div class="panel"><h4>Rank progress</h4>${next?`<p class="note">Next: <b>${esc(next.name)}</b>, ${ccf(next.cc-st.cc)} CC away</p>`:''}${rk}</div></div>
 <div class="panel"><h4>Orders and sales</h4>${rows?`<div class="tablewrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>CC</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div>`:'<div class="empty">No sales recorded yet. When a WhatsApp or website order is paid, tap Record a sale to log it. CC, points and rank progress update straight away.</div>'}<p class="note">Only paid and delivered orders count towards CC, points and rank.</p></div>
 <div class="panel"><h4>Rates and rank requirements</h4><div class="fgrid"><label class="field">Commission per 1 CC (KSh)<input id="cfg-rate" type="number" min="0" step="1" value="${cfg.ccRate}"></label><label class="field">Points per 1 CC<input id="cfg-pts" type="number" min="0" step="0.01" value="${cfg.pointsPerCC}"></label></div>
 <div id="rk-rows" style="display:grid;gap:8px">${(cfg.ranks||[]).map((r,i)=>`<div class="rowedit"><label class="field">Rank name<input data-rk="${i}.name" value="${esc(r.name)}"></label><label class="field">CC needed<input data-rk="${i}.cc" type="number" min="0" step="0.001" value="${r.cc}"></label><button class="btn sm ghost" data-act="rkdel" data-i="${i}">Remove</button></div>`).join('')}</div>
 <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm ghost" data-act="rkadd">${ic('plus')} Add rank</button><button class="btn sm" data-act="cfgsave">Save rates and ranks</button></div><p class="note">Enter the rank requirements and commission rate when you have them. Figures here are estimates for tracking.</p></div></div></div></div>`}
function renderDash(){ui.layer='dash';$('#studio').innerHTML=dashHTML();document.body.style.overflow='hidden'}
function ovSale(){ui.ov='sale';const s=ui.sale,t=s.items.reduce((a,i)=>a+prod(i.id).price*i.qty,0);
 setOv(`<div class="scrim center" data-scrim style="z-index:110"><div class="modal" role="dialog" aria-label="Record a sale"><header><h3>Record a sale</h3><button class="iconbtn" data-act="closeov" aria-label="Close">${ic('x')}</button></header><div class="pad" style="display:grid;gap:14px">
 <div class="fgrid"><label class="field">Customer name<input id="sl-name" value="${esc(s.name)}"></label><label class="field">Phone<input id="sl-phone" value="${esc(s.phone)}"></label><label class="field">Date<input id="sl-date" type="date" value="${esc(s.date)}"></label><label class="field">Status<select id="sl-status">${['paid','pending','delivered'].map(x=>`<option ${s.status===x?'selected':''}>${x}</option>`).join('')}</select></label></div>
 <div class="rowedit" style="grid-template-columns:1fr 90px auto"><label class="field">Product<select id="sl-prod">${V().products.filter(p=>p.price>0).map(p=>`<option value="${esc(p.id)}">${esc(p.name)} · ${fmt(p.price)}</option>`).join('')}</select></label><label class="field">Qty<input id="sl-qty" type="number" min="1" value="1"></label><button class="btn sm" data-act="sladd">Add</button></div>
 <div>${s.items.map((i,k)=>`<div class="line" style="grid-template-columns:1fr auto auto"><b>${i.qty} × ${esc(prod(i.id).name)}</b><span>${fmt(prod(i.id).price*i.qty)}</span><button class="btn sm ghost" data-act="sldel" data-i="${k}">Remove</button></div>`).join('')||'<p class="note">Add at least one product.</p>'}</div>
 <div class="sumrow"><span>Total</span><span>${fmt(t)}</span></div><div id="sl-err" class="bad note"></div><button class="btn" data-act="slsave">Save sale</button></div></div></div>`)}
function readSale(){const s=ui.sale;s.name=$('#sl-name').value;s.phone=$('#sl-phone').value;s.date=$('#sl-date').value;s.status=$('#sl-status').value}
function saveOrders(){return lset('ag-orders',ui.orders)}
async function saveSale(){readSale();const s=ui.sale;if(!s.items.length){$('#sl-err').textContent='Add at least one product.';return}
 const items=s.items.map(i=>{const p=prod(i.id);return {id:p.id,code:p.code,name:p.name,qty:i.qty,price:p.price,cc:p.cc}}),ref='RS-'+mkRef();
 const o={ref,createdAt:s.date?new Date(s.date+'T12:00:00').getTime():Date.now(),customer:{name:s.name||'Walk-in',phone:s.phone,loc:'',note:''},items,total:items.reduce((a,i)=>a+i.price*i.qty,0),cc:items.reduce((a,i)=>a+i.cc*i.qty,0),status:s.status,channel:'manual'};
 o.id=ref;ui.orders.push(o);if(saveOrders()){closeOv();toast('Sale recorded');renderDash()}}
function backup(){download('aloe-gold-records-'+new Date().toISOString().slice(0,10)+'.json',new Blob([JSON.stringify({orders:ui.orders,cfg:ui.cfg},null,1)],{type:'application/json'}));toast('Backup downloaded')}
async function restoreFile(f){try{const d=JSON.parse(await f.text());if(!Array.isArray(d.orders))throw 0;ui.orders=d.orders;ui.cfg=Object.assign({ranks:[],ccRate:0,pointsPerCC:1},d.cfg||{});saveOrders();lset('ag-cfg',ui.cfg);renderDash();toast('Records restored')}catch(e){toast('That file is not a valid backup')}}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
 const sc=e.target.closest('[data-scrim]');if(sc&&e.target===sc){ui.layer==='access'&&!ui.ov?closeLayer():closeOv();return}
 const t=e.target.closest('[data-act]');if(!t)return;const id=t.dataset.id,a=t.dataset.act;
 const A={
  cart:ovCart,checkout:ovCheckout,place,closeov:closeOv,closelayer:closeLayer,
  open:()=>ovProduct(id),enquire:()=>enquire(id),
  inc:()=>{ui.cart[id]=(ui.cart[id]||0)+1;saveCart();refreshCart();if(ui.ov==='product')ovProduct(id)},
  dec:()=>{ui.cart[id]=Math.max(0,(ui.cart[id]||0)-1);if(!ui.cart[id])delete ui.cart[id];saveCart();refreshCart();if(ui.ov==='product')ovProduct(id)},
  pill:()=>{ui.cat=id;pills();renderGrid()},
  gocat:()=>{ui.cat=id;ui.q='';render();$('#shop').scrollIntoView()},
  copy:()=>copy(t.dataset.v),copyorder:()=>copy(orderText(ui.last)),
  staff:()=>{ROLE.edit?openStudio():layerAccess()},unlock,lock:lockStaff,
  studio:openStudio,dash:renderDash,
  tab:()=>{ui.tab=id;renderStudio()},
  selp:()=>{ui.selP=id;ui.del=null;$('#plist').innerHTML=plistHTML();$('#pform').innerHTML=productForm()},
  addp:()=>{const p={id:newId(),code:'',name:'New product',cat:D.categories[0].id,price:0,cc:0,desc:'',img:'',stock:true,featured:false};D.products.unshift(p);ui.selP=p.id;ui.psearch='';markDirty();renderStudio()},
  delp:()=>{if(ui.del===ui.selP){D.products=D.products.filter(p=>p.id!==ui.selP);ui.selP=D.products[0]&&D.products[0].id;ui.del=null;markDirty();renderStudio()}else{ui.del=ui.selP;$('#pform').innerHTML=productForm()}},
  addc:()=>{D.categories.push({id:newId(),name:'New category',blurb:'',shape:'jar'});markDirty();renderStudio()},
  cup:()=>{const i=+t.dataset.i,c=D.categories;[c[i-1],c[i]]=[c[i],c[i-1]];markDirty();renderStudio()},
  cdown:()=>{const i=+t.dataset.i,c=D.categories;[c[i+1],c[i]]=[c[i],c[i+1]];markDirty();renderStudio()},
  cdel:()=>{D.categories.splice(+t.dataset.i,1);markDirty();renderStudio()},
  upload:()=>{ui.pick=t.dataset.kind;$('#filepick').value='';$('#filepick').click()},
  rmimg:()=>{const k=t.dataset.kind;if(k==='logo')D.settings.logo='';else if(k==='hero')D.settings.heroImg='';else if(k.startsWith('c:'))D.categories.find(x=>x.id===k.slice(2)).img='';else D.products.find(x=>x.id===k.slice(2)).img='';markDirty();renderStudio()},
  export:exportZip,ghpub:ghPublish,closestudio:()=>{ui.layer=null;$('#studio').innerHTML='';document.body.style.overflow='';render()},discard:()=>{ui.dirty=false;D=null;try{localStorage.removeItem('ag-draft')}catch(e){}ui.layer=null;$('#studio').innerHTML='';document.body.style.overflow='';render()},backup,restore:()=>$('#restorepick').click(),
  period:()=>{ui.dash=id;renderDash()},
  sale:()=>{ui.sale={items:[],name:'',phone:'',date:new Date().toISOString().slice(0,10),status:'paid'};ovSale()},
  sladd:()=>{readSale();const q=Math.max(1,parseInt($('#sl-qty').value)||1),pid=$('#sl-prod').value,ex=ui.sale.items.find(i=>i.id===pid);ex?ex.qty+=q:ui.sale.items.push({id:pid,qty:q});ovSale()},
  sldel:()=>{readSale();ui.sale.items.splice(+t.dataset.i,1);ovSale()},slsave:saveSale,
  rkadd:()=>{ui.cfg.ranks=(ui.cfg.ranks||[]).concat({name:'',cc:0});renderDash()},
  rkdel:()=>{ui.cfg.ranks.splice(+t.dataset.i,1);renderDash()},
  cfgsave:()=>{ui.cfg.ccRate=+$('#cfg-rate').value||0;ui.cfg.pointsPerCC=+$('#cfg-pts').value||1;if(lset('ag-cfg',ui.cfg)){toast('Saved');renderDash()}}
 };
 if(A[a])A[a]();
});
document.addEventListener('input',e=>{const t=e.target;
 if(t.id==='q'){ui.q=t.value;renderGrid();return}
 if(t.id==='psearch'){ui.psearch=t.value;$('#plist').innerHTML=plistHTML();return}
 if(t.dataset.sb){setPath(D,t.dataset.sb,t.type==='checkbox'?t.checked:t.value);markDirty()}
 else if(t.dataset.pb){const p=D.products.find(x=>x.id===ui.selP),k=t.dataset.pb;p[k]=t.type==='checkbox'?t.checked:(k==='price'||k==='cc')?(parseFloat(t.value)||0):(k==='code'?t.value.trim():t.value);markDirty()}
 else if(t.dataset.gh){ui.gh[t.dataset.gh]=t.value.trim();lset('ag-gh',ui.gh)}
 else if(t.dataset.cb){const [i,k]=t.dataset.cb.split('.');D.categories[+i][k]=t.value;markDirty()}
 else if(t.dataset.rk){const [i,k]=t.dataset.rk.split('.');ui.cfg.ranks[+i][k]=k==='cc'?(parseFloat(t.value)||0):t.value}
});
document.addEventListener('change',e=>{const t=e.target;
 if(t.id==='sort'){ui.sort=t.value;renderGrid();return}
 if(t.id==='filepick'){onFile(t.files[0]);return}
 if(t.dataset.pb&&ui.layer==='studio'){$('#plist').innerHTML=plistHTML();if(t.dataset.pb==='name'){const h=$('#pform h4');if(h)h.textContent=t.value}}
 if(t.id==='restorepick'){restoreFile(t.files[0]);return}
 if(t.dataset.os){const o=ui.orders.find(x=>x.id===t.dataset.os);if(o){o.status=t.value;saveOrders();toast('Status updated');renderDash()}}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(ui.ov)closeOv();else if(ui.layer&&ui.layer!=='studio')closeLayer()}});

/* ---------- boot ---------- */
try{if(sessionStorage.getItem('ag-admin')==='1')enterStaff()}catch(e){}
render();
})();
