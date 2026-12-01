import React, { useCallback } from 'react';
import { useData } from '../../utils/DataContext';
import { ACTION_TYPES } from '../../utils/appReducer';
import StudyCard, { groupAdjacentConditions } from '../StudyCard/StudyCard';
import Timeline from '../Timeline/TimelineContainer';
import FilterContainer from '../FilterComponents/FilterComponents';
import Papa from 'papaparse';
import './Main.css';

const Main = () => {
  const { 
    loading, 
    error, 
    startYear,
    endYear,
    searchQuery,
    activeFilters,
    metadata,
    studies,
    filteredStudies,
    studiesOutsideCurrentRange,
    dispatch
  } = useData();
  
  const exportToCSV = useCallback(() => {
    if (!filteredStudies.length || !metadata) return;

    const exportData = filteredStudies.map(study => {
      const exportRow = {};
      metadata.columns.forEach(column => {
        if (study[column] !== undefined) {
          if (Array.isArray(study[column])) {
            exportRow[column] = study[column].join(', ');
          } else {
            exportRow[column] = study[column];
          }
        } else {
          exportRow[column] = '';
        }
      });
      
      return exportRow;
    });
    
    const csv = Papa.unparse({
      fields: metadata.columns,
      data: exportData
    });
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    let filename = 'eeg-music-studies';
    filename += `-${startYear}-to-${endYear}`;
    if (searchQuery) {
      filename += `-search-${searchQuery.replace(/\s+/g, '-')}`;
    }
    filename += '.csv';
    
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [filteredStudies, metadata, startYear, endYear, searchQuery]);
  
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading EEG Music Studies Database and Visualizer...</p>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="error-container">
        <h2>Error Loading Data</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Try Again</button>
      </div>
    );
  }
  
  const studyCount = new Set(studies.map(study => study['Study Name'].trim().toLowerCase())).size;
  const { min, max } = metadata.yearRange;

  return (
    <main className="eeg-music-container">
      <header className="masthead">
        <p>Jeremy J.X. Hsiao</p>
        <a href="https://thechangelab.stanford.edu/the-evolution-of-eeg-based-music/">Capstone research <span aria-hidden="true">↗</span></a>
      </header>
      <div className="index-intro">
        <div className="intro-copy">
          <h1>EEG music<br /> studies</h1>
          <p>Music perception and cognition, {min} to {max}.</p>
          <p className="corpus-size">{studyCount} studies · {studies.length} experimental conditions</p>
        </div>
        <Timeline />
      </div>
      <FilterContainer />

      <div className="results-info">
        <h2>Study index</h2>
        <p className="results-count" role="status">
          {filteredStudies.length} {filteredStudies.length === 1 ? 'condition' : 'conditions'} · {startYear} to {endYear}
        </p>
        <button className="export-btn" disabled={!filteredStudies.length} onClick={exportToCSV}>
          Export CSV
        </button>
      </div>

      {filteredStudies.length > 0 ? (
        <div className="studies-grid">
          {groupAdjacentConditions(filteredStudies).map(conditions => (
            <StudyCard key={conditions[0].id} conditions={conditions} />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <h3>No matching conditions from {startYear} to {endYear}</h3>
          
          {studiesOutsideCurrentRange?.length > 0 && (
            <div className="outside-range-notification">
              <p>{studiesOutsideCurrentRange.length} matching {studiesOutsideCurrentRange.length === 1 ? 'condition falls' : 'conditions fall'} outside this range.</p>
              <button 
                className="navigate-to-match-btn"
                onClick={() => dispatch({ type: ACTION_TYPES.SET_YEAR_RANGE, payload: { start: min, end: max } })}
              >
                Search all years
              </button>
            </div>
          )}
          
          <p>Try adjusting your year range, filters, or search term</p>
          {(Object.keys(activeFilters).length > 0 || searchQuery) && (
            <button 
              className="reset-btn" 
              onClick={() => dispatch({ type: ACTION_TYPES.CLEAR_FILTERS })}
            >
              Clear All Filters
            </button>
          )}
        </div>
      )}
    </main>
  );
};

export default Main;