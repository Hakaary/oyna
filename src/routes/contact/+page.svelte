<script>
	import LabelContact from '$lib/Labels/LabelContact.svelte';
	import CvIcon from '$lib/Labels/icons/CvIcon.svelte';
	import { contactLinks, cvPath } from '$lib/data/contact.js';

	export let data;

	$: labels = data.hasCv
		? [...contactLinks, { label: 'CV', link: cvPath, Icon: CvIcon, download: true }]
		: contactLinks;
</script>

<svelte:head>
	<title>Contact | Luis Reyero</title>
</svelte:head>

<main>
	<h1>Ways of <span>contact...</span></h1>
	<ul>
		{#each labels as { label, link, Icon, download }}
			<li>
				<LabelContact {label} {link} {Icon} {download} />
			</li>
		{/each}
	</ul>
</main>

<style>
	main {
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 3rem;
	}

	h1 {
		margin: 0;
		font-size: clamp(1.75rem, 6vw, 2rem);
		font-weight: inherit;
		text-align: center;
		color: var(--text-1);
	}

	h1 span {
		color: var(--text-3);
	}

	ul {
		list-style: none;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 2rem;
	}
</style>
