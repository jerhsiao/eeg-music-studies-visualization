import React, { useState } from 'react';
import TimelineBar from './TimelineBar';
import DataVisualizer from './DataVisualizer';
import './Timeline.css';

export default function Timeline() {
  const [byMethod, setByMethod] = useState(false);

  return (
    <section className="timeline-section" aria-labelledby="chart-title">
      <div className="chart-header">
        <h2 id="chart-title">{byMethod ? 'Conditions by method' : 'Conditions by year'}</h2>
        <button className="chart-switch" onClick={() => setByMethod(!byMethod)}>
          {byMethod ? 'View timeline' : 'Compare methods'}
        </button>
      </div>
      <div hidden={byMethod}><TimelineBar /></div>
      <div hidden={!byMethod}><DataVisualizer /></div>
    </section>
  );
}
