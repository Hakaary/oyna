<script>
	export let color = 'white';
</script>

<!-- fixed backdrop (page colour + shape): part of the root, which doesn't animate, so it stays put while pages slide over it -->
<div class="backdrop" aria-hidden="true">
	<div class="home-shape" style="background-color: {color};"></div>
</div>

<style>
	.backdrop {
		position: fixed;
		inset: 0;
		background: var(--surface);
		pointer-events: none;
		z-index: -1;
	}

	.home-shape {
		/* the edge keeps the same angle at any size, passing through the middle at 60% of the height */
		--slope: 0.25;
		position: absolute;
		inset: 0;
		clip-path: polygon(
			0 0,
			100% 0,
			100% calc(60% - 50vw * var(--slope)),
			0 calc(60% + 50vw * var(--slope))
		);
	}
</style>
