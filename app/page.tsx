import { loadMystDocument } from "@/component/myst/load";
import MystPage from "@/component/myst/render";

export default function Home() {
    const document = loadMystDocument([]);
    if (!document) {
        throw new Error("content/index.md is missing");
    }
    return <MystPage document={document} />;
}
