<script lang="ts">
	import { page } from '$app/state';
	import Crest from '$lib/components/Crest.svelte';
</script>

<svelte:head><title>Not found — Tendercare Comprehensive College</title></svelte:head>

<div class="directory-page" style="text-align:center;padding-top:3rem">
	<Crest size="4rem" />
	{#if page.status === 404}
		<h1>Page not found</h1>
		<p>This link does not lead to a student's results. Find the student in the directory instead.</p>
	{:else}
		<h1>Something went wrong</h1>
		<p>Please try again in a moment.</p>
	{/if}
	<p><a href="/">Go to the Student Directory</a></p>
</div>
