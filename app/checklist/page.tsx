"use client"; // runs in the browser so ticks can be saved there

// CHECKLIST PAGE — eight transition tasks you can tick off.
import { useSyncExternalStore } from "react";
import SourceLink from "@/components/SourceLink";
import SourcesList from "@/components/SourcesList";
import {
  parseTicks,
  readTicksText,
  readTicksTextOnServer,
  saveTicks,
  subscribe,
} from "@/lib/checklistStore";

// The eight tasks. "id" is a fixed name used to remember the tick;
// you can change the wording in "task" freely.
const tasks = [
  {
    id: "map-categories",
    task: "Map every line in the statement of profit or loss to one of the five categories: operating, investing, financing, income taxes or discontinued operations.",
  },
  {
    id: "subtotals",
    task: "Set up the two new subtotals: operating profit, and profit before financing and income taxes.",
  },
  {
    id: "fx-differences",
    task: "Decide where foreign exchange differences go: in the same category as the income and expenses of the item that caused them.",
  },
  {
    id: "find-mpms",
    task: "List the subtotals used in management commentary, press releases and investor presentations, to identify management-defined performance measures (MPMs).",
  },
  {
    id: "mpm-note",
    task: "Draft the single MPM note: reconciliation to the most comparable IFRS subtotal (with tax and non-controlling interest effects), how each measure is calculated, and the required statement.",
  },
  {
    id: "grouping",
    task: "Review how line items are grouped in the primary statements and notes, and add information for anything labelled 'other'.",
  },
  {
    id: "expenses-by-nature",
    task: "If expenses are presented by function, collect depreciation, amortisation, employee benefits, impairment losses and inventory write-downs for each operating line item.",
  },
  {
    id: "cash-flows-and-comparatives",
    task: "Update the statement of cash flows (start from operating profit; reclassify interest and dividends) and restate the comparative year, including interim reports in the first year.",
  },
];

export default function ChecklistPage() {
  // Reads the saved ticks and re-draws the page whenever they change.
  const ticksText = useSyncExternalStore(subscribe, readTicksText, readTicksTextOnServer);
  const ticked = parseTicks(ticksText);
  const doneCount = tasks.filter((t) => ticked.includes(t.id)).length;

  function toggle(id: string) {
    if (ticked.includes(id)) {
      saveTicks(ticked.filter((item) => item !== id));
    } else {
      saveTicks([...ticked, id]);
    }
  }

  return (
    <>
      <h1>Transition checklist</h1>
      <p className="intro">
        Tick each task when your team has done it. Your ticks are saved in this browser only
        and are never sent anywhere.
      </p>

      <p className="progress" aria-live="polite">
        {doneCount} of {tasks.length} tasks done
      </p>

      <ul className="checklist">
        {tasks.map((item) => {
          const isDone = ticked.includes(item.id);
          return (
            <li key={item.id}>
              <label className={isDone ? "checklist-item done" : "checklist-item"}>
                <input type="checkbox" checked={isDone} onChange={() => toggle(item.id)} />
                <span>{item.task}</span>
              </label>
            </li>
          );
        })}
      </ul>

      <button type="button" onClick={() => saveTicks([])}>
        Clear all ticks
      </button>

      <p className="muted" style={{ marginTop: "1.5rem" }}>
        Tasks are based on the requirements described by the IFRS Foundation.
      </p>
      <SourceLink ids={["S2"]} />

      <SourcesList ids={["S2"]} />
    </>
  );
}
