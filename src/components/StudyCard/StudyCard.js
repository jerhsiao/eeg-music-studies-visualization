import React from 'react';
import { useData } from '../../utils/DataContext';
import { ACTION_TYPES } from '../../utils/appReducer';
import './StudyCard.css';

// Keep the chosen condition order, including sorts by participants or passage length.
export function groupAdjacentConditions(studies) {
  const groups = [];
  for (const study of studies) {
    const last = groups[groups.length - 1];
    const previous = last?.[0];
    if (previous && previous['Study Name'] === study['Study Name'] && previous.Authors === study.Authors && previous.year === study.year) {
      last.push(study);
    } else {
      groups.push([study]);
    }
  }
  return groups;
}

const groups = [
  ['Stimulus', ['Paradigm Type', 'Stimulus Type', 'Stimulus Description', 'Composer', 'Passage Name', 'Passage Length', 'Musical Features Analyzed']],
  ['Participants', ['Number of Participants', 'Demographics', 'Musical Training', 'Task Description']],
  ['EEG recording', ['EEG System Used', 'Channel Count', 'Sampling Rate', 'Recording Environment', 'Data Format']],
  ['Analysis', ['Preprocessing', 'EEG Analysis Techniques', 'Statistical Tests', 'Event Markers', 'License']],
];

function display(value) {
  return (Array.isArray(value) ? value.join(', ') : String(value)).replace(/␊/g, ' ').trim();
}

function SourceLink({ url, children }) {
  if (!url) return null;
  return <a href={url.startsWith('10.') ? 'https://doi.org/' + url : url} target="_blank" rel="noopener noreferrer">
    {children} <span aria-hidden="true">↗</span>
  </a>;
}

function Condition({ study, commonDOI, commonDataset }) {
  const { expandedStudies, dispatch } = useData();
  const open = expandedStudies.has(study.id);
  const passage = study['Passage Name'];
  const stimulus = study['Stimulus Description'];
  const type = study['Stimulus Type'];
  const title = passage || stimulus || (type && display(type)) || 'Condition details';
  return (
    <li className="condition-entry" data-condition={study.id}>
      <button className="condition-toggle" aria-expanded={open} aria-controls={study.id + '-details'}
        onClick={() => dispatch({ type: ACTION_TYPES.TOGGLE_EXPANDED_STUDY, payload: study.id })}>
        <span className="stimulus-name">{display(title)}</span>
        <span className="passage-length">{study['Passage Length'] && display(study['Passage Length'])}</span>
        <span className="record-caret" aria-hidden="true" />
      </button>
      {passage && stimulus && <p className="condition-description">{display(stimulus)}</p>}
      <div className="condition-details" id={study.id + '-details'} hidden={!open}>
        {open && <>
          {study['Study Description'] && <p>{display(study['Study Description'])}</p>}
          {study.Findings && <p><strong>Findings</strong> {display(study.Findings)}</p>}
          {study.normalizedFeatures?.length > 0 && <p><strong>Features</strong> {display(study.normalizedFeatures)}</p>}
          {study.Publication && <p className="condition-publication"><strong>Publication</strong> {display(study.Publication)}</p>}
          {groups.map(([label, fields]) => {
            const available = fields.filter(field => study[field] != null && study[field] !== '');
            if (!available.length) return null;
            return <section key={label}>
              <h4>{label}</h4>
              <dl>{available.map(field => <React.Fragment key={field}>
                <dt>{field}</dt><dd>{display(study[field])}{field === 'Sampling Rate' && Number.isFinite(Number(study[field])) && ' Hz'}</dd>
              </React.Fragment>)}</dl>
            </section>;
          })}
          {(!commonDOI || !commonDataset) && <div className="study-links">
            {!commonDOI && <SourceLink url={study['DOI/URL']}>Publication</SourceLink>}
            {!commonDataset && <SourceLink url={study.Dataset}>Dataset</SourceLink>}
          </div>}
        </>}
      </div>
    </li>
  );
}

export default function StudyCard({ conditions }) {
  const first = conditions[0];
  const shared = field => first[field] && conditions.every(study => study[field] === first[field]) ? first[field] : '';
  const doi = shared('DOI/URL');
  const dataset = shared('Dataset');
  const publication = shared('Publication');
  const conditionList = <ul>{conditions.map(study => <Condition key={study.id} study={study} commonDOI={doi} commonDataset={dataset} />)}</ul>;
  return (
    <article className="study-card">
      <p className="study-year">{first.year}</p>
      <div className="study-citation">
        <h3>{first['Study Name']}</h3>
        <p className="study-authors">{display(first.Authors || '')}</p>
        {publication && <p className="publication-name">{display(publication)}</p>}
        <div className="study-links">
          <SourceLink url={doi}>Publication</SourceLink>
          <SourceLink url={dataset}>Dataset</SourceLink>
        </div>
      </div>
      <div className="study-stimuli">
        {conditions.length > 1 ? <details>
          <summary>{conditions.length} experimental conditions</summary>
          {conditionList}
        </details> : conditionList}
      </div>
    </article>
  );
}
