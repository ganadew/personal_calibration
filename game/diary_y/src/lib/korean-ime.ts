export type VowelStroke = 'h' | 'v' | 'dot' | 'ddot';

export interface IMEState {
  choseong: string | null;
  jungseong: string | null;
  jongseong: string | null;
}

export const CHOSEONG = ["ㄱ", "ㄲ", "ㄴ", "ㄷ", "ㄸ", "ㄹ", "ㅁ", "ㅂ", "ㅃ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅉ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];
export const JUNGSEONG = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ".split("");
export const JONGSEONG = ["", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];

export const initialIMEState = (): IMEState => ({
  choseong: null,
  jungseong: null,
  jongseong: null,
});

// Basic Hangul composition logic with batchim support
export function processConsonant(state: IMEState, c: string) {
  // 1. If we have choseong and jungseong
  if (state.choseong && state.jungseong) {
    // 1a. If we don't have jongseong, try to set it
    if (!state.jongseong && JONGSEONG.includes(c)) {
      const newState = { ...state, jongseong: c };
      return { committed: "", composing: compose(newState), state: newState };
    }
    // 1b. If we already have jongseong OR the consonant is not a valid jongseong, commit and start new
    return { committed: compose(state), composing: c, state: { ...initialIMEState(), choseong: c } };
  }

  // 2. If we have choseong but no jungseong, commit it and start new
  if (state.choseong && !state.jungseong) {
    return { committed: state.choseong, composing: c, state: { ...initialIMEState(), choseong: c } };
  }

  // 3. Default: start new choseong
  return { committed: "", composing: c, state: { ...initialIMEState(), choseong: c } };
}

export function processVowel(state: IMEState, v: string) {
  // 1. If we have a jongseong, it might move to the next character's choseong
  if (state.jongseong) {
    const prevChar = compose({ ...state, jongseong: null });
    const nextState = { choseong: state.jongseong, jungseong: v, jongseong: null };
    return { committed: prevChar, composing: compose(nextState), state: nextState };
  }

  // 2. If we have choseong but no jungseong, set jungseong
  if (state.choseong && !state.jungseong) {
    const newState = { ...state, jungseong: v };
    return { committed: "", composing: compose(newState), state: newState };
  }

  // 3. If we have nothing or just jungseong, commit and start new (vowel only)
  const committed = state.choseong || state.jungseong ? compose(state) : "";
  return { committed, composing: v, state: { ...initialIMEState(), jungseong: v } };
}

export function commitState(state: IMEState): string {
  if (!state.choseong && !state.jungseong) return "";
  return compose(state);
}

export function processDelete(state: IMEState): IMEState {
  if (state.jongseong) return { ...state, jongseong: null };
  if (state.jungseong) return { ...state, jungseong: null };
  if (state.choseong) return { ...state, choseong: null };
  return state;
}

function compose(state: IMEState): string {
  if (!state.choseong) return state.jungseong || "";
  if (!state.jungseong) return state.choseong;
  
  const choIdx = CHOSEONG.indexOf(state.choseong);
  const jungIdx = JUNGSEONG.indexOf(state.jungseong);
  const jongIdx = state.jongseong ? JONGSEONG.indexOf(state.jongseong) : 0;
  
  // If we can't find the indices, just return the jamos
  if (choIdx === -1 || jungIdx === -1 || jongIdx === -1) {
    return state.choseong + (state.jungseong || "") + (state.jongseong || "");
  }
  
  const code = 0xAC00 + (choIdx * 21 * 28) + (jungIdx * 28) + jongIdx;
  return String.fromCharCode(code);
}

export function resolveVowelStrokes(strokes: VowelStroke[]): string | null {
  const s = strokes.join("");
  // Basic vowels
  if (s === "v") return "ㅣ";
  if (s === "h") return "ㅡ";
  if (s === "dot") return "ㆍ";

  // Single dot combinations
  if (s === "vdot") return "ㅏ";
  if (s === "dotv") return "ㅓ";
  if (s === "doth") return "ㅗ";
  if (s === "hdot") return "ㅜ";

  // Double dot combinations (direct ddot)
  if (s === "vddot") return "ㅑ";
  if (s === "ddotv") return "ㅕ";
  if (s === "ddoth") return "ㅛ";
  if (s === "hddot") return "ㅠ";

  // Double dot combinations (repeated dot)
  if (s === "vdotdot") return "ㅑ";
  if (s === "dotdotv") return "ㅕ";
  if (s === "dotdoth") return "ㅛ";
  if (s === "hdotdot") return "ㅠ";

  return null;
}
