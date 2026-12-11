/** The first few tags, then "+N more", so cards stay small. The full list is on the detail page. */
function CompactTags({ tags, max = 4 }: { tags: string[]; max?: number }) {
  const shown = tags.slice(0, max);
  const hidden = tags.length - shown.length;
  return (
    <ul className="tags" aria-label="Built with">
      {shown.map((tag) => <li key={tag}>{tag}</li>)}
      {hidden > 0 && <li className="tags-more">+{hidden} more</li>}
    </ul>
  );
}

export default CompactTags;
