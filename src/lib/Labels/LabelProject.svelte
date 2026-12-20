<script>
	export let name;
	export let info = '';
	export let url;
	export let lang;
	export let logoScale = 1;
	export let screenshot;
	export let focus = '50% 50%';
</script>

<a class="project-link" href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
	<div class="box lang-box">
		<img class="lang" src={lang} alt="" style:scale={logoScale} />
	</div>
	<div class="box shot-box">
		<img class="shot" src={screenshot} alt="{name} screenshot" style:object-position={focus} />
	</div>
	<div class="title">
		<h2>{name}</h2>
		{#if info}<p>{info}</p>{/if}
	</div>
</a>

<style>
	.project-link {
		position: relative;
		display: grid;
		grid-template-columns: 1fr 1fr;
		width: 100%;
		overflow: hidden;
		color: inherit;
		background: var(--tone);
		-webkit-tap-highlight-color: transparent;
	}

	.project-link:focus-visible {
		outline: 3px solid var(--text-1);
		outline-offset: -3px;
	}

	.box {
		--angle: 30deg;
		position: relative;
		overflow: hidden;
	}

	.shot-box {
		--angle: -30deg;
	}

	.box::after {
		content: '';
		position: absolute;
		inset: 0;
		--wash: var(--colour);
		background: linear-gradient(var(--angle), var(--wash) 20%, transparent var(--reach));
		transition:
			--wash 0.4s,
			--reach 0.4s;
		pointer-events: none;
	}

	.project-link:hover .box::after,
	.project-link:focus-visible .box::after {
		--wash: var(--colour-hover);
		--reach: 85%;
	}

	.lang {
		position: absolute;
		top: 22%;
		left: 50%;
		translate: -50% 0;
		height: 130%;
		max-width: 90%;
		object-fit: contain;
		transition: transform 0.5s;
	}

	.title {
		position: absolute;
		z-index: 1;
		top: 0;
		left: 0;
		max-width: 50%;
		padding: 1rem 1.5rem;
		translate: 0 var(--shift, 0px);
		transition: translate 0.3s;
	}

	h2 {
		margin: 0;
		font-size: clamp(1.4rem, 0.9rem + 1.6vw, 2.25rem);
		text-transform: uppercase;
	}

	p {
		margin: 0.25rem 0 0;
		font-size: clamp(0.75rem, 0.6rem + 0.5vw, 1rem);
		font-weight: 500;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.shot {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.5s;
		mask-image: linear-gradient(
			to right,
			transparent 8%,
			rgb(0 0 0 / 8%) 18%,
			rgb(0 0 0 / 30%) 32%,
			rgb(0 0 0 / 65%) 50%,
			rgb(0 0 0 / 90%) 68%,
			#000 85%
		);
	}

	.project-link:hover .lang,
	.project-link:focus-visible .lang {
		transform: translateY(-8%) scale(1.05);
	}

	.project-link:hover .shot,
	.project-link:focus-visible .shot {
		transform: translateY(-2%) scale(1.1);
	}

	@media (min-width: 1101px) {
		.project-link {
			grid-template-columns: 3fr 5fr;
		}

		.title {
			max-width: 60%;
		}

		.lang {
			top: 29.5%;
			height: 115%;
		}

		/* one gradient for the whole row, so there is no seam between the two boxes */
		.box::after {
			display: none;
		}

		.project-link::before {
			content: '';
			position: absolute;
			inset: 0;
			z-index: 1;
			pointer-events: none;
			--wash: var(--colour);
			--reach: 61%;
			background: linear-gradient(30deg, var(--wash) 12%, transparent var(--reach)),
				linear-gradient(-30deg, var(--wash) 12%, transparent var(--reach));
			transition:
				--wash 0.4s,
				--reach 0.4s;
		}

		.project-link:hover::before,
		.project-link:focus-visible::before {
			--wash: var(--colour-hover);
			--reach: 48%;
		}

		.shot {
			mask-image: linear-gradient(
				to right,
				transparent 6%,
				rgb(0 0 0 / 8%) 14%,
				rgb(0 0 0 / 30%) 25%,
				rgb(0 0 0 / 65%) 40%,
				rgb(0 0 0 / 90%) 54%,
				#000 68%
			);
		}
	}

	@media (min-width: 769px) and (max-width: 1100px) {
		.lang {
			height: 100%;
		}
	}

	@media (max-width: 768px) {
		.project-link {
			grid-template-columns: 1fr;
		}

		.title {
			max-width: 100%;
		}

		.lang-box {
			min-height: 11.5rem;
		}

		.shot-box {
			--angle: 150deg;
			height: clamp(9rem, 48vw, 16rem);
		}

		.lang {
			top: 12%;
			left: 68%;
			height: 125%;
		}

		.shot {
			mask-image: linear-gradient(
				to bottom,
				transparent 8%,
				rgb(0 0 0 / 10%) 22%,
				rgb(0 0 0 / 40%) 40%,
				rgb(0 0 0 / 75%) 58%,
				#000 78%
			);
		}
	}
</style>
