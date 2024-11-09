<script lang="ts">
	import LayoutPaddingDiv from "./LayoutPaddingDiv.svelte";


</script>

<!-- BG gradient from top to bottom -->
<header class="text-white bg-gradient-to-b from-neutral-900 to-neutral-700">
    <div class="relative">
    <LayoutPaddingDiv>
        <h1 class="text-3xl font-bold">Header</h1>
    </LayoutPaddingDiv>
    </div>
  <slot></slot>
</header>