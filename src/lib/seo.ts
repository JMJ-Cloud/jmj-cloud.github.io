// seo.ts
// Search result descriptions are cut at roughly 160 characters.
const MAX_LENGTH = 160;

// Shorten a long summary at the end of a sentence, or failing that, between words.
export function metaDescription(text: string): string {
  if (text.length <= MAX_LENGTH) return text;

  const sentenceEnd = text.slice(0, MAX_LENGTH).lastIndexOf('. ');
  if (sentenceEnd >= 80) return text.slice(0, sentenceEnd + 1);

  const cut = text.slice(0, MAX_LENGTH - 3);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,:;.]$/, '')}...`;
}
