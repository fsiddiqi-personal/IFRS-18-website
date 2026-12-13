import { getSource } from "@/lib/sources";

// The "Sources used on this page" list shown at the bottom of each page.
export default function SourcesList({ ids }: { ids: string[] }) {
  return (
    <section className="sources">
      <h2>Sources used on this page</h2>
      <ol>
        {ids.map((id) => {
          const source = getSource(id);
          return (
            <li key={id}>
              <strong>{id}:</strong> {source.title} —{" "}
              <a href={source.url} target="_blank" rel="noopener noreferrer">
                {source.url}
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
