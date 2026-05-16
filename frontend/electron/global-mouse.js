const { spawn } = require("child_process");

let nutMouse = null;
let nutButton = null;
let nutPoint = null;
let nutStraightTo = null;

function loadNutJs() {
  if (nutMouse) return true;
  try {
    const nut = require("@nut-tree-fork/nut-js");
    nutMouse = nut.mouse;
    nutButton = nut.Button;
    nutPoint = nut.Point;
    nutStraightTo = nut.straightTo;
    return true;
  } catch (err) {
    console.warn("[global-mouse] @nut-tree-fork/nut-js unavailable:", err.message);
    return false;
  }
}

function clickViaOsascript(screenX, screenY, button = "left", double = false) {
  return new Promise((resolve) => {
    const x = Math.round(screenX);
    const y = Math.round(screenY);
    const clickLine =
      button === "right"
        ? `right click at {${x}, ${y}}`
        : `click at {${x}, ${y}}`;
    const lines = [
      'tell application "System Events"',
      `  set the position of the mouse to {${x}, ${y}}`,
      "  delay 0.04",
      `  ${clickLine}`,
    ];
    if (double && button !== "right") {
      lines.push("  delay 0.14", `  click at {${x}, ${y}}`);
    }
    lines.push("end tell");
    const proc = spawn("osascript", ["-e", lines.join("\n")]);
    let stderr = "";
    proc.stderr?.on("data", (chunk) => {
      stderr += String(chunk);
    });
    proc.on("close", (code) => {
      if (code !== 0 && stderr) {
        console.warn("[global-mouse] osascript:", stderr.trim());
      }
      resolve({ ok: code === 0, method: "osascript" });
    });
    proc.on("error", () => resolve({ ok: false, method: "osascript" }));
  });
}

async function moveAndClick(screenX, screenY, buttonName = "left", double = false) {
  const x = Math.round(screenX);
  const y = Math.round(screenY);

  if (loadNutJs()) {
    try {
      const btn =
        buttonName === "right" ? nutButton.RIGHT : nutButton.LEFT;
      await nutMouse.move(nutStraightTo(new nutPoint(x, y)));
      await nutMouse.click(btn);
      if (double) {
        await new Promise((r) => setTimeout(r, 120));
        await nutMouse.click(btn);
      }
      return { ok: true, method: "nut-js" };
    } catch (err) {
      console.warn("[global-mouse] nut-js click failed:", err.message);
    }
  }

  if (process.platform === "darwin") {
    return clickViaOsascript(x, y, buttonName, double);
  }

  return { ok: false, error: "no_global_click_backend" };
}

async function globalScroll(deltaY) {
  const dy = Number(deltaY);
  if (!Number.isFinite(dy) || Math.abs(dy) < 1) return { ok: true, skipped: true };

  const steps = Math.min(24, Math.max(1, Math.round(Math.abs(dy) / 10)));

  if (loadNutJs()) {
    try {
      if (dy > 0) await nutMouse.scrollDown(steps);
      else await nutMouse.scrollUp(steps);
      return { ok: true, method: "nut-js", steps };
    } catch (err) {
      console.warn("[global-mouse] scroll failed:", err.message);
    }
  }

  return { ok: false, error: "no_global_scroll_backend" };
}

module.exports = { moveAndClick, globalScroll };
