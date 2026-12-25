(() => {
  const $ = id => document.getElementById(id);
  const all = Array.isArray(window.localProducts) ? window.localProducts : [];
  const curated = [
    {match:/^Red Bull$/i, fallback:"img/redbull.webp", discount:"-20%"},
    {match:/Kinder Bueno/i, fallback:"img/kinder.webp", discount:"-15%"},
    {match:/^Snickers$/i, fallback:"img/snickers.webp", discount:"-18%"},
    {match:/CocaCola 750ML|Coca Cola 250Ml/i, fallback:"img/coco.webp", discount:"-12%"}
  ];
  const money = n => new Intl.NumberFormat("en-US").format(Math.round(n||0));
  const state = {cart:JSON.parse(localStorage.getItem("ukm-cart")||"{}"), category:"", max:100000, shown:12, quick:1};
  const validCart = () => { for (const id of Object.keys(state.cart)) if(!all.some(p=>p.id===id)) delete state.cart[id]; };
  validCart();
  const findCurated = c => all.find(p=>c.match.test(p.en||"") || c.match.test(p.name||""));
  const promos = curated.map(c=>{const p=findCurated(c);return p?{...p,img:p.img||c.fallback,discount:c.discount}:null}).filter(Boolean);
  const byId = id => all.find(p=>p.id===id);
  const qty = id => state.cart[id]||0;
  const save = () => localStorage.setItem("ukm-cart",JSON.stringify(state.cart));
  const total = () => Object.entries(state.cart).reduce((s,[id,q])=>s+(byId(id)?.price||0)*q,0);
  const count = () => Object.values(state.cart).reduce((s,q)=>s+q,0);
  const displayPrice = n => n==null?"Ask for price":money(n)+" IQD";
  function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),1900)}
  function productCard(p, discount=""){
    const image=p.img||"img/uk-market-chra-mark.png";
    return `<article class="card"><div class="card-image"><img loading="lazy" src="${image}" alt="${(p.en||p.name||"Product").replace(/"/g,"&quot;")}" onerror="this.src='img/uk-market-chra-mark.png'">${discount?`<span class="discount">${discount}</span>`:""}</div><div class="card-info"><h3>${p.en||p.name||"Product"}</h3><small>${p.size||p.city||"UK MARKET"}</small><div class="price-line"><strong>${displayPrice(p.price)}</strong><div class="qty-control"><button data-step="-1" data-id="${p.id}">−</button><b>${qty(p.id)||1}</b><button data-step="1" data-id="${p.id}">+</button></div><button class="add-btn" data-add="${p.id}" aria-label="Add to cart">🛒</button></div></div></article>`;
  }
  function renderPromos(){ $("productGrid").innerHTML=promos.map(p=>productCard(p,p.discount)).join("") || `<p>No featured products available.</p>`; }
  function filtered(){
    const q=($("searchInput").value||"").toLowerCase().trim();
    const city=$("citySelect").value;
    const brand=$("brandSelect").value;
    return all.filter(p=>{
      const hay=[p.en,p.name,p.category,p.city,p.store,p.brand,p.barcode].join(" ").toLowerCase();
      return (!q||hay.includes(q))&&(!state.category||p.category===state.category)&&(!city||p.city===city)&&(!brand||(p.brand||"Unknown")===brand)&&(p.price==null||p.price<=state.max);
    });
  }
  function renderAll(){
    const list=filtered(); $("resultCount").textContent=`${list.length} products`;
    $("allGrid").innerHTML=list.slice(0,state.shown).map(p=>productCard(p)).join("") || `<p class="empty">No products found. Try another search.</p>`;
    $("loadMore").hidden=list.length<=state.shown;
  }
  function renderCart(){
    $("cartTotal").textContent=displayPrice(total());$("drawerTotal").textContent=displayPrice(total());
    $("mobileCount").textContent=count();$("mobileCount").style.display=count()?"block":"none";
    $("cartItems").innerHTML=Object.entries(state.cart).filter(([id,q])=>q>0).map(([id,q])=>{const p=byId(id);return `<div class="cart-row"><img src="${p.img||'img/uk-market-chra-mark.png'}" alt=""><div><b>${p.en||p.name}</b><small>${displayPrice(p.price)} × ${q}</small></div><div class="qty-control"><button data-step="-1" data-id="${id}">−</button><b>${q}</b><button data-step="1" data-id="${id}">+</button></div></div>`}).join("")||"<p>Your cart is empty.</p>";
    const remaining=Math.max(0,15000-total());$("freeMessage").textContent=remaining?`Buy ${money(remaining)} IQD more for free delivery`:"🎉 You unlocked free delivery!";
    $("freeBar").style.width=Math.min(100,total()/15000*100)+"%";
    save();
  }
  function add(id,delta=1){const p=byId(id);if(!p)return;state.cart[id]=Math.max(0,Math.min(99,qty(id)+delta));if(!state.cart[id])delete state.cart[id];renderAll();renderPromos();renderCart();if(delta>0)toast(`${p.en||p.name} added to cart`)}
  function openCart(){document.body.classList.add("cart-open");$("cartDrawer").setAttribute("aria-hidden","false")}
  function closeCart(){document.body.classList.remove("cart-open");$("cartDrawer").setAttribute("aria-hidden","true")}
  function checkout(){
    if(!count()){toast("Your cart is empty");return}
    const lines=Object.entries(state.cart).map(([id,q])=>{const p=byId(id);return `${p.en||p.name} × ${q} — ${displayPrice((p.price||0)*q)}`});
    const msg=`Hello UK MARKET, I would like to place an order:\\n${lines.join("\\n")}\\nTotal: ${displayPrice(total())}\\nName: \\nAddress: `;
    window.open("https://wa.me/9647506405440?text="+encodeURIComponent(msg),"_blank","noopener");
  }
  all.forEach(p=>{if(!p.brand)p.brand="";});
  [...new Set(all.map(p=>p.city).filter(Boolean))].sort().forEach(v=>$("citySelect").add(new Option(v,v)));
  [...new Set(all.map(p=>p.brand).filter(Boolean))].sort().forEach(v=>$("brandSelect").add(new Option(v,v)));
  $("searchInput").addEventListener("input",renderAll);
  $("citySelect").addEventListener("change",renderAll);$("brandSelect").addEventListener("change",renderAll);
  $("priceRange").addEventListener("input",e=>{state.max=Number(e.target.value);$("rangeValue").textContent=money(state.max)+" IQD";renderAll()});
  $("clearFilters").onclick=()=>{$("searchInput").value="";$("citySelect").value="";$("brandSelect").value="";$("priceRange").value=100000;state.max=100000;state.category="";document.querySelectorAll(".category").forEach(x=>x.classList.remove("active"));document.querySelector(".category").classList.add("active");$("rangeValue").textContent="100,000 IQD";renderAll()};
  document.querySelectorAll(".category").forEach(b=>b.addEventListener("click",()=>{state.category=b.dataset.category==="more"?"":b.dataset.category;document.querySelectorAll(".category").forEach(x=>x.classList.toggle("active",x===b));renderAll();document.querySelector("#products").scrollIntoView({behavior:"smooth"})}));
  document.addEventListener("click",e=>{const a=e.target.closest("[data-add]");const s=e.target.closest("[data-step]");if(a)add(a.dataset.add,1);if(s)add(s.dataset.id,Number(s.dataset.step))});
  $("quickMinus").onclick=()=>{$("quickQty").textContent=state.quick=Math.max(1,state.quick-1)};
  $("quickPlus").onclick=()=>{$("quickQty").textContent=state.quick=Math.min(99,state.quick+1)};
  $("quickAdd").onclick=()=>{const p=promos[0]||all[0];if(p)add(p.id,state.quick)};
  $("viewCart").onclick=openCart;$("mobileCart").onclick=openCart;$("closeCart").onclick=closeCart;$("backdrop").onclick=closeCart;$("checkoutBtn").onclick=checkout;
  $("loadMore").onclick=()=>{state.shown+=12;renderAll()};
  $("reorderBtn").onclick=()=>{const previous=JSON.parse(localStorage.getItem("ukm-last-order")||"{}");if(!Object.keys(previous).length){toast("No previous order saved yet");return}state.cart={...state.cart,...previous};renderCart();openCart()};
  $("accountBtn").onclick=()=>toast("Guest shopping — no account needed");
  $("menuBtn").onclick=()=>document.querySelector(".desktop-nav").classList.toggle("mobile-menu-open");
  $("mobileMore").onclick=()=>toast("More store information is available below");
  $("scanBtn").onclick=()=>{const code=prompt("Enter product barcode");if(code){$("searchInput").value=code;$("searchInput").dispatchEvent(new Event("input"))}};
  $("locationBtn").onclick=()=>toast("Delivery area: Duhok");
  $("language").onchange=e=>{const v=e.target.value;if(v!=="en")toast("Language layout preview is coming soon");};
  $("currency").onchange=e=>{if(e.target.value==="USD")toast("USD display needs a verified live exchange-rate connection");else toast("Prices shown in IQD");};
  renderPromos();renderAll();renderCart();
  if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
})();