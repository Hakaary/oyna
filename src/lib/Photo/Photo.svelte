<script>
	export let src = null;
	export let alt = 'Luis Reyero';
</script>

<div class="photo">
	{#if src}
		<img {src} {alt} />
	{/if}
</div>

<style>
	.photo {
		aspect-ratio: 4 / 5;
		border-radius: var(--radius);
		overflow: hidden;
		background: linear-gradient(30deg, var(--bg-3), transparent 70%), var(--bg-4);
	}

	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
</style>
