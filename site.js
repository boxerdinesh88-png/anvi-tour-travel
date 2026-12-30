{
const $ = s => document.querySelector(s);
const page = location.pathname.split('/').pop() || 'index.html';
const params = new URLSearchParams(location.search);
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const rupees = n => '₹' + n.toLocaleString('en-IN');
const nights = p => p.route.reduce((s, r) => s + r[1], 0);
const waLink = text => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const insta = `<a class="insta" target="_blank" rel="noopener" href="https://www.instagram.com/${SITE.instagram}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><path d="M17.2 6.8h.01"/></svg>@${SITE.instagram}</a>`;
const url = p => `package.html?id=${p.id}`;
const img = (key, width, attrs = 'loading="lazy"') => `<img src="${PHOTOS[key].src.replace('1280px-', `${width}px-`)}" alt="${PHOTOS[key].alt}" style="object-position:${PHOTOS[key].pos || '50% 50%'}" ${attrs}>`;
const arch = (key, attrs) => `<span class="arch"><span>${img(key, 500, attrs)}</span></span>`;
const goodIn = (p, m) => p.places.every(k => PLACES[k].months.includes(m));

/* header, footer and WhatsApp button, the same on every page */
const links = [['index.html','Home'],['packages.html','Packages'],['destinations.html','Destinations'],['gallery.html','Gallery'],['about.html','About'],['contact.html','Contact']];
const logo = w => `<a class="logo" href="index.html" aria-label="Anvi Tour & Travel, home"><img src="img/mark.svg" alt=""><img src="img/${w}.png" alt=""></a>`;
document.body.insertAdjacentHTML('afterbegin', `
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><clipPath id="arch" clipPathUnits="objectBoundingBox"><path transform="scale(.0031447 .0022075) translate(-641 -174)" d="M800 174C812 198 832 218 857 229C891 223 918 246 918 280C954 287 967 318 953.500 357V627H646.500V357C633 318 646 287 682 280C682 246 709 223 743 229C768 218 788 198 800 174Z"/></clipPath></svg>
<a class="skip" href="#main">Skip to content</a>
<header>${logo('wordmark')}<button id="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="bars" d="M3 6h18M3 12h18M3 18h18"/><path class="close" d="M5 5l14 14M19 5L5 19"/></svg></button>
<nav id="nav" aria-label="Main">${links.map(([h, t]) => `<a href="${h}"${h === page || (page === 'package.html' && h === 'packages.html') ? ' aria-current="page"' : ''}>${t}</a>`).join('')}<a class="btn" href="contact.html#enquiry">Get a quote</a></nav></header>`);
$('#menu').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
document.body.insertAdjacentHTML('beforeend', `
<footer class="band dark"><div class="cols">
<div>${logo('wordmark-light')}<p>Holiday packages across India, with hotels, cabs and sightseeing arranged for you.</p></div>
<div><h3>Pages</h3><ul>${links.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
<div><h3>North East</h3><ul>${PACKAGES.slice(0, 5).map(p => `<li><a href="${url(p)}">${p.name}</a></li>`).join('')}</ul></div>
<div><h3>Talk to us</h3><p><a href="tel:${SITE.phone.replace(/\s/g, '')}">${SITE.phone}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a></p><p>${insta}</p><p>${SITE.address}<br>${SITE.hours}</p></div>
</div><p class="fine">© ${new Date().getFullYear()} Anvi Tour & Travel. <a href="credits.html">Photo credits</a></p></footer>
<a class="wa" aria-label="Chat with us on WhatsApp" target="_blank" rel="noopener" href="${waLink('Hello Anvi, I would like to plan a trip.')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a>`);

/* package cards */
const card = p => `<article class="card">${img(p.photo, 960)}<span class="days">${nights(p)} nights, ${p.days.length} days</span><div>
<h3><a href="${url(p)}">${p.name}</a></h3><p class="route">${p.route.map(([s, n]) => `${s} ${n}N`).join(' → ')}</p>
<ul>${p.highlights.slice(0, 2).map(h => `<li>${h}</li>`).join('')}</ul>
<p class="price">From <b>${rupees(p.price[0])}</b> per person</p>
<div class="acts"><a class="btn" href="${url(p)}">View details</a><a class="btn line" target="_blank" rel="noopener" href="${waLink(`Hello Anvi, please send details of the ${p.name} package.`)}">WhatsApp</a></div></div></article>`;
for (const el of document.querySelectorAll('[data-cards]')) el.innerHTML = el.dataset.cards.split(' ').map(id => card(PACKAGES.find(p => p.id === id))).join('');
for (const el of document.querySelectorAll('[data-note]')) el.textContent = SITE.priceNote;
for (const el of document.querySelectorAll('[data-photo]')) el.outerHTML = img(el.dataset.photo, 1280);

/* home */
if ($('#arcade')) {
  const keys = ['mountains', 'beaches', 'lakes', 'forts'], width = innerWidth > 900 ? 1920 : 960;
  const slide = k => img(THEMES[k].photo, width, '');
  $('#slides').innerHTML = slide(keys[0]);
  $('#arcade').innerHTML = keys.map(k => `<button type="button" aria-label="Show ${THEMES[k].name}">${arch(THEMES[k].photo, '')}${THEMES[k].name}</button>`).join('');
  const tabs = [...$('#arcade').children];
  let now = 0;
  const show = i => {
    [...$('#slides').children].forEach((s, n) => s.className = n === i ? 'on' : n === now ? 'off' : '');
    now = i;
    tabs.forEach((t, n) => t.setAttribute('aria-pressed', n === i));
    $('#slide-link').href = `packages.html?theme=${keys[i]}`;
    $('#slide-link').textContent = `Explore ${THEMES[keys[i]].name.toLowerCase()}`;
  };
  show(0);
  // the other banner photos load after the page is ready, then the banner starts to change
  addEventListener('load', () => {
    $('#slides').insertAdjacentHTML('beforeend', keys.slice(1).map(slide).join(''));
    show(now);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // keeps sliding on its own, a click only restarts the 5 seconds; it waits while someone is using the keyboard here
    const start = () => setInterval(() => $('.hero :focus-visible') || show((now + 1) % keys.length), 5000);
    let timer = start();
    $('#arcade').addEventListener('click', () => { clearInterval(timer); timer = start(); });
  });
  tabs.forEach((t, i) => t.onclick = () => show(i));
}
if ($('#themes')) $('#themes').innerHTML = Object.entries(THEMES).map(([k, t]) => `<a href="packages.html?theme=${k}">${img(t.photo, 960)}<span><b>${t.name}</b>${t.packages.length} ${t.packages.length === 1 ? 'package' : 'packages'}</span></a>`).join('');
if ($('#places')) $('#places').innerHTML = Object.keys(PLACES).map(k => `<a href="packages.html?place=${k}">${arch(PLACES[k].photo)}${PLACES[k].name}</a>`).join('');

/* search box (home) and filters (packages) share the same fields */
const filters = $('#filters');
if (filters) {
  filters.place.insertAdjacentHTML('beforeend', Object.entries(REGIONS).map(([r, name]) => `<optgroup label="${name}">${Object.entries(PLACES).filter(([, v]) => v.region === r).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('')}</optgroup>`).join(''));
  filters.month.insertAdjacentHTML('beforeend', MONTHS.map((m, i) => `<option value="${i + 1}">${m}</option>`).join(''));
}
if ($('#results')) {
  filters.theme.insertAdjacentHTML('beforeend', Object.entries(THEMES).map(([k, t]) => `<option value="${k}">${t.name}</option>`).join(''));
  for (const [k, v] of params) if (filters.elements[k]) { filters.elements[k].value = v; if (filters.elements[k].selectedIndex < 0) filters.elements[k].selectedIndex = 0; }
  const show = () => {
    const f = Object.fromEntries(new FormData(filters));
    const list = PACKAGES.filter(p => (!f.theme || THEMES[f.theme].packages.includes(p.id)) && (!f.place || p.places.includes(f.place)) && (!f.month || goodIn(p, +f.month)) && (!f.budget || p.price[0] <= +f.budget));
    if (f.sort === 'price') list.sort((a, b) => a.price[0] - b.price[0]);
    if (f.sort === 'days') list.sort((a, b) => nights(a) - nights(b));
    $('#count').textContent = list.length === 1 ? '1 package' : `${list.length} packages`;
    $('#results').innerHTML = list.map(card).join('');
    $('#none').hidden = list.length > 0;
    history.replaceState(null, '', '?' + new URLSearchParams(Object.entries(f).filter(([, v]) => v)));
  };
  filters.onchange = show;
  filters.onsubmit = e => e.preventDefault();
  $('#clear').onclick = () => { filters.reset(); show(); };
  show();
}

/* destinations */
if ($('#dest')) $('#dest').innerHTML = Object.entries(REGIONS).map(([r, name]) => `<section class="band"><h2>${name}</h2><div class="plist">${Object.entries(PLACES).filter(([, v]) => v.region === r).map(([k, v]) => {
  const n = PACKAGES.filter(p => p.places.includes(k)).length;
  return `<div class="place"><a href="packages.html?place=${k}" aria-label="${v.name} packages">${arch(v.photo)}</a><div><h3>${v.name}</h3><p>${v.text}</p>
  <ul class="months" aria-label="Good months: ${v.months.map(m => MONTHS[m - 1]).join(', ')}">${MONTHS.map((m, i) => `<li aria-hidden="true"${v.months.includes(i + 1) ? ' class="on"' : ''}>${m[0]}</li>`).join('')}</ul>
  <a href="packages.html?place=${k}">See ${n} ${n === 1 ? 'package' : 'packages'}</a></div></div>`; }).join('')}</div></section>`).join('');

/* photo wall with a full-size viewer, used by the gallery and every package page */
const photoWall = (el, keys) => {
  if (!$('#box')) document.body.insertAdjacentHTML('beforeend', '<dialog id="box" aria-label="Photo viewer"><div id="box-img"></div><p id="box-name" aria-live="polite"></p><button type="button" id="prev" aria-label="Previous photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" id="next" aria-label="Next photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button><form method="dialog"><button aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></form></dialog>');
  const box = $('#box');
  let at = 0;
  const open = i => {
    at = (i + keys.length) % keys.length;
    $('#box-img').innerHTML = img(keys[at], 1280, '');
    $('#box-name').textContent = `${PHOTOS[keys[at]].alt}  ·  ${at + 1} / ${keys.length}`;
    if (!box.open) box.showModal();
  };
  el.dataset.n = Math.min(keys.length, 5);
  el.innerHTML = keys.map((p, i) => `<button type="button" data-i="${i}">${img(p, 960)}<span>${PHOTOS[p].alt}</span></button>`).join('');
  el.onclick = e => { const b = e.target.closest('button'); if (b) open(+b.dataset.i); };
  $('#prev').onclick = () => open(at - 1);
  $('#next').onclick = () => open(at + 1);
  box.onkeydown = e => { if (e.key === 'ArrowLeft') open(at - 1); if (e.key === 'ArrowRight') open(at + 1); };
  box.onclick = e => { if (e.target === box) box.close(); };
};

/* gallery, and the credits page the photo licences ask for */
if ($('#gal')) {
  const all = Object.keys(PHOTOS);
  $('#chips').innerHTML = [['', 'All'], ...Object.entries(THEMES).map(([k, t]) => [k, t.name])].map(([k, n]) => `<button type="button" data-k="${k}">${n}</button>`).join('');
  const show = k => {
    const t = THEMES[k];
    $('#cover').innerHTML = img(t ? t.photo : 'gurudongmar', innerWidth > 900 ? 1920 : 960, '').replace(/alt="[^"]*"/, 'alt=""');
    $('#gal-title').textContent = t ? t.name : 'India in pictures';
    $('#gal-link').textContent = t ? `See ${t.packages.length} ${t.packages.length === 1 ? 'package' : 'packages'}` : 'See all packages';
    $('#gal-link').href = 'packages.html' + (t ? `?theme=${k}` : '');
    for (const b of $('#chips').children) b.setAttribute('aria-pressed', b.dataset.k === (t ? k : ''));
    photoWall($('#gal'), t ? t.gallery : all);
    $('#gal').classList.remove('full');
    $('#more').hidden = (t ? t.gallery : all).length <= 24;
    history.replaceState(null, '', t ? `?theme=${k}` : location.pathname);
  };
  $('#chips').onclick = e => e.target.dataset.k !== undefined && show(e.target.dataset.k);
  $('#more').onclick = () => { $('#gal').classList.add('full'); $('#more').hidden = true; };
  show(params.get('theme') || '');
}
if ($('#credits')) $('#credits').innerHTML = Object.values(PHOTOS).map(p => `<li><a href="${p.page}">${p.alt}</a>, ${p.by}, <a href="${p.licUrl}">${p.lic}</a></li>`).join('');

/* package detail */
if ($('#pkg')) {
  const p = PACKAGES.find(x => x.id === params.get('id'));
  if (!p) $('#pkg').innerHTML = '<section class="band"><h1>We could not find that package</h1><p>It may have been renamed.</p><a class="btn" href="packages.html">See all packages</a></section>';
  else {
    document.title = `${p.name} package, ${nights(p)} nights | Anvi Tour & Travel`;
    $('meta[name=description]').content = `${p.name}: ${nights(p)} nights and ${p.days.length} days from ${p.from}. ${p.highlights.join('. ')}.`;
    const good = MONTHS.filter((m, i) => goodIn(p, i + 1)).map(m => m.slice(0, 3)).join(', ');
    const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
    $('#pkg').innerHTML = `<section class="band intro"><div class="top"><div><h1>${p.name}</h1><p>${nights(p)} nights, ${p.days.length} days. Starts from ${p.from}.</p></div><div class="acts"><p class="price">From <b>${rupees(p.price[0])}</b> per person</p><a class="btn" href="#enquiry">Get a quote</a></div></div>
<div class="tripbox"><div class="trip" id="trip" role="group" aria-label="Photos of this trip"></div><button type="button" class="allp" id="all-photos">All ${p.gallery.length} photos</button></div></section>
<section class="band"><h2>Where you stay</h2><ul class="stay">${p.route.map(([s, n]) => `<li style="--n:${n}"><b>${s}</b>${n} ${n === 1 ? 'night' : 'nights'}</li>`).join('')}</ul>
<div class="detail"><div><h2>What you will see</h2>${li(p.highlights)}<p>Good months to go: ${good}.</p>
<h2>Day by day</h2><div class="days-list">${p.days.map(([t, d], i) => `<div class="day"><b>Day ${i + 1}</b><div><h3>${t}</h3><p>${d}</p></div></div>`).join('')}</div>
<div class="two"><div><h3>Included</h3>${li(INCLUDED)}</div><div><h3>Not included</h3>${li(EXCLUDED)}</div></div></div>
<aside class="box" id="enquiry"><fieldset class="tiers"><legend>Choose your hotels</legend>${TIERS.map((t, i) => `<label><input type="radio" name="tier" form="enq" value="${t}"${i ? '' : ' checked'}>${t}<b>${rupees(p.price[i])}</b></label>`).join('')}</fieldset><p class="note" style="margin:0 0 20px">${SITE.priceNote}</p><form class="enq" id="enq" data-pkg="${p.name}"></form></aside></div></section>
<section class="band wine"><h2>You may also like</h2><div class="cards" style="color:var(--plum)">${PACKAGES.filter(x => x !== p).sort((a, b) => (PLACES[b.places[0]].region === PLACES[p.places[0]].region) - (PLACES[a.places[0]].region === PLACES[p.places[0]].region)).slice(0, 3).map(card).join('')}</div></section>`;
    photoWall($('#trip'), p.gallery);
    $('#all-photos').onclick = () => $('#trip button').click();
  }
}

/* enquiry form: no server needed, it opens WhatsApp with the message filled in */
const form = $('form.enq');
if (form) {
  const pick = form.dataset.pkg ? '' : `<label class="full">Package<select name="Package" id="f-pkg"><option>Help me choose</option>${PACKAGES.map(p => `<option>${p.name}</option>`).join('')}</select></label>`;
  form.innerHTML = `<label>Your name<input name="Name" id="f-name" autocomplete="name" required></label><label>Mobile number<input name="Mobile" id="f-tel" type="tel" autocomplete="tel" pattern="[0-9+ \\-]{10,16}" title="10 digit mobile number" required></label>${pick}
<label>Travel date<input name="Travel date" id="f-date" type="date"></label><label>Travellers<input name="Travellers" id="f-num" type="number" min="1" max="99" value="2" required></label>
<label class="full">Anything else<textarea name="Note" id="f-note" rows="3"></textarea></label>
<button class="btn full">Send on WhatsApp</button><p class="full">WhatsApp opens with your details filled in. You press send there.</p>`;
  const now = new Date();
  form.elements['Travel date'].min = new Date(now - now.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  form.onsubmit = e => {
    e.preventDefault();
    const d = new FormData(form);
    if (form.dataset.pkg) d.set('Package', form.dataset.pkg);
    window.open(waLink('Hello Anvi, I would like a quote.\n' + [...d].filter(([, v]) => v).map(([k, v]) => `${k === 'tier' ? 'Hotels' : k}: ${v}`).join('\n')), '_blank', 'noopener');
  };
}

/* contact details on the contact page */
if ($('#facts')) $('#facts').innerHTML = [['Call', `<a href="tel:${SITE.phone.replace(/\s/g, '')}">${SITE.phone}</a>`], ['Email', `<a href="mailto:${SITE.email}">${SITE.email}</a>`], ['Instagram', insta], ['Office', SITE.address], ['Open', SITE.hours]].map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('');
}
