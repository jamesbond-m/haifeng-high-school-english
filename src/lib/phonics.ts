export interface PhonicsBlock {
  letters: string;
  sound: string;
}
// Readings are candidates only: a block must match the word's supplied IPA exactly.
const READINGS: Record<string, string[]> = {
  a: ["æ", "eɪ", "ə", "ɑː", "ɑ", "ɒ", "ɔː", "ɔ", "ɛ", "e", "ʌ"],
  e: ["e", "ɛ", "iː", "i", "ɪ", "ə", ""],
  i: ["ɪ", "aɪ", "i", "iː", "ə"],
  o: ["ɒ", "ɑ", "ɑː", "əʊ", "oʊ", "ɔː", "ɔ", "ʌ", "ə", "uː", "ʊ"],
  u: ["ʌ", "ʊ", "uː", "u", "juː", "jʊ", "ə", "ɪ"],
  y: ["j", "i", "iː", "ɪ", "aɪ", "ə"],
  b: ["b"],
  c: ["k", "s"],
  d: ["d"],
  f: ["f"],
  g: ["ɡ", "g", "dʒ"],
  h: ["h"],
  j: ["dʒ"],
  k: ["k"],
  l: ["l", "l̩"],
  m: ["m", "m̩"],
  n: ["n", "ŋ", "n̩"],
  p: ["p"],
  q: ["k"],
  r: ["r", "ɹ", ""],
  s: ["s", "z", "ʃ", "ʒ"],
  t: ["t", "ʃ", "tʃ"],
  v: ["v"],
  w: ["w"],
  x: ["ks", "ɡz", "gz", "z"],
  z: ["z"],
  sh: ["ʃ"],
  ch: ["tʃ", "k", "ʃ"],
  th: ["θ", "ð"],
  ph: ["f"],
  wh: ["w", "hw"],
  ng: ["ŋ", "ŋɡ", "ŋg"],
  ck: ["k"],
  qu: ["kw"],
  tch: ["tʃ"],
  dge: ["dʒ"],
  dg: ["dʒ"],
  wr: ["r", "ɹ"],
  kn: ["n"],
  gn: ["n"],
  mb: ["m"],
  ee: ["iː", "i"],
  ea: ["iː", "i", "e", "ɛ", "eɪ"],
  ai: ["eɪ"],
  ay: ["eɪ"],
  oa: ["əʊ", "oʊ"],
  ow: ["aʊ", "əʊ", "oʊ"],
  ou: ["aʊ", "ʌ", "uː", "ə", "ʊ"],
  oi: ["ɔɪ"],
  oy: ["ɔɪ"],
  oo: ["uː", "ʊ", "ʌ"],
  au: ["ɔː", "ɔ", "ɑː", "ɑ"],
  aw: ["ɔː", "ɔ"],
  ie: ["iː", "i", "aɪ"],
  ei: ["iː", "eɪ", "ɪ"],
  ey: ["i", "iː", "eɪ"],
  ew: ["juː", "uː"],
  ue: ["uː", "juː"],
  ar: ["ɑː", "ɑr", "ɑɹ", "ər", "əɹ", "ə"],
  er: ["ɜː", "ɝː", "ɝ", "ɚ", "ər", "əɹ", "ə"],
  ir: ["ɜː", "ɝː", "ɝ", "ɜr", "ɜɹ"],
  ur: ["ɜː", "ɝː", "ɝ", "ɜr", "ɜɹ"],
  or: ["ɔː", "ɔr", "ɔɹ", "ər", "ɚ", "ə"],
  air: ["eə", "er", "eɹ", "ɛr", "ɛɹ"],
  ear: ["ɪə", "ɪr", "ɪɹ", "ɜː", "ɝː", "ɝ", "eə"],
  eer: ["ɪə", "ɪr", "ɪɹ"],
  ure: ["jʊə", "ʊə", "ʊr", "ʊɹ", "jʊr", "jʊɹ", "ə", "ɚ"],
  tion: ["ʃən", "ʃn̩", "tʃən"],
  sion: ["ʒən", "ʃən"],
  cian: ["ʃən"],
  cious: ["ʃəs"],
  tious: ["ʃəs"],
  ture: ["tʃə", "tʃər", "tʃɚ"],
  ui: ["uː", "ɪ"],
  wor: ["wɜː", "wɝː", "wɝ"],
  zz: ["z", "ts"],
  igh: ["aɪ"],
  eigh: ["eɪ"],
  ough: ["əʊ", "oʊ", "uː", "ʌf", "ɒf", "ɔː", "aʊ"],
  al: ["ɔːl", "ɔl", "əl"],
  le: ["əl", "l̩"],
  ed: ["t", "d", "ɪd", "əd"],
  "-": [""],
  "'": [""],
  " ": [""],
};
for (const consonant of "bcdfgklmnprstz")
  READINGS[consonant + consonant] = READINGS[consonant];
// Additional established correspondences, checked against the supplied word reading.
const EXTRA: Record<string, string[]> = {
  a: ["ɪ", "ɚ"],
  e: ["ɚ", "ɜː", "ɝː"],
  i: ["j", "ɜː", "ɝː"],
  o: ["wʌ", "ɜː", "ɝː"],
  u: ["jə", "ju", "ʊə", "ɚ"],
  g: ["ʒ"],
  d: ["dʒ"],
  t: ["ʒ"],
  s: ["ʒ"],
  au: ["æ", "eɪ"],
  oa: ["ɔː", "ɔ"],
  oo: ["ɔː", "ɔ"],
  ou: ["ɔː", "əʊ", "oʊ"],
  our: ["ɔː", "ɔːr", "ɔr", "aʊə", "aʊr", "aʊər", "ə", "ɚ", "ər", "ɜː"],
  oor: ["ɔː", "ɔːr", "ɔr", "ʊə", "ʊr"],
  oar: ["ɔː", "ɔːr", "ɔr"],
  ar: ["ɚ", "ər", "ɛr", "eə"],
  er: ["ɜːr", "ɜr"],
  ir: ["ɜːr"],
  ur: ["ɜːr", "ɚ"],
  or: ["ɜː", "ɜːr", "ɝː", "ɚ", "ɔːr"],
  ear: ["ɜːr", "ɝː"],
  eu: ["juː", "jʊə", "jʊr", "ju", "jə"],
  ui: ["aɪ"],
  gu: ["ɡ", "g", "ɡw", "gw"],
  al: ["l"],
  el: ["l", "əl", "l̩"],
  il: ["l", "əl", "l̩"],
  re: ["ər", "ɚ", "ə"],
  age: ["ɪdʒ", "ədʒ", "ɑːʒ", "ɑʒ"],
  sion: ["ʒn̩", "ʃn̩"],
  ssion: ["ʃən", "ʃn̩"],
  cian: ["ʃn̩"],
  cial: ["ʃəl", "ʃl"],
  tial: ["ʃəl", "ʃl"],
  cean: ["ʃən"],
  sian: ["ʒən", "ʃən"],
  sial: ["ʒəl"],
  ian: ["jən", "iən"],
  ion: ["jən", "iən"],
  eigh: ["aɪ"],
  aigh: ["eɪ"],
  augh: ["ɔː", "æf"],
  gh: ["f"],
  st: ["s", "st"],
  sc: ["s", "sk"],
  xc: ["ks"],
  sw: ["s"],
  dd: ["d", "dʒ"],
  zz: ["z", "ts"],
  du: ["dʒə", "dʒuː", "djuː"],
  tu: ["tʃə", "tʃʊ", "tʃuː", "tjuː"],
  di: ["dʒ", "di", "dɪ"],
  ti: ["ʃ", "ti", "tɪ"],
  ci: ["ʃ", "si", "sɪ"],
  su: ["ʃʊ", "ʒə", "ʃə"],
  si: ["ʒ", "ʃ", "si", "sɪ"],
  ei: ["aɪ", "e", "ɛ"],
  ey: ["ɪ"],
  ea: ["ɪ", "ə"],
  ew: ["ju", "u"],
  aughter: ["ɔːtə", "ɔːtər"],
  usi: ["ɪzɪ", "ɪz"],
};
Object.assign(EXTRA, {
  au: [...(EXTRA.au ?? []), "ɒ"],
  ai: ["eɪ", "e", "ɛ", "ə", "aɪ"],
  ei: [...(EXTRA.ei ?? []), "ə"],
  ie: ["iː", "i", "aɪ", "e", "ɛ"],
  e: [...(EXTRA.e ?? []), "ɪə", ""],
  i: [...(EXTRA.i ?? []), "aɪə", ""],
  u: [...(EXTRA.u ?? []), "e", "ɛ", "jʊə"],
  a: [...(EXTRA.a ?? []), ""],
  h: ["h", ""],
  l: ["l", "l̩", ""],
  t: [...(EXTRA.t ?? []), "t̬", ""],
  d: [...(EXTRA.d ?? []), ""],
  p: ["p", ""],
  s: [...(EXTRA.s ?? []), ""],
  w: ["w", ""],
  b: ["b", ""],
  n: ["n", "ŋ", "n̩", ""],
  tter: ["tə", "tər", "tɚ", "t̬ɚ"],
  tt: ["t", "t̬"],
  our: [...(EXTRA.our ?? []), "ʊə", "ʊər", "ʊr", "ɝː"],
  wor: ["wɜː", "wɜr", "wɜːr", "wɝː", "wɝ"],
  wh: ["w", "hw", "h"],
  oul: ["ʊ"],
  ow: ["aʊ", "əʊ", "oʊ", "ɒ", "ɑ"],
  th: ["θ", "ð", "t", "tθ"],
  dj: ["dʒ"],
  sch: ["ʃ", "sk"],
  eau: ["juː", "əʊ", "oʊ"],
  ay: ["eɪ", "e", "ɛ"],
  tion: ["ʃən", "ʃn̩", "ʃn", "tʃən"],
  cian: ["ʃən", "ʃn̩", "ʃn"],
  shion: ["ʃən"],
  sh: ["ʃ"],
  ch: ["tʃ", "k", "ʃ", "dʒ"],
  tian: ["tʃən", "ʃən"],
  ueue: ["juː"],
  que: ["k"],
  eon: ["ɪn", "iən"],
  ar: [...(EXTRA.ar ?? []), "eər", "eə"],
  ere: ["ɪə", "ɪr", "ɪər", "eə", "er", "ɛr"],
  ".": [""],
});
Object.assign(EXTRA, {
  o: [...(EXTRA.o ?? []), ""],
  u: [...(EXTRA.u ?? []), ""],
  e: [...(EXTRA.e ?? []), "eɪ"],
  i: [...(EXTRA.i ?? []), "ɪə"],
  ew: [...(EXTRA.ew ?? []), "əʊ", "oʊ"],
  uy: ["aɪ"],
  our: [...(EXTRA.our ?? []), "ɜːr", "ɝː", "ʊ"],
  oa: [...(EXTRA.oa ?? []), "ɚ"],
  qu: ["kw", "k"],
  gu: [...(EXTRA.gu ?? []), "ŋ"],
  et: ["eɪ", "et", "ɪt"],
  sion: [...(EXTRA.sion ?? []), "ʃn", "ʒn"],
  ul: ["əl", "l", "l̩"],
  augh: ["ɔː", "ɔ", "æf"],
  ir: [...(EXTRA.ir ?? []), "aɪər", "aɪr", "ɪə"],
  ism: ["ɪzəm", "ɪzm̩", "ɪzm"],
  su: [...(EXTRA.su ?? []), "sw"],
  x: ["ks", "ɡz", "gz", "z", "kʃ"],
  eu: [...(EXTRA.eu ?? []), "ə", "ɜː", "ɝː"],
  cq: ["k"],
  ch: [...(EXTRA.ch ?? []), ""],
  ui: [...(EXTRA.ui ?? []), "wiː"],
  er: [...(EXTRA.er ?? []), "ɑː"],
  or: [...(EXTRA.or ?? []), ""],
});
Object.assign(EXTRA, {
  cqu: ["kw"],
  ci: [...(EXTRA.ci ?? []), "ʃi"],
  sci: ["ʃi", "ʃ", "sɪ", "saɪ"],
  x: [...(EXTRA.x ?? []), "ɡʒ", "gʒ"],
  cu: ["kw"],
  tz: ["ts"],
  oo: [...(EXTRA.oo ?? []), "u"],
  oi: ["ɔɪ", "wɑː", "wɑːr"],
  sm: ["zəm", "zm̩"],
  ieu: ["ef", "uː", "juː"],
  zure: ["ʒə", "ʒɚ", "ʒər"],
  gm: ["m", "ɡm"],
  ure: ["ɔː", "ʊə", "ʊr", "ə", "ɚ"],
  en: ["ɒn", "ɑːn"],
  o: [...(EXTRA.o ?? []), "ɪ"],
  ere: [...(EXTRA.ere ?? []), "eər", "er", "ɪər", "ɪr"],
  of: ["ɒv", "ʌv", "əv"],
});
const SPECIAL_BLOCKS: Record<string, PhonicsBlock[]> = {
  "wherever|weərevə": [
    { letters: "wher", sound: "weər" },
    { letters: "ever", sound: "evə" },
  ],
  "oceania|oʊʃiæniə": [
    { letters: "O", sound: "oʊ" },
    { letters: "ce", sound: "ʃi" },
    { letters: "a", sound: "æ" },
    { letters: "ni", sound: "ni" },
    { letters: "a", sound: "ə" },
  ],
  "zoology|zuɒlədʒi": [
    { letters: "zo", sound: "zu" },
    { letters: "o", sound: "ɒ" },
    { letters: "lo", sound: "lə" },
    { letters: "gy", sound: "dʒi" },
  ],
  "p.m.|piːem": [
    { letters: "p.", sound: "piː" },
    { letters: "m.", sound: "em" },
  ],
  "a.m.|eɪem": [
    { letters: "a.", sound: "eɪ" },
    { letters: "m.", sound: "em" },
  ],
  "pc|piːsiː": [
    { letters: "P", sound: "piː" },
    { letters: "C", sound: "siː" },
  ],
  "t-shirt|tiːʃɜːt": [
    { letters: "T-", sound: "tiː" },
    { letters: "shirt", sound: "ʃɜːt" },
  ],
  "t-shirt|tiːʃɝːt": [
    { letters: "T-", sound: "tiː" },
    { letters: "shirt", sound: "ʃɝːt" },
  ],
  "choir|kwaɪə": [{ letters: "choir", sound: "kwaɪə" }],
  "choir|kwaɪr": [{ letters: "choir", sound: "kwaɪr" }],
  "naive|naɪiːv": [
    { letters: "na", sound: "naɪ" },
    { letters: "ive", sound: "iːv" },
  ],
};
for (const [letters, sounds] of Object.entries(EXTRA))
  READINGS[letters] = [...new Set([...(READINGS[letters] ?? []), ...sounds])];
export function pronunciationVariants(ipa: string): string[] {
  const variants = [...ipa.matchAll(/\/([^/]+)\//g)].map(
    (m) => `/${m[1].trim()}/`,
  );
  return variants.length
    ? [...new Set(variants)]
    : ipa.trim()
      ? [ipa.trim()]
      : [];
}
export function normalizedSounds(ipa: string) {
  return ipa.replace(/[/\[\]ˈˌ.\s()]/g, "").replace(/͡/g, "");
}
export function spellingBlocks(
  word: string,
  ipa: string,
): PhonicsBlock[] | null {
  const spelling = word.toLowerCase().replace(/’/g, "'");
  const prescribed = REVIEWED_CHUNKS[spelling];
  const boundaries =
    prescribed
      ?.slice(0, -1)
      .map((_, i) => prescribed.slice(0, i + 1).join("").length) ?? [];
  const sounds = normalizedSounds(ipa);
  if (!spelling || !sounds) return null;
  const special = SPECIAL_BLOCKS[`${spelling}|${sounds}`];
  if (special) return special;
  if (spelling === "cheque/check" && sounds === "tʃek")
    return [{ letters: word, sound: sounds }];
  // A reviewed example may use larger teaching chunks than individual graphemes.
  if (spelling === "solution" && sounds === "səluːʃən")
    return [
      { letters: word.slice(0, 2), sound: "sə" },
      { letters: word.slice(2, 4), sound: "luː" },
      { letters: word.slice(4), sound: "ʃən" },
    ];
  type Result = { score: number; blocks: PhonicsBlock[] };
  const memo = new Map<string, Result | null>();
  const solve = (i: number, j: number): Result | null => {
    if (i === spelling.length)
      return j === sounds.length ? { score: 0, blocks: [] } : null;
    const key = `${i}:${j}`;
    if (memo.has(key)) return memo.get(key)!;
    let best: Result | null = null;
    for (let length = Math.min(7, spelling.length - i); length >= 1; length--) {
      if (boundaries.some((cut) => cut > i && cut < i + length)) continue;
      const letters = spelling.slice(i, i + length);
      for (const sound of READINGS[letters] ?? []) {
        // Silent r is possible in non-rhotic IPA; silent e stays visible as its own block.

        if (!sounds.startsWith(sound, j)) continue;
        const tail = solve(i + length, j + sound.length);
        if (!tail) continue;
        const score = tail.score + 10 + (sound ? 0 : 8);
        if (!best || score < best.score)
          best = {
            score,
            blocks: [
              { letters: word.slice(i, i + length), sound },
              ...tail.blocks,
            ],
          };
      }
    }
    memo.set(key, best);
    return best;
  };
  return solve(0, 0)?.blocks ?? null;
}

/** Larger reading chunks for blending; these are teaching aids, not IPA syllable boundaries. */
const REVIEWED_CHUNKS: Record<string, string[]> = {
  transport: ["trans", "port"],
  teacher: ["teach", "er"],
  solution: ["so", "lu", "tion"],
  library: ["li", "bra", "ry"],
  university: ["u", "ni", "ver", "si", "ty"],
  international: ["in", "ter", "na", "tion", "al"],
  computer: ["com", "pu", "ter"],
  island: ["is", "land"],
  beautiful: ["beau", "ti", "ful"],
  teaching: ["teach", "ing"],
  classroom: ["class", "room"],
  bedroom: ["bed", "room"],
  worker: ["work", "er"],
  reading: ["read", "ing"],
  sunshine: ["sun", "shine"],
};
export function readingChunks(
  word: string,
  ipa: string,
): PhonicsBlock[] | null {
  const blocks = spellingBlocks(word, ipa);
  if (!blocks) return null;
  const merge = (from: number, to: number): PhonicsBlock => ({
    letters: blocks
      .slice(from, to)
      .map((b) => b.letters)
      .join(""),
    sound: blocks
      .slice(from, to)
      .map((b) => b.sound)
      .join(""),
  });
  const reviewed = REVIEWED_CHUNKS[word.toLowerCase()];
  if (reviewed) {
    const result: PhonicsBlock[] = [];
    let start = 0;
    for (const target of reviewed) {
      let end = start,
        length = 0;
      while (end < blocks.length && length < target.length)
        length += blocks[end++].letters.length;
      if (length !== target.length) return null;
      result.push(merge(start, end));
      start = end;
    }
    if (start === blocks.length) return result;
  }
  const hasVowel = (sound: string) =>
    /[aeiouæɑɒɔəɜɝɚɛɪʊʌœøɐɨɯ]|[lnm]̩/.test(sound);
  const nuclei = blocks.flatMap((b, i) => (hasVowel(b.sound) ? [i] : []));
  if (nuclei.length <= 1) return [merge(0, blocks.length)];
  const cuts = [0];
  const onsets = new Set([
    "p",
    "b",
    "t",
    "d",
    "k",
    "ɡ",
    "g",
    "f",
    "v",
    "θ",
    "ð",
    "s",
    "z",
    "ʃ",
    "ʒ",
    "h",
    "m",
    "n",
    "l",
    "r",
    "ɹ",
    "w",
    "j",
    "tʃ",
    "dʒ",
    "pr",
    "br",
    "tr",
    "dr",
    "kr",
    "ɡr",
    "gr",
    "fr",
    "θr",
    "pl",
    "bl",
    "kl",
    "ɡl",
    "gl",
    "fl",
    "sl",
    "sp",
    "st",
    "sk",
    "sm",
    "sn",
    "sw",
    "tw",
    "kw",
    "str",
    "spr",
    "skr",
  ]);
  for (let v = 1; v < nuclei.length; v++) {
    const left = nuclei[v - 1],
      right = nuclei[v];
    let cut = right;
    for (let candidate = left + 1; candidate < right; candidate++) {
      if (
        blocks[candidate].sound &&
        onsets.has(
          blocks
            .slice(candidate, right)
            .map((b) => b.sound)
            .join(""),
        )
      ) {
        cut = candidate;
        break;
      }
    }
    // Keep common suffixes as complete reading chunks.
    const letters = blocks[right].letters.toLowerCase();
    if (
      ["tion", "sion", "cian", "tious", "cious", "ture", "le"].includes(letters)
    )
      cut = right;
    cuts.push(cut);
  }
  cuts.push(blocks.length);
  const chunks = cuts.slice(0, -1).map((start, i) => merge(start, cuts[i + 1]));
  for (let i = chunks.length - 1; i >= 0; i--)
    if (!chunks[i].sound && chunks.length > 1) {
      if (i > 0) chunks[i - 1].letters += chunks[i].letters;
      else chunks[1].letters = chunks[0].letters + chunks[1].letters;
      chunks.splice(i, 1);
    }
  return chunks;
}
