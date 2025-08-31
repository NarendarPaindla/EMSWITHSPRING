export default function TabSwitch({ tabs = [], value, onChange }) {
    return (
      <div className="tabs">
        {tabs.map(t => (
          <button
            key={t.value}
            className={`tab-btn ${value === t.value ? 'active' : ''}`}
            onClick={() => onChange(t.value)}
          >
            {t.label}
          </button>
        ))}
      </div>
    )
  }
  