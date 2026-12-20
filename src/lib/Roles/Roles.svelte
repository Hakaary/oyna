<script>
	export let items = [];

	let active = 0;
</script>

<ol style:--n={items.length}>
	{#each items as item, i}
		<li class:active={i === active}>
			<button
				type="button"
				class="rest"
				aria-expanded={i === active}
				aria-controls="role-{i}"
				on:click={() => (active = i)}
				on:focus={() => (active = i)}
			>
				<span class="period">
					{#each item.period.split(' - ') as part, n}
						{#if n}<span class="dash">-</span>{/if}
						<span>{part}</span>
					{/each}
				</span>
				<span class="org">{item.organisation}</span>
			</button>

			<div class="open" id="role-{i}">
				<div class="body">
					<p class="period">{item.period}</p>
					<h2>{item.title}</h2>
					<p class="where">{item.organisation}{item.location ? `, ${item.location}` : ''}</p>
					<p class="summary">{item.summary}</p>
					<ul>
						{#each item.highlights as highlight}
							<li>{highlight}</li>
						{/each}
					</ul>
					<p class="stack">{item.stack.join(' · ')}</p>
				</div>
			</div>
		</li>
	{/each}
</ol>

<style>
	ol {
		--rest-width: clamp(4.5rem, 7vw, 8rem);
		display: flex;
		flex-direction: column;
		gap: 2px;
		min-height: calc(100dvh - var(--nav-height));
		list-style: none;
		margin: 0;
		padding: 0;
	}

	ol > li {
		display: grid;
		flex: 1 1 auto;
		align-content: center;
		grid-template-rows: auto 0fr;
		overflow: hidden;
		background: var(--bg-4);
		transition:
			grid-template-rows 0.4s,
			background-color 0.4s;
	}

	ol > li.active {
		flex-grow: 0;
		background-color: transparent;
		grid-template-rows: auto 1fr;
	}

	.rest {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		width: 100%;
		height: 4rem;
		padding: 0 var(--page-padding);
		border: 0;
		background: none;
		color: inherit;
		font: inherit;
		text-align: left;
		cursor: pointer;
		-webkit-tap-highlight-color: transparent;
	}

	.rest:focus-visible {
		outline: 3px solid var(--text-1);
		outline-offset: -3px;
	}

	.rest .org {
		order: -1;
		font-size: 1.25rem;
		text-transform: uppercase;
	}

	.rest .period {
		display: flex;
		gap: 0.4em;
		font-size: 0.85rem;
		letter-spacing: 0.08em;
	}

	.rest .period span {
		white-space: nowrap;
	}

	.open {
		min-height: 0;
		overflow: hidden;
	}

	.body {
		padding: 0.25rem var(--page-padding) 1.5rem;
	}

	.body .period,
	.body .where {
		display: none;
	}

	h2 {
		margin: 0;
		font-size: clamp(1.4rem, 0.9rem + 1.6vw, 2.25rem);
		text-transform: uppercase;
	}

	p {
		margin: 0;
	}

	.summary {
		margin-top: 0.75rem;
		font-weight: 500;
	}

	.body ul {
		margin: 1rem 0 0;
		padding-left: 1.25rem;
		font-weight: 500;
	}

	.body li {
		margin-top: 0.4rem;
	}

	.stack {
		margin-top: 1.25rem;
		font-size: 0.85rem;
		font-weight: 500;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	@media (min-width: 1101px) {
		ol {
			--open-width: calc(
				100vw - var(--nav-width) - (var(--n) - 1) * (var(--rest-width) + 2px) - 4px
			);
			flex-direction: row;
			padding: 0 2px;
			min-height: 0;
			height: 100%;
		}

		ol > li {
			position: relative;
			display: block;
			flex: 0 0 var(--rest-width);
			min-width: 0;
			transition:
				flex-grow 0.5s,
				flex-basis 0.3s;
		}

		@media (hover: hover) {
			ol > li:not(.active):hover {
				flex-basis: calc(var(--rest-width) + 1rem);
			}
		}

		ol > li.active {
			flex-grow: 1;
		}

		.rest {
			position: absolute;
			inset: 0;
			flex-direction: column;
			align-items: flex-start;
			height: auto;
			padding: 1.25rem 1rem;
			transition: opacity 0.2s 0.25s;
		}

		ol > li.active .rest {
			opacity: 0;
			pointer-events: none;
			transition-delay: 0s;
		}

		.rest .period {
			display: block;
		}

		.rest .period span {
			display: block;
		}

		.rest .period .dash {
			display: none;
		}

		.rest .org {
			order: 0;
			max-height: calc(100% - 3rem);
			overflow: hidden;
			font-size: clamp(1.1rem, 0.8rem + 0.6vw, 1.6rem);
			white-space: nowrap;
			writing-mode: vertical-rl;
			rotate: 180deg;
		}

		.open {
			position: absolute;
			top: 0;
			left: 0;
			width: var(--open-width);
			height: 100%;
			opacity: 0;
			pointer-events: none;
			transition: opacity 0.2s;
		}

		ol > li.active .open {
			opacity: 1;
			pointer-events: auto;
			transition-delay: 0.3s;
		}

		.body {
			display: grid;
			grid-template-columns: minmax(0, 1fr);
			align-content: center;
			height: 100%;
			padding: 1.25rem 2.5rem;
		}

		.body .period,
		.body .where {
			display: block;
		}

		.body .period {
			font-size: 0.85rem;
			letter-spacing: 0.08em;
		}

		.where {
			margin-top: 0.25rem;
			font-weight: 500;
		}

		.summary {
			margin-top: 1.5rem;
			max-width: 34rem;
			font-size: 1.15rem;
		}

		.body ul {
			max-width: 34rem;
			font-size: 1.1rem;
		}

		.stack {
			font-size: 0.95rem;
		}
	}

	@media (min-width: 1400px) {
		.body {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
			column-gap: 3rem;
		}

		.body .period,
		h2,
		.where {
			grid-column: 1 / -1;
		}

		.summary {
			grid-column: 1;
		}

		.body ul {
			grid-column: 2;
			grid-row: 4 / 6;
			margin-top: 1.5rem;
		}

		.stack {
			grid-column: 1;
		}
	}
</style>
