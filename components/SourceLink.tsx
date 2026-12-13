import { getSource } from "@/lib/sources";

// Shows a small "Source: S1, S2" line under a fact, with each id
// linking to the IFRS Foundation page it came from.
export default function SourceLink({ ids, note }: { ids: string[]; note?: string }) {
  return (
    <p className="source-link">
      Source:{" "}
      {ids.map((id, index) => {
        const source = getSource(id);
        return (
          <span key={id}>
            {index > 0 && ", "}
            <a href={source.url} target="_blank" rel="noopener noreferrer" title={source.title}>
              {id}
            </a>
          </span>
        );
      })}
      {note && ` (${note})`}
    </p>
  );
}
