// tests/generator/readme-quickstart-by-language.test.js

/**
 * The README quickstart is chosen by `language`, and the regression this file
 * guards is a missing map key: `shell` and `node` had no entry in the
 * `quickstarts` map and both fell through to the node boilerplate. `node`
 * looked correct only because it happened to be the fallback, while `shell`
 * told the reader to run `npm install` / `npm run dev` in a project that has no
 * package.json and no npm on the image - wrong on every line.
 *
 * The languages come from the catalog enum, not a hand-written list, so adding
 * a language without a quickstart fails here instead of silently shipping node
 * boilerplate.
 */

import { describe, expect, it } from "vitest";

// Same JSON-import attribute style the catalog uses (src/catalog/index.js).
import catalog from "../../src/catalog/catalog.json" with { type: "json" };
import { generateAllFiles } from "../../src/generator/file-generator.js";

const LANGUAGES = catalog.configurationSchema.properties.language.enum;

async function readme(language) {
  const files = await generateAllFiles({
    projectName: "quickstart-check",
    description: "README quickstart language check",
    registryNamespace: "nickbrett1",
    capabilities: ["buildkite"],
    configuration: { language },
  });
  const file = files.find((f) => f.filePath === "README.md");
  return file.content;
}

describe("README quickstart is chosen by language", () => {
  // The trap: `it.each([])` runs zero times and the whole file passes
  // vacuously. Pin a non-empty enum so the loop cannot silently vanish.
  it("iterates a non-empty language enum", () => {
    expect(Array.isArray(LANGUAGES)).toBe(true);
    expect(LANGUAGES.length).toBeGreaterThan(0);
  });

  // No docker-container here on purpose: a shell project selecting it must
  // declare `command`/`entrypoint` (validateShellLanguage), which is unrelated
  // to the README quickstart.
  it.each(LANGUAGES.filter((language) => language !== "node"))(
    "%s gets a Setup section and no npm boilerplate",
    async (language) => {
      const content = await readme(language);
      expect(content).toContain("## Setup");
      expect(content).not.toContain("npm install");
      expect(content).not.toContain("npm run dev");
    },
  );

  it("node keeps the npm quickstart", async () => {
    const content = await readme("node");
    expect(content).toContain("npm install");
  });

  it("shell names the scripts/ deliverable and mentions no npm at all", async () => {
    const content = await readme("shell");
    expect(content).toContain("scripts/");
    expect(content).not.toContain("npm");
  });
});
