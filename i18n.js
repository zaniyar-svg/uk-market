(() => {
  "use strict";
  const phrases = {
    bad: {
      "Duhok":"دهۆک","Free Delivery ≥ 15,000 IQD":"گەهاندنا بێبەرامبەر ≥ 15,000 دینار","8:00 AM – 11:00 PM":"8:00 بەیانی – 11:00 شەڤ",
      "Shopping Made Easy":"کڕین ب شێوەیەکێ ئاسان","All Products":"هەمی بەرهەم","Search for products...":"ل بەرهەمان بگەڕێ...","Home":"مال","All Categories":"هەمی پۆل","All Categories⌄":"هەمی پۆل⌄",
      "Special Offers":"پێشنیارێن تایبەت","🔥 Special Offers":"🔥 پێشنیارێن تایبەت","★ Best Sellers":"★ باشترین فرۆشتن","Best Sellers":"باشترین فرۆشتن","New Products":"بەرهەمێن نوو","About Us":"دەربارەی مە","Contact":"پەیوەندی",
      "Your Daily Needs... In One Place!":"پێدڤیێن ڕۆژانە یێ تە... هەمی دناڤ ئێک جهی دا!","Your Daily Needs...":"پێدڤیێن ڕۆژانە یێ تە... ","In One Place!":"هەمی دناڤ ئێک جهی دا!",
      "✓ Best Quality":"✓ باشترین کوالێتی","✓ Best Price":"✓ باشترین نرخ","✓ Fast Delivery":"✓ گەهاندنا خێرا","Shop Now":"نوکە بکڕە","BEST":"باشترین","CHOICE":"هەلبژارتن",
      "Snacks":"خواردنێن سووک","Drinks":"ڤەخوارن","Wafers":"ویفەر","Tea":"چا","Fruit":"میوە","Fresh":"تازە","Pantry":"کەلوپەلێن خواردنێ","Biscuits":"بیسکویت","Chocolates":"شکولات","Cakes":"کێک","Dairy":"بەرهەمێن شیرێ","Household":"کەلوپەلێن مالێ","Personal Care":"چاڤدێریا کەسی","More":"زێدەتر",
      "Filter Products":"فلتەرکرنا بەرهەمان","City":"باژێر","All Cities":"هەمی باژێر","Brand":"براند","All Brands":"هەمی براند","Price Range":"مەودایا نرخێ","Reset Filters ↻":"ژێبرنا فلتەران ↻","Free Delivery":"گەهاندنا بێبەرامبەر",
      "★":"★","View All →":"هەمی ببینە →","Popular Products":"بەرهەمێن بەلەڤ","Load More Products":"بەرهەمێن زێدەتر","Quick Add":"زێدەکرنا خێرا","Add products easily!":"بەرهەمان ب ئاسانی زێدە بکە!",
      "Your Cart":"سەبەتەیا تە","Total:":"کۆی گشتی:","View Cart →":"سەبەتە ببینە →","One-Click Reorder":"دووبارە داواکرن ب ئێک کرتن","Order again with one click!":"ب ئێک کرتن دووبارە داوا بکە!","Reorder Now →":"نوکە دووبارە داوا بکە →",
      "Secure Payment":"پاراستنا پارەدانێ","Cash on Delivery":"پارەدان ل دەمێ گەهاندنێ","24/7 Support":"پشتەڤانی 24/7","We're here to help":"ئەم ل ڤێرێن بۆ هاریکاریێ","Easy Returns":"ڤەگەڕاندنا ئاسان","No worries":"بێ نیگەرانی","Trusted Store":"دوکانێ متمانەپێکری","For a better shopping":"بۆ کڕینەکا باشتر",
      "Quick Links":"لینکێن خێرا","Categories":"پۆل","Products":"بەرهەم","Our Services":"خزمەتگوزاریێن مە","Online Shopping":"کڕینا ئۆنلاین","Fast Delivery":"گەهاندنا خێرا","Best Offers":"باشترین پێشنیار","Follow Us":"ب شوپا مە بکەڤە",
      "Home":"مال","Cart":"سەبەتە","Wishlist":"دڵخواز","More store information is available below":"زانیاریێن زێدەتر ل خوارێ هەنە","Your cart is empty.":"سەبەتەیا تە یا ڤالایە.","Your cart is empty":"سەبەتەیا تە یا ڤالایە",
      "Ask for price":"بۆ نرخێ پسیار بکە","No products found. Try another search.":"چ بەرهەم نەهاتنە دیتن. گەڕانەکا دی بکە.","Checkout with WhatsApp →":"تەواوکرنا داواکاریێ ب WhatsApp →","Guest checkout · No account required":"داواکاری بێ ئەکاونت",
      "Add items to unlock free delivery":"بەرهەمان زێدە بکە بۆ گەهاندنا بێبەرامبەر","🎉 You unlocked free delivery!":"🎉 تە گەهاندنا بێبەرامبەر وەرگرت!","No previous order saved yet":"هێشتا داواکاریەکا بەرێ نەهاتیە تۆمارکرن",
      "Guest shopping — no account needed":"کڕینا بێ ئەکاونت","Delivery area: Duhok":"ناڤچەیا گەهاندنێ: دهۆک","Prices shown in IQD":"نرخ ب دینارێ عێراقی نیشان ددرێن",
      "0 IQD":"0 دینار","100,000 IQD":"100,000 دینار","Open menu":"ڤەکرنا مێنیوێ","Barcode search":"گەڕانا بارکۆدێ","Guest account":"ئەکاونتا میهڤان",
      "Name: ":"ناڤ: ","Address: ":"ناڤنیشان: ","Total":"کۆی گشتی","Name":"ناڤ","Phone":"ژمارا تەلەفۆنێ","Address":"ناڤنیشان","Your name":"ناڤێ تە","Phone number":"ژمارا تەلەفۆنێ","Delivery address":"ناڤنیشانا گەهاندنێ","Please enter your name, phone and address":"تکایە ناڤ، ژمارا تەلەفۆنێ و ناڤنیشانێ بنڤیسە","Please enter a valid phone number":"تکایە ژمارەیەکا مۆبایلێ یا دروست بنڤیسە"
    },
    sor: {
      "Duhok":"دهۆک","Free Delivery ≥ 15,000 IQD":"گەیاندنی بەخۆڕایی ≥ 15,000 دینار","8:00 AM – 11:00 PM":"8:00 بەیانی – 11:00 شەو",
      "Shopping Made Easy":"کڕین بە شێوەیەکی ئاسان","All Products":"هەموو بەرهەمەکان","Search for products...":"گەڕان بۆ بەرهەمەکان...","Home":"سەرەکی","All Categories":"هەموو بەشەکان","All Categories⌄":"هەموو بەشەکان⌄",
      "Special Offers":"پێشکەشکردنی تایبەت","🔥 Special Offers":"🔥 پێشکەشکردنی تایبەت","★ Best Sellers":"★ باشترین فرۆشراوەکان","Best Sellers":"باشترین فرۆشراوەکان","New Products":"بەرهەمە نوێکان","About Us":"دەربارەمان","Contact":"پەیوەندی",
      "Your Daily Needs...":"پێداویستییەکانی ڕۆژانەت... ","In One Place!":"هەمووی لە یەک شوێن!","✓ Best Quality":"✓ باشترین کوالێتی","✓ Best Price":"✓ باشترین نرخ","✓ Fast Delivery":"✓ گەیاندنی خێرا","Shop Now":"ئێستا بکڕە","BEST":"باشترین","CHOICE":"هەڵبژاردە",
      "Snacks":"خواردنە سووکەکان","Drinks":"خواردنەوەکان","Wafers":"ویفەر","Tea":"چا","Fruit":"میوە","Fresh":"تازە","Pantry":"کەرەستەی خواردن","Biscuits":"بیسکویت","Chocolates":"شۆکۆلات","Cakes":"کێک","Dairy":"بەرهەمە شیرییەکان","Household":"کەلوپەلی ماڵ","Personal Care":"چاودێری کەسی","More":"زیاتر",
      "Filter Products":"پاڵاوتنی بەرهەمەکان","City":"شار","All Cities":"هەموو شارەکان","Brand":"براند","All Brands":"هەموو براندەکان","Price Range":"مەودای نرخ","Reset Filters ↻":"پاککردنەوەی پاڵاوتن ↻","Free Delivery":"گەیاندنی بەخۆڕایی",
      "View All →":"هەمووی ببینە →","Popular Products":"بەرهەمە بەناوبانگەکان","Load More Products":"بەرهەمی زیاتر","Quick Add":"زیادکردنی خێرا","Add products easily!":"بە ئاسانی بەرهەم زیاد بکە!","Your Cart":"سەبەتەکەت","Total:":"کۆی گشتی:","View Cart →":"سەبەتە ببینە →",
      "One-Click Reorder":"داواکاری دووبارە بە یەک کرتە","Order again with one click!":"بە یەک کرتە دووبارە داوا بکە!","Reorder Now →":"ئێستا دووبارە داوا بکە →",
      "Secure Payment":"پارەدانی پارێزراو","Cash on Delivery":"پارەدان لە کاتی گەیاندن","24/7 Support":"پشتگیری 24/7","We're here to help":"ئێمە لێرەین بۆ یارمەتیدان","Easy Returns":"گەڕاندنەوەی ئاسان","No worries":"بێ نیگەرانی","Trusted Store":"فرۆشگای جێی متمانە","For a better shopping":"بۆ کڕینێکی باشتر",
      "Quick Links":"بەستەرە خێراکان","Categories":"بەشەکان","Products":"بەرهەمەکان","Our Services":"خزمەتگوزارییەکانمان","Online Shopping":"کڕینی ئۆنلاین","Fast Delivery":"گەیاندنی خێرا","Best Offers":"باشترین پێشکەشکاری","Follow Us":"شوێنمان بکەوە",
      "Cart":"سەبەتە","Wishlist":"دڵخوازەکان","More store information is available below":"زانیاری زیاتر لە خوارەوە بەردەستە","Your cart is empty.":"سەبەتەکەت بەتاڵە.","Your cart is empty":"سەبەتەکەت بەتاڵە",
      "Ask for price":"بۆ نرخ پرسیار بکە","No products found. Try another search.":"هیچ بەرهەمێک نەدۆزرایەوە. گەڕانێکی تر بکە","Checkout with WhatsApp →":"تەواوکردنی داواکاری لە WhatsApp →","Guest checkout · No account required":"داواکاری بێ ئەکاونت",
      "Add items to unlock free delivery":"بەرهەم زیاد بکە بۆ گەیاندنی بەخۆڕایی","🎉 You unlocked free delivery!":"🎉 گەیاندنی بەخۆڕاییت بەدەستهێنا!","No previous order saved yet":"هێشتا هیچ داواکارییەکی پێشوو تۆمار نەکراوە",
      "Guest shopping — no account needed":"کڕینی بێ ئەکاونت","Delivery area: Duhok":"ناوچەی گەیاندن: دهۆک","Prices shown in IQD":"نرخەکان بە دیناری عێراقی نیشان دەدرێن",
      "Open menu":"کردنەوەی لیستی سەرەکی","Barcode search":"گەڕان بە بارکۆد","Guest account":"ئەکاونتی میوان","Total":"کۆی گشتی","Name":"ناو","Phone":"ژمارەی مۆبایل","Address":"ناونیشان","Your name":"ناوت","Phone number":"ژمارەی مۆبایل","Delivery address":"ناونیشانی گەیاندن","Please enter your name, phone and address":"تکایە ناو، ژمارەی مۆبایل و ناونیشانەکەت بنووسە","Please enter a valid phone number":"تکایە ژمارەیەکی مۆبایلی دروست بنووسە"
    },
    ar: {
      "Duhok":"دهوك","Free Delivery ≥ 15,000 IQD":"توصيل مجاني ≥ 15,000 دينار","8:00 AM – 11:00 PM":"8:00 صباحاً – 11:00 مساءً",
      "Shopping Made Easy":"التسوق أصبح أسهل","All Products":"جميع المنتجات","Search for products...":"ابحث عن المنتجات...","Home":"الرئيسية","All Categories":"جميع الأقسام","All Categories⌄":"جميع الأقسام⌄",
      "Special Offers":"عروض خاصة","🔥 Special Offers":"🔥 عروض خاصة","★ Best Sellers":"★ الأكثر مبيعاً","Best Sellers":"الأكثر مبيعاً","New Products":"منتجات جديدة","About Us":"من نحن","Contact":"اتصل بنا",
      "Your Daily Needs...":"كل احتياجاتك اليومية... ","In One Place!":"في مكان واحد!","✓ Best Quality":"✓ أفضل جودة","✓ Best Price":"✓ أفضل سعر","✓ Fast Delivery":"✓ توصيل سريع","Shop Now":"تسوق الآن","BEST":"أفضل","CHOICE":"اختيار",
      "Snacks":"وجبات خفيفة","Drinks":"مشروبات","Wafers":"ويفر","Tea":"شاي","Fruit":"فواكه","Fresh":"طازج","Pantry":"مواد غذائية","Biscuits":"بسكويت","Chocolates":"شوكولاتة","Cakes":"كعك","Dairy":"منتجات الألبان","Household":"مستلزمات المنزل","Personal Care":"العناية الشخصية","More":"المزيد",
      "Filter Products":"تصفية المنتجات","City":"المدينة","All Cities":"كل المدن","Brand":"العلامة التجارية","All Brands":"كل العلامات","Price Range":"نطاق السعر","Reset Filters ↻":"إعادة ضبط التصفية ↻","Free Delivery":"توصيل مجاني",
      "View All →":"عرض الكل →","Popular Products":"منتجات شائعة","Load More Products":"تحميل المزيد","Quick Add":"إضافة سريعة","Add products easily!":"أضف المنتجات بسهولة!","Your Cart":"سلة التسوق","Total:":"الإجمالي:","View Cart →":"عرض السلة →",
      "One-Click Reorder":"إعادة الطلب بنقرة واحدة","Order again with one click!":"اطلب مرة أخرى بنقرة واحدة!","Reorder Now →":"أعد الطلب الآن →",
      "Secure Payment":"دفع آمن","Cash on Delivery":"الدفع عند الاستلام","24/7 Support":"دعم على مدار الساعة","We're here to help":"نحن هنا لمساعدتك","Easy Returns":"إرجاع سهل","No worries":"لا داعي للقلق","Trusted Store":"متجر موثوق","For a better shopping":"لتجربة تسوق أفضل",
      "Quick Links":"روابط سريعة","Categories":"الأقسام","Products":"المنتجات","Our Services":"خدماتنا","Online Shopping":"التسوق الإلكتروني","Fast Delivery":"توصيل سريع","Best Offers":"أفضل العروض","Follow Us":"تابعنا",
      "Cart":"السلة","Wishlist":"المفضلة","More store information is available below":"معلومات إضافية عن المتجر أدناه","Your cart is empty.":"سلة التسوق فارغة.","Your cart is empty":"سلة التسوق فارغة",
      "Ask for price":"اسأل عن السعر","No products found. Try another search.":"لم يتم العثور على منتجات. جرّب بحثاً آخر","Checkout with WhatsApp →":"إتمام الطلب عبر واتساب →","Guest checkout · No account required":"طلب دون الحاجة إلى حساب",
      "Add items to unlock free delivery":"أضف منتجات للحصول على التوصيل المجاني","🎉 You unlocked free delivery!":"🎉 لقد حصلت على التوصيل المجاني!","No previous order saved yet":"لا يوجد طلب سابق محفوظ",
      "Guest shopping — no account needed":"تسوق دون حساب","Delivery area: Duhok":"منطقة التوصيل: دهوك","Prices shown in IQD":"الأسعار معروضة بالدينار العراقي",
      "Open menu":"فتح القائمة","Barcode search":"البحث بالباركود","Guest account":"حساب زائر","Total":"الإجمالي","Name":"الاسم","Phone":"رقم الهاتف","Address":"العنوان","Your name":"اسمك","Phone number":"رقم الهاتف","Delivery address":"عنوان التوصيل","Please enter your name, phone and address":"يرجى إدخال الاسم ورقم الهاتف والعنوان","Please enter a valid phone number":"يرجى إدخال رقم هاتف صحيح"
    }
  };
  const terms = {
    bad:{"Orange":"پرتەقاڵی","Strawberry":"توتفڕەنگی","Chocolate":"شکولات","Milk":"شیر","Cheese":"پەنیر","Spicy":"تیژ","Plain":"سادە","Mini":"بچووک","Biscuit":"بیسکویت","Biscuits":"بیسکویت","Cake":"کێک","Coconut":"نارگیل","Hazelnut":"فستق","Vanilla":"ڤانیلا","Banana":"مۆز","Lemon":"لیمۆ","Apple":"سێڤ","Water":"ئاڤ","Energy":"ئەنەرژی","Drink":"ڤەخوارن","Juice":"شەربەت","Potato":"پەتاتە","Chips":"چیپس","Salt":"خوێ","Sugar":"شەکر","Cream":"کریم","Filled":"پڕکری","Roasted":"بەربووی","Extra":"زێدە","Dark":"ڕەش","White":"سپێ","with":"دگەل","and":"و","Covered":"داپۆشراوی"},
    sor:{"Orange":"پرتەقاڵی","Strawberry":"توتفرەنگی","Chocolate":"شۆکۆلات","Milk":"شیر","Cheese":"پەنیر","Spicy":"تیژ","Plain":"سادە","Mini":"بچووک","Biscuits":"بیسکویت","Biscuit":"بیسکویت","Cake":"کێک","Coconut":"نارگیل","Hazelnut":"فستق","Vanilla":"ڤانیلا","Banana":"مۆز","Lemon":"لیمۆ","Apple":"سێو","Water":"ئاو","Energy":"وزە","Drink":"خواردنەوە","Juice":"شەربەت","Potato":"پەتاتە","Chips":"چیپس","Salt":"خوێ","Sugar":"شەکر","Cream":"کرێم","Filled":"پڕکراو","Roasted":"برژاو","Extra":"زیادە","Dark":"ڕەش","White":"سپی","with":"لەگەڵ","and":"و","Covered":"داپۆشراو"},
    ar:{"Orange":"برتقال","Strawberry":"فراولة","Chocolate":"شوكولاتة","Milk":"حليب","Cheese":"جبن","Spicy":"حار","Plain":"سادة","Mini":"صغير","Biscuits":"بسكويت","Biscuit":"بسكويت","Cake":"كعك","Coconut":"جوز الهند","Hazelnut":"بندق","Vanilla":"فانيلا","Banana":"موز","Lemon":"ليمون","Apple":"تفاح","Water":"ماء","Energy":"طاقة","Drink":"مشروب","Juice":"عصير","Potato":"بطاطا","Chips":"رقائق","Salt":"ملح","Sugar":"سكر","Cream":"كريمة","Filled":"محشو","Roasted":"محمص","Extra":"إضافي","Dark":"داكن","White":"أبيض","with":"مع","and":"و","Covered":"مغطى"}
  };
  let lang=localStorage.getItem("ukm-language")||"en";
  const originalNodes=new Set();
  function translateText(original) {
    const map=phrases[lang]||{};
    if(map[original]) return map[original];
    if(lang==="en") return original;
    if(/^\\d[\\d,]* products$/.test(original)) return original.replace(" products",lang==="ar"?" منتج":lang==="sor"?" بەرهەم":" بەرهەم");
    if(original.endsWith(" added to cart")) {
      const name=original.slice(0,-14);
      return (lang==="bad"?"بەرهەم زێدە کرا: ":lang==="sor"?"بەرهەم زیاد کرا: ":"تمت إضافة: ")+translateProduct(name);
    }
    if(original.startsWith("Buy ") && original.endsWith(" IQD more for free delivery")) {
      const amount=original.slice(4,-27);
      return lang==="bad"?"بۆ گەهاندنا بێبەرامبەر "+amount+" دینار زێدە بکڕە":lang==="sor"?"بۆ گەیاندنی بەخۆڕایی "+amount+" دینار زیاتر بکڕە":"اشترِ بقيمة "+amount+" دينار إضافية للحصول على التوصيل المجاني";
    }
    return translateProduct(original);
  }
  function translateProduct(value) {
    let out=value;
    for(const [en,translated] of Object.entries(terms[lang]||{})) out=out.replace(new RegExp("\\b"+en+"\\b","gi"),translated);
    return out;
  }
  function scan(root=document.body) {
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()) {
      const node=walker.currentNode;
      if(!node.__ukmOriginal) {node.__ukmOriginal=node.nodeValue;originalNodes.add(node);}
      const raw=node.__ukmOriginal;
      const leading=(raw.match(/^\\s*/)||[""])[0], trailing=(raw.match(/\\s*$/)||[""])[0];
      const core=raw.trim();
      if(core) node.nodeValue=leading+translateText(core)+trailing;
    }
    if(root.querySelectorAll) {
      root.querySelectorAll("[placeholder],[aria-label],[title]").forEach(el=>{
        for(const attr of ["placeholder","aria-label","title"]) if(el.hasAttribute(attr)) {
          const key="data-ukm-"+attr;
          if(!el.hasAttribute(key)) el.setAttribute(key,el.getAttribute(attr));
          el.setAttribute(attr,translateText(el.getAttribute(key)));
        }
      });
    }
  }
  function apply() {
    document.documentElement.lang=lang==="bad"?"ku":lang==="sor"?"ckb":lang;
    document.documentElement.dir=lang==="en"?"ltr":"rtl";
    const select=document.getElementById("language"); if(select) select.value=lang;
    originalNodes.forEach(node=>{if(node.isConnected){const raw=node.__ukmOriginal;const lead=(raw.match(/^\\s*/)||[""])[0],tail=(raw.match(/\\s*$/)||[""])[0];node.nodeValue=lead+translateText(raw.trim())+tail;}});
    scan();
  }
  window.UKM_I18N={setLanguage(value){lang=["en","bad","sor","ar"].includes(value)?value:"en";localStorage.setItem("ukm-language",lang);apply();},t:translateText,productName:translateProduct,apply};
  document.addEventListener("DOMContentLoaded",()=>{
    const select=document.getElementById("language");
    if(select) select.addEventListener("change",e=>window.UKM_I18N.setLanguage(e.target.value));
    scan();
    const observer=new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===Node.TEXT_NODE){if(!n.__ukmOriginal){n.__ukmOriginal=n.nodeValue;originalNodes.add(n);}const raw=n.__ukmOriginal;const lead=(raw.match(/^\\s*/)||[""])[0],tail=(raw.match(/\\s*$/)||[""])[0];n.nodeValue=lead+translateText(raw.trim())+tail;}else if(n.nodeType===Node.ELEMENT_NODE)scan(n);})));
    observer.observe(document.body,{childList:true,subtree:true});
    apply();
  });
})();