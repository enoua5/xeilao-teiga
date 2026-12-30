import fs from "node:fs";
import path from "node:path";
import type { GenericParent, RoleSpec } from "myst-common";
import { mystParse } from "myst-parser";
import { basicTransformations, getFrontmatter } from "myst-transforms";
import { VFile } from "vfile";

const CONTENT_DIR = path.join(process.cwd(), "content");

export interface PageLink {
    href: string;
    label: string;
}

export interface PageFrontmatter {
    title?: string;
    prev?: PageLink;
    next?: PageLink;
}

export interface MystDocument {
    frontmatter: PageFrontmatter;
    tree: GenericParent;
}

/**
 * Role for inline Tezago text, rendered by `TezagoText`.
 */
function tezagoRole(name: string, ruby: boolean): RoleSpec {
    return {
        name,
        doc: `Render as Tezago script${ruby ? " with romanization above" : ""}.`,
        body: { type: String, required: true },
        run: (data) => [
            {
                type: "tezago",
                value: data.body as string,
                data: {
                    hName: "tezago-text",
                    hProperties: { text: data.body, ruby },
                },
            },
        ],
    };
}

const ROLES = [tezagoRole("tezago", false), tezagoRole("tezago-ruby", true)];

/**
 * Map a URL slug to its markdown file
 */
function findContentFile(slug: string[]): string | null {
    const base = path.join(CONTENT_DIR, ...slug);
    for (const candidate of [`${base}.md`, path.join(base, "index.md")]) {
        if (fs.existsSync(candidate)) {
            return candidate;
        }
    }
    return null;
}

/**
 * List every slug with a page under `content/`, for static generation.
 */
export function listContentSlugs(dir: string = CONTENT_DIR): string[][] {
    const slugs: string[][] = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const relative = path.relative(CONTENT_DIR, path.join(dir, entry.name));
        if (entry.isDirectory()) {
            slugs.push(...listContentSlugs(path.join(dir, entry.name)));
        } else if (entry.name.endsWith(".md")) {
            const slug = relative.slice(0, -".md".length).split(path.sep);
            if (slug.at(-1) === "index") {
                slug.pop();
            }
            if (slug.length > 0) {
                slugs.push(slug);
            }
        }
    }
    return slugs;
}

/**
 * Parse the page at `slug`, or return null when there is none.
 */
export function loadMystDocument(slug: string[]): MystDocument | null {
    const file_path = findContentFile(slug);
    if (!file_path) {
        return null;
    }

    const file = new VFile({
        path: file_path,
        value: fs.readFileSync(file_path, "utf8"),
    });
    const tree = mystParse(String(file.value), { roles: ROLES, vfile: file });
    const { frontmatter } = getFrontmatter(file, tree, {
        keepTitleNode: true,
    });
    basicTransformations(tree, file);

    for (const message of file.messages) {
        console.warn(String(message));
    }

    return { frontmatter: frontmatter as PageFrontmatter, tree };
}
