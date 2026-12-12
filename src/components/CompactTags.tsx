/** The first few tags only, so cards stay small. The full list is on the detail page. */
function CompactTags({ tags, max = 3 }: { tags: string[]; max?: number }) {
  return (
    <ul className="tags" aria-label="Built with">
      {tags.slice(0, max).map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  );
}

export default CompactTags;
