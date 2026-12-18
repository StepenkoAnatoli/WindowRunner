import { it } from "node:test";
import assert from "node:assert/strict";
import { launcherBanner } from "../../../scripts/launcher-banner.mjs";

it("waits for both complete launcher lines, even at a split inside a port", () => {
  const url = "http://127.0.0.1:61740";
  for (const eol of ["\r\n", "\n"]) {
    const listening = "windows-runner listening on " + url + eol;
    const ui = "  ui:          " + url + "/#fixture" + eol;
    for (const text of [listening + ui, ui + listening]) {
      for (let i = 0; i < text.length; i++) {
        const first = text.slice(0, i);
        assert.equal(launcherBanner(first), null);
        assert.equal(launcherBanner(first + text.slice(i)), url);
      }
    }
    assert.equal(launcherBanner(listening + "  ui:          not built" + eol), null);
  }
});
