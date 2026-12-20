<script>
	import TextChanger from '$lib/TextChanger/TextChanger.svelte';
	import Photo from '$lib/Photo/Photo.svelte';

	// put your picture in static/me/ and set it here, e.g. '/me/photo.webp'
	const photoSrc = null;

	const words = [
		'ventana',
		'fenêtre',
		'окно',
		'窗口',
		'finestra',
		'raam',
		'Fenster',
		'oyna',
		'vindu',
		'窓',
		'fereastră',
		'window',
		'fönster'
	];
</script>

<svelte:head>
	<title>Luis Reyero</title>
	<meta name="description" content="Luis Reyero - developer portfolio" />
</svelte:head>

<main id="home">
	<div class="text">
		<p class="intro">Hello, it's me</p>
		<h1>Luis Reyero</h1>
		<p class="role">developer</p>
		<p class="window">
			and this is my <TextChanger color="var(--text-3)" {words} /><br />to the world
		</p>
	</div>
	<Photo src={photoSrc} />
</main>

<style>
	#home {
		display: grid;
		grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
		align-items: center;
		gap: clamp(2rem, 5vw, 6rem);
		min-height: 100dvh;
		padding: var(--page-padding);
		padding-left: calc(var(--page-padding) + 2vw);
		box-sizing: border-box;
	}

	p,
	h1 {
		margin: 0;
	}

	.intro {
		font-size: clamp(1.4rem, 3vw, 2.8rem);
	}

	h1 {
		font-size: clamp(2.8rem, 8vw, 7rem);
		line-height: 1.05;
		overflow-wrap: anywhere;
	}

	.role,
	.window {
		font-size: clamp(1.5rem, 3.6vw, 3.4rem);
	}

	.role {
		color: var(--text-3);
	}

	.window {
		margin-top: 2.5rem;
		color: var(--text-1);
	}

	#home :global(.photo) {
		width: min(100%, 62dvh);
		justify-self: center;
	}

	@media (max-width: 1100px) {
		#home {
			grid-template-columns: minmax(0, 1fr);
			align-content: center;
			padding-left: var(--page-padding);
		}

		h1 {
			font-size: clamp(2.6rem, 10vw, 6rem);
		}

		.intro {
			font-size: clamp(1.4rem, 4vw, 2.2rem);
		}

		.role,
		.window {
			font-size: clamp(1.5rem, 5.5vw, 3rem);
		}

		#home :global(.photo) {
			width: min(100%, 26rem);
			justify-self: start;
		}
	}
</style>
