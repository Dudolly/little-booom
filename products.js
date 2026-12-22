// Beispielprodukte – Affiliate-Links (url) einfach durch echte Partner-URLs ersetzen.
const PRODUCTS=[
 {
  "id": 1,
  "img": "images/neck1.jpg?v=2",
  "cat": "schmuck",
  "name": "Feine Gold-Halskette „Aura“",
  "price": 89,
  "badge": "Viral jetzt",
  "why": "Zartes 18K-Gold auf der Haut – der leise Luxus der Saison.",
  "hl": [
   "18K vergoldet, wasserabweisend",
   "Zwei Lagen, verstellbar",
   "Hautfreundlich & nickelfrei"
  ],
  "url": "https://example.com/partner/little-booom-1?ref=DEMO"
 },
 {
  "id": 2,
  "img": "images/neck2.jpg?v=2",
  "cat": "schmuck",
  "name": "Gold Layering-Set „Sol“",
  "price": 69,
  "badge": "Neu im Drop",
  "why": "Feines Gold-Layering, dezent und den ganzen Tag tragbar.",
  "hl": [
   "Zwei zarte Goldketten",
   "Goldener Verschluss",
   "Für Day-to-Night"
  ],
  "url": "https://example.com/partner/little-booom-2?ref=DEMO"
 },
 {
  "id": 3,
  "img": "images/neck3.jpg?v=2",
  "cat": "schmuck",
  "name": "Goldene Gliederkette „Dune“",
  "price": 59,
  "badge": "Bestseller",
  "why": "Ein warmes Gold-Statement – zeitlos statt laut.",
  "hl": [
   "Warmes 18K-Gold",
   "Feine Ankerkette 45 cm",
   "Edelstahl vergoldet"
  ],
  "url": "https://example.com/partner/little-booom-3?ref=DEMO"
 },
 {
  "id": 4,
  "img": "images/lip.jpg?v=2",
  "cat": "skincare",
  "name": "Peptid-Glow Creme",
  "price": 24,
  "badge": "Viral jetzt",
  "why": "Glass-Skin-Glow mit Peptiden – leicht und pflegend.",
  "hl": [
   "Peptide & Shea",
   "Für jeden Hauttyp",
   "Vegan"
  ],
  "url": "https://example.com/partner/little-booom-4?ref=DEMO"
 },
 {
  "id": 5,
  "img": "images/led.jpg?v=2",
  "cat": "skincare",
  "name": "Barrier Repair Lotion",
  "price": 189,
  "badge": "Bestseller",
  "why": "Skin-Barrier-Pflege ist der ruhigste Trend des Jahres.",
  "hl": [
   "Ceramide & Squalan",
   "Parfümfrei",
   "Dermatologisch getestet"
  ],
  "url": "https://example.com/partner/little-booom-5?ref=DEMO"
 },
 {
  "id": 6,
  "img": "images/gua.jpg?v=2",
  "cat": "skincare",
  "name": "Glow-Gesichtsöl",
  "price": 34,
  "badge": "Neu im Drop",
  "why": "Ein Tropfen, ein Ritual – Facial Oils sind zurück.",
  "hl": [
   "Kaltgepresste Pflanzenöle",
   "Braunglas mit Pipette",
   "Ideal für Gua-Sha-Massage"
  ],
  "url": "https://example.com/partner/little-booom-6?ref=DEMO"
 },
 {
  "id": 7,
  "img": "images/matcha.jpg?v=2",
  "cat": "health",
  "name": "Ceremonial Matcha Set",
  "price": 49,
  "badge": "Viral jetzt",
  "why": "Matcha ersetzt bei vielen den Morgenkaffee.",
  "hl": [
   "Bio Ceremonial Grade",
   "Bambusbesen & Schale",
   "Sanfte Energie"
  ],
  "url": "https://example.com/partner/little-booom-7?ref=DEMO"
 },
 {
  "id": 8,
  "img": "images/elec.jpg?v=2",
  "cat": "health",
  "name": "Adaptogen-Tropfen „Calm“",
  "price": 29,
  "badge": "Bestseller",
  "why": "Adaptogene für Ruhe und Fokus – Wellness im Glas.",
  "hl": [
   "Ashwagandha & Reishi",
   "Vegan, ohne Alkohol",
   "30 ml"
  ],
  "url": "https://example.com/partner/little-booom-8?ref=DEMO"
 },
 {
  "id": 9,
  "img": "images/diff.jpg?v=2",
  "cat": "lifestyle",
  "name": "Naturseifen-Set „Sand“",
  "price": 65,
  "badge": "Neu im Drop",
  "why": "Handgemacht, plastikfrei – Slow Living fürs Bad.",
  "hl": [
   "Kaltgerührt, handgemacht",
   "Mit Lavendel & Hafer",
   "Plastikfrei verpackt"
  ],
  "url": "https://example.com/partner/little-booom-9?ref=DEMO"
 }
];
const CATS={schmuck:"Schmuck & Halsketten",skincare:"Skincare",health:"Health & Wellness",lifestyle:"Lifestyle"};