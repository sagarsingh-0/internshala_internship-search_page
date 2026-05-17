import React from 'react';
import InternshipCard from './InternshipCard';
import '../styles/InternshipList.css';
import { FaSearch, FaExclamationTriangle } from 'react-icons/fa';

function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-card__left">
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--subtitle" />
        <div className="skeleton skeleton--meta" />
        <div className="skeleton skeleton--meta skeleton--short" />
      </div>
      <div className="skeleton skeleton--logo" />
    </div>
  );
}

function InternshipList({ internships, loading, error, onClearFilters, totalCount }) {
  if (error) {
    return (
      <div className="list__message list__message--error">
        <p style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          <FaExclamationTriangle /> Failed to load: {error}
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="internship-list">
        {[1, 2, 3, 4, 5].map((n) => (
          <SkeletonCard key={n} />
        ))}
      </div>
    );
  }

  if (internships.length === 0) {
    return (
      <div className="list__message">
        <div className="list__empty-icon" style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
          <FaSearch size={36} color="#9ca3af" />
        </div>
        <h3>No internships found</h3>
        <p>Try to adjust filters or search query.</p>
        <button className="list__clear-btn" onClick={onClearFilters}>
          Clear all filters
        </button>
      </div>
    );
  }

  return (
    <div className="internship-list">
      <p className="list__count">
        Showing <strong>{internships.length}</strong>
        {internships.length !== totalCount && ` of ${totalCount}`} internships
      </p>
      {internships.map((internship) => (
        <InternshipCard key={internship.id} internship={internship} />
      ))}
    </div>
  );
}

export default InternshipList;
