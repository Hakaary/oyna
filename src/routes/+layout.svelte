<script>
	import '@fontsource-variable/roboto';
	import '../app.css';
	import Navbar from '$lib/Navbar/Navbar.svelte';
	import MainShape from '$lib/Backgrounds/MainShape.svelte';
</script>

<Navbar navbarColor="var(--bg-4)" hoverColor="var(--bg-3)" elementsColor="var(--text-1)" />
<MainShape color="var(--bg-shape)" />
<slot />
