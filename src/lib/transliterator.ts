import { ALL_MAPPINGS } from './mappings';

/**
 * Transliterate Arabizi text to Arabic while preserving markdown syntax.
 * Markdown characters (*, _, #, `, [, ], (, )) have no mappings and pass through untouched.
 */
export function transliterate(text: string): string {
  let result = '';
  let i = 0;

  while (i < text.length) {
    let matched = false;

    // Try longest matches first (ALL_MAPPINGS is sorted by length descending)
    for (const mapping of ALL_MAPPINGS) {
      const len = mapping.arabizi.length;
      if (i + len <= text.length) {
        const substr = text.slice(i, i + len);
        // Case-insensitive match for Arabizi letters
        if (substr.toLowerCase() === mapping.arabizi.toLowerCase()) {
          result += mapping.arabic;
          i += len;
          matched = true;
          break;
        }
      }
    }

    if (!matched) {
      // Preserve original character (spaces, punctuation, markdown syntax, etc.)
      result += text[i];
      i++;
    }
  }

  return result;
}