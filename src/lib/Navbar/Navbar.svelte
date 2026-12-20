<script>
	import { page } from '$app/stores';
	import { afterNavigate } from '$app/navigation';
	import HomeIcon from '$lib/Navbar/icons/HomeIcon.svelte';
	import RoadMapIcon from '$lib/Navbar/icons/RoadmapIcon.svelte';
	import EducationIcon from '$lib/Navbar/icons/EducationIcon.svelte';
	import ProjectsIcon from '$lib/Navbar/icons/ProjectsIcon.svelte';
	import ContactIcon from '$lib/Navbar/icons/ContactIcon.svelte';
	import ExpandIcon from '$lib/Navbar/icons/ExpandIcon.svelte';
	import CollapseIcon from '$lib/Navbar/icons/CollapseIcon.svelte';

	export let navbarColor = 'white';
	export let hoverColor = 'red';
	export let elementsColor = 'black';

	const links = [
		{ href: '/home', label: 'HOME', icon: HomeIcon },
		{ href: '/roadmap', label: 'ROADMAP', icon: RoadMapIcon },
		{ href: '/education', label: 'EDUCATION', icon: EducationIcon },
		{ href: '/projects', label: 'PROJECTS', icon: ProjectsIcon },
		{ href: '/contact', label: 'CONTACT', icon: ContactIcon }
	];

	let expanded = false;

	const close = () => (expanded = false);

	afterNavigate(close);
</script>

<svelte:window on:keydown={(e) => e.key === 'Escape' && close()} />

<nav
	class="navbar"
	class:expanded
	aria-label="Main"
	style="background-color: {navbarColor}; color: {elementsColor}; --hover-color: {hoverColor};"
>
	<ul class="navbar-list">
		{#each links as { href, label, icon }}
			{@const active = $page.url.pathname.startsWith(href)}
			<li class="navbar-list-element" class:active>
				<a class="navbar-element-link" {href} aria-current={active ? 'page' : null}>
					<svelte:component this={icon} color="currentColor" margin="0" />
					<span class="navbar-text">{label}</span>
				</a>
			</li>
		{/each}
		<li class="navbar-list-element toggle">
			<button
				class="navbar-element-link"
				on:click={() => (expanded = !expanded)}
				aria-expanded={expanded}
				aria-label="Toggle navbar"
			>
				<svelte:component
					this={expanded ? CollapseIcon : ExpandIcon}
					color="currentColor"
					margin="0"
				/>
			</button>
		</li>
	</ul>
</nav>

{#if expanded}
	<button class="cover-background" on:click={close} tabindex="-1" aria-label="Close navbar" />
{/if}

<style>
	.navbar {
		width: var(--nav-width);
		height: 100dvh;
		position: fixed;
		overflow: hidden;
		transition: width 0.15s;
		z-index: 9999;
	}

	.navbar.expanded {
		width: 14rem;
	}

	.navbar-list {
		list-style: none;
		display: flex;
		flex-direction: column;
		height: 100%;
	}

	.navbar-list-element {
		width: 100%;
		transition: background-color 0.2s;
	}

	@media (hover: hover) {
		.navbar-list-element:hover {
			background-color: color-mix(in srgb, var(--hover-color) 50%, transparent);
		}
	}

	.navbar-list-element.active {
		background-color: var(--hover-color);
	}

	.toggle {
		margin-top: auto;
	}

	.navbar-element-link {
		display: flex;
		align-items: center;
		gap: 1.5rem;
		width: 100%;
		height: var(--nav-width);
		padding: 0 1.5rem;
		color: inherit;
		font: inherit;
		background: none;
		border: 0;
		text-decoration: none;
		cursor: pointer;
	}

	.navbar-element-link:focus-visible {
		outline: 2px solid currentColor;
		outline-offset: -4px;
	}

	.navbar-element-link :global(svg) {
		flex: none;
	}

	.navbar-text {
		display: none;
		font-size: 1.3rem;
		animation: fadeIn 0.2s;
	}

	.expanded .navbar-text {
		display: block;
	}

	.cover-background {
		position: fixed;
		inset: 0;
		border: 0;
		background-color: rgba(0, 0, 0, 0.6);
		animation: fadeIn 0.2s;
		cursor: default;
		z-index: 9998;
	}

	@keyframes fadeIn {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	@media (max-width: 768px) {
		.navbar,
		.navbar.expanded {
			width: 100%;
			height: var(--nav-height);
			bottom: 0;
			transition: none;
		}

		.navbar-list {
			flex-direction: row;
		}

		.navbar-list-element {
			flex: 1;
			min-width: 0;
		}

		.toggle,
		.cover-background {
			display: none;
		}

		.navbar-element-link {
			flex-direction: column;
			justify-content: center;
			gap: 0.2rem;
			height: var(--nav-height);
			padding: 0;
		}

		.navbar-text {
			display: block;
			font-size: 0.6rem;
			animation: none;
		}
	}
</style>
