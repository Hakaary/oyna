<script>
	export let color = 'white';
</script>

<div class="home-shape" style="background-color: {color};" aria-hidden="true"></div>

<style>
	.home-shape {
		/* the edge keeps the same angle at any size, passing through the middle at 60% of the height */
		--slope: 0.25;
		position: fixed;
		inset: 0;
		clip-path: polygon(
			0 0,
			100% 0,
			100% calc(60% - 50vw * var(--slope)),
			0 calc(60% + 50vw * var(--slope))
		);
		opacity: 25%;
		pointer-events: none;
		z-index: -1;
	}
</style>
