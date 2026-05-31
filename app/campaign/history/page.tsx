import { Group, Stack, Title } from "@mantine/core";
import Link from "next/link";

export default function HistoryPage() {
    return (
        <Stack>
            <Title>History</Title>
            <Title order={2}>Solarians</Title>
            <Title order={3}>Humans</Title>
            <Title order={3}>Haiseni</Title>
            <Title order={3}>Androids</Title>
            <Title order={2}>
                Tl
                <ruby>
                    a<rt>s</rt>
                </ruby>
                <ruby>
                    k<rt>a</rt>
                </ruby>
                p
                <ruby>
                    e<rt>r</rt>
                </ruby>
            </Title>
            <Title order={2}>Nyrix</Title>
            <Title order={2}>Gleam</Title>
            <Title order={2}>S&#x02bb;hàkw᷾a</Title>
            <Title order={3}>Tropical</Title>
            <Title order={3}>Fantail</Title>
            <Title order={3}>Polar</Title>

            <footer>
                <Group justify="space-between">
                    <Link href="/campaign/cosmology">
                        ← Previous: Cosmology
                    </Link>
                </Group>
            </footer>
        </Stack>
    );
}
