import React from 'react';
import { useData } from '../../utils/DataContext';
import { ACTION_TYPES } from '../../utils/appReducer';

export default function TimelineBar() {
  const { metadata, searchQuery, activeFilters, selectedYear, startYear, endYear, studyCountsByYear, filteredStudyCountsByYear, dispatch } = useData();
  const { min, max } = metadata.yearRange;
  const years = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  const peak = Math.max(1, ...Object.values(studyCountsByYear));

  const allYears = startYear === min && endYear === max;
  const focused = startYear === Math.max(min, selectedYear - 5) && endYear === Math.min(max, selectedYear + 5);
  const selectYear = year => dispatch({ type: ACTION_TYPES.SET_SELECTED_YEAR, payload: year });

  return (
    <>
      <div className="timeline-plot">
        <div className="timeline-scale" aria-hidden="true"><span>{peak}</span><span>0</span></div>
      <div className="timeline-bars" aria-label="Focus the timeline around a year">
        {years.map(year => {
          const total = studyCountsByYear[year] || 0;
          const matching = filteredStudyCountsByYear[year] || 0;
          const inRange = year >= startYear && year <= endYear;
          const label = year + ': ' + matching + ' of ' + total + ' conditions match';
          return (
            <button key={year} tabIndex={-1} title={label} aria-label={label} className={inRange ? 'in-range' : ''}
              onClick={() => selectYear(year)}>
              <span className="year-total" style={{ height: (100 * total / peak) + '%' }} />
              <span className="year-match" style={{ height: (100 * matching / peak) + '%' }} />
            </button>
          );
        })}
      </div>
      <div className="timeline-axis" aria-hidden="true">
        {years.map(year => <span key={year}>
          {(year === min || year === max || year % 10 === 0) &&
            <small className={year !== min && year !== max && (year - min <= 5 || max - year <= 5) ? 'near-edge' : ''}>{year}</small>}
        </span>)}
      </div>
      </div>
      {(searchQuery || Object.values(activeFilters).some(values => values.length)) && (
        <p className="timeline-key"><span>All conditions</span><span>Matching conditions</span></p>
      )}
      <p className="chart-note">
        <label>Focus year <select value={allYears ? '' : focused ? selectedYear : 'custom'} onChange={e => {
          if (e.target.value) selectYear(Number(e.target.value));
          else dispatch({ type: ACTION_TYPES.SET_YEAR_RANGE, payload: { start: min, end: max } });
        }}>
          <option value="">All years</option>
          {!allYears && !focused && <option value="custom" disabled>{startYear} to {endYear}</option>}
          {years.map(year => <option key={year} value={year}>{year}</option>)}
        </select></label> <span className="range-hint">Includes five years on either side.</span>
      </p>
    </>
  );
}
