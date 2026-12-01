import { ACTION_TYPES, appReducer, initialState } from '../utils/appReducer';
import { groupAdjacentConditions } from '../components/StudyCard/StudyCard';
import { countCategories } from '../components/Timeline/DataVisualizer';
import { applyFilters, normalizeStudyData } from '../utils/dataProcessing';

const conditions = [
  { year: 1988, Dataset: 'https://example.org/a', normalizedFeatures: ['alpha'], 'Stimulus Type': ['Excerpt', 'Excerpt'] },
  { year: 2025, normalizedFeatures: ['beta'], 'Stimulus Type': ['Tone'] }
];

test('starts with the corpus range and leaves the active range intact after invalid input', () => {
  const state = appReducer(initialState, { type: ACTION_TYPES.DATA_LOAD_SUCCESS, payload: { studies: conditions } });
  expect([state.startYear, state.endYear]).toEqual([1988, 2025]);
  for (const [start, end] of [[2025, 1988], [1900, 2025], [1988, 2030], [1990.5, 2020]]) {
    expect(appReducer(state, { type: ACTION_TYPES.SET_YEAR_RANGE, payload: { start, end } })).toBe(state);
  }
  const range = appReducer(state, { type: ACTION_TYPES.SET_YEAR_RANGE, payload: { start: 2025, end: 2025 } });
  expect([range.startYear, range.endYear, range.selectedYear]).toEqual([2025, 2025, 2025]);
});

test('distribution and yearly breakdown count each filtered condition once per category', () => {
  const subset = applyFilters(conditions, { activeFilters: { Dataset: ['Publicly Available Datasets'] } });
  expect(countCategories(subset, 'Stimulus Type')).toEqual({
    totals: { Excerpt: 1 }, byYear: { 1988: { Excerpt: 1 } }, categories: ['Excerpt']
  });
  expect(countCategories([], 'Stimulus Type').categories).toEqual([]);
});

test('keeps the CSV stimulus names intact in the charts and filters', () => {
  const condition = normalizeStudyData({ Year: '2023', 'Study Name': 'Test', 'Stimulus Type': 'Chords/Melody; Synthesized Music/Tone' }, 1);
  expect(condition['Stimulus Type']).toEqual(['Chords/Melody', 'Synthesized Music/Tone']);
  expect(applyFilters([condition], { activeFilters: { 'Stimulus Type': ['Chords/Melody'] } })).toEqual([condition]);
});


test('groups consecutive conditions in the selected order and keeps each source record', () => {
  const a = { 'Study Name': 'Study A', year: 2015, Authors: 'Gray', id: 'a' };
  const b = { ...a, id: 'b', 'Passage Length': '2 minutes', Dataset: 'https://example.org/b' };
  const c = { ...a, id: 'c', year: 2018 };
  const d = { ...a, id: 'd' };
  expect(groupAdjacentConditions([a, b, c, d])).toEqual([[a, b], [c], [d]]);
  expect(groupAdjacentConditions([])).toEqual([]);
});
