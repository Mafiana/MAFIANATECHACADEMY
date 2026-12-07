export const SHOP_CATEGORIES = ["All", "Laptop", "Mouse", "Keyboard", "Flash", "Bag", "Charger", "Headset"];

// img = main picture. imgs (optional) = extra pictures shown as thumbnails. specs (optional) = the "System configuration" table.
// To use a real photo, put it in /public/shop and change the file name below.
const COMMON = [["Condition", "UK used, Grade A"], ["Warranty", "30 days"]];

export const DEFAULT_SHOP = [
  {
    id: "l1", name: "HP EliteBook 840 G5", price: 320000, cat: "Laptop", stock: 6,
    img: "/shop/laptop-hp-elitebook-1.svg", imgs: ["/shop/laptop-hp-elitebook-1.svg", "/shop/laptop-hp-elitebook-2.svg"],
    desc: "Slim business laptop. Fast, light and tough, great for office work and learning to code.",
    specs: [["Processor", "Intel Core i5-8350U (4 cores, up to 3.6 GHz)"], ["Memory (RAM)", "8 GB DDR4 (upgradeable)"], ["Storage", "256 GB SSD"], ["Display", "14\" Full HD (1920 × 1080)"], ["Graphics", "Intel UHD 620"], ["Operating system", "Windows 11 Pro"], ["Battery", "About 6 to 8 hours"], ["Ports", "2 × USB-A, USB-C, HDMI, LAN"], ["Extras", "Backlit keyboard, fingerprint reader, webcam"], ...COMMON],
  },
  {
    id: "l2", name: "Lenovo ThinkPad T480", price: 295000, cat: "Laptop", stock: 8,
    img: "/shop/laptop-thinkpad-t480-1.svg", imgs: ["/shop/laptop-thinkpad-t480-1.svg", "/shop/laptop-thinkpad-t480-2.svg"],
    desc: "The classic student and office workhorse. Great keyboard and long battery life.",
    specs: [["Processor", "Intel Core i5-8250U (4 cores, up to 3.4 GHz)"], ["Memory (RAM)", "8 GB DDR4 (upgradeable)"], ["Storage", "256 GB SSD"], ["Display", "14\" Full HD (1920 × 1080)"], ["Graphics", "Intel UHD 620"], ["Operating system", "Windows 11 Pro"], ["Battery", "About 6 to 8 hours"], ["Ports", "2 × USB-A, 2 × USB-C, HDMI, LAN"], ["Extras", "Backlit keyboard, fingerprint reader, webcam"], ...COMMON],
  },
  {
    id: "l3", name: "Dell Latitude 7490", price: 310000, cat: "Laptop", stock: 5,
    img: "/shop/laptop-dell-latitude-1.svg", imgs: ["/shop/laptop-dell-latitude-1.svg", "/shop/laptop-dell-latitude-2.svg"],
    desc: "Lightweight and quick. A solid choice for Excel, design and web development classes.",
    specs: [["Processor", "Intel Core i5-8350U (4 cores, up to 3.6 GHz)"], ["Memory (RAM)", "8 GB DDR4 (upgradeable)"], ["Storage", "256 GB SSD"], ["Display", "14\" Full HD (1920 × 1080)"], ["Graphics", "Intel UHD 620"], ["Operating system", "Windows 11 Pro"], ["Battery", "About 6 to 8 hours"], ["Ports", "2 × USB-A, USB-C, HDMI, LAN, SD card reader"], ["Extras", "Backlit keyboard, webcam"], ...COMMON],
  },
  {
    id: "l4", name: "Apple MacBook Air M1", price: 950000, cat: "Laptop", stock: 3,
    img: "/shop/laptop-macbook-air-1.svg", imgs: ["/shop/laptop-macbook-air-1.svg", "/shop/laptop-macbook-air-2.svg"],
    desc: "Very fast and quiet with all-day battery. Ideal for design, video and development.",
    specs: [["Processor", "Apple M1 chip (8-core CPU, 7-core GPU)"], ["Memory (RAM)", "8 GB unified memory"], ["Storage", "256 GB SSD"], ["Display", "13.3\" Retina (2560 × 1600)"], ["Graphics", "Apple M1 integrated GPU"], ["Operating system", "macOS"], ["Battery", "Up to 18 hours (Apple rating)"], ["Ports", "2 × Thunderbolt / USB 4, headphone jack"], ["Extras", "Touch ID, backlit keyboard, FaceTime HD camera"], ...COMMON],
  },
  { id: "m1", name: "HP Wired Mouse", price: 4500, img: "/shop/mouse-hp-wired.jpg", desc: "Simple USB wired mouse, reliable for class and office", cat: "Mouse", stock: 25 },
  { id: "m2", name: "Gaming Mouse (Red LED)", price: 12000, img: "/shop/mouse-gaming-red.jpg", desc: "Wired gaming mouse with red lighting", cat: "Mouse", stock: 12 },
  { id: "m3", name: "Fnatic Orange Wireless Mouse", price: 25000, img: "/shop/mouse-fnatic-orange.jpg", desc: "Lightweight wireless gaming mouse", cat: "Mouse", stock: 8 },
  { id: "m4", name: "Wireless Mouse Black/Green", price: 7000, img: "/shop/mouse-wireless-black-green.jpg", desc: "Compact wireless mouse with USB receiver", cat: "Mouse", stock: 20 },
  { id: "m5", name: "White Purple Wireless Mouse", price: 15000, img: "/shop/mouse-white-purple.jpg", desc: "Ergonomic wireless mouse with side buttons", cat: "Mouse", stock: 10 },
  { id: "m6", name: "ASUS ROG Gaming Mouse", price: 35000, img: "/shop/mouse-rog-stand.jpg", desc: "Premium gaming mouse with RGB and charging stand", cat: "Mouse", stock: 5 },
  { id: "m7", name: "ASUS ROG Wireless Mouse", price: 32000, img: "/shop/mouse-rog-wireless.jpg", desc: "Wireless gaming mouse with RGB lighting", cat: "Mouse", stock: 6 },
  { id: "m8", name: "Classic Wired Mouse", price: 4000, img: "/shop/mouse-wired-classic.jpg", desc: "Comfortable wired USB mouse for everyday use", cat: "Mouse", stock: 30 },
  { id: "m9", name: "RGB Wireless Mouse", price: 9000, img: "/shop/mouse-rgb-wireless.jpg", desc: "Slim wireless mouse with RGB edge lighting", cat: "Mouse", stock: 15 },
  { id: "2", name: "Keyboard", price: 10000, img: "/shop/keyboard.jpeg", desc: "Full size, soft keys", cat: "Keyboard", stock: 15 },
  { id: "f1", name: "SanDisk Metal USB 3.0", price: 12000, img: "/shop/flash-sandisk-metal.jpg", desc: "Metal body SanDisk USB 3.0 flash drive", cat: "Flash", stock: 25 },
  { id: "f2", name: "SamData Twist Flash Drive", price: 8000, img: "/shop/flash-samdata-twist.jpg", desc: "Swivel USB flash drive (black or blue)", cat: "Flash", stock: 30 },
  { id: "f3", name: "OTG USB Flash 1TB", price: 25000, img: "/shop/flash-otg-1tb.jpg", desc: "Dual USB-A + USB-C OTG flash drive, large capacity", cat: "Flash", stock: 10 },
  { id: "f4", name: "SanDisk USB 16GB", price: 5000, img: "/shop/flash-sandisk-16gb.jpg", desc: "Compact SanDisk 16GB USB 3.0 flash drive", cat: "Flash", stock: 40 },
  { id: "f5", name: "SanDisk Cruzer 32GB", price: 7000, img: "/shop/flash-sandisk-32gb.jpg", desc: "SanDisk Cruzer Blade 32GB USB flash drive", cat: "Flash", stock: 35 },
  { id: "4", name: "Laptop charger", price: 15000, img: "/shop/charger.jpeg", desc: "Compatible with common models", cat: "Charger", stock: 12 },
  { id: "b1", name: "Black Laptop Bag", price: 14000, img: "/shop/bag-black.jpg", desc: "Padded sleeve with handles and shoulder strap, fits up to 15.6 inch", cat: "Bag", stock: 15 },
  { id: "b2", name: "Grey Laptop Bag", price: 14000, img: "/shop/bag-grey.jpg", desc: "Fabric laptop briefcase with dual handles and strap, fits up to 15.6 inch", cat: "Bag", stock: 15 },
  { id: "b3", name: "Blue Pink Laptop Bag", price: 15000, img: "/shop/bag-blue-pink.jpg", desc: "Stylish padded bag with pink handles and teddy charm, fits up to 15.6 inch", cat: "Bag", stock: 12 },
  { id: "h1", name: "Cloud Blue Wireless Headphones", price: 18000, img: "/shop/headphones-cloud-blue.jpg", desc: "Foldable, Bluetooth, for study & music", cat: "Headset", stock: 12 },
  { id: "h2", name: "Lavender Purple Wireless Headphones", price: 18000, img: "/shop/headphones-lavender.jpg", desc: "Soft cups, Bluetooth, for class & music", cat: "Headset", stock: 12 },
  { id: "h3", name: "Black Beige Wireless Headphones", price: 18000, img: "/shop/headphones-black-beige.jpg", desc: "Over-ear, Bluetooth, for class & calls", cat: "Headset", stock: 12 },
  { id: "h4", name: "Blush Pink Wireless Headphones", price: 18000, img: "/shop/headphones-blush-pink.jpg", desc: "Lightweight, Bluetooth, for music & study", cat: "Headset", stock: 12 },
  { id: "h5", name: "Black & Red Gaming Headset with Mic", price: 14500, img: "/shop/headphones-gaming-black-red.jpg", desc: "Wired, with mic, for gaming & calls", cat: "Headset", stock: 10 },
];

const KEY = "maf_shop_products";
const fix = (list) => list.map((p) => (p.cat === "Audio" ? { ...p, cat: "Headset" } : p)); // the Audio tab is now Headset

export function loadShop() {
  if (typeof window === "undefined") return DEFAULT_SHOP;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_SHOP;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? fix(parsed) : DEFAULT_SHOP;
  } catch {
    return DEFAULT_SHOP;
  }
}

export function saveShop(list) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new Event("maf-shop-updated"));
}
