(()=>{
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const rs=n=>"Rs "+n.toLocaleString("en-PK");
const img=(id,w=800)=>id.includes("/")?id:`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const wa=t=>`https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(t)}`;
const url=p=>"product.html?id="+p.id;
const orderMsg=(p,q=1)=>`Assalam o Alaikum AYVORÉ!\nI want to order:\n\n• ${p.name} (${CATEGORIES[p.cat].subs[p.sub]})\n• Quantity: ${q}\n• Price: ${rs(p.price*q)}\n• Payment: Cash on Delivery\n\nI understand the Rs ${STORE.advance} advance is required to confirm my order.\n\nName:\nCity:\nFull address:\nPhone:`;

/* image fallback */
document.addEventListener("error",e=>{const t=e.target;if(t.tagName==="IMG"&&!t.dataset.f){t.dataset.f=1;t.src="images/logo-original.jpg"}},true);

/* store info from config */
$$("[data-store]").forEach(e=>e.textContent=STORE[e.dataset.store]);
$$("[data-tel]").forEach(e=>e.href="tel:+"+STORE.whatsapp);
$$("[data-mail]").forEach(e=>e.href="mailto:"+STORE.email);
$$("[data-wa]").forEach(e=>{e.href=wa(e.dataset.wa||"Assalam o Alaikum AYVORÉ! I have a question.");e.target="_blank";e.rel="noopener"});
$$("[data-map]").forEach(e=>e.src="https://maps.google.com/maps?q="+encodeURIComponent(STORE.mapQuery)+"&output=embed");
$$("[data-directions]").forEach(e=>e.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(STORE.mapQuery));

/* announcement bar */
const ann=$$(".ann-msg");let a=0,annT;
const showAnn=i=>{a=(i+ann.length)%ann.length;ann.forEach((m,j)=>m.classList.toggle("on",j===a))};
const runAnn=()=>{clearInterval(annT);annT=setInterval(()=>showAnn(a+1),4500)};
if(ann.length){runAnn();$$(".ann-btn").forEach(b=>b.onclick=()=>{showAnn(a+ +b.dataset.d);runAnn()})}

/* header + mobile menu */
const header=$(".header"),burger=$(".burger"),nav=$(".nav");
const onScroll=()=>{header.classList.toggle("scrolled",scrollY>30);$(".to-top").classList.toggle("show",scrollY>600)};
addEventListener("scroll",onScroll,{passive:true});onScroll();
const menu=o=>{nav.classList.toggle("open",o);burger.classList.toggle("open",o);burger.setAttribute("aria-expanded",o);document.body.classList.toggle("lock",o)};
burger.onclick=()=>menu(!nav.classList.contains("open"));
$$(".sub-toggle").forEach(b=>b.onclick=()=>{const o=b.closest(".has-sub").classList.toggle("open");b.setAttribute("aria-expanded",o)});
addEventListener("keydown",e=>{if(e.key==="Escape")menu(false)});
matchMedia("(min-width:1101px)").addEventListener("change",()=>menu(false));
$(".to-top").onclick=()=>scrollTo({top:0,behavior:"smooth"});
$$("[data-year]").forEach(e=>e.textContent=new Date().getFullYear());

/* hero slideshow */
const hero=$(".hero");
if(hero){
 const s=$$(".slide",hero),d=$(".dots",hero);let i=0,t;
 s.forEach((_,j)=>{const b=document.createElement("button");b.setAttribute("aria-label","Slide "+(j+1));b.onclick=()=>go(j);d.append(b)});
 const go=n=>{i=(n+s.length)%s.length;s.forEach((x,j)=>{x.classList.toggle("on",j===i);x.inert=j!==i});$$("button",d).forEach((x,j)=>x.classList.toggle("on",j===i));clearTimeout(t);t=setTimeout(()=>go(i+1),6000)};
 $(".prev",hero).onclick=()=>go(i-1);$(".next",hero).onclick=()=>go(i+1);
 let x0=null;hero.addEventListener("touchstart",e=>x0=e.touches[0].clientX,{passive:true});
 hero.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)go(i+(dx<0?1:-1))});
 go(0);
}

/* reviews */
const stars=n=>"★".repeat(n)+"☆".repeat(5-n);
const review=r=>{const pr=typeof PRODUCTS!=="undefined"&&PRODUCTS.find(x=>x.id===r.pid);return `<article class="review"><div class="stars" role="img" aria-label="${r.stars} out of 5">${stars(r.stars)}</div><p>${r.text}</p><div class="rev-by"><span class="av" aria-hidden="true">${r.name[0]}</span><div><b>${r.name}</b><small>${r.city}${pr?" · "+pr.name:""}</small></div></div></article>`};
const slider=(el,list)=>{
 el.innerHTML=`<div class="rev-track" tabindex="0" aria-label="Customer reviews">${list.map(review).join("")}</div><div class="rev-ctrl"><button type="button" class="rp" aria-label="Previous review">‹</button><span class="rc"></span><button type="button" class="rn" aria-label="Next review">›</button></div>`;
 const tr=$(".rev-track",el),rc=$(".rc",el);
 const step=()=>{const c=tr.firstElementChild;return c.offsetWidth+20};
 const upd=()=>{const i=Math.round(tr.scrollLeft/step())+1;rc.textContent=Math.min(i,list.length)+" / "+list.length};
 const next=()=>{if(tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-6)tr.scrollTo({left:0,behavior:"smooth"});else tr.scrollBy({left:step(),behavior:"smooth"})};
 $(".rn",el).onclick=next;$(".rp",el).onclick=()=>tr.scrollBy({left:-step(),behavior:"smooth"});
 tr.addEventListener("scroll",upd,{passive:true});upd();
 if(!matchMedia("(prefers-reduced-motion:reduce)").matches){let t,stop=false;const go=()=>{clearInterval(t);if(!stop)t=setInterval(next,5500)};["mouseenter","touchstart","focusin"].forEach(ev=>el.addEventListener(ev,()=>{stop=true;clearInterval(t)},{passive:true}));["mouseleave","focusout"].forEach(ev=>el.addEventListener(ev,()=>{stop=false;go()}));go()}
};
if(typeof REVIEWS!=="undefined")$$("[data-reviews=home]").forEach(el=>slider(el,REVIEWS));

/* product cards */
const card=p=>`<article class="card">
 <a class="card-img" href="${url(p)}">${p.tag?`<span class="badge">${p.tag}</span>`:""}<img src="${img(p.img,600)}" alt="${p.name} watch" loading="lazy"></a>
 <div class="card-body"><small>${CATEGORIES[p.cat].subs[p.sub]}</small><h3><a href="${url(p)}">${p.name}</a></h3><p class="price">${rs(p.price)} <span>COD</span></p>
 <div class="card-actions"><a class="btn btn-line" href="${url(p)}">Details</a><a class="btn btn-navy" href="${wa(orderMsg(p))}" target="_blank" rel="noopener">Shop Now</a></div></div></article>`;
$$("[data-products]").forEach(el=>{
 const [k,v]=el.dataset.products.split(":");
 const list=k==="tag"?PRODUCTS.filter(p=>p.tag===v):PRODUCTS.filter(p=>p[k]===v);
 el.innerHTML=list.slice(0,+el.dataset.limit||99).map(card).join("");
});
/* home tabs */
const tabs=$$(".tab");
if(tabs.length){const g=$("#tab-grid");const set=c=>{tabs.forEach(b=>b.classList.toggle("on",b.dataset.c===c));g.innerHTML=PRODUCTS.filter(p=>p.cat===c).slice(0,4).map(card).join("")};tabs.forEach(b=>b.onclick=()=>set(b.dataset.c));set("men")}

/* shop filters */
const shop=$("#shop-grid");
if(shop){
 const q=new URLSearchParams(location.search),fc=$("#f-cat"),fs=$("#f-sub"),so=$("#f-sort"),se=$("#f-search");
 Object.entries(CATEGORIES).forEach(([k,c])=>fc.add(new Option(c.name,k)));
 const fill=()=>{fs.length=1;Object.entries(CATEGORIES).filter(([k])=>!fc.value||k===fc.value).forEach(([,c])=>Object.entries(c.subs).forEach(([k,n])=>fs.add(new Option(n,k))))};
 fc.value=q.get("cat")||"";fill();fs.value=q.get("sub")||"";se.value=q.get("q")||"";
 const draw=()=>{const t=se.value.trim().toLowerCase();let l=PRODUCTS.filter(p=>(!fc.value||p.cat===fc.value)&&(!fs.value||p.sub===fs.value)&&(!t||(p.name+" "+CATEGORIES[p.cat].subs[p.sub]+" "+CATEGORIES[p.cat].name).toLowerCase().includes(t)));
  if(so.value==="low")l.sort((a,b)=>a.price-b.price);if(so.value==="high")l.sort((a,b)=>b.price-a.price);if(so.value==="name")l.sort((a,b)=>a.name.localeCompare(b.name));
  shop.innerHTML=l.length?l.map(card).join(""):`<p class="empty">No watches match your search. Try clearing the filters.</p>`;$("#count").textContent=l.length+(l.length===1?" watch":" watches")};
 fc.onchange=()=>{fill();draw()};fs.onchange=so.onchange=draw;se.oninput=draw;
 $("#f-reset").onclick=()=>{fc.value="";fill();so.value="";se.value="";draw()};draw();
}

/* product page */
const pv=$("#product-view");
if(pv){
 const id=new URLSearchParams(location.search).get("id"),p=PRODUCTS.find(x=>x.id===id);
 if(!p){pv.innerHTML=`<div class="empty"><h1>Watch not found</h1><p>This product may have moved.</p><a class="btn btn-navy" href="shop.html">Browse all watches</a></div>`;$("#related-wrap").hidden=true;}
 else{
  const c=CATEGORIES[p.cat];document.title=p.name+" | AYVORÉ";
  pv.innerHTML=`<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="${c.page}">${c.name}</a> / <span>${p.name}</span></nav>
  <div class="pdp">
   <div class="gallery"><div class="main-img"><img id="main-img" src="${img(p.img,900)}" alt="${p.name} watch"></div><p class="note">Tap or hover the photo to zoom.</p></div>
   <div class="info"><small class="eyebrow">${c.subs[p.sub]}</small><h1>${p.name}</h1>
    <p class="pdp-price">${rs(p.price)}</p><p class="pay-line">Cash on Delivery · Rs ${STORE.advance} confirmation advance</p><p>${p.desc}</p>
    <ul class="checks">${SPEC[p.sub].map(s=>`<li>${s}</li>`).join("")}</ul>
    <div class="qty-row"><span>Quantity</span><div class="qty"><button type="button" data-q="-1" aria-label="Decrease quantity">−</button><output id="qty">1</output><button type="button" data-q="1" aria-label="Increase quantity">+</button></div></div>
    <div class="summary"><div><span>Order value</span><b id="s-total"></b></div><div><span>Pay now (advance)</span><b>${rs(STORE.advance)}</b></div><div><span>Balance on delivery*</span><b id="s-bal"></b></div><small>*Advance is adjusted in your bill. Delivery charges, if any, are told to you on WhatsApp before you pay.</small></div>
    <a id="buy" class="btn btn-wa btn-block" target="_blank" rel="noopener">Shop Now on WhatsApp</a>
    <a class="btn btn-line btn-block" href="tel:+${STORE.whatsapp}">Call ${STORE.phone}</a>
    <ul class="trust-mini"><li>Order confirmed by a real person</li><li>3-day exchange for faults</li><li>Pay the balance at your door</li></ul>
   </div></div>
  <div class="acc">
   <details open><summary>Description</summary><p>${p.desc} Each order is checked before dispatch. Ask us on WhatsApp for current photos or a short video of this watch, plus its exact size and colour.</p></details>
   <details><summary>How to order with Cash on Delivery</summary><ol><li>Tap <b>Shop Now on WhatsApp</b> and send the ready-made message with your address.</li><li>We confirm availability, total and delivery time.</li><li>Send the Rs ${STORE.advance} advance using the account details shared on our official WhatsApp.</li><li>Your order is confirmed and dispatched. Pay the balance on delivery.</li></ol></details>
   <details><summary>Delivery, exchange &amp; care</summary><p>Estimated delivery is 3–6 working days within Pakistan. Report damage, a wrong item or a fault within 3 days. Exchange is only for a real problem: a watch that matches your order and works properly cannot be returned. Keep your watch away from water, perfume and strong magnets. See our <a href="shipping-policy.html">Shipping</a> and <a href="return-policy.html">Return &amp; Exchange</a> policies.</p></details>
  </div>
  <section class="pdp-reviews" id="pdp-reviews" hidden><div class="head"><span class="eyebrow">Customer reviews</span><h2>Customers ki raaye</h2></div><div class="rev-slider" id="pdp-rev-grid"></div></section>
  <div class="sticky-buy"><div><b>${p.name}</b><span id="st-total"></span></div><a id="buy2" class="btn btn-wa" target="_blank" rel="noopener">Shop Now</a></div>`;
  let n=1;const up=()=>{$("#qty").textContent=n;$("#s-total").textContent=$("#st-total").textContent=rs(p.price*n);$("#s-bal").textContent=rs(p.price*n-STORE.advance);$("#buy").href=$("#buy2").href=wa(orderMsg(p,n))};
  $$("[data-q]",pv).forEach(b=>b.onclick=()=>{n=Math.min(10,Math.max(1,n+ +b.dataset.q));up()});up();
  if(typeof REVIEWS!=="undefined"){const own=REVIEWS.filter(r=>r.pid===p.id),oth=REVIEWS.filter(r=>r.pid!==p.id&&(PRODUCTS.find(x=>x.id===r.pid)||{}).cat===p.cat),l=own.concat(oth).slice(0,6);if(l.length){$("#pdp-reviews").hidden=false;slider($("#pdp-rev-grid"),l)}}
  const box=$(".main-img",pv),mi=$("#main-img");
  box.onmousemove=e=>{const r=box.getBoundingClientRect();mi.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`};
  box.onclick=()=>box.classList.toggle("zoom");
  document.body.classList.add("has-sticky");
  $("#related").innerHTML=PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4).map(card).join("");
 }
}

/* contact form: no backend — opens visitor's own email app / Gmail / WhatsApp */
const form=$("#contact-form");
if(form){
 form.onsubmit=e=>{e.preventDefault();const f=new FormData(form),via=e.submitter?.value||"mail";
  const sub=`[AYVORÉ] ${f.get("subject")} — ${f.get("name")}`;
  const body=`Name: ${f.get("name")}\nEmail: ${f.get("email")}\nPhone: ${f.get("phone")||"-"}\n\n${f.get("message")}`;
  const s=$("#form-status");
  if(via==="mail"){location.href=`mailto:${STORE.email}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`;s.textContent="Your email app should open with the message filled in. Press Send there to deliver it."}
  else if(via==="gmail"){open(`https://mail.google.com/mail/?view=cm&fs=1&to=${STORE.email}&su=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`,"_blank","noopener");s.textContent="Gmail opened in a new tab. Press Send there to deliver your message."}
  else{open(wa(sub+"\n\n"+body),"_blank","noopener");s.textContent="WhatsApp opened. Press Send there to deliver your message."}
 };
}

/* footer: desktop par links hamesha khule, mobile par + se khulte hain */
const fm=matchMedia("(min-width:901px)"),fcols=$$(".footer details.fcol");
const fsync=()=>fcols.forEach(d=>d.open=fm.matches);fsync();fm.addEventListener("change",fsync);
fcols.forEach(d=>$("summary",d).addEventListener("click",e=>{if(fm.matches)e.preventDefault()}));

/* FAQ search */
const fq=$("#faq-search");
if(fq)fq.oninput=()=>{const t=fq.value.toLowerCase();let n=0;$$(".faq details").forEach(d=>{d.hidden=!d.textContent.toLowerCase().includes(t);if(!d.hidden)n++});$$(".faq-group").forEach(g=>g.hidden=!$("details:not([hidden])",g));$("#faq-none").hidden=n>0};

/* reveal on scroll */
if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});$$(".reveal").forEach(e=>{e.classList.add("pre");io.observe(e)})}
})();