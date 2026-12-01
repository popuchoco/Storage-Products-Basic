export const BYTES_PER_MIB = 1024 ** 2;
export const FILE_SIZE_MIB = 2400;
export const RESUME_CHUNK_COUNT = 4;
export const PARALLEL_PROGRESS_PERCENT = 55;

function assertPositiveInteger(value, label) {
  if (!Number.isInteger(value) || value <= 0) throw new RangeError(`${label} must be a positive integer.`);
}

export function createRangeChunks(fileSizeMiB, count) {
  assertPositiveInteger(fileSizeMiB, 'File size');
  assertPositiveInteger(count, 'Chunk count');
  if (count > fileSizeMiB) throw new RangeError('Chunk count cannot exceed the file size in MiB.');

  return Array.from({ length: count }, (_, index) => {
    const startMiB = Math.floor((fileSizeMiB * index) / count);
    const endExclusiveMiB = Math.floor((fileSizeMiB * (index + 1)) / count);
    const startByte = startMiB * BYTES_PER_MIB;
    const endByte = endExclusiveMiB * BYTES_PER_MIB - 1;
    return { index, startMiB, endMiB: endExclusiveMiB - 1, startByte, endByte };
  });
}

export function createResumeRange(fileSizeMiB, downloadedPercent) {
  assertPositiveInteger(fileSizeMiB, 'File size');
  if (!Number.isFinite(downloadedPercent) || downloadedPercent < 0 || downloadedPercent > 100) {
    throw new RangeError('Downloaded percentage must be between 0 and 100.');
  }
  const totalBytes = fileSizeMiB * BYTES_PER_MIB;
  const offsetMiB = Math.round((fileSizeMiB * downloadedPercent) / 100);
  const startByte = offsetMiB * BYTES_PER_MIB;
  return { offsetMiB, startByte, endByte: totalBytes - 1, totalBytes };
}

