<script>
	import Roles from '$lib/Roles/Roles.svelte';
	import { experience } from '$lib/data/experience.js';
</script>

<svelte:head>
	<title>Experience · Luis Reyero</title>
</svelte:head>

<main>
	<h1>Experience</h1>
	<Roles items={experience} />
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
