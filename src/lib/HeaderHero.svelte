<script>
	import HeaderHeroContact from "./HeaderHeroContact.svelte";
import HeaderHeroImage from "./HeaderHeroImage.svelte";
import Title from "./Layout/Title.svelte";
	import TitleSub from "./Layout/TitleSub.svelte";

</script>
<div class="max-w-sm w-full mx-auto px-6 sm:max-w-lg pb-20 sm:pb-24">
    <HeaderHeroImage />
  <div class="flex flex-col py-4 sm:py-5 border-b border-primary gap-1">
    <Title>Markéta Muczková</Title>
    <TitleSub>Cognitive Scientist</TitleSub>
  </div>
  <HeaderHeroContact />
  <div class="py-4 sm:py-5">
    <p class="text-lg text-neutral-400">
      I am a cognitive scientist with a background in psychology and neuroscience. I am interested in the cognitive processes underlying human behavior and decision-making. I am currently working as a research assistant at the University of Vienna.
    </p>
  </div>
</div>