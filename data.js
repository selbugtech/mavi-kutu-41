const OYUNLAR = {
  valorant: { ad: 'Valorant', renk: '#ff5a45', koyu: '#c9301f', desen: 'capraz' },
  lol: { ad: 'League of Legends', kisa: 'LoL', renk: '#19a7b8', koyu: '#0b7381', desen: 'elmas' },
  cs2: { ad: 'Counter-Strike 2', kisa: 'CS2', renk: '#ff9f1c', koyu: '#cc7000', desen: 'nisan' },
  pubg: { ad: 'PUBG Mobile', renk: '#7fb03a', koyu: '#4f7a18', desen: 'damla' },
  minecraft: { ad: 'Minecraft', renk: '#38b26b', koyu: '#177a43', desen: 'kare' },
  fc: { ad: 'EA FC', renk: '#2f7df6', koyu: '#1452bd', desen: 'saha' },
  rp: { ad: 'GTA RP', renk: '#ee4f94', koyu: '#b32263', desen: 'serit' },
  sohbet: { ad: 'Sohbet ve film', kisa: 'Sohbet', renk: '#f7b7a3', koyu: '#dd8468', desen: 'dalga' }
};
const TARZLAR = { rahat: 'Kafa dağıtmalık', ciddi: 'Rank kasmalık', ogretici: 'Öğreten' };
// Hepsi örnek veridir.
const OYUNCULAR = [
  { no: 7, ad: 'Pofuduk', oyun: 'valorant', diger: ['sohbet'], rutbe: 'Elmas 2', fiyat: 180, puan: 4.9, tarz: 'rahat', bos: true, saat: 'Akşam', g: { sac: 'kahkul', renk: '#3b2320', ten: 1, ust: '#ffd82e', kulaklik: '#ffffff', agiz: 'gulus' }, soz: 'Sage oynarım, iyileştiririm, laf da atarım. Tilt olan masadan kalkar.' },
  { no: 12, ad: 'Kaptan Ege', oyun: 'lol', diger: ['valorant'], rutbe: 'Zümrüt 1', fiyat: 220, puan: 4.8, tarz: 'ciddi', bos: true, saat: 'Gece', g: { sac: 'kisa', renk: '#1d1a24', ten: 2, ust: '#14259a', kulaklik: '#ff5a45', sakal: 1, agiz: 'yan' }, soz: 'Ormancıyım. Ejderi ben sayarım, sen koridorunu tut yeter.' },
  { no: 14, ad: 'Limonata', oyun: 'minecraft', diger: ['sohbet'], rutbe: 'Survival', fiyat: 120, puan: 5.0, tarz: 'rahat', bos: true, saat: 'Gündüz', g: { sac: 'topuz', renk: '#e58a2b', ten: 0, ust: '#38b26b', gozluk: 1, agiz: 'gulus' }, soz: 'Ev yaparız, köy kurarız, creeper gelirse suçu sana atarım.' },
  { no: 19, ad: 'Bozkır', oyun: 'cs2', diger: ['pubg'], rutbe: 'Premier 18.400', fiyat: 260, puan: 4.7, tarz: 'ogretici', bos: false, saat: 'Akşam', g: { sac: 'bere', renk: '#5c3a21', ten: 2, ust: '#5a6b2f', sakal: 1, agiz: 'duz', bereRenk: '#c9301f' }, soz: 'Maçtan sonra demo açar, üç hatanı gösteririm. Üçten fazlası moral bozuyor.' },
  { no: 23, ad: 'Nehir', oyun: 'pubg', diger: ['valorant'], rutbe: 'As', fiyat: 150, puan: 4.9, tarz: 'ciddi', bos: true, saat: 'Gece', g: { sac: 'uzun', renk: '#221a2e', ten: 1, ust: '#ee4f94', kulaklik: '#14259a', agiz: 'yan' }, soz: 'Pochinki\'ye inmem deme, inersin. Arabayı ben sürerim.' },
  { no: 28, ad: 'Sarı Dolmuş', oyun: 'rp', diger: ['sohbet'], rutbe: '3 yıllık rolcü', fiyat: 140, puan: 4.6, tarz: 'rahat', bos: true, saat: 'Gece', g: { sac: 'kivircik', renk: '#2a1c18', ten: 3, ust: '#ff9f1c', agiz: 'gulus' }, soz: 'Dolmuş şoförü rolündeyim. Boş yer var, atla.' },
  { no: 31, ad: 'Dokuz Numara', oyun: 'fc', diger: ['cs2'], rutbe: 'Elit', fiyat: 170, puan: 4.8, tarz: 'ciddi', bos: false, saat: 'Akşam', g: { sac: 'yan', renk: '#c9a15a', ten: 1, ust: '#ffffff', agiz: 'yan' }, soz: 'Pro Clubs\'ta forvetim. Pası at, gerisine karışma.' },
  { no: 36, ad: 'Mırnav', oyun: 'sohbet', diger: ['minecraft'], rutbe: 'Film gecesi', fiyat: 100, puan: 5.0, tarz: 'rahat', bos: true, saat: 'Gece', g: { sac: 'ortu', renk: '#19a7b8', ten: 1, ust: '#0b7381', gozluk: 1, agiz: 'gulus' }, soz: 'Yeşilçam açar, replikleri birlikte söyleriz. Mısır senden.' },
  { no: 41, ad: 'Kuzgun', oyun: 'valorant', diger: ['cs2'], rutbe: 'Yücelik 1', fiyat: 320, puan: 4.9, tarz: 'ogretici', bos: true, saat: 'Akşam', g: { sac: 'yan', renk: '#17131f', ten: 0, ust: '#c9301f', kulaklik: '#ffd82e', agiz: 'duz' }, soz: 'Nişan değil, duruş çalışıyoruz. İki seansta farkı görürsün.' },
  { no: 45, ad: 'Tarçın', oyun: 'lol', diger: ['sohbet'], rutbe: 'Altın 3', fiyat: 130, puan: 4.8, tarz: 'rahat', bos: false, saat: 'Gündüz', g: { sac: 'kivircik', renk: '#a5502a', ten: 1, ust: '#19a7b8', kulaklik: '#ffffff', agiz: 'gulus' }, soz: 'Destek oynarım. ARAM\'da kaybetmek serbest, küsmek yasak.' },
  { no: 52, ad: 'Paşa Çayı', oyun: 'pubg', diger: ['sohbet'], rutbe: 'Taç', fiyat: 110, puan: 4.7, tarz: 'rahat', bos: true, saat: 'Gündüz', g: { sac: 'sapka', renk: '#3b2320', ten: 3, ust: '#38b26b', sakal: 1, agiz: 'gulus', bereRenk: '#14259a' }, soz: 'Acele yok. Çayımı alır, çembere öyle girerim.' },
  { no: 58, ad: 'Defne K.', oyun: 'cs2', diger: ['valorant'], rutbe: 'Faceit 8', fiyat: 280, puan: 4.9, tarz: 'ciddi', bos: true, saat: 'Gece', g: { sac: 'kuyruk', renk: '#7a3b1e', ten: 0, ust: '#14259a', kulaklik: '#ff9f1c', agiz: 'yan' }, soz: 'AWP bende. Bilgi ver, bağırma, tur bizim.' },
  { no: 63, ad: 'Usta Blok', oyun: 'minecraft', diger: ['rp'], rutbe: 'Redstone ustası', fiyat: 160, puan: 4.8, tarz: 'ogretici', bos: false, saat: 'Akşam', g: { sac: 'kisa', renk: '#8a5a33', ten: 2, ust: '#cc7000', gozluk: 1, agiz: 'duz' }, soz: 'Otomatik çiftlik kurmayı bir saatte öğretirim. Not tutabilirsin.' },
  { no: 69, ad: 'Gece Mavisi', oyun: 'sohbet', diger: ['lol'], rutbe: 'Uyku öncesi sohbet', fiyat: 90, puan: 4.9, tarz: 'rahat', bos: true, saat: 'Gece', g: { sac: 'kahkul', renk: '#2f7df6', ten: 0, ust: '#f0f2ff', kulaklik: '#ee4f94', agiz: 'yan' }, soz: 'Günün nasıl geçti diye sorarım ve cevabı gerçekten dinlerim.' },
  { no: 74, ad: 'Falsolu', oyun: 'fc', diger: ['sohbet'], rutbe: 'Lig 2', fiyat: 120, puan: 4.6, tarz: 'rahat', bos: true, saat: 'Akşam', g: { sac: 'kivircik', renk: '#17131f', ten: 2, ust: '#ff5a45', agiz: 'gulus' }, soz: 'Kaybeden bir sonraki maçta kötü takımı alır. Kural bu.' },
  { no: 80, ad: 'Komiser Nil', oyun: 'rp', diger: ['valorant'], rutbe: 'Polis rolü', fiyat: 190, puan: 4.8, tarz: 'ogretici', bos: true, saat: 'Akşam', g: { sac: 'uzun', renk: '#b5472f', ten: 1, ust: '#14259a', agiz: 'duz' }, soz: 'Sunucuya yeni mi girdin? Kuralları anlatırım, ilk ceza benden.' }
];
const YORUMLAR = [
  ['Baran', 'Yarım saat diye girdik, gece ikide çıktık. Seans saatine uydu, uzatmayı ben istedim.'],
  ['S. Aydın', 'Hata yapınca laf sokmadı, ne yapmam gerektiğini söyledi.'],
  ['tostçu', 'Zamanında geldi, mikrofonu temiz. Daha ne olsun.'],
  ['Ilgaz', 'İki kişi eksiktik, arkadaşımla birlikte oynadık. Ortam rahattı.'],
  ['mercimek', 'Biraz geç başladı ama süreyi sona ekledi, sorun olmadı.']
];
