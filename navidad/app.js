const PRODUCTS = {
  groups: { name: 'Grupos', dateLabel: 'Fecha flexible · comida o cena', fixedDate: null, service: null },
  christmas: { name: 'Navidad', dateLabel: '25 diciembre 2026 · comida', fixedDate: '2026-12-25', service: 'Comida' },
  nye: { name: 'Nochevieja', dateLabel: '31 diciembre 2026 · cena', fixedDate: '2026-12-31', service: 'Cena' },
  newyear: { name: 'Año Nuevo', dateLabel: '1 enero 2027 · comida', fixedDate: '2027-01-01', service: 'Comida' },
  kings: { name: 'Reyes', dateLabel: '6 enero 2027 · comida', fixedDate: '2027-01-06', service: 'Comida' }
};

const MENUS_2026 = {
  groups: [
    { id: 'estrella29', name: 'Menú Estrella', price: 29, note: 'Sin bodega', groupType: 'star' },
    { id: 'estrella35', name: 'Menú Estrella', price: 35, note: 'Con bodega', groupType: 'star' },
    { id: 'opciones37', name: 'Menú Opciones', price: 37, note: 'Sin bodega', groupType: 'options' },
    { id: 'opciones47', name: 'Menú Opciones', price: 47, note: 'Con bodega', groupType: 'options' }
  ],
  christmas: [
    { id: 'christmas42', name: 'Menú de Navidad', price: 42, childPrice: 25, note: 'Sin bodega' },
    { id: 'christmas52', name: 'Menú de Navidad', price: 52, childPrice: 25, note: 'Con bodega' }
  ],
  nye: [{ id: 'nye130', name: 'Menú de Nochevieja', price: 130, childPrice: 65, note: 'Adulto 130 € · infantil 65 €' }],
  newyear: [
    { id: 'newyear42', name: 'Menú de Año Nuevo', price: 42, childPrice: 25, note: 'Sin bodega' },
    { id: 'newyear52', name: 'Menú de Año Nuevo', price: 52, childPrice: 25, note: 'Con bodega' }
  ],
  kings: [
    { id: 'kings40', name: 'Menú de Reyes', price: 40, childPrice: 25, note: 'Sin bodega' },
    { id: 'kings50', name: 'Menú de Reyes', price: 50, childPrice: 25, note: 'Con bodega' }
  ],
};

const CHILD_MENU_FIXED = {
  starters: ['Ensaladilla Rusa & Croqueta de Jamón Ibérico.'],
  mains: ['Burger OZ: entraña de ternera, queso cheddar y bacon.'],
  dessert: 'Helado de vainilla y chocolate con galleta, tierra de brownie y sirope de chocolate.',
  bodega: 'Aguas con y sin gas, refrescos con y sin azúcar.'
};
const DATE_MENUS_2026 = {
  christmas: {
    starters: [
      'Ensalada de marisco con langostino, quisquilla, gambón y vinagreta de lima (mezclum de la huerta, tomate Raf y queso feta).',
      'Alcachofas confitadas a la brasa con queso de cabra y cilantro.',
      'Calamar nacional a la andaluza con alioli de lima y miel.'
    ],
    mains: [
      'Arroz meloso de bacalao y gambas.',
      'Arroz OZ con atún rojo Balfegó, gambas y zamburiñas.',
      'Arroz de pluma ibérica de bellota y setas de cultivo.',
      'Lomo bajo de vaca salteado con verduras al wok.',
      'Delicia ibérica: pluma 100% bellota, con parmentier de boniato, salsa de setas con pasas y yema de huevo en soja.',
      'Lomo de atún rojo Balfegó a la brasa con salsa de setas y bambú.'
    ],
    dessert: 'Pudín navideño: pan de Calatrava con pasas, dátiles y crema de café.',
    child: CHILD_MENU_FIXED
  },
  nye: {
    starters: [
      'Ponche de bienvenida y aperitivo Fin de Año.',
      'Jamón ibérico 100% bellota & quesos nacionales.',
      'Ensalada de pulpo rosa, mezclum silvestre, langostinos, queso ricota y vinagreta de coral.',
      'Carpaccio de gamba roja con toques cítricos y salsa ponzu.',
      'Calamar nacional relleno de gambas y langostinos en cama de cremoso de bogavante y napado en su tinta.'
    ],
    mains: ['Lingote de vaca rubia en tataki, con cremoso de patata y salteado en su jugo al foie.'],
    dessert: 'Crème brûlée al ron con crema de Baileys.',
    child: {
      starters: ['Jamón Ibérico de Bellota.', 'Ensaladilla Rusa & Croqueta de Cordero.'],
      mains: ['Burger OZ: entraña de ternera, queso cheddar y bacon.', 'Lasagna Boloñesa.', 'Lomitos de merluza de pincho en tempura.'],
      dessert: CHILD_MENU_FIXED.dessert
    }
  },
  newyear: {
    starters: [
      'Ensalada de burrata con tomate premium y helado de tomate y albahaca',
      'Espárrago blanco a la brasa con salsa romesco.',
      'Gambón en tempura a las tres salsas: alioli de miel y lima, mayonesa de trufa y mayonesa kimchi.'
    ],
    mains: [
      'Arroz OZ con atún rojo Balfegó, gambas y zamburiñas.',
      'Arroz meloso de pulpo con alcachofa y setas.',
      'Arroz de pollo de corral, garbanzos y espinaca baby.',
      'Lomo bajo de vaca a la parrilla con verduras salteadas y patata rejilla.',
      'Lomo de salmón a la brasa con crema de manzana asada y pico de gallo.',
      'Pluma ibérica de bellota a la parrilla con verduras salteadas y patata rejilla.'
    ],
    dessert: 'Tiramisú de café con espuma de vainilla.',
    child: CHILD_MENU_FIXED
  },
  kings: {
    starters: [
      'Ensalada Waldorf con nueces, pasas y manzanas. Mayonesa de mostaza miel',
      'Mejillones a la brasa.',
      'Fritura OZ: gallo Pedro, gallineta, rape, merluza, calamar y gambón.'
    ],
    mains: [
      'Arroz a banda negro.',
      'Arroz con bacalao y gambas.',
      'Arroz al horno con embutidos de Pinoso.',
      'Arroz de pollo de corral, garbanzos y espinaca baby.',
      'Lomo de salmón a la brasa con crema de manzana asada y pico de gallo.',
      'Costilla de cerdo ibérica con salsa Tomkhakai.',
      'Lomo bajo de vaca salteado con verduras al wok.'
    ],
    dessert: 'Tarta de queso con coulis de fresa.',
    child: CHILD_MENU_FIXED
  }
};
Object.assign(DATE_MENUS_2026, {
  christmas: {
    starters: [
      'Ensalada de marisco con langostino, quisquilla, gambón y vinagreta de lima (mezclum de la huerta, tomate Raf y queso feta).',
      'Alcachofas confitadas a la brasa con queso de cabra y cilantro.',
      'Calamar nacional a la andaluza con alioli de lima y miel.'
    ],
    mains: [
      'Arroz a banda.',
      'Arroz a banda negro.',
      'Arroz meloso de bacalao y gambas.',
      'Arroz OZ con atún rojo Balfegó, gambas y zamburiñas.',
      'Arroz de pluma ibérica de bellota y setas de cultivo.',
      'Lomo bajo de vaca salteado con verduras al wok.',
      'Delicia ibérica: pluma 100% bellota, con parmentier de boniato, salsa de setas con pasas y yema de huevo en soja.',
      'Lomo de atún rojo Balfegó a la brasa con salsa de setas y bambú.'
    ],
    dessert: 'Pudín navideño: pan de Calatrava con pasas, dátiles y crema de café.',
    child: CHILD_MENU_FIXED
  },
  newyear: {
    starters: [
      'Ensalada de burrata con tomate premium y helado de tomate y albahaca.',
      'Espárrago blanco a la brasa con salsa romesco.',
      'Gambón en tempura a las tres salsas: alioli de miel y lima, mayonesa de trufa y mayonesa kimchi.'
    ],
    mains: [
      'Arroz OZ con atún rojo Balfegó, gambas y zamburiñas.',
      'Arroz meloso de pulpo con alcachofa y setas.',
      'Arroz de pollo de corral, garbanzos y espinaca baby.',
      'Arroz de pluma ibérica de bellota con verduras de temporada.',
      'Lomo de salmón a la brasa con crema de manzana asada y pico de gallo.',
      'Lomo bajo de vaca a la parrilla con verduras salteadas y patata rejilla.',
      'Pluma ibérica de bellota a la parrilla con verduras salteadas y patata rejilla.'
    ],
    dessert: 'Tiramisú de café con espuma de vainilla.',
    child: CHILD_MENU_FIXED
  },
  kings: {
    starters: [
      'Ensalada Waldorf con nueces, pasas y manzanas. Mayonesa de mostaza miel.',
      'Mejillones a la brasa.',
      'Fritura OZ: gallo Pedro, gallineta, rape, merluza, calamar y gambón.'
    ],
    mains: [
      'Arroz a banda negro.',
      'Arroz con bacalao y gambas.',
      'Arroz al horno con embutidos de Pinoso.',
      'Arroz de pollo de corral, garbanzos y espinaca baby.',
      'Lomo de salmón a la brasa con crema de manzana asada y pico de gallo.',
      'Costilla de cerdo ibérica con salsa Tomkhakai.',
      'Lomo bajo de vaca salteado con verduras al wok.'
    ],
    dessert: 'Tarta de queso con coulis de fresa.',
    child: CHILD_MENU_FIXED
  }
});
const GROUP_MENUS_2026 = {
  star: {
    starters: [
      { name: 'Ensalada de burrata con tomate premium y helado de tomate.' },
      { name: 'Ensaladilla rusa OZ.' },
      { name: 'Hummus de alubias y pimiento asado.' },
      { name: 'Croquetas: jamón ibérico y boletus, 2 por persona.' },
      { name: 'Mejillón al JOSPER D.O. Galicia.' },
      { name: 'Boquerón fresco del Mediterráneo a la andaluza.' },
      { name: 'Calamar nacional a la andaluza.' },
      { name: 'Fritura OZ: gallo Pedro, gallineta, rape, merluza, calamar y gambón.' },
      { name: 'Verduras en tempura con mayonesa de ajo negro.' }
    ],
    mains: [
      { name: 'Arroz de verduras.' },
      { name: 'Arroz a banda.' },
      { name: 'Arroz a banda negro.' },
      { name: 'Arroz con bacalao y gambas.' },
      { name: 'Arroz al horno.' },
      { name: 'Arroz con pluma ibérica de bellota y verduras.' },
      { name: 'Arroz con pollo de corral, garbanzos y espinaca baby.' },
      { name: 'Lomo bajo de vaca salteado con verduras y salsa wok.', minPeople: 2 },
      { name: 'Costilla ibérica de cerdo con salsa Tomkhakai.', minPeople: 2 }
    ],
    dessert: 'Milhoja de dulce de leche y tarta de queso, al centro para compartir.',
    bodega: ['Agua sin gas, cerveza sin alcohol y cervezas.', 'Vino blanco Nuviana, Chardonnay.', 'Vino tinto Nuviana, Tempranillo y Cabernet Sauvignon.']
  },
  options: {
    block1: [
      { name: 'Ensalada de burrata con tomate Ágatha y helado de tomate.' },
      { name: 'Ensaladilla rusa OZ.' },
      { name: 'Hummus de alubias y pimiento asado.' },
      { name: 'Croquetas: jamón ibérico y boletus, 2 por persona.' },
      { name: 'Jamón ibérico 100% bellota D.O. Extremadura.', extra: 3.5 },
      { name: 'Espárragos blancos de Navarra con salsa romesco.' }
    ],
    block2: [
      { name: 'Mejillón al JOSPER D.O. Galicia.' },
      { name: 'Calamar nacional a la andaluza.' },
      { name: 'Boquerón fresco del Mediterráneo a la andaluza.' },
      { name: 'Lomitos de merluza de pincho en tempura.' },
      { name: 'Verduras en tempura.' },
      { name: 'Alcachofas con jamón ibérico y foie, 1 por persona.' },
      { name: 'Fritura OZ: gallo Pedro, gallineta, rape, merluza, calamar y gambón.' },
      { name: 'Cangrejo bao en tempura con mayonesa kimchi, 1 por persona.', extra: 2.5 },
      { name: 'Huevos rotos con atún rojo Balfegó.', extra: 2.5 }
    ],
    mains: [
      { name: 'Arroz de verduras.' },
      { name: 'Arroz a banda con calamar y gamba.' },
      { name: 'Arroz negro con calamar y gamba.' },
      { name: 'Arroz OZ: gamba roja, zamburiña y atún rojo Balfegó.', extra: 3 },
      { name: 'Arroz negro con gambón y zamburiña.', extra: 3 },
      { name: 'Arroz meloso de pulpo.', extra: 3.5 },
      { name: 'Arroz con bacalao y gambas.' },
      { name: 'Arroz al horno.' },
      { name: 'Arroz con pluma ibérica de bellota y verduras.' },
      { name: 'Arroz con pollo de corral, garbanzos y espinaca baby.' },
      { name: 'Salmón al JOSPER con puré de manzana y salsa menier.' },
      { name: 'Pierna de cordero lechal D.O. Valladolid, al horno, con patata asada y verduras.' },
      { name: 'Chuletón de Ternera Nacional, 1,2 kg para 4 personas.', extra: 3, serves: 4 }
    ],
    desserts: [
      { id: 'shared', name: 'Crumble de manzana con salsa inglesa y tarta de queso con frutos rojos, al centro.' },
      { id: 'brownie', name: 'Brownie de chocolate negro sobre sopa fría de chocolate blanco.', extra: 2 }
    ],
    bodega: ['Agua sin gas, cerveza sin alcohol y cervezas.', 'Vino blanco Son Sierra, D.O. Rioja, Viura.', 'Vino tinto Son Sierra, D.O. Rioja, Tempranillo.', 'Para cualquier otra petición de vinos, consultad nuestra web y solicitad tarifa.']
  }
};
const EXPERIENCES = [
  ['live', 'Live Music', '300 € · precio orientativo'],
  ['dj', 'DJ José Pinna', '200 € · sesión de 2,5 h'],
  ['cocktails', 'Coctelería', 'Precio a consultar'],
  ['bar', 'Barra libre', '15 € por persona'],
  ['photo', 'Fotomatón', '325 € · precio orientativo']
];
const SESSION_KEY = 'oz-navidad-2026-configurator-v3';

const freshState = () => ({
  step: 0, product: null, eventType: '', service: '', date: '', adults: 0, children: 0,
  pax: 0, space: '', menuId: '', mains: {}, childMains: {}, groupStarters: [], groupBlock1: [], groupBlock2: [], groupDessert: '',
  experiences: [], needs: [], allergies: '', notes: '', contactName: '', contactPhone: '', contactEmail: ''
});
function restoreState() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
    if (!saved || typeof saved !== 'object' || !Number.isInteger(saved.step) || saved.step < 0 || saved.step > 5) return freshState();
    if (saved.product && !PRODUCTS[saved.product]) return freshState();
    return { ...freshState(), ...saved };
  } catch {
    return freshState();
  }
}
let state = restoreState();
if (state.product === 'groups') {
  if (state.menuId === 'estrella') {
    state.menuId = 'estrella35';
    state.groupStarters = state.groupStarters.filter(index => index !== 8).map(index => index === 9 ? 8 : index);
  }
  const oldSteak = 'Chuletón de Ternera Nacional.';
  const newSteak = 'Chuletón de Ternera Nacional, 1,2 kg para 4 personas.';
  if (state.mains[oldSteak]) state.mains[newSteak] = Number(state.mains[oldSteak]);
  delete state.mains[oldSteak];
  delete state.mains['Lomo alto de vaca madurada con patatas rejilla y verduras.'];
  let riceCount = 0;
  for (const [dish, count] of Object.entries(state.mains)) {
    if (/^Arroz\b/i.test(dish) && Number(count) > 0 && ++riceCount > 2) delete state.mains[dish];
  }
}
function persistState() {
  try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(state)); } catch { /* Keep the configurator usable if storage is unavailable. */ }
}

const byId = id => document.getElementById(id);
const configEl = byId('configurador');
const stepEl = byId('step-content');
const continueBtn = byId('continue-button');
const euro = value => value == null ? 'Pendiente' : `${new Intl.NumberFormat('es-ES').format(value)} €`;
const product = () => state.product ? PRODUCTS[state.product] : null;
const menus = () => state.product ? MENUS_2026[state.product] : [];
const selectedMenu = () => menus().find(menu => menu.id === state.menuId);
const headCount = () => state.product === 'groups' ? state.pax : state.adults + state.children;
const escaped = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));

function toast(message) {
  const node = byId('toast');
  node.textContent = message;
  node.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => node.classList.remove('show'), 3000);
}

function openConfigurator(id = null) {
  if (id) chooseProduct(id);
  else state = freshState();
  configEl.hidden = false;
  document.body.style.overflow = 'hidden';
  render();
  setTimeout(() => stepEl.focus(), 0);
}
function closeConfigurator() {
  configEl.hidden = true;
  document.body.style.overflow = '';
}
function chooseProduct(id) {
  state = { ...freshState(), product: id, step: 1 };
  const chosen = product();
  state.date = chosen.fixedDate || '';
  state.service = chosen.service || '';
}

function option(name, value, label, note = '', image = '') {
  const checked = state[name] === value;
  const type = name === 'space' ? 'radio' : 'radio';
  const background = image ? ` style="--option-image:url('${image}')"` : '';
  return `<label class="option ${checked ? 'selected' : ''}${image ? 'option-image' : ''}"${background}><input type="${type}" name="${name}" value="${escaped(value)}" ${checked ? 'checked' : ''}><span class="option-copy"><strong>${escaped(label)}</strong>${note ? `<small>${escaped(note)}</small>` : ''}</span></label>`;
}
function counter(name, label, value) {
  return `<div class="field"><span>${label}</span><div class="counter"><button type="button" data-counter="${name}" data-delta="-1" aria-label="Restar ${label}" ${value <= 0 ? 'disabled' : ''}>−</button><strong>${value}</strong><button type="button" data-counter="${name}" data-delta="1" aria-label="Sumar ${label}">+</button></div></div>`;
}
const UNAVAILABLE_GROUP_DATES = new Set([
  '2026-10-27', '2026-10-28',
  '2026-11-03', '2026-11-10', '2026-11-17', '2026-11-24',
  '2026-11-04', '2026-11-11', '2026-11-18', '2026-11-25',
  '2026-12-01', '2026-12-31'
]);
function isUnavailableGroupDate(value) {
  if (!value) return false;
  const date = new Date(`${value}T12:00:00`);
  const month = date.getMonth() + 1;
  const isCampaignMonday = date.getFullYear() === 2026 && month >= 10 && month <= 12 && date.getDay() === 1;
  return isCampaignMonday || UNAVAILABLE_GROUP_DATES.has(value);
}
function renderProductStep() {
  return `<p class="eyebrow">Navidad OZ · 2026</p><h2>¿Qué queréis celebrar?</h2><p>Elegid la fecha o empezad por vuestro grupo · Podréis volver atrás y cambiar cualquier decisión</p><div class="options product-options">
    ${Object.entries(PRODUCTS).map(([id, item]) => `<button class="option product-option ${id === 'groups' ? 'product-option-featured' : ''}" data-product="${id}"><strong>${item.name}</strong><small>${item.dateLabel}</small><span aria-hidden="true">↗</span></button>`).join('')}
  </div>`;
}
function renderBasics() {
  const item = product();
  const groups = state.product === 'groups';
  return `<p class="eyebrow">${item.name}</p><h2>${groups ? 'Empezamos por lo esencial' : '¿Cuántos vais a ser?'}</h2><p>${groups ? 'Este año, no hagáis otra cena de Navidad · Haced vuestra fiesta' : item.dateLabel}</p>
    ${groups ? `<div class="selection-group"><h3>¿Quiénes os reunís?</h3><div class="options">${['Empresa','Amigos','Otro'].map(value => option('eventType', value, value)).join('')}</div></div>
      <div class="field-grid"><label class="field"><span for="event-date">Fecha</span><input id="event-date" type="date" min="2026-10-01" max="2026-12-31" value="${escaped(state.date)}"><small>Octubre, noviembre y diciembre de 2026 · fechas no disponibles bloqueadas</small></label><label class="field"><span for="service">Momento</span><select id="service"><option value="">Elegir</option><option ${state.service==='Comida'?'selected':''}>Comida</option><option ${state.service==='Cena'?'selected':''}>Cena</option></select></label>${counter('pax','Personas',state.pax)}</div>`
      : `<div class="field-grid">${counter('adults','Adultos',state.adults)}${counter('children','Niños',state.children)}</div><p class="small-note">No hay una categoría de bebé · Las necesidades de trona o espacio para carrito se indican más adelante</p>`}
    <button class="text-button" data-back>← Volver</button>`;
}
function renderSpace() {
  const terraceImage = ['christmas', 'newyear', 'kings'].includes(state.product) ? 'assets/navidad-comida-2026.png' : 'assets/navidad-terraza.jpg';
  return `<p class="eyebrow">El espacio</p><h2>¿Dónde queréis celebrar?</h2><p>Elegid Sala o Terraza · Dorothy confirmará la disponibilidad al recibir vuestra consulta</p>
    <div class="options space-options">${option('space','Sala','Sala','', 'assets/navidad-sala.jpg')}${option('space','Terraza','Terraza','', terraceImage)}</div>
    <div class="availability"><strong>Preferencia de espacio</strong><br>La elección no confirma aforo, zona ni reserva; lo consultaremos con vosotros</div>
    <button class="text-button" data-back>← Volver</button>`;
}
function renderDishList(title, items, note = '') {
  return `<div class="selection-group menu-section"><h3>${escaped(title)}</h3>${note ? `<p>${escaped(note)}</p>` : ''}<ul class="menu-dishes">${items.map(item => `<li>${escaped(item)}</li>`).join('')}</ul></div>`;
}
function riceSelectionIssue(items, selections) {
  const chosenRice = items.filter(item => /^Arroz\b/i.test(item) && Number(selections[item] || 0) > 0);
  if (chosenRice.length > 2) return 'Máximo 2 arroces diferentes por mesa';
  if (chosenRice.some(item => Number(selections[item]) < 2)) return 'Cada arroz debe pedirse para un mínimo de 2 personas';
  return '';
}
function requiresTwoPeople(item) {
  return /^Arroz\b|^(?:Costilla .*Tomkhakai|Lomo bajo de vaca salteado .*wok)/i.test(item);
}
function sharedMinimumIssue(items, selections) {
  const dish = items.find(item => requiresTwoPeople(item) && Number(selections[item] || 0) === 1);
  return dish ? `${dish.replace(/\.$/, '')}: mínimo 2 personas` : '';
}
function principalCountMessage(total, expected) {
  const difference = expected - total;
  if (difference === 0) return '';
  const amount = Math.abs(difference);
  return `${difference > 0 ? (amount === 1 ? 'Falta' : 'Faltan') : (amount === 1 ? 'Sobra' : 'Sobran')} ${amount} ${amount === 1 ? 'principal' : 'principales'}`;
}
function exceedsRiceTypeLimit(items, selections, item, nextCount) {
  return /^Arroz\b/i.test(item) && nextCount > 0 && Number(selections[item] || 0) === 0 &&
    items.filter(dish => /^Arroz\b/i.test(dish) && Number(selections[dish] || 0) > 0).length >= 2;
}
function renderMains(items, expected, key, label, catalog = []) {
  const total = Object.values(state[key]).reduce((sum, value) => sum + Number(value || 0), 0);
  const hasRice = key === 'mains' && items.some(item => /^Arroz\b/i.test(item));
  const riceIssue = hasRice ? riceSelectionIssue(items, state[key]) : '';
  const sharedIssue = key === 'mains' ? sharedMinimumIssue(items, state[key]) : '';
  return `<div class="selection-group menu-section"><h3>${escaped(label)}</h3><p>Una elección por persona · <span data-main-progress>${total}/${expected}</span></p>${hasRice ? '<p class="small-note">Arroces: mínimo 2 personas por arroz · máximo 2 arroces diferentes por mesa</p>' : ''}<div class="qty-list">${items.map((item, index) => { const detail = catalog.find(entry => entry.name === item); return `<label class="qty-row"><span>${escaped(item)}${detail?.extra ? `<small>+ ${euro(detail.extra)} por persona</small>` : ''}${requiresTwoPeople(item) ? '<small>Mínimo 2 personas</small>' : ''}${detail?.serves ? `<small>Servicio para ${detail.serves} personas · elegid múltiplos de ${detail.serves}</small>` : ''}</span><input type="number" inputmode="numeric" min="0" max="${expected}" ${detail?.serves ? `step="${detail.serves}"` : ''} value="${state[key][item] || 0}" data-main-qty="${index}" data-main-type="${key}" aria-label="Cantidad de ${escaped(item)}"></label>`; }).join('')}</div><div class="validation" data-main-validation ${total === expected ? 'hidden' : ''}>${principalCountMessage(total, expected)}</div>${riceIssue ? `<div class="validation">${riceIssue}</div>` : ''}${sharedIssue && !riceIssue ? `<div class="validation">${escaped(sharedIssue)}</div>` : ''}</div>`;
}
function groupSelectionIssue(menu) {
  const group = GROUP_MENUS_2026[menu?.groupType];
  if (!group) return 'Elegid un menú';
  if (menu.groupType === 'star' && state.groupStarters.length !== 3) return 'Elegid 3 entrantes para toda la mesa';
  if (menu.groupType === 'options' && (state.groupBlock1.length !== 2 || state.groupBlock2.length !== 2)) return 'Elegid 2 entrantes de cada bloque para toda la mesa';
  const mainTotal = Object.values(state.mains).reduce((sum, count) => sum + Number(count || 0), 0);
  if (mainTotal !== state.pax) return principalCountMessage(mainTotal, state.pax);
  const names = group.mains.map(item => item.name);
  const riceIssue = riceSelectionIssue(names, state.mains);
  if (riceIssue) return riceIssue;
  const sharedIssue = sharedMinimumIssue(names, state.mains);
  if (sharedIssue) return sharedIssue;
  if (group.mains.some(item => item.serves && Number(state.mains[item.name] || 0) % item.serves !== 0)) return 'El chuletón es para 4 personas: elegid 4, 8 o un múltiplo de 4';
  if (menu.groupType === 'options' && !state.groupDessert) return 'Elegid un postre para toda la mesa';
  return '';
}
function renderGroupChoices(title, items, key, required) {
  const selected = state[key];
  return `<div class="selection-group menu-section"><h3>${escaped(title)}</h3><p>Elegid ${required} para toda la mesa · ${selected.length}/${required}</p><div class="checks">${items.map((item, index) => { const unavailable = selected.length >= required && !selected.includes(index); return `<label class="check ${unavailable ? 'check-unavailable' : ''}"><input type="checkbox" data-group-choice="${key}" value="${index}" ${selected.includes(index) ? 'checked' : ''} ${unavailable ? 'disabled' : ''}><span><strong>${escaped(item.name)}</strong>${item.extra ? `<br><small>+ ${euro(item.extra)} por persona</small>` : ''}</span></label>`; }).join('')}</div>${selected.length !== required ? `<div class="validation">Debéis elegir exactamente ${required}</div>` : ''}</div>`;
}
function renderGroupMenu(menu) {
  const group = GROUP_MENUS_2026[menu.groupType];
  const mainNames = group.mains.map(item => item.name);
  const servesIssue = group.mains.some(item => item.serves && Number(state.mains[item.name] || 0) % item.serves !== 0);
  const mains = `${renderMains(mainNames, state.pax, 'mains', 'Principales · uno por persona', group.mains)}${servesIssue ? '<div class="validation">El chuletón es para 4 personas: elegid 4, 8 o un múltiplo de 4</div>' : ''}`;
  if (menu.groupType === 'star') return `${renderGroupChoices('Entrantes al centro', group.starters, 'groupStarters', 3)}${mains}${renderDishList('Postre al centro', [group.dessert])}${menu.id === 'estrella35' ? renderDishList('Bodega incluida', group.bodega, 'Desde el primer plato hasta la retirada del principal · Las consumiciones anteriores o posteriores se pagan aparte') : '<div class="notice notice-muted">Modalidad sin bodega</div>'}`;
  const dessert = `<div class="selection-group menu-section"><h3>Postre · elegir uno para toda la mesa</h3><div class="checks">${group.desserts.map(item => `<label class="check"><input type="radio" name="groupDessert" value="${item.id}" ${state.groupDessert === item.id ? 'checked' : ''}><span><strong>${escaped(item.name)}</strong>${item.extra ? `<br><small>+ ${euro(item.extra)} por persona</small>` : ''}</span></label>`).join('')}</div>${!state.groupDessert ? '<div class="validation">Elegid un postre</div>' : ''}</div>`;
  const bodega = menu.id === 'opciones47' ? renderDishList('Bodega incluida', group.bodega) : '<div class="notice notice-muted">Modalidad sin bodega</div>';
  return `${renderGroupChoices('Entrantes al centro · bloque I', group.block1, 'groupBlock1', 2)}${renderGroupChoices('Entrantes al centro · bloque II', group.block2, 'groupBlock2', 2)}${mains}${dessert}${bodega}`;
}
function renderMenu() {
  const available = menus();
  const isGroup = state.product === 'groups';
  const menu = DATE_MENUS_2026[state.product];
  const heading = isGroup ? 'Menús de grupo' : `Menú · ${product().name}`;
  const intro = isGroup ? 'Un mismo menú para toda la mesa · Elegid entrantes, principales y, en Menú Opciones, postre' : state.product === 'nye' ? 'Nos preparamos para la entrada del Año con nuestras mejores galas. Disfruta de un menú muy especial y del mejor ambiente, con DJ Pinna incluido. Cotillón y uvas de la suerte. Horario: de 21:30 a 04:30 h.' : 'Platos de Navidad 2026 · Elegid la modalidad y los principales cuando corresponda';
  const options = `<div class="options menu-options">${available.map(item => `<label class="option ${state.menuId===item.id?'selected':''}"><input type="radio" name="menuId" value="${item.id}" ${state.menuId===item.id?'checked':''}><strong>${escaped(item.name)}</strong><small>${escaped(item.note)}</small><span class="menu-price">${euro(item.price)} / ${isGroup ? 'persona' : 'adulto'}</span></label>`).join('')}</div>`;
  if (isGroup) return `<p class="eyebrow">Navidad OZ · 2026</p><h2>${heading}</h2><p>${intro}</p>${options}${selectedMenu() ? renderGroupMenu(selectedMenu()) : '<div class="notice notice-muted">Elegid un menú para ver sus platos</div>'}<button class="text-button" data-back>← Volver</button>`;
  const startersTitle = state.product === 'nye' ? 'Entrantes para compartir' : 'Entrantes · a mesa completa';
  const adultMains = state.product === 'nye' ? renderDishList('Principal', menu.mains) : renderMains(menu.mains, state.adults, 'mains', 'Principales · a elegir');
  const childPrice = available[0].childPrice;
  const childMains = state.product === 'nye' && state.children > 0 ? renderMains(menu.child.mains, state.children, 'childMains', 'Principal infantil · a elegir') : renderDishList(state.product === 'nye' ? 'Principales infantiles · a elegir' : 'Principal infantil', menu.child.mains);
  return `<p class="eyebrow">Navidad OZ · 2026</p><h2>${heading}</h2><p>${intro}</p>${options}
    ${renderDishList(startersTitle, menu.starters)}${adultMains}${renderDishList('Postre', [menu.dessert])}
    <div class="selection-group child-menu"><h3>Menú infantil</h3><p>${childPrice != null ? `${euro(childPrice)} por niño` : 'Precio infantil pendiente de confirmar'}</p>${state.product !== 'nye' ? '<a class="menu-pdf-link" href="assets/menus/infantil-navidad-2026.pdf" download>Descarga el menú infantil en PDF ↓</a>' : ''}</div>
    ${renderDishList('Entrantes infantiles', menu.child.starters)}${childMains}${renderDishList('Postre infantil', [menu.child.dessert])}${menu.child.bodega ? renderDishList('Bodega infantil', [menu.child.bodega]) : ''}
    <button class="text-button" data-back>← Volver</button>`;
}
function renderExperience() {
  const needs = `<div class="selection-group"><h3>${state.product === 'nye' ? 'Necesidades especiales' : 'Necesidades del grupo'}</h3><div class="checks">${['Alergias o intolerancias','Trona','Accesibilidad o movilidad','Espacio para carrito'].map(value => `<label class="check"><input type="checkbox" data-need value="${value}" ${state.needs.includes(value)?'checked':''}><span>${value}</span></label>`).join('')}</div>
    <div class="field-grid"><label class="field"><span for="allergies">Alergias o intolerancias</span><textarea id="allergies" placeholder="Detalles que debemos conocer">${escaped(state.allergies)}</textarea></label><label class="field"><span for="notes">¿Algo más?</span><textarea id="notes" placeholder="Observaciones para el equipo de OZ">${escaped(state.notes)}</textarea></label></div></div>`;
  if (state.product === 'nye') return `<p class="eyebrow">Nochevieja en OZ</p><h2>Una fiesta completa</h2><p>DJ Pinna, cotillón y uvas de la suerte incluidos · No hay experiencias adicionales que elegir</p>${needs}<button class="text-button" data-back>← Volver</button>`;
  return `<p class="eyebrow">Después de la mesa</p><h2>¿Qué os gustaría sumar?</h2><p>Seleccionad los servicios que os interesan · La disponibilidad y el formato se confirmarán antes de contratar</p>
    <div class="checks">${EXPERIENCES.map(([id,name,rate]) => `<label class="check"><input type="checkbox" data-experience value="${id}" ${state.experiences.includes(id)?'checked':''}><span><strong>${name}</strong><br><small>${rate}</small></span></label>`).join('')}</div>
    ${needs}<button class="text-button" data-back>← Volver</button>`;
}
function calculatePrice() {
  const menu = selectedMenu();
  if (!menu) return null;
  const servicePrices = { live: 300, dj: 200, bar: 15 * (state.product === 'groups' ? state.pax : state.adults), photo: 325 };
  const serviceTotal = state.product === 'nye' ? 0 : state.experiences.reduce((sum, id) => sum + (servicePrices[id] || 0), 0);
  const pendingService = state.product !== 'nye' && state.experiences.includes('cocktails');
  const approximateService = state.product !== 'nye' && state.experiences.some(id => ['live', 'photo'].includes(id));
  if (state.product === 'groups') {
    const group = GROUP_MENUS_2026[menu.groupType];
    const chosen = menu.groupType === 'star' ? state.groupStarters.map(index => group.starters[index]) : [...state.groupBlock1.map(index => group.block1[index]), ...state.groupBlock2.map(index => group.block2[index])];
    const sharedExtra = chosen.reduce((sum, item) => sum + Number(item?.extra || 0), 0) + (menu.groupType === 'options' ? Number(group.desserts.find(item => item.id === state.groupDessert)?.extra || 0) : 0);
    const mainExtra = group.mains.reduce((sum, item) => sum + Number(item.extra || 0) * Number(state.mains[item.name] || 0), 0);
    const total = (menu.price + sharedExtra) * state.pax + mainExtra;
    return { adultTotal: total, childTotal: 0, serviceTotal, extraTotal: total - menu.price * state.pax, total: total + serviceTotal, pendingService, approximateService };
  }
  const adultTotal = menu.price * state.adults;
  const childPriceMissing = state.children > 0 && menu.childPrice == null;
  const childTotal = childPriceMissing ? null : (menu.childPrice || 0) * state.children;
  return { adultTotal, childTotal, serviceTotal, total: childTotal == null ? null : adultTotal + childTotal + serviceTotal, pendingService, approximateService };
}
function renderSummary() {
  const item = product();
  const menu = selectedMenu();
  const date = state.product === 'groups' ? `${state.date || 'Pendiente'} · ${state.service || 'momento pendiente'}` : item.dateLabel;
  const people = state.product === 'groups' ? `${state.pax} personas` : `${state.adults} adultos${state.children ? ` · ${state.children} niños` : ''}`;
  const experiences = EXPERIENCES.filter(([id]) => state.experiences.includes(id)).map(([,name,rate]) => `${name} (${rate})`).join(' · ') || 'Sin seleccionar';
  const price = calculatePrice();
  const adultChoices = Object.entries(state.mains).filter(([, count]) => count > 0).map(([dish, count]) => `${count} × ${dish}`).join(' · ');
  const childChoices = Object.entries(state.childMains).filter(([, count]) => count > 0).map(([dish, count]) => `${count} × ${dish}`).join(' · ');
  const group = state.product === 'groups' && menu ? GROUP_MENUS_2026[menu.groupType] : null;
  const groupStarters = group ? (menu.groupType === 'star' ? state.groupStarters.map(index => group.starters[index]?.name) : [...state.groupBlock1.map(index => group.block1[index]?.name), ...state.groupBlock2.map(index => group.block2[index]?.name)]).filter(Boolean).join(' · ') : '';
  const groupDessert = menu?.groupType === 'options' ? group.desserts.find(item => item.id === state.groupDessert)?.name : group?.dessert;
  return `<p class="eyebrow">Consulta sin compromiso</p><h2>Así queda vuestra celebración</h2><p>Revisad las elecciones y enviad la consulta a Dorothy por WhatsApp · Ninguna fecha o espacio queda reservado hasta recibir confirmación</p>
    <div class="contact-details"><h3>Datos de contacto</h3><p>Para poder responder a vuestra consulta</p><div class="field-grid"><label class="field"><span>Nombre de quien hace la reserva *</span><input id="contactName" autocomplete="name" value="${escaped(state.contactName)}" required></label><label class="field"><span>Teléfono</span><input id="contactPhone" type="tel" autocomplete="tel" value="${escaped(state.contactPhone)}"></label><label class="field"><span>Correo electrónico</span><input id="contactEmail" type="email" autocomplete="email" value="${escaped(state.contactEmail)}"></label></div><p class="small-note">Indicad teléfono o correo electrónico, al menos uno de los dos.</p></div>
    <div class="summary-card">
      ${summaryRow('Celebración', `${item.name} · ${date}`, 1)}
      ${summaryRow('Personas', people, 1)}
      ${summaryRow('Espacio', state.space || 'Pendiente', 2)}
      ${summaryRow('Menú', menu ? `${menu.name} · ${euro(menu.price)} ${menu.note ? `· ${menu.note}` : ''}` : 'Pendiente', 3)}
      ${groupStarters ? summaryRow('Entrantes al centro', groupStarters, 3) : ''}
      ${adultChoices ? summaryRow('Principales', adultChoices, 3) : ''}
      ${groupDessert ? summaryRow('Postre', groupDessert, 3) : ''}
      ${childChoices ? summaryRow('Infantiles', childChoices, 3) : ''}
      ${state.product === 'nye' ? '<div class="summary-row"><small>Fiesta incluida</small><strong>DJ Pinna · cotillón · uvas de la suerte</strong></div>' : summaryRow('Experiencias', experiences, 4)}
      ${summaryRow('Necesidades', [...state.needs, state.allergies].filter(Boolean).join(' · ') || 'Ninguna indicada', 4)}
      ${state.notes ? summaryRow('Observaciones', state.notes, 4) : ''}
      ${price ? `<div class="money"><div class="price-line"><span>MENÚS ADULTOS:${state.product === 'groups' && price.extraTotal > 0 ? ` <small>(incluye ${euro(price.extraTotal)} de suplementos)</small>` : ''}</span><strong>${euro(price.adultTotal)}</strong></div><div class="price-line"><span>MENÚS NIÑOS:</span><strong>${euro(price.childTotal)}</strong></div><div class="price-line"><span>SERVICIOS:${price.pendingService ? ' <small>(coctelería a consultar)</small>' : ''}</span><strong>${euro(price.serviceTotal)}</strong></div><div class="price-line price-total"><span>TOTAL:${price.pendingService ? ' <small>+ coctelería a consultar</small>' : price.approximateService ? ' <small>orientativo</small>' : ''}</span><strong>${euro(price.total)}</strong></div></div>` : ''}
    </div>
    <div class="summary-download"><strong>Descarga tu resumen</strong><div class="summary-download-actions"><button type="button" data-download-summary="pdf">PDF ↓</button><button type="button" data-download-summary="jpg">JPG ↓</button><button type="button" data-download-summary="both">PDF y JPG ↓</button></div></div>
    <div class="notice"><strong>Antes de enviar</strong> Al pulsar «Consultar por WhatsApp» se abrirá el chat con este resumen preparado para que lo enviéis. No se confirma ninguna reserva ni se realiza ningún cobro desde esta página.</div>
    <button class="text-button" data-back>← Volver</button>`;
}
function whatsappConsultationUrl() {
  const menu = selectedMenu();
  const item = product();
  const price = calculatePrice();
  const lines = [
    '*CONSULTA DE CELEBRACIÓN · OZ*',
    '',
    '*CONTACTO*',
    `*Nombre:* ${state.contactName.trim()}`,
    ...(state.contactPhone.trim() ? [`*Teléfono:* ${state.contactPhone.trim()}`] : []),
    ...(state.contactEmail.trim() ? [`*Correo:* ${state.contactEmail.trim()}`] : []),
    '',
    '*CELEBRACIÓN*',
    `*Tipo:* ${item.name}`,
    `*Fecha:* ${state.product === 'groups' ? `${state.date} · ${state.service}` : item.dateLabel}`,
    `*Personas:* ${state.product === 'groups' ? `${state.pax}` : `${state.adults} adultos · ${state.children} niños`}`,
    `*Espacio preferido:* ${state.space}`,
    '',
    '*MENÚ*',
    `${menu.name} · ${euro(menu.price)} ${menu.note || ''}`
  ];
  if (state.product === 'groups') {
    const group = GROUP_MENUS_2026[menu.groupType];
    const starters = menu.groupType === 'star' ? state.groupStarters.map(i => group.starters[i]?.name) : [
      ...state.groupBlock1.map(i => group.block1[i]?.name), ...state.groupBlock2.map(i => group.block2[i]?.name)
    ];
    lines.push(`*Entrantes:* ${starters.filter(Boolean).join('; ')}`);
    if (menu.groupType === 'options') lines.push(`*Postre:* ${group.desserts.find(d => d.id === state.groupDessert)?.name || ''}`);
  }
  const mains = Object.entries(state.mains).filter(([, count]) => Number(count) > 0);
  if (mains.length) lines.push('', '*PRINCIPALES*', ...mains.map(([dish, count]) => `- ${count} × ${dish}`));
  const childMains = Object.entries(state.childMains).filter(([, count]) => Number(count) > 0);
  if (childMains.length) lines.push('', '*PRINCIPALES INFANTILES*', ...childMains.map(([dish, count]) => `- ${count} × ${dish}`));
  lines.push('', '*SERVICIOS Y NECESIDADES*');
  if (state.product === 'nye') lines.push('*Fiesta incluida:* DJ Pinna, cotillón y uvas de la suerte');
  else lines.push(`*Servicios solicitados:* ${EXPERIENCES.filter(([id]) => state.experiences.includes(id)).map(([, name, rate]) => `${name} (${rate})`).join(', ') || 'Ninguno'}`);
  if (state.needs.length) lines.push(`*Necesidades:* ${state.needs.join(', ')}`);
  if (state.allergies.trim()) lines.push(`*Alergias/intolerancias:* ${state.allergies.trim()}`);
  if (state.notes.trim()) lines.push(`*Observaciones:* ${state.notes.trim()}`);
  if (price?.total != null) lines.push('', '*RESUMEN DE PRECIOS*', `*Menús adultos:* ${euro(price.adultTotal)}`, `*Menús niños:* ${euro(price.childTotal)}`, `*Servicios:* ${euro(price.serviceTotal)}`, `*TOTAL:* ${euro(price.total)}${price.pendingService ? ' + coctelería a consultar' : price.approximateService ? ' (orientativo)' : ''}`);
  lines.push('', 'Quedo pendiente de confirmar disponibilidad, condiciones y presupuesto.');
  return `https://wa.me/34605089464?text=${encodeURIComponent(lines.join('\n'))}`;
}
function summaryRow(label, value, editStep) {
  return `<div class="summary-row"><small>${escaped(label)}</small><strong>${escaped(value || 'Pendiente')}</strong><button data-edit-step="${editStep}">Editar</button></div>`;
}
function validateStep(step = state.step) {
  if (step === 0) return Boolean(state.product);
  if (step === 1) return state.product === 'groups' ? Boolean(state.eventType && state.date && !isUnavailableGroupDate(state.date) && state.service && state.pax > 0) : state.adults > 0;
  if (step === 2) return Boolean(state.space);
  if (step === 3) {
    if (!selectedMenu()) return false;
    if (state.product === 'groups') return !groupSelectionIssue(selectedMenu());
    if (state.product !== 'nye' && Object.values(state.mains).reduce((sum, count) => sum + Number(count || 0), 0) !== state.adults) return false;
    if (state.product !== 'nye' && riceSelectionIssue(DATE_MENUS_2026[state.product].mains, state.mains)) return false;
    if (state.product !== 'nye' && sharedMinimumIssue(DATE_MENUS_2026[state.product].mains, state.mains)) return false;
    if (state.product === 'nye' && state.children > 0 && Object.values(state.childMains).reduce((sum, count) => sum + Number(count || 0), 0) !== state.children) return false;
    return true;
  }
  if (step === 5) return Boolean(state.contactName.trim() && (state.contactPhone.trim() || state.contactEmail.trim()));
  return true;
}
function render() {
  if (!state.product && state.step > 0) state.step = 0;
  const renderers = [renderProductStep, renderBasics, renderSpace, renderMenu, renderExperience, renderSummary];
  stepEl.innerHTML = renderers[state.step]();
  byId('progress-label').textContent = `Paso ${state.step + 1} de 6`;
  byId('product-label').textContent = product()?.name || 'Tu celebración';
  byId('progress-bar').style.width = `${((state.step + 1) / renderers.length) * 100}%`;
  const groupIssue = state.step === 3 && state.product === 'groups' ? groupSelectionIssue(selectedMenu()) : '';
  const dateIssue = state.step === 3 && state.product && state.product !== 'groups' && state.product !== 'nye' ?
    principalCountMessage(Object.values(state.mains).reduce((sum, count) => sum + Number(count || 0), 0), state.adults) ||
    riceSelectionIssue(DATE_MENUS_2026[state.product].mains, state.mains) ||
    sharedMinimumIssue(DATE_MENUS_2026[state.product].mains, state.mains) : '';
  const issue = groupIssue || dateIssue;
  const hintEl = byId('price-hint');
  const contactIssue = state.step === 5 && !validateStep(5) ? 'Indicad nombre y teléfono o correo electrónico' : '';
  hintEl.textContent = issue ? `Para continuar: ${issue}` : contactIssue || (state.step === 3 ? 'Opciones completas · podéis continuar' : state.step >= 3 && state.step < 5 ? 'Menús y precios 2026 · consulta sin compromiso' : 'Consulta sin compromiso · no confirma reserva');
  hintEl.classList.toggle('config-hint-error', Boolean(issue || contactIssue));
  continueBtn.disabled = !validateStep();
  const labels = ['Elegir celebración','Elegir espacio','Ver menús 2026','Continuar','Revisar resumen','Consultar por WhatsApp'];
  continueBtn.innerHTML = `${labels[state.step]} <span aria-hidden="true">→</span>`;
  persistState();
}

document.addEventListener('click', event => {
  if (event.target.closest('[data-open-config]')) { openConfigurator(); return; }
  const productButton = event.target.closest('[data-product]');
  if (productButton) { openConfigurator(productButton.dataset.product); return; }
  if (event.target.closest('#close-config')) { closeConfigurator(); return; }
  if (event.target.closest('#reset-config')) { state = freshState(); render(); return; }
  if (event.target.closest('[data-back]')) { state.step = Math.max(0, state.step - 1); render(); return; }
  const edit = event.target.closest('[data-edit-step]');
  if (edit) { state.step = Number(edit.dataset.editStep); render(); stepEl.focus(); return; }
  const counterButton = event.target.closest('[data-counter]');
  if (counterButton) {
    const name = counterButton.dataset.counter;
    state[name] = Math.max(0, Number(state[name]) + Number(counterButton.dataset.delta));
    state.mains = {};
    state.childMains = {};
    render(); return;
  }
  if (event.target.closest('#continue-button')) {
    if (!validateStep()) { toast('Completa los campos necesarios para continuar.'); return; }
    if (state.step < 5) { state.step += 1; render(); stepEl.focus(); }
    else { window.location.assign(whatsappConsultationUrl()); }
  }
});

document.addEventListener('change', event => {
  const target = event.target;
  if (['eventType','space'].includes(target.name)) state[target.name] = target.value;
  else if (target.name === 'menuId') { state.menuId = target.value; state.mains = {}; state.childMains = {}; state.groupStarters = []; state.groupBlock1 = []; state.groupBlock2 = []; state.groupDessert = ''; }
  else if (target.name === 'groupDessert') state.groupDessert = target.value;
  else if (target.dataset.groupChoice != null) {
    const key = target.dataset.groupChoice;
    const index = Number(target.value);
    const required = key === 'groupStarters' ? 3 : 2;
    if (target.checked && state[key].length >= required) {
      target.checked = false;
      return;
    }
    state[key] = target.checked ? [...state[key], index] : state[key].filter(value => value !== index);
  }
  else if (target.id === 'event-date') {
    if (isUnavailableGroupDate(target.value)) {
      state.date = '';
      target.value = '';
      toast('Esa fecha no está disponible. Elegid otro día.');
    } else state.date = target.value;
  }
  else if (target.id === 'service') state.service = target.value;
  else if (target.dataset.mainQty != null) {
    const key = target.dataset.mainType;
    const menu = state.product === 'groups' ? GROUP_MENUS_2026[selectedMenu().groupType] : DATE_MENUS_2026[state.product];
    const items = state.product === 'groups' ? menu.mains.map(item => item.name) : key === 'childMains' ? menu.child.mains : menu.mains;
    const expected = state.product === 'groups' ? state.pax : key === 'childMains' ? state.children : state.adults;
    const item = items[Number(target.dataset.mainQty)];
    let nextCount = Math.min(expected, Math.max(0, Number(target.value) || 0));
    if (item && exceedsRiceTypeLimit(items, state[key], item, nextCount)) {
      target.value = '0';
      toast('Solo podéis elegir 2 arroces diferentes por mesa');
      return;
    }
    if (item && requiresTwoPeople(item) && nextCount === 1) {
      nextCount = 2;
      target.value = '2';
      toast('La petición mínima de este plato es para 2 personas. Hemos ajustado la cantidad a 2.');
    }
    if (item) state[key][item] = nextCount;
  } else if (target.dataset.experience != null) {
    state.experiences = target.checked ? [...state.experiences, target.value] : state.experiences.filter(item => item !== target.value);
  } else if (target.dataset.need != null) {
    state.needs = target.checked ? [...state.needs, target.value] : state.needs.filter(item => item !== target.value);
  }
  render();
});

document.addEventListener('input', event => {
  if (event.target.dataset.mainQty != null && state.product === 'groups' && selectedMenu()) {
    const items = GROUP_MENUS_2026[selectedMenu().groupType].mains.map(item => item.name);
    const item = items[Number(event.target.dataset.mainQty)];
    const nextCount = Math.min(state.pax, Math.max(0, Number(event.target.value) || 0));
    if (item && exceedsRiceTypeLimit(items, state.mains, item, nextCount)) {
      event.target.value = '0';
      toast('Solo podéis elegir 2 arroces diferentes por mesa');
      return;
    }
    if (item) {
      state.mains[item] = nextCount;
      const total = Object.values(state.mains).reduce((sum, count) => sum + Number(count || 0), 0);
      const section = event.target.closest('.menu-section');
      const progress = section.querySelector('[data-main-progress]');
      const validation = section.querySelector('[data-main-validation]');
      progress.textContent = `${total}/${state.pax}`;
      validation.textContent = principalCountMessage(total, state.pax);
      validation.hidden = total === state.pax;
      const issue = groupSelectionIssue(selectedMenu());
      const hintEl = byId('price-hint');
      hintEl.textContent = issue ? `Para continuar: ${issue}` : 'Opciones completas · podéis continuar';
      hintEl.classList.toggle('config-hint-error', Boolean(issue));
      continueBtn.disabled = Boolean(issue);
      persistState();
      return;
    }
  }
  if (event.target.id === 'allergies' || event.target.id === 'notes') {
    state[event.target.id] = event.target.value;
    persistState();
  }
  if (['contactName', 'contactPhone', 'contactEmail'].includes(event.target.id)) {
    state[event.target.id] = event.target.value;
    continueBtn.disabled = !validateStep(5);
    const hintEl = byId('price-hint');
    hintEl.textContent = continueBtn.disabled ? 'Indicad nombre y teléfono o correo electrónico' : 'Consulta sin compromiso · no confirma reserva';
    hintEl.classList.toggle('config-hint-error', continueBtn.disabled);
    persistState();
  }
});
window.addEventListener('keydown', event => { if (event.key === 'Escape' && !configEl.hidden) closeConfigurator(); });

const heroMotion = document.querySelector('.hero-motion');
if (heroMotion && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) {
  const startHeroMotion = () => {
    if (heroMotion.dataset.started) return;
    heroMotion.dataset.started = 'true';
    heroMotion.src = heroMotion.dataset.src;
    heroMotion.addEventListener('playing', () => heroMotion.classList.add('is-playing'), { once: true });
    heroMotion.load();
    heroMotion.play().catch(() => {});
  };
  if ('IntersectionObserver' in window) {
    const heroObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        heroObserver.disconnect();
        startHeroMotion();
      }
    });
    heroObserver.observe(heroMotion);
  } else startHeroMotion();
}
