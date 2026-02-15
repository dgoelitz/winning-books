<script lang="ts">
    import type { Book } from '$lib/types';

    let { book, onToggle }: { book: Book; onToggle: () => void } = $props();

    const { id, title, author, year, read } = $derived(book);
</script>

<tr
    onclick={() => onToggle()}
    class:is-read={read}
>
    <td>{id}</td>
    <td>{title}</td>
    <td>{author}</td>
    <td>{year}</td>
</tr>

<style>
    tr {
        cursor: pointer;
        transition: background-color 0.15s ease;
        background-color: #ffffff;
    }

    tr:hover {
        background-color: #f8fafc;
    }

    .is-read {
        background-color: #fef2f2; 
        color: #991b1b;
    }

    .is-read:hover {
        background-color: #fee2e2;
    }

    td {
        border-bottom: 1px solid #e2e8f0;
        padding: 0.75rem 1rem;
        text-align: left;
    }

    .is-read td:first-child {
        border-left: 4px solid #ef4444;
    }
</style>