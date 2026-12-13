# IFRS 18 Ready

A small practice website that helps a finance team in Pakistan prepare for the move from **IAS 1** to **IFRS 18 _Presentation and Disclosure in Financial Statements_**.

It has four pages:

1. **Home** – what IFRS 18 is, with four key facts (issued, effective date, what it replaces, how it is applied).
2. **What changes** – the five main changes, each in two or three plain sentences.
3. **Your dates** – pick your financial year-end month to see your first IFRS 18 year and the comparative year to restate.
4. **Checklist** – eight transition tasks you can tick off, with a count of tasks done.

This is a practice site and **not professional advice**.

There is no database, no sign-in, no secret keys and no `.env` file. Nothing is sent anywhere: checklist ticks are saved only in your own browser (clearing your browser data clears them).

---

## How to run it on your computer

You need **Node.js** (the free program that runs the site). Install the "LTS" version from <https://nodejs.org> if you don't have it.

Then open a terminal (PowerShell) in this folder and run these one at a time:

```powershell
npm install
```

```powershell
npm run dev
```

Open <http://localhost:3000> in your browser. Press `Ctrl + C` in the terminal to stop it.

`npm install` only needs running once (and again if `package.json` changes).

Other useful commands:

- `npm run lint` – checks the code for common mistakes.
- `npm run build` – builds the finished site, exactly as Vercel will.

## How to change the colours

All colours live in **one place**: the top of [`app/globals.css`](app/globals.css), in the block that starts with `:root {`.

```css
:root {
  --brand: #0b5d3b;            /* main colour: header bar, headings, buttons */
  --brand-dark: #07432a;       /* darker shade */
  --on-brand: #ffffff;         /* text on top of the main colour */
  --background: #ffffff;       /* page background */
  ...
}
```

Change a hex code (for example `--brand: #1f3a93;` for dark blue), save the file, and the whole site updates. No other file contains colours. Keep text readable: dark text on light backgrounds, light text on dark ones.

## Where the pages live

| What | File |
| --- | --- |
| Home page | `app/page.tsx` |
| What changes | `app/what-changes/page.tsx` |
| Your dates | `app/your-dates/page.tsx` (date rule in `lib/dates.ts`) |
| Checklist | `app/checklist/page.tsx` |
| Header menu / footer | `components/Header.tsx`, `components/Footer.tsx` |
| Source links | `lib/sources.ts` |
| Colours and layout | `app/globals.css` |

## Publishing on Vercel (free)

1. Commit and push this folder to GitHub with GitHub Desktop.
2. Sign in at <https://vercel.com> with your GitHub account, choose **Add New → Project**, and import this repository.
3. Leave the settings as they are (Vercel detects Next.js) and click **Deploy**. No environment variables are needed.

## Sources

Every fact on the site comes from these IFRS Foundation pages, and each fact links to its source:

- **S1** – IFRS 18 standard page: <https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/>
- **S2** – IFRS 18 Project Summary, April 2024 (prepared by IFRS Foundation staff; not authoritative): <https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf>
- **S3** – IFRS 18 on one page, April 2024: <https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/ifrs18-one-page-april2024.pdf>
- **S4** – IFRS 18 supporting materials page: <https://www.ifrs.org/content/ifrs/home/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18.html>

| Fact | Source |
| --- | --- |
| Issued 9 April 2024 | S4 (month also on S1) |
| Effective for annual periods beginning on or after 1 January 2027; early application permitted | S1, S2 |
| Replaces IAS 1; unchanged requirements moved to IFRS 18, IAS 8 or IFRS 7 | S1, S2 |
| Applied retrospectively; prior-year comparatives restated; applies in interim statements in the first year | S2 (page 15) |
| Five categories in profit or loss; foreign exchange differences | S2, S3 |
| Two new subtotals | S1, S2 |
| Management-defined performance measures in a single note | S1, S2 |
| Grouping (aggregation/disaggregation), 'other', specified expenses by nature | S1, S2 |
| Statement of cash flows changes | S2, S3 |
