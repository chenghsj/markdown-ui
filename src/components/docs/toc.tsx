export function TableOfContents({
  anchors,
}: {
  anchors: readonly { id: string; title: string }[];
}) {
  return (
    <aside className="docs-toc">
      <p>On this page</p>
      <nav aria-label="On this page">
        {anchors.map(({ id, title }) => (
          <a key={id} href={`#${id}`}>
            {title}
          </a>
        ))}
      </nav>
      <p className="toc-note">
        Editable components.
        <br />A plain text aesthetic.
      </p>
    </aside>
  );
}
