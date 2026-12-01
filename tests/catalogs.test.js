import test from 'node:test';
import assert from 'node:assert/strict';
import { media } from '../assets/js/data/media.js';
import { protocols } from '../assets/js/data/protocols.js';
import { deviceDrawings } from '../assets/js/data/device-drawings.js';
import { glossary } from '../assets/js/data/glossary.js';
import { validateMediaCatalog, validateProtocolCatalog } from '../assets/js/core/catalog.js';
import { validateGlossaryCatalog } from '../assets/js/core/catalog.js';
import { escapeHTML } from '../assets/js/core/dom.js';

test('media catalogue follows one normalized schema with unique layer ids', () => {
  assert.equal(media.length, 9);
  assert.equal(validateMediaCatalog(media), media);
  assert.equal(new Set(media.map(({ id }) => id)).size, media.length);
  for (const item of media) {
    assert.ok(item.category);
    assert.ok(item.layers.length >= 4);
    assert.equal(new Set(item.layers.map(({ id }) => id)).size, item.layers.length);
    assert.deepEqual(Object.keys(item.layers[0]).sort(), ['detail', 'id', 'name']);
  }
  assert.deepEqual(Object.keys(deviceDrawings).sort(), media.map(({ id }) => id).sort());
  assert.ok(Object.values(deviceDrawings).every((drawing) => drawing.includes('<g>') && drawing.includes('</g>')));
});

test('protocol catalogue has consistent steps and labelled details', () => {
  assert.equal(protocols.length, 6);
  assert.equal(validateProtocolCatalog(protocols), protocols);
  assert.deepEqual(protocols.map(({ id }) => id), ['smb', 'cifs', 'nfs', 'ftp', 'webdav', 'iscsi']);
  for (const protocol of protocols) {
    assert.ok(protocol.sequence.length >= 3);
    assert.ok(protocol.details.every(({ label, value }) => label && value));
  }
});

test('glossary uses normalized entries and links to existing atlas sections', () => {
  assert.ok(glossary.length >= 30);
  assert.equal(validateGlossaryCatalog(glossary), glossary);
  assert.equal(new Set(glossary.map(({ id }) => id)).size, glossary.length);
  assert.deepEqual([...new Set(glossary.map(({ category }) => category))], ['儲存媒介與裝置', '網路協定與資料流', '資料傳輸與下載', '備份與可靠性']);
  for (const item of glossary) {
    assert.ok(item.links.length > 0);
    assert.ok(item.links.every(({ href }) => /^index\.html#(media|protocols|flow|range|backup)$/.test(href)));
  }
});

test('catalogue validators reject duplicate or incomplete records', () => {
  assert.throws(() => validateMediaCatalog([{ ...media[0] }, { ...media[0] }]), /unique/);
  assert.throws(() => validateProtocolCatalog([{ id: 'bad' }]), /requires a non-empty/);
  assert.throws(() => validateGlossaryCatalog([{ id: 'bad', term: '測試' }]), /requires a non-empty/);
});

test('HTML interpolation escapes all markup-significant characters', () => {
  assert.equal(escapeHTML(`<img src="x" onerror='x'>&`), '&lt;img src=&quot;x&quot; onerror=&#39;x&#39;&gt;&amp;');
});
