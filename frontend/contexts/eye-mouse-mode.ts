/** Electron 오버레이 EyeMouseUI 활성 모드 — gaze-cursor 전역 드웰과 충돌 방지 */
export type EyeMouseMode =
  | "cursor"
  | "scroll"
  | "zoom"
  | "left-click"
  | "right-click"
  | "double-click"
  | "keyboard"

let activeMode: EyeMouseMode = "cursor"

export function getEyeMouseMode(): EyeMouseMode {
  return activeMode
}

export function setEyeMouseMode(mode: EyeMouseMode): void {
  activeMode = mode
}
