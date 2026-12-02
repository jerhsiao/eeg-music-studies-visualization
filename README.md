# EEG music studies

This database covers 197 experimental conditions from 44 EEG studies of music perception and cognition published between 1975 and 2025. Each row describes one condition, including the stimulus, participants, EEG recording setup and findings.

[Browse the database](https://eeg-music-studies-visualization.vercel.app/) · [Jeremy J.X. Hsiao’s capstone research](https://thechangelab.stanford.edu/the-evolution-of-eeg-based-music/)

## Using the database

- Select a timeline bar or a focus year to see conditions within five years of that date. Choose **All years** to reset the range. When a filter or search is active, the timeline shows matching conditions against each year's total.
- Under **Compare methods**, choose a measure such as stimulus type or participant count. **By year** shows the breakdown for each year. A condition can contribute to several categories.
- Search by title, author or keyword. **Filters and sorting** includes the exact year range, participant and recording characteristics, and public dataset availability. Open a condition in the study index to read its methods and findings.
- **Export CSV** downloads the matching conditions in the selected order, with the original 29 column headings.

## Running locally

From the repository root:

```sh
npm ci
npm start
```

The development server defaults to `http://localhost:3000`. The app reads the [study CSV](public/eeg-music-studies-database.csv) from the public folder. To update the database, follow the [data entry guidelines](data-entry-guidelines.md).

```sh
npm run validate
npm test -- --watchAll=false
npm run build
```

The validator reports problems by CSV row. The tests cover normalization, filtering, chart counts and condition grouping. React stores the current selection in `DataContext`. The cards, method charts and CSV export use the same filtered records.

## CSV fields

The examples below come from Michael Wagner's 1975 study.

| Field | Description | Example |
|-------|-------------|---------|
| Study Name | Title of the study | "Effect of Music and Biofeedback on Alpha Brainwave Rhythms and Attentiveness" |
| Authors | Study authors | "Michael Wagner" |
| Year | Publication year | 1975 |
| DOI/URL | Digital Object Identifier or web link | "https://doi.org/10.2307/3345198" |
| Dataset | Link to public dataset if available | "NA" |
| Study Description | Brief description of study purpose | "This study investigates alpha rhythm production in musicians vs. nonmusicians during passive listening to two musical excerpts (slow and brisk tempo) and silence." |
| Paradigm Type | Experimental paradigm | "Controlled" |
| Stimulus Type | Category of musical stimulus | "Musical Excerpt" |
| Stimulus Description | Detailed description of stimuli | "Slow tempo, orchestral" |
| Composer | Composer of musical stimuli | "Camille Saint-Saëns" |
| Passage Name | Name of musical piece used | "Saint-Saëns: Symphony No. 3 in C Minor, Op. 78 (2nd Movement)" |
| Passage Length | Duration of stimuli | "2 minutes" |
| Musical Features Analyzed | Features examined | "Tempo, Pulse, Cortical Activation (Alpha Rhythms), Attentiveness" |
| Task Description | What participants were asked to do | "EEG-monitored passive listening with and without alpha biofeedback; subjects rated attentiveness after each excerpt" |
| Number of Participants | Sample size | "60" |
| Demographics | Age range, gender, etc. | "Undergraduate students from Florida State University; musicians and nonmusicians" |
| Musical Training | Musical experience of participants | "Mixed Groups" |
| EEG System Used | Recording equipment | "Aquarius Electronics 'Alphaphone Brainwave Analyzer'" |
| Channel Count | Number of EEG channels | "19 channels, 10–20 system" |
| Findings | Key results | "Musicians produced significantly more alpha than nonmusicians; no significant difference between musical stimuli or feedback condition; attentiveness ratings were higher for music than silence, but alpha rhythm did not correlate with attentiveness reports" |
| Sampling Rate | Recording sample rate | "Not Reported" |
| Recording Environment | Where EEG was recorded | "Sound-treated room at FSU School of Music" |
| Data Format | File format of recordings | "Not Reported" |
| Preprocessing | Signal processing steps | "Manual alpha duration timing using EEG-linked timer; no digital preprocessing reported" |
| License | Data usage license | "Copyright by the Journal of Research in Music Education (MENC), 1975" |
| EEG Analysis Techniques | Analysis methods | "Manual timing of alpha rhythm duration using EEG-linked digital timer" |
| Statistical Tests | Statistical approaches | "Repeated-measures ANOVA" |
| Event Markers | How events were marked | "Math problems used to block alpha before each aural condition" |
| Publication | Citation for published paper | "Journal of Research in Music Education 23(1) 3-13" |

## Credits

Jeremy J.X. Hsiao compiled the database from the cited researchers' publications. The Publication and Dataset links on the study cards lead to the original sources where available. The License field records usage terms reported for individual records.

The software uses the [MIT license](LICENSE.txt). Contact Jeremy at jeremyjxhsiao@gmail.com.
