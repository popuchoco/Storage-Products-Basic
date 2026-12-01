import test from 'node:test';
import assert from 'node:assert/strict';
import { BYTES_PER_MIB, createRangeChunks, createResumeRange } from '../assets/js/core/ranges.js';

test('parallel ranges cover the complete file without gaps or overlap', () => {
  const fileSizeMiB = 2400;
  for (const count of [2, 3, 4, 6]) {
    const chunks = createRangeChunks(fileSizeMiB, count);
    assert.equal(chunks.length, count);
    assert.equal(chunks[0].startByte, 0);
    assert.equal(chunks.at(-1).endByte, fileSizeMiB * BYTES_PER_MIB - 1);
    for (let index = 1; index < chunks.length; index += 1) {
      assert.equal(chunks[index].startByte, chunks[index - 1].endByte + 1);
    }
  }
});

test('resume range begins at the retained byte offset and reaches EOF', () => {
  const range = createResumeRange(2400, 40);
  assert.equal(range.offsetMiB, 960);
  assert.equal(range.startByte, 960 * BYTES_PER_MIB);
  assert.equal(range.endByte, 2400 * BYTES_PER_MIB - 1);
  assert.equal(range.totalBytes, 2400 * BYTES_PER_MIB);
});

test('range helpers accept valid boundaries and reject invalid input', () => {
  assert.equal(createResumeRange(1, 0).startByte, 0);
  assert.equal(createResumeRange(1, 100).endByte, BYTES_PER_MIB - 1);
  assert.throws(() => createRangeChunks(10, 0), RangeError);
  assert.throws(() => createRangeChunks(2, 3), RangeError);
  assert.throws(() => createResumeRange(10, 101), RangeError);
});
