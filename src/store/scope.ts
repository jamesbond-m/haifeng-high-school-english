import type { WordRef } from "../atlas/types";
export const scopeNames = ["全部课标", "高中新增", "基础", "必修", "选必"];
export const scopeLabels = [
  "全部课标",
  "高中新增",
  "义务教育基础",
  "高中必修",
  "选择性必修",
];
export function inScope(w: Pick<WordRef, "cefr">, scope: number) {
  return scope === 0 || (scope === 1 ? w.cefr > 0 : w.cefr === scope - 2);
}
