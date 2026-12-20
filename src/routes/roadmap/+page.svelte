<script>
	import Roles from '$lib/Roles/Roles.svelte';
	import { roadmap } from '$lib/data/roadmap.js';
</script>

<svelte:head>
	<title>Roadmap · Luis Reyero</title>
</svelte:head>

<main>
	<h1>My roadmap</h1>
	<Roles items={roadmap} />
</main>

<style>
	main {
		padding: 0;
	}

	h1 {
		position: absolute;
		clip-path: inset(50%);
	}

	@media (min-width: 1101px) {
		main {
			height: 100dvh;
		}
	}

	@media (max-width: 768px) {
		main {
			padding-bottom: var(--nav-height);
		}
	}
</style>
