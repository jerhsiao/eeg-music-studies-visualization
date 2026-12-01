import React, { useCallback, useState, useRef, useEffect } from 'react';
import { useData } from '../../utils/DataContext';
import { ACTION_TYPES } from '../../utils/appReducer';
import './FilterComponents.css';

export const StandardFilter = ({ category, options }) => {
  const { activeFilters, openDropdowns, dispatch } = useData();
  
  const toggleDropdown = useCallback(() => {
    dispatch({
      type: ACTION_TYPES.TOGGLE_DROPDOWN,
      payload: category.key
    });
  }, [category.key, dispatch]);
  
  const handleFilterChange = useCallback((value, e) => {
    if (e && e.target.tagName.toLowerCase() !== 'input') {
      e.preventDefault();
    }

    dispatch({
      type: ACTION_TYPES.TOGGLE_FILTER,
      payload: { 
        category: category.key, 
        value 
      }
    });
  }, [category.key, dispatch]);
  
  return (
    <div className="filter-dropdown">
      <button type="button"
        className="filter-dropdown-header" 
        aria-expanded={Boolean(openDropdowns[category.key])}
        onClick={toggleDropdown}
      >
        <span>{category.label}</span>
        <span className="dropdown-arrow" aria-hidden="true">
          {openDropdowns[category.key] ? '▲' : '▼'}
        </span>
      </button>
      
      {openDropdowns[category.key] && (
        <div className="filter-options-dropdown">
          {options.map(value => (
            <div 
              key={`${category.key}-${value}`}
              className={`filter-option ${(activeFilters[category.key] || []).includes(value) ? 'active' : ''}`}
              onClick={(e) => handleFilterChange(value, e)}
            >
              <label className="filter-checkbox">
                <input
                  type="checkbox"
                  checked={(activeFilters[category.key] || []).includes(value)}
                  onChange={(e) => handleFilterChange(value, e)}
                  onClick={(e) => e.stopPropagation()}
                />
                <span className="filter-label">{value}</span>
              </label>
            </div>
          ))}
        </div>
      )}
      
      {(activeFilters[category.key] || []).length > 0 && (
        <div className="active-filter-count">
          {(activeFilters[category.key] || []).length} selected
        </div>
      )}
    </div>
  );
};

export const SearchableFilter = ({ category, options, placeholder }) => {
  const { activeFilters, dispatch } = useData();
  const [searchValue, setSearchValue] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  
  const filteredOptions = searchValue
    ? options.filter(option => 
        option.toLowerCase().includes(searchValue.toLowerCase())
      )
    : options;
  
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  const selectOption = useCallback((option) => {
    dispatch({
      type: ACTION_TYPES.TOGGLE_FILTER,
      payload: {
        category: category.key,
        value: option
      }
    });
    
    setSearchValue('');
    setShowDropdown(false);
  }, [category.key, dispatch]);
  
  const removeOption = useCallback((option) => {
    dispatch({
      type: ACTION_TYPES.REMOVE_FILTER,
      payload: {
        category: category.key,
        value: option
      }
    });
  }, [category.key, dispatch]);
  
  return (
    <div className="filter-search">
      <div className="autocomplete-container" ref={dropdownRef}>
        <input
          type="text"
          className="autocomplete-input"
          aria-label={category.label}
          placeholder={placeholder}
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onFocus={() => setShowDropdown(true)}
        />
        
        {showDropdown && searchValue && (
          <div className="autocomplete-dropdown">
            {filteredOptions.length > 0 ? (
              filteredOptions.map(option => (
                <button type="button"
                  key={option} 
                  className={`autocomplete-item ${(activeFilters[category.key] || []).includes(option) ? 'active' : ''}`}
                  onClick={() => selectOption(option)}
                >
                  {option}
                </button>
              ))
            ) : (
              <div className="autocomplete-item no-results">
                No matching {category.label.toLowerCase()} found
              </div>
            )}
          </div>
        )}
      </div>
      
      {(activeFilters[category.key] || []).length > 0 && (
        <div className="active-filter-tags">
          {(activeFilters[category.key] || []).map(option => (
            <div key={option} className="active-filter-tag">
              <span>{option}</span>
              <button 
                className="remove-filter-tag"
                aria-label={`Remove ${option}`}
                onClick={() => removeOption(option)}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const MusicalFeaturesFilter = () => {
  const { metadata, activeFilters, openDropdowns, dispatch } = useData();
  
  const featureCategories = metadata?.featureCategories || [];
  
  const toggleDropdown = useCallback(() => {
    dispatch({
      type: ACTION_TYPES.TOGGLE_DROPDOWN,
      payload: 'Features Analyzed'
    });
  }, [dispatch]);
  
  const handleFeatureFilterChange = useCallback((feature, e) => {
    if (e && e.target.tagName.toLowerCase() !== 'input') {
      e.preventDefault();
    }

    dispatch({
      type: ACTION_TYPES.TOGGLE_FILTER,
      payload: {
        category: 'normalizedFeatures',
        value: feature
      }
    });
  }, [dispatch]);
  
  const featureGroups = {
    "EEG Frequency Bands": ["delta", "theta", "alpha", "beta", "gamma"],
    "Cognitive & Emotional": ["attention", "emotion", "valence", "arousal"],
    "Musical Elements": ["tempo", "harmony", "melody"],
    "Brain Activity": ["coherence", "power", "erp", "synchronization"],
    "Advanced Analysis": ["expectancy", "imagery", "envelope", "spectral", "localization"]
  };
  
  return (
    <div className="filter-dropdown features-filter">
      <button type="button"
        className="filter-dropdown-header" 
        aria-expanded={Boolean(openDropdowns['Features Analyzed'])}
        onClick={toggleDropdown}
      >
        <span>Features Analyzed</span>
        <span className="dropdown-arrow" aria-hidden="true">{openDropdowns['Features Analyzed'] ? '▲' : '▼'}</span>
      </button>
      
      {openDropdowns['Features Analyzed'] && (
        <div className="filter-options-dropdown features-dropdown">
          {Object.entries(featureGroups).map(([groupName, features]) => (
            <div key={groupName} className="feature-group">
              <div className="feature-group-header">{groupName}</div>
              <div className="feature-filter-grid">
                {features.map(feature => {
                  const featureData = featureCategories.find(f => f.name === feature);
                  if (!featureData) return null;
                  
                  return (
                    <div 
                      key={`feature-${feature}`}
                      className={`filter-option ${(activeFilters['normalizedFeatures'] || []).includes(feature) ? 'active' : ''}`}
                      onClick={(e) => handleFeatureFilterChange(feature, e)}
                    >
                      <label className="filter-checkbox">
                        <input
                          type="checkbox"
                          checked={(activeFilters['normalizedFeatures'] || []).includes(feature)}
                          onChange={(e) => handleFeatureFilterChange(feature, e)}
                          onClick={(e) => e.stopPropagation()}
                        />
                        <span className="filter-label">
                          {feature.charAt(0).toUpperCase() + feature.slice(1)}
                          <span className="feature-count">({featureData.count})</span>
                        </span>
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
      
      {(activeFilters['normalizedFeatures'] || []).length > 0 && (
        <div className="active-filter-count">
          {(activeFilters['normalizedFeatures'] || []).length} selected
        </div>
      )}
    </div>
  );
};

export const SortOptionsFilter = ({ sortOptions, currentSort }) => {
  const { openDropdowns, dispatch } = useData();
  const sortDropdownRef = useRef(null);
  
  const toggleDropdown = useCallback(() => {
    dispatch({
      type: ACTION_TYPES.TOGGLE_DROPDOWN,
      payload: 'Sort By'
    });
  }, [dispatch]);
  
  const handleSortChange = useCallback((sortValue) => {
    dispatch({
      type: ACTION_TYPES.SET_SORT_OPTION,
      payload: sortValue
    });
  }, [dispatch]);
  
  useEffect(() => {
    if (!openDropdowns['Sort By']) return;

    const handleClickOutside = (event) => {
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target)) {
        dispatch({
          type: ACTION_TYPES.CLOSE_ALL_DROPDOWNS
        });
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openDropdowns, dispatch]);
  
  return (
    <div className="sort-dropdown" ref={sortDropdownRef}>
      <button type="button"
        className="filter-dropdown-header" 
        aria-expanded={Boolean(openDropdowns['Sort By'])}
        onClick={toggleDropdown}
      >
        <span>Sort By: {sortOptions.find(opt => opt.value === currentSort)?.label || 'Default'}</span>
        <span className="dropdown-arrow" aria-hidden="true">{openDropdowns['Sort By'] ? '▲' : '▼'}</span>
      </button>
      
      {openDropdowns['Sort By'] && (
        <div className="filter-options-dropdown">
          {sortOptions.map(option => (
            <button type="button"
              key={option.value} 
              className={`sort-option ${currentSort === option.value ? 'active' : ''}`}
              onClick={() => handleSortChange(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export const YearRangeFilter = () => {
  const { startYear, endYear, metadata, dispatch } = useData();
  const [tempStartYear, setTempStartYear] = useState(startYear);
  const [tempEndYear, setTempEndYear] = useState(endYear);
  
  useEffect(() => {
    setTempStartYear(startYear);
    setTempEndYear(endYear);
  }, [startYear, endYear]);
  
  const { min, max } = metadata.yearRange;

  const applyYearRange = (event) => {
    event.preventDefault();
    dispatch({ type: ACTION_TYPES.SET_YEAR_RANGE, payload: { start: Number(tempStartYear), end: Number(tempEndYear) } });
  };

  return (
    <form className="year-range-inputs" onSubmit={applyYearRange}>
      <div className="year-input-group">
        <label htmlFor="start-year">Start Year:</label>
        <input
          id="start-year"
          type="number"
          min={min}
          max={max}
          required
          value={tempStartYear}
          onChange={e => setTempStartYear(e.target.value)}
        />
      </div>
      
      <div className="year-input-group">
        <label htmlFor="end-year">End Year:</label>
        <input
          id="end-year"
          type="number"
          min={Number(tempStartYear) || min}
          max={max}
          required
          value={tempEndYear}
          onChange={e => setTempEndYear(e.target.value)}
        />
      </div>
      
      <div className="year-input-group">
        <button 
          className="apply-year-range-btn"
          type="submit"
        >
          Apply years
        </button>
      </div>
      <button type="button" className="clear-filters-btn" onClick={() => {
        setTempStartYear(min);
        setTempEndYear(max);
        dispatch({ type: ACTION_TYPES.SET_YEAR_RANGE, payload: { start: min, end: max } });
      }}>All years</button>
    </form>
  );
};

export const FilterContainer = () => {
  const { 
    activeFilters,
    searchQuery,
    sortOption,
    metadata,
    dispatch 
  } = useData();
  
  const topRowFilters = [
    { key: 'Paradigm Type', label: 'Paradigm Type' },
    { key: 'Stimulus Type', label: 'Stimulus Type' },
    { key: 'Musical Training', label: 'Musical Training' },
    { key: 'Participant Range', label: 'Participant Count' }
  ];
  
    const standardTrainingCategories = [
    'Extensive Training',
    'Moderate Training',
    'Minimal Training',
    'Mixed Groups',
    'No Formal Training',
    'Not Reported',
    'Not Applicable'
  ];

  const participantRangeCategories = [
    '1-10',
    '11-25', 
    '26-50',
    '51-100',
    '100+'
  ];
  
  const sortOptions = [
    { value: 'year-asc', label: 'Year (Low to High)' },
    { value: 'year-desc', label: 'Year (High to Low)' },
    { value: 'participants-asc', label: 'Participants (Low to High)' },
    { value: 'participants-desc', label: 'Participants (High to Low)' },
    { value: 'length-asc', label: 'Passage Length (Short to Long)' },
    { value: 'length-desc', label: 'Passage Length (Long to Short)' }
  ];
  
  const clearFilters = useCallback(() => {
    dispatch({ type: ACTION_TYPES.CLEAR_FILTERS });
  }, [dispatch]);
  
  const handleSearchChange = useCallback((e) => {
    dispatch({
      type: ACTION_TYPES.SET_SEARCH_QUERY,
      payload: e.target.value
    });
  }, [dispatch]);
  
  const clearSearch = useCallback(() => {
    dispatch({
      type: ACTION_TYPES.SET_SEARCH_QUERY,
      payload: ''
    });
  }, [dispatch]);
  
  return (
    <div className="filters-container">
      <div className="search-container">
        <input
          type="text"
          aria-label="Search studies"
          placeholder="Search studies by title, author, or keyword"
          value={searchQuery}
          onChange={handleSearchChange}
          className="search-input"
        />
        {searchQuery && (
          <button 
            className="clear-btn" 
            onClick={clearSearch}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>
      
      <details className="filters-section">
        <summary>Filters and sorting{Object.keys(activeFilters).length > 0 && ` (${Object.values(activeFilters).flat().length})`}</summary>
        {Object.keys(activeFilters).length > 0 && (
          <button className="clear-filters-btn" onClick={clearFilters}>Clear filters</button>
        )}
        <YearRangeFilter />
        
        <div className="filter-row-top">
          {topRowFilters.map(category => {
            let options;
            if (category.key === 'Musical Training') {
              options = standardTrainingCategories;
            } else if (category.key === 'Participant Range') {
              options = participantRangeCategories;
            } else {
              options = metadata?.filterOptions?.[category.key] || [];
            }
            
            return (
              <StandardFilter 
                key={category.key}
                category={category}
                options={options}
              />
            );
          })}
          
          <MusicalFeaturesFilter />
        </div>
        
        <div className="filter-row-bottom">
          <SearchableFilter 
            category={{ key: 'EEG System Used', label: 'EEG System' }}
            options={metadata?.filterOptions?.['EEG System Used'] || []}
            placeholder="Search EEG systems..."
          />
          
          <SearchableFilter 
            category={{ key: 'Channel Count', label: 'Channel Count' }}
            options={metadata?.filterOptions?.['Channel Count'] || []}
            placeholder="Search channel counts..."
          />
        </div>
        
        <div className="sort-container">
          <SortOptionsFilter 
            sortOptions={sortOptions}
            currentSort={sortOption}
          />
        </div>
        
        <div className="dataset-filter-container">
          <button
            className="dataset-filter-btn"
            aria-pressed={(activeFilters.Dataset || []).includes('Publicly Available Datasets')}
            onClick={() => {
              dispatch({
                type: ACTION_TYPES.TOGGLE_FILTER,
                payload: { category: 'Dataset', value: 'Publicly Available Datasets' }
              });
            }}
          >
            Has a dataset link
          </button>
        </div>

        {Object.keys(activeFilters).length > 0 && (
          <div className="active-filters-summary">
            {Object.entries(activeFilters).map(([category, values]) => (
              values.map(value => (
                <div key={`${category}-${value}`} className="active-filter-tag">
                  <span>{value}</span>
                  <button 
                    className="remove-filter-tag"
                    aria-label={`Remove ${value}`}
                    onClick={() => {
                      dispatch({
                        type: ACTION_TYPES.REMOVE_FILTER,
                        payload: { category, value }
                      });
                    }}
                  >
                    ×
                  </button>
                </div>
              ))
            ))}
          </div>
        )}
      </details>
    </div>
  );
};

export default FilterContainer;