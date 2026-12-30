<script>
	import { studies, courses, languages } from '$lib/data/education.js';

	const byNewest = [...studies].sort((a, b) => b.end - a.end || b.start - a.start);
</script>

<svelte:head>
	<title>Education · Luis Reyero</title>
</svelte:head>

<main>
	<h1>Education</h1>
	<ol>
		{#each byNewest as study}
			<li class="study">
				<span class="year" aria-hidden="true">{study.end}</span>
				<div class="head" class:alone={!study.notes?.length}>
					<time>{study.start} - {study.end}</time>
					{#if study.degree}<p class="degree">{study.degree}</p>{/if}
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

		{#if courses.length || languages.length}
			<li class="extra">
				{#if courses.length}
					<section class="courses">
						<h2>Courses & certifications</h2>
						<ul>
							{#each courses as course}
								<li>
									<time>{course.year}</time>
									{#if course.url}
										<a href={course.url} target="_blank" rel="noopener noreferrer">{course.title}</a
										>
									{:else}
										<span>{course.title}</span>
									{/if}
									<small>{course.issuer}</small>
								</li>
							{/each}
						</ul>
					</section>
				{/if}

				{#if languages.length}
					<section class="languages">
						<h2>Languages</h2>
						<ul>
							{#each languages as language}
								<li>
									<span>{language.name}</span>
									<b>{language.level}</b>
									{#if language.certificate}
										<small>{language.certificate.title} · {language.certificate.year}</small>
									{/if}
								</li>
							{/each}
						</ul>
					</section>
				{/if}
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
		/* title on top, notes in the middle, the faded year fills the bottom */
		align-items: center;
		gap: 2rem;
		flex: 1 0 auto;
		--year-size: clamp(7rem, 4rem + 10vw, 15rem);
		/* the bottom keeps room for the faded year, so text never runs into it */
		padding: 2rem var(--page-padding) calc(var(--year-size) * 0.9);
		overflow: hidden;
	}

	/* same tone as the background shape */
	ol > li:nth-child(odd) {
		background: var(--rust-dim);
	}

	ol > li:nth-child(even) {
		background: var(--surface);
	}

	.year {
		position: absolute;
		bottom: -0.06em;
		left: calc(var(--page-padding) - 0.08em);
		font-size: var(--year-size);
		font-weight: 800;
		line-height: 1;
		color: var(--text);
		opacity: 0.07;
		pointer-events: none;
	}

	.head,
	dl {
		position: relative;
	}

	time,
	.degree,
	.where,
	dt,
	.extra h2 {
		font-size: clamp(0.75rem, 0.6rem + 0.5vw, 1rem);
		font-weight: 500;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.head h2 {
		/* big letters carry more side bearing: pull back so the ink lines up with the small lines */
		margin: 0.1rem 0 0.15rem -0.04em;
		line-height: 1.1;
		font-size: clamp(1.4rem, 0.9rem + 1.6vw, 2.25rem);
		text-transform: uppercase;
	}

	.head {
		/* compact stack: date, degree, title, place */
		line-height: 1.15;
	}

	.degree {
		margin: 0.3rem 0 0;
		color: var(--muted);
	}

	.where {
		margin: 0;
	}

	.head {
		align-self: start;
	}

	/* no notes to show on the right: let the title use the whole width */
	.head.alone {
		grid-column: 1 / -1;
	}

	dl {
		display: grid;
		grid-template-columns: 7rem 1fr;
		align-items: baseline;
		gap: 0.75rem 1.5rem;
		margin: 0;
	}

	dt {
		color: var(--muted);
	}

	dd {
		margin: 0;
		font-size: 1.1rem;
	}

	/* courses and languages read as a ledger, not as another study band */
	ol > li.extra {
		display: grid;
		/* courses take the room, languages sit against the right edge */
		grid-template-columns: 1fr minmax(14rem, 20rem);
		gap: 2rem 5rem;
		padding: 2rem var(--page-padding) 2.5rem;
		background: var(--ink);
		border-top: 3px solid var(--rust);
	}

	.extra h2 {
		margin: 0 0 1.25rem;
		color: var(--muted);
	}

	.extra ul {
		display: grid;
		list-style: none;
	}

	.extra li {
		display: grid;
		align-content: start;
		gap: 0.1rem 0.75rem;
		padding: 0.8rem 0;
		border-top: 1px solid color-mix(in srgb, var(--text) 12%, transparent);
	}

	.extra small {
		font-size: 0.85rem;
		color: var(--muted);
	}

	.courses ul {
		grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
		gap: 0 2.5rem;
	}

	.courses li {
		grid-template-columns: 3.5rem 1fr;
	}

	.courses time {
		grid-row: span 2;
		color: var(--muted);
		line-height: 1.6;
	}

	.languages li {
		grid-template-columns: 1fr auto;
	}

	.languages b {
		font-weight: 600;
		letter-spacing: 0.12em;
	}

	.languages small {
		grid-column: 1 / -1;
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
			padding: 2.5rem var(--page-padding) 6rem;
		}

		dl {
			grid-template-columns: max-content 1fr;
		}

		ol > li.extra {
			grid-template-columns: 1fr;
			align-content: start;
			flex: 1;
		}
	}
</style>
