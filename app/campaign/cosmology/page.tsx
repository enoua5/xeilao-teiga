import TezagoText from "@/component/text-render/tezago-text";
import { Group, Stack, Title, Text } from "@mantine/core";
import Link from "next/link";

export default function CosmologyPage() {
    return (
        <Stack>
            <Title>Cosmology and the Early Universe</Title>
            <Title order={2}>The Multiverse</Title>
            <Text>
                This world exists as part of a broader multiverse. While
                it&apos;s highly unlikely to play a direct role in the campaign,
                it may give some context to the larger scale of the universe,
                and may clarify the timeline for those of you who have played
                other campaigns in this multiverse.
            </Text>
            <Title order={3}>
                <TezagoText text="Kyavei no Xeilao" ruby /> — The River of Souls
            </Title>
            <Text>
                <Link href="/wiki/todo">Main article</Link>
            </Text>
            <Text>
                Beyond the bounds of any world— beyond space, linear time, and
                form— there exists a vast collection of consciousnesses.
                Undisturbed, most will exist a single concept adrift and
                incapable of imagining anything greater. These consciousnesses
                eventually &quot;fade out&quot; in perspectives where time
                exists.
            </Text>
            <Text>
                An exception to this simplicity is Fotsi Meinya (
                <TezagoText text="Fotsi Meinya" />) — The World Tree. It is
                unknown if there are other exceptions.
            </Text>
            <Title order={3}>
                <TezagoText text="Fotsi Meinya" ruby /> — The World Tree
            </Title>
            <Text>
                <Link href="/wiki/todo">Main article</Link>
            </Text>
            <Text>
                One soul in The River of Souls existed having the concept to
                copy its ideas into other souls in the River. This became a
                self-replicating, viral soul; effectively living beyond the
                &quot;fading out&quot; through a sort of reincarnation.
            </Text>
            <Text>
                It took several iterations for much to change— for this lineage
                of souls to do anything more than self-perpetuate for its own
                sake. However, with each iteration, new ideas from the souls
                being assimilated began to merge with and be copied alongside
                the lineage.
            </Text>
            <Text>
                The lineage was set on a new path when it incorporated the
                concept of loneliness. Several more iterations passed by it
                found a solution: it would join together with a second soul. The
                two souls would learn to communicate and share companionship as
                individuals.
            </Text>
            <Text>
                As these two souls began to fade out, they virally replicated
                themselves as their predecessors had. In doing so, they became
                separated into two different &quot;branches&quot;. However, they
                brought with them the concept of the other and the knowledge of
                how to create a new companion. Each replicated the other into
                their own universe of two.
            </Text>
            <Text>
                As these universes branched more and more, they became complex
                in varying ways. Many branches brought more souls into their own
                universes, and imagined physical worlds for these souls to
                interact in. And, for each individual soul, a new universe would
                be created to be reincarnated into before fading out.
            </Text>
            <Text>
                The soul that reincarnates into a new universe remembers the
                previous world. Any body the soul inhabits gets an imperfect and
                unclear version of these memories that present as feelings such
                as deja vu. However, all other souls are copied as they were
                when the reincarnating soul came into existance. They do not
                remember the previous world. To them, the previous world appears
                to be whichever came before their most recent reincarnation on
                the current branch of the multiverse.
            </Text>
            <Title order={4}>Nearby Universes</Title>
            <Text>
                If you have played the other campaigns I have run within this
                multiverse, those campaigns took place in different but nearby
                universes.
            </Text>
            <Text>
                The first campaign— wherein a{" "}
                <Link href="/wiki/todo">transuniversal entity</Link> invaded
                which resulted in the death of{" "}
                <Link href="/wiki/todo">Dyaxo Teiga</Link> and{" "}
                <Link href="/wiki/todo">HOWaRD</Link>&apos;s ascent to godhood—
                can be thought of as the basal universe in this region of the
                multiverse.
            </Text>
            <Text>
                The first campaign has a one-shot I wrote but never ran. It
                covers the early death of that universe due to Dyaxo
                Teiga&apos;s absence, as all the stars blink out and space tears
                itself apart before life gets a real chance to explore far.
            </Text>
            <Text>
                The universe where the cyberpunk one-shots were set is one where
                the <Link href="/wiki/todo">Haiseni revolutions</Link> were less
                successful and escalated until planetary bombardments using
                weapons of mass destruction.
            </Text>
            <Text>
                The universe this campaign is set in is one where the death of
                Dyaxo Teiga was avoided and life gets the chance to explore the
                stars.
            </Text>
            <Title order={2}>The early universe</Title>
            <Title order={3}>
                <TezagoText text="Xeilao Teiga" ruby /> — The Elder Spirit
            </Title>
            <Text>
                <Link href="/wiki/todo">Main article</Link>
            </Text>
            <Text>
                Xeilao Teiga (lit. &quot;The Elder Spirit&quot;) is distant
                reincarnation of that original root of The World Tree.
            </Text>
            <Text>
                It is the first soul in each universe, and the physical world
                itself exists as Its dream. The universe itself is refered to as
                The Dream of the Elder Spirit (
                <TezagoText text="'iva no Xeilao Teiga" /> — Řiva no Xeilao
                Teiga)
            </Text>
            <Title order={3}>
                <TezagoText text="Dyaxo Teiga" ruby /> — The Elder Dragon
            </Title>
            <Text>
                <Link href="/wiki/todo">Main article</Link>
            </Text>
            <Text>Dyaxo Teiga (lit. &quot;The Elder Dragon&quot;)</Text>
            <Title order={3}>
                <TezagoText text="Dyaxo Vilei" ruby /> — The High Dragons
            </Title>
            <Text>
                <Link href="/wiki/todo">Main article</Link>
            </Text>
            <Title order={3}>
                <TezagoText text="Zekiucai li Gayudxai" ruby /> — Elementals and
                Demons
            </Title>
            <Text>
                <Link href="/wiki/todo">Main article</Link>
            </Text>

            <footer>
                <Group justify="flex-end">
                    <Link href="/campaign/history">Next: History →</Link>
                </Group>
            </footer>
        </Stack>
    );
}
