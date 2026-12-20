<script>
	import Timeline from '$lib/Timeline/Timeline.svelte';
	import { education } from '$lib/data/education.js';
</script>

<svelte:head>
	<title>Education · Luis Reyero</title>
</svelte:head>

<main>
	<h1>My <span>education...</span></h1>
	<Timeline items={education} />
</main>

<style>
	h1 {
		margin: 2rem 0;
		font-size: 2.5rem;
		font-weight: 500;
		color: var(--text-1);
	}

	span {
		color: var(--text-3);
	}

	main {
		max-width: 50rem;
	}
</style>
