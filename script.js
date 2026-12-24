const PHONE_NUMBER = '+998 90 752 08 83';
const PHONE_RAW = '998907520883';
const ADDRESS = "Chamanzor ko'chasi, «Keyin» yonida";

const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=500&q=75`;
const pal = {
  telefon: ['#e0e7ff', '#c7d2fe'],
  gadjet: ['#dcfce7', '#bbf7d0'],
  rozgor: ['#e0f2fe', '#bae6fd'],
  fastfood: ['#ffedd5', '#fed7aa'],
  kiyim: ['#fce7f3', '#fbcfe8'],
};
const P = (id, category, name, spec, price, oldPrice, emoji, photo, tags) => ({
  id, category, name, spec, price, oldPrice, emoji,
  img: U(photo), c1: pal[category][0], c2: pal[category][1], tags,
});

const products = [
  /* ========== TELEFONLAR (20) ========== */
  P(1, 'telefon', 'iPhone 16 Pro Max 256GB', '6.9" OLED, A18 Pro, 48MP', 13900000, 15500000, '📱', '1511707171634-5f897ff02aa9', ['iphone', 'ayfon', 'apple', 'telefon']),
  P(2, 'telefon', 'iPhone 16 128GB', '6.1" OLED, A18, 48MP', 9900000, 11000000, '📱', '1592750475338-74b7b21085ab', ['iphone', 'ayfon', 'apple', 'telefon']),
  P(3, 'telefon', 'iPhone 15 Pro 256GB', '6.1" OLED, A17 Pro, titanium', 10900000, 12200000, '📱', '1603891128711-11b4b03bb138', ['iphone', 'ayfon', 'apple', 'telefon']),
  P(4, 'telefon', 'iPhone 15 128GB', '6.1" OLED, A16, 48MP', 8500000, 9600000, '📱', '1598327105666-5b89351aff97', ['iphone', 'ayfon', 'apple', 'telefon']),
  P(5, 'telefon', 'iPhone 14 128GB', '6.1" OLED, A15, 12MP', 6600000, 7400000, '📱', '1580910051074-3eb694886505', ['iphone', 'ayfon', 'apple', 'telefon']),
  P(6, 'telefon', 'iPhone 13 128GB', '6.1" OLED, A15, 12MP', 5300000, 6000000, '📱', '1512499617640-c74ae3a79d37', ['iphone', 'ayfon', 'apple', 'telefon']),
  P(7, 'telefon', 'Samsung Galaxy S25 Ultra 256GB', '6.9" AMOLED, 200MP, S-Pen', 13500000, 15000000, '📲', '1610945265064-0e34e5519bbf', ['samsung', 'galaxy', 's25', 'telefon']),
  P(8, 'telefon', 'Samsung Galaxy S24 Ultra 256GB', '6.8" AMOLED, 200MP, S-Pen', 11500000, 12900000, '📲', '1556656793-08538906a9f8', ['samsung', 'galaxy', 's24', 'telefon']),
  P(9, 'telefon', 'Samsung Galaxy S24 8/256GB', '6.2" AMOLED, 120Hz, AI', 7600000, 8600000, '📲', '1574944985070-8f3ebc6b79d2', ['samsung', 'galaxy', 's24', 'telefon']),
  P(10, 'telefon', 'Samsung Galaxy S23 8/256GB', '6.1" AMOLED, 50MP', 5900000, 6700000, '📲', '1550009158-9ebf69173e03', ['samsung', 'galaxy', 's23', 'telefon']),
  P(11, 'telefon', 'Samsung Galaxy A55 5G 8/256GB', '5000 mAh, 50MP, 120Hz', 3250000, 3650000, '📲', '1596462502278-27bfdc403348', ['samsung', 'galaxy', 'a55', 'telefon']),
  P(12, 'telefon', 'Samsung Galaxy A35 5G 6/128GB', '5000 mAh, 50MP, 120Hz', 2550000, 2900000, '📲', '1513519245088-0e12902e5a38', ['samsung', 'galaxy', 'a35', 'telefon']),
  P(13, 'telefon', 'Samsung Galaxy A15 4/128GB', '6.5" AMOLED, 5000 mAh', 1490000, null, '📲', '1526170375885-4d8ecf77b99f', ['samsung', 'galaxy', 'a15', 'telefon']),
  P(14, 'telefon', 'Xiaomi 14T 12/256GB', 'Leica kamera, 144Hz AMOLED', 6300000, 7200000, '📱', '1581090464777-f3220bbe1b8b', ['xiaomi', 'shomi', '14t', 'telefon']),
  P(15, 'telefon', 'Xiaomi Redmi Note 13 Pro 8/256GB', '200MP kamera, 120Hz', 2350000, 2750000, '📱', '1544244015-0df4b3ffc6b0', ['xiaomi', 'shomi', 'redmi', 'note 13', 'telefon']),
  P(16, 'telefon', 'Xiaomi Redmi 13C 4/128GB', '90Hz, 5000 mAh, 50MP', 1190000, 1400000, '📱', '1517336714731-489689fd1ca8', ['xiaomi', 'shomi', 'redmi', '13c', 'telefon']),
  P(17, 'telefon', 'Oppo Reno 11 8/256GB', '32MP selfi, 67W tez zaryad', 2950000, null, '📱', '1592750475338-74b7b21085ab', ['oppo', 'reno', 'telefon']),
  P(18, 'telefon', 'Oppo A60 4/128GB', '5000 mAh, 50MP', 1450000, 1700000, '📱', '1511707171634-5f897ff02aa9', ['oppo', 'a60', 'telefon']),
  P(19, 'telefon', 'Realme 12 Pro+ 8/256GB', '64MP periskop, 120W', 3400000, 3950000, '📱', '1598327105666-5b89351aff97', ['realme', '12 pro', 'telefon']),
  P(20, 'telefon', 'Infinix Note 40 Pro 8/256GB', '5000 mAh, MagCharge', 1990000, 2350000, '📱', '1580910051074-3eb694886505', ['infinix', 'note 40', 'telefon']),

  /* ========== GADJETLAR (20) ========== */
  P(21, 'gadjet', 'Apple Watch SE 44mm', 'GPS, suvga chidamli', 2350000, 2750000, '⌚', '1546868871-7041f2a55e12', ['soat', 'apple watch', 'aqlli soat', 'gadjet']),
  P(22, 'gadjet', 'Samsung Galaxy Watch6 44mm', 'AMOLED, yurak urish sensori', 2200000, 2600000, '⌚', '1523275335684-37898b6baf30', ['soat', 'samsung watch', 'aqlli soat', 'gadjet']),
  P(23, 'gadjet', 'Xiaomi Watch S3', '1.43" AMOLED, 15 kun ishlaydi', 1090000, 1300000, '⌚', '1546868871-7041f2a55e12', ['soat', 'xiaomi watch', 'aqlli soat', 'gadjet']),
  P(24, 'gadjet', 'Xiaomi Smart Band 9', '1.62" AMOLED, 150+ sport turi', 310000, 390000, '⌚', '1523275335684-37898b6baf30', ['braslet', 'band', 'soat', 'gadjet']),
  P(25, 'gadjet', 'Apple AirPods Pro 2', 'ANC, USB-C, 30 soat', 1590000, 1900000, '🎧', '1572569511254-d8f925fe2cbb', ['naushnik', 'airpods', 'quloqchin', 'gadjet']),
  P(26, 'gadjet', 'Xiaomi Buds 5', 'Simsiz, ANC, 38 soat', 470000, 580000, '🎧', '1590658268037-6bf12165a8df', ['naushnik', 'buds', 'quloqchin', 'gadjet']),
  P(27, 'gadjet', 'JBL Tune 230NC TWS', 'ANC, 40 soat, suvga chidamli', 360000, 450000, '🎧', '1505740420928-5e560c06d30e', ['naushnik', 'jbl', 'quloqchin', 'gadjet']),
  P(28, 'gadjet', 'JBL Go 3 Bluetooth kolonka', 'Suvga chidamli, 5 soat', 252000, 360000, '🔊', '1608043152269-423dbba4e7e1', ['kolonka', 'jbl', 'musiqa', 'gadjet']),
  P(29, 'gadjet', 'Sony SRS-XB100 kolonka', '16 soat, IP67, Bluetooth 5.3', 380000, 470000, '🔊', '1608043152269-423dbba4e7e1', ['kolonka', 'sony', 'musiqa', 'gadjet']),
  P(30, 'gadjet', 'PowerBank 20000 mAh 22.5W', 'Tez zaryad, 2 port + LED', 180000, 230000, '🔋', '1609091839311-d5365f9ff1c5', ['powerbank', 'akumulyator', 'zaryad', 'gadjet']),
  P(31, 'gadjet', 'PowerBank 10000 mAh 15W', 'Yengil, cho‘ntakka sig‘adi', 120000, 155000, '🔋', '1609091839311-d5365f9ff1c5', ['powerbank', 'akumulyator', 'zaryad', 'gadjet']),
  P(32, 'gadjet', 'Simsiz zaryadlovchi 15W', 'Tez zaryad, qulay dizayn', 125000, null, '🔌', '1550009158-9ebf69173e03', ['zaryadlovchi', 'simsiz', 'gadjet']),
  P(33, 'gadjet', 'MagSafe zaryadlovchi 20W', 'Magnitli, iPhone uchun', 195000, 250000, '🔌', '1550009158-9ebf69173e03', ['magsafe', 'zaryadlovchi', 'gadjet']),
  P(34, 'gadjet', 'O‘yin garnituri RGB', '7.1 ovoz, yumshoq yostiqcha', 380000, 490000, '🎮', '1583394838336-acd977736f90', ['garnitur', 'naushnik', 'geymer', 'gadjet']),
  P(35, 'gadjet', 'Mexanik klaviatura 87 tugma', 'RGB yoritish, USB-C', 330000, 420000, '⌨️', '1587829741301-dc798b83add3', ['klaviatura', 'gadjet']),
  P(36, 'gadjet', 'Simsiz sichqoncha 2.4G', '1600 DPI, jim bosish', 90000, 125000, '🖱️', '1527864550417-7fd91fc51a46', ['sichqoncha', 'maus', 'gadjet']),
  P(37, 'gadjet', 'Portativ SSD 512GB', 'Type-C, 1050 MB/s', 470000, 570000, '💾', '1517336714731-489689fd1ca8', ['ssd', 'xotira', 'gadjet']),
  P(38, 'gadjet', 'USB fleshka 128GB Type-C', 'Tez uzatish, ikki tomonli', 85000, 115000, '💾', '1517336714731-489689fd1ca8', ['fleshka', 'usb', 'xotira', 'gadjet']),
  P(39, 'gadjet', 'Telefon qoplami + himoya oynasi', 'Shokka chidamli, barcha modelga', 49000, 70000, '📦', '1544244015-0df4b3ffc6b0', ['qoplam', 'chexol', 'oyna', 'gadjet']),
  P(40, 'gadjet', 'LED stol chirog‘i', '3 rejim, USB zaryad', 98000, 140000, '💡', '1524758631624-e2822e304c36', ['chiroq', 'lampa', 'gadjet']),

  /* ========== UY-RO'ZG'OR (20) ========== */
  P(41, 'rozgor', 'Philips Blender 3000W', '2 litrli, 6 pichoq, 5 tezlik', 315000, 450000, '🥤', '1570222094114-d054a817e56b', ['blender', 'aralashtirgich', 'rozgor']),
  P(42, 'rozgor', 'Bosch Changyutgich 1800W', 'Sumkali, kuchli so‘rish', 1550000, 1900000, '🧹', '1558317374-067fb5f30001', ['changyutgich', 'rozgor']),
  P(43, 'rozgor', 'Elektr choynak 1.8L', '2200W, avtomatik o‘chish', 115500, 165000, '🫖', '1571175443880-49e1d25b2bc5', ['choynak', 'chaynik', 'rozgor']),
  P(44, 'rozgor', 'Samsung mikroto‘lqinli pech 20L', '700W, gril, raqamli boshqaruv', 830000, 1050000, '🍲', '1556909114-f6e7ad7d3136', ['mikroto', 'pech', 'rozgor']),
  P(45, 'rozgor', 'Havo sovutgich / Ventilyator', '3 tezlik, past shovqin', 250000, null, '🌀', '1524758631624-e2822e304c36', ['ventilyator', 'sovutgich', 'shamollatgich', 'rozgor']),
  P(46, 'rozgor', 'Kir yuvish mashinasi 7kg', 'A+++, 1200 aylanish, 15 dastur', 2150000, 2600000, '🧺', '1585659722983-3a675dabf23d', ['kir yuvish', 'mashina', 'rozgor']),
  P(47, 'rozgor', 'Tost chiqaruvchi (Toaster)', '2 bo‘lmali, 6 daraja', 165000, 215000, '🍞', '1484154218962-a197022b5858', ['toster', 'toast', 'rozgor']),
  P(48, 'rozgor', 'Qahva mashinasi 3-in-1', 'Espresso, kapuchino, bug‘', 540000, 690000, '☕', '1517701550927-30cf4ba1dba5', ['qahva', 'kofe', 'mashina', 'rozgor']),
  P(49, 'rozgor', 'Induksion pechka 1 konforli', '2000W, 8 harorat rejimi', 430000, 550000, '🍳', '1556910103-1c02745aae4d', ['induksion', 'pechka', 'rozgor']),
  P(50, 'rozgor', 'Gaz pechkasi 4 konforli', 'Emalli, avtomatik yoqish', 890000, 1100000, '🔥', '1556910103-1c02745aae4d', ['gaz', 'pechka', 'rozgor']),
  P(51, 'rozgor', 'Suv filtri 3 bosqichli', 'Tozalash tizimi + kran', 200000, 270000, '💧', '1584622650111-993a426fbf0a', ['suv filtri', 'filtr', 'rozgor']),
  P(52, 'rozgor', 'Termos / suv isitgich', '1.5L, 24 soat issiq saqlaydi', 145000, 190000, '🫙', '1571175443880-49e1d25b2bc5', ['termos', 'suv isitgich', 'rozgor']),
  P(53, 'rozgor', 'Dazmol 2400W', 'Bug‘li, seramik taglik', 185000, 240000, '👔', '1583845112203-29329902332e', ['dazmol', 'utryug', 'rozgor']),
  P(54, 'rozgor', 'Soch fen 2200W', 'Ionli, 3 tezlik, diffuzor', 170000, 220000, '💨', '1596462502278-27bfdc403348', ['fen', 'soch quritgich', 'rozgor']),
  P(55, 'rozgor', 'Idish yuvish mashinasi 60sm', '12 to‘plam, A++', 3100000, 3800000, '🍽️', '1556909114-f6e7ad7d3136', ['idish yuvish', 'mashina', 'rozgor']),
  P(56, 'rozgor', 'Havo tozalagich', 'HEPA filtr, jim ishlaydi', 750000, 950000, '🌿', '1503602642458-232111445657', ['havo tozalagich', 'rozgor']),
  P(57, 'rozgor', 'Xona namlagichi', '5L, avtomatik o‘chish', 290000, 380000, '💦', '1524758631624-e2822e304c36', ['namlagich', 'rozgor']),
  P(58, 'rozgor', 'Robot changyutgich', 'Nam va quruq tozalash', 2450000, 2950000, '🤖', '1558317374-067fb5f30001', ['robot', 'changyutgich', 'rozgor']),
  P(59, 'rozgor', 'LED chiroq / yoritgich', 'Energiya tejamkor, 18W', 105000, 145000, '💡', '1616486338812-3dadae4b4ace', ['chiroq', 'lampa', 'yoritgich', 'rozgor']),
  P(60, 'rozgor', 'Oshxona mikseri 5L', '5 tezlik, qamchiroq + ilgak', 370000, 480000, '🧁', '1517668808822-9ebb02f2a0e6', ['mikser', 'aralashtirgich', 'rozgor']),

  /* ========== FAST FOOD (20) ========== */
  P(61, 'fastfood', 'Klassik Burger', 'Mol go‘shti, salat, sous, bulochka', 22000, 27000, '🍔', '1568901346375-23c9450c58cd', ['burger', 'gamburger', 'fast food', 'taom']),
  P(62, 'fastfood', 'Double Cheeseburger', 'Ikki kotlet + ikki pishloq', 30000, 36000, '🍔', '1550547660-d9450f859349', ['cheeseburger', 'burger', 'pishloq', 'fast food']),
  P(63, 'fastfood', 'Chicken Burger', 'Krispi tovuq, salat, mayonez', 20000, null, '🍔', '1571091718767-18b5b1457add', ['chiken burger', 'tovuq burger', 'burger', 'fast food']),
  P(64, 'fastfood', 'Lavash (mol go‘shtli)', 'Katak, sabzavot, achchiq sous', 27000, 33000, '🌯', '1626700051175-6818013e1d4f', ['lavash', 'shaurma', 'go‘sht', 'fast food']),
  P(65, 'fastfood', 'Shawarma (tovuq)', 'Tovuq, kartoshka, salat', 19000, 24000, '🌯', '1626700051175-6818013e1d4f', ['shaurma', 'shawarma', 'tovuq', 'fast food']),
  P(66, 'fastfood', 'Pizza Margherita', 'Pomidor, mozzarella, rayhon', 39000, 48000, '🍕', '1513104890138-7c749659a591', ['pizza', 'margherita', 'fast food']),
  P(67, 'fastfood', 'Pizza Pepperoni', 'Pepperoni, mozzarella, sous', 47000, 58000, '🍕', '1565299624946-b28f40a0ae38', ['pizza', 'pepperoni', 'fast food']),
  P(68, 'fastfood', 'Pizza 4 Cheese', '4 xil pishloq, qaymoqli sous', 52000, null, '🍕', '1513104890138-7c749659a591', ['pizza', 'pishloq', 'fast food']),
  P(69, 'fastfood', 'Kartoshka fri (katta)', 'Qarsildoq, tuz + ketchup', 11900, 17000, '🍟', '1573080496219-bb080dd4f877', ['kartoshka', 'fri', 'fast food']),
  P(70, 'fastfood', 'Tovuq nuggetlar (8 dona)', 'Krispi, 2 xil sous bilan', 19000, 25000, '🍗', '1606755962773-d324e0a13086', ['nugget', 'tovuq', 'fast food']),
  P(71, 'fastfood', 'Tovuq qanotchasi (6 dona)', 'Barbecue yoki achchiq sous', 27000, 33000, '🍗', '1626082927389-6cd097cdc6ec', ['qanotcha', 'tovuq', 'fast food']),
  P(72, 'fastfood', 'Krispi tovuq filesi', 'Tovuq filesi + kartoshka', 25000, 30000, '🍗', '1626082927389-6cd097cdc6ec', ['tovuq', 'filesi', 'krispi', 'fast food']),
  P(73, 'fastfood', 'Hot-dog klassik', 'Sosisa, xantal, ketchup', 14000, 18000, '🌭', '1541592106381-b31e9677c0e5', ['hotdog', 'hot-dog', 'fast food']),
  P(74, 'fastfood', 'Sendvich (tovuq / vej)', 'Yangi non, sabzavot, sous', 17000, null, '🥪', '1528735602780-2552fd46c7af', ['sendvich', 'sandwich', 'fast food']),
  P(75, 'fastfood', 'Samsa (2 dona, issiq)', 'Go‘shtli, tandirda pishirilgan', 14000, 18000, '🥟', '1601050690597-df0568f70950', ['samsa', 'issiq', 'fast food']),
  P(76, 'fastfood', 'Manti (6 dona)', 'Bug‘da pishirilgan, smetana bilan', 23000, 28000, '🥟', '1601050690597-df0568f70950', ['manti', 'fast food']),
  P(77, 'fastfood', 'Lag‘man', 'Qo‘lda kesilgan, go‘shtli', 27000, 33000, '🍜', '1546069901-ba9599a7e63c', ['lagman', 'lag‘man', 'fast food']),
  P(78, 'fastfood', 'Caesar salat', 'Tovuq, parmezan, kruton', 25000, 30000, '🥗', '1546069901-ba9599a7e63c', ['salat', 'caesar', 'fast food']),
  P(79, 'fastfood', 'Limonad 1 litr', 'Tabiiy limon, muz bilan', 9000, 12000, '🍋', '1513558161293-cdaf765ed2fd', ['limonad', 'ichimlik', 'fast food']),
  P(80, 'fastfood', 'Kola / choy / kofe', 'Sovuq yoki issiq ichimlik', 8000, null, '🥤', '1544145945-f90425340c7e', ['kola', 'choy', 'kofe', 'ichimlik', 'fast food']),

  /* ========== KIYIM-KECHAK (20) ========== */
  P(81, 'kiyim', 'Erkaklar futbolkasi "Classic"', '100% paxta, S–XXL, 4 xil rang', 65000, 85000, '👕', '1521572163474-6864f9cf17ab', ['futbolka', 't-shirt', 'erkaklar', 'kiyim']),
  P(82, 'kiyim', 'Erkaklar ko‘ylagi "Oxford"', 'Rasmiy, uzun yeng, M–XXL', 165000, 210000, '👔', '1596755094514-f87e34085b2c', ['ko‘ylak', 'rubashka', 'erkaklar', 'kiyim']),
  P(83, 'kiyim', 'Oversize futbolka', 'Yumshoq paxta, zamonaviy kesim', 85000, 110000, '👕', '1576566588028-4147f3842f27', ['futbolka', 'oversize', 'kiyim']),
  P(84, 'kiyim', 'Ayollar ko‘ylagi (ko‘rinishli)', 'Yengil mato, S–XL, 3 xil rang', 185000, 235000, '👗', '1595777457583-95e059d581b8', ['ko‘ylak', 'ayollar', 'dress', 'kiyim']),
  P(85, 'kiyim', 'Kundalik ko‘ylak "Mini"', 'Paxta aralash, qulay bichim', 140000, null, '👗', '1496747611176-843222e1e57c', ['ko‘ylak', 'ayollar', 'kiyim']),
  P(86, 'kiyim', 'Jinsi shim "Slim Fit"', 'Denim, 4 cho‘ntak, 28–38 razmer', 195000, 250000, '👖', '1542272604-787c3835535d', ['jinsi', 'shim', 'denim', 'kiyim']),
  P(87, 'kiyim', 'Keng jinsi shim "Mom Fit"', 'Ayollar uchun, yuqori bel', 210000, 270000, '👖', '1541099649105-f69ad21f3246', ['jinsi', 'shim', 'ayollar', 'kiyim']),
  P(88, 'kiyim', 'Svitshot (kapushonli)', 'Qalin trikotaj, S–XXL', 190000, 245000, '🧥', '1556821840-3a63f95609a7', ['svitshot', 'xudi', 'hoodie', 'kiyim']),
  P(89, 'kiyim', 'Kurtka "Bomber"', 'Shamolga chidamli, kuz-qish', 340000, 420000, '🧥', '1551028719-00167b16eac5', ['kurtka', 'bomber', 'kiyim']),
  P(90, 'kiyim', 'Qishki palto', 'Issiq astarli, M–XL', 690000, 850000, '🧥', '1539533117328-3e6ffa51466b', ['palto', 'qishki', 'kiyim']),
  P(91, 'kiyim', 'Kostyum (erkaklar)', 'Pidjak + shim, klassik bichim', 780000, 950000, '🕴️', '1544022613-e87ca75a784a', ['kostyum', 'pidjak', 'erkaklar', 'kiyim']),
  P(92, 'kiyim', 'Yubka "Midi"', 'Yengil mato, S–XL', 130000, 165000, '👗', '1583496661160-fb5886a0aaaa', ['yubka', 'ayollar', 'kiyim']),
  P(93, 'kiyim', 'Shortik (yozgi)', 'Paxta, 2 cho‘ntak, S–XXL', 75000, 99000, '🩳', '1473966968600-fa801b869a1a', ['shortik', 'yozgi', 'kiyim']),
  P(94, 'kiyim', 'Sport kiyimi (komplekt)', 'Nafas oladigan mato, M–XXL', 220000, 280000, '🏃', '1517836357463-d25dfeac3438', ['sport', 'komplekt', 'kiyim']),
  P(95, 'kiyim', 'Krossovka "Classic Run"', 'Yengil, qulay taglik, 38–45', 290000, 360000, '👟', '1542291026-7eec264c27ff', ['krossovka', 'poyabzal', 'sneaker', 'kiyim']),
  P(96, 'kiyim', 'Krossovka "Street"', 'Oq rang, zamonaviy dizayn', 320000, null, '👟', '1600185365926-3a2ce3cdb9eb', ['krossovka', 'poyabzal', 'kiyim']),
  P(97, 'kiyim', 'Ayollar etigi (tizza usti)', 'Qulay taglik, 36–41 razmer', 380000, 460000, '👢', '1543163521-1bf539c55dd2', ['etik', 'poyabzal', 'ayollar', 'kiyim']),
  P(98, 'kiyim', 'Sumka (kundalik)', 'Ko‘p bo‘lmali, suvga chidamli', 175000, 220000, '👜', '1584917865442-de89df76afd3', ['sumka', 'ayollar', 'aksessuar', 'kiyim']),
  P(99, 'kiyim', 'Ryukzak (shahar / maktab)', 'Noutbuk bo‘lmasi, 20 litr', 195000, 245000, '🎒', '1553062407-98eeb64c6a62', ['ryukzak', 'sumka', 'kiyim']),
  P(100, 'kiyim', 'Kepka + sharf to‘plami', 'Paxta, har rangda, universal', 95000, 125000, '🧢', '1586855321170-9d09f2009ca9', ['kepka', 'sharf', 'aksessuar', 'kiyim']),
];

const categoryNames = {
  telefon: 'Telefonlar',
  gadjet: 'Gadjetlar',
  rozgor: "Uy-ro'zg'or",
  fastfood: 'Fast Food',
  kiyim: 'Kiyim-kechak',
};
const fmt = n => n.toLocaleString('uz-UZ') + " so'm";
const discountOf = p => p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

let activeCategory = 'all';
const validIds = new Set(products.map(p => p.id));
function cleanCart(obj) {
  const out = {};
  if (obj && typeof obj === 'object') {
    Object.entries(obj).forEach(([id, qty]) => {
      const n = Number(qty);
      if (validIds.has(Number(id)) && Number.isFinite(n) && n > 0) out[Number(id)] = Math.floor(n);
    });
  }
  return out;
}
let cart = {};
let cartBackup = {};
try { cart = cleanCart(JSON.parse(localStorage.getItem('chamanzor_cart') || '{}')); } catch (_) {}
try { cartBackup = cleanCart(JSON.parse(localStorage.getItem('chamanzor_cart_backup') || '{}')); } catch (_) {}
const saveCart = () => {
  try {
    localStorage.setItem('chamanzor_cart', JSON.stringify(cart));
    if (Object.keys(cart).length) {
      cartBackup = { ...cart };
      localStorage.setItem('chamanzor_cart_backup', JSON.stringify(cartBackup));
    }
  } catch (_) {}
};
function restoreCart() {
  cart = cleanCart(cartBackup);
  saveCart();
  renderCart();
  showToast(Object.keys(cart).length ? '✅ Savat tiklandi' : 'Tiklash uchun oldingi savat topilmadi');
}

/* ---------- Katalog ---------- */
const grid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const emptyState = document.getElementById('emptyState');

function normalize(s) {
  return (s || '').toLowerCase().replace(/ё/g, 'е').replace(/[ʻ’‘'`]/g, "'").replace(/\s+/g, ' ').trim();
}

function renderProducts() {
  const q = normalize(searchInput.value);
  const list = products.filter(p => {
    const catOk = activeCategory === 'all' || (activeCategory === 'sale' ? p.oldPrice : p.category === activeCategory);
    const textOk = !q || normalize(`${p.name} ${p.spec} ${p.tags.join(' ')}`).includes(q);
    return catOk && textOk;
  });
  grid.innerHTML = list.map(p => {
    const d = discountOf(p);
    return `<article class="product-card">
      <div class="product-visual" style="--c1:${p.c1};--c2:${p.c2}">
        <div class="product-badges">
          ${d ? `<span class="badge badge-sale">-${d}%</span>` : ''}
          ${!p.oldPrice ? '<span class="badge badge-new">Yangi</span>' : ''}
          <span class="badge badge-cat">${categoryNames[p.category]}</span>
        </div>
        <img src="${p.img}" alt="${p.name}" data-emoji="${p.emoji}" loading="lazy" />
      </div>
      <div class="product-body">
        <h3 class="product-name">${p.name}</h3>
        <p class="product-spec">${p.spec}</p>
        <div class="product-price-row">
          <span class="product-price">${fmt(p.price)}</span>
          ${p.oldPrice ? `<span class="product-old">${fmt(p.oldPrice)}</span>` : ''}
        </div>
        <div class="product-actions">
          <button class="add-btn" data-add="${p.id}">Savatchaga qo'shish</button>
        </div>
      </div>
    </article>`;
  }).join('');
  emptyState.hidden = list.length > 0;
}
grid.addEventListener('error', e => {
  if (e.target.tagName === 'IMG') {
    const d = document.createElement('div');
    d.className = 'product-fallback';
    d.textContent = e.target.dataset.emoji || '📦';
    e.target.replaceWith(d);
  }
}, true);

document.getElementById('filters').addEventListener('click', e => {
  const btn = e.target.closest('.filter');
  if (!btn) return;
  document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeCategory = btn.dataset.category;
  renderProducts();
});
searchInput.addEventListener('input', renderProducts);

/* ---------- Savatcha ---------- */
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');

function openCart() {
  cartDrawer.hidden = false;
  cartBackdrop.hidden = false;
  renderCart();
}
function closeCart() {
  cartDrawer.hidden = true;
  cartBackdrop.hidden = true;
}
function renderCart() {
  const ids = Object.keys(cart).filter(id => cart[id] > 0);
  const total = ids.reduce((s, id) => s + products.find(p => p.id == id).price * cart[id], 0);
  const saved = ids.reduce((s, id) => {
    const p = products.find(x => x.id == id);
    return s + (p.oldPrice ? (p.oldPrice - p.price) * cart[id] : 0);
  }, 0);
  document.getElementById('cartCount').textContent = ids.reduce((s, id) => s + cart[id], 0);
  document.getElementById('cartTotal').textContent = fmt(total);
  const saveEl = document.getElementById('cartSave');
  saveEl.hidden = !saved;
  saveEl.textContent = `🎉 Chegirmadan tejadingiz: ${fmt(saved)}`;
  document.getElementById('cartRestore').hidden = !(ids.length === 0 && Object.keys(cartBackup).length > 0);

  document.getElementById('cartItems').innerHTML = ids.length ? ids.map(id => {
    const p = products.find(x => x.id == id);
    return `<div class="cart-item">
      <div class="cart-item-emoji">${p.emoji}</div>
      <div class="cart-item-info">
        <b>${p.name}</b>
        <small>${fmt(p.price)}</small>
        <div class="qty-row">
          <button class="qty-btn" data-qty="-1" data-id="${p.id}">−</button>
          <span class="qty-span">${cart[id]}</span>
          <button class="qty-btn" data-qty="1" data-id="${p.id}">+</button>
          <button class="remove-btn" data-remove="${p.id}">O'chirish</button>
        </div>
      </div>
    </div>`;
  }).join('') : '<p class="cart-empty">Savatcha bo\'sh 😊<br>Mahsulot tanlang va qo\'shing</p>';
}
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderCart();
  showToast('✅ Savatchaga qo\'shildi');
}

document.getElementById('cartToggle').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
document.getElementById('restoreCartBtn').addEventListener('click', restoreCart);
cartBackdrop.addEventListener('click', closeCart);
window.addEventListener('storage', e => {
  if (e.key === 'chamanzor_cart') {
    try { cart = cleanCart(JSON.parse(e.newValue || '{}')); } catch (_) {}
    renderCart();
  }
});
document.getElementById('cartItems').addEventListener('click', e => {
  const qty = e.target.closest('[data-qty]');
  const rem = e.target.closest('[data-remove]');
  if (qty) {
    const id = qty.dataset.id;
    cart[id] = (cart[id] || 0) + Number(qty.dataset.qty);
    if (cart[id] <= 0) delete cart[id];
    saveCart(); renderCart();
  } else if (rem) {
    delete cart[rem.dataset.remove];
    saveCart(); renderCart();
  }
});
document.getElementById('checkoutBtn').addEventListener('click', () => {
  const ids = Object.keys(cart).filter(id => cart[id] > 0);
  if (!ids.length) return showToast('Avval mahsulot qo\'shing 😊');
  const name = document.getElementById('orderName').value.trim();
  const phone = document.getElementById('orderPhone').value.trim();
  const lines = ids.map(id => {
    const p = products.find(x => x.id == id);
    return `• ${p.name} × ${cart[id]} — ${fmt(p.price * cart[id])}`;
  });
  const total = ids.reduce((s, id) => s + products.find(p => p.id == id).price * cart[id], 0);
  const text = ['Assalomu alaykum! Buyurtma berishni xohlayman:', ...lines, '', `Jami: ${fmt(total)}`, `Ism: ${name || '—'}`, `Telefon: ${phone || '—'}`].join('\n');
  window.open(`https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  showToast('✅ WhatsApp orqali buyurtma yuborildi');
});

grid.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  if (add) addToCart(add.dataset.add);
});

/* ---------- Toast ---------- */
let toastTimer;
function showToast(text) {
  const el = document.getElementById('toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
}

renderProducts();
renderCart();
