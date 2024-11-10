<script>
	import Container from "./Layout/Container.svelte";
	import SectionSubSection from "./Layout/SectionSubSection.svelte";
    import TitleSectionCatchphrase from "./Layout/TitleSectionCatchphrase.svelte";
    import TitleSectionFact from "./Layout/TitleSectionFact.svelte";
	import TitleSectionSub from "./Layout/TitleSectionSub.svelte";

</script>

<Container>
    <section class="py-8 border-b border-primary">
        <TitleSectionFact margin={false}>
            About me
        </TitleSectionFact>
        <TitleSectionCatchphrase>
            Looking into Cognitive Biases
        </TitleSectionCatchphrase>
        <p class="text-lg text-neutral-300">
            I am a cognitive scientist with a background in psychology and neuroscience. I am interested in the cognitive processes underlying human behavior and decision-making. I am currently working as a research assistant at the University of Vienna.
        </p>
    </section>
    <section class="py-8 border-b border-primary">
        <TitleSectionFact>
            Affiliation
        </TitleSectionFact>
        <TitleSectionSub>
            Palacký University Olomouc
        </TitleSectionSub>
        <p class="text-lg text-neutral-300">
            CO-LAB researcher & Ph.D. student
        </p>
    </section>
    <section class="py-8">
        <TitleSectionFact>
            Focus
        </TitleSectionFact>
        <SectionSubSection>
        <TitleSectionSub>
            Cognitive sciences
        </TitleSectionSub>
        <p class="text-lg text-neutral-300">
            Encephalograph (EEG), Eye-tracking, Cognitive bias
        </p>
        </SectionSubSection>
        <SectionSubSection>
        <TitleSectionSub>
            Mythology and Folklore
        </TitleSectionSub>
        <p class="text-lg text-neutral-300">
            Superstitions and magical belief, Intentionality
        </p>
        </SectionSubSection>
        <SectionSubSection>
        <TitleSectionSub>
            Semiotics
        </TitleSectionSub>
        <p class="text-lg text-neutral-300">
            Religious Symbology
        </p>
        </SectionSubSection>
    </section>
</Container>