# Modern Library UI

A **Svelte 5** front-end for the *Modern Library Top 100 Novels of the 20th Century*.  
View, sort, and mark books as read directly in your browser. This project showcases **Svelte 5 runes, derived state, and reactive cookies**.

---

## Features

- Display the Modern Library Top 100 novels
- Sort by **Rank, Title, Author, or Year** by clicking headers
- Click a row to mark a book as **read**
- Persist read books using **cookies**
- Mobile-friendly

---

## Getting Started

### Prerequisites

- Node.js ≥ 20  
- npm or pnpm

### Install

```bash
git clone git@github.com:dgoelitz/winning-books.git
cd winning-books
npm install
npm run dev -- --open
```

---

## The Purpose and Future
I always wanted an easy way to view this list, that I've been working through reading for years. Now if I'm at a library or bookstore, I can pull it up on my phone and remind myself what's there. I particularly like the feature of sorting by authors so I can go directly to an author on the shelf if they have multiple books on the list and see what I can find. I'd love to add other lists of books to the app, like Pulitzer prize winners. I imagine a dropdown that switches between lists and read states persisting between lists for books that appear on multiple lists. I'd also like to add an API intergration to flex those skills, perhaps call an endpoint to find a description of a chosen book.
