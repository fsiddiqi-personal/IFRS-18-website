// WHAT CHANGES PAGE — the five main changes, two or three sentences each.
import SourceLink from "@/components/SourceLink";
import SourcesList from "@/components/SourcesList";

const changes = [
  {
    title: "Five categories in the statement of profit or loss",
    text: [
      "Income and expenses must be classified into operating, investing and financing categories, plus income taxes and discontinued operations.",
      "Operating is the default category: it holds everything not classified in the other four.",
      "Foreign exchange differences go in the same category as the item that caused them.",
    ],
    sources: ["S2", "S3"],
  },
  {
    title: "Two new required subtotals",
    text: [
      "Companies must present 'operating profit' and 'profit before financing and income taxes'.",
      "These give every statement of profit or loss a consistent structure that is easier to compare. The overall profit figure does not change.",
    ],
    sources: ["S1", "S2"],
  },
  {
    title: "Disclosure of management-defined performance measures (MPMs)",
    text: [
      "MPMs are subtotals of income and expenses that a company uses in public communications, such as press releases and investor presentations, to show management's view of performance.",
      "They must be explained in a single note, with a reconciliation to the most comparable IFRS subtotal, including the tax and non-controlling interest effects of each item.",
    ],
    sources: ["S1", "S2"],
  },
  {
    title: "Better grouping of information (aggregation and disaggregation)",
    text: [
      "New principles decide whether information belongs in the primary statements or in the notes, and how much detail is needed.",
      "Items should be grouped by shared characteristics, and items labelled 'other' need further information.",
      "Companies that present expenses by function must disclose depreciation, amortisation, employee benefits, impairment losses and inventory write-downs in the notes.",
    ],
    sources: ["S1", "S2"],
  },
  {
    title: "Limited changes to the statement of cash flows",
    text: [
      "Under the indirect method, operating cash flows must start from the operating profit subtotal.",
      "For most companies, interest and dividends paid are generally classified as financing cash flows, and interest and dividends received as investing cash flows.",
    ],
    sources: ["S2", "S3"],
  },
];

export default function WhatChangesPage() {
  return (
    <>
      <h1>What changes</h1>
      <p className="intro">
        The five main changes when moving from IAS 1 to IFRS 18, in plain words.
      </p>

      <ol className="change-list">
        {changes.map((change, index) => (
          <li className="card" key={change.title}>
            <h3>
              <span className="change-number">{index + 1}</span>
              {change.title}
            </h3>
            <p>{change.text.join(" ")}</p>
            <SourceLink ids={change.sources} />
          </li>
        ))}
      </ol>

      <SourcesList ids={["S1", "S2", "S3"]} />
    </>
  );
}
