import { describe, it, expect } from "vitest";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { generateAllFiles } from "../../src/generator/file-generator.js";
import { resolveCapabilityDependencies } from "../../src/generator/project-context.js";

const generate = (capabilities, configuration = {}) =>
  generateAllFiles({ name: "test-project", capabilities, configuration });

const byPath = (files, filePath) =>
  files.find((file) => file.filePath === filePath);

const pipeline = (files) => byPath(files, ".buildkite/pipeline.yml").content;

// The release step is emitted last, so everything from its label on is the
// release. Slicing it out is what lets the "does not rebuild" assertion be
// about the release rather than about the build step's own `npm run build`.
const releaseSection = (yaml) => {
  const start = yaml.indexOf('  - label: ":bookmark: Release"');
  expect(start).toBeGreaterThan(-1);
  return yaml.slice(start);
};

// A step is everything from its key up to the next step's label. The smoke gate
// sits between the build and the release, so stopping at the release label
// would swallow it.
const stepByKey = (yaml, key) => {
  const start = yaml.indexOf(`key: ${key}`);
  expect(start).toBeGreaterThan(-1);
  const next = yaml.indexOf("\n  - label:", start);
  return yaml.slice(start, next === -1 ? undefined : next);
};

describe("GitHub release file generation", () => {
  it("emits the notes config, the README and the artifact hook", async () => {
    const files = await generate(["github-release", "devcontainer-node"], {});

    expect(byPath(files, ".github/release.yml")).toBeDefined();
    expect(byPath(files, "RELEASING.md")).toBeDefined();
    expect(byPath(files, "scripts/release-artifacts.sh")).toBeDefined();
    // The release is a CI step, not a GitHub Actions workflow: there is no
    // second CI system in the repository.
    expect(byPath(files, ".github/workflows/release.yml")).toBeUndefined();
  });

  it("puts the release in the Buildkite pipeline, gated on the build", async () => {
    const files = await generate(
      ["buildkite", "github-release", "doppler"],
      {},
    );
    const yaml = pipeline(files);
    const release = releaseSection(yaml);

    // The tag is created by CI, after build+test passed on that commit, and
    // only on the default branch.
    expect(release).toContain("key: release");
    expect(release).toContain("depends_on:\n      - build");
    expect(release).toContain('if: build.branch == "main"');
    // Two builds of one commit (the push webhook and the API "First build
    // (genproj)") must not race the tag push: the step is serialised, and the
    // group is scoped per project so releases of different projects do not
    // block each other.
    expect(release).toContain("concurrency: 1");
    expect(release).toContain('concurrency_group: "release-test-project"');
    expect(release).toContain("git tag -a");
    expect(release).toContain('git push origin "refs/tags/$$TAG"');
    expect(release).toContain("gh release create");
    expect(release).toContain("--generate-notes");
    expect(release).not.toContain("--draft");
    // The token is resolved at run time, never stored in the repository.
    expect(release).toContain(
      "doppler secrets get GITHUB_RELEASE_TOKEN --project common --config prd",
    );
    // The artifact hook is what names what gets attached.
    expect(release).toContain("bash scripts/release-artifacts.sh");
  });

  it("installs the gpg binary the Doppler installer verifies with", async () => {
    const files = await generate(
      ["buildkite", "github-release", "doppler"],
      {},
    );
    const release = releaseSection(pipeline(files));

    // cli.doppler.com/install.sh verifies its own download with `gpgv` and
    // exits 3 ("Unable to find gpg binary for signature verification") without
    // it. Debian 13's apt verifies repositories itself and no longer needs
    // `gpgv`, so the step's image is free to ship without it - and `gnupg` only
    // recommends it, which --no-install-recommends drops.
    expect(release).toContain(
      "apt-get install -y --no-install-recommends curl ca-certificates gpgv",
    );
    // The binary has to be there before the installer that looks for it runs.
    expect(
      release.indexOf("-recommends curl ca-certificates gpgv"),
    ).toBeLessThan(release.indexOf("cli.doppler.com/install.sh"));
  });

  it("auto-adds doppler, so the token comes from Doppler not the agent env", async () => {
    // Selecting github-release alone used to emit the GH_TOKEN-from-the-agent
    // step. The catalog dependency now folds doppler into the resolved set, so
    // the emitted step is the Doppler one and the fleet-environment fallback is
    // unreachable for a generated project.
    const capabilities = resolveCapabilityDependencies([
      "buildkite",
      "github-release",
      "devcontainer-node",
    ]);
    expect(capabilities).toContain("doppler");

    const files = await generate(capabilities, {});
    const release = releaseSection(pipeline(files));

    expect(release).toContain(
      "doppler secrets get GITHUB_RELEASE_TOKEN --project common --config prd",
    );
    expect(release).not.toContain("GH_TOKEN is not set on the agent");
  });

  it("passes artifacts from the build step to the release instead of rebuilding", async () => {
    const files = await generate(
      ["buildkite", "github-release", "doppler", "devcontainer-node"],
      {},
    );
    const yaml = pipeline(files);
    const release = releaseSection(yaml);

    // The build step uploads what it compiled and tested...
    expect(yaml).toContain("artifact_paths:");
    expect(yaml).toContain('- "dist/**"');
    // ...and the release step fetches those exact bytes back from the agent
    // API, scoped to this step's own artifact path.
    expect(release).toContain('for pattern in "dist/**"; do');
    // `buildkite-agent` is not used at all: on this fleet it is a macOS host
    // binary, and a linux container cannot exec a Mach-O file.
    expect(release).not.toContain("buildkite-agent artifact download");
    expect(release).not.toContain("mount-buildkite-agent");
    // The agent API, not the public REST API: the step holds a per-job token,
    // which the public API rejects (401) and this endpoint accepts. The docker
    // plugin has to forward the token by name to reach the container.
    expect(release).toContain(
      'AGENT_API="https://agent-edge.buildkite.com/v3"',
    );
    expect(release).toContain(
      '"$$AGENT_API/builds/$$BUILDKITE_BUILD_ID/artifacts/search"',
    );
    expect(release).toContain(
      "Authorization: Token $$BUILDKITE_AGENT_ACCESS_TOKEN",
    );
    expect(release).not.toContain("api.buildkite.com/v2");
    expect(release).toContain("            - BUILDKITE_AGENT_ACCESS_TOKEN");
    expect(release).toContain("            - BUILDKITE_BUILD_ID");
    // And it must not compile the same tree a second time.
    expect(release).not.toContain("npm install");
    expect(release).not.toContain("npm run build");
    expect(release).not.toMatch(/cargo build/);
  });

  it("follows the language's output directory", async () => {
    const rust = pipeline(
      await generate(
        ["buildkite", "github-release", "doppler", "devcontainer-rust"],
        {},
      ),
    );

    expect(rust).toContain('- "target/release/**"');
    expect(releaseSection(rust)).toContain(
      'for pattern in "target/release/**"; do',
    );
  });

  it("builds and attaches python artifacts, not notes only", async () => {
    // `dist/**` with nothing creating `dist/` is the silent-empty-match trap:
    // `artifact upload` does not fail on a pattern that matches nothing, so
    // the path and `python -m build` are useless apart. Both, or neither.
    const python = pipeline(
      await generate(
        ["buildkite", "github-release", "doppler", "devcontainer-python"],
        {},
      ),
    );
    const release = releaseSection(python);

    expect(python).toContain("python -m build");
    expect(python).toContain('- "dist/**"');
    expect(release).toContain('for pattern in "dist/**"; do');
  });

  it("releases notes only where there is no known build output", async () => {
    const java = pipeline(
      await generate(
        ["buildkite", "github-release", "doppler", "devcontainer-java"],
        {},
      ),
    );
    const release = releaseSection(java);

    expect(java).not.toContain("artifact_paths:");
    expect(release).not.toContain("buildkite-agent artifact download");
    // Nothing to fetch means no API call and no token forwarded either.
    expect(release).not.toContain("agent-edge.buildkite.com");
    expect(release).not.toContain("BUILDKITE_AGENT_ACCESS_TOKEN");
    expect(release).toContain("the release will carry notes only");
  });

  it("fixes the tag prefix at `v` and ignores configuration", async () => {
    const files = await generate(["buildkite", "github-release", "doppler"], {
      // A prefix is no longer a knob: a stale value in a saved configuration
      // must not change the rendered pipeline.
      "github-release": { tagPrefix: "release-" },
    });
    const release = releaseSection(pipeline(files));

    expect(release).toContain("git tag --list 'v*'");
    expect(release).toContain('TAG="v$$VERSION"');
    expect(release).not.toContain("'release-*'");
    expect(release).not.toContain("release-$$VERSION");
    // Notes are always generated and the release is always published: the
    // parameters that used to choose this were removed, so nothing a project
    // can configure here turns them off.
    expect(release).toContain("--generate-notes");
    expect(release).not.toContain("--notes-from-tag");
    expect(release).not.toContain("--draft");
    expect(release).not.toContain("--prerelease");
  });

  it("leaves the pipeline alone without the capability", async () => {
    const files = await generate(["buildkite", "doppler"], {});

    expect(pipeline(files)).not.toContain("key: release");
    expect(pipeline(files)).not.toContain("artifact_paths:");
    expect(byPath(files, "scripts/release-artifacts.sh")).toBeUndefined();
  });
});

describe("release manifest", () => {
  it("writes a statically-named manifest keyed by target, hashed in place", async () => {
    const files = await generate(
      ["buildkite", "github-release", "devcontainer-node"],
      {},
    );
    const script = byPath(files, "scripts/release-artifacts.sh").content;

    // The manifest is the only stable URL a launcher can read.
    expect(script).toContain("manifest.json");
    expect(script).toContain("sha256sum");
    // Version and hash live in the manifest; the asset name carries the target.
    expect(script).toContain("test-project-any.tar.gz");
    expect(script).not.toContain("$VERSION.tar.gz");
  });

  it("RELEASING.md documents the manifest and the one-language rule", async () => {
    const files = await generate(
      ["buildkite", "github-release", "devcontainer-node"],
      {},
    );
    const readme = byPath(files, "RELEASING.md").content;
    expect(readme).toContain("releases/latest/download/manifest.json");
    expect(readme).toContain("Primary Language");
  });

  it("publishes the launcher and advertises it in the manifest", async () => {
    // The launcher is what a host's init system supervises, so a fix to *it* has
    // to be shippable - otherwise it only changes when a human visits the box.
    // Published verbatim (not packed: one script, not a payload tree) and set
    // beside `assets` in the manifest, not inside it: `assets` is keyed by
    // target, and a candidate lookup must never resolve to the launcher.
    const files = await generate(
      ["buildkite", "github-release", "fetch-launch", "devcontainer-rust"],
      {
        language: "rust",
        "github-release": { targets: ["aarch64-apple-darwin"] },
      },
    );
    const script = byPath(files, "scripts/release-artifacts.sh").content;

    expect(script).toContain("cp scripts/fetch-launch.sh");
    expect(script).toContain('chmod +x "$OUT_DIR/fetch-launch.sh"');
    expect(script).toContain('"launcher": { "file": "fetch-launch.sh"');
  });

  it("writes the launcher's sha256 into the manifest, next to the packing", async () => {
    // A real run: the sha256 in the manifest has to be the sha256 of the file
    // that was actually shipped, or every host refuses the update (fail open,
    // so it would be a silent never-updates).
    const files = await generate(
      ["buildkite", "github-release", "fetch-launch", "devcontainer-rust"],
      {
        language: "rust",
        "github-release": { targets: ["aarch64-apple-darwin"] },
      },
    );
    const script = byPath(files, "scripts/release-artifacts.sh").content;
    const launcher = byPath(files, "scripts/fetch-launch.sh").content;

    const dir = mkdtempSync(join(tmpdir(), "release-artifacts-"));
    mkdirSync(join(dir, "scripts"), { recursive: true });
    mkdirSync(join(dir, "build", "aarch64-apple-darwin", "bin"), {
      recursive: true,
    });
    writeFileSync(join(dir, "scripts", "release-artifacts.sh"), script);
    writeFileSync(join(dir, "scripts", "fetch-launch.sh"), launcher);
    writeFileSync(
      join(dir, "build", "aarch64-apple-darwin", "bin", "test-project"),
      "#!/bin/sh\n",
    );

    const result = spawnSync(
      "bash",
      ["scripts/release-artifacts.sh", "1.2.3"],
      {
        cwd: dir,
        encoding: "utf8",
      },
    );
    // sha256sum is what the template uses and may not be on a dev's mac; the
    // release step runs it in a Linux container either way.
    if (result.status !== 0 && /sha256sum/.test(result.stderr)) {
      return;
    }
    expect(result.status).toBe(0);

    const manifest = JSON.parse(
      readFileSync(join(dir, "release", "manifest.json"), "utf8"),
    );
    const sha = createHash("sha256").update(launcher).digest("hex");
    expect(manifest.launcher).toEqual({
      file: "fetch-launch.sh",
      sha256: sha,
    });
    // The payload is still keyed by target and hashed the same way.
    expect(manifest.assets["aarch64-apple-darwin"].file).toBe(
      "test-project-aarch64-apple-darwin.tar.gz",
    );
    // And the file it points at is attached, executable.
    expect(readFileSync(join(dir, "release", "fetch-launch.sh"), "utf8")).toBe(
      launcher,
    );
  });

  it("publishes no launcher for a project that has none", async () => {
    // Same real run, without the capability: the step is a guarded no-op, so
    // nothing is attached and the manifest has no `launcher` key - which a
    // running launcher reads as "keep running me".
    const files = await generate(
      ["buildkite", "github-release", "devcontainer-node"],
      {},
    );
    const script = byPath(files, "scripts/release-artifacts.sh").content;

    const dir = mkdtempSync(join(tmpdir(), "release-artifacts-none-"));
    mkdirSync(join(dir, "scripts"), { recursive: true });
    mkdirSync(join(dir, "dist"), { recursive: true });
    writeFileSync(join(dir, "scripts", "release-artifacts.sh"), script);
    writeFileSync(join(dir, "dist", "index.js"), "// payload\n");

    const result = spawnSync(
      "bash",
      ["scripts/release-artifacts.sh", "1.2.3"],
      {
        cwd: dir,
        encoding: "utf8",
      },
    );
    if (result.status !== 0 && /sha256sum/.test(result.stderr)) {
      return;
    }
    expect(result.status).toBe(0);

    expect(existsSync(join(dir, "release", "fetch-launch.sh"))).toBe(false);
    const manifest = JSON.parse(
      readFileSync(join(dir, "release", "manifest.json"), "utf8"),
    );
    expect(manifest.launcher).toBeUndefined();
    // The payload it does have is untouched by any of this.
    expect(manifest.assets.any.file).toBe("test-project-any.tar.gz");
  });
});

describe("per-target release builds", () => {
  const DARWIN = "aarch64-apple-darwin";
  const MUSL = "x86_64-unknown-linux-musl";

  const rust = (targets, extra = {}) =>
    generate(["buildkite", "github-release", "devcontainer-rust"], {
      language: "rust",
      ...extra,
      "github-release": { targets, ...(extra["github-release"] || {}) },
    });

  // A build step's key is the one marker unique to it, so everything from the
  // key to the next step is that step.
  const buildStep = (yaml, target) => {
    const marker = `key: build_${target.replaceAll(/[.-]/g, "_")}`;
    const start = yaml.indexOf(marker);
    expect(start).toBeGreaterThan(-1);
    const next = yaml.indexOf("\n  - label:", start);
    return yaml.slice(start, next === -1 ? undefined : next);
  };

  it("emits one build step per target, each uploading its own payload", async () => {
    const yaml = pipeline(await rust([DARWIN, MUSL]));

    expect(yaml).toContain("key: build_aarch64_apple_darwin");
    expect(yaml).toContain("key: build_x86_64_unknown_linux_musl");
    // The single-step key is gone: a release that depended on it would attach
    // one target's payload and call the release complete.
    expect(yaml).not.toContain("key: build\n");
    expect(buildStep(yaml, DARWIN)).toContain(
      '- "build/aarch64-apple-darwin/**"',
    );
    expect(buildStep(yaml, MUSL)).toContain(
      '- "build/x86_64-unknown-linux-musl/**"',
    );

    const release = releaseSection(yaml);
    expect(release).toContain("      - build_aarch64_apple_darwin");
    expect(release).toContain("      - build_x86_64_unknown_linux_musl");
    // One search per target pattern, each scoped to its own artifacts so the
    // two targets' payloads cannot be mixed up.
    expect(release).toContain(
      'for pattern in "build/aarch64-apple-darwin/**" "build/x86_64-unknown-linux-musl/**"; do',
    );
  });

  it("builds darwin natively and linux in the toolchain container", async () => {
    const yaml = pipeline(await rust([DARWIN, MUSL]));

    // A macOS binary cannot be linked in a Linux container: that step runs on
    // the agent host, so it has no docker plugin at all.
    const darwin = buildStep(yaml, DARWIN);
    expect(darwin).not.toContain("docker#v5.13.0");
    expect(darwin).toContain(
      `cargo build --release --locked --target "${DARWIN}"`,
    );
    expect(darwin).not.toContain("musl-tools");
    expect(darwin).not.toContain("CARGO_TARGET_");

    const musl = buildStep(yaml, MUSL);
    expect(musl).toContain("docker#v5.13.0");
    expect(musl).toContain('rustup target add "x86_64-unknown-linux-musl"');
    // musl-tools is host-architecture, so on the arm64 container a bare install
    // is inert for an x86_64 target. The target's own architecture is asked for
    // by name, which repoints /usr/bin/musl-gcc at its wrapper.
    expect(musl).toContain("dpkg --add-architecture amd64");
    expect(musl).toContain("musl-tools:amd64");
    // And the toolchain is only used if rustc is told to use it: without this
    // the final link goes through the host `cc` and dies with
    // "unrecognized command-line option '-m64'".
    expect(musl).toContain(
      "CARGO_TARGET_X86_64_UNKNOWN_LINUX_MUSL_LINKER: musl-gcc",
    );
    // ...and the plugin actually forwards it. A step-level `env:` value does
    // not enter the container: only names in the plugin's `environment:` list
    // do, taking their value from the job environment.
    expect(musl).toContain("environment:\n            - RELEASE_TARGET");
    expect(musl).toContain(
      "            - CARGO_TARGET_X86_64_UNKNOWN_LINUX_MUSL_LINKER",
    );
  });

  it("tags a darwin target for Apple silicon instead of moving its queue", async () => {
    // The fleet is one shared queue. What a native darwin step needs is a
    // HOST property, so it asks for it with the `os: macos` agent tag while
    // staying on the project's queue: an untagged step would be picked up by
    // any agent, and the x86_64 ones cannot link a Mach-O.
    const yaml = pipeline(
      await rust([DARWIN, MUSL], { buildkite: { queue: "linux-medium" } }),
    );

    expect(buildStep(yaml, DARWIN)).toContain("queue: linux-medium");
    expect(buildStep(yaml, DARWIN)).toContain("os: macos");
    expect(buildStep(yaml, MUSL)).toContain("queue: linux-medium");
    expect(buildStep(yaml, MUSL)).not.toContain("os: macos");
  });

  it("leaves a project with no darwin target untagged", async () => {
    // The tag belongs to the darwin step alone: a pipeline of Linux targets is
    // not quietly pinned to the single Mac agent.
    const yaml = pipeline(
      await rust([MUSL], { buildkite: { queue: "linux-medium" } }),
    );

    expect(yaml).toContain("queue: linux-medium");
    expect(yaml).not.toContain("os: macos");
  });

  it("maps the toolchain architecture from the target, not the container", async () => {
    const ARM = "aarch64-unknown-linux-musl";
    const yaml = pipeline(await rust([ARM]));

    // Same on an arm64 container, where the arm64 package is the native one:
    // the mapping is a property of the target, so it cannot silently depend on
    // whatever host happens to pick the step up.
    const musl = buildStep(yaml, ARM);
    expect(musl).toContain("dpkg --add-architecture arm64");
    expect(musl).toContain("musl-tools:arm64");
    expect(musl).toContain(
      "CARGO_TARGET_AARCH64_UNKNOWN_LINUX_MUSL_LINKER: musl-gcc",
    );
    expect(musl).not.toContain("musl-tools:amd64");
  });

  it("runs the tests once, against the host toolchain", async () => {
    const yaml = pipeline(await rust([DARWIN, MUSL]));

    // A cross-compiled binary cannot be executed by the build host, so only the
    // first target's step tests.
    expect(yaml.match(/cargo test --locked/g)).toHaveLength(1);
    expect(buildStep(yaml, DARWIN)).toContain("cargo test --locked");
    expect(buildStep(yaml, MUSL)).not.toContain("cargo test --locked");
  });

  it("names each target for anything the project adds to the step", async () => {
    const yaml = pipeline(await rust([MUSL]));

    expect(buildStep(yaml, MUSL)).toContain(`RELEASE_TARGET: ${MUSL}`);
  });

  it("refuses targets on a language that has no native build", async () => {
    // Otherwise the matrix would emit N identical steps producing the same
    // architecture-independent output under a triple none of them honours.
    await expect(
      generate(["buildkite", "github-release", "devcontainer-node"], {
        language: "node",
        "github-release": { targets: [DARWIN] },
      }),
    ).rejects.toThrow(/native build matrix/);
  });

  it("refuses a singular target on rust, where a single target is a matrix", async () => {
    // A rust release compiles per target; one target is `targets: [x]`, not a
    // single-artifact label. Pointing at the right field is the whole message.
    await expect(
      generate(["buildkite", "github-release", "devcontainer-rust"], {
        language: "rust",
        "github-release": { target: DARWIN },
      }),
    ).rejects.toThrow(/one-entry\s+matrix/);
  });

  it("packs one asset per target, read from build/<target>/", async () => {
    const files = await rust([DARWIN, MUSL]);
    const script = byPath(files, "scripts/release-artifacts.sh").content;

    expect(script).toContain(`for target in ${DARWIN} ${MUSL}; do`);
    expect(script).toContain('-C "build/$target" .');
    // Still target-only: a version in the name would make the asset
    // unlaunchable, because nothing can name the current version in advance.
    expect(script).not.toContain("$VERSION.tar.gz");
  });

  it("normalises the payload's execute bit at pack time", async () => {
    // The bit does not survive on its own: the build step's `cp` and the
    // release step's `curl -o` both create the file under the machine's umask,
    // and the first host to cold-start a payload packed without it refused the
    // file it could not exec. A real run, because the assertion that matters is
    // the mode *inside the tarball*, not the line in the template.
    const script = byPath(
      await rust([DARWIN]),
      "scripts/release-artifacts.sh",
    ).content;

    const dir = mkdtempSync(join(tmpdir(), "release-artifacts-mode-"));
    const bin = join(dir, "build", DARWIN, "bin");
    mkdirSync(join(dir, "scripts"), { recursive: true });
    mkdirSync(bin, { recursive: true });
    writeFileSync(join(dir, "scripts", "release-artifacts.sh"), script);
    const payload = join(bin, "test-project");
    writeFileSync(payload, "#!/bin/sh\n");
    chmodSync(payload, 0o644);
    // The release step's `curl -o` shape, for the same reason.
    const other = join(bin, "sidecar");
    writeFileSync(other, "#!/bin/sh\n");
    chmodSync(other, 0o644);

    const result = spawnSync(
      "bash",
      ["scripts/release-artifacts.sh", "1.2.3"],
      {
        cwd: dir,
        encoding: "utf8",
      },
    );
    expect(result.status).toBe(0);

    const packed = spawnSync(
      "tar",
      [
        "-tvf",
        join(dir, "release", `test-project-${DARWIN}.tar.gz`),
        "./bin/test-project",
      ],
      { encoding: "utf8" },
    );
    expect(packed.status).toBe(0);
    expect(packed.stdout.startsWith("-rwxr-xr-x")).toBe(true);
    // Nothing is left behind at the old mode on the way through.
    expect(statSync(payload).mode & 0o777).toBe(0o755);
    expect(statSync(other).mode & 0o777).toBe(0o755);
  });

  it("leaves the single-artifact pipeline alone without targets", async () => {
    const yaml = pipeline(await rust([]));

    expect(yaml).toContain("key: build\n");
    expect(yaml).toContain('- "target/release/**"');
    expect(yaml).not.toContain('"build/');
    expect(yaml).not.toContain("RELEASE_TARGET");
  });
});

describe("a single platform-specific artifact", () => {
  const DARWIN = "aarch64-apple-darwin";

  it("packs dist/ under the declared label instead of the universal key", async () => {
    // The whole point of the field: a payload that bundles its own interpreter
    // is architecture-specific, and `any` would assert the opposite.
    const files = await generate(
      ["buildkite", "github-release", "devcontainer-python"],
      {
        language: "python",
        "github-release": { target: DARWIN },
      },
    );
    const script = byPath(files, "scripts/release-artifacts.sh").content;

    expect(script).toContain(`test-project-${DARWIN}.tar.gz`);
    expect(script).not.toContain("test-project-any.tar.gz");
  });

  it("still keys dist/ as any when no target is declared", async () => {
    // Backward compatible: the field is additive, and an unset target means an
    // architecture-independent payload - exactly what any always meant.
    const files = await generate(
      ["buildkite", "github-release", "devcontainer-python"],
      { language: "python", "github-release": {} },
    );
    const script = byPath(files, "scripts/release-artifacts.sh").content;

    expect(script).toContain("test-project-any.tar.gz");
  });

  it("keys the manifest by the declared label in a real run", async () => {
    const script = byPath(
      await generate(["buildkite", "github-release", "devcontainer-python"], {
        language: "python",
        "github-release": { target: DARWIN },
      }),
      "scripts/release-artifacts.sh",
    ).content;

    const dir = mkdtempSync(join(tmpdir(), "release-artifacts-single-"));
    mkdirSync(join(dir, "scripts"), { recursive: true });
    mkdirSync(join(dir, "dist", "bin"), { recursive: true });
    writeFileSync(join(dir, "dist", "bin", "test-project"), "#!/bin/sh\n");
    writeFileSync(join(dir, "scripts", "release-artifacts.sh"), script);

    const result = spawnSync(
      "bash",
      ["scripts/release-artifacts.sh", "1.2.3"],
      {
        cwd: dir,
        encoding: "utf8",
      },
    );
    if (result.status !== 0 && /sha256sum/.test(result.stderr)) {
      return;
    }
    expect(result.status).toBe(0);

    const manifest = JSON.parse(
      readFileSync(join(dir, "release", "manifest.json"), "utf8"),
    );
    expect(Object.keys(manifest.assets)).toEqual([DARWIN]);
    expect(manifest.assets[DARWIN].file).toBe(`test-project-${DARWIN}.tar.gz`);
  });

  it("refuses both a matrix and a single label at once", async () => {
    // They are two different projects; guessing which one was meant is how a
    // payload ships under a label that does not describe it.
    await expect(
      generate(["buildkite", "github-release", "devcontainer-python"], {
        language: "python",
        "github-release": { targets: [DARWIN], target: DARWIN },
      }),
    ).rejects.toThrow(/both github-release.targets/);
  });

  it("refuses a label outside the release vocabulary", async () => {
    await expect(
      generate(["buildkite", "github-release", "devcontainer-python"], {
        language: "python",
        "github-release": { target: "x86_64-apple-darwin" },
      }),
    ).rejects.toThrow(/not\s+a release label/);
  });

  const buildStep = (yaml) => stepByKey(yaml, "build");

  it("containerises the build of a singular darwin artifact", async () => {
    // A singular darwin target on a non-rust language is a label for the
    // PAYLOAD, not for this step: what the step compiles is a wheel (or a JS
    // bundle, or a jar) - architecture-independent. So it stays a container. A
    // native step here cannot even install itself: `pip install` into the
    // agent's Homebrew python is refused by PEP 668 (externally-managed-
    // environment). Only a step that LINKS a platform binary goes native.
    const yaml = pipeline(
      await generate(["buildkite", "github-release", "devcontainer-python"], {
        language: "python",
        "github-release": { target: DARWIN },
      }),
    );

    expect(buildStep(yaml)).toContain("docker#v5.13.0");
    expect(buildStep(yaml)).toContain(`RELEASE_TARGET: ${DARWIN}`);
    // The label still reaches the step for anything the project adds to it.
  });

  it("lets a singular darwin artifact's build follow the project's container queue", async () => {
    // The queue names where the *containers* run, and this step is one - so it
    // follows `buildkite.queue` like every other container. It is the smoke gate
    // that runs the assembled payload natively, not this step.
    const yaml = pipeline(
      await generate(["buildkite", "github-release", "devcontainer-python"], {
        language: "python",
        buildkite: { queue: "linux-medium" },
        "github-release": { target: DARWIN },
      }),
    );

    expect(buildStep(yaml)).toContain("docker#v5.13.0");
    expect(buildStep(yaml)).toContain("queue: linux-medium");
  });

  it("still containerises a singular target that is not darwin", async () => {
    // A non-darwin singular label also stays on the project's container queue.
    const yaml = pipeline(
      await generate(["buildkite", "github-release", "devcontainer-python"], {
        language: "python",
        buildkite: { queue: "linux-medium" },
        "github-release": { target: "x86_64-unknown-linux-musl" },
      }),
    );

    expect(buildStep(yaml)).toContain("docker#v5.13.0");
    expect(buildStep(yaml)).toContain("queue: linux-medium");
  });

  it("decides the build host from what the step produces, not from the target label", async () => {
    // The gap this guards: `isDarwinTarget(unit.target)` was consulted one step
    // too early. The label says which host may RUN the artifact, but only a step
    // that LINKS a platform binary needs a Mac to build it. A rust matrix build
    // links a Mach-O and goes native; a python singular target does not and
    // stays a container, though both carry the same darwin label.
    const singular = pipeline(
      await generate(["buildkite", "github-release", "devcontainer-python"], {
        language: "python",
        "github-release": { target: DARWIN },
      }),
    );
    const plural = pipeline(
      await generate(["buildkite", "github-release", "devcontainer-rust"], {
        language: "rust",
        "github-release": { targets: [DARWIN] },
      }),
    );

    // The rust matrix build links a Mach-O: native, and tagged os: macos.
    const rustBuild = stepByKey(plural, "build_aarch64_apple_darwin");
    expect(rustBuild).not.toContain("docker#v5.13.0");
    expect(rustBuild).toContain("os: macos");

    // The python build produces a portable wheel: containerised.
    expect(buildStep(singular)).toContain("docker#v5.13.0");
  });

  it("runs a singular darwin payload on the macOS host and gates the release on it", async () => {
    // The build step proves the payload linked, not that it starts. A smoke
    // step on the one host that can execute it, with the release depending on
    // that step, is what stops a payload that cannot start from shipping.
    const yaml = pipeline(
      await generate(["buildkite", "github-release", "devcontainer-python"], {
        language: "python",
        buildkite: { queue: "linux-medium" },
        "github-release": { target: DARWIN },
      }),
    );

    const smoke = stepByKey(yaml, "smoke_aarch64_apple_darwin");
    expect(smoke).not.toContain("docker#v5.13.0");
    expect(smoke).toContain("queue: linux-medium");
    expect(smoke).toContain("os: macos");
    expect(smoke).toContain("depends_on:\n      - build");
    expect(smoke).toContain(`RELEASE_TARGET: ${DARWIN}`);
    // The build output is a wheel, not a payload root: the gate assembles one
    // through the one app-owned script — the same call the release step makes —
    // and then runs the assembled tree, not `dist/`.
    expect(smoke).toContain(
      'bash scripts/build-payload.sh "$${SMOKE_VERSION:-0.0.0-smoke}" payload dist',
    );
    expect(smoke).toContain('bash scripts/smoke-launch.sh "payload"');
    // The release waits for the gate, so a payload that does not run blocks it.
    const release = releaseSection(yaml);
    expect(release).toContain("      - build");
    expect(release).toContain("      - smoke_aarch64_apple_darwin");
  });

  it("seeds the app-owned smoke hook with the payload contract", async () => {
    // Seeded once, like release-artifacts.sh: scripts/ is app-owned, so this is
    // created on regeneration but never overwritten afterwards.
    const files = await generate(
      ["buildkite", "github-release", "devcontainer-python"],
      { language: "python", "github-release": { target: DARWIN } },
    );
    const smoke = byPath(files, "scripts/smoke-launch.sh").content;

    expect(smoke).toContain('ENTRY_NAME="test-project"');
    expect(smoke).toContain('entry="$root/bin/$ENTRY_NAME"');
    expect(smoke).toContain("Mach-O");
    expect(smoke).toContain("--version");
  });

  it("gates the rust matrix on its darwin target only", async () => {
    // No host in the fleet can execute a Linux musl artifact, so only the
    // darwin target gets a smoke gate; the release still waits on every build.
    const yaml = pipeline(
      await generate(["buildkite", "github-release", "devcontainer-rust"], {
        language: "rust",
        "github-release": { targets: [DARWIN, "x86_64-unknown-linux-musl"] },
      }),
    );

    expect(yaml).toContain("key: smoke_aarch64_apple_darwin");
    expect(yaml).not.toContain("smoke_x86_64_unknown_linux_musl");
    const smoke = stepByKey(yaml, "smoke_aarch64_apple_darwin");
    expect(smoke).toContain(
      'bash scripts/smoke-launch.sh "build/aarch64-apple-darwin"',
    );
    const release = releaseSection(yaml);
    expect(release).toContain("      - smoke_aarch64_apple_darwin");
    expect(release).toContain("      - build_x86_64_unknown_linux_musl");
  });

  it("adds no smoke step for a target that is not darwin", async () => {
    const yaml = pipeline(
      await generate(["buildkite", "github-release", "devcontainer-python"], {
        language: "python",
        "github-release": { target: "x86_64-unknown-linux-musl" },
      }),
    );

    expect(yaml).not.toContain("Smoke-test");
    expect(releaseSection(yaml)).not.toContain("smoke_");
  });
});

describe("payload assembly hook", () => {
  const DARWIN = "aarch64-apple-darwin";

  it("seeds the assembler for a singular (non-rust) unit only", async () => {
    const python = await generate(
      ["buildkite", "github-release", "devcontainer-python"],
      { language: "python", "github-release": { target: DARWIN } },
    );
    expect(byPath(python, "scripts/build-payload.sh")).toBeDefined();

    const rust = await generate(
      ["buildkite", "github-release", "devcontainer-rust"],
      { language: "rust", "github-release": { targets: [DARWIN] } },
    );
    // A rust build links its payload into build/<target>/, which IS the root:
    // there is nothing to assemble, so the hook is not seeded and no step calls
    // it. A hook here would be noise.
    expect(byPath(rust, "scripts/build-payload.sh")).toBeUndefined();
  });

  it("calls the one assembler from both the smoke gate and the release step", async () => {
    const files = await generate(
      ["buildkite", "github-release", "devcontainer-python"],
      { language: "python", "github-release": { target: DARWIN } },
    );
    const yaml = pipeline(files);

    const smoke = stepByKey(yaml, "smoke_aarch64_apple_darwin");
    expect(smoke).toContain(
      'bash scripts/build-payload.sh "$${SMOKE_VERSION:-0.0.0-smoke}" payload dist',
    );
    expect(smoke).toContain('bash scripts/smoke-launch.sh "payload"');

    // Same script, same output root; the version differs because each caller
    // owns one (the tag vs the smoke label) - which is why it is positional.
    const release = releaseSection(yaml);
    expect(release).toContain(
      'bash scripts/build-payload.sh "$$VERSION" payload dist',
    );
    expect(release).toContain("bash scripts/release-artifacts.sh");
  });

  it("does not assemble anything for a rust matrix", async () => {
    const yaml = pipeline(
      await generate(["buildkite", "github-release", "devcontainer-rust"], {
        language: "rust",
        "github-release": { targets: [DARWIN, "x86_64-unknown-linux-musl"] },
      }),
    );

    expect(yaml).not.toContain("build-payload.sh");
    expect(yaml).toContain(
      'bash scripts/smoke-launch.sh "build/aarch64-apple-darwin"',
    );
  });

  it("the seeded default copies the build output into the payload root", async () => {
    const files = await generate(
      ["buildkite", "github-release", "devcontainer-python"],
      { language: "python", "github-release": { target: DARWIN } },
    );
    const script = byPath(files, "scripts/build-payload.sh").content;

    const dir = mkdtempSync(join(tmpdir(), "build-payload-"));
    mkdirSync(join(dir, "scripts"), { recursive: true });
    writeFileSync(join(dir, "scripts", "build-payload.sh"), script);
    mkdirSync(join(dir, "dist"), { recursive: true });
    writeFileSync(join(dir, "dist", "thing.whl"), "wheel\n");

    const result = spawnSync(
      "bash",
      ["scripts/build-payload.sh", "1.2.3", "payload", "dist"],
      { cwd: dir, encoding: "utf8" },
    );
    expect(result.status).toBe(0);
    expect(readFileSync(join(dir, "payload", "thing.whl"), "utf8")).toBe(
      "wheel\n",
    );
  });
});
