// Props: title, tags (filter names), activeTag, onSelect
export default function Header({ title, tags, activeTag, onSelect }) {
  return (
    <header className="header">
      <h1>{title}</h1>
      <nav aria-label="Filter projects">
        <ul>
          {tags.map((tag) => (
            <li key={tag}>
              <button
                type="button"
                className={tag === activeTag ? 'filter active' : 'filter'}
                aria-pressed={tag === activeTag}
                onClick={() => onSelect(tag)}
              >
                {tag}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
