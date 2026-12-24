const products=localProducts;
const phone='9647506405440', key='uk-market-basket-1';
const $=id=>document.getElementById(id);
const num=n=>new Intl.NumberFormat('ar-IQ').format(n);
let quantities={},category='',timer;
try{
 const saved=JSON.parse(localStorage.getItem(key))||{};
 for(const {id,soldOut} of products)if(!soldOut && Number.isInteger(saved[id]) && saved[id]>0)quantities[id]=Math.min(99,saved[id]);
}catch{}
let favorites = new Set();
try {
 const ids = JSON.parse(localStorage.getItem('uk-market-favorites'));
 if (Array.isArray(ids)) favorites = new Set(ids.filter(id=>products.some(p=>p.id===id)));
} catch {}
function normalize(text){
 return text.toLowerCase().normalize('NFKC').replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[-·]/g,' ').replace(/\s+/g,' ').trim();
}

for(const city of [...new Set(products.map(p=>p.city))].sort()){
 $('city').append(new Option(city,city));
}
let pageNumber=1;
const pageSize=24;
function restartCatalog(){pageNumber=1;renderCatalog()}
function turn(n){pageNumber=n;renderCatalog();$('matches').scrollIntoView({block:'start'})}
$('prev').onclick=()=>turn(pageNumber-1);
$('next').onclick=()=>turn(pageNumber+1);
$('page').onchange=()=>turn(Number($('page').value));
$('basis').onchange=restartCatalog;
$('pendingSearch').onclick=()=>{$('basis').value='pending';restartCatalog()};
$('dept').onchange=()=>{category='';restartCatalog()};
$('city').onchange=restartCatalog;
$('onlyFav').onchange=restartCatalog;
$('special').onsubmit=e=>{
 e.preventDefault();
 const name=$('specialName').value.trim();
 if(name)window.open('https://wa.me/'+phone+'?text='+encodeURIComponent('سلاڤ یۆکەی مارکێت چڕە، نرخ و بەردەستبوونا ڤی بەرهەمی دڤێت: '+name),'_blank','noopener');
};
function basketAmount(){
 const known=chosen().some(p=>p.price!=null);
 const unknown=chosen().some(p=>p.price==null);
 if(!known&&unknown)return 'نرخ ب واتساپێ';
 return num(total())+' د.ع'+(unknown?' + نرخێن چاوەڕوان':'');
}

const shelves = {"water":"ئاڤ","juice":"شەربەتێن فێکییان","soda":"ڤەخوارنێن گازدار","milk":"ڤەخوارنێن شیری","wafers":"وەیفەر","cakes":"کێک","bread":"نان","fresh":"فێکی و سەوزە","energy": "ڤەخوارنێن وزەیێ", "drinks": "ئاڤ و شەربەت", "dairy": "شیر و بەرهەمێن شیری", "tea": "چا و قەهوە", "sweets": "شکۆلاتە و شیرینی", "biscuits": "بسکویت، کێک و نان", "snacks": "چیپس و سناک", "fruit": "خورما، فێکیێن هشک و مکسەرات", "pantry": "برنج، نوودلز و دانەوێڵە", "sauces": "سۆس، بەهارات و تامکەر"};
const departments={drinks:['water','juice','soda','energy','drinks','tea','milk'],bakery:['biscuits','wafers','cakes','bread']};
const labels={label:'نیشانا حەلال د تۆمارا پاکەتێ دا',cert:'بەڵگەنامەیا حەلال · IQS',supplier:'حەلال ب گۆتنا دابینکەری',plain:'ئاڤ یان خواردنەکا سادە'};
const basisOf=p=>p.validUntil&&new Date().toISOString().slice(0,10)>p.validUntil?'':p.basis;
const keywords=s=>normalize(s).normalize('NFD').replace(/\p{M}/gu,'').replace(/نەستەلە|نستله|نستلة|نێستڵە/g,'nestle');
const indexById=new Map(products.map(p=>[p.id,keywords([p.name,p.en,p.city,p.store,p.size,shelves[p.category]].join(' '))]));
const productCard = ({id,name,en,size,price,img,url,city,country,soldOut,store,basis})=>`<article class="card"><div class="pic ${id.startsWith('world-')||id.startsWith('imp-')||url||basis||id.startsWith('asan-')||img.startsWith('img/imports/')?'packshot':''}"><button class="photoButton" data-view="${id}" aria-label="وێنە و زانیاری · ${name}"><img loading="lazy" src="${img}" alt="${en}"></button><button class="fav" data-fav="${id}" aria-label="دلخواز · ${name}" aria-pressed="${favorites.has(id)}">${favorites.has(id)?'♥':'♡'}</button>${size?`<span class="sku" dir="ltr">${size}</span>`:''}</div><div class="details"><h3 dir="auto">${name}</h3>${name===en?'':`<span class="eng" dir="ltr">${en}</span>`}<small class="dietnote">${labels[basis]||'پێدڤی ب پشکنینا پاکەتێ'}</small><div class="price"><span>${soldOut?'نە بەردەستە':price==null?'نرخ ب واتساپێ':num(price)+' د.ع'}</span><button class="add" data-id="${id}" aria-label="زێدەکرنا ${name}" ${soldOut?'disabled':''}>+</button></div>${url?`<a class="source" href="${url}" target="_blank" rel="noopener">نرخێ بازارێ ${city} · ${store}</a>`:price==null?`<small class="source">${country?country+' · ':''}لسەر داخواز</small>`:''}</div></article>`;
function renderCatalog(){
 const words=keywords($('query').value).split(' ').filter(Boolean);
 const selectedCity=$('city').value, mode=$('basis').value, group=departments[$('dept').value];
 const filtered=products.filter(p=>{
  const basis=basisOf(p);
  const ok=mode==='all'||(mode==='known'?Boolean(basis):mode==='pending'?!basis:mode==='plain'?basis==='plain':['cert','label','supplier'].includes(basis));
  return ok&&(!group||group.includes(p.category))&&(!category||p.category===category)&&(!selectedCity||p.city===selectedCity)&&(!$('onlyFav').checked||favorites.has(p.id))&&words.every(w=>indexById.get(p.id).includes(w));
 });
 const pageCount=Math.max(1,Math.ceil(filtered.length/pageSize));
 pageNumber=Math.min(pageCount,Math.max(pageNumber,1));
 const priority=['water','juice','biscuits','sweets','energy','cakes','soda','wafers'];
 const ordered=[...priority,...Object.keys(shelves).filter(k=>!priority.includes(k))];
 const groups=new Map(ordered.map(k=>[k,[]]));
 for(const product of filtered)groups.get(product.category).push(product);
 const sort=$('sort').value;
 if(sort)for(const group of groups.values())group.sort((a,b)=>Number(a.price==null)-Number(b.price==null)||(sort==='low'?a.price-b.price:b.price-a.price));
 const sections=[];
 const batch=6,start=(pageNumber-1)*pageSize,end=start+pageSize;
 let position=0;
 for(let offset=0;position<Math.min(end,filtered.length);offset+=batch){
  for(const [key,group] of groups){
   const length=Math.min(batch,Math.max(0,group.length-offset));
   if(!length)continue;
   const left=Math.max(0,start-position),right=Math.min(length,end-position);
   if(left<right){
    const items=group.slice(offset+left,offset+right),last=sections[sections.length-1];
    if(last&&last.key===key)last.items.push(...items);
    else sections.push({key,items,total:group.length});
   }
   position+=length;
   if(position>=end)break;
  }
 }
 const markup=sections.map(({key,items,total})=>'<section class="aisle"><h3>'+shelves[key]+' <small>'+num(total)+'</small></h3><div class="cards">'+items.map(productCard).join('')+'</div></section>').join('');
 $('matches').textContent=num(filtered.length)+' بەرهەم';
 $('pendingSearch').hidden=Boolean(filtered.length||!words.length||mode!=='known'||!products.some(p=>!basisOf(p)&&(!group||group.includes(p.category))&&(!category||category===p.category)&&(!selectedCity||selectedCity===p.city)&&(!$('onlyFav').checked||favorites.has(p.id))&&words.every(w=>indexById.get(p.id).includes(w))));
 $('pages').hidden=pageCount<=1;$('prev').disabled=pageNumber===1;$('next').disabled=pageNumber===pageCount;
 if($('page').options.length!==pageCount)$('page').replaceChildren(...Array.from({length:pageCount},(_,i)=>new Option(num(i+1),String(i+1))));
 $('page').value=String(pageNumber);
 $('cards').innerHTML=markup||'<p>چ بەرهەم نەهاتنە دیتن.</p>';
 $('resetFilters').hidden=mode==='all'&&!group&&!category&&!selectedCity&&!$('onlyFav').checked&&!$('query').value&&!$('sort').value;
 for(const b of $('filters').children){
  b.hidden=Boolean(b.value && ((group&&!group.includes(b.value))||!products.some(p=>p.category===b.value && (!selectedCity||p.city===selectedCity))));
  b.classList.toggle('active',b.value===category);
  b.setAttribute('aria-pressed',String(b.value===category));
 }
}
for(const [key,label] of Object.entries({'':'هەمی',...shelves})){
 const b=document.createElement('button');
 b.value=key;b.textContent=label;
 b.onclick=()=>{category=key;restartCatalog()};
 $('filters').append(b);
}
$('resetFilters').onclick=()=>{
 category='';$('dept').value='';$('basis').value='all';$('city').value='';$('sort').value='';$('query').value='';$('onlyFav').checked=false;restartCatalog();
};
function chosen(){return products.filter(({id})=>quantities[id]>0)}
function updateMessage(){
 const lines=chosen().map(({id,name,en,size,price,city})=>`${en===name?name:en+' · '+name} ${size?' ('+size+')':''} · ${city} × ${num(quantities[id])} = ${price==null?'نرخ و بەردەستبوون؟':num(quantities[id]*price)+' د.ع'}`);
 const message=['سلاڤ یۆکەی مارکێت چڕە، ئەز دڤێم ئەڤێ داواکارییێ بکەم.',...lines,'کۆما مەزندەکری: '+basketAmount(),$('buyer').value.trim()&&'ناڤ '+$('buyer').value.trim(),$('note').value.trim()&&'ناڤونیشان / تێبینی '+$('note').value.trim()].filter(Boolean).join('\n');
 $('send').href='https://wa.me/'+phone+'?text='+encodeURIComponent(message);
}
function total(){return chosen().reduce((sum,{id,price})=>sum+quantities[id]*(price??0),0)}
function renderBasket(){
 const selection=chosen();
 $('count').textContent=num(selection.reduce((n,p)=>n+quantities[p.id],0));
 $('lines').innerHTML=selection.map(({id,name,img,price})=>`<div class="line">${img?`<img class="thumb" src="${img}" alt="">`:''}<strong>${name}<small>${price==null?'نرخ ب واتساپێ':num(price*quantities[id])+' د.ع'}</small></strong><div><button data-id="${id}" data-delta="1" aria-label="زێدەکرن">+</button>${num(quantities[id])}<button data-id="${id}" data-delta="-1" aria-label="کێمکرن">−</button></div></div>`).join('')||'<p>سەبەتا تە ڤالایە. بەرهەمەکێ هەلبژێرە.</p>';
 $('quickCart').hidden=!selection.length; $('quickTotal').textContent=basketAmount(); $('checkout').hidden=!selection.length;$('total').textContent='کۆما مەزندەکری   '+basketAmount();updateMessage();
}
function change(id,delta){quantities[id]=Math.max(0,Math.min(99,(quantities[id]||0)+delta));try{localStorage.setItem(key,JSON.stringify(quantities))}catch{}renderBasket()}
function openProduct(id){
 const p=products.find(product=>product.id===id);
 if(!p)return;
 $('productPhoto').src=p.img;
 $('productPhoto').alt=p.en;
 $('productName').textContent=p.name;
 $('proof').textContent=(labels[basisOf(p)]||'پێدڤی ب پشکنینا پاکەتێ')+(p.ingredient?' · '+p.ingredient:'');
 $('proofSource').hidden=!(p.source||p.url);
 if(p.source||p.url)$('proofSource').href=p.source||p.url;
 $('certificate').hidden=!p.certificate;
 if(p.certificate)$('certificate').href=p.certificate;
 $('productOrigin').textContent=[p.city,p.store,p.size].filter(Boolean).join(' · ');
 $('productEnglish').textContent=p.en===p.name?'':p.en;
 $('productPrice').textContent=p.soldOut?'نە بەردەستە':p.price==null?'نرخ و بەردەستبوون ب واتساپێ':num(p.price)+' د.ع';
 $('productAdd').disabled=Boolean(p.soldOut)||quantities[p.id]>=99;
 $('productAdd').onclick=()=>{change(p.id,1);$('productView').close();$('basket').showModal()};
 $('productView').showModal();
}
$('cards').onclick=e=>{
 const view=e.target.closest('[data-view]');
 if(view){openProduct(view.dataset.view);return}
 const fav=e.target.closest('[data-fav]');
 if(fav){
  const id=fav.dataset.fav;
  if(favorites.has(id)) favorites.delete(id); else favorites.add(id);
  try{localStorage.setItem('uk-market-favorites',JSON.stringify([...favorites]))}catch{}
  renderCatalog();
  document.querySelector('[data-fav="'+id+'"]')?.focus({preventScroll:true});
  return;
 }
 const b=e.target.closest('.add');if(!b||b.disabled)return;const full=quantities[b.dataset.id]>=99;change(b.dataset.id,1);$('toast').textContent=full?'سنوور ٩٩ دانەیە':'هاتە زێدەکرن بۆ سەبەتێ';clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',1700)};
$('lines').onclick=e=>{const b=e.target.closest('button');if(b)change(b.dataset.id,Number(b.dataset.delta))};
$('query').oninput=restartCatalog;$('open').onclick=()=>$('basket').showModal();$('contact').onclick=()=>$('info').showModal();$('buyer').oninput=$('note').oninput=updateMessage;
$('sort').onchange=restartCatalog; $('quickCart').onclick=()=>$('basket').showModal();
renderCatalog();renderBasket();
