<script>
	export let items = [];
</script>

{#if items.length}
	<ol>
		{#each items as item}
			<li>
				<time>{item.period}</time>
				<h2>{item.title}</h2>
				<p class="org">
					{#if item.url}<a href={item.url} target="_blank" rel="noopener noreferrer"
							>{item.organisation}</a
						>{:else}{item.organisation}{/if}{#if item.location}, {item.location}{/if}
				</p>
				<p>{item.description}</p>
				{#if item.highlights?.length}
					<ul>
						{#each item.highlights as highlight}
							<li>{highlight}</li>
						{/each}
					</ul>
				{/if}
				{#if item.tags?.length}
					<p class="tech">Tech: {item.tags.join(', ')}</p>
				{/if}
			</li>
		{/each}
	</ol>
{:else}
	<p class="empty">Nothing here yet.</p>
{/if}

<style>
	ol {
		list-style: none;
		margin: 0;
		padding: 0 0 0 1.5rem;
		border-left: 2px solid var(--bg-2);
	}

	ol > li {
		position: relative;
		margin-bottom: 2rem;
		padding: 0.75rem 1rem;
		background: var(--bg-4);
		border-left: 4px solid var(--bg-3);
	}

	ol > li:nth-child(even) {
		border-color: var(--text-1);
	}

	ol > li::before {
		content: '';
		position: absolute;
		left: calc(-1.5rem - 0.4rem - 5px);
		top: 1.1rem;
		width: 0.8rem;
		height: 0.8rem;
		border-radius: 50%;
		background: var(--bg-3);
	}

	ol > li:nth-child(even)::before {
		background: var(--text-1);
	}

	time {
		font-size: 0.85rem;
		color: var(--text-3);
	}

	h2 {
		margin: 0;
		font-size: 1.25rem;
	}

	p {
		margin: 0.5rem 0 0;
	}

	.org,
	.tech {
		color: var(--text-3);
	}

	.org a {
		color: inherit;
	}

	ul {
		margin: 0.5rem 0 0;
		padding-left: 1.25rem;
	}
</style>
