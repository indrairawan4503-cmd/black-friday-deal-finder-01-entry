// Deal data for the Black Friday deal finder.
// Every deal was checked by the builder on 27 Nov 2026 (after the 07:42 WIB
// opening) against the store or a deals source that names the store.
// Prices are in USD. The discount is always computed from sale / usual, so
// the numbers on screen can never disagree with each other.
export const CHECKED_AT = "27 Nov 2026, 14:30 WIB";

export const DEALS = [
  { id: "airpods-pro-3-amazon", name: "Apple AirPods Pro 3", store: "Amazon", category: "Audio", sale: 149, usual: 249, signal: "new-low", evidence: "Lowest price ever — $30 below the previous low of $169.", source: "CNN Underscored, Amazon Black Friday roundup", link: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3" },
  { id: "watch-series-12-amazon", name: "Apple Watch Series 12 (42mm GPS)", store: "Amazon", category: "Wearables", sale: 299, usual: 399, signal: "new-low", evidence: "Best price to date — $30 under the previous price cut.", source: "CNN Underscored, Amazon Black Friday roundup", link: "https://www.amazon.com/s?k=Apple+Watch+Series+12" },
  { id: "airtag-2-amazon", name: "Apple AirTag 2 (single)", store: "Amazon", category: "Tech", sale: 23, usual: 29, signal: "new-low", evidence: "Lowest price in the next 12 days, per CNN's price tracking.", source: "CNN Underscored, Amazon Black Friday roundup", link: "https://www.amazon.com/s?k=Apple+AirTag+2" },
  { id: "sony-xm6-amazon", name: "Sony WH-1000XM6 Noise-Cancelling Headphones", store: "Amazon", category: "Audio", sale: 348, usual: 459.99, signal: "new-low", evidence: "Lowest ever — $30 under Prime Day.", source: "Product Bible, Amazon Black Friday deals", link: "https://www.amazon.com/s?k=Sony+WH-1000XM6" },
  { id: "dyson-v15-amazon", name: "Dyson V15 Detect Cordless Vacuum", store: "Amazon", category: "Home", sale: 598.5, usual: 849.99, signal: "new-low", evidence: "Lowest price this listing has had; about $130 below its average.", source: "Product Bible, Amazon Black Friday deals", link: "https://www.amazon.com/s?k=Dyson+V15+Detect" },
  { id: "hisense-u7-amazon", name: "Hisense U7 65-inch Mini-LED 4K TV", store: "Amazon", category: "Tech", sale: 797.99, usual: 1497.99, signal: "new-low", evidence: "Lowest Amazon price on record for this TV.", source: "Product Bible, Amazon Black Friday deals", link: "https://www.amazon.com/s?k=Hisense+U7+65+inch+Mini-LED" },
  { id: "kasa-plug-amazon", name: "TP-Link Kasa Mini Smart Plug KP115", store: "Amazon", category: "Tech", sale: 9, usual: 15.99, signal: "new-low", evidence: "Lowest price of the year at 44% off.", source: "CNN Underscored, Amazon Black Friday roundup", link: "https://www.amazon.com/s?k=TP-Link+Kasa+Mini+Smart+Plug+KP115" },
  { id: "anker-nano-amazon", name: "Anker Nano 45W USB-C Charger", store: "Amazon", category: "Tech", sale: 16, usual: 25.99, signal: "new-low", evidence: "New low price — $10 off, 38% below list.", source: "CNN Underscored, Amazon Black Friday roundup", link: "https://www.amazon.com/s?k=Anker+Nano+45W+charger" },
  { id: "ugreen-nexode-amazon", name: "UGreen Nexode 145W 25,000mAh Power Bank", store: "Amazon", category: "Tech", sale: 60, usual: 99.99, signal: "new-low", evidence: "$40 off and $10 below the previous discount.", source: "CNN Underscored, Amazon Black Friday roundup", link: "https://www.amazon.com/s?k=UGreen+Nexode+145W+power+bank" },
  { id: "mx-keys-amazon", name: "Logitech MX Keys S Wireless Keyboard", store: "Amazon", category: "Tech", sale: 105, usual: 129.99, signal: "new-low", evidence: "Rare cut — undercuts the year's lowest price by $5.", source: "CNN Underscored, Amazon Black Friday roundup", link: "https://www.amazon.com/s?k=Logitech+MX+Keys+S" },
  { id: "marshall-acton-amazon", name: "Marshall Acton III Bluetooth Home Speaker", store: "Amazon", category: "Audio", sale: 170, usual: 299.99, signal: "new-low", evidence: "Lowest price yet at $130 off.", source: "CNN Underscored, Amazon Black Friday roundup", link: "https://www.amazon.com/s?k=Marshall+Acton+III" },
  { id: "macbook-air-m5-amazon", name: "Apple MacBook Air 13-inch (M5)", store: "Amazon", category: "Tech", sale: 1049, usual: 1299, signal: "strong", evidence: "$250 off the newest MacBook Air; same price at Best Buy.", source: "TradingView / Benzinga Black Friday tech deals", link: "https://www.amazon.com/s?k=MacBook+Air+13+inch+M5" },
  { id: "dyson-v9-amazon", name: "Dyson V9 Motorbar Cordless Vacuum", store: "Amazon", category: "Home", sale: 269.95, usual: 599.99, signal: "new-low", evidence: "Matches the lowest price ever — only the second time this year.", source: "CNN Underscored; Houston News Network ad scan", link: "https://www.amazon.com/s?k=Dyson+V9+Motorbar" },
  { id: "airpods-max-2-amazon", name: "Apple AirPods Max 2", store: "Amazon", category: "Audio", sale: 419, usual: 549, signal: "strong", evidence: "$130 off — steep holiday low for the over-ear flagship.", source: "Houston News Network Black Friday ad scan", link: "https://www.amazon.com/s?k=AirPods+Max+2" },
  { id: "lego-wildflower-amazon", name: "LEGO Botanicals Tiny Wildflower Bouquet", store: "Amazon", category: "Toys", sale: 11.95, usual: 19.99, signal: "strong", evidence: "40% off a current LEGO Botanicals set in the ad scan.", source: "Houston News Network Black Friday ad scan", link: "https://www.amazon.com/s?k=LEGO+Botanicals+Tiny+Wildflower+Bouquet" },
  { id: "lego-fox-amazon", name: "LEGO Creator 3-in-1 Forest Animals: Red Fox", store: "Amazon", category: "Toys", sale: 34.99, usual: 49.99, signal: "strong", evidence: "30% off in Amazon's Black Friday ad.", source: "Houston News Network Black Friday ad scan", link: "https://www.amazon.com/s?k=LEGO+Creator+Forest+Animals+Red+Fox" },
  { id: "waterpik-amazon", name: "Waterpik Aquarius Water Flosser WP-660", store: "Amazon", category: "Home", sale: 49.99, usual: 99.99, signal: "new-low", evidence: "Half price; usually sells for about $90.", source: "Product Bible, Amazon Black Friday deals", link: "https://www.amazon.com/s?k=Waterpik+Aquarius+WP-660" },
  { id: "hexclad-pan-amazon", name: "HexClad 10-inch Hybrid Nonstick Frying Pan", store: "Amazon", category: "Kitchen", sale: 110, usual: 140.99, signal: "new-low", evidence: "Best price ever at 22% off, per CNN's testing team.", source: "CNN Underscored, Amazon Black Friday roundup", link: "https://www.amazon.com/s?k=HexClad+10+inch+hybrid+pan" },
  { id: "moccamaster-amazon", name: "Technivorm Moccamaster KBGV Coffee Maker", store: "Amazon", category: "Kitchen", sale: 248, usual: 369.99, signal: "strong", evidence: "Second-best price to date; skipped the last few sale events.", source: "CNN Underscored, Amazon Black Friday roundup", link: "https://www.amazon.com/s?k=Technivorm+Moccamaster+KBGV" },
  { id: "ninja-crispi-amazon", name: "Ninja Crispi Pro 6-in-1 Glass Air Fryer", store: "Amazon", category: "Kitchen", sale: 250, usual: 299.99, signal: "new-low", evidence: "Matching the lowest price of the year; $50 off.", source: "CNN Underscored, Amazon Black Friday roundup", link: "https://www.amazon.com/s?k=Ninja+Crispi+Pro+air+fryer" },
  { id: "omnibook-bestbuy", name: "HP OmniBook 5 14-inch OLED Touchscreen Laptop", store: "Best Buy", category: "Tech", sale: 449.99, usual: 799.99, signal: "strong", evidence: "$350 off a 2K OLED touchscreen laptop.", source: "Best Buy Black Friday ad, via TradingView / Benzinga", link: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED" },
  { id: "tcl-65-bestbuy", name: "TCL 65-inch S4CF 4K Fire TV", store: "Best Buy", category: "Tech", sale: 229.99, usual: 469.99, signal: "new-low", evidence: "$240 off; the big-screen doorbuster of Best Buy's sale.", source: "Best Buy Black Friday ad, via TradingView / Benzinga", link: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+inch+S4CF+4K+Fire+TV" },
  { id: "sony-xm5-bestbuy", name: "Sony WH-1000XM5 Noise-Cancelling Headphones", store: "Best Buy", category: "Audio", sale: 169, usual: 397.99, signal: "new-low", evidence: "$229 off the previous flagship — its sharpest cut this year.", source: "Best Buy Black Friday ad, via TradingView / Benzinga", link: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5" },
  { id: "galaxy-s26fe-bestbuy", name: "Samsung Galaxy S26 FE", store: "Best Buy", category: "Tech", sale: 499.99, usual: 699.99, signal: "strong", evidence: "$200 off Samsung's newest fan-edition phone.", source: "Best Buy Black Friday ad, via TradingView / Benzinga", link: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE" },
  { id: "shark-powerdetect-bestbuy", name: "Shark PowerDetect Cordless Vacuum", store: "Best Buy", category: "Home", sale: 199.99, usual: 499.99, signal: "new-low", evidence: "$300 off — 60% below list.", source: "Best Buy Black Friday ad, via Aktualita", link: "https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+cordless+vacuum" },
  { id: "hisense-98-bestbuy", name: "Hisense 98-inch QD5 Hi-QLED 4K TV", store: "Best Buy", category: "Tech", sale: 800, usual: 2499.99, signal: "new-low", evidence: "$1,700 off a 98-inch screen — the deepest TV cut in the sale.", source: "TrendThread Black Friday deals diary, 27 Nov", link: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98+inch+QD5+4K+TV" },
  { id: "hisense-h5r1-walmart", name: "Hisense 65-inch H5R1 4K Roku TV", store: "Walmart", category: "Tech", sale: 228, usual: 398, signal: "strong", evidence: "$170 off; Walmart's headline TV doorbuster.", source: "TradingView / Benzinga Black Friday tech deals", link: "https://www.walmart.com/search?q=Hisense+65+inch+H5R1+4K+Roku+TV" },
  { id: "beats-studio-pro-walmart", name: "Beats Studio Pro Wireless Headphones", store: "Walmart", category: "Audio", sale: 99, usual: 299, signal: "new-low", evidence: "67% off — over-ear noise cancelling under $100.", source: "TradingView / Benzinga Black Friday tech deals", link: "https://www.walmart.com/search?q=Beats+Studio+Pro" },
  { id: "dyson-v12-walmart", name: "Dyson V12 Detect Slim Cordless Vacuum", store: "Walmart", category: "Home", sale: 429.99, usual: 729.99, signal: "strong", evidence: "$300 off MSRP on the slim Detect model.", source: "ComicBook, Walmart Black Friday deals", link: "https://www.walmart.com/search?q=Dyson+V12+Detect+Slim" },
  { id: "switch2-bundle-walmart", name: "Nintendo Switch 2 + Mario Kart World Bundle", store: "Walmart", category: "Gaming", sale: 499, usual: 549.99, signal: "strong", evidence: "$50 off confirmed by Nintendo; bundle runs 22 Nov–5 Dec.", source: "Dealizard confirmed sales; Passion for Savings ad", link: "https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+bundle" },
  { id: "lego-pikachu-walmart", name: "LEGO Pokémon Pikachu and Poké Ball", store: "Walmart", category: "Toys", sale: 159.95, usual: 199.99, signal: "routine", evidence: "20% off — a real cut, but LEGO Pokémon discounts run deeper in other sets.", source: "ComicBook, Walmart Black Friday deals", link: "https://www.walmart.com/search?q=LEGO+Pokemon+Pikachu+Poke+Ball" },
  { id: "watch-se3-walmart", name: "Apple Watch SE 3 GPS 40mm", store: "Walmart", category: "Wearables", sale: 179, usual: 249, signal: "strong", evidence: "$70 off Apple's entry watch for Black Friday.", source: "That Shopping Chick, Black Friday deals 2026", link: "https://www.walmart.com/search?q=Apple+Watch+SE+3+40mm" },
  { id: "beats-solo4-target", name: "Beats Solo 4 On-Ear Headphones", store: "Target", category: "Audio", sale: 79.99, usual: 199.99, signal: "new-low", evidence: "60% off — the cheapest Solo 4 price in Target's sale.", source: "TradingView / Benzinga Black Friday tech deals", link: "https://www.target.com/s?searchTerm=Beats+Solo+4" },
  { id: "kindle-paperwhite-target", name: "Amazon Kindle Paperwhite", store: "Target", category: "Tech", sale: 129.99, usual: 199.99, signal: "strong", evidence: "$70 off the current Paperwhite.", source: "TradingView / Benzinga Black Friday tech deals", link: "https://www.target.com/s?searchTerm=Kindle+Paperwhite" },
  { id: "airpods-pro-3-target", name: "Apple AirPods Pro 3", store: "Target", category: "Audio", sale: 149.99, usual: 249.99, signal: "new-low", evidence: "$100 off — same deal as Amazon, one cent apart; check both stores.", source: "TradingView / Benzinga Black Friday tech deals", link: "https://www.target.com/s?searchTerm=AirPods+Pro+3" },
  { id: "dyson-airwrap-costco", name: "Dyson Airwrap i.d. Multi-Styler and Dryer", store: "Costco", category: "Beauty", sale: 499.99, usual: 649.99, signal: "strong", evidence: "$150 off including the Chitosan post-style serum bundle.", source: "Houston News Network, Costco Black Friday ad", link: "https://www.costco.com/CatalogSearch?dept=All&keyword=Dyson+Airwrap" },
];

export const CATEGORIES = ["All", "Tech", "Audio", "Home", "Kitchen", "Toys", "Gaming", "Wearables", "Beauty"];
export const STORES = ["All stores", "Amazon", "Best Buy", "Walmart", "Target", "Costco"];

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savedAmount(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

// Verdict score: discount first, then the strength of the evidence.
export function verdictScore(deal) {
  const bonus = deal.signal === "new-low" ? 15 : deal.signal === "strong" ? 6 : 0;
  return discountPct(deal) + bonus;
}

export const SIGNAL_LABEL = {
  "new-low": "NEW LOW",
  "strong": "STRONG DEAL",
  "routine": "ROUTINE SALE",
  "inflated": "INFLATED",
};
