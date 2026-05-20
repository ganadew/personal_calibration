const { spawn } = require("child_process");

let nutKeyboard = null;
let nutKey = null;

function loadNutKeyboard() {
  if (nutKeyboard) return true;
  try {
    const nut = require("@nut-tree-fork/nut-js");
    nutKeyboard = nut.keyboard;
    nutKey = nut.Key;
    return true;
  } catch (err) {
    console.warn("[global-shortcuts] nut-js keyboard unavailable:", err.message);
    return false;
  }
}

/** macOS 전면 앱에 보낼 단축키 (Safari, Finder, 바탕화면 포커스 앱 등) */
const SHORTCUTS = {
  back: {
    osaKey: "[",
    osaMods: ["command down"],
    nutKeys: (Key) => [Key.LeftCmd, Key.LeftBracket],
  },
  refresh: {
    osaKey: "r",
    osaMods: ["command down"],
    nutKeys: (Key) => [Key.LeftCmd, Key.R],
  },
  fullscreen: {
    osaKey: "f",
    osaMods: ["control down", "command down"],
    nutKeys: (Key) => [Key.LeftControl, Key.LeftCmd, Key.F],
  },
  zoomIn: {
    osaKey: "=",
    osaMods: ["command down"],
    nutKeys: (Key) => [Key.LeftCmd, Key.Equal],
  },
  zoomOut: {
    osaKey: "-",
    osaMods: ["command down"],
    nutKeys: (Key) => [Key.LeftCmd, Key.Minus],
  },
};

function shortcutViaOsascript(osaKey, osaMods) {
  return new Promise((resolve) => {
    const using =
      osaMods.length > 0 ? ` using {${osaMods.join(", ")}}` : "";
    const script = [
      'tell application "System Events"',
      `  keystroke "${osaKey}"${using}`,
      "end tell",
    ].join("\n");
    const proc = spawn("osascript", ["-e", script]);
    proc.on("close", (code) => resolve({ ok: code === 0, method: "osascript" }));
    proc.on("error", () => resolve({ ok: false, method: "osascript" }));
  });
}

async function pressNutKeys(keys) {
  await nutKeyboard.pressKey(...keys);
  await nutKeyboard.releaseKey(...keys);
}

async function typeFrontAppText(text) {
  const value = String(text ?? "");
  if (!value) return { ok: true, skipped: true };

  if (loadNutKeyboard()) {
    try {
      await nutKeyboard.type(value);
      return { ok: true, method: "nut-js" };
    } catch (err) {
      console.warn("[global-shortcuts] type failed:", err.message);
    }
  }

  return { ok: false, error: "no_global_type_backend" };
}

async function sendBackspace(count = 1) {
  const n = Math.min(32, Math.max(1, Math.round(Number(count) || 1)));
  if (!loadNutKeyboard()) return { ok: false, error: "no_keyboard" };

  try {
    for (let i = 0; i < n; i++) {
      await pressNutKeys([nutKey.Backspace]);
    }
    return { ok: true, method: "nut-js", count: n };
  } catch (err) {
    console.warn("[global-shortcuts] backspace failed:", err.message);
    return { ok: false };
  }
}

/**
 * @param {"back"|"refresh"|"fullscreen"|"zoomIn"|"zoomOut"} action
 */
async function sendFrontAppShortcut(action) {
  const spec = SHORTCUTS[action];
  if (!spec) return { ok: false, error: "unknown_action" };

  if (loadNutKeyboard()) {
    try {
      const keys = spec.nutKeys(nutKey);
      await pressNutKeys(keys);
      return { ok: true, method: "nut-js", action };
    } catch (err) {
      console.warn(`[global-shortcuts] nut-js ${action} failed:`, err.message);
    }
  }

  if (process.platform === "darwin") {
    return shortcutViaOsascript(spec.osaKey, spec.osaMods);
  }

  return { ok: false, error: "no_global_shortcut_backend" };
}

module.exports = {
  sendFrontAppShortcut,
  typeFrontAppText,
  sendBackspace,
};
