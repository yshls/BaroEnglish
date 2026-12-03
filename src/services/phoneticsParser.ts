import type { StressLevel, SyllableItem } from '../types/learning';

const VOWEL_BASES = new Set([
  'AA',
  'AE',
  'AH',
  'AO',
  'AW',
  'AY',
  'EH',
  'ER',
  'EY',
  'IH',
  'IY',
  'OW',
  'OY',
  'UH',
  'UW',
]);

const VALID_2_ONSETS = new Set([
  'BL', 'BR', 'CH', 'CL', 'CR', 'DR', 'DW', 'FL', 'FR', 'GL', 'GR', 'GW',
  'KL', 'KR', 'KW', 'PL', 'PR', 'SH', 'SK', 'SL', 'SM', 'SN', 'SP', 'ST',
  'SW', 'TH', 'TR', 'TW', 'VR', 'BY', 'FY', 'HY', 'KY', 'MY', 'PY', 'VY',
]);

const VALID_3_ONSETS = new Set(['SKR', 'SKW', 'SPL', 'SPR', 'STR']);

const ARPA_TO_IPA: Record<string, string> = {
  AA: 'ɑː',
  AE: 'æ',
  AH: 'ʌ',
  AO: 'ɔː',
  AW: 'aʊ',
  AY: 'aɪ',
  EH: 'ɛ',
  ER: 'ɜːr',
  EY: 'eɪ',
  IH: 'ɪ',
  IY: 'iː',
  OW: 'oʊ',
  OY: 'ɔɪ',
  UH: 'ʊ',
  UW: 'uː',
  B: 'b',
  CH: 'tʃ',
  D: 'd',
  DH: 'ð',
  F: 'f',
  G: 'ɡ',
  HH: 'h',
  JH: 'dʒ',
  K: 'k',
  L: 'l',
  M: 'm',
  N: 'n',
  NG: 'ŋ',
  P: 'p',
  R: 'r',
  S: 's',
  SH: 'ʃ',
  T: 't',
  TH: 'θ',
  V: 'v',
  W: 'w',
  Y: 'j',
  Z: 'z',
  ZH: 'ʒ',
};

// 미국식 영어 전체 40개 발음기호 ID 매핑
const ARPA_TO_SYMBOL_ID: Record<string, string> = {
  AE: 'sym_ae',
  IH: 'sym_ih',
  IY: 'sym_iy',
  AA: 'sym_aa',
  UW: 'sym_uw',
  EH: 'sym_eh',
  UH: 'sym_uh_short',
  AO: 'sym_ao',
  EY: 'sym_ey',
  AY: 'sym_ay',
  OW: 'sym_ow',
  AW: 'sym_aw',
  OY: 'sym_oy',
  TH: 'sym_th_voiceless',
  DH: 'sym_th_voiced',
  F: 'sym_f',
  V: 'sym_v',
  R: 'sym_r',
  L: 'sym_l',
  SH: 'sym_sh',
  ZH: 'sym_zh',
  CH: 'sym_ch',
  JH: 'sym_jh',
  Z: 'sym_z',
  NG: 'sym_ng',
  W: 'sym_w',
  Y: 'sym_y',
  P: 'sym_p',
  B: 'sym_b',
  T: 'sym_t',
  D: 'sym_d',
  K: 'sym_k',
  G: 'sym_g',
  M: 'sym_m',
  N: 'sym_n',
  S: 'sym_s',
  HH: 'sym_h',
};

const BASIC_CONSONANT_SYMBOL_IDS = new Set([
  'sym_p',
  'sym_b',
  'sym_t',
  'sym_d',
  'sym_k',
  'sym_g',
  'sym_m',
  'sym_n',
  'sym_s',
  'sym_h',
]);

// 한글 음절 조합 상수
const CHO_INDEX: Record<string, number> = {
  G: 0,   // ㄱ
  N: 2,   // ㄴ
  D: 3,   // ㄷ
  DH: 3,  // ㄷ
  R: 5,   // ㄹ
  L: 5,   // ㄹ
  M: 6,   // ㅁ
  B: 7,   // ㅂ
  V: 7,   // ㅂ
  S: 9,   // ㅅ
  SH: 9,  // ㅅ
  TH: 10, // ㅆ
  '': 11, // ㅇ
  W: 11,  // ㅇ (모음과 결합)
  Y: 11,  // ㅇ (모음과 결합)
  Z: 12,  // ㅈ
  JH: 12, // ㅈ
  ZH: 12, // ㅈ
  CH: 14, // ㅊ
  K: 15,  // ㅋ
  T: 16,  // ㅌ
  P: 17,  // ㅍ
  F: 17,  // ㅍ
  HH: 18, // ㅎ
};

// 중성 인덱스: ㅏ=0, ㅐ=1, ㅓ=4, ㅔ=5, ㅕ=6, ㅗ=8, ㅘ=9, ㅙ=10, ㅛ=12, ㅜ=13, ㅝ=14, ㅞ=15, ㅟ=16, ㅠ=17, ㅡ=18, ㅣ=20
const VOWEL_KO: Record<string, { jung: number; tail?: string }> = {
  AA: { jung: 0 },             // 아
  AE: { jung: 1 },             // 애
  AH: { jung: 4 },             // 어
  AO: { jung: 8 },             // 오
  EH: { jung: 5 },             // 에
  ER: { jung: 4, tail: '르' },  // 어르
  IH: { jung: 20 },            // 이
  IY: { jung: 20 },            // 이
  UH: { jung: 13 },            // 우
  UW: { jung: 13 },            // 우
  EY: { jung: 5, tail: '이' },  // 에이
  AY: { jung: 0, tail: '이' },  // 아이
  OW: { jung: 8, tail: '우' },  // 오우
  AW: { jung: 0, tail: '우' },  // 아우
  OY: { jung: 8, tail: '이' },  // 오이
};

const W_VOWEL_JUNG: Partial<Record<string, number>> = {
  AA: 9,  // 와
  AO: 14, // 워
  AH: 14, // 워
  AE: 10, // 왜
  EH: 15, // 웨
  EY: 15, // 웨이
  IH: 16, // 위
  IY: 16, // 위
};

const Y_VOWEL_JUNG: Partial<Record<string, number>> = {
  UW: 17, // 유
  UH: 17, // 유
  AH: 6,  // 여
  ER: 6,  // 여르
  OW: 12, // 요우
  AO: 12, // 요
  AA: 2,  // 야
};

const JONG_INDEX: Record<string, number> = {
  '': 0,
  G: 1,
  K: 1,
  N: 4,
  L: 8,
  M: 16,
  B: 17,
  P: 17,
  T: 19, // ㅅ 받침 (cat -> 캣, sit -> 싯)
  NG: 21,
};

const EPENTHETIC_CONSONANT: Record<string, string> = {
  B: '브',
  CH: '치',
  D: '드',
  DH: '드',
  F: '프',
  G: '그',
  HH: '흐',
  JH: '지',
  K: '크',
  L: '을',
  M: '므',
  N: '느',
  NG: '응',
  P: '프',
  R: '르',
  S: '스',
  SH: '시',
  T: '트',
  TH: '쓰',
  V: '브',
  W: '우',
  Y: '이',
  Z: '즈',
  ZH: '지',
};

function composeHangul(cho: number, jung: number, jong = 0): string {
  return String.fromCharCode(0xac00 + cho * 21 * 28 + jung * 28 + jong);
}

interface ParsedPhoneme {
  raw: string;
  base: string;
  stress: StressLevel | null; // null이면 자음
  isSchwa: boolean;
}

function parseArpaTokens(arpaPron: string): ParsedPhoneme[] {
  return arpaPron
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((raw) => {
      const match = /^([A-Z]+)([012])?$/.exec(raw.toUpperCase());
      if (!match) {
        return { raw, base: raw.toUpperCase(), stress: null, isSchwa: false };
      }
      const base = match[1];
      const digit = match[2];
      if (!VOWEL_BASES.has(base)) {
        return { raw, base, stress: null, isSchwa: false };
      }
      const stress: StressLevel =
        digit === '1' ? 'primary' : digit === '2' ? 'secondary' : 'none';
      const isSchwa = (base === 'AH' || base === 'ER') && digit === '0';
      return { raw, base, stress, isSchwa };
    });
}

function splitConsonantCluster(consonants: ParsedPhoneme[]): {
  coda: ParsedPhoneme[];
  onset: ParsedPhoneme[];
} {
  if (consonants.length === 0) return { coda: [], onset: [] };
  if (consonants.length === 1) return { coda: [], onset: consonants };

  if (consonants.length >= 3) {
    const last3 = consonants
      .slice(-3)
      .map((c) => c.base)
      .join('');
    if (VALID_3_ONSETS.has(last3)) {
      return {
        coda: consonants.slice(0, -3),
        onset: consonants.slice(-3),
      };
    }
  }

  const last2 = consonants
    .slice(-2)
    .map((c) => c.base)
    .join('');
  if (VALID_2_ONSETS.has(last2)) {
    return {
      coda: consonants.slice(0, -2),
      onset: consonants.slice(-2),
    };
  }

  return {
    coda: consonants.slice(0, -1),
    onset: consonants.slice(-1),
  };
}

interface RawSyllableGroup {
  onset: ParsedPhoneme[];
  nucleus: ParsedPhoneme;
  coda: ParsedPhoneme[];
}

function groupIntoSyllables(phonemes: ParsedPhoneme[]): RawSyllableGroup[] {
  const vowelIndices: number[] = [];
  phonemes.forEach((p, idx) => {
    if (p.stress !== null) vowelIndices.push(idx);
  });

  if (vowelIndices.length === 0) return [];

  const groups: RawSyllableGroup[] = vowelIndices.map((vIdx) => ({
    onset: [],
    nucleus: phonemes[vIdx],
    coda: [],
  }));

  // 첫 모음 앞 자음은 첫 음절 onset
  groups[0].onset = phonemes.slice(0, vowelIndices[0]);

  // 두 모음 사이 자음은 Maximal Onset 원칙으로 분배
  for (let i = 0; i < vowelIndices.length - 1; i++) {
    const between = phonemes.slice(vowelIndices[i] + 1, vowelIndices[i + 1]);
    const { coda, onset } = splitConsonantCluster(between);
    groups[i].coda = coda;
    groups[i + 1].onset = onset;
  }

  // 마지막 모음 뒤 자음은 마지막 음절 coda
  groups[groups.length - 1].coda = phonemes.slice(
    vowelIndices[vowelIndices.length - 1] + 1
  );

  return groups;
}

function phonemeToIpa(p: ParsedPhoneme): string {
  if (p.isSchwa) {
    return p.base === 'ER' ? 'ər' : 'ə';
  }
  return ARPA_TO_IPA[p.base] ?? p.base.toLowerCase();
}

function syllableToKoHint(group: RawSyllableGroup): string {
  const { onset, nucleus, coda } = group;
  let prefix = '';
  let mainOnset = '';
  let glide: 'W' | 'Y' | null = null;

  if (onset.length > 0) {
    const last = onset[onset.length - 1].base;
    if ((last === 'W' || last === 'Y') && onset.length >= 2) {
      glide = last;
      mainOnset = onset[onset.length - 2].base;
      for (let i = 0; i < onset.length - 2; i++) {
        prefix += EPENTHETIC_CONSONANT[onset[i].base] ?? '';
      }
    } else if (last === 'W' || last === 'Y') {
      glide = last;
      mainOnset = '';
    } else {
      mainOnset = last;
      for (let i = 0; i < onset.length - 1; i++) {
        prefix += EPENTHETIC_CONSONANT[onset[i].base] ?? '';
      }
    }
  }

  const vowelSpec = VOWEL_KO[nucleus.base] ?? { jung: 4 };
  let jung = vowelSpec.jung;
  let tail = vowelSpec.tail ?? '';

  if (glide === 'W' && W_VOWEL_JUNG[nucleus.base] !== undefined) {
    jung = W_VOWEL_JUNG[nucleus.base]!;
  } else if (glide === 'Y' && Y_VOWEL_JUNG[nucleus.base] !== undefined) {
    jung = Y_VOWEL_JUNG[nucleus.base]!;
  } else if (glide === 'W') {
    prefix += '우';
  } else if (glide === 'Y') {
    prefix += '이';
  }

  // SH + non-i vowel -> '셔/샤/슈' 느낌 보정
  if (mainOnset === 'SH' && nucleus.base === 'AH') {
    jung = 6; // 셔
  }

  const cho = CHO_INDEX[mainOnset] ?? 11;

  // Coda 처리: 단모음 + 받침 가능 자음이면 자연스럽게 받침 결합, 아니면 뒤 소리 붙임
  let mainJong = 0;
  let codaSuffix = '';

  if (coda.length > 0) {
    const firstCoda = coda[0].base;
    const attachable = new Set(['M', 'N', 'NG', 'L']);
    const softStopAttachable = new Set(['T', 'K', 'P', 'B', 'G']);

    if (!tail && attachable.has(firstCoda)) {
      mainJong = JONG_INDEX[firstCoda] ?? 0;
      for (let i = 1; i < coda.length; i++) {
        codaSuffix += EPENTHETIC_CONSONANT[coda[i].base] ?? '';
      }
    } else if (!tail && coda.length === 1 && softStopAttachable.has(firstCoda)) {
      mainJong = JONG_INDEX[firstCoda] ?? 0;
    } else {
      for (const c of coda) {
        codaSuffix += EPENTHETIC_CONSONANT[c.base] ?? '';
      }
    }
  }

  const coreChar = composeHangul(cho, jung, mainJong);
  return `${prefix}${coreChar}${tail}${codaSuffix}`;
}

/**
 * 영단어 철자를 음절 수에 맞춰 자연스럽게 분리
 * (예: "banana", 3 -> ["ba", "na", "na"], "hospital", 3 -> ["hos", "pi", "tal"])
 */
export function splitWordSpelling(word: string, syllableCount: number): string[] {
  const clean = word.trim();
  if (syllableCount <= 1 || clean.length <= 2) {
    return [clean];
  }

  const lower = clean.toLowerCase();
  const vowelGroups: { start: number; end: number }[] = [];
  const vowelRegex = /[aeiouy]+/g;
  let m: RegExpExecArray | null;
  while ((m = vowelRegex.exec(lower)) !== null) {
    vowelGroups.push({ start: m.index, end: m.index + m[0].length });
  }

  // 끝의 묵음 e 제거 (예: make, time, cake)
  if (
    vowelGroups.length > syllableCount &&
    lower.endsWith('e') &&
    !lower.endsWith('le') &&
    vowelGroups[vowelGroups.length - 1].start === lower.length - 1
  ) {
    vowelGroups.pop();
  }

  if (vowelGroups.length === syllableCount) {
    const cuts: number[] = [];
    for (let i = 0; i < vowelGroups.length - 1; i++) {
      const gapStart = vowelGroups[i].end;
      const gapEnd = vowelGroups[i + 1].start;
      const gapLen = gapEnd - gapStart;

      if (gapLen <= 1) {
        if (gapLen === 1 && lower[gapStart] === 'x') {
          cuts.push(gapEnd);
        } else {
          cuts.push(gapStart);
        }
      } else {
        const pair = lower.slice(gapEnd - 2, gapEnd);
        const keepTogether = new Set([
          'th', 'sh', 'ch', 'ph', 'wh', 'tr', 'dr', 'pr', 'br', 'cr', 'gr', 'fr',
          'pl', 'bl', 'cl', 'gl', 'fl', 'st', 'sp', 'sk',
        ]);
        if (keepTogether.has(pair) && gapLen === 2) {
          cuts.push(gapStart);
        } else {
          cuts.push(gapStart + Math.floor(gapLen / 2));
        }
      }
    }

    const parts: string[] = [];
    let prev = 0;
    for (const cut of cuts) {
      parts.push(clean.slice(prev, cut));
      prev = cut;
    }
    parts.push(clean.slice(prev));
    if (parts.every((p) => p.length > 0)) {
      return parts;
    }
  }

  // 폴백: 균등 분할
  const parts: string[] = [];
  for (let i = 0; i < syllableCount; i++) {
    const start = Math.round((i * clean.length) / syllableCount);
    const end = Math.round(((i + 1) * clean.length) / syllableCount);
    parts.push(clean.slice(start, end) || clean[Math.min(start, clean.length - 1)]);
  }
  return parts;
}

/**
 * 전체 40개 발음기호 ID 추출 (역추적 바텀시트용 — 헷갈리는 핵심 기호를 앞쪽에 배치)
 */
export function extractSymbolIdsFromArpa(arpaPron: string): string[] {
  const phonemes = parseArpaTokens(arpaPron);
  const seen = new Set<string>();
  const primaryIds: string[] = [];
  const basicIds: string[] = [];

  const push = (id: string) => {
    if (!seen.has(id)) {
      seen.add(id);
      if (BASIC_CONSONANT_SYMBOL_IDS.has(id)) {
        basicIds.push(id);
      } else {
        primaryIds.push(id);
      }
    }
  };

  for (const p of phonemes) {
    if (p.isSchwa) {
      push('sym_schwa');
      if (p.base === 'ER') push('sym_r');
      continue;
    }
    if (p.base === 'AH' && p.stress !== null) {
      push('sym_uh');
      continue;
    }
    if (p.base === 'ER') {
      push('sym_er');
      continue;
    }
    const mapped = ARPA_TO_SYMBOL_ID[p.base];
    if (mapped) push(mapped);
  }

  return [...primaryIds, ...basicIds];
}

/**
 * IPA 문자열만으로 전체 40개 기호 ID 추출 (CMUdict 음소 누락 시 폴백)
 */
export function extractSymbolIdsFromIpa(ipa: string): string[] {
  const rules: [RegExp, string][] = [
    [/eɪ/, 'sym_ey'],
    [/aɪ/, 'sym_ay'],
    [/oʊ|əʊ/, 'sym_ow'],
    [/aʊ/, 'sym_aw'],
    [/ɔɪ/, 'sym_oy'],
    [/ɜː?r|ɝ/, 'sym_er'],
    [/iː|i(?![a-z])/, 'sym_iy'],
    [/uː|u/, 'sym_uw'],
    [/ɑː|ɑ/, 'sym_aa'],
    [/ɔː|ɔ/, 'sym_ao'],
    [/æ/, 'sym_ae'],
    [/ɛ|(?<![a-z])e(?![ɪ])/, 'sym_eh'],
    [/ɪ/, 'sym_ih'],
    [/ʊ/, 'sym_uh_short'],
    [/ʌ/, 'sym_uh'],
    [/ə|ɚ/, 'sym_schwa'],
    [/tʃ|ʧ/, 'sym_ch'],
    [/dʒ|ʤ/, 'sym_jh'],
    [/θ/, 'sym_th_voiceless'],
    [/ð/, 'sym_th_voiced'],
    [/ʃ/, 'sym_sh'],
    [/ʒ/, 'sym_zh'],
    [/f/, 'sym_f'],
    [/v/, 'sym_v'],
    [/r|ɹ|ɚ/, 'sym_r'],
    [/l/, 'sym_l'],
    [/z/, 'sym_z'],
    [/ŋ/, 'sym_ng'],
    [/w/, 'sym_w'],
    [/j/, 'sym_y'],
    [/p/, 'sym_p'],
    [/b/, 'sym_b'],
    [/t(?!ʃ)/, 'sym_t'],
    [/d(?!ʒ)/, 'sym_d'],
    [/k/, 'sym_k'],
    [/ɡ|g/, 'sym_g'],
    [/m/, 'sym_m'],
    [/n/, 'sym_n'],
    [/s/, 'sym_s'],
    [/h/, 'sym_h'],
  ];

  const seen = new Set<string>();
  const primaryIds: string[] = [];
  const basicIds: string[] = [];
  for (const [regex, id] of rules) {
    if (regex.test(ipa) && !seen.has(id)) {
      seen.add(id);
      if (BASIC_CONSONANT_SYMBOL_IDS.has(id)) {
        basicIds.push(id);
      } else {
        primaryIds.push(id);
      }
    }
  }
  return [...primaryIds, ...basicIds];
}

export interface BuiltPhonetics {
  ipa: string;
  syllables: SyllableItem[];
  koPronunciation: string;
  symbolIds: string[];
}

/**
 * CMUdict의 약모음 합류(weak-vowel merger)로 인해 원래 /ɪ/(이)로 배우고 발음하는
 * 비강세 음절이 AH0(/ə/, 어)로 표기되는 경우를 표준 미국식 학습 발음(/ɪ/)으로 보정합니다.
 * 예: reforms/receive (re- -> 리), republic (-lic -> 릭), office/service (-fice/-vice -> 피스/비스),
 *     ticket/market (-ket -> 킷), orange/village (-ange/-lage -> 인지/리지), family (-mi- -> 미)
 */
function shouldUseShortIInsteadOfSchwa(
  group: RawSyllableGroup,
  spellingPart: string,
  syllableIndex: number,
  totalSyllables: number
): boolean {
  if (!group.nucleus.isSchwa || group.nucleus.base !== 'AH') {
    return false;
  }

  const part = spellingPart.toLowerCase().replace(/[^a-z]/g, '');
  if (!part) return false;

  // 1) 단어 첫 비강세 접두사 re-, be-, de-, pre- (reforms, receive, before, decide, prepare 등)
  if (syllableIndex === 0 && /^(?:re|be|de|pre)$/.test(part)) {
    return true;
  }

  // 2) 모음이 i 하나뿐인 비강세 음절 (-lic, -fice, -vice, -tice, -sin, -cil, -mi-, -ti- 등)
  if (/^[bcdfghjklmnpqrstvwxz]*i[bcdfghjklmnpqrstvwxz]*e?$/.test(part)) {
    return true;
  }

  // 3) 단어 끝 비강세 -et (ticket, market, pocket, jacket) 및 -age/-ange (orange, village, message)
  if (syllableIndex === totalSyllables - 1) {
    if (/^[bcdfghjklmnpqrstvwxz]+et$/.test(part)) {
      return true;
    }
    if (/(?:age|ange)$/.test(part)) {
      return true;
    }
  }

  return false;
}

/**
 * CMUdict ARPAbet 음소 문자열로부터 고품질 강세 리듬 블록 + IPA + 한글 발음 힌트 + 기호 ID 생성
 */
export function buildPhoneticsFromArpa(
  word: string,
  arpaPron: string,
  preferredIpa?: string
): BuiltPhonetics {
  const phonemes = parseArpaTokens(arpaPron);
  const groups = groupIntoSyllables(phonemes);

  if (groups.length === 0) {
    return buildFallbackPhonetics(word, preferredIpa);
  }

  const spellingParts = splitWordSpelling(word, groups.length);

  const normalizedGroups: RawSyllableGroup[] = groups.map((group, idx) => {
    const part = spellingParts[idx] ?? word;
    if (shouldUseShortIInsteadOfSchwa(group, part, idx, groups.length)) {
      return {
        ...group,
        nucleus: {
          ...group.nucleus,
          raw: 'IH0',
          base: 'IH',
          isSchwa: false,
        },
      };
    }
    return group;
  });

  const syllables: SyllableItem[] = normalizedGroups.map((group, idx) => {
    const ipaText = [...group.onset, group.nucleus, ...group.coda]
      .map(phonemeToIpa)
      .join('');

    return {
      text: spellingParts[idx] ?? word,
      ipa: ipaText,
      stress: group.nucleus.stress ?? 'none',
      ...(group.nucleus.isSchwa ? { isSchwa: true } : {}),
      koHint: syllableToKoHint(group),
    };
  });

  // 최소 1개 primary 강세 보장
  if (!syllables.some((s) => s.stress === 'primary') && syllables.length > 0) {
    syllables[0].stress = 'primary';
  }

  const builtIpa =
    preferredIpa && preferredIpa.trim().length > 0
      ? normalizeIpaSlashes(preferredIpa)
      : `/${syllables
          .map((s) =>
            s.stress === 'primary'
              ? `ˈ${s.ipa}`
              : s.stress === 'secondary'
                ? `ˌ${s.ipa}`
                : s.ipa
          )
          .join('')}/`;

  const koPronunciation = syllables.map((s) => s.koHint).join('-');
  const normalizedArpa = normalizedGroups
    .flatMap((g) => [...g.onset, g.nucleus, ...g.coda])
    .map((p) => p.raw)
    .join(' ');
  const symbolIds = extractSymbolIdsFromArpa(normalizedArpa);

  return {
    ipa: builtIpa,
    syllables,
    koPronunciation,
    symbolIds: symbolIds.length > 0 ? symbolIds : extractSymbolIdsFromIpa(builtIpa),
  };
}

/**
 * CMUdict 음소가 없는 희귀 단어용 IPA 기반 폴백 생성기
 */
export function buildFallbackPhonetics(
  word: string,
  rawIpa?: string
): BuiltPhonetics {
  const cleanIpa = normalizeIpaSlashes(rawIpa || word);
  const inner = cleanIpa.replace(/^\/|\/$/g, '');
  const rawParts = inner
    .split(/(?=[ˈˌ.])|\./)
    .map((p) => p.trim())
    .filter(Boolean);

  const parts = rawParts.length > 0 ? rawParts : [inner];
  const spellingParts = splitWordSpelling(word, parts.length);

  const syllables: SyllableItem[] = parts.map((part, idx) => {
    const isPrimary = part.startsWith('ˈ');
    const isSecondary = part.startsWith('ˌ');
    const stripped = part.replace(/^[ˈˌ]/, '');
    const isSchwa = /ə|ɚ/.test(stripped) && !isPrimary;

    return {
      text: spellingParts[idx] ?? word,
      ipa: stripped || word,
      stress: isPrimary ? 'primary' : isSecondary ? 'secondary' : 'none',
      ...(isSchwa ? { isSchwa: true } : {}),
      koHint: stripped || word,
    };
  });

  if (!syllables.some((s) => s.stress === 'primary') && syllables.length > 0) {
    syllables[0].stress = 'primary';
  }

  return {
    ipa: cleanIpa,
    syllables,
    koPronunciation: syllables.map((s) => s.koHint).join('-'),
    symbolIds: extractSymbolIdsFromIpa(cleanIpa),
  };
}

function normalizeIpaSlashes(ipa: string): string {
  const trimmed = ipa.trim().replace(/^\[|\]$/g, '');
  if (trimmed.startsWith('/') && trimmed.endsWith('/')) return trimmed;
  return `/${trimmed.replace(/^\/|\/$/g, '')}/`;
}

// ============================================================
// IPA -> US English TTS-safe 발음 리스펠링 변환기
// 단음절 철자("e", "xe", "cu", "tion")를 그대로 TTS에 넘기면
// 알파벳 철자를 하나씩 읽거나("C-U", "X-E") 오발음하는 문제를 방지합니다.
// ============================================================

type SpeakTokenKind = 'vowel' | 'consonant';

interface SpeakToken {
  kind: SpeakTokenKind;
  code: string;
}

const IPA_SPEAK_TOKENS: [string, SpeakTokenKind, string][] = [
  // Multi-character vowels / r-colored vowels / diphthongs (longest first)
  ['ɜːr', 'vowel', 'ER'],
  ['ɜr', 'vowel', 'ER'],
  ['ɝ', 'vowel', 'ER'],
  ['ər', 'vowel', 'ER'],
  ['ɚ', 'vowel', 'ER'],
  ['eɪ', 'vowel', 'EY'],
  ['aɪ', 'vowel', 'AY'],
  ['oʊ', 'vowel', 'OW'],
  ['əʊ', 'vowel', 'OW'],
  ['aʊ', 'vowel', 'AW'],
  ['ɔɪ', 'vowel', 'OY'],
  ['iː', 'vowel', 'IY'],
  ['uː', 'vowel', 'UW'],
  ['ɑː', 'vowel', 'AA'],
  ['ɔː', 'vowel', 'AO'],
  // Multi-character consonants
  ['tʃ', 'consonant', 'CH'],
  ['dʒ', 'consonant', 'JH'],
  ['ʧ', 'consonant', 'CH'],
  ['ʤ', 'consonant', 'JH'],
  // Single-character vowels
  ['æ', 'vowel', 'AE'],
  ['ɛ', 'vowel', 'EH'],
  ['ɪ', 'vowel', 'IH'],
  ['ʊ', 'vowel', 'UH'],
  ['ʌ', 'vowel', 'AH'],
  ['ə', 'vowel', 'AH'],
  ['ɑ', 'vowel', 'AA'],
  ['ɔ', 'vowel', 'AO'],
  ['i', 'vowel', 'IY'],
  ['u', 'vowel', 'UW'],
  ['e', 'vowel', 'EH'],
  ['o', 'vowel', 'OW'],
  ['a', 'vowel', 'AA'],
  // Single-character consonants
  ['θ', 'consonant', 'TH'],
  ['ð', 'consonant', 'DH'],
  ['ʃ', 'consonant', 'SH'],
  ['ʒ', 'consonant', 'ZH'],
  ['ŋ', 'consonant', 'NG'],
  ['ɡ', 'consonant', 'G'],
  ['g', 'consonant', 'G'],
  ['ɹ', 'consonant', 'R'],
  ['r', 'consonant', 'R'],
  ['j', 'consonant', 'Y'],
  ['p', 'consonant', 'P'],
  ['b', 'consonant', 'B'],
  ['t', 'consonant', 'T'],
  ['d', 'consonant', 'D'],
  ['k', 'consonant', 'K'],
  ['f', 'consonant', 'F'],
  ['v', 'consonant', 'V'],
  ['s', 'consonant', 'S'],
  ['z', 'consonant', 'Z'],
  ['h', 'consonant', 'HH'],
  ['m', 'consonant', 'M'],
  ['n', 'consonant', 'N'],
  ['l', 'consonant', 'L'],
  ['w', 'consonant', 'W'],
];

const EXACT_IPA_SPEAKABLE: Record<string, string> = {
  'kjuː': 'cue',
  'fjuː': 'few',
  'vjuː': 'view',
  'hjuː': 'hue',
  'pjuː': 'pew',
  'juː': 'you',
  'aɪ': 'eye',
  'ðə': 'the',
  'ðɪs': 'this',
  'ðæt': 'that',
  'ðeɪ': 'they',
  'tuː': 'too',
  'duː': 'do',
  'huː': 'who',
  'wʌn': 'one',
  'ɛks': 'ecks',
  'wɜːr': 'were',
  'ɑːr': 'are',
  'ɔːr': 'or',
  'ɔːl': 'all',
  'aʊr': 'our',
  'jʊr': 'your',
  'hɜːr': 'her',
  'ɡɛt': 'get',
  'ɡɪv': 'give',
  'ɡaɪ': 'guy',
};

const CONSONANT_SPEAK_MAP: Record<string, string> = {
  P: 'p',
  B: 'b',
  T: 't',
  D: 'd',
  K: 'k',
  G: 'g',
  F: 'f',
  V: 'v',
  TH: 'th',
  DH: 'th',
  S: 's',
  Z: 'z',
  SH: 'sh',
  ZH: 'zh',
  HH: 'h',
  CH: 'ch',
  JH: 'j',
  M: 'm',
  N: 'n',
  NG: 'ng',
  L: 'l',
  R: 'r',
  W: 'w',
  Y: 'y',
};

const SAFE_2_LETTER_WORDS = new Set([
  'am',
  'an',
  'at',
  'in',
  'is',
  'it',
  'if',
  'up',
  'us',
  'on',
  'of',
  'or',
]);

const SAFE_OW_ONSETS = new Set([
  'h',
  'n',
  'k',
  'p',
  'w',
  'v',
  'br',
  'pl',
  'pr',
  'ch',
]);

const MAGIC_E_EY_CODAS = new Set([
  'P',
  'B',
  'T',
  'D',
  'K',
  'M',
  'N',
  'L',
  'F',
  'V',
  'Z',
  'S',
  'JH',
]);

const MAGIC_E_AY_CODAS = new Set([
  'P',
  'B',
  'T',
  'D',
  'K',
  'M',
  'N',
  'L',
  'F',
  'Z',
  'S',
]);

function tokenizeIpaForSpeech(rawIpa: string): SpeakToken[] {
  const cleaned = rawIpa
    .trim()
    .replace(/[/[\]ˈˌ.\-\s̩̃ʰ]/g, '')
    .toLowerCase();
  const tokens: SpeakToken[] = [];
  let i = 0;

  while (i < cleaned.length) {
    let matched = false;
    for (const [symbol, kind, code] of IPA_SPEAK_TOKENS) {
      if (cleaned.startsWith(symbol, i)) {
        tokens.push({ kind, code });
        i += symbol.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      i += 1;
    }
  }

  return tokens;
}

function onsetToSpeakable(onset: string[], nextStartsWithFrontEI: boolean): string {
  if (onset.length === 0) return '';
  return onset
    .map((code, idx) => {
      if (code === 'G' && idx === onset.length - 1 && nextStartsWithFrontEI) {
        return 'gh';
      }
      return CONSONANT_SPEAK_MAP[code] ?? '';
    })
    .join('');
}

function codaToSpeakable(
  coda: string[],
  vowelCode: string,
  hasOnset: boolean
): string {
  if (coda.length === 0) return '';
  const isShortVowel =
    vowelCode === 'AE' ||
    vowelCode === 'EH' ||
    vowelCode === 'IH' ||
    vowelCode === 'AH';

  if (coda.length === 1) {
    const c = coda[0];
    if (isShortVowel) {
      if (c === 'K') return 'ck';
      if (c === 'CH') return 'tch';
      if (c === 'JH') return 'dge';
      if (c === 'F') return 'ff';
      if (c === 'S') return 'ss';
      if (c === 'Z') return 'zz';
      if (c === 'G' && !hasOnset) return 'gg';
      if (c === 'L') {
        if (vowelCode === 'AH') return 'hl';
        if (vowelCode === 'AE') return 'l';
        return 'll';
      }
    } else if (c === 'JH') {
      return 'ge';
    }
    return CONSONANT_SPEAK_MAP[c] ?? '';
  }

  // 단모음 + K + S (예: ɛks -> ecks)
  if (
    isShortVowel &&
    coda.length === 2 &&
    coda[0] === 'K' &&
    coda[1] === 'S'
  ) {
    return 'cks';
  }

  return coda
    .map((c, idx) => {
      if (c === 'JH' && idx === coda.length - 1) {
        return isShortVowel ? 'dge' : 'ge';
      }
      return CONSONANT_SPEAK_MAP[c] ?? '';
    })
    .join('');
}

function renderSpeakableSyllable(
  onset: string[],
  vowel: string,
  coda: string[]
): string {
  const hasOnset = onset.length > 0;
  const hasCoda = coda.length > 0;
  const codaStr = codaToSpeakable(coda, vowel, hasOnset);

  switch (vowel) {
    case 'AH': {
      const on = onsetToSpeakable(onset, false);
      if (!hasCoda) return hasOnset ? `${on}uh` : 'uhh';
      const candidate = `${on}u${codaStr}`;
      if (!hasOnset && candidate.length <= 2 && !SAFE_2_LETTER_WORDS.has(candidate)) {
        return `uh${codaStr}`;
      }
      return candidate;
    }

    case 'AE': {
      const on = onsetToSpeakable(onset, false);
      if (!hasCoda) return hasOnset ? `${on}ah` : 'ahh';
      const candidate = `${on}a${codaStr}`;
      if (!hasOnset && candidate.length <= 2 && !SAFE_2_LETTER_WORDS.has(candidate)) {
        if (codaStr === 'p') return 'app';
        if (codaStr === 'd') return 'add';
        if (codaStr === 'b') return 'abb';
        return `ah${codaStr}`;
      }
      return candidate;
    }

    case 'EH': {
      const on = onsetToSpeakable(onset, true);
      if (!hasCoda) return hasOnset ? `${on}eh` : 'ehh';
      const candidate = `${on}e${codaStr}`;
      if (!hasOnset && candidate.length <= 2 && !SAFE_2_LETTER_WORDS.has(candidate)) {
        return `eh${codaStr}`;
      }
      return candidate;
    }

    case 'IH': {
      const on = onsetToSpeakable(onset, true);
      if (!hasCoda) return hasOnset ? `${on}ih` : 'ihh';
      const candidate = `${on}i${codaStr}`;
      if (!hasOnset && candidate.length <= 2 && !SAFE_2_LETTER_WORDS.has(candidate)) {
        return `ih${codaStr}`;
      }
      return candidate;
    }

    case 'UH': {
      const on = onsetToSpeakable(onset, false);
      if (!hasCoda) return hasOnset ? `${on}oo` : 'ooh';
      if (coda[0] === 'L') {
        const rest = codaToSpeakable(coda.slice(1), 'UH', hasOnset);
        return `${on}ull${rest}`;
      }
      if (coda[0] === 'SH') {
        return `${on}u${codaStr}`;
      }
      return `${on}oo${codaStr}`;
    }

    case 'IY': {
      const on = onsetToSpeakable(onset, true);
      if (!hasCoda) return hasOnset ? `${on}ee` : 'eee';
      if (coda.length === 1 && coda[0] === 'V') return `${on}eeve`;
      return `${on}ee${codaStr}`;
    }

    case 'UW': {
      const on = onsetToSpeakable(onset, false);
      if (!hasCoda) return hasOnset ? `${on}oo` : 'ooh';
      if (coda.length === 1 && coda[0] === 'K') return `${on}ewk`;
      if (coda.length === 1 && coda[0] === 'V') return `${on}oove`;
      return `${on}oo${codaStr}`;
    }

    case 'AA': {
      const on = onsetToSpeakable(onset, false);
      if (!hasCoda) return hasOnset ? `${on}ah` : 'ahh';
      if (coda[0] === 'R') {
        if (!hasOnset && coda.length === 1) return 'are';
        return `${on}a${codaStr}`;
      }
      return `${on}ah${codaStr}`;
    }

    case 'AO': {
      const on = onsetToSpeakable(onset, false);
      if (!hasCoda) return hasOnset ? `${on}aw` : 'aww';
      if (coda[0] === 'R') {
        if (coda.length === 1) return hasOnset ? `${on}ore` : 'or';
        return `${on}o${codaStr}`;
      }
      return `${on}aw${codaStr}`;
    }

    case 'ER': {
      const on = onsetToSpeakable(onset, false);
      if (!hasCoda) return hasOnset ? `${on}ur` : 'urr';
      return `${on}ur${codaStr}`;
    }

    case 'EY': {
      const on = onsetToSpeakable(onset, false);
      if (!hasCoda) return hasOnset ? `${on}ay` : 'eigh';
      if (coda.length === 1 && MAGIC_E_EY_CODAS.has(coda[0])) {
        const c = coda[0];
        if (c === 'S') return `${on}ace`;
        if (c === 'JH') return `${on}age`;
        if (c === 'K' && !hasOnset) return 'ache';
        return `${on}a${CONSONANT_SPEAK_MAP[c]}e`;
      }
      return `${on}ay${codaStr}`;
    }

    case 'AY': {
      if (!hasCoda) {
        if (!hasOnset) return 'eye';
        if (onset.length === 1 && onset[0] === 'G') return 'guy';
        return `${onsetToSpeakable(onset, true)}igh`;
      }
      const on = onsetToSpeakable(onset, true);
      if (coda.length === 1 && MAGIC_E_AY_CODAS.has(coda[0])) {
        const c = coda[0];
        if (c === 'S') return `${on}ice`;
        return `${on}i${CONSONANT_SPEAK_MAP[c]}e`;
      }
      return `${on}igh${codaStr}`;
    }

    case 'OW': {
      const on = onsetToSpeakable(onset, false);
      if (!hasCoda) return hasOnset ? `${on}oh` : 'ohh';
      if (coda.length === 1 && coda[0] === 'V') return `${on}oave`;
      return `${on}oa${codaStr}`;
    }

    case 'AW': {
      const on = onsetToSpeakable(onset, false);
      if (!hasCoda) {
        if (!hasOnset) return 'oww';
        if (on === 'k') return 'cow';
        if (SAFE_OW_ONSETS.has(on)) return `${on}ow`;
        return `${on}aow`;
      }
      if (coda[0] === 'L' || coda[0] === 'P') {
        return `${on}ow${codaStr}`;
      }
      return `${on}ou${codaStr}`;
    }

    case 'OY': {
      const on = onsetToSpeakable(onset, false);
      if (!hasCoda) return hasOnset ? `${on}oy` : 'oyy';
      return `${on}oi${codaStr}`;
    }

    default:
      return `${onsetToSpeakable(onset, false)}uh${codaStr}`;
  }
}

/**
 * 음절 IPA(예: "ɛk", "sə", "kjuː", "ʃən")를 미국식 영어 TTS가
 * 알파벳 철자로 끊어 읽지 않고 실제 발음기호 소리대로 읽을 수 있는
 * 영어 발음 리스펠링(예: "eck", "suh", "cue", "shun")으로 변환합니다.
 */
export function ipaToSpeakableText(ipa: string, fallbackText = ''): string {
  const normalized = ipa
    .trim()
    .replace(/[/[\]ˈˌ.\-\s]/g, '')
    .toLowerCase();

  if (!normalized) {
    return fallbackText.trim();
  }

  if (EXACT_IPA_SPEAKABLE[normalized]) {
    return EXACT_IPA_SPEAKABLE[normalized];
  }

  const tokens = tokenizeIpaForSpeech(normalized);
  if (tokens.length === 0) {
    return fallbackText.trim() || normalized;
  }

  const vowelIndices: number[] = [];
  tokens.forEach((tok, idx) => {
    if (tok.kind === 'vowel') vowelIndices.push(idx);
  });

  // 모음 없이 성절 자음만 남은 경우 (예: pl -> puhl, l -> uhl, n -> uhn)
  if (vowelIndices.length === 0) {
    const codes = tokens.map((t) => t.code);
    const last = codes[codes.length - 1];
    if (last === 'L' || last === 'N' || last === 'M' || last === 'R') {
      const onset = codes.slice(0, -1);
      if (last === 'R') {
        return renderSpeakableSyllable(onset, 'ER', []);
      }
      return renderSpeakableSyllable(onset, 'AH', [last]);
    }
    return fallbackText.trim() || normalized;
  }

  if (vowelIndices.length === 1) {
    const vIdx = vowelIndices[0];
    const onset = tokens.slice(0, vIdx).map((t) => t.code);
    const coda = tokens.slice(vIdx + 1).map((t) => t.code);
    return renderSpeakableSyllable(onset, tokens[vIdx].code, coda);
  }

  // 드물게 폴백 IPA에 모음이 2개 이상 묶여 들어온 경우 각각 변환 후 연결
  const chunks: string[] = [];
  for (let i = 0; i < vowelIndices.length; i += 1) {
    const vIdx = vowelIndices[i];
    const prevEnd = i === 0 ? 0 : vowelIndices[i - 1] + 1;
    const nextStart = i === vowelIndices.length - 1 ? tokens.length : vowelIndices[i + 1];
    const onset = i === 0 ? tokens.slice(0, vIdx).map((t) => t.code) : [];
    const coda =
      i === vowelIndices.length - 1
        ? tokens.slice(vIdx + 1, nextStart).map((t) => t.code)
        : tokens.slice(vIdx + 1, nextStart).map((t) => t.code);
    const chunkOnset = i === 0 ? onset : tokens.slice(prevEnd, vIdx).map((t) => t.code);
    chunks.push(renderSpeakableSyllable(chunkOnset, tokens[vIdx].code, i === vowelIndices.length - 1 ? coda : []));
  }
  return chunks.join(' ');
}
