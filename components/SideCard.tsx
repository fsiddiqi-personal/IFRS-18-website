// The card on the left of every page, styled like a profile card.
// The dates here match the facts on the home page.
import Link from "next/link";

export default function SideCard() {
  return (
    <aside className="side-card" aria-label="About IFRS 18">
      <div className="side-card-banner" />
      <div className="side-card-badge" aria-hidden="true">
        18
      </div>
      <p className="side-card-name">IFRS 18 Ready</p>
      <p className="side-card-tagline">
        Moving from IAS 1 to IFRS 18 Presentation and Disclosure in Financial Statements
      </p>
      <ul className="side-card-stats">
        <li>
          Issued <strong>9 Apr 2024</strong>
        </li>
        <li>
          Effective <strong>1 Jan 2027</strong>
        </li>
        <li>
          Replaces <strong>IAS 1</strong>
        </li>
      </ul>
      <Link href="/checklist" className="side-card-link">
        Open your checklist
      </Link>
    </aside>
  );
}
