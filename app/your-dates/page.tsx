"use client"; // runs in the browser so the page can react to your choice

// YOUR DATES PAGE — pick your year-end month, see your IFRS 18 dates.
import { useState } from "react";
import SourceLink from "@/components/SourceLink";
import SourcesList from "@/components/SourcesList";
import { getIfrs18Dates, monthNames } from "@/lib/dates";

export default function YourDatesPage() {
  // June (month 6) is selected first, as many Pakistani companies use a June year-end.
  const [yearEndMonth, setYearEndMonth] = useState(6);
  const dates = getIfrs18Dates(yearEndMonth);

  return (
    <>
      <h1>Your dates</h1>
      <p className="intro">
        Choose the month your financial year ends. The page shows your first IFRS 18 year
        and the comparative year you will need to restate.
      </p>

      <label htmlFor="year-end">Financial year ends in</label>
      <br />
      <select
        id="year-end"
        value={yearEndMonth}
        onChange={(event) => setYearEndMonth(Number(event.target.value))}
      >
        {monthNames.map((name, index) => (
          <option key={name} value={index + 1}>
            {name}
          </option>
        ))}
      </select>

      <h2>Your results</h2>
      <div className="card-grid">
        <div className="card">
          <p className="card-label">First IFRS 18 year</p>
          <p className="card-value" data-testid="first-year">
            {dates.firstYear.start} – {dates.firstYear.end}
          </p>
          <p>The first annual period beginning on or after 1 January 2027.</p>
          <SourceLink ids={["S1", "S2"]} />
        </div>
        <div className="card">
          <p className="card-label">Comparative year to restate</p>
          <p className="card-value" data-testid="comparative-year">
            {dates.comparativeYear.start} – {dates.comparativeYear.end}
          </p>
          <p>
            IFRS 18 is applied retrospectively, so the prior year&apos;s comparative
            information is restated.
          </p>
          <SourceLink ids={["S2"]} />
        </div>
      </div>

      <div className="notice">
        <p className="muted">
          <strong>Please note:</strong> these dates assume 12-month financial years and that
          you do not choose to apply IFRS 18 early (early application is permitted). The
          dates use the IASB&apos;s effective date; when IFRS 18 takes effect in Pakistan
          depends on adoption by the local regulators, so check the position that applies to
          your company.
        </p>
      </div>

      <SourcesList ids={["S1", "S2"]} />
    </>
  );
}
