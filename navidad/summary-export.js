function summaryExportLines() {
  const menu = selectedMenu();
  const event = product();
  const price = calculatePrice();
  const group = state.product === 'groups' && menu ? GROUP_MENUS_2026[menu.groupType] : null;
  const starters = group ? (menu.groupType === 'star' ? state.groupStarters.map(i => group.starters[i]?.name) : [...state.groupBlock1.map(i => group.block1[i]?.name), ...state.groupBlock2.map(i => group.block2[i]?.name)]).filter(Boolean) : [];
  const mains = Object.entries(state.mains).filter(([, count]) => Number(count) > 0).map(([dish, count]) => `${count} x ${dish}`);
  const childMains = Object.entries(state.childMains).filter(([, count]) => Number(count) > 0).map(([dish, count]) => `${count} x ${dish}`);
  const services = state.product === 'nye' ? ['DJ Pinna, cotillón y uvas incluidos'] : EXPERIENCES.filter(([id]) => state.experiences.includes(id)).map(([, name, rate]) => `${name}: ${rate}`);
  const rows = [
    ['Nombre', state.contactName],
    ...(state.contactPhone ? [['Teléfono', state.contactPhone]] : []),
    ...(state.contactEmail ? [['Correo', state.contactEmail]] : []),
    ['Celebración', `${event.name} - ${state.product === 'groups' ? `${state.date} - ${state.service}` : event.dateLabel}`],
    ['Personas', state.product === 'groups' ? `${state.pax} personas` : `${state.adults} adultos, ${state.children} niños`],
    ['Espacio', state.space],
    ['Menú', `${menu.name} - ${euro(menu.price)} por adulto${menu.note ? ` - ${menu.note}` : ''}`],
    ...(starters.length ? [['Entrantes', starters.join('; ')]] : []),
    ...(mains.length ? [['Principales', mains.join('; ')]] : []),
    ...(group ? [['Postre', menu.groupType === 'options' ? group.desserts.find(d => d.id === state.groupDessert)?.name : group.dessert]] : []),
    ...(childMains.length ? [['Infantiles', childMains.join('; ')]] : []),
    ['Servicios', services.join('; ') || 'Sin seleccionar'],
    ['Necesidades', [...state.needs, state.allergies].filter(Boolean).join('; ') || 'Ninguna indicada'],
    ...(state.notes ? [['Observaciones', state.notes]] : []),
    ['MENÚS ADULTOS', euro(price.adultTotal)],
    ['MENÚS NIÑOS', euro(price.childTotal)],
    ['SERVICIOS', euro(price.serviceTotal)],
    ['TOTAL', `${euro(price.total)}${price.pendingService ? ' + coctelería a consultar' : price.approximateService ? ' (orientativo)' : ''}`]
  ];
  const lines = ['OZ gastroclub  |  NAVIDAD 2026', 'RESUMEN DE LA CELEBRACIÓN', ''];
  for (const [label, value] of rows) {
    lines.push(...wrapSummaryText(`${label}: ${value || 'Pendiente'}`, 94), '');
  }
  lines.push('Consulta sin compromiso. No confirma reserva ni disponibilidad.');
  return lines;
}

function wrapSummaryText(value, maxLength) {
  const words = String(value).replace(/\s+/g, ' ').trim().split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    if (line && `${line} ${word}`.length > maxLength) { lines.push(line); line = word; }
    else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  return lines;
}

function summaryFileName(extension) {
  return `oz-resumen-${state.product}-${new Date().toISOString().slice(0, 10)}.${extension}`;
}

function saveSummaryBlob(blob, extension) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = summaryFileName(extension);
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

function makeSummaryPdf(lines) {
  const clean = value => String(value).replace(/€/g, 'EUR').replace(/[·–—]/g, '-').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/×/g, 'x').replace(/[^\x20-\xFF]/g, '?');
  const pdfLiteral = value => clean(value).replace(/[\\()]/g, '\\$&');
  const pages = [];
  for (let i = 0; i < lines.length; i += 43) pages.push(lines.slice(i, i + 43));
  const objects = [];
  objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
  objects[2] = `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${4 + i * 2} 0 R`).join(' ')}] >>`;
  objects[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
  pages.forEach((page, index) => {
    const pageId = 4 + index * 2;
    const contentId = pageId + 1;
    objects[pageId] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${contentId} 0 R >>`;
    const stream = page.map((line, lineIndex) => `BT /F1 ${lineIndex < 2 && index === 0 ? 15 : 10} Tf 45 ${792 - lineIndex * 17} Td (${pdfLiteral(line)}) Tj ET`).join('\n') + '\n';
    objects[contentId] = `<< /Length ${stream.length} >>\nstream\n${stream}endstream`;
  });
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (let i = 1; i < objects.length; i++) {
    offsets[i] = pdf.length;
    pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let i = 1; i < objects.length; i++) pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return new Blob([Uint8Array.from(pdf, character => character.charCodeAt(0) & 255)], { type: 'application/pdf' });
}

function makeSummaryJpg(lines) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 170 + lines.length * 32;
  const context = canvas.getContext('2d');
  context.fillStyle = '#f7f6f1';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = '#d5702c';
  context.fillRect(0, 0, canvas.width, 12);
  lines.forEach((line, index) => {
    context.fillStyle = index < 2 ? '#d5702c' : '#181914';
    context.font = index < 2 ? 'bold 32px Arial' : '24px Arial';
    context.fillText(line, 64, 95 + index * 32, canvas.width - 128);
  });
  return new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.94));
}

document.addEventListener('click', async event => {
  const button = event.target.closest('[data-download-summary]');
  if (!button) return;
  const lines = summaryExportLines();
  const format = button.dataset.downloadSummary;
  if (format === 'pdf' || format === 'both') saveSummaryBlob(makeSummaryPdf(lines), 'pdf');
  if (format === 'jpg' || format === 'both') {
    const image = await makeSummaryJpg(lines);
    if (image) saveSummaryBlob(image, 'jpg');
  }
});
