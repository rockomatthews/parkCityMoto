import { readFileSync } from "fs";
import Link from "next/link";
import path from "path";

export const metadata = {
  title: "Business Plan | Park City Dirt Bike Academy & Track",
  description:
    "Investor business plan, financial model, research dossier, and image shot list for the Park City Dirt Bike Academy & Track concept."
};

const documents = [
  {
    title: "Investor Business Plan",
    file: "business-plan.md",
    description:
      "The full thesis, market gap, facility concept, risk model, operations plan, source list, and investor ask."
  },
  {
    title: "Financial Model",
    file: "financial-model.md",
    description:
      "Capex scenarios, revenue assumptions, break-even math, unit economics, P&L, and sensitivity analysis."
  },
  {
    title: "Research Dossier",
    file: "research-dossier.md",
    description:
      "The source trail behind the local market, regulation, permitting, competition, fleet, and cost assumptions."
  },
  {
    title: "Image Shot List",
    file: "image-shot-list.md",
    description:
      "The exact visuals needed to replace placeholders and make the site feel investor-ready."
  }
];

function readDoc(file: string) {
  return readFileSync(path.join(process.cwd(), "docs", file), "utf8");
}

export default function BusinessPlanPage() {
  const loadedDocs = documents.map((document) => ({
    ...document,
    content: readDoc(document.file)
  }));

  return (
    <main className="doc-page">
      <nav className="doc-nav">
        <Link href="/">Back to preview</Link>
        <strong>Investor Packet</strong>
      </nav>

      <header className="doc-hero">
        <span>Business plan</span>
        <h1>The full investor packet is linked into the site.</h1>
        <p>
          These are the source documents behind the preview: the business plan,
          financial model, research dossier, and image requirements. They are
          read directly from the project docs at build time.
        </p>
      </header>

      <section className="doc-index" aria-label="Document index">
        {loadedDocs.map((document) => (
          <a key={document.file} href={`#${document.file.replace(".md", "")}`}>
            <span>{document.title}</span>
            <p>{document.description}</p>
          </a>
        ))}
      </section>

      <section className="doc-stack">
        {loadedDocs.map((document) => (
          <article
            className="doc-block"
            id={document.file.replace(".md", "")}
            key={document.file}
          >
            <div className="doc-block-header">
              <span>{document.file}</span>
              <h2>{document.title}</h2>
              <p>{document.description}</p>
            </div>
            <pre className="markdown-pre">{document.content}</pre>
          </article>
        ))}
      </section>
    </main>
  );
}
