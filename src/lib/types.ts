export type CanonicalBook = {
  id: number;
  title: string;
  author: string;
  year: number;
};

export type Book = CanonicalBook & {
  read: boolean;
};

export type BookList = {
    name: string;
    books: Book[];
}