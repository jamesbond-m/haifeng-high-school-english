import type { Entry } from "../atlas/types";
import { normalize } from "./text";
export function acceptSpelling(
  e: Pick<Entry, "w" | "accepted">,
  answer: string,
) {
  if (["Miss", "miss", "China", "china", "I"].includes(e.w))
    return answer.trim() === e.w;
  return [e.w, ...(e.accepted ?? [])].some(
    (v) => normalize(v) === normalize(answer),
  );
}
