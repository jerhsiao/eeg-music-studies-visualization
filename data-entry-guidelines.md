# Adding EEG music studies

Add one row per experimental condition to [the study CSV](public/eeg-music-studies-database.csv). Keep the column headings and repeat the publication details for each condition from the same study. The [field reference](README.md#csv-fields) includes all 29 columns and an example record.

## Study and sources

- **Study Name, Authors and Year.** Use the original publication title, comma-separated author names and a four-digit year. The app requires a title and accepts years from 1901 through 2030.
- **DOI/URL and Dataset.** Use a DOI beginning with `10.` or an HTTP or HTTPS link. For datasets, the validator also accepts “Available upon request”, “Not publicly provided” and “NA”. Only links appear on the study card.
- **Missing information.** Leave a field empty or use “NA”, “Not Specified” or “Not Reported”. The app omits fields containing only these values.

## Stimuli and participants

- **Paradigm Type.** Use the reported paradigm, such as “Controlled” or “Naturalistic”.
- **Stimulus Type.** Separate categories with commas or semicolons. Preserve slashes within category names such as “Chords/Melody” and “Synthesized Music/Tone”. Other categories include Complete Musical Piece, Musical Excerpt, Computer-Generated Music, Synthetic Rhythms, Music Videos, Percussion, Humming, Spoken Text and Synthetic tones.
- **Composer and Passage Name.** Keep composers’ full names and the name of the piece or excerpt. Separate multiple composers with commas.
- **Passage Length.** Include units with each value, including both ends of a range. Supported formats include `30 seconds`, `2m30s`, `2:30` (minutes and seconds), and `1:23:45` (hours, minutes and seconds). For a range such as `30 seconds to 60 seconds`, the app uses the midpoint for sorting. It accepts approximation marks such as `~` and `≈`.
- **Number of Participants.** Prefer a number such as `24`. Formats such as `N=30` and `32 (16M, 16F)` also work. For a range or a value with ±, the app uses the first number. Use digits when possible because the parser recognizes only a limited set of written numbers.
- **Musical Training.** The filter recognizes Extensive Training, Moderate Training, Minimal Training, Mixed Groups, No Formal Training, Not Reported and Not Applicable. The existing data uses labels such as “Extensive Training (>10 years)”, “Moderate Training (5-10 years)” and “Minimal Training (<5 years)”. Separate multiple labels with commas, for example “Mixed Groups, Moderate Training”.

## EEG recording and analysis

- **EEG System Used.** Include the manufacturer and model when available. The filter uses the recorded name.
- **Channel Count.** Start with the number of channels, for example `64 channels` or `128 electrodes`. Keep electrode placement details after the count. The app groups counts as 1 to 32, 33 to 64, 65 to 128, 129 to 256 and over 256.
- **Sampling Rate.** Include the unit, for example `256 Hz`.
- **Musical Features Analyzed.** Preserve the reported terminology. The feature filter groups recognized terms into frequency bands (delta through gamma), cognitive and emotional measures (attention, emotion, valence, arousal), musical elements (tempo, harmony, melody), brain activity (coherence, power, ERP, synchronization) and advanced analysis (expectancy, imagery, envelope, spectral analysis, localization).
- **Preprocessing, EEG Analysis Techniques, Statistical Tests and Event Markers.** List the reported methods or events, including filter settings and artifact rejection where available. The app splits these fields, Paradigm Type, Musical Training and Musical Features Analyzed on commas, semicolons or slashes.

## Checking an edit

Run the validator from the repository root:

```sh
npm run validate
```

For a different CSV, use `npm run validate -- path/to/file.csv`. Review the reported rows for missing titles, invalid years or links, unrecognized features, and participant, duration or channel values the validator could not extract. Open the affected study in the app to check its display and filters.
