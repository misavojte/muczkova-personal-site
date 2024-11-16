<script lang="ts">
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
            I specialize in cognitive science, with a focus on cognitive biases and human decision-making processes. My research incorporates EEG and eye-tracking experiments to analyze how biases influence perception, particularly within contexts like superstition, intentionality, and the cognitive science of religion. My interdisciplinary background spans mythology, semiotics, and virtual reality, and I am skilled in utilizing advanced methods such as motion capture and electroencephalography.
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
            Electroencephalography (EEG), Eye-tracking, Cognitive Biases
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