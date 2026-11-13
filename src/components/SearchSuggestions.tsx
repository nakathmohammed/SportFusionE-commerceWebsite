import type { SearchSuggestion } from "../utils/productSearch"

interface Props {
  suggestions: SearchSuggestion[]
  onSelect: (suggestion: SearchSuggestion) => void
  labelledBy?: string
}

export default function SearchSuggestions({
  suggestions,
  onSelect,
  labelledBy,
}: Props) {
  if (suggestions.length === 0) return null

  return (
    <div
      className="search-suggestions"
      role="listbox"
      aria-label={labelledBy ?? "Search suggestions"}
    >
      {suggestions.map((suggestion) => (
        <button
          key={suggestion.id}
          type="button"
          role="option"
          aria-selected="false"
          className="search-suggestion"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onSelect(suggestion)}
        >
          {suggestion.image ? (
            <span className="search-suggestion-image">
              <img src={suggestion.image} alt="" />
            </span>
          ) : (
            <span className="search-suggestion-mark" aria-hidden="true">
              {suggestion.promotion ? "%" : "→"}
            </span>
          )}
          <span className="search-suggestion-copy">
            <strong>{suggestion.label}</strong>
            <small>{suggestion.detail}</small>
          </span>
          <span className="search-suggestion-arrow" aria-hidden="true">
            →
          </span>
        </button>
      ))}
    </div>
  )
}
