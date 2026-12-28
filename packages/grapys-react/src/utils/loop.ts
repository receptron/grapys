import type { GUILoopData, LoopDataType } from "./gui/type";

const DEFAULT_LOOP_COUNT = 1;

export const loopOfType = (loopType: LoopDataType, current: GUILoopData): GUILoopData => {
  if (loopType === "while") {
    return { ...current, loopType, while: current.while ?? true };
  }
  if (loopType === "count") {
    return { ...current, loopType, count: current.count ?? DEFAULT_LOOP_COUNT };
  }
  return { ...current, loopType };
};
