<script>
	import LabelProject from '$lib/Labels/LabelProject.svelte';
	import { projects } from '$lib/data/projects.js';
</script>

<svelte:head>
	<title>Projects · Luis Reyero</title>
</svelte:head>

<main id="projects">
	<h1>Projects</h1>
	<ul class="projects-list">
		{#each projects as project}
			<li class="projects-list-element">
				<LabelProject {...project} />
			</li>
		{/each}
	</ul>
</main>

<style>
	#projects {
		padding: 0;
	}

	h1 {
		position: absolute;
		clip-path: inset(50%);
	}

	.projects-list {
		min-height: 100dvh;
		list-style: none;
		display: flex;
		flex-direction: column;
	}

	.projects-list-element {
		display: flex;
		flex: 1 1 0;
		min-height: 10.5rem;
	}

	/* same tones as the page background, so the rows blend with it */
	.projects-list-element:nth-child(odd) {
		--tone: var(--rust-dim);
		--colour: color-mix(in srgb, var(--tone) 75%, transparent);
		--colour-hover: color-mix(
			in srgb,
			color-mix(in srgb, var(--rust) 38%, var(--surface)) 80%,
			transparent
		);
	}

	.projects-list-element:nth-child(even) {
		--tone: var(--surface);
		--colour: color-mix(in srgb, var(--tone) 90%, transparent);
		--colour-hover: color-mix(
			in srgb,
			color-mix(in srgb, var(--surface) 85%, black) 94%,
			transparent
		);
	}

	/* hovered row grows over its neighbours without moving them */
	@media (min-width: 769px) {
		.projects-list-element {
			--grow: 0.8rem;
			position: relative;
		}

		.projects-list-element :global(.project-link) {
			position: absolute;
			top: 0;
			bottom: 0;
			left: 0;
			right: 0;
			width: auto;
			clip-path: inset(0);
			transition:
				top 0.3s,
				bottom 0.3s,
				clip-path 0.3s,
				z-index 0s 0.3s;
		}

		.projects-list-element :global(.project-link:hover),
		.projects-list-element :global(.project-link:focus-visible) {
			--shift: var(--grow);
			z-index: 1;
			top: calc(var(--grow) * -1);
			bottom: calc(var(--grow) * -1);
			transition:
				top 0.3s,
				bottom 0.3s;
		}

		.projects-list-element:first-child :global(.project-link:hover),
		.projects-list-element:first-child :global(.project-link:focus-visible) {
			--shift: 0px;
			top: 0;
		}

		.projects-list-element:last-child :global(.project-link:hover),
		.projects-list-element:last-child :global(.project-link:focus-visible) {
			bottom: 0;
		}

		/* cut away the part of the neighbours that the grown row covers, so it never shows through */
		:global(
				.projects-list-element:has(
						+ .projects-list-element :is(.project-link:hover, .project-link:focus-visible)
					)
					.project-link
			) {
			clip-path: inset(0 0 var(--grow) 0);
		}

		:global(
				.projects-list-element:has(:is(.project-link:hover, .project-link:focus-visible))
					+ .projects-list-element
					.project-link
			) {
			clip-path: inset(var(--grow) 0 0 0);
		}
	}

	@media (max-width: 768px) {
		#projects {
			padding-bottom: var(--nav-height);
		}

		.projects-list {
			min-height: calc(100dvh - var(--nav-height));
		}

		.projects-list-element {
			flex: none;
			min-height: 0;
		}
	}
</style>
