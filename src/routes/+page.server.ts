import { modernLibrary } from '$lib/data/modern-library';
import type { Book } from '$lib/types';

export function load({ cookies }) {
  const readCookie = cookies.get('readBooks');
  let readIds: number[] = [];

  if (readCookie) {
    try {
      readIds = JSON.parse(readCookie);
      if (!Array.isArray(readIds)) readIds = [];
    } catch {
      readIds = [];
    }
  }

  const books: Book[] = modernLibrary.map(book => ({
    ...book,
    read: readIds.includes(book.id)
  }));

  return { books };
}
