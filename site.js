{
const $ = s => document.querySelector(s);
const page = location.pathname.split('/').pop() || 'index.html';
const params = new URLSearchParams(location.search);
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const rupees = n => '₹' + n.toLocaleString('en-IN');
const nights = p => p.route.reduce((s, r) => s + r[1], 0);
const waLink = text => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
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
<header>${logo('wordmark')}<button id="menu" class="btn line" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${links.map(([h, t]) => `<a href="${h}"${h === page || (page === 'package.html' && h === 'packages.html') ? ' aria-current="page"' : ''}>${t}</a>`).join('')}<a class="btn" href="contact.html#enquiry">Get a quote</a></nav></header>`);
$('#menu').onclick = e => e.target.setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
document.body.insertAdjacentHTML('beforeend', `
<footer class="band dark"><div class="cols">
<div>${logo('wordmark-light')}<p>Holiday packages across India, with hotels, cabs and sightseeing arranged for you.</p></div>
<div><h3>Pages</h3><ul>${links.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
<div><h3>North East</h3><ul>${PACKAGES.slice(0, 5).map(p => `<li><a href="${url(p)}">${p.name}</a></li>`).join('')}</ul></div>
<div><h3>Talk to us</h3><p><a href="tel:${SITE.phone.replace(/\s/g, '')}">${SITE.phone}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a></p><p>${SITE.address}<br>${SITE.hours}</p></div>
</div><p class="fine">© ${new Date().getFullYear()} Anvi Tour & Travel. <a href="gallery.html">Photo credits</a></p></footer>
<a class="btn hot wa" target="_blank" rel="noopener" href="${waLink('Hello Anvi, I would like to plan a trip.')}">WhatsApp us</a>`);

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
if ($('#arcade')) $('#arcade').innerHTML = ['meghalaya', 'darjeeling', 'tawang'].map(k => arch(k, '')).join('');
if ($('#places')) $('#places').innerHTML = ['sikkim', 'assam', 'kashmir', 'himachal', 'rajasthan', 'kerala'].map(k => `<a href="packages.html?place=${k}">${arch(PLACES[k].photo)}${PLACES[k].name}</a>`).join('');

/* search box (home) and filters (packages) share the same fields */
const filters = $('#filters');
if (filters) {
  filters.place.insertAdjacentHTML('beforeend', Object.entries(REGIONS).map(([r, name]) => `<optgroup label="${name}">${Object.entries(PLACES).filter(([, v]) => v.region === r).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('')}</optgroup>`).join(''));
  filters.month.insertAdjacentHTML('beforeend', MONTHS.map((m, i) => `<option value="${i + 1}">${m}</option>`).join(''));
}
if ($('#results')) {
  for (const [k, v] of params) if (filters.elements[k]) { filters.elements[k].value = v; if (filters.elements[k].selectedIndex < 0) filters.elements[k].selectedIndex = 0; }
  const show = () => {
    const f = Object.fromEntries(new FormData(filters));
    const list = PACKAGES.filter(p => (!f.place || p.places.includes(f.place)) && (!f.month || goodIn(p, +f.month)) && (!f.budget || p.price[0] <= +f.budget));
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

/* gallery, which also carries the photo credits the licences ask for */
if ($('#gal')) $('#gal').innerHTML = Object.entries(PHOTOS).map(([k, p]) => `<figure>${img(k, 960)}<figcaption><b>${p.alt}</b>Photo: <a href="${p.page}">${p.by}</a>, ${p.licUrl ? `<a href="${p.licUrl}">${p.lic}</a>` : p.lic}</figcaption></figure>`).join('');

/* package detail */
if ($('#pkg')) {
  const p = PACKAGES.find(x => x.id === params.get('id'));
  if (!p) $('#pkg').innerHTML = '<section class="band"><h1>We could not find that package</h1><p>It may have been renamed.</p><a class="btn" href="packages.html">See all packages</a></section>';
  else {
    document.title = `${p.name} package, ${nights(p)} nights | Anvi Tour & Travel`;
    $('meta[name=description]').content = `${p.name}: ${nights(p)} nights and ${p.days.length} days from ${p.from}. ${p.highlights.join('. ')}.`;
    const good = MONTHS.filter((m, i) => goodIn(p, i + 1)).map(m => m.slice(0, 3)).join(', ');
    const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
    $('#pkg').innerHTML = `<section class="cover">${img(p.photo, 1280, '')}<div class="band"><h1>${p.name}</h1><p>${nights(p)} nights, ${p.days.length} days. Starts from ${p.from}.</p></div></section>
<section class="band"><h2>Where you stay</h2><ul class="stay">${p.route.map(([s, n]) => `<li style="--n:${n}"><b>${s}</b>${n} ${n === 1 ? 'night' : 'nights'}</li>`).join('')}</ul>
<div class="detail"><div><h2>What you will see</h2>${li(p.highlights)}<p>Good months to go: ${good}.</p>
<h2>Day by day</h2><div class="days-list">${p.days.map(([t, d], i) => `<div class="day"><b>Day ${i + 1}</b><div><h3>${t}</h3><p>${d}</p></div></div>`).join('')}</div>
<div class="two"><div><h3>Included</h3>${li(INCLUDED)}</div><div><h3>Not included</h3>${li(EXCLUDED)}</div></div></div>
<aside class="box" id="enquiry"><fieldset class="tiers"><legend>Choose your hotels</legend>${TIERS.map((t, i) => `<label><input type="radio" name="tier" form="enq" value="${t}"${i ? '' : ' checked'}>${t}<b>${rupees(p.price[i])}</b></label>`).join('')}</fieldset><p class="note" style="margin:0 0 20px">${SITE.priceNote}</p><form class="enq" id="enq" data-pkg="${p.name}"></form></aside></div></section>
<section class="band wine"><h2>You may also like</h2><div class="cards" style="color:var(--plum)">${PACKAGES.filter(x => x !== p).sort((a, b) => (PLACES[b.places[0]].region === PLACES[p.places[0]].region) - (PLACES[a.places[0]].region === PLACES[p.places[0]].region)).slice(0, 3).map(card).join('')}</div></section>`;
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
if ($('#facts')) $('#facts').innerHTML = [['Call', `<a href="tel:${SITE.phone.replace(/\s/g, '')}">${SITE.phone}</a>`], ['Email', `<a href="mailto:${SITE.email}">${SITE.email}</a>`], ['Office', SITE.address], ['Open', SITE.hours]].map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('');
}
