<script>
	import '@fontsource-variable/roboto';
	import '../app.css';
	import { goto, onNavigate } from '$app/navigation';
	import Navbar from '$lib/Navbar/Navbar.svelte';
	import MainShape from '$lib/Backgrounds/MainShape.svelte';
	import { links } from '$lib/Navbar/links.js';

	const tab = (url) => links.findIndex(({ href }) => url?.pathname.startsWith(href));

	let sliding = null;

	// while a slide plays the browser sends every click to <html>, so find the navbar tab under the pointer
	function clickThrough(event) {
		if (!sliding) return;
		const { clientX: x, clientY: y } = event;
		const link = [...document.querySelectorAll('nav a[href]')].find((a) => {
			const r = a.getBoundingClientRect();
			return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
		});
		if (link) goto(link.getAttribute('href'));
	}

	// wheel: past the end of a page go to the next tab, past the top go to the previous one.
	// One spin of the wheel (or one trackpad swipe, inertia included) moves one page at most,
	// and only if the page was already at that edge when the spin started.
	// The listener is non-passive on purpose: a passive one runs after the browser has scrolled,
	// so a short page would already look "at the end" on the first notch.
	let spin = { last: 0, dir: 0, edge: false, done: false, distance: 0 };

	function atEdge(dir) {
		const { scrollTop, scrollHeight, clientHeight } = document.scrollingElement;
		return dir > 0 ? scrollTop + clientHeight >= scrollHeight - 2 : scrollTop <= 0;
	}

	function onWheel(event) {
		if (event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
		const dir = Math.sign(event.deltaY);
		const now = performance.now();
		if (now - spin.last > 250 || dir !== spin.dir) {
			spin = { last: now, dir, edge: atEdge(dir), done: false, distance: 0 };
		}
		spin.last = now;
		if (spin.done || !spin.edge || sliding) return;

		// line/page wheel modes (Firefox) to pixels
		const unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? 800 : 1;
		spin.distance += Math.abs(event.deltaY) * unit;
		if (spin.distance < 80) return;

		spin.done = true;
		const next = links[tab(location) + dir];
		if (next) goto(next.href);
	}

	// slide to the next page: forwards if its tab is further down the navbar, backwards if up
	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		// clicking again mid-slide: cut the slide short and go straight to the new page
		if (sliding) {
			sliding.skipTransition();
			return;
		}
		const from = tab(navigation.from?.url);
		const to = tab(navigation.to?.url);
		if (from < 0 || to < 0 || from === to) return;

		const root = document.documentElement;
		root.dataset.slide = to > from ? 'forward' : 'back';

		return new Promise((resolve) => {
			sliding = document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
			sliding.finished.finally(() => {
				sliding = null;
				delete root.dataset.slide;
			});
		});
	});
</script>

<svelte:window on:click={clickThrough} on:wheel|nonpassive={onWheel} />

<Navbar navbarColor="var(--ink)" hoverColor="var(--rust)" elementsColor="var(--text)" />
<MainShape color="var(--rust-dim)" />
<div class="page">
	<slot />
</div>

<style>
	/* what slides between pages; navbar and backdrop stay outside it */
	.page {
		view-transition-name: page;
	}
</style>
