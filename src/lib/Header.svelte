<script lang="ts">
	import HeaderNavbar from "./HeaderNavbar.svelte";
	import Container from "./Layout/Container.svelte";



</script>

<!-- BG gradient from top to bottom -->
<header class="text-white  bg-neutral-900 mb-20">
    <HeaderNavbar />
    <Container>
        <slot></slot>
    </Container>
</header>