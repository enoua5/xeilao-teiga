import TezagoText from "@/component/text-render/tezago-text";
import { Group, Stack, Text, Title, TitleOrder } from "@mantine/core";
import type { Element, ElementContent, Nodes, Root } from "hast";
import { raw } from "hast-util-raw";
import { Components, toJsxRuntime } from "hast-util-to-jsx-runtime";
import { mystToHast } from "myst-to-html";
import Link from "next/link";
import { ComponentProps } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { unified } from "unified";
import { MystDocument } from "./load";

function hasClass(node: Element, class_name: string): boolean {
    const class_names = node.properties.className;
    return Array.isArray(class_names) && class_names.includes(class_name);
}

/**
 * Drop source positions. MyST's positions have no `offset`, which
 * `hast-util-raw` asserts on in development builds.
 */
function removePositions(node: Nodes) {
    delete node.position;
    if ("children" in node) {
        node.children.forEach(removePositions);
    }
}

/**
 * Undo wrappers that `mystToHast` adds that we don't want
 */
function unwrapMystWrappers(children: ElementContent[]): ElementContent[] {
    return children.flatMap((child) => {
        if (child.type !== "element") {
            return [child];
        }
        child.children = unwrapMystWrappers(child.children);
        if (child.tagName === "div" && hasClass(child, "block")) {
            return child.children;
        }
        if (child.tagName === "li") {
            const paragraphs = child.children.filter(
                (c) => c.type === "element" && c.tagName === "p"
            );
            if (paragraphs.length === 1) {
                child.children = child.children.flatMap((c) =>
                    c === paragraphs[0] ? (c as Element).children : [c]
                );
            }
        }
        return [child];
    });
}

function heading(order: TitleOrder) {
    return function Heading(props: ComponentProps<"h1">) {
        return <Title order={order} {...props} />;
    };
}

const COMPONENTS: Partial<Components> & Record<string, unknown> = {
    h1: heading(1),
    h2: heading(2),
    h3: heading(3),
    h4: heading(4),
    h5: heading(5),
    h6: heading(6),
    p: (props: ComponentProps<"p">) => <Text {...props} />,
    a: ({ href, ...props }: ComponentProps<"a">) =>
        href?.startsWith("/") ? (
            <Link href={href} {...props} />
        ) : (
            <a href={href} {...props} />
        ),
    "tezago-text": ({ text, ruby }: { text: string; ruby?: unknown }) => (
        <TezagoText text={text} ruby={ruby != null && ruby !== false} />
    ),
};

export default function MystPage({ document }: { document: MystDocument }) {
    const hast = unified()
        .use(mystToHast, { allowDangerousHtml: true })
        .runSync(document.tree) as Root;
    removePositions(hast);
    const root = raw(hast) as Root;
    root.children = unwrapMystWrappers(root.children as ElementContent[]);

    const { prev, next } = document.frontmatter;

    return (
        <Stack>
            {toJsxRuntime(root, {
                Fragment,
                jsx,
                jsxs,
                components: COMPONENTS as Partial<Components>,
            })}
            {(prev || next) && (
                <footer>
                    <Group justify={prev ? "space-between" : "flex-end"}>
                        {prev && <Link href={prev.href}>{prev.label}</Link>}
                        {next && <Link href={next.href}>{next.label}</Link>}
                    </Group>
                </footer>
            )}
        </Stack>
    );
}
