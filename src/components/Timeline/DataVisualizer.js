import React, { useMemo, useState } from 'react';
import { useData } from '../../utils/DataContext';
import { DataTransforms } from '../../utils/dataProcessing';

const metrics = {
  'Stimulus Type': 'Stimulus type',
  'Musical Training': 'Musical training',
  'Participant Range': 'Participant count',
  'Channel Count Range': 'Channel count',
  'Paradigm Type': 'Paradigm',
  'Top Features': 'Most analyzed features'
};

const colors = ['#37584b', '#9b5e40', '#54748b', '#aa903c', '#796986', '#477e78', '#a46468', '#696c47', '#433c40', '#6a8d9a', '#977558', '#7679a1'];

export function countCategories(conditions, metric) {
  const totals = {};
  const byYear = {};
  for (const condition of conditions) {
    let values = condition[metric];
    if (metric === 'Top Features') values = condition.normalizedFeatures;
    if (metric === 'Participant Range') {
      values = condition.participantsValue > 0 ? DataTransforms.getParticipantRange(condition.participantsValue) : null;
    }
    if (metric === 'Channel Count Range') values = DataTransforms.getChannelCountRange(condition['Channel Count']);
    if (!values) continue;
    for (const value of new Set(Array.isArray(values) ? values : [values])) {
      totals[value] = (totals[value] || 0) + 1;
      if (!byYear[condition.year]) byYear[condition.year] = {};
      const row = byYear[condition.year];
      row[value] = (row[value] || 0) + 1;
    }
  }
  let categories = Object.keys(totals);
  if (metric === 'Participant Range' || metric === 'Channel Count Range') {
    categories.sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
  } else {
    categories.sort((a, b) => totals[b] - totals[a] || a.localeCompare(b));
  }
  if (metric === 'Top Features') categories = categories.slice(0, 8);
  return { totals, byYear, categories };
}

export default function DataVisualizer() {
  const { studies, filteredStudies } = useData();
  const [metric, setMetric] = useState('Stimulus Type');
  const [overTime, setOverTime] = useState(false);
  const categoryColors = useMemo(() => Object.fromEntries(
    Object.keys(countCategories(studies, metric).totals).sort().map((category, index) =>
      [category, colors[index] || `hsl(${(index * 137.5) % 360} 28% 42%)`])
  ), [studies, metric]);
  const { totals, byYear, categories } = countCategories(filteredStudies, metric);
  const years = Object.keys(byYear);
  const peak = Math.max(1, ...Object.values(totals));
  const yearTotal = year => categories.reduce((sum, category) => sum + (byYear[year][category] || 0), 0);
  const maxYear = Math.max(1, ...years.map(yearTotal));

  return (
    <>
      <div className="metric-controls">
        <label>Group by <select value={metric} onChange={e => setMetric(e.target.value)}>
          {Object.entries(metrics).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select></label>
        <label><input type="checkbox" checked={overTime} onChange={e => setOverTime(e.target.checked)} /> By year</label>
      </div>
      {categories.length === 0 ? <p className="chart-note">No reported values for this selection.</p> : overTime ? (
        <>
          <p className="chart-note">Counts include each category recorded for a condition. Open a year for the breakdown.</p>
          <ul className="metric-key">{categories.map(category => (
            <li key={category}><i style={{ background: categoryColors[category] }} />{category}</li>
          ))}</ul>
          {years.filter(year => yearTotal(year) > 0).map(year => (
            <details key={year} className="year-details">
              <summary><span>{year}</span><span className="metric-track">
                {categories.map(category => <i key={category} style={{
                  width: (100 * (byYear[year][category] || 0) / maxYear) + '%', background: categoryColors[category]
                }} />)}
              </span><b>{yearTotal(year)}</b></summary>
              <ul>{categories.filter(category => byYear[year][category]).map(category => (
                <li key={category}>{category}: {byYear[year][category]}</li>
              ))}</ul>
            </details>
          ))}
        </>
      ) : (
        <ul className="metric-list" aria-label={metrics[metric]}>
          {categories.map(category => <li key={category}>
            <span>{category}</span>
            <span className="metric-track"><span style={{ width: (100 * totals[category] / peak) + '%' }} /></span>
            <b>{totals[category]}</b>
          </li>)}
        </ul>
      )}
    </>
  );
}
