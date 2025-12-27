import { GITA_VERSES, VerseCategory, GitaVerse } from './gitaVerses';

export function pickRandomVerse(category: VerseCategory): GitaVerse {
  const filtered = GITA_VERSES.filter(v => v.category === category);

  return filtered[Math.floor(Math.random() * filtered.length)];
}
