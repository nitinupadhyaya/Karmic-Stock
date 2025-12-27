export type VerseCategory = 'thought' | 'speech' | 'action';

export type GitaVerse = {
  id: string;
  ref: string;
  text: string;
  translation: string;
  category: VerseCategory;
  themes: string[];
};

export const GITA_VERSES: GitaVerse[] = [
  // 🧠 Thought Karma
  {
    id: 'gita_6_5',
    ref: 'Bhagavad Gita 6.5',
    text: 'उद्धरेदात्मनाऽत्मानं नात्मानमवसादयेत्',
    translation: 'One must uplift oneself by one’s own mind, not degrade oneself.',
    category: 'thought',
    themes: ['self-mastery'],
  },
  {
    id: 'gita_2_55',
    ref: 'Bhagavad Gita 2.55',
    text: 'प्रजहाति यदा कामान्सर्वान्पार्थ मनोगतान्',
    translation: 'When one lets go of desires arising in the mind, one becomes steady.',
    category: 'thought',
    themes: ['equanimity'],
  },

  // 🗣 Speech Karma
  {
    id: 'gita_17_15',
    ref: 'Bhagavad Gita 17.15',
    text: 'अनुद्वेगकरं वाक्यं सत्यं प्रियहितं च यत्',
    translation:
      'Speech that causes no agitation, is truthful, pleasant, and beneficial.',
    category: 'speech',
    themes: ['truth', 'gentleness'],
  },
  {
    id: 'gita_16_2',
    ref: 'Bhagavad Gita 16.2',
    text: 'अहिंसा सत्यमक्रोधः',
    translation: 'Non-violence, truthfulness, and absence of anger.',
    category: 'speech',
    themes: ['ahimsa'],
  },

  // 🏃 Action Karma
  {
    id: 'gita_2_47',
    ref: 'Bhagavad Gita 2.47',
    text: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन',
    translation: 'You have the right to action alone, not to the fruits.',
    category: 'action',
    themes: ['detachment'],
  },
  {
    id: 'gita_3_19',
    ref: 'Bhagavad Gita 3.19',
    text: 'तस्मादसक्तः सततं कार्यं कर्म समाचर',
    translation: 'Perform your duty without attachment.',
    category: 'action',
    themes: ['duty'],
  },
];
