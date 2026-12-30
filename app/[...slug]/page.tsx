import { listContentSlugs, loadMystDocument } from "@/component/myst/load";
import MystPage from "@/component/myst/render";
import { Metadata } from "next";
import { notFound } from "next/navigation";

interface Props {
    params: Promise<{ slug: string[] }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
    return listContentSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const title = loadMystDocument(slug)?.frontmatter.title;
    if (slug[0] === "wiki") {
        // Wiki pages get their own title template.
        return {
            title: {
                absolute: title ? `${title} | XT Wiki` : "Zeilao Teiga Wiki",
            },
        };
    }
    return title ? { title } : {};
}

export default async function ContentPage({ params }: Props) {
    const { slug } = await params;
    const document = loadMystDocument(slug);
    if (!document) {
        notFound();
    }
    return <MystPage document={document} />;
}
