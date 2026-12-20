<script>
	import { onMount } from 'svelte';

	export let words = [];
	export let color = 'white';

	let index = 0;
	let still = false;

	onMount(() => {
		const query = window.matchMedia('(prefers-reduced-motion: reduce)');
		still = query.matches;
		const timer = setInterval(() => {
			if (!still) index = (index + 1) % words.length;
		}, 1000);
		return () => clearInterval(timer);
	});
</script>

<span class="changer" style="color: {color}">
	<!-- hidden copies keep the width of the longest word -->
	{#each words as word}
		<span class="ghost" aria-hidden="true">{word}</span>
	{/each}
	{#key index}
		<span class="word" class:fade={!still}>{words[index]}</span>
	{/key}
</span>

<style>
	.changer {
		display: inline-grid;
		vertical-align: baseline;
	}

	.ghost,
	.word {
		grid-area: 1 / 1;
		white-space: nowrap;
	}

	.ghost {
		visibility: hidden;
	}

	.fade {
		animation: fade 0.3s;
	}

	@keyframes fade {
		from {
			opacity: 0;
		}
	}
</style>
