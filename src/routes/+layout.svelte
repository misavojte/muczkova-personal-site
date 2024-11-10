<script lang="ts">
	import Footer from '$lib/Footer.svelte';
	import Header from '$lib/Header.svelte';
	import HeaderHero from '$lib/HeaderHero.svelte';
	import '../app.css';
	let { children } = $props();
</script>

<Header>
	<HeaderHero />
</Header>
<main>
	{@render children()}
</main>
<Footer />
