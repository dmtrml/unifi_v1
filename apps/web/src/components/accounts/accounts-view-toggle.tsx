'use client';

type ViewMode = 'groups' | 'table';

interface ViewToggleProps {
  value: ViewMode;
  onChange: (view: ViewMode) => void;
}

export function AccountsViewToggle({ value, onChange }: ViewToggleProps) {
  const handleChange = (next: ViewMode) => {
    if (next !== value) {
      onChange(next);
    }
  };

  return (
    <div className="view-toggle" role="tablist" aria-label="Accounts view">
      <button
        type="button"
        role="tab"
        aria-selected={value === 'groups'}
        className={`view-toggle-btn ${value === 'groups' ? 'active' : ''}`}
        onClick={() => handleChange('groups')}
      >
        Grouped
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={value === 'table'}
        className={`view-toggle-btn ${value === 'table' ? 'active' : ''}`}
        onClick={() => handleChange('table')}
      >
        Detailed table
      </button>
    </div>
  );
}
