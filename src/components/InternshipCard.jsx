import React from 'react';
import '../styles/InternshipCard.css';
// NOTE: This component renders a card for a single internship posting.
// It separates UI logic from data formatting and includes minimal documentation.
import { FaMapMarkerAlt, FaMoneyBillWave, FaRegCalendarAlt, FaRegClock, FaStar, FaBriefcase } from 'react-icons/fa';

function getInitials(name) {
  return (name || '')
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

function CompanyLogo({ logo, company }) {
  const [imgError, setImgError] = React.useState(false);
  const src = logo ? `https://internshala-uploads.internshala.com/logo/${logo}` : null;

  if (!src || imgError) {
    return (
      <div className="card__logo card__logo--fallback">
        {getInitials(company)}
      </div>
    );
  }

  return (
    <img
      className="card__logo"
      src={src}
      alt={company}
      onError={() => setImgError(true)}
    />
  );
}

// Simple reusable badge component to keep markup DRY
function Badge({ className, children }) {
  return <span className={`badge ${className}`}>{children}</span>;
}

import PropTypes from 'prop-types';

/**
 * InternshipCard component renders a single internship posting.
 * @param {{ internship: {
 *   title: string,
 *   company_name: string,
 *   profile_name?: string,
 *   company_logo?: string,
 *   work_from_home?: boolean,
 *   part_time?: boolean,
 *   is_ppo?: boolean,
 *   location_names?: string[],
 *   duration?: string,
 *   stipend?: { salary?: string },
 *   start_date?: string,
 *   posted_on?: string,
 *   expiring_in?: string,
 *   is_premium?: boolean
 * }}} props
 */
function InternshipCard({ internship }) {
  const {
    title,
    company_name,
    profile_name,
    company_logo,
    work_from_home,
    part_time,
    is_ppo,
    location_names = [],
    duration,
    stipend,
    start_date,
    posted_on,
    expiring_in,
    is_premium,
  } = internship;

  const locationText = work_from_home
    ? 'Work from home'
    : location_names.slice(0, 2).join(', ') +
      (location_names.length > 2 ? ` +${location_names.length - 2}` : '');

  const stipendText = stipend?.salary ?? 'Unpaid';

  return (
    <div className="card">
      <div className="card__top">
        <div className="card__left">
          <div className="card__title-row">
            <h3 className="card__title">{title}</h3>
            {is_premium && <Badge className="badge--featured"><FaStar /> Featured</Badge>}
          </div>
          <p className="card__company">{company_name}</p>

          <div className="card__meta">
            <div className="card__meta-item">
              <span className="card__meta-icon"><FaMapMarkerAlt /></span>
              <span>{locationText}</span>
            </div>
            <div className="card__meta-item">
              <span className="card__meta-icon"><FaMoneyBillWave /></span>
              <span>{stipendText}</span>
            </div>
            <div className="card__meta-item">
              <span className="card__meta-icon"><FaRegCalendarAlt /></span>
              <span>{duration}</span>
            </div>
            <div className="card__meta-item">
              <span className="card__meta-icon"><FaRegClock /></span>
              <span>{start_date}</span>
            </div>
          </div>

          <div className="card__badges">
            {work_from_home && (
              <Badge className="badge--blue">Work From Home</Badge>
            )}
            {part_time && (
              <Badge className="badge--green">Part-time</Badge>
            )}
            {is_ppo && (
              <Badge className="badge--orange"><FaBriefcase /> PPO</Badge>
            )}
            {profile_name && (
              <Badge className="badge--gray">{profile_name}</Badge>
            )}
          </div>
        </div>

        <CompanyLogo logo={company_logo} company={company_name} />
      </div>

      <div className="card__footer">
        <span className="card__posted">
          <FaRegClock /> {posted_on}
          {expiring_in && (
            <span className="card__expiry"> · {expiring_in}</span>
          )}
        </span>
        <button className="card__apply-btn">Apply now</button>
      </div>
    </div>
  );
}

InternshipCard.propTypes = {
  internship: PropTypes.shape({
    title: PropTypes.string.isRequired,
    company_name: PropTypes.string.isRequired,
    profile_name: PropTypes.string,
    company_logo: PropTypes.string,
    work_from_home: PropTypes.bool,
    part_time: PropTypes.bool,
    is_ppo: PropTypes.bool,
    location_names: PropTypes.arrayOf(PropTypes.string),
    duration: PropTypes.string,
    stipend: PropTypes.shape({ salary: PropTypes.string }),
    start_date: PropTypes.string,
    posted_on: PropTypes.string,
    expiring_in: PropTypes.string,
    is_premium: PropTypes.bool,
  }).isRequired,
};

export default InternshipCard;
