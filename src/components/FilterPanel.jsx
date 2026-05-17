import React, { useState } from 'react';
import '../styles/FilterPanel.css';
import { FaFilter, FaChevronDown, FaChevronUp, FaSearch } from 'react-icons/fa';

function FilterPanel({ filters, onChange, onClear }) {
  const [showMore, setShowMore] = useState(false);

  const durationOptions = [
    { value: '', label: 'Any' },
    { value: '1', label: '1 Month' },
    { value: '2', label: '2 Months' },
    { value: '3', label: '3 Months' },
    { value: '6', label: '6 Months' },
    { value: '12', label: '12 Months' },
  ];

  const stipendMarks = ['0', '2K', '4K', '6K', '8K', '10K'];

  const stipendMax = 10000;
  const stipendPercent = (filters.stipend / stipendMax) * 100;

  return (
    <aside className="filter-panel">
      <div className="filter-panel__header">
        <span className="filter-panel__icon"><FaFilter /></span>
        <h2 className="filter-panel__title">Filters</h2>
      </div>

      <div className="filter-group">
        <label className="filter-label" htmlFor="profile-input">Profile</label>
        <input
          id="profile-input"
          className="filter-input"
          type="text"
          placeholder="e.g. Marketing"
          value={filters.profile}
          onChange={(e) => onChange('profile', e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label className="filter-label" htmlFor="location-input">Location</label>
        <input
          id="location-input"
          className="filter-input"
          type="text"
          placeholder="e.g. Delhi"
          value={filters.location}
          onChange={(e) => onChange('location', e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label className="filter-checkbox">
          <input
            type="checkbox"
            checked={filters.workFromHome}
            onChange={(e) => onChange('workFromHome', e.target.checked)}
          />
          <span>Work from home</span>
        </label>
        <label className="filter-checkbox">
          <input
            type="checkbox"
            checked={filters.partTime}
            onChange={(e) => onChange('partTime', e.target.checked)}
          />
          <span>Part-time</span>
        </label>
      </div>

      <div className="filter-group">
        <label className="filter-label">Desired minimum monthly stipend (₹)</label>
        <div className="slider-wrapper">
          <input
            className="filter-slider"
            type="range"
            min="0"
            max={stipendMax}
            step="500"
            value={filters.stipend}
            onChange={(e) => onChange('stipend', Number(e.target.value))}
            style={{
              background: `linear-gradient(to right, #006fa9 ${stipendPercent}%, #d1d5db ${stipendPercent}%)`,
            }}
          />
          <div className="slider-marks">
            {stipendMarks.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>
      </div>

      {showMore && (
        <div className="filter-group">
          <label className="filter-label" htmlFor="duration-select">Duration (months)</label>
          <select
            id="duration-select"
            className="filter-select"
            value={filters.duration}
            onChange={(e) => onChange('duration', e.target.value)}
          >
            {durationOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="filter-panel__links">
        <button
          className="filter-link"
          onClick={() => setShowMore(!showMore)}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
        >
          {showMore ? (
            <>View less filters <FaChevronUp size={10} /></>
          ) : (
            <>View more filters <FaChevronDown size={10} /></>
          )}
        </button>
        <button className="filter-link filter-link--clear" onClick={onClear}>
          Clear all
        </button>
      </div>

      <div className="filter-group filter-group--keyword">
        <label className="filter-label">Keyword Search</label>
        <div className="keyword-input-wrapper">
          <input
            className="filter-input"
            type="text"
            placeholder="e.g. Design, Mumbai, Infosys"
            value={filters.keyword}
            onChange={(e) => onChange('keyword', e.target.value)}
          />
          <button 
            className="keyword-search-btn" 
            aria-label="Search"
            style={{ color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <FaSearch size={12} />
          </button>
        </div>
      </div>
    </aside>
  );
}

export default FilterPanel;
