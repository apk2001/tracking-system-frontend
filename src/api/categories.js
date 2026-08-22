import { createTrackingApi } from './createTrackingApi';

export const CATEGORIES = [
  {
    key: 'sleep',
    label: 'Sleep',
    api: createTrackingApi('sleep'),
    formFields: [
      { name: 'bedTime', label: 'Bed Time', type: 'datetime' },
      { name: 'wakeTime', label: 'Wake Up Time', type: 'datetime' },
      {
        name: 'quality',
        label: 'Sleep Quality',
        type: 'select',
        options: ['GOOD', 'OK', 'BAD'],
        optionLabels: { GOOD: 'Good', OK: 'Ok', BAD: 'Bad' },
      },
    ],
    tableColumns: [
      { key: 'bedTime', label: 'Bed Time' },
      { key: 'wakeTime', label: 'Wake Up Time' },
      { key: 'totalTime', label: 'Total Time' },
      { key: 'quality', label: 'Quality' },
    ],
  },
  {
    key: 'weight',
    label: 'Weight',
    api: createTrackingApi('weight'),
    formFields: [
      { name: 'weightKg', label: 'Weight (kg)', type: 'number', step: '0.1' },
    ],
    tableColumns: [
      { key: 'date', label: 'Date' },
      { key: 'weightKg', label: 'Weight (kg)' },
    ],
  },
  {
    key: 'food',
    label: 'Food',
    api: createTrackingApi('food'),
    formFields: [
      {
        name: 'foodType',
        label: 'Food Type',
        type: 'select',
        options: ['BREAKFAST', 'LUNCH', 'DINNER', 'SNACKS'],
        optionLabels: { BREAKFAST: 'Breakfast', LUNCH: 'Lunch', DINNER: 'Dinner', SNACKS: 'Snacks' },
      },
      { name: 'description', label: 'Food?', type: 'text', maxLength: 100 },
      { name: 'eatenAt', label: 'Eaten At', type: 'datetime' },
    ],
    tableColumns: [
      { key: 'date', label: 'Date' },
      { key: 'time', label: 'Time' },
      { key: 'foodType', label: 'Food Type' },
      { key: 'description', label: 'Food' },
    ],
  },
  {
    key: 'exercise',
    label: 'Exercise',
    api: createTrackingApi('exercise'),
    formFields: [
      { name: 'activity', label: 'Activity', type: 'text', maxLength: 100 },
      {
        name: 'totalTime',
        label: 'Total Time (HH:MM)',
        type: 'text',
        maxLength: 5,
        placeholder: 'HH:MM',
        pattern: '^([01]\\d|2[0-3]):[0-5]\\d$',
      },
    ],
    tableColumns: [
      { key: 'date', label: 'Date' },
      { key: 'time', label: 'Time' },
      { key: 'activity', label: 'Activity' },
      { key: 'totalTime', label: 'Total Time' },
    ],
  },
  {
    key: 'emotions',
    label: 'Emotions',
    api: createTrackingApi('emotions'),
    formFields: [
      { name: 'feeling', label: 'What do I feel?', type: 'text', maxLength: 100 },
      { name: 'reason', label: 'Why do I feel that?', type: 'textarea', maxLength: 500 },
    ],
    tableColumns: [
      { key: 'date', label: 'Date' },
      { key: 'time', label: 'Time' },
      { key: 'feeling', label: 'Feeling' },
      { key: 'reason', label: 'Reason' },
    ],
  },
  {
    key: 'thoughts',
    label: 'Thoughts',
    api: createTrackingApi('thoughts'),
    formFields: [
      { name: 'content', label: 'Thoughts?', type: 'textarea', maxLength: 1500 },
    ],
    tableColumns: [
      { key: 'date', label: 'Date' },
      { key: 'time', label: 'Time' },
      { key: 'content', label: 'Thoughts' },
    ],
  },
];
