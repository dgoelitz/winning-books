import rawBooks from './modern-library.json';
import type { CanonicalBook } from '$lib/types';

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function toCanonicalBook(b: unknown): CanonicalBook {
  if (!isObject(b)) {
    throw new Error('Invalid book: not an object');
  }

  const { rank, title, author, year } = b;

  if (
    typeof rank !== 'number' &&
    typeof rank !== 'string'
  ) {
    throw new Error('Invalid rank');
  }

  if (typeof title !== 'string') {
    throw new Error('Invalid title');
  }

  if (typeof author !== 'string') {
    throw new Error('Invalid author');
  }

  if (typeof year !== 'number') {
    throw new Error('Invalid year');
  }

  return {
    id: Number(rank),
    title,
    author,
    year
  };
}

export const modernLibrary: CanonicalBook[] =
  rawBooks.map(toCanonicalBook);