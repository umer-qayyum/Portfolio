/** Renders text and highlights [placeholders] so they're easy to spot and replace. */
export default function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((part, i) =>
        /^\[[^\]]+\]$/.test(part) ? (
          <span key={i} className="placeholder" title="Placeholder: replace with a real figure">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}
