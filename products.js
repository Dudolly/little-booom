// Beispielprodukte – Affiliate-Links (url) einfach durch echte Partner-URLs ersetzen.
const PRODUCTS=[
 {
  "id": 1,
  "img": "images/neck1.jpg",
  "cat": "schmuck",
  "name": "Chunky Gold Layering-Halskette",
  "price": 89,
  "badge": "Viral jetzt",
  "why": "Mutiges Gold-Layering ist der Schmucktrend der Saison.",
  "hl": [
   "18K vergoldet, wasserabweisend",
   "Zwei Lagen, verstellbar",
   "Hautfreundlich & nickelfrei"
  ],
  "url": "https://example.com/partner/little-booom-1?ref=DEMO"
 },
 {
  "id": 2,
  "img": "images/neck2.jpg",
  "cat": "schmuck",
  "name": "Süßwasserperlen-Choker „Sol“",
  "price": 69,
  "badge": "Neu im Drop",
  "why": "Perlen sind zurück – modern, ungleichmäßig, lässig.",
  "hl": [
   "Echte Süßwasserperlen",
   "Goldener Verschluss",
   "Für Day-to-Night"
  ],
  "url": "https://example.com/partner/little-booom-2?ref=DEMO"
 },
 {
  "id": 3,
  "img": "images/neck3.jpg",
  "cat": "schmuck",
  "name": "Minimalistische Medaillon-Kette",
  "price": 59,
  "badge": "Bestseller",
  "why": "Persönlich, zart, zum Gravieren – ein stiller Liebling.",
  "hl": [
   "Gravierbares Medaillon",
   "Feine Ankerkette 45 cm",
   "Edelstahl vergoldet"
  ],
  "url": "https://example.com/partner/little-booom-3?ref=DEMO"
 },
 {
  "id": 4,
  "img": "images/lip.jpg",
  "cat": "skincare",
  "name": "Peptide Lip Treatment",
  "price": 24,
  "badge": "Viral jetzt",
  "why": "Der Glow-Lip-Moment aus TikTok – pflegend statt klebrig.",
  "hl": [
   "Peptide & Shea",
   "Glossy Finish",
   "Vegan"
  ],
  "url": "https://example.com/partner/little-booom-4?ref=DEMO"
 },
 {
  "id": 5,
  "img": "images/led.jpg",
  "cat": "skincare",
  "name": "LED-Lichttherapie Gesichtsmaske",
  "price": 189,
  "badge": "Bestseller",
  "why": "Spa-Technologie für zuhause – sichtbarer Glow.",
  "hl": [
   "Rot- & Nahinfrarotlicht",
   "10 Minuten pro Tag",
   "Kabellos"
  ],
  "url": "https://example.com/partner/little-booom-5?ref=DEMO"
 },
 {
  "id": 6,
  "img": "images/gua.jpg",
  "cat": "skincare",
  "name": "Eisroller & Gua Sha Set",
  "price": 34,
  "badge": "Neu im Drop",
  "why": "Morgendliches Depuffing als kleines Ritual.",
  "hl": [
   "Edelstahl-Eisroller",
   "Rosenquarz Gua Sha",
   "Mit Pflege-Guide"
  ],
  "url": "https://example.com/partner/little-booom-6?ref=DEMO"
 },
 {
  "id": 7,
  "img": "images/matcha.jpg",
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
  "img": "images/elec.jpg",
  "cat": "health",
  "name": "Daily Elektrolyt-Komplex",
  "price": 29,
  "badge": "Bestseller",
  "why": "Hydration ist das neue Wellness-Basic.",
  "hl": [
   "Zuckerfrei",
   "Natrium, Kalium, Magnesium",
   "30 Sticks"
  ],
  "url": "https://example.com/partner/little-booom-8?ref=DEMO"
 },
 {
  "id": 9,
  "img": "images/diff.jpg",
  "cat": "lifestyle",
  "name": "Keramik-Aromadiffuser „Sand“",
  "price": 65,
  "badge": "Neu im Drop",
  "why": "Ruhige Räume, warmes Licht – Slow Living pur.",
  "hl": [
   "Handglasierte Keramik",
   "Leise Ultraschall-Vernebelung",
   "Warmes Ambientelicht"
  ],
  "url": "https://example.com/partner/little-booom-9?ref=DEMO"
 }
];
const CATS={schmuck:"Schmuck & Halsketten",skincare:"Skincare",health:"Health & Wellness",lifestyle:"Lifestyle"};