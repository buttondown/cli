import { afterEach, mock } from "bun:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import Conf from "conf";

const configDirectory = mkdtempSync(path.join(tmpdir(), "buttondown-cli-"));
const createConfig = () =>
  new Conf({ projectName: "buttondown-cli", cwd: configDirectory });
mock.module(path.join(import.meta.dir, "config.ts"), () => ({
  createConfig,
  default: createConfig,
}));
process.on("exit", () => {
  rmSync(configDirectory, { recursive: true, force: true });
});

// Command components set process.exitCode = 1 on failure paths, and several
// tests exercise those paths on purpose. Reset after each test so the test
// process itself doesn't report failure when every test passed.
afterEach(() => {
  // Bun ignores `process.exitCode = undefined`; 0 actually clears it. A
  // real test failure still exits non-zero — bun's own failure exit takes
  // precedence over this value.
  process.exitCode = 0;
});
