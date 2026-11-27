AYVORÉ — Website Guide
======================
CHALANE KA TAREEQA: ZIP extract karein aur index.html open karein.
Photos, fonts aur map ke liye internet chahiye.
LIVE KARNE KE LIYE: "ayvore" folder ki sari files hosting (Netlify, Hostinger waghera) par upload karein.

FILES: style.css, config.js, products.js, reviews.js, main.js ab HTML files ke saath hi (same folder mein) hain.

LAUNCH SE PEHLE ZAROOR
0. reviews.js -> Isme jo reviews hain wo SAMPLE hain. Live karne se pehle apne ASLI customers ke reviews se badal dein.
1. config.js  -> "address" mein shop ka asli address, "mapQuery" mein wahi address (ya lat,lng),
   aur "hours" check karein.
2. products.js -> product ke naam, SAMPLE prices, descriptions apne asli stock ke mutabiq karein.
   SPEC list (quartz, alloy case, waghera) bhi sample hai.
3. Photos Unsplash ki temporary stock photos hain. Kisi photo mein doosre brand ka logo ho sakta hai.
   Apni asli photos images/products/ folder bana kar rakhein, phir products.js mein
   img ki jagah likhein: "images/products/regent.jpg"
   Banner aur category photos HTML files ke andar links se lagi hain.
   Agar koi photo load na ho to uski jagah logo nazar aa sakta hai.
4. Policies check karein (ye draft hain, apne business ke mutabiq badlein):
   advance bill mein adjust hota hai | dispatch 1–2 din | delivery 3–6 din | exchange sirf masla hone par, 3 din |
   refund 3–5 din | dispatch se pehle cancel par advance wapis |
   dispatch ke baad cancel/refuse par advance rakha ja sakta hai |
   approved claim ka return courier kharcha AYVORÉ ka | delivery charges WhatsApp par bataye jate hain |
   har ghari dispatch se pehle check hoti hai | live photo/video aur courier tracking di jati hai.

WHATSAPP: "Shop Now" seedha wa.me link kholta hai, message pehle se likha hota hai.
Website koi permission nahi mangti. Lekin phone/browser khud "Open WhatsApp?" pooch sakta hai,
aur customer ko Send khud dabana hota hai.

CONTACT FORM: Backend nahi hai. Form visitor ki Email app, Gmail ya WhatsApp mein message
tayyar karta hai; visitor ko wahan Send dabana hota hai.

MENU / FOOTER / PAGE TEXT: har HTML file mein alag hai. Announcement mein phone ya Rs 300 badlein
to HTML aur policy text mein bhi badalna hoga (config.js sirf contact links, address, map aur
product page ki calculation badalta hai).
