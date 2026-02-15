<script lang="ts">
    import type { Book } from '$lib/types';
    import BookRow from './BookRow.svelte';

    let { books = $bindable() }: { books: Book[] } = $props();

    let sortKey = $state<keyof Book>('id');
    let sortDirection = $state<'asc' | 'desc'>('asc');

    const sortedBooks = $derived(
        [...(books ?? [])].sort((a, b) => {
            const A = a[sortKey];
            const B = b[sortKey];
            let res: number;

        if (typeof A === 'number' && typeof B === 'number') {
            res = A - B;
        } else {
            res = String(A).localeCompare(String(B));
        }

            return sortDirection === 'asc' ? res : -res;
        })
    );

    function sortBy(key: keyof Book) {
        if (sortKey === key) {
            sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
        } else {
            sortKey = key;
            sortDirection = 'asc';
        }
    }

    function toggle(id: number) {
        books = books.map(b =>
            b.id === id ? { ...b, read: !b.read } : b
        );
    }
</script>

<table>
    <thead>
        <tr>
        <th onclick={() => sortBy('id')}>Rank</th>
        <th onclick={() => sortBy('title')}>Title</th>
        <th onclick={() => sortBy('author')}>Author</th>
        <th onclick={() => sortBy('year')}>Year</th>
        </tr>
    </thead>

    <tbody>
        {#each sortedBooks as book}
            <BookRow {book} onToggle={() => toggle(book.id)} />
        {/each}
    </tbody>
</table>

<style>
    table {
        border-collapse: collapse;
        width: 100%;
    }

    th {
        border: 2px solid #ddd;
        padding: 0.5rem;
        text-align: left;
        background: #f4f4f4;
    }

    th:hover {
        cursor: pointer;
    }
</style>
