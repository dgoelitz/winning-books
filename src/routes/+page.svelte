<script lang="ts">
    import type { Book } from '$lib/types';
    import BookTable from '$lib/components/BookTable.svelte';

    let { data } = $props();

    let books = $state<Book[]>(data.books ?? []);

    // Ensures safety despite warning
    $effect(() => {
        books = data.books ?? [];
    });

    $effect(() => {
        if (!books.length) return;
        
        const readIds = books
            .filter(b => b.read)
            .map(b => b.id);

        document.cookie = `readBooks=${JSON.stringify(readIds)}; path=/; max-age=31536000`;
    });
</script>

<h1>Modern Library Top 100 Novels of the 20th Century</h1>
<p>Click a column header to sort. Click a row to mark as read.</p>

<BookTable bind:books />
