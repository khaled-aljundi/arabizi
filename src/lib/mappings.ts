/**
 * Arabizi to Arabic letter mappings
 * Ordered by priority (longer matches first for the trie)
 */

export interface MappingEntry {
  arabizi: string;
  arabic: string;
  name: string;
  examples?: string[];
}

// Core number-based mappings (the "arithmographemes")
export const NUMBER_MAPPINGS: MappingEntry[] = [
  { arabizi: '2', arabic: 'ء', name: 'Hamza', examples: ['so2al → سؤال'] },
  { arabizi: '3', arabic: 'ع', name: 'Ayn', examples: ['3arab → عرب'] },
  { arabizi: '5', arabic: 'خ', name: 'Kha', examples: ['5alas → خلاص'] },
  { arabizi: '6', arabic: 'ط', name: 'Ta (emphatic)', examples: ['6areeq → طريق'] },
  { arabizi: '7', arabic: 'ح', name: 'Ha', examples: ['7ob → حب'] },
  { arabizi: '8', arabic: 'غ', name: 'Ghayn', examples: ['3\'ali → غالي'] },
  { arabizi: '9', arabic: 'ص', name: 'Sad (emphatic)', examples: ['9a7 → صح'] },
];

// Multi-character mappings (must be checked before single chars)
export const MULTI_CHAR_MAPPINGS: MappingEntry[] = [
  { arabizi: 'kh', arabic: 'خ', name: 'Kha', examples: ['khalas → خلاص'] },
  { arabizi: 'sh', arabic: 'ش', name: 'Sheen', examples: ['shams → شمس'] },
  { arabizi: 'gh', arabic: 'غ', name: 'Ghayn', examples: ['ghali → غالي'] },
  { arabizi: 'th', arabic: 'ث', name: 'Tha', examples: ['thalj → ثلج'] },
  { arabizi: 'dh', arabic: 'ذ', name: 'Thal', examples: ['dhahab → ذهب'] },
  { arabizi: 'ch', arabic: 'ش', name: 'Sheen (alternate)', examples: ['chams → شمس'] },
  { arabizi: 'dj', arabic: 'ج', name: 'Jeem', examples: ['djameel → جميل'] },
  { arabizi: 'ph', arabic: 'ف', name: 'Fa', examples: ['phone → فون'] },
  { arabizi: "6'", arabic: 'ظ', name: 'Za (emphatic)', examples: ["6'olm → ظلم"] },
  { arabizi: "9'", arabic: 'ض', name: 'Dad (emphatic)', examples: ["9'arb → ضرب"] },
  { arabizi: "3'", arabic: 'غ', name: 'Ghayn (alternate)', examples: ["3'ali → غالي"] },
  { arabizi: "7'", arabic: 'خ', name: 'Kha (alternate)', examples: ["7'alas → خلاص"] },
  { arabizi: "s'", arabic: 'ص', name: 'Sad (alternate)', examples: ["s'alam → سلام"] },
  { arabizi: "t'", arabic: 'ط', name: 'Ta (alternate)', examples: ["t'areeq → طريق"] },
  { arabizi: "d'", arabic: 'ض', name: 'Dad (alternate)', examples: ["d'arb → ضرب"] },
  { arabizi: "z'", arabic: 'ظ', name: 'Za (alternate)', examples: ["z'olm → ظلم"] },
  { arabizi: 'aa', arabic: 'ا', name: 'Alif (long)', examples: ['salam → سلام'] },
  { arabizi: 'ee', arabic: 'ي', name: 'Ya (long)', examples: ['leen → لين'] },
  { arabizi: 'oo', arabic: 'و', name: 'Waw (long)', examples: ['noor → نور'] },
  { arabizi: 'ou', arabic: 'و', name: 'Waw', examples: ['you → يو'] },
  { arabizi: 'ei', arabic: 'ي', name: 'Ya', examples: ['leil → ليل'] },
];

// Single character mappings
export const SINGLE_CHAR_MAPPINGS: MappingEntry[] = [
  { arabizi: 'a', arabic: 'ا', name: 'Alif' },
  { arabizi: 'b', arabic: 'ب', name: 'Ba' },
  { arabizi: 't', arabic: 'ت', name: 'Ta' },
  { arabizi: 'j', arabic: 'ج', name: 'Jeem' },
  { arabizi: 'g', arabic: 'ج', name: 'Jeem (alternate)' },
  { arabizi: 'd', arabic: 'د', name: 'Dal' },
  { arabizi: 'r', arabic: 'ر', name: 'Ra' },
  { arabizi: 'z', arabic: 'ز', name: 'Zay' },
  { arabizi: 's', arabic: 'س', name: 'Seen' },
  { arabizi: 'f', arabic: 'ف', name: 'Fa' },
  { arabizi: 'q', arabic: 'ق', name: 'Qaf' },
  { arabizi: 'k', arabic: 'ك', name: 'Kaf' },
  { arabizi: 'l', arabic: 'ل', name: 'Lam' },
  { arabizi: 'm', arabic: 'م', name: 'Meem' },
  { arabizi: 'n', arabic: 'ن', name: 'Noon' },
  { arabizi: 'h', arabic: 'ه', name: 'Ha' },
  { arabizi: 'w', arabic: 'و', name: 'Waw' },
  { arabizi: 'o', arabic: 'و', name: 'Waw (alternate)' },
  { arabizi: 'u', arabic: 'و', name: 'Waw (alternate)' },
  { arabizi: 'y', arabic: 'ي', name: 'Ya' },
  { arabizi: 'i', arabic: 'ي', name: 'Ya (alternate)' },
  { arabizi: 'e', arabic: 'ي', name: 'Ya (alternate)' },
  { arabizi: 'c', arabic: 'ك', name: 'Kaf (alternate)' },
  { arabizi: 'p', arabic: 'ب', name: 'Ba (alternate)' },
  { arabizi: 'v', arabic: 'ف', name: 'Fa (alternate)' },
];

// All mappings combined, sorted by length descending for longest-match
export const ALL_MAPPINGS: MappingEntry[] = [
  ...MULTI_CHAR_MAPPINGS,
  ...NUMBER_MAPPINGS,
  ...SINGLE_CHAR_MAPPINGS,
].sort((a, b) => b.arabizi.length - a.arabizi.length);

// Common phrase examples
export const PHRASE_EXAMPLES = [
  { arabizi: 'mar7aba', arabic: 'مرحبا', english: 'hello' },
  { arabizi: 'keef 7alak', arabic: 'كيف حالك', english: 'how are you' },
  { arabizi: 'ana b7ebbak', arabic: 'أنا بحبك', english: 'I love you' },
  { arabizi: '3andi so2al', arabic: 'عندي سؤال', english: 'I have a question' },
  { arabizi: 'yalla nroo7', arabic: 'يلا نروح', english: "let's go" },
  { arabizi: '7amdellah', arabic: 'الحمدلله', english: 'thank God' },
  { arabizi: 'inshallah', arabic: 'إن شاء الله', english: 'God willing' },
  { arabizi: 'ma fe mushkile', arabic: 'ما في مشكلة', english: 'no problem' },
];

// Quick cheat sheet for the top mappings
export const CHEAT_SHEET = [
  { arabizi: '2', arabic: 'ء', description: 'Hamza' },
  { arabizi: '3', arabic: 'ع', description: 'Ayn' },
  { arabizi: '5', arabic: 'خ', description: 'Kha' },
  { arabizi: '6', arabic: 'ط', description: 'emphatic Ta' },
  { arabizi: "6'", arabic: 'ظ', description: 'emphatic Za' },
  { arabizi: '7', arabic: 'ح', description: 'Ha' },
  { arabizi: '8', arabic: 'غ', description: 'Ghayn' },
  { arabizi: '9', arabic: 'ص', description: 'emphatic Sad' },
  { arabizi: "9'", arabic: 'ض', description: 'emphatic Dad' },
  { arabizi: 'sh', arabic: 'ش', description: 'Sheen' },
  { arabizi: 'kh', arabic: 'خ', description: 'Kha' },
  { arabizi: 'gh', arabic: 'غ', description: 'Ghayn' },
  { arabizi: 'th', arabic: 'ث', description: 'Tha' },
  { arabizi: 'dh', arabic: 'ذ', description: 'Thal' },
  { arabizi: "d'", arabic: 'ض', description: 'emphatic Dad' },
  { arabizi: "z'", arabic: 'ظ', description: 'emphatic Za' },
];
