import './YearFilter.css'

export default function YearFilter({ years, selected, onChange }) {
  const options = ['all', ...years]
  return (
    <div className="year-filter">
      <span className="year-filter-label">Filter by year:</span>
      <div className="year-filter-btns">
        {options.map((y) => (
          <button
            key={y}
            type="button"
            className={`year-filter-btn ${selected === y ? 'active' : ''}`}
            onClick={() => onChange(y)}
          >
            <div className="year-filter-btn-inner">
              {y === 'all' ? 'All Years' : y}
              <div className="year-filter-btn-shine" />
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
