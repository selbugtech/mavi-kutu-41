'use strict';
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const tl = n => Math.round(n).toLocaleString('tr-TR') + ' ₺';
const sayi = n => n.toFixed(2).replace('.', ',');
const sade = s => s.toLocaleLowerCase('tr-TR');
const parametre = new URLSearchParams(location.search);
const oku = (k, y) => { try { return JSON.parse(localStorage.getItem('dosty-' + k)) ?? y; } catch { return y; } };
const yaz = (k, v) => { try { localStorage.setItem('dosty-' + k, JSON.stringify(v)); } catch { /* gizli sekme */ } };
const kisi = k => OYUNCULAR.find(p => p.k === k);
const kisaAd = h => HIZMET[h].kisa || HIZMET[h].ad;
const coz = a => ({ h: a[0], fiyat: a[1], etiket: a[2], rol: a[3] || '', ind: a[4] || 0, ilk: !!a[5], net: Math.round(a[1] * (1 - (a[4] || 0) / 100)) });
const sunar = (p, h) => { const a = p.h.find(x => x[0] === h); return a && coz(a); };
const ik = (d, dolu) => `<svg class="ik" viewBox="0 0 24 24" aria-hidden="true" ${dolu ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"'}><path d="${d}"/></svg>`;
const I = {
  ev: ik('M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z'), oyuncu: ik('M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20c0-3.600 2.900-6 6.500-6s6.500 2.400 6.500 6M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2.200.8 3.500 2.800 3.500 5.500'),
  mesaj: ik('M4 5h16v11H10l-4 4v-4H4z'), siparis: ik('M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6'), kazan: ik('M12 3l2.600 5.600 6 .7-4.500 4.100 1.200 6-5.300-3-5.300 3 1.200-6L3.400 9.300l6-.7z'),
  ara: ik('M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16.200 16.200 21 21'), oynat: ik('M8 5v14l11-7z', 1), dur: ik('M7 5h4v14H7zM13 5h4v14h-4z', 1), yildiz: ik('M12 2.500l2.900 6.200 6.800.8-5 4.700 1.300 6.700-6-3.300-6 3.300 1.300-6.700-5-4.700 6.800-.8z', 1),
  suz: ik('M4 6h16M7 12h10M10 18h4'), kapat: ik('M6 6l12 12M18 6 6 18'), sag: ik('M9 5l7 7-7 7'), sol: ik('M15 5l-7 7 7 7'), gonder: ik('M4 12 20 4l-5 16-3.500-6.500z'), arti: ik('M12 5v14M5 12h14'), tik: ik('M5 12.500l4.500 4.500L19 7')
};
const LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><path style="fill:var(--m)" d="M9 4h22a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H20l-9 6v-6H9a6 6 0 0 1-6-6V10a6 6 0 0 1 6-6z"/><path fill="none" style="stroke:var(--mt)" stroke-width="3.200" stroke-linecap="round" d="M13 13v4M27 13v4M12.500 22q7.500 6 15 0"/></svg>';

/* ---------- Kapak çizimleri ---------- */
const SAHNE = {
  valorant: '<path fill="#fff" opacity=".12" d="M0 230 240 60v60L0 290z"/><path fill="#2b0a1c" d="M120 52l26 96-26 74-26-74z"/><path fill="#ffd9dd" d="M120 52l26 96-26 74z"/><path fill="#2b0a1c" d="M84 150h72v12H84z"/><path fill="#fff" opacity=".85" d="M36 96l30 12-26 8zM206 190l-34-6 28-14z"/>',
  lol: '<path fill="#fff" opacity=".1" d="M120 20 214 150 120 280 26 150z"/><path fill="#0a1f47" d="M120 44 176 130 120 230 64 130z"/><path fill="#8fe9ff" d="M120 62 160 130 120 206z"/><path fill="#4fc3e6" d="M120 62 80 130l40 76z"/><path fill="#d8f8ff" d="M120 62l18 68-18 20-18-20z"/><path fill="#f2c75c" d="M52 214q68 44 136 0l-10 22q-58 32-116 0z"/>',
  cs2: '<g fill="none" stroke="#fff" stroke-width="6" opacity=".9"><circle cx="120" cy="134" r="58"/><path d="M120 54v44M120 170v44M40 134h44M156 134h44"/></g><g fill="#3d1604"><circle cx="58" cy="236" r="44"/><circle cx="120" cy="250" r="54"/><circle cx="186" cy="236" r="46"/></g><g fill="#7a340c"><circle cx="84" cy="258" r="34"/><circle cx="152" cy="262" r="38"/></g><circle cx="120" cy="134" r="7" fill="#fff"/>',
  pubg: '<path fill="#fff3cf" d="M40 122a80 74 0 0 1 160 0z"/><path fill="#c23b2b" d="M92 122q2-60 28-74 26 14 28 74z"/><path fill="none" stroke="#fff3cf" stroke-width="3" d="M40 122l66 78M92 122l18 78M148 122l-18 78M200 122l-66 78"/><path fill="#2c6bb0" d="M88 198h64v52H88z"/><path fill="#1c4a80" d="M88 218h64v10H88zM114 198h12v52h-12z"/><path fill="#2f2009" d="M0 268q60-34 120-8t120-10v80H0z"/>',
  minecraft: '<path fill="#bfe8ff" opacity=".35" d="M24 50h60v18H24zM150 78h66v18h-66z"/><path fill="#7ad45f" d="M120 88l78 40-78 40-78-40z"/><path fill="#6e4a2c" d="M42 128l78 40v86l-78-42z"/><path fill="#8c6039" d="M198 128l-78 40v86l78-42z"/><path fill="#4d9e3c" d="M42 128l78 40v20l-14-7v10l-18-9v-8l-18-9v12l-28-14z"/><path fill="#62b84b" d="M198 128l-78 40v20l20-10v12l18-9v-14l20-10v8l20-10z"/>',
  fc: '<g fill="none" stroke="#fff" stroke-width="4" opacity=".35"><path d="M0 220h240M120 220v100"/><ellipse cx="120" cy="240" rx="70" ry="24"/></g><circle cx="120" cy="136" r="66" fill="#f5fff9"/><path fill="#0a3d3a" d="M120 108l27 20-10 31h-34l-10-31zM120 70l18 9-18 12-18-12zM184 128l-3 24-18-6-3-19zM56 128l3 24 18-6 3-19zM92 196l12-18 14 4-2 20zM148 196l-12-18-14 4 2 20z"/>',
  gta: '<circle cx="120" cy="140" r="68" fill="#ffd36b"/><g fill="#3a0f52"><path d="M0 170h36v-44h34v60h22v-84h40v76h20v-52h36v44h52v90H0z"/></g><g fill="#ffd36b"><path d="M46 138h6v8h-6zM56 138h6v8h-6zM100 114h7v9h-7zM114 114h7v9h-7zM100 132h7v9h-7zM162 138h6v8h-6z"/></g><path fill="#220734" d="M34 262q4-22 26-24l22-24h66l28 24q28 2 30 24v16H34z"/><path fill="#ff9ec0" d="M72 238l16-17h26v17zM122 221h22l18 17h-40z"/><g fill="#0f0218"><circle cx="76" cy="278" r="17"/><circle cx="168" cy="278" r="17"/></g>',
  fortnite: '<g fill="#fff" opacity=".18"><circle cx="40" cy="80" r="26"/><circle cx="70" cy="88" r="30"/><circle cx="196" cy="130" r="30"/></g><path fill="#2b1068" d="M70 96h100l20 22v132H50V118z"/><path fill="#8b5cff" d="M66 126h108v108H66z"/><path fill="#ffe14d" d="M130 134l-40 54h26l-8 40 42-56h-26z"/><path fill="#c7afff" d="M70 96h100l20 22H50z"/>',
  rocket: '<circle cx="164" cy="98" r="48" fill="#dfe9ff"/><g fill="none" stroke="#3f63c9" stroke-width="4"><path d="M164 50v96M116 98h96M130 64l68 68M198 64l-68 68"/></g><path fill="#ff8a3c" d="M6 236l56-30 4 24z"/><path fill="#ffd36b" d="M26 228l36-20 4 14z"/><path fill="#ff5c3c" d="M54 214l28-36 50-10 34 12 22 22-14 22-104 14z"/><path fill="#0c1e5c" d="M90 182l38-8 20 10-52 8z"/><g fill="#071238"><circle cx="86" cy="234" r="18"/><circle cx="160" cy="224" r="18"/></g>',
  ets2: '<circle cx="180" cy="92" r="34" fill="#fff0c2"/><path fill="#a63f3f" d="M0 180q50-44 100-14t140-24v100H0z"/><path fill="#3a1420" d="M90 340l22-126h16l22 126z"/><path fill="#fff0c2" d="M117 226h6v20h-6zM115 258h10v26h-10z"/><path fill="#f4f6ff" d="M44 122h84v100H44z"/><path fill="#5b7bff" d="M128 148h38l22 32v42h-60z"/><path fill="#cfe2ff" d="M138 158h24l14 22h-38z"/><g fill="#1d0a12"><circle cx="70" cy="226" r="15"/><circle cx="104" cy="226" r="15"/><circle cx="164" cy="226" r="15"/></g>',
  sohbet: '<path fill="#fff" d="M46 74h118a20 20 0 0 1 20 20v52a20 20 0 0 1-20 20H94l-32 28v-28H46a20 20 0 0 1-20-20V94a20 20 0 0 1 20-20z"/><path fill="#ffcf5c" d="M116 150h80a18 18 0 0 1 18 18v40a18 18 0 0 1-18 18h-8v24l-28-24h-44a18 18 0 0 1-18-18v-40a18 18 0 0 1 18-18z"/><g fill="#7c4dff"><circle cx="72" cy="120" r="9"/><circle cx="104" cy="120" r="9"/><circle cx="136" cy="120" r="9"/></g><path fill="none" stroke="#6b3a00" stroke-width="7" stroke-linecap="round" d="M134 182v4M178 182v4M136 202q20 14 40 0"/>',
  film: '<path fill="#fff" opacity=".12" d="M120 40 230 320H10z"/><path fill="#fff4f8" d="M66 132h108l-16 124H82z"/><path fill="#ff3f74" d="M84 132h18l4 124H92zM111 132h18v124h-18zM138 132h18l-8 124h-14z"/><g fill="#ffe08a"><circle cx="78" cy="122" r="18"/><circle cx="104" cy="106" r="22"/><circle cx="136" cy="104" r="22"/><circle cx="162" cy="122" r="18"/><circle cx="120" cy="126" r="20"/><circle cx="118" cy="80" r="14"/></g>',
  muzik: '<path fill="none" stroke="#2a0752" stroke-width="22" d="M58 176v-20a62 62 0 0 1 124 0v20"/><path fill="none" stroke="#ffd0f5" stroke-width="8" d="M58 172v-16a62 62 0 0 1 124 0v16"/><rect x="36" y="162" width="42" height="74" rx="20" fill="#ffd0f5"/><rect x="162" y="162" width="42" height="74" rx="20" fill="#ffd0f5"/><path fill="#2a0752" d="M66 168h16v62H66zM158 168h16v62h-16z"/><path fill="#fff" d="M112 150l34-8v48a13 11 0 1 1-8-10v-24l-18 4v38a13 11 0 1 1-8-10z"/>',
  kocluk: '<path fill="#ffcf5c" d="M76 76h88v46q0 50-44 58-44-8-44-58z"/><path fill="#ffe7a6" d="M76 76h30v96q-30-14-30-50z"/><path fill="none" stroke="#ffcf5c" stroke-width="11" d="M76 90H48q0 46 40 52M164 90h28q0 46-40 52"/><path fill="#e0a92e" d="M112 178h16v36h-16zM86 212h68v18H86z"/><path fill="#100e45" d="M74 230h92v26H74z"/><path fill="#fff" d="M120 94l9 19 21 2-16 14 5 21-19-11-19 11 5-21-16-14 21-2z"/>'
};
let sira = 0;
function kapak(h) {
  const id = 'z' + (++sira), [a, b] = HIZMET[h].r;
  return `<svg class="cizim" viewBox="0 0 240 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="240" height="320" fill="url(#${id})"/>${SAHNE[h]}</svg>`;
}
const kapakKart = h => `<a class="kapak" href="hizmet.html?h=${h}">${kapak(h)}<span>${HIZMET[h].ad}</span></a>`;

/* ---------- Oyuncu parçaları ---------- */
const avatar = (p, c = '') => `<span class="av ${c}"><img src="img/${p.img}" alt="" loading="lazy" width="96" height="96">${p.on ? '<i title="Çevrimiçi"></i>' : ''}</span>`;
const rozet = p => p.yildiz ? '<span class="rozet yil">Yıldız</span>' : p.yeni ? '<span class="rozet">Yeni</span>' : '';
const fiyatYaz = (s) => `<b>${tl(s.net)}</b>${s.ind ? ` <s>${tl(s.fiyat)}</s>` : ''}<small> / ${HIZMET[s.h].birim}</small>`;
const indirim = s => s.ind ? `<span class="ind">${s.ilk ? 'İlk siparişe ' : ''}%${s.ind} indirim</span>` : '';
function oyuncuKart(p, h) {
  const s = h && sunar(p, h) || coz(p.h[0]);
  return `<li class="ok"><div class="okust" style="--a:url(img/${p.img})">${avatar(p)}<button type="button" class="ses" data-ses="${p.k}" aria-label="${esc(p.ad)}, tanıtımını dinle">${I.oynat}</button></div>
<h3><a href="profil.html?k=${p.k}&h=${s.h}">${esc(p.ad)}</a>${rozet(p)}</h3><p class="puan">${I.yildiz}<b>${sayi(p.puan)}</b> (${p.n})</p>
<p class="et">${h ? '' : `<span>${kisaAd(s.h)}</span>`}<span>${esc(s.etiket)}</span>${s.rol ? `<span>${s.rol}</span>` : ''}</p><p class="soz">${esc(p.soz)}</p>${s.ind ? `<p class="ip">${indirim(s)}</p>` : ''}<p class="fiyat">${fiyatYaz(s)}</p></li>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-ses]'); if (!b || !('speechSynthesis' in window)) return;
  const caliyor = b.classList.contains('caliyor'); speechSynthesis.cancel();
  $$('.caliyor').forEach(x => { x.classList.remove('caliyor'); $('.ik', x).outerHTML = I.oynat; });
  if (caliyor) return;
  const u = new SpeechSynthesisUtterance(kisi(b.dataset.ses).soz); u.lang = 'tr-TR';
  const v = speechSynthesis.getVoices().find(x => x.lang.startsWith('tr')); if (v) u.voice = v;
  b.classList.add('caliyor'); $('.ik', b).outerHTML = I.dur;
  u.onend = u.onerror = () => { if (b.classList.contains('caliyor')) { b.classList.remove('caliyor'); $('.ik', b).outerHTML = I.oynat; } };
  speechSynthesis.speak(u);
});

/* ---------- Vurgu rengi ---------- */
const RENK = { mor: ['Mor', '#7443f0'], mavi: ['Mavi', '#2563eb'], turkuaz: ['Turkuaz', '#14c8c0'], yesil: ['Yeşil', '#35d07f'], pembe: ['Pembe', '#cf2a7d'], kirmizi: ['Kırmızı', '#d92f3f'], turuncu: ['Turuncu', '#ff9a2e'] };
const renkSimdi = () => RENK[document.documentElement.dataset.renk] ? document.documentElement.dataset.renk : 'mor';
function renkYaz() {
  const k = renkSimdi(), d = $('.renkd');
  $$('.renkler button').forEach(b => b.setAttribute('aria-pressed', b.dataset.r === k));
  d.style.setProperty('--n', RENK[k][1]); $('span', d).textContent = RENK[k][0];
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-r],.renkd'); if (!b) return;
  const l = Object.keys(RENK), k = b.dataset.r || l[(l.indexOf(renkSimdi()) + 1) % l.length];
  document.documentElement.dataset.renk = k; yaz('renk', k); renkYaz();
});

/* ---------- Çerçeve ---------- */
function cerceve() {
  const s = document.body.dataset.sayfa, uye = oku('uye', false), n = oku('siparis', []).length;
  const m = [['index.html', 'Keşfet', I.ev, 'ana'], ['hizmet.html', 'Oyuncular', I.oyuncu, 'hizmet'], ['mesajlar.html', 'Mesajlar', I.mesaj, 'mesaj'], ['siparisler.html', 'Siparişler', I.siparis, 'siparis'], ['dosty-ol.html', 'Dosty ol', I.kazan, 'ol']];
  const bag = ([y, a, i, k]) => `<a href="${y}"${s === k ? ' aria-current="page"' : ''}>${i}<span>${a}${k === 'siparis' && n ? `<em>${n}</em>` : ''}</span></a>`;
  $('#yan').innerHTML = `<a class="logo" href="index.html">${LOGO}dosty</a><nav aria-label="Ana menü">${m.map(bag).join('')}</nav><div class="hizli"><h2>Oyunlar</h2>${['valorant', 'lol', 'cs2', 'pubg', 'minecraft'].map(h => `<a href="hizmet.html?h=${h}"${parametre.get('h') === h && s === 'hizmet' ? ' aria-current="page"' : ''}><span class="mini">${kapak(h)}</span>${HIZMET[h].ad}</a>`).join('')}</div>`;
  $('#ust').innerHTML = `<a class="logo" href="index.html">${LOGO}dosty</a><form class="arama" action="hizmet.html" role="search">${I.ara}<input type="search" name="ara" aria-label="Oyun ya da oyuncu ara" placeholder="Oyun ya da oyuncu ara" value="${esc(parametre.get('ara') || '')}"></form><div class="sagd"><div class="renkler" role="group" aria-label="Vurgu rengi">${Object.entries(RENK).map(([k, [a, n]]) => `<button type="button" data-r="${k}" title="${a}" aria-label="${a}" style="--n:${n}"><i></i></button>`).join('')}</div><button type="button" class="btn sade renkd" title="Sonraki renk"><i></i><span></span></button><a class="btn sade genisekran" href="dosty-ol.html">Dosty ol</a>${uye ? '<button type="button" class="btn sade" id="cik">Örnek hesap, çık</button>' : '<a class="btn" href="giris.html">Giriş yap</a>'}</div>`;
  $('#alt').innerHTML = `<p>dosty bir prototiptir. Oyuncular, fiyatlar ve yorumlar örnektir; fotoğraflardaki kişilerin siteyle ilgisi yoktur. Ödeme alınmaz. 18 yaş ve üzeri içindir.</p><p>Fotoğraflar Unsplash, çizim avatarlar DiceBear Lorelei (CC0). Oyun adları sahiplerinin markasıdır.</p>`;
  $('#mob').innerHTML = m.map(bag).join('');
  renkYaz();
  const c = $('#cik'); if (c) c.onclick = () => { yaz('uye', false); cerceve(); };
}
const kaydirmali = (baslik, ic, tumu = '') => `<section class="bol"><div class="bbas"><h2>${baslik}</h2>${tumu}</div>${ic}</section>`;

/* ---------- Keşfet ---------- */
function ana() {
  const s = $('#icerik'), tur = [['oyun', 'Oyunlar'], ['takil', 'Takılmalık'], ['kocluk', 'Koçluk']];
  s.innerHTML = `<section class="banner"><div><h1>Oyun arkadaşını seç, birlikte oyna</h1><p>Oyununu seç, profillere bak, beğendiğin oyuncuyla hemen maça gir.</p><div class="btnler"><a class="btn buyuk" href="hizmet.html">Oyunculara bak</a><a class="btn buyuk beyaz" href="dosty-ol.html">Oynayarak kazan</a></div></div></section>
<section class="bol"><div class="bbas"><h2>Ne yapmak istersin?</h2><div class="sekme" role="group" aria-label="Hizmet türü"><button type="button" aria-pressed="true" data-t="">Hepsi</button>${tur.map(t => `<button type="button" aria-pressed="false" data-t="${t[0]}">${t[1]}</button>`).join('')}</div></div><div class="serit"><button type="button" class="ok-sol" aria-label="Geri kaydır">${I.sol}</button><div class="kapaklar"></div><button type="button" class="ok-sag" aria-label="İleri kaydır">${I.sag}</button></div></section>
${kaydirmali('Yıldız oyuncular', `<ul class="izgara">${OYUNCULAR.filter(p => p.yildiz).map(p => oyuncuKart(p)).join('')}</ul>`, '<a href="hizmet.html?f=yildiz">Tümünü gör</a>')}
${kaydirmali('Şu an çevrimiçi', `<ul class="yuvarlar">${OYUNCULAR.filter(p => p.on && !p.yildiz).slice(0, 12).map(p => `<li><a href="profil.html?k=${p.k}">${avatar(p)}<b>${esc(p.ad)}</b><span>${kisaAd(p.h[0][0])}</span></a></li>`).join('')}</ul>`, '<a href="hizmet.html?f=on">Tümünü gör</a>')}
${kaydirmali('İndirimdekiler', `<ul class="izgara">${OYUNCULAR.filter(p => p.h.some(x => x[4])).slice(0, 8).map(p => oyuncuKart(p, p.h.find(x => x[4])[0])).join('')}</ul>`, '<a href="hizmet.html?f=ind">Tümünü gör</a>')}
<section class="kazan"><div><h2>Zaten oynuyorsun, bari kazan</h2><p>Oyununu ve ücretini sen belirle, istediğin saatte çevrimiçi ol.</p></div><a class="btn buyuk beyaz" href="dosty-ol.html">Dosty ol</a></section>`;
  const k = $('.kapaklar');
  const ciz = t => { k.innerHTML = Object.keys(HIZMET).filter(h => !t || HIZMET[h].tur === t).map(kapakKart).join(''); k.scrollLeft = 0; ok(); };
  const ok = () => { $('.ok-sol').hidden = k.scrollLeft < 8; $('.ok-sag').hidden = k.scrollLeft + k.clientWidth > k.scrollWidth - 8; };
  k.addEventListener('scroll', ok, { passive: true }); addEventListener('resize', ok);
  $('.ok-sol').onclick = () => k.scrollBy({ left: -k.clientWidth * .8, behavior: 'smooth' }); $('.ok-sag').onclick = () => k.scrollBy({ left: k.clientWidth * .8, behavior: 'smooth' });
  $('.sekme').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('.sekme button').forEach(x => x.setAttribute('aria-pressed', x === b)); ciz(b.dataset.t); };
  ciz('');
}

/* ---------- Oyun / hizmet sayfası ---------- */
function hizmet() {
  const h = HIZMET[parametre.get('h')] ? parametre.get('h') : '', ara = sade((parametre.get('ara') || '').trim());
  const f = { on: 0, yildiz: 0, yeni: 0, ind: 0, ilk: 0 }; if (parametre.get('f') in f) f[parametre.get('f')] = 1;
  const d = { cins: '', yas: '', rutbe: new Set(), rol: new Set(), enfazla: 0 };
  const eslesen = ara ? Object.keys(HIZMET).filter(x => sade(HIZMET[x].ad + ' ' + (HIZMET[x].kisa || '')).includes(ara)) : [];
  const taban = OYUNCULAR.filter(p => h ? sunar(p, h) : !ara || sade(p.ad).includes(ara) || p.h.some(x => eslesen.includes(x[0])));
  const goster = p => h || eslesen.find(x => sunar(p, x)) || (f.ind || f.ilk ? (p.h.find(x => x[4] && (!f.ilk || x[5])) || p.h[0])[0] : '');
  const hizmeti = p => goster(p) ? sunar(p, goster(p)) : coz(p.h[0]);
  const tavan = Math.max(100, ...taban.map(p => hizmeti(p).net));
  const cip = { on: 'Çevrimiçi', yildiz: 'Yıldız', yeni: 'Yeni', ind: 'İndirimli', ilk: 'İlk siparişe özel' };
  document.title = (h ? HIZMET[h].ad + ' oyuncuları' : 'Oyuncular') + ' | dosty';
  $('#icerik').innerHTML = `<header class="hbas${h ? '' : ' duz'}"${h ? ` style="--r1:${HIZMET[h].r[0]};--r2:${HIZMET[h].r[1]}"` : ''}>${h ? kapak(h) : ''}<div><h1>${h ? HIZMET[h].ad : ara ? `“${esc(parametre.get('ara'))}” için sonuçlar` : 'Bütün oyuncular'}</h1><p>${taban.length} oyuncu, ${taban.filter(p => p.on).length} tanesi çevrimiçi</p></div></header>
<nav class="turlar" aria-label="Oyun seç"><a href="hizmet.html"${h ? '' : ' aria-current="page"'}>Hepsi</a>${Object.keys(HIZMET).map(x => `<a href="hizmet.html?h=${x}"${x === h ? ' aria-current="page"' : ''}>${kisaAd(x)}</a>`).join('')}</nav>
<div class="arac"><div class="cipler">${Object.entries(cip).map(([k, a]) => `<button type="button" class="cip" data-f="${k}" aria-pressed="${!!f[k]}">${a}</button>`).join('')}<button type="button" class="cip" id="ac">${I.suz}<span>Filtrele</span></button></div><label class="sirala">Sırala <select id="sirala"><option value="">Önerilen</option><option value="ucuz">Fiyat, önce düşük</option><option value="pahali">Fiyat, önce yüksek</option><option value="puan">Puan</option><option value="cok">En çok yorum alan</option></select></label></div>
<p class="sonuc" role="status"></p><ul class="izgara" id="liste"></ul>
<dialog id="cekmece" aria-labelledby="fb"><form method="dialog"><header><h2 id="fb">Filtrele</h2><button class="yuv" value="k" aria-label="Kapat">${I.kapat}</button></header><div class="fic">
<fieldset><legend>Cinsiyet</legend>${['', 'Kadın', 'Erkek'].map(x => `<label class="sec"><input type="radio" name="cins" value="${x}"${x ? '' : ' checked'}><span>${x || 'Fark etmez'}</span></label>`).join('')}</fieldset>
<fieldset><legend>Yaş</legend>${[['', 'Fark etmez'], ['18-22', '18-22'], ['23-26', '23-26'], ['27-99', '27 ve üstü']].map(x => `<label class="sec"><input type="radio" name="yas" value="${x[0]}"${x[0] ? '' : ' checked'}><span>${x[1]}</span></label>`).join('')}</fieldset>
${RUTBE[h] ? `<fieldset><legend>Rütbe</legend>${RUTBE[h].map(x => `<label class="sec"><input type="checkbox" name="rutbe" value="${x}"><span>${x}</span></label>`).join('')}</fieldset>` : ''}${ROL[h] ? `<fieldset><legend>Rol</legend>${ROL[h].map(x => `<label class="sec"><input type="checkbox" name="rol" value="${x}"><span>${x}</span></label>`).join('')}</fieldset>` : ''}
<label class="aralik"><span>En fazla <b id="efy"></b></span><input type="range" name="enfazla" min="20" max="${Math.ceil(tavan / 10) * 10}" step="10" value="${Math.ceil(tavan / 10) * 10}"></label></div><footer><button type="reset" class="btn sade">Sıfırla</button><button class="btn" value="k" id="uygula"></button></footer></form></dialog>`;
  const c = $('#cekmece'), fr = $('form', c), ac = $('#ac');
  function suz() {
    const [y1, y2] = (d.yas || '0-99').split('-').map(Number);
    const l = taban.filter(p => { const s = hizmeti(p); return (!f.on || p.on) && (!f.yildiz || p.yildiz) && (!f.yeni || p.yeni) && (!f.ind || s.ind) && (!f.ilk || s.ilk) && (!d.cins || p.c === d.cins) && p.yas >= y1 && p.yas <= y2 && (!d.rutbe.size || d.rutbe.has(s.etiket)) && (!d.rol.size || d.rol.has(s.rol)) && (!d.enfazla || s.net <= d.enfazla); });
    const F = p => hizmeti(p).net;
    return l.sort({ ucuz: (a, b) => F(a) - F(b), pahali: (a, b) => F(b) - F(a), puan: (a, b) => b.puan - a.puan, cok: (a, b) => b.n - a.n }[$('#sirala').value] || ((a, b) => b.on - a.on || (b.yildiz || 0) - (a.yildiz || 0) || b.puan - a.puan));
  }
  function ciz() {
    const l = suz(), say = (d.cins ? 1 : 0) + (d.yas ? 1 : 0) + d.rutbe.size + d.rol.size + (d.enfazla ? 1 : 0);
    $('span', ac).textContent = say ? `Filtrele (${say})` : 'Filtrele'; ac.setAttribute('aria-pressed', !!say);
    $('.sonuc').textContent = l.length === taban.length ? '' : `${l.length} oyuncu gösteriliyor`;
    $('#uygula').textContent = l.length ? `${l.length} oyuncuyu göster` : 'Uyan oyuncu yok';
    $('#efy').textContent = tl(+fr.enfazla.value);
    $('#liste').innerHTML = l.map(p => oyuncuKart(p, goster(p))).join('') || `<li class="yok"><h2>Uyan oyuncu yok</h2><p>${ara && !taban.length ? 'Başka bir oyun ya da isim dene.' : 'Filtrelerden birkaçını kaldırıp tekrar bak.'}</p><button type="button" class="btn" id="temiz">Filtreleri temizle</button></li>`;
  }
  $('.cipler').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; f[b.dataset.f] ^= 1; b.setAttribute('aria-pressed', !!f[b.dataset.f]); ciz(); };
  ac.onclick = () => c.showModal(); c.onclick = e => { if (e.target === c) c.close(); };
  const al = () => { const v = new FormData(fr); d.cins = v.get('cins'); d.yas = v.get('yas'); d.rutbe = new Set(v.getAll('rutbe')); d.rol = new Set(v.getAll('rol')); d.enfazla = +fr.enfazla.value < +fr.enfazla.max ? +fr.enfazla.value : 0; ciz(); };
  fr.addEventListener('input', al); fr.addEventListener('reset', () => setTimeout(al)); $('#sirala').onchange = ciz;
  $('#liste').addEventListener('click', e => { if (e.target.id !== 'temiz') return; if (ara && !taban.length) { location.href = 'hizmet.html'; return; } for (const k in f) f[k] = 0; $$('[data-f]').forEach(b => b.setAttribute('aria-pressed', false)); fr.reset(); });
  ciz(); const g = $('.turlar [aria-current]'); if (g && g.offsetLeft + g.offsetWidth > g.parentNode.clientWidth) g.parentNode.scrollLeft = g.offsetLeft - 60;
}

/* ---------- Profil ---------- */
function profil() {
  const p = kisi(parametre.get('k')), s = $('#icerik');
  if (!p) { s.innerHTML = '<div class="yok"><h1>Oyuncu bulunamadı</h1><p>Profil kaldırılmış olabilir.</p><a class="btn" href="hizmet.html">Oyunculara dön</a></div>'; return; }
  document.title = p.ad + ' | dosty';
  let sec = sunar(p, parametre.get('h')) || coz(p.h[0]), paket = 0, adet = 1;
  const takip = () => oku('takip', []).includes(p.k);
  s.innerHTML = `<header class="pbas" style="--a:url(img/${p.img})">${avatar(p, 'dev')}<div class="pad"><h1>${esc(p.ad)}${rozet(p)}</h1><p>@${p.k}, ${p.yas} yaşında, Türkçe konuşuyor</p><p class="et"><span class="${p.on ? 'acikd' : ''}">${p.on ? 'Çevrimiçi' : 'Çevrimdışı'}</span>${p.ton.map(x => `<span>${x}</span>`).join('')}</p></div><div class="peylem"><button type="button" class="btn sade" id="takip"></button><a class="btn sade" href="mesajlar.html?k=${p.k}">Mesaj at</a></div></header>
<h2 class="araba">Neler oynuyor?</h2><div class="hizmetler" role="group" aria-label="Hizmet seç">${p.h.map(coz).map(x => `<button type="button" data-h="${x.h}"><span class="kk">${kapak(x.h)}</span><b>${kisaAd(x.h)}</b><span>${tl(x.net)} / ${HIZMET[x.h].birim}</span></button>`).join('')}</div>
<div class="iki"><div><section class="kutu" id="detay"></section><section class="kutu"><h2>Yorumlar</h2><p class="buyukp">${I.yildiz}<b>${sayi(p.puan)}</b> ${p.n} yorum</p><dl class="cubuk">${[['Arkadaşlık', 0], ['Oyun', -.06], ['Dakiklik', -.1]].map(([a, x]) => { const v = Math.max(4, Math.min(5, p.puan + x)); return `<div><dt>${a}</dt><dd><i style="--v:${v / 5}"></i>${sayi(v)}</dd></div>`; }).join('')}</dl><ul class="yorumlar">${YORUM.filter(y => p.puan < 4.97 || y[1] === 5).slice(p.n % 3).slice(0, 3).map(y => `<li><p class="puan"><b>${y[0]}</b>${I.yildiz}${y[1]}</p><p>${y[2]}</p></li>`).join('')}</ul></section></div>
<form class="kutu siparis" id="siparis"></form></div>
<section class="bol"><div class="bbas"><h2 id="benzerb"></h2></div><ul class="izgara" id="benzer"></ul></section>`;
  const paketler = () => { const b = HIZMET[sec.h].birim, u = { oyun: ['1 oyun', '3 oyun', '5 oyun'], saat: ['1 saat', '2 saat', '3 saat'], '30 dk': ['30 dakika', '1 saat', '2 saat'], film: ['1 film', '2 film', '3 film'] }[b], k = b === 'oyun' ? [1, 3, 5] : b === '30 dk' ? [1, 2, 4] : [1, 2, 3]; return u.map((a, i) => ({ a, fiyat: Math.round(sec.net * k[i] * [1, .95, .9][i]) })); };
  const saatler = () => { const l = p.on ? ['Hemen'] : [], n = new Date().getHours(); for (const x of [18, 20, 21, 22, 23]) if (x > n) l.push(`Bugün ${x}.00`); for (const x of [14, 18, 20, 22]) l.push(`Yarın ${x}.00`); return l; };
  const ACIK = { oyun: 'Sesli odada buluşuruz, istediğin modda gireriz. Maç yarıda kalırsa sayılmaz.', takil: 'Sesli odada buluşuruz. Görüntülü arama yok.', kocluk: 'Önce bir maçını izleriz, sonra üstünde çalışacağımız iki üç şeyi seçeriz.' };
  const toplam = () => { $('#adet').textContent = adet; $('#top').textContent = tl(paketler()[paket].fiyat * adet); $('[data-n="-1"]').disabled = adet < 2; $('[data-n="1"]').disabled = adet > 9; };
  function ciz() {
    $$('.hizmetler button').forEach(b => b.setAttribute('aria-pressed', b.dataset.h === sec.h));
    const H = HIZMET[sec.h];
    $('#detay').innerHTML = `<div class="dbas"><h2>${H.ad}</h2><button type="button" class="btn sade" data-ses="${p.k}">${I.oynat}<span>Sesini dinle</span></button></div><p class="buyuk-soz">${esc(p.soz)}</p><p>${ACIK[H.tur]}</p><dl class="bilgi"><div><dt>${RUTBE[sec.h] ? 'Rütbe' : H.tur === 'kocluk' ? 'Oyun' : 'Tarz'}</dt><dd>${esc(sec.etiket)}</dd></div>${sec.rol ? `<div><dt>Rol</dt><dd>${sec.rol}</dd></div>` : ''}<div><dt>Yanıt süresi</dt><dd>Ortalama ${p.dk} dk</dd></div></dl>`;
    $('#siparis').innerHTML = `<div class="dbas"><h2>Sipariş ver</h2>${indirim(sec)}</div><fieldset><legend>Süre</legend>${paketler().map((x, i) => `<label class="paket"><input type="radio" name="paket" value="${i}"${i === paket ? ' checked' : ''}><span>${x.a}</span><b>${tl(x.fiyat)}</b></label>`).join('')}</fieldset><label class="alan">Ne zaman<select name="zaman">${saatler().map(x => `<option>${x}</option>`).join('')}</select></label><div class="adet"><span>Adet</span><div><button type="button" class="yuv" data-n="-1" aria-label="Azalt">−</button><output id="adet"></output><button type="button" class="yuv" data-n="1" aria-label="Artır">+</button></div></div><p class="top"><span>Toplam</span><b id="top"></b></p><button class="btn buyuk">Sipariş ver</button><a class="btn buyuk sade" href="mesajlar.html?k=${p.k}">Önce mesaj at</a><p class="not">Prototip, ödeme alınmaz.</p>`;
    toplam();
    const b = OYUNCULAR.filter(x => x !== p && sunar(x, sec.h)).sort((x, y) => y.on - x.on || y.puan - x.puan).slice(0, 4);
    $('#benzerb').textContent = `${H.ad} için diğer oyuncular`; $('#benzer').innerHTML = b.map(x => oyuncuKart(x, sec.h)).join('');
  }
  $('.hizmetler').onclick = e => { const b = e.target.closest('button'); if (!b) return; sec = sunar(p, b.dataset.h); paket = 0; adet = 1; history.replaceState(null, '', `?k=${p.k}&h=${sec.h}`); ciz(); };
  const f = $('#siparis');
  f.addEventListener('change', e => { if (e.target.name === 'paket') { paket = +e.target.value; toplam(); } });
  f.addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) { adet += +b.dataset.n; toplam(); } });
  f.addEventListener('submit', e => {
    e.preventDefault(); const x = paketler()[paket], t = x.fiyat * adet, z = f.zaman.value;
    yaz('siparis', [{ id: Date.now(), k: p.k, h: sec.h, ne: x.a, adet, zaman: z, tutar: t }, ...oku('siparis', [])]); cerceve();
    f.innerHTML = `<span class="tamam">${I.tik}</span><h2 tabindex="-1">Siparişin oluştu</h2><p>${esc(p.ad)} ile ${HIZMET[sec.h].ad}, ${x.a}${adet > 1 ? ` (${adet} adet)` : ''}. Zaman: ${z}.</p><p class="top"><span>Toplam</span><b>${tl(t)}</b></p><p class="not">Gerçek sitede ödeme bu adımda alınır, ${esc(p.ad)} onaylayınca sesli oda açılır.</p><a class="btn buyuk" href="siparisler.html">Siparişlerime git</a><a class="btn buyuk sade" href="mesajlar.html?k=${p.k}">Mesaj at</a>`;
    $('h2', f).focus({ preventScroll: true });
  });
  const tb = $('#takip'), tc = () => { tb.textContent = takip() ? 'Takiptesin' : 'Takip et'; tb.setAttribute('aria-pressed', takip()); };
  tb.onclick = () => { const l = oku('takip', []); yaz('takip', takip() ? l.filter(x => x !== p.k) : [...l, p.k]); tc(); }; tc(); ciz();
}

/* ---------- Mesajlar ---------- */
function mesaj() {
  const s = $('#icerik'), m = oku('mesaj', {}); let k = kisi(parametre.get('k')) ? parametre.get('k') : '';
  if (k && !m[k]) m[k] = [];
  const YANIT = ['Selam! Müsaitim, hangi modda girelim?', 'Olur, bana uyar. Siparişi oluşturunca odayı açıyorum.', 'Tamamdır, birazdan hazırım.'];
  function ciz() {
    const l = Object.keys(m).filter(kisi);
    if (!l.length) { s.innerHTML = '<div class="yok"><h1>Mesajlar</h1><p>Henüz kimseye yazmadın. Bir oyuncunun profilinden “Mesaj at”a basınca konuşma burada açılır.</p><a class="btn" href="hizmet.html">Oyunculara bak</a></div>'; return; }
    const p = kisi(k);
    s.innerHTML = `<h1 class="sayfab">Mesajlar</h1><div class="mesajlar${p ? ' acik' : ''}"><ul class="kisiler">${l.map(x => `<li><button type="button" data-k="${x}"${x === k ? ' aria-current="true"' : ''}>${avatar(kisi(x), 'kucuk')}<span><b>${esc(kisi(x).ad)}</b><small>${esc(m[x].at(-1)?.t || 'Yeni konuşma')}</small></span></button></li>`).join('')}</ul>${p ? `<div class="oda"><header><button type="button" class="yuv geri" aria-label="Konuşmalara dön">${I.sol}</button>${avatar(p, 'kucuk')}<a href="profil.html?k=${k}"><b>${esc(p.ad)}</b></a><a class="btn" href="profil.html?k=${k}">Sipariş ver</a></header><div class="akis" role="log">${m[k].map(x => `<p class="${x.b ? 'ben' : ''}">${esc(x.t)}</p>`).join('') || `<p class="ipucu">${esc(p.ad)} genelde ${p.dk} dakikada yanıt verir. Yanıtlar bu prototipte otomatiktir.</p>`}</div><form><input name="t" aria-label="Mesaj" placeholder="Mesaj yaz" maxlength="300" autocomplete="off" required><button class="btn" aria-label="Gönder">${I.gonder}</button></form></div>` : '<div class="oda bosoda"><p>Soldan bir konuşma seç.</p></div>'}</div>`;
    const a = $('.akis'); if (a) a.scrollTop = a.scrollHeight;
  }
  s.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { k = b.dataset.k; ciz(); } if (e.target.closest('.geri')) { k = ''; ciz(); } });
  s.addEventListener('submit', e => {
    e.preventDefault(); const t = e.target.t.value.trim(), kime = k; if (!t) return;
    m[kime].push({ b: 1, t }); yaz('mesaj', m); ciz(); $('.oda input').focus();
    setTimeout(() => { m[kime].push({ t: YANIT[Math.min(YANIT.length - 1, m[kime].filter(x => !x.b).length)] }); yaz('mesaj', m); const y = $('.oda input'), v = y?.value || '', od = document.activeElement === y; ciz(); const yy = $('.oda input'); if (yy) { yy.value = v; if (od) yy.focus(); } }, 1400);
  });
  ciz();
}

/* ---------- Siparişler ---------- */
function siparis() {
  const s = $('#icerik'), l = oku('siparis', []);
  s.innerHTML = `<h1 class="sayfab">Siparişler</h1>${l.length ? `<ul class="siparisler">${l.filter(x => kisi(x.k)).map(x => { const p = kisi(x.k); return `<li>${avatar(p)}<div><h2><a href="profil.html?k=${p.k}&h=${x.h}">${esc(p.ad)}</a></h2><p>${HIZMET[x.h].ad}, ${esc(x.ne)}${x.adet > 1 ? ` (${x.adet} adet)` : ''}</p><p>${esc(x.zaman)}</p></div><span class="rozet">Onay bekliyor</span><b>${tl(x.tutar)}</b><button type="button" class="btn sade" data-sil="${x.id}">İptal et</button></li>`; }).join('')}</ul>` : '<div class="yok"><p>Henüz siparişin yok. Oyununu seç, bir oyuncu bul.</p><a class="btn" href="hizmet.html">Oyunculara bak</a></div>'}`;
  s.onclick = e => { const b = e.target.closest('[data-sil]'); if (b) { yaz('siparis', oku('siparis', []).filter(x => x.id !== +b.dataset.sil)); cerceve(); siparis(); } };
}

/* ---------- Dosty ol ---------- */
function ol() {
  const f = $('#basvuru');
  $('#secoyun').innerHTML = Object.entries(HIZMET).map(([k, h], i) => `<label class="sec"><input type="checkbox" name="h" value="${k}"${i ? '' : ' checked'}><span>${h.ad}</span></label>`).join('');
  const hes = () => { $('#sy').textContent = f.saat.value + ' saat'; $('#uy').textContent = tl(+f.ucret.value); $('#kz').textContent = tl(f.saat.value * f.ucret.value * 4); };
  f.addEventListener('input', hes); hes();
  f.addEventListener('submit', e => {
    e.preventDefault(); const h = $('#hata'), ad = f.ad.value.trim();
    h.textContent = ad.length < 2 ? 'En az 2 harfli bir kullanıcı adı yaz.' : !f.querySelector('[name=h]:checked') ? 'En az bir oyun ya da hizmet seç.' : '';
    if (h.textContent) return;
    f.innerHTML = `<span class="tamam">${I.tik}</span><h2 tabindex="-1">Başvurun hazır, ${esc(ad)}</h2><p>Gerçek sitede sıradaki adım kimlik ve ses doğrulaması olur. Bu prototipte bilgilerin hiçbir yere gönderilmedi.</p><a class="btn buyuk" href="index.html">Ana sayfaya dön</a>`; $('h2', f).focus();
  });
}
function giris() { $('#ornek').onclick = () => { yaz('uye', true); location.href = 'index.html'; }; }

cerceve();
({ ana, hizmet, profil, mesaj, siparis, ol, giris })[document.body.dataset.sayfa]();
