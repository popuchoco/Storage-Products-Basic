function assertUniqueIds(items, label) {
  const ids = items.map(({ id }) => id);
  if (ids.some((id) => typeof id !== 'string' || id.length === 0)) {
    throw new TypeError(`${label} entries must have a non-empty string id.`);
  }
  if (new Set(ids).size !== ids.length) throw new Error(`${label} ids must be unique.`);
}

export function validateMediaCatalog(items) {
  assertUniqueIds(items, 'Media');
  for (const item of items) {
    for (const field of ['category', 'era', 'mark', 'title', 'english', 'summary', 'copy', 'write', 'access', 'caption', 'note']) {
      if (typeof item[field] !== 'string' || item[field].trim() === '') {
        throw new TypeError(`Media ${item.id} requires a non-empty ${field}.`);
      }
    }
    if (!Array.isArray(item.layers) || item.layers.length === 0) {
      throw new TypeError(`Media ${item.id} requires at least one layer.`);
    }
    assertUniqueIds(item.layers, `Media ${item.id} layer`);
    for (const layer of item.layers) {
      if (typeof layer.name !== 'string' || typeof layer.detail !== 'string') {
        throw new TypeError(`Media ${item.id} layers require name and detail strings.`);
      }
    }
  }
  return items;
}

export function validateProtocolCatalog(items) {
  assertUniqueIds(items, 'Protocol');
  for (const item of items) {
    for (const field of ['label', 'name', 'category', 'layer', 'how']) {
      if (typeof item[field] !== 'string' || item[field].trim() === '') {
        throw new TypeError(`Protocol ${item.id} requires a non-empty ${field}.`);
      }
    }
    if (!Array.isArray(item.sequence) || item.sequence.length === 0) {
      throw new TypeError(`Protocol ${item.id} requires an operation sequence.`);
    }
    if (!Array.isArray(item.details) || item.details.length === 0 || item.details.some(({ label, value }) => !label || !value)) {
      throw new TypeError(`Protocol ${item.id} requires labelled detail entries.`);
    }
  }
  return items;
}

export function validateGlossaryCatalog(items) {
  assertUniqueIds(items, 'Glossary');
  for (const item of items) {
    for (const field of ['term', 'english', 'category', 'definition']) {
      if (typeof item[field] !== 'string' || item[field].trim() === '') {
        throw new TypeError(`Glossary ${item.id} requires a non-empty ${field}.`);
      }
    }
    if (!Array.isArray(item.links) || item.links.length === 0 || item.links.some(({ label, href }) => !label || !href)) {
      throw new TypeError(`Glossary ${item.id} requires labelled page links.`);
    }
  }
  return items;
}

