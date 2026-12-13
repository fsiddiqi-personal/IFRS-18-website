// HOME PAGE — what IFRS 18 is, plus four key facts.
import Link from "next/link";
import SourceLink from "@/components/SourceLink";
import SourcesList from "@/components/SourcesList";

// The four key facts. Each one lists the source ids it came from
// (see lib/sources.ts for the full links).
const keyFacts = [
  {
    label: "Issued",
    value: "9 April 2024",
    detail: "Issued by the International Accounting Standards Board (IASB).",
    sources: ["S4", "S1"],
  },
  {
    label: "Effective date",
    value: "1 January 2027",
    detail:
      "Applies to annual reporting periods beginning on or after 1 January 2027. Earlier application is permitted.",
    sources: ["S1", "S2"],
  },
  {
    label: "What it replaces",
    value: "IAS 1 Presentation of Financial Statements",
    detail:
      "Requirements in IAS 1 that are unchanged have been carried into IFRS 18, or moved to IAS 8 or IFRS 7.",
    sources: ["S1", "S2"],
  },
  {
    label: "How it is applied",
    value: "Retrospectively",
    detail:
      "Comparative information for the prior year is restated (in line with IAS 8), and the new requirements also apply to interim financial statements in the first year.",
    sources: ["S2"],
  },
];

export default function HomePage() {
  return (
    <>
      <h1>Getting ready for IFRS 18</h1>
      <p className="intro">
        IFRS 18 <em>Presentation and Disclosure in Financial Statements</em> is the new
        standard on how companies present and disclose information in their financial
        statements, with a focus on financial performance in the statement of profit or
        loss.
      </p>
      <p>
        It does not change how companies measure their financial performance, but it does
        change how they present and disclose it. The IFRS Foundation says it will affect all
        companies in all industries.
      </p>
      <SourceLink ids={["S2"]} />

      <h2>Four key facts</h2>
      <div className="card-grid">
        {keyFacts.map((fact) => (
          <div className="card" key={fact.label}>
            <p className="card-label">{fact.label}</p>
            <p className="card-value">{fact.value}</p>
            <p>{fact.detail}</p>
            <SourceLink ids={fact.sources} />
          </div>
        ))}
      </div>

      <h2>Use this site</h2>
      <ul>
        <li>
          <Link href="/what-changes">What changes</Link> — the five main changes in plain
          words.
        </li>
        <li>
          <Link href="/your-dates">Your dates</Link> — pick your year-end to see your first
          IFRS 18 year and the comparative year to restate.
        </li>
        <li>
          <Link href="/checklist">Checklist</Link> — eight transition tasks you can tick off.
        </li>
      </ul>

      <SourcesList ids={["S1", "S2", "S4"]} />
    </>
  );
}
