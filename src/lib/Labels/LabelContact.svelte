<script>
	export let Icon;
	export let label;
	export let link;
	export let download = false;
</script>

<div class="label">
	<a
		class="square"
		href={link}
		download={download ? '' : null}
		target={link.startsWith('http') ? '_blank' : null}
		rel="noopener noreferrer"
	>
		<span class="square-icon"
			><svelte:component this={Icon} color="var(--text)" size="2.3rem" /></span
		>
		{label}
	</a>
</div>

<style>
	.label {
		display: flex;
		align-items: center;
		padding-right: 16px;
	}

	.square {
		position: relative;
		width: clamp(10rem, 55vw, 190px);
		height: 70px;
		padding-left: 12px;
		border-radius: var(--radius);
		background-color: var(--ink);
		display: flex;
		align-items: center;
		gap: 26px;
		transition: transform 0.3s;
		text-decoration: none;
		color: var(--text);
	}

	.square:hover {
		transform: scale(1.15);
	}

	.square-icon {
		display: flex;
		transition: transform 0.3s;
	}

	.square:hover .square-icon {
		transform: rotate(360deg);
	}

	.square:focus-visible {
		outline: 2px solid var(--text);
		outline-offset: 4px;
	}

	.square::after {
		content: '';
		position: absolute;
		left: calc(100% - 2px);
		top: 50%;
		width: 18px;
		height: 30px;
		margin-top: -15px;
		background-color: var(--ink);
		clip-path: polygon(100% 50%, 0 0, 0 100%);
		transition: width 0.3s;
	}

	.square:hover::after,
	.square:focus-visible::after {
		width: 28px;
	}
</style>
