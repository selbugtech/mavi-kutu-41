// Bütün oyuncular, fiyatlar ve yorumlar örnektir.
const HIZMET = {
  valorant: { ad: 'Valorant', tur: 'oyun', r: ['#ff4b5c', '#5c1030'], birim: 'oyun' },
  lol: { ad: 'League of Legends', kisa: 'LoL', tur: 'oyun', r: ['#1fa3c4', '#0d2c5e'], birim: 'oyun' },
  cs2: { ad: 'Counter-Strike 2', kisa: 'CS2', tur: 'oyun', r: ['#f59a23', '#5a2408'], birim: 'oyun' },
  pubg: { ad: 'PUBG Mobile', tur: 'oyun', r: ['#d9a92e', '#4a3410'], birim: 'oyun' },
  minecraft: { ad: 'Minecraft', tur: 'oyun', r: ['#54b84f', '#12402b'], birim: 'saat' },
  fc: { ad: 'EA FC', tur: 'oyun', r: ['#27c98a', '#0a3d3a'], birim: 'oyun' },
  gta: { ad: 'GTA RP', tur: 'oyun', r: ['#ff7a5c', '#5b1a6e'], birim: 'saat' },
  fortnite: { ad: 'Fortnite', tur: 'oyun', r: ['#5aa9ff', '#4a1f9e'], birim: 'oyun' },
  rocket: { ad: 'Rocket League', tur: 'oyun', r: ['#3f7bff', '#0c1e5c'], birim: 'oyun' },
  ets2: { ad: 'Euro Truck 2', tur: 'oyun', r: ['#ffb04a', '#7a2a3c'], birim: 'saat' },
  sohbet: { ad: 'Sesli sohbet', tur: 'takil', r: ['#a86bff', '#38148a'], birim: '30 dk' },
  film: { ad: 'Birlikte film', tur: 'takil', r: ['#ff5c8a', '#4b1040'], birim: 'film' },
  muzik: { ad: 'Birlikte müzik', tur: 'takil', r: ['#f06bd6', '#44127a'], birim: '30 dk' },
  kocluk: { ad: 'Koçluk', tur: 'kocluk', r: ['#7d6bff', '#1c1a66'], birim: 'saat' }
};
const RUTBE = {
  valorant: ['Altın', 'Platin', 'Elmas', 'Yücelik', 'Ölümsüzlük'], lol: ['Gümüş', 'Altın', 'Platin', 'Zümrüt', 'Elmas'], cs2: ['Faceit 6', 'Faceit 8', 'Faceit 10'],
  pubg: ['Elmas', 'Taç', 'As'], fc: ['Lig 3', 'Lig 1', 'Elit'], fortnite: ['Altın', 'Elmas', 'Şampiyon'], rocket: ['Platin', 'Elmas', 'Şampiyon']
};
const ROL = { valorant: ['Düellocu', 'Öncü', 'Gözcü', 'Kontrol uzmanı'], lol: ['Üst koridor', 'Orman', 'Orta koridor', 'Nişancı', 'Destek'], cs2: ['AWP', 'Rifler', 'Destek'] };
// hizmet: [oyun, fiyat, rütbe ya da etiket, rol, indirim %, ilk siparişe özel mi]
const OYUNCULAR = [
  { k: 'derin', ad: 'Derin', img: 'derin.jpg', c: 'Kadın', yas: 24, on: 1, yildiz: 1, puan: 4.98, n: 214, dk: 3, soz: 'Kaybetsek de gülerek çıkarız, söz.', ton: ['Neşeli', 'Konuşkan'], h: [['valorant', 60, 'Elmas', 'Gözcü'], ['sohbet', 75, 'Dert dinler'], ['film', 140, 'Komedi'], ['minecraft', 90, 'Survival']] },
  { k: 'kaan', ad: 'kaanvfx', img: 'kaan.jpg', c: 'Erkek', yas: 23, on: 1, yildiz: 1, puan: 4.95, n: 341, dk: 5, soz: 'Rank kasıyorsan doğru yerdesin.', ton: ['Sakin', 'Ciddi'], h: [['valorant', 85, 'Ölümsüzlük', 'Düellocu'], ['cs2', 80, 'Faceit 10', 'Rifler'], ['kocluk', 320, 'Valorant']] },
  { k: 'miyu', ad: 'miyu', img: 'miyu.svg', c: 'Kadın', yas: 21, on: 1, yildiz: 1, puan: 5, n: 128, dk: 2, soz: 'Destek oynarım, seni asla yalnız bırakmam.', ton: ['Tatlı dilli', 'Sabırlı'], h: [['lol', 45, 'Platin', 'Destek', 20], ['valorant', 50, 'Platin', 'Kontrol uzmanı'], ['muzik', 60, 'K-pop'], ['sohbet', 65, 'Gece kuşu']] },
  { k: 'emre', ad: 'Emre Abi', img: 'emre.jpg', c: 'Erkek', yas: 31, on: 1, yildiz: 1, puan: 4.9, n: 402, dk: 8, soz: 'İşten çıktım, geldim. Küfür yok, stres yok.', ton: ['Olgun', 'Sakin'], h: [['ets2', 80, 'Konvoy'], ['cs2', 55, 'Faceit 8', 'Destek'], ['fc', 50, 'Lig 1'], ['sohbet', 70, 'Dert dinler']] },
  { k: 'selin', ad: 'Selinay', img: 'selin.jpg', c: 'Kadın', yas: 25, on: 1, yildiz: 1, puan: 4.97, n: 186, dk: 4, soz: 'GTA\'da avukatım, gerçekte de az değilim.', ton: ['Esprili', 'Konuşkan'], h: [['gta', 110, 'Avukat rolü'], ['film', 150, 'Gerilim', '', 15], ['sohbet', 80, 'Esprili']] },
  { k: 'tuna', ad: 'TunaPlays', img: 'tuna.jpg', c: 'Erkek', yas: 28, on: 1, yildiz: 1, puan: 4.93, n: 267, dk: 6, soz: 'Demonu izler, hatanı bulur, düzeltirim.', ton: ['Öğretici', 'Net'], h: [['kocluk', 380, 'CS2'], ['cs2', 90, 'Faceit 10', 'AWP'], ['rocket', 55, 'Şampiyon']] },
  { k: 'zeze', ad: 'zeze', img: 'zeze.svg', c: 'Kadın', yas: 22, on: 1, puan: 4.88, n: 74, dk: 5, soz: 'Köyü yaktıysam özür dilerim, yine kurarız.', ton: ['Neşeli', 'Esprili'], h: [['minecraft', 75, 'Yapı ustası', '', 10], ['fortnite', 45, 'Elmas'], ['sohbet', 55, 'Konuşkan']] },
  { k: 'berk', ad: 'Berkcan', img: 'berk.jpg', c: 'Erkek', yas: 26, on: 1, puan: 4.91, n: 155, dk: 7, soz: 'Sessiz oda sevmem. Gel, ortam yaparız.', ton: ['Konuşkan', 'Esprili'], h: [['pubg', 40, 'As'], ['fortnite', 50, 'Şampiyon'], ['gta', 95, 'Polis rolü'], ['muzik', 55, 'Türkçe rap']] },
  { k: 'ece', ad: 'Ece.', img: 'ece.jpg', c: 'Kadın', yas: 23, on: 0, puan: 4.94, n: 98, dk: 15, soz: 'Yeni başladıysan sorun değil, ben de öyle başladım.', ton: ['Sabırlı', 'Tatlı dilli'], h: [['lol', 50, 'Altın', 'Nişancı'], ['minecraft', 80, 'Survival'], ['film', 130, 'Romantik komedi']] },
  { k: 'kuro', ad: 'kuro', img: 'kuro.svg', c: 'Erkek', yas: 20, on: 1, puan: 4.86, n: 63, dk: 4, soz: 'Orman benim, ejder benim, zafer bizim.', ton: ['Ciddi', 'Net'], h: [['lol', 65, 'Elmas', 'Orman'], ['kocluk', 240, 'LoL', '', 25, 1], ['valorant', 55, 'Yücelik', 'Öncü']] },
  { k: 'naz', ad: 'Nazlıcan', img: 'naz.jpg', c: 'Kadın', yas: 27, on: 1, puan: 4.99, n: 142, dk: 3, soz: 'Anlat, dinliyorum. Çay da koydum.', ton: ['Dert dinler', 'Sakin'], h: [['sohbet', 85, 'Dert dinler'], ['muzik', 70, 'R&B'], ['pubg', 45, 'Taç']] },
  { k: 'arda', ad: 'ardaa', img: 'arda.jpg', c: 'Erkek', yas: 22, on: 1, yeni: 1, puan: 4.8, n: 9, dk: 6, soz: 'Pro Clubs\'a orta saha lazımsa ben geldim.', ton: ['Hevesli', 'Neşeli'], h: [['fc', 35, 'Elit', '', 30, 1], ['rocket', 35, 'Elmas'], ['pubg', 30, 'Elmas']] },
  { k: 'asya', ad: 'Asya', img: 'asya.jpg', c: 'Kadın', yas: 26, on: 1, puan: 4.92, n: 111, dk: 9, soz: 'Film seçmek bende, yorum yapmak serbest.', ton: ['Entelektüel', 'Sakin'], h: [['film', 160, 'Festival filmi'], ['cs2', 60, 'Faceit 6', 'Rifler'], ['ets2', 75, 'Uzun yol']] },
  { k: 'poyraz', ad: 'Poyraz', img: 'poyraz.svg', c: 'Erkek', yas: 24, on: 0, puan: 4.79, n: 52, dk: 20, soz: 'Tırın radyosu açık, yola çıkıyoruz.', ton: ['Sakin', 'Esprili'], h: [['ets2', 60, 'Konvoy', '', 20], ['gta', 80, 'Tırcı rolü'], ['fc', 40, 'Lig 3']] },
  { k: 'lara', ad: 'Lara', img: 'lara.jpg', c: 'Kadın', yas: 24, on: 1, yeni: 1, puan: 5, n: 6, dk: 4, soz: 'İlk siparişte tanışalım, gerisi gelir.', ton: ['Tatlı dilli', 'Neşeli'], h: [['valorant', 40, 'Altın', 'Gözcü', 25, 1], ['sohbet', 60, 'Neşeli', '', 20, 1], ['fortnite', 35, 'Altın']] },
  { k: 'mert', ad: 'Mert Hoca', img: 'mert.jpg', c: 'Erkek', yas: 29, on: 1, yildiz: 1, puan: 4.96, n: 233, dk: 10, soz: 'Altından elmasa çıkış planını birlikte yaparız.', ton: ['Öğretici', 'Sabırlı'], h: [['kocluk', 290, 'LoL'], ['lol', 70, 'Elmas', 'Orta koridor'], ['rocket', 50, 'Elmas']] },
  { k: 'yuki', ad: 'yuki', img: 'yuki.svg', c: 'Kadın', yas: 20, on: 1, puan: 4.9, n: 87, dk: 3, soz: 'Çok konuşurum, baştan söyleyeyim.', ton: ['Konuşkan', 'Neşeli'], h: [['fortnite', 40, 'Elmas', '', 15], ['muzik', 50, 'Lo-fi'], ['minecraft', 70, 'Redstone'], ['sohbet', 50, 'Konuşkan']] },
  { k: 'onur', ad: 'OnurVR', img: 'onur.jpg', c: 'Erkek', yas: 27, on: 0, puan: 4.84, n: 71, dk: 25, soz: 'Bilgi veririm, bağırmam, clutch atarım.', ton: ['Net', 'Sakin'], h: [['cs2', 65, 'Faceit 8', 'AWP', 10], ['pubg', 50, 'As'], ['kocluk', 260, 'PUBG Mobile']] },
  { k: 'nisa', ad: 'Nisa', img: 'nisa.svg', c: 'Kadın', yas: 23, on: 1, puan: 4.87, n: 95, dk: 5, soz: 'Sunucuya yeni geldiysen seni gezdiririm.', ton: ['Sabırlı', 'Konuşkan'], h: [['gta', 90, 'Doktor rolü', '', 10], ['valorant', 45, 'Platin', 'Kontrol uzmanı'], ['film', 120, 'Yeşilçam']] },
  { k: 'ruzgar', ad: 'rüzgar7', img: 'ruzgar.svg', c: 'Erkek', yas: 21, on: 1, yeni: 1, puan: 4.7, n: 4, dk: 8, soz: 'Araba uçurmayı severim, topa da vururum.', ton: ['Hevesli', 'Esprili'], h: [['rocket', 30, 'Platin', '', 30, 1], ['fc', 30, 'Lig 1'], ['fortnite', 30, 'Elmas']] },
  { k: 'lina', ad: 'lina', img: 'lina.svg', c: 'Kadın', yas: 22, on: 1, yeni: 1, puan: 4.9, n: 8, dk: 2, soz: 'Listem hazır, sen sadece kulaklığı tak.', ton: ['Sakin', 'Tatlı dilli'], h: [['muzik', 45, 'Indie', '', 20, 1], ['lol', 35, 'Gümüş', 'Destek'], ['minecraft', 60, 'Survival']] },
  { k: 'toprak', ad: 'Toprak', img: 'toprak.svg', c: 'Erkek', yas: 25, on: 1, puan: 4.83, n: 118, dk: 7, soz: 'Çembere geç kalmayalım, gerisi kolay.', ton: ['Sakin', 'Net'], h: [['pubg', 45, 'As', '', 20], ['ets2', 65, 'Uzun yol'], ['fc', 45, 'Elit']] },
  { k: 'pera', ad: 'pera', img: 'pera.svg', c: 'Erkek', yas: 24, on: 0, puan: 4.81, n: 46, dk: 30, soz: 'Skor önemli ama muhabbet daha önemli.', ton: ['Esprili', 'Konuşkan'], h: [['rocket', 45, 'Şampiyon', '', 15], ['sohbet', 45, 'Esprili'], ['film', 110, 'Bilim kurgu']] },
  { k: 'bulut', ad: 'bulut', img: 'bulut.svg', c: 'Kadın', yas: 26, on: 1, yildiz: 1, puan: 4.95, n: 132, dk: 5, soz: 'Uyku tutmadıysa beraber bir şeyler açarız.', ton: ['Sakin', 'Dert dinler'], h: [['film', 135, 'Anime'], ['valorant', 65, 'Yücelik', 'Öncü'], ['kocluk', 220, 'Valorant'], ['muzik', 65, 'Caz']] }
];
const YORUM = [
  ['Baran', 5, 'Zamanında geldi, mikrofonu temizdi. Üç maç dedik, altı maç oldu.'], ['Anonim', 5, 'Hata yapınca laf sokmadı, ne yapmam gerektiğini söyledi.'],
  ['tostcu34', 5, 'Uzun zamandır bu kadar gülmemiştim.'], ['Ilgaz', 4, 'On dakika geç başladı ama süreyi sona ekledi.'],
  ['Anonim', 5, 'İkinci siparişim, yine aynı kalite.'], ['S. Aydın', 5, 'Çekingenim diye korkuyordum, çok rahat ettirdi.'], ['mercimek', 4, 'Oyun iyiydi, biraz daha konuşkan olabilirdi.']
];
