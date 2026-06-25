import { createProfiles } from "./game";
import type { AppState } from "./types";
export type { AppState } from "./types";

export const getDefaultState = (): AppState => ({ profiles: createProfiles(), activeProfileId: "p1", activeTopicId: "english" });

export const loadState = (): AppState => {
  return getDefaultState();
};

export const saveState = (state: AppState) => {
  void state;
};

export const exportState = (state: AppState) => {
  void state;
  return "";
};
export const importState = (raw: string): AppState | null => {
  void raw;
  return null;
};
