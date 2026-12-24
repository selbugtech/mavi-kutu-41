'use strict';
const $ = (s, k = document) => k.querySelector(s);
const $$ = (s, k = document) => [...k.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const no = n => String(n).padStart(3, '0');
const tl = n => n.toLocaleString('tr-TR') + ' ₺';
const puanYaz = n => n.toFixed(1).replace('.', ',');
const kisaAd = o => OYUNLAR[o].kisa || OYUNLAR[o].ad;
const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
const bekle = ms => new Promise(r => setTimeout(r, azHareket ? 0 : ms));
const depo = {
  al() { try { return JSON.parse(localStorage.getItem('deste-seans')) || []; } catch { return []; } },
  yaz(v) { try { localStorage.setItem('deste-seans', JSON.stringify(v)); } catch { /* gizli sekme */ } }
};
const IKON = {
  yildiz: '<svg viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="m10 1.8 2.5 5.3 5.8.7-4.3 4 1.2 5.7L10 14.6l-5.2 2.9L6 11.8l-4.3-4 5.8-.7z"/></svg>',
  ses: '<svg viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M3 7.5h3L10.500 3.500v13L6 12.500H3z"/><path fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" d="M13.500 7.200a4 4 0 0 1 0 5.600M15.800 4.800a7.400 7.400 0 0 1 0 10.400"/></svg>',
  ok: '<svg viewBox="0 0 20 20" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" d="M4 10h12M11 5l5 5-5 5"/></svg>'
};

/* ---------- Kart resmi ---------- */
let sira = 0;
function koyult(hex, k) {
  const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  return '#' + v.map(c => Math.max(0, Math.min(255, Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k))).toString(16).padStart(2, '0')).join('');
}
const DESEN = {
  capraz: '<path d="M-10 30 30-10M10 50 50 10" stroke-width="9"/>',
  elmas: '<path d="M20 5 35 20 20 35 5 20z" stroke-width="4"/>',
  nisan: '<circle cx="20" cy="20" r="9" stroke-width="3"/><path d="M20 4v9M20 27v9M4 20h9M27 20h9" stroke-width="3"/>',
  damla: '<path d="M7 20a13 11 0 0 1 26 0zM7 20l13 14 13-14" stroke-width="3" stroke-linejoin="round"/>',
  kare: '<path d="M0 0h20v20H0zM20 20h20v20H20z" stroke="none" fill="currentColor"/>',
  saha: '<path d="M0 0h20v40H0z" stroke="none" fill="currentColor"/>',
  serit: '<path d="M0 12h26M14 32h26" stroke-width="7"/>',
  dalga: '<path d="M0 14q10-12 20 0t20 0M0 34q10-12 20 0t20 0" stroke-width="5"/>'
};
const TENLER = [['#ffdcc2', '#f0b896'], ['#f5c39c', '#dd9d72'], ['#d99a6c', '#b97849'], ['#a86a43', '#834c2c']];
function portre(g, oyun) {
  const id = 'p' + (++sira), o = OYUNLAR[oyun];
  const [ten, golge] = TENLER[g.ten], s = g.renk, sk = koyult(s, -.28), sa = koyult(s, .2), u = g.ust, uk = koyult(u, -.2);
  const ink = '#1b1430';
  const arka = {
    uzun: `<path fill="${sk}" d="M84 150Q66 56 150 50q84 6 66 100 2 70 22 122-42 26-88 18-46 8-88-18 20-52 22-122z"/>`,
    kahkul: `<path fill="${sk}" d="M82 140Q72 52 150 50t68 90l8 82q-30 22-76 22t-76-22z"/>`,
    kuyruk: `<path fill="${sk}" d="M196 78q66-22 70 48 2 58-26 96-4-40-26-66-26-32-18-78z"/>`,
    topuz: `<circle fill="${sk}" cx="150" cy="42" r="31"/><path fill="${sa}" d="M128 36q18-20 40-8-20 0-40 8z"/>`,
    kivircik: `<g fill="${sk}"><circle cx="96" cy="112" r="30"/><circle cx="204" cy="112" r="30"/><circle cx="90" cy="148" r="22"/><circle cx="210" cy="148" r="22"/></g>`,
    ortu: `<path fill="${sk}" d="M78 150Q74 52 150 50t72 100l18 122q-90 40-180 0z"/>`
  }[g.sac] || '';
  const on = {
    kisa: `<path fill="${s}" d="M92 146Q74 52 152 52q74 0 57 94l-9-6q1-26-13-40-40 6-66-6-18 14-19 46z"/><path fill="${sa}" d="M118 74q28-20 62-6-32-2-62 6z"/>`,
    yan: `<path fill="${s}" d="M91 148Q74 64 132 52q82-22 82 58 0 20-6 38l-8-8q0-22-10-34-46 2-74-22-20 22-25 64z"/><path fill="${sa}" d="M134 70q32-14 58 14-30-14-58-14z"/>`,
    kivircik: `<g fill="${s}"><circle cx="108" cy="92" r="24"/><circle cx="134" cy="72" r="27"/><circle cx="168" cy="72" r="27"/><circle cx="194" cy="92" r="24"/><circle cx="150" cy="92" r="20"/><circle cx="98" cy="116" r="14"/><circle cx="204" cy="116" r="14"/></g><g fill="${sa}"><circle cx="130" cy="64" r="8"/><circle cx="170" cy="62" r="9"/><circle cx="104" cy="88" r="6"/></g>`,
    kahkul: `<path fill="${s}" d="M86 172Q70 54 150 52t64 120l-14-4q2-26-4-42H104q-6 16-4 42z"/><path fill="${s}" d="M100 118q50 24 100 0l2 16q-14 4-24 2l-4-6-6 8q-18 2-36 0l-6-8-4 6q-12 2-24-2z"/><path fill="${sa}" d="M112 82q36-24 76 0-38-10-76 0z"/>`,
    uzun: `<path fill="${s}" d="M88 188Q68 56 146 52q86 0 66 136l-13-14q4-46-12-66-30-4-44-28-10 28-34 40-10 20-8 52z"/><path fill="${sa}" d="M152 68q36 4 44 36-16-24-44-36z"/>`,
    kuyruk: `<path fill="${s}" d="M92 144Q76 54 150 52t59 92l-9-12q-14-32-50-36-38 4-50 36z"/><path fill="${sa}" d="M116 82q32-24 68 0-34-8-68 0z"/>`,
    topuz: `<path fill="${s}" d="M92 150Q76 58 150 56t59 94l-9-14q-6-26-32-36-6 14-18 0-34 6-49 36z"/><path fill="${sa}" d="M116 84q32-22 68 0-34-6-68 0z"/>`,
    bere: `<path fill="${s}" d="M93 146q-3-16 1-34h112q4 18 1 34l-8-14H101z"/><path fill="${g.bereRenk}" d="M88 112Q82 42 150 40t62 72z"/><path fill="${koyult(g.bereRenk || '#c9301f', -.22)}" d="M84 98h132q6 0 6 7v13q0 7-6 7H84q-6 0-6-7v-13q0-7 6-7z"/><circle fill="${koyult(g.bereRenk || '#c9301f', .25)}" cx="150" cy="36" r="14"/>`,
    sapka: `<path fill="${s}" d="M93 150q-4-20 1-38h112q5 18 1 38l-8-18H101z"/><path fill="${g.bereRenk}" d="M90 112Q86 46 152 46t58 66z"/><path fill="${koyult(g.bereRenk || '#14259a', -.3)}" d="M84 112q66-26 158 4 8 6-2 10-86-14-152 0-8-6-4-14z"/>`,
    ortu: `<path fill="${s}" fill-rule="evenodd" d="M80 158Q72 50 150 48t70 110q-4 56-34 86l24 28q-60 34-120 0l24-28q-30-30-34-86zm24-8q2 66 46 76 44-10 46-76-4-52-46-54-42 2-46 54z"/><path fill="${sa}" d="M108 84q38-34 82-2-42-14-82 2z"/><path fill="${sk}" d="M116 246q36 14 70-2l-14 22q-26 6-42 0z"/>`
  }[g.sac];
  const agiz = {
    gulus: `<path fill="#8c2435" d="M131 194q19 7 38 0-3 21-19 21t-19-21z"/><path fill="#fff" d="M134 195q16 6 32 0l-2 6q-14 4-28 0z"/>`,
    yan: `<path fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round" d="M136 202q17 6 31-6"/>`,
    duz: `<path fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round" d="M138 202h24"/>`
  }[g.agiz];
  const goz = x => `<path fill="#fff" d="M${x - 14} 156q14-17 28 0-3 13-14 13t-14-13z"/><ellipse fill="${ink}" cx="${x + 1}" cy="157" rx="7" ry="9"/><circle fill="#fff" cx="${x + 4}" cy="153" r="2.600"/><path fill="none" stroke="${ink}" stroke-width="4.500" stroke-linecap="round" d="M${x - 15} 155q15-18 30 0"/>`;
  const kas = g.sac === 'ortu' ? '#3b2320' : sk;
  return `<svg class="portre" viewBox="0 0 300 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><pattern id="${id}" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)"><g fill="none" stroke="currentColor">${DESEN[o.desen]}</g></pattern><clipPath id="${id}y"><path d="M96 130Q96 76 150 76t54 54l-1 36q-6 46-53 62-47-16-53-62z"/></clipPath></defs>
<rect width="300" height="340" fill="${o.renk}"/><rect width="300" height="340" fill="url(#${id})" color="${o.koyu}" opacity=".42"/>
<circle cx="150" cy="168" r="122" fill="${koyult(o.renk, .45)}"/>
${arka}
<path fill="${uk}" d="M78 268q14-40 72-40t72 40l-18 34H96z"/>
<path fill="${golge}" d="M126 202h48v52q-24 26-48 0z"/>
<path fill="${u}" d="M14 346q2-72 82-86l30-10q24 34 48 0l30 10q80 14 82 86z"/>
<path fill="${uk}" d="M204 260q80 14 82 86h-46q0-54-36-86z"/>
<path fill="none" stroke="${koyult(u, u === '#ffffff' ? -.25 : .55)}" stroke-width="5" stroke-linecap="round" d="M128 268v38M172 268v32"/>
<g fill="${golge}"><ellipse cx="94" cy="160" rx="12" ry="17"/><ellipse cx="206" cy="160" rx="12" ry="17"/></g>
<g clip-path="url(#${id}y)"><rect x="80" y="60" width="140" height="180" fill="${ten}"/><path fill="${golge}" opacity=".55" d="M176 60h50v180h-76q44-40 34-100z"/>${g.sakal ? `<path fill="${sk}" opacity=".9" d="M90 168q12 12 22 14 38-10 76 0 12-2 22-14v70H90zm42 28q18 24 36 0-18-6-36 0z"/>` : `<g fill="#ff5a45" opacity=".28"><ellipse cx="115" cy="182" rx="12" ry="7"/><ellipse cx="185" cy="182" rx="12" ry="7"/></g>`}</g>
${goz(126)}${goz(174)}
<path fill="none" stroke="${kas}" stroke-width="6" stroke-linecap="round" d="M111 ${g.agiz === 'duz' ? 135 : 133}q14-8 27 ${g.agiz === 'duz' ? 3 : 0}M162 ${g.agiz === 'duz' ? 138 : 131}q14-8 27 ${g.agiz === 'duz' ? -3 : 1}"/>
<path fill="none" stroke="${golge}" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round" d="m151 166-5 17q4 4 9 1"/>
${agiz}${on}
${g.gozluk ? `<g fill="#fff" fill-opacity=".2" stroke="${ink}" stroke-width="5"><rect x="104" y="140" width="42" height="35" rx="15"/><rect x="156" y="140" width="42" height="35" rx="15"/><path fill="none" d="M146 154q5-4 10 0"/></g>` : ''}
${g.kulaklik ? `<path fill="none" stroke="${koyult(g.kulaklik, -.25)}" stroke-width="13" d="M86 152Q78 42 150 42t64 110"/><path fill="none" stroke="${g.kulaklik}" stroke-width="6" d="M84 150Q76 40 150 40t66 110"/><rect x="72" y="136" width="25" height="50" rx="12" fill="${g.kulaklik}"/><rect x="203" y="136" width="25" height="50" rx="12" fill="${koyult(g.kulaklik, -.18)}"/><path fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round" d="M84 186q4 28 38 29"/><rect x="117" y="209" width="17" height="11" rx="5.500" fill="${ink}"/>` : ''}
</svg>`;
}

/* ---------- Kart ---------- */
function yuz(p, istenen) {
  const o = OYUNLAR[p.oyun];
  return `<span class="on${p.bos ? ' folyo' : ''}" style="--g:${o.renk};--gk:${o.koyu}">
<span class="resim">${portre(p.g, p.oyun)}<span class="no">${no(p.no)}</span>${p.puan ? `<span class="puan">${IKON.yildiz}${puanYaz(p.puan)}</span>` : ''}</span>
<span class="ad">${esc(p.ad)}</span><span class="rutbe">${istenen && istenen !== p.oyun ? 'Bunu da oynar: ' + esc(kisaAd(istenen)) : esc(kisaAd(p.oyun)) + ', ' + esc(p.rutbe)}</span>
<span class="alt"><b>${tl(p.fiyat)}<small>/saat</small></b><span class="hal">${p.bos ? 'Şu an boşta' : 'Seansta'}</span></span></span>`;
}
const LOGO = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="9" width="24" height="33" rx="5" fill="#ff5a45" transform="rotate(-14 19 25)"/><rect x="17" y="7" width="24" height="33" rx="5" fill="#ffd82e" transform="rotate(8 29 23)"/><path fill="#14259a" d="M26 15q12 1 10.500 10T23.500 33.500zm3.500 4.500-1.400 9.500q4.200-.8 5-5t-3.600-4.500z"/></svg>';
const SIRT = `<span class="sirt">${LOGO}</span>`;
const kart = (p, istenen) => `<a class="kart" href="oyuncu.html?no=${p.no}" aria-label="${esc(p.ad)}, ${esc(kisaAd(p.oyun))}, saati ${tl(p.fiyat)}, ${p.bos ? 'şu an boşta' : 'seansta'}"><span class="ic">${yuz(p, istenen)}${SIRT}</span></a>`;

/* Folyo ışığı imleci izler */
document.addEventListener('pointermove', e => {
  const k = e.target.closest && e.target.closest('.kart');
  if (!k || azHareket) return;
  const r = k.getBoundingClientRect();
  k.style.setProperty('--fx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
  k.style.setProperty('--fy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
});

/* ---------- Ortak çerçeve ---------- */
function cerceve() {
  const s = document.body.dataset.sayfa, a = (y, m, k) => `<a href="${y}"${s === k ? ' aria-current="page"' : ''}>${m}</a>`;
  const n = depo.al().length;
  $('#ust').innerHTML = `<a class="logo" href="index.html">${LOGO}Deste</a><nav aria-label="Ana menü">${a('oyuncular.html', 'Oyuncular', 'liste')}${a('seanslar.html', 'Seanslarım' + (n ? ` (${n})` : ''), 'seans')}${a('kartini-yap.html', 'Kartını yap', 'yap')}</nav>`;
  $('#altlik').innerHTML = `<div class="kap"><a class="logo" href="index.html">${LOGO}Deste</a><p>Bu bir prototip. Oyuncular, fiyatlar ve yorumlar örnektir; hesap açılmaz, ödeme alınmaz. 18 yaş ve üzeri için tasarlandı.</p><nav aria-label="Alt menü">${a('oyuncular.html', 'Oyuncular', '')}${a('kartini-yap.html', 'Kartını yap', '')}${a('seanslar.html', 'Seanslarım', '')}</nav></div>`;
}
const secenekler = (ilk) => `<option value="">${ilk}</option>` + Object.entries(OYUNLAR).map(([k, o]) => `<option value="${k}">${o.ad}</option>`).join('');

/* ---------- Ana sayfa ---------- */
function anaSayfa() {
  const f = $('#cek'), sahne = $('#sahne'), durum = $('#durum'), dugme = $('button', f);
  f.oyun.innerHTML = secenekler('Fark etmez');
  const bosta = OYUNCULAR.filter(p => p.bos);
  durum.textContent = `Destede ${OYUNCULAR.length} örnek kart var, ${bosta.length} tanesi şu an boşta.`;
  const yelpaze = [58, 12, 36, 41, 7, 23, 14, 28, 80].map(n => OYUNCULAR.find(p => p.no === n));
  let acik = false, odak = 1, mesgul = false;
  const boy = () => ({ w: sahne.clientWidth, k: parseFloat(getComputedStyle(sahne).getPropertyValue('--kw')) });
  function yay() {
    const { w, k } = boy(), ks = $$('.kart', sahne), dar = w < 720;
    ks.forEach((el, i) => {
      const t = i - (ks.length - 1) / 2;
      let x, y, r, z, olcek = 1;
      if (acik) { const d = i - odak; x = dar ? d * k * .82 : (i - 1) * (k + 34); y = dar ? Math.abs(d) * 26 : 6; r = dar ? d * 7 : (i - 1) * 2; z = 9 - Math.abs(d); olcek = dar && d ? .86 : 1; }
      else { x = t * Math.min(k * .74, Math.max(w / 8.4, 92)); y = t * t * (dar ? 11 : 7); r = t * (dar ? 5 : 3.6); z = 10 + i; }
      el.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${olcek})`; el.style.zIndex = z;
    });
  }
  function ser(l, o) { sahne.innerHTML = l.map(p => kart(p, o)).join(''); }
  ser(yelpaze); yay(); addEventListener('resize', yay);
  sahne.addEventListener('click', e => {
    if (!acik || sahne.clientWidth >= 720) return;
    const i = $$('.kart', sahne).indexOf(e.target.closest('.kart'));
    if (i >= 0 && i !== odak) { e.preventDefault(); odak = i; yay(); }
  });
  f.addEventListener('submit', async e => {
    e.preventDefault(); if (mesgul) return; mesgul = true; dugme.disabled = true;
    durum.textContent = 'Deste karılıyor…';
    const { oyun, tarz, butce } = Object.fromEntries(new FormData(f)), sinir = +butce || Infinity;
    const onceki = acik ? $$('.kart', sahne).map(x => +new URL(x.href).searchParams.get('no')) : [];
    const puanla = p => (oyun ? (p.oyun === oyun ? 6 : p.diger.includes(oyun) ? 4 : 0) : 2) + (tarz && p.tarz === tarz ? 2 : 0) + (p.bos ? 1.5 : 0) + Math.random() - (onceki.includes(p.no) ? 1.2 : 0);
    const uygun = OYUNCULAR.filter(p => p.fiyat <= sinir && (!oyun || p.oyun === oyun || p.diger.includes(oyun)));
    const cikan = uygun.map(p => [puanla(p), p]).sort((a, b) => b[0] - a[0]).slice(0, 3).map(x => x[1]);
    if (!cikan.length) {
      durum.textContent = `${OYUNLAR[oyun].ad} için ${tl(sinir)} altında kart yok. Bütçeyi artır ya da oyunu değiştir.`;
      mesgul = false; dugme.disabled = false; return;
    }
    if (sahne.clientWidth < 720) durum.scrollIntoView({ behavior: azHareket ? 'auto' : 'smooth', block: 'start' });
    sahne.classList.add('kapali');
    $$('.kart', sahne).forEach((k, i) => { k.style.transform = `translate(${i * 1.5}px,${i * -1.5 + 20}px) rotate(${(i % 3 - 1) * 2}deg)`; });
    await bekle(620);
    sahne.classList.add('karma'); await bekle(520); sahne.classList.remove('karma');
    ser(cikan, oyun); acik = true; odak = cikan.length > 1 ? 1 : 0;
    $$('.kart', sahne).forEach(k => { k.style.transform = 'translate(0,20px)'; });
    void sahne.offsetWidth; yay();
    if (cikan.length < 3 && sahne.clientWidth >= 720) $$('.kart', sahne).forEach((k, i) => { k.style.transform = `translate(${(i - (cikan.length - 1) / 2) * (boy().k + 34)}px,6px)`; });
    await bekle(380);
    for (const k of $$('.kart', sahne)) { k.classList.add('ac'); await bekle(170); }
    sahne.classList.remove('kapali');
    const tam = cikan.filter(p => p.bos).length;
    durum.innerHTML = `${cikan.length} kart çıktı, ${tam ? tam + ' tanesi hemen oynayabilir' : 'hepsi şu an seansta, ileri saat seçebilirsin'}. <a href="oyuncular.html${oyun ? '?oyun=' + oyun : ''}">Hepsini gör</a>`;
    dugme.textContent = 'Yeniden çek'; dugme.disabled = false; mesgul = false;
  });
  $('#paketler').innerHTML = Object.entries(OYUNLAR).map(([k, o]) => {
    const l = OYUNCULAR.filter(p => p.oyun === k || p.diger.includes(k)), p = l.find(x => x.oyun === k);
    return `<li><a class="paket" href="oyuncular.html?oyun=${k}" style="--g:${o.renk};--gk:${o.koyu}"><span class="cizim">${portre(p.g, k)}</span><strong>${o.ad}</strong><span>${l.length} kart, en ucuzu ${tl(Math.min(...l.map(x => x.fiyat)))}</span></a></li>`;
  }).join('');
  const ornek = OYUNCULAR.find(p => p.no === 41);
  $('#ornek').innerHTML = kart(ornek);
  const yk = OYUNCULAR.find(p => p.no === 28);
  $('#yapkart').innerHTML = [OYUNCULAR.find(p => p.no === 69), yk].map(p => kart(p)).join('');
}

/* ---------- Oyuncu listesi ---------- */
function listeSayfasi() {
  const f = $('#suz'), q = new URLSearchParams(location.search);
  f.oyun.innerHTML = secenekler('Bütün oyunlar');
  for (const k of ['oyun', 'tarz', 'butce', 'sirala', 'ara']) if (q.get(k)) f[k].value = q.get(k);
  f.bos.checked = q.get('bos') === '1';
  const sade = s => s.toLocaleLowerCase('tr-TR');
  function ciz() {
    const v = Object.fromEntries(new FormData(f)), a = sade(v.ara.trim());
    let l = OYUNCULAR.filter(p => (!v.oyun || p.oyun === v.oyun || p.diger.includes(v.oyun)) && (!v.tarz || p.tarz === v.tarz) && (!v.butce || p.fiyat <= +v.butce) && (!f.bos.checked || p.bos)
      && (!a || sade(p.ad).includes(a) || no(p.no).includes(a.replace('#', '')) || sade(p.rutbe).includes(a)));
    l.sort({ ucuz: (x, y) => x.fiyat - y.fiyat, puan: (x, y) => y.puan - x.puan }[v.sirala] || ((x, y) => y.bos - x.bos || y.puan - x.puan));
    $('#sayi').textContent = l.length ? `${l.length} kart` : '';
    $('#izgara').innerHTML = l.length ? l.map(p => `<li>${kart(p, v.oyun)}</li>`).join('') : '<li class="yok"><h2>Bu filtreyle kart çıkmadı</h2><p>Bütçeyi yükselt ya da “Sadece boşta olanlar”ı kapat.</p><button type="button" class="dugme" id="temizle">Filtreleri temizle</button></li>';
    const u = new URLSearchParams(); for (const [k, d] of Object.entries(v)) if (d) u.set(k, k === 'bos' ? '1' : d);
    history.replaceState(null, '', u.size ? '?' + u : location.pathname);
  }
  f.addEventListener('input', ciz); f.addEventListener('submit', e => e.preventDefault());
  $('#izgara').addEventListener('click', e => { if (e.target.id === 'temizle') { f.reset(); for (const s of $$('select', f)) s.value = ''; f.ara.value = ''; f.bos.checked = false; ciz(); f.ara.focus(); } });
  ciz();
}

/* ---------- Oyuncu sayfası ---------- */
function oyuncuSayfasi() {
  const p = OYUNCULAR.find(x => x.no === +new URLSearchParams(location.search).get('no'));
  const k = $('#oyuncu');
  if (!p) { k.innerHTML = '<div class="bosluk"><h1>Bu numarada kart yok</h1><p>Kart desteden çıkmış olabilir.</p><a class="dugme" href="oyuncular.html">Oyunculara dön</a></div>'; return; }
  document.title = p.ad + ' | Deste';
  const simdi = new Date(), saatler = [];
  if (p.bos) saatler.push('Şimdi');
  const bas = { 'Gündüz': [12, 14, 16], 'Akşam': [19, 20, 22], 'Gece': [21, 22, 23] }[p.saat];
  for (const [g, d] of [['Bugün', 0], ['Yarın', 1]]) for (const s of bas) if (d || s > simdi.getHours()) saatler.push(`${g} ${s}.00`);
  const yorum = [0, 1, 2].map(i => YORUMLAR[(p.no + i * 2) % YORUMLAR.length]).filter((y, i, a) => a.indexOf(y) === i);
  k.innerHTML = `<div class="pkart">${kart(p)}<button type="button" class="dugme acikd" id="ses">${IKON.ses}<span>Sesini dinle</span></button></div>
<div class="bilgi"><h1>${esc(p.ad)}</h1><p class="soz">“${esc(p.soz)}”</p>
<dl><div><dt>Ana oyunu</dt><dd>${OYUNLAR[p.oyun].ad}, ${esc(p.rutbe)}</dd></div><div><dt>Bunlara da girer</dt><dd>${p.diger.map(x => OYUNLAR[x].ad).join(', ')}</dd></div><div><dt>Havası</dt><dd>${TARZLAR[p.tarz]}</dd></div><div><dt>Genelde</dt><dd>${p.saat} açık</dd></div></dl>
<h2>Oynayanlar ne demiş</h2><ul class="yorumlar">${yorum.map(y => `<li><p>${y[1]}</p><span>${y[0]}, örnek yorum</span></li>`).join('')}</ul></div>
<form id="ayarla" class="fis"><h2>Seans ayarla</h2>
<fieldset><legend>Ne oynayacaksınız?</legend><div class="cipler">${[p.oyun, ...p.diger].map((x, i) => `<label><input type="radio" name="oyun" value="${x}"${i ? '' : ' checked'}><span>${kisaAd(x)}</span></label>`).join('')}</div></fieldset>
<fieldset><legend>Ne zaman?</legend><div class="cipler">${saatler.map((x, i) => `<label><input type="radio" name="saat" value="${x}"${i ? '' : ' checked'}><span>${x}</span></label>`).join('')}</div></fieldset>
<fieldset><legend>Kaç saat?</legend><div class="sayac"><button type="button" data-d="-1" aria-label="Bir saat azalt">−</button><output id="sure">1 saat</output><button type="button" data-d="1" aria-label="Bir saat artır">+</button></div></fieldset>
<label class="alan">Not (isteğe bağlı)<textarea name="not" rows="2" maxlength="160" placeholder="Mesela: iki kişiyiz, biri yeni başladı"></textarea></label>
<p class="toplam"><span>Toplam</span><b id="toplam"></b></p><button class="dugme genis">Seansı iste</button><p class="ince">Prototip: ödeme alınmaz, kimseye istek gitmez.</p></form>`;
  const f = $('#ayarla'); let sure = 1;
  const guncel = () => { $('#sure').textContent = sure + ' saat'; $('#toplam').textContent = tl(sure * p.fiyat); $$('[data-d]', f).forEach(b => { b.disabled = +b.dataset.d < 0 ? sure <= 1 : sure >= 6; }); };
  guncel();
  f.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { sure += +b.dataset.d; guncel(); } });
  f.addEventListener('submit', e => {
    e.preventDefault(); const v = Object.fromEntries(new FormData(f));
    depo.yaz([{ id: Date.now(), no: p.no, oyun: v.oyun, saat: v.saat, sure, tutar: sure * p.fiyat, not: v.not }, ...depo.al()]); cerceve();
    f.innerHTML = `<h2 tabindex="-1">İstek hazır</h2><p>${esc(p.ad)} ile ${OYUNLAR[v.oyun].ad}, ${v.saat.toLocaleLowerCase('tr-TR')}, ${sure} saat.</p><p class="toplam"><span>Toplam</span><b>${tl(sure * p.fiyat)}</b></p><p>Gerçek sitede ${esc(p.ad)} isteği onaylar, sesli oda ikinize de açılır.</p><a class="dugme genis" href="seanslar.html">Seanslarıma git</a>`;
    $('h2', f).focus();
  });
  const ses = $('#ses');
  ses.addEventListener('click', () => {
    const y = $('span', ses);
    if (!('speechSynthesis' in window)) { y.textContent = 'Tarayıcın sesi desteklemiyor'; return; }
    if (speechSynthesis.speaking) { speechSynthesis.cancel(); return; }
    const u = new SpeechSynthesisUtterance(p.soz); u.lang = 'tr-TR'; u.rate = 1.03;
    const tr = speechSynthesis.getVoices().find(v => v.lang.startsWith('tr')); if (tr) u.voice = tr;
    u.onstart = () => { y.textContent = 'Durdur'; }; u.onend = u.onerror = () => { y.textContent = 'Sesini dinle'; };
    speechSynthesis.speak(u);
  });
}

/* ---------- Seanslar ---------- */
function seansSayfasi() {
  const k = $('#seanslar');
  (function ciz() {
    const l = depo.al();
    k.innerHTML = l.length ? l.map(s => { const p = OYUNCULAR.find(x => x.no === s.no); return p ? `<li>${kart(p)}<div><h2>${esc(p.ad)}</h2><p>${OYUNLAR[s.oyun].ad}, ${esc(s.saat)}, ${s.sure} saat</p>${s.not ? `<p class="ince">Notun: ${esc(s.not)}</p>` : ''}<p class="bekler">Onay bekliyor</p></div><div class="sag"><b>${tl(s.tutar)}</b><button type="button" class="dugme acikd" data-sil="${s.id}">İptal et</button></div></li>` : ''; }).join('')
      : '<li class="yok"><h2>Henüz seansın yok</h2><p>Bir kart çek, saatini seç, burada görünsün.</p><a class="dugme" href="index.html">Kart çek</a></li>';
    k.onclick = e => { const b = e.target.closest('[data-sil]'); if (b) { depo.yaz(depo.al().filter(s => s.id !== +b.dataset.sil)); cerceve(); ciz(); } };
  })();
}

/* ---------- Kartını yap ---------- */
function yapSayfasi() {
  const f = $('#yap');
  const SAC = { kisa: 'Kısa', yan: 'Yana taralı', kivircik: 'Kıvırcık', kahkul: 'Kâhküllü', uzun: 'Uzun', kuyruk: 'At kuyruğu', topuz: 'Topuz', ortu: 'Başörtüsü', bere: 'Bere', sapka: 'Şapka' };
  f.oyun.innerHTML = Object.entries(OYUNLAR).map(([k, o]) => `<option value="${k}">${o.ad}</option>`).join('');
  f.sac.innerHTML = Object.entries(SAC).map(([k, a]) => `<option value="${k}">${a}</option>`).join('');
  const renkler = (ad, l, sec) => l.map(([d, r, a]) => `<label><input type="radio" name="${ad}" value="${d}"${d === sec ? ' checked' : ''}><span style="background:${r}"></span><span class="gizli">${a}</span></label>`).join('');
  $('#ten').innerHTML = renkler('ten', TENLER.map((t, i) => [String(i), t[0], 'Ten rengi ' + (i + 1)]), '1');
  $('#renk').innerHTML = renkler('renk', [['#221a2e', 'Siyah'], ['#5c3a21', 'Kahverengi'], ['#a5502a', 'Kızıl'], ['#d9a94f', 'Sarı'], ['#2f7df6', 'Mavi'], ['#ee4f94', 'Pembe']].map(x => [x[0], ...x]), '#5c3a21');
  $('#ust-renk').innerHTML = renkler('ust', [['#ffd82e', 'Sarı'], ['#ff5a45', 'Mercan'], ['#14259a', 'Lacivert'], ['#38b26b', 'Yeşil'], ['#ffffff', 'Beyaz']].map(x => [x[0], ...x]), '#ffd82e');
  function ciz() {
    const v = Object.fromEntries(new FormData(f));
    const p = { no: 81, ad: v.ad.trim() || 'Takma adın', oyun: v.oyun, rutbe: v.rutbe.trim() || 'rütben', fiyat: Math.max(0, +v.fiyat || 0), bos: true, g: { sac: v.sac, renk: v.renk, ten: +v.ten, ust: v.ust, bereRenk: v.renk, kulaklik: f.kulaklik.checked ? '#ffffff' : null, gozluk: f.gozluk.checked, sakal: f.sakal.checked, agiz: v.agiz } };
    if (v.sac === 'bere' || v.sac === 'sapka') p.g = { ...p.g, renk: '#3b2320' };
    $('#onizleme').innerHTML = `<div class="kart ac"><span class="ic">${yuz(p)}</span></div>`;
    $('#saatyaz').textContent = v.haftalik + ' saat';
    $('#kazanc').textContent = tl(p.fiyat * +v.haftalik * 4);
  }
  f.addEventListener('input', () => { ciz(); $('#sonuc').textContent = ''; });
  f.addEventListener('submit', e => {
    e.preventDefault(); const h = $('#adhata');
    if (f.ad.value.trim().length < 2) { h.textContent = 'Kartta görünecek en az 2 harfli bir ad yaz.'; f.ad.setAttribute('aria-invalid', 'true'); f.ad.focus(); return; }
    h.textContent = ''; f.ad.removeAttribute('aria-invalid');
    $('#sonuc').textContent = `Kartın hazır, ${f.ad.value.trim()}. Gerçek sitede bu adımda hesabını açıp desteye katılırsın.`;
  });
  ciz();
}

cerceve();
({ ana: anaSayfa, liste: listeSayfasi, oyuncu: oyuncuSayfasi, seans: seansSayfasi, yap: yapSayfasi })[document.body.dataset.sayfa]();
