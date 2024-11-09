<script lang="ts">
	import HeaderNavbar from "./HeaderNavbar.svelte";



</script>

<!-- BG gradient from top to bottom -->
<header class="text-white bg-gradient-to-b from-neutral-950 to-neutral-800">
    <HeaderNavbar />
    <slot></slot>
</header>