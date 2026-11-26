/* ===== PRODUCTS — naam, price, image aur details yahan se edit karein =====
   img: Unsplash photo ID, ya apni file ka path jaise "images/products/watch1.jpg" */
const CATEGORIES = {
  men:    {name:"Men's Watches",   page:"men.html",    subs:{"classic":"Classic Watches","chronograph":"Chronograph Watches","dress":"Luxury Dress Watches"}},
  women:  {name:"Women's Watches", page:"women.html",  subs:{"elegant":"Elegant Watches","jewelry":"Jewelry Watches","everyday":"Everyday Watches"}},
  couple: {name:"Couple Watches",  page:"couple.html", subs:{"classic-sets":"Classic Couple Sets","luxury-sets":"Luxury Couple Sets","everyday-sets":"Everyday Couple Sets"}}
};
const SPEC = {
  classic:["Analog quartz","Alloy case","Leather-style strap"], chronograph:["Quartz, chronograph styling","Alloy case","Link or leather-style strap"],
  dress:["Analog quartz","Slim polished case","Dress strap"], elegant:["Analog quartz","Slim alloy case","Fine strap"],
  jewelry:["Analog quartz","Embellished case","Bracelet strap"], everyday:["Analog quartz","Lightweight case","Comfort strap"],
  "classic-sets":["2 analog quartz watches","Matching design","His & Hers sizes"], "luxury-sets":["2 analog quartz watches","Polished finish","His & Hers sizes"],
  "everyday-sets":["2 analog quartz watches","Lightweight daily wear","His & Hers sizes"]
};
const P=(id,name,cat,sub,price,img,desc,tag="")=>({id,name,cat,sub,price,img,desc,tag});
const PRODUCTS = [
 P("regent","Regent Classic","men","classic",3499,"1616928231359-fc8b7e244c3b","A clean round dial and a dark strap make the Regent an easy partner for office shirts and weekend kurtas alike.","Bestseller"),
 P("heritage","Heritage Silver","men","classic",3799,"1620625515032-6ed0c1790c75","A bright, uncluttered face with a timeless profile, designed to read at a glance."),
 P("voyager","Voyager Chrono","men","chronograph",4999,"1524805444758-089113d48a6d","Sporty chronograph styling with warm leather tones for men who like detail on the dial.","New"),
 P("apex","Apex Steel Chrono","men","chronograph",5499,"1629581678313-36cf745a9af9","A confident multi-dial look on a linked bracelet that moves easily from work to evening."),
 P("sovereign","Sovereign Dress","men","dress",5999,"1623998021450-85c29c644e0d","Rich gold accents against a deep dial, made for weddings, dinners and formal evenings.","Signature"),
 P("monarch","Monarch Dress","men","dress",6499,"1619134778706-7015533a6150","A refined two-tone character that sits neatly under a cuff."),
 P("celine","Céline Grace","women","elegant",3999,"1751437774882-deeea4352018","Soft warm tones and a graceful silhouette for a polished, understated finish.","Bestseller"),
 P("amara","Amara Slim","women","elegant",3699,"1451290337906-ac938fc89bce","A slim, refined dial that pairs beautifully with both eastern and western wear."),
 P("lumiere","Lumière Jewel","women","jewelry",5299,"1751437761644-460ae92e34c9","A sparkling statement piece that wears like jewellery on festive occasions.","Signature"),
 P("opaline","Opaline Bracelet","women","jewelry",4799,"1590736969955-71cc94801759","A bracelet-inspired design that layers well with bangles and rings."),
 P("noor","Noor Daily","women","everyday",2999,"1506193095-80bc749473f2","Light, versatile and simple to style, from university mornings to family evenings.","New"),
 P("mira","Mira Everyday","women","everyday",2799,"1584208123923-cc027813cbcb","An easy daily watch with a clear dial and a comfortable fit."),
 P("union","Union Classic Set","couple","classic-sets",6499,"1662333084914-3eea84762671","A coordinated pair with a timeless design. A thoughtful gift for engagements and anniversaries.","Bestseller"),
 P("vow","Vow Classic Set","couple","classic-sets",6999,"1657159810575-95dcfe021c5f","Two matching classics, sized for him and for her."),
 P("eternal","Éternel Luxury Set","couple","luxury-sets",9999,"1657159810382-226b58af626f","Our dressiest pairing, chosen for weddings and milestone gifts.","Signature"),
 P("royal","Royale Luxury Set","couple","luxury-sets",10999,"1772460667113-2010dd647ebe","A rich, polished pair for couples who enjoy a bolder finish."),
 P("together","Together Daily Set","couple","everyday-sets",5499,"1524592094714-0f0654e20314","Relaxed matching watches made for everyday wear.","New"),
 P("duo","Duo Casual Set","couple","everyday-sets",4999,"1434056886845-dac89ffe9b56","A minimal, easy-to-wear set with a modern casual feel.")
];
