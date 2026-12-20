<script>
	import { studies, courses } from '$lib/data/education.js';

	const endYear = (period) => period.split('-').pop().trim();
</script>

<svelte:head>
	<title>Education · Luis Reyero</title>
</svelte:head>

<main>
	<h1>Education</h1>
	<ol>
		{#each studies as study}
			<li class="study">
				<span class="year" aria-hidden="true">{endYear(study.period)}</span>
				<div class="head">
					<time>{study.period}</time>
					<h2>{study.title}</h2>
					<p class="where">
						{study.institution}{#if study.location}&nbsp;· {study.location}{/if}
					</p>
				</div>
				{#if study.notes?.length}
					<dl>
						{#each study.notes as note}
							<dt>{note.kind}</dt>
							<dd>{note.text}</dd>
						{/each}
					</dl>
				{/if}
			</li>
		{/each}

		{#if courses.length}
			<li class="courses">
				<h2>Courses & certifications</h2>
				<ul>
					{#each courses as course}
						<li>
							<time>{course.year}</time>
							{#if course.url}
								<a href={course.url} target="_blank" rel="noopener noreferrer">{course.title}</a>
							{:else}
								<span>{course.title}</span>
							{/if}
							<small>{course.issuer}</small>
						</li>
					{/each}
				</ul>
			</li>
		{/if}
	</ol>
</main>

<style>
	main {
		padding: 0;
	}

	h1 {
		position: absolute;
		clip-path: inset(50%);
	}

	ol {
		display: flex;
		flex-direction: column;
		min-height: 100dvh;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.study {
		position: relative;
		display: grid;
		grid-template-columns: 1fr 1fr;
		align-items: center;
		gap: 2rem;
		flex: 1 1 0;
		padding: 2rem var(--page-padding);
		overflow: hidden;
	}

	/* same colours as the background shape: red at 25% over --bg-1 */
	ol > li:nth-child(odd) {
		background: color-mix(in srgb, var(--bg-3) 25%, var(--bg-1));
	}

	ol > li:nth-child(even) {
		background: var(--bg-1);
	}

	.year {
		position: absolute;
		left: calc(var(--page-padding) - 0.08em);
		bottom: -0.22em;
		font-size: clamp(7rem, 4rem + 10vw, 15rem);
		font-weight: 800;
		line-height: 1;
		color: var(--text-1);
		opacity: 0.07;
		pointer-events: none;
	}

	.head,
	dl {
		position: relative;
	}

	time,
	.where,
	dt,
	.courses h2 {
		font-size: clamp(0.75rem, 0.6rem + 0.5vw, 1rem);
		font-weight: 500;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.head h2 {
		margin: 0.25rem 0;
		font-size: clamp(1.4rem, 0.9rem + 1.6vw, 2.25rem);
		text-transform: uppercase;
	}

	.where {
		margin: 0;
	}

	dl {
		display: grid;
		grid-template-columns: 7rem 1fr;
		align-items: baseline;
		gap: 0.75rem 1.5rem;
		margin: 0;
	}

	dt {
		color: var(--text-3);
	}

	dd {
		margin: 0;
		font-size: 1.1rem;
	}

	.courses {
		padding: 1.5rem var(--page-padding) 2rem;
	}

	.courses h2 {
		margin: 0 0 1rem;
		color: var(--text-3);
	}

	.courses ul {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem 3rem;
		list-style: none;
	}

	.courses li {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0 0.75rem;
	}

	.courses time {
		grid-row: span 2;
		color: var(--text-3);
		line-height: 1.6;
	}

	.courses small {
		font-size: 0.85rem;
		color: var(--text-3);
	}

	a {
		color: inherit;
	}

	@media (max-width: 768px) {
		main {
			padding-bottom: var(--nav-height);
		}

		ol {
			min-height: calc(100dvh - var(--nav-height));
		}

		.study {
			grid-template-columns: 1fr;
			flex: none;
			padding: 2rem var(--page-padding) 6rem;
		}

		dl {
			grid-template-columns: max-content 1fr;
		}

		.courses {
			flex: 1;
		}

		.courses ul {
			flex-direction: column;
		}
	}
</style>
