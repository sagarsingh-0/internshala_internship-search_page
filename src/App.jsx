import React, { useState, useEffect, useMemo } from 'react';
import FilterPanel from './components/FilterPanel';
import InternshipList from './components/InternshipList';
import './styles/App.css';
import { FaTimes } from 'react-icons/fa';

// Source: https://internshala.com/hiring/search
// Fetched via /api/internships (a server-side proxy) to bypass browser CORS restrictions.
// The proxy forwards requests directly to the Internshala API with no data modification.
const API_URL = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/api/internships`;

const DEFAULT_FILTERS = {
  profile: '',
  location: '',
  workFromHome: false,
  partTime: false,
  stipend: 0,
  duration: '',
  keyword: '',
};

function applyFilters(internships, filters) {
  return internships.filter((item) => {
    const profileQ = filters.profile.trim().toLowerCase();
    if (profileQ) {
      const inProfile = (item.profile_name || '').toLowerCase().includes(profileQ);
      const inTitle = (item.title || '').toLowerCase().includes(profileQ);
      if (!inProfile && !inTitle) return false;
    }

    const locationQ = filters.location.trim().toLowerCase();
    if (locationQ) {
      if (item.work_from_home) {
        if (!'work from home'.includes(locationQ)) return false;
      } else {
        const locationMatch = (item.location_names || []).some((loc) =>
          loc.toLowerCase().includes(locationQ)
        );
        if (!locationMatch) return false;
      }
    }

    if (filters.workFromHome && !item.work_from_home) return false;

    if (filters.partTime && !item.part_time) return false;

    if (filters.stipend > 0) {
      const stipendVal = item.stipend?.salaryValue1 ?? 0;
      if (stipendVal < filters.stipend) return false;
    }

    if (filters.duration) {
      const maxDuration = parseInt(filters.duration, 10);
      const itemDuration = parseInt(item.duration ?? '0', 10);
      if (isNaN(itemDuration) || itemDuration > maxDuration) return false;
    }

    const keyword = filters.keyword.trim().toLowerCase();
    if (keyword) {
      const searchable = [
        item.title,
        item.company_name,
        item.profile_name,
        ...(item.location_names || []),
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(keyword)) return false;
    }

    return true;
  });
}

function App() {
  const [allInternships, setAllInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  useEffect(() => {
    async function fetchInternships() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const ids = data.internship_ids ?? Object.keys(data.internships_meta).map(Number);
        const list = ids
          .map((id) => data.internships_meta[String(id)])
          .filter(Boolean);
        setAllInternships(list);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchInternships();
  }, []);

  const filteredInternships = useMemo(
    () => applyFilters(allInternships, filters),
    [allInternships, filters]
  );

  function handleFilterChange(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  function handleClearFilters() {
    setFilters(DEFAULT_FILTERS);
  }

  const activeFilterTags = [
    filters.profile && { key: 'profile', label: `Profile: "${filters.profile}"` },
    filters.location && { key: 'location', label: `Location: "${filters.location}"` },
    filters.workFromHome && { key: 'workFromHome', label: 'Work From Home' },
    filters.partTime && { key: 'partTime', label: 'Part-time' },
    filters.stipend > 0 && {
      key: 'stipend',
      label: `Stipend ≥ ₹${filters.stipend.toLocaleString()}`,
    },
    filters.duration && { key: 'duration', label: `Duration ≤ ${filters.duration} month(s)` },
    filters.keyword && { key: 'keyword', label: `Keyword: "${filters.keyword}"` },
  ].filter(Boolean);

  function removeTag(key) {
    const reset =
      key === 'workFromHome' || key === 'partTime'
        ? false
        : key === 'stipend'
        ? 0
        : '';
    setFilters((prev) => ({ ...prev, [key]: reset }));
  }

  return (
    <div>
      {/* ── Header ─────────────────────────────── */}
      <header className="header">
        <div className="header__inner">
          <a href="/" className="header__logo">
            <span className="header__logo-blue">intern</span>
            <span className="header__logo-orange">shala</span>
          </a>

          <nav className="header__nav">
            {['Internships', 'Courses', 'Jobs'].map((item) => (
              <a
                key={item}
                href="#"
                className={`header__nav-link ${item === 'Internships' ? 'header__nav-link--active' : ''}`}
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <button className="btn-login">Login</button>
            <button className="btn-register">Register</button>
          </div>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────── */}
      <section className="hero">
        <h1 className="hero__total">
          <span>{loading ? '...' : allInternships.length.toLocaleString()}</span> Total Internships
        </h1>
        <p className="hero__subtitle">Latest Summer Internships in India</p>
      </section>

      {/* ── Breadcrumb ─────────────────────────── */}
      <div className="breadcrumb">
        <a href="#">Home</a>
        <span>›</span>
        <span>Internships</span>
      </div>

      {/* ── Main Layout ────────────────────────── */}
      <div className="main-layout">
        <FilterPanel
          filters={filters}
          onChange={handleFilterChange}
          onClear={handleClearFilters}
        />

        <div className="main-layout__content">
          {activeFilterTags.length > 0 && (
            <div className="active-filters">
              {activeFilterTags.map((tag) => (
                <span key={tag.key} className="active-filter-tag">
                  {tag.label}
                  <button 
                    onClick={() => removeTag(tag.key)} 
                    aria-label={`Remove ${tag.label}`}
                    style={{ 
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      background: 'none', 
                      border: 'none', 
                      cursor: 'pointer', 
                      padding: '2px', 
                      marginLeft: '6px',
                      color: 'inherit'
                    }}
                  >
                    <FaTimes size={8} />
                  </button>
                </span>
              ))}
            </div>
          )}

          <InternshipList
            internships={filteredInternships}
            loading={loading}
            error={error}
            onClearFilters={handleClearFilters}
            totalCount={allInternships.length}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
