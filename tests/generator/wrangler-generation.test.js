import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { generateAllFiles } from "../../src/generator/file-generator.js";

describe("Cloudflare Wrangler File Generation", () => {
  beforeEach(() => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should generate package.json with deploy command when Wrangler and Node are selected", async () => {
    const context = {
      name: "wrangler-test-project",
      capabilities: ["cloudflare-wrangler", "devcontainer-node"],
      configuration: {
        "devcontainer-node": { nodeVersion: "20" },
        "cloudflare-wrangler": { workerType: "web" },
      },
    };

    const files = await generateAllFiles(context);
    const packageJson = files.find((f) => f.filePath === "package.json");

    expect(packageJson).toBeDefined();
    const content = JSON.parse(packageJson.content);
    expect(content.scripts).toHaveProperty("deploy", "wrangler deploy");
    expect(content.devDependencies).toHaveProperty("wrangler", "^3.57.0");
  });

  it("should add deploy job to circleci config when Wrangler and CircleCI are selected", async () => {
    const context = {
      name: "wrangler-circleci-test",
      capabilities: ["cloudflare-wrangler", "circleci", "devcontainer-node"],
      configuration: {
        circleci: { deployTarget: "cloudflare" },
        "cloudflare-wrangler": { workerType: "web" },
      },
    };

    const files = await generateAllFiles(context);
    const circleCiConfig = files.find(
      (f) => f.filePath === ".circleci/config.yml",
    );

    expect(circleCiConfig).toBeDefined();
    expect(circleCiConfig.content).toContain("deploy-to-cloudflare");
    expect(circleCiConfig.content).toContain("npx wrangler deploy");
  });

  it("generates wrangler.jsonc and cloud_login.sh when only Cloudflare is selected", async () => {
    const context = {
      name: "test-project",
      capabilities: ["cloudflare-wrangler"],
      configuration: {},
    };

    const files = await generateAllFiles(context);

    const wranglerJsonc = files.find((f) => f.filePath === "wrangler.jsonc");
    expect(wranglerJsonc).toBeDefined();
    expect(wranglerJsonc.content).toContain('"name": "test-project"');
    // Check that compatibility_date is set to today's date
    const today = new Date().toISOString().split("T")[0];
    expect(wranglerJsonc.content).toContain(`"compatibility_date": "${today}"`);
    expect(wranglerJsonc.content).not.toContain('"assets"');
    expect(wranglerJsonc.content).toContain('"env"');
    expect(wranglerJsonc.content).toContain('"production"');
    expect(wranglerJsonc.content).toContain('"preview"');

    const cloudLogin = files.find(
      (f) => f.filePath === "scripts/cloud_login.sh",
    );
    expect(cloudLogin).toBeDefined();
    expect(cloudLogin.content).toContain("npx wrangler login");
    expect(cloudLogin.content).not.toContain("doppler login");

    const packageJson = files.find((f) => f.filePath === "package.json");
    expect(packageJson).toBeDefined();
    const packageJsonContent = JSON.parse(packageJson.content);
    expect(packageJsonContent.scripts).toHaveProperty(
      "build",
      "echo 'No build step required'",
    );
    expect(packageJsonContent.scripts).toHaveProperty(
      "deploy",
      "wrangler deploy",
    );

    const wranglerTemplate = files.find(
      (f) => f.filePath === "wrangler.template.jsonc",
    );
    expect(wranglerTemplate).toBeUndefined();
  });

  it("runs the doppler block before the tailscale block in cloud_login.sh", async () => {
    const context = {
      name: "test-project",
      capabilities: ["doppler", "devcontainer-node"],
      configuration: {},
    };

    const files = await generateAllFiles(context);
    const cloudLogin = files.find(
      (f) => f.filePath === "scripts/cloud_login.sh",
    );
    expect(cloudLogin).toBeDefined();
    // Doppler auth is the critical path for goose; an interactive 'tailscale
    // up' prompt must not starve it in a fresh devcontainer.
    expect(cloudLogin.content.indexOf("# Doppler login/setup")).toBeGreaterThan(
      -1,
    );
    expect(cloudLogin.content.indexOf("# Tailscale login")).toBeGreaterThan(-1);
    expect(cloudLogin.content.indexOf("# Doppler login/setup")).toBeLessThan(
      cloudLogin.content.indexOf("# Tailscale login"),
    );
  });

  it("registers devcontainers with an OAuth-minted tag:dev ephemeral key in cloud_login.sh", async () => {
    const context = {
      name: "test-project",
      capabilities: ["doppler", "devcontainer-node"],
      configuration: {},
    };

    const files = await generateAllFiles(context);
    const cloudLogin = files.find(
      (f) => f.filePath === "scripts/cloud_login.sh",
    );
    expect(cloudLogin).toBeDefined();
    // OAuth clients cannot use basic auth on the REST API (404): the script
    // exchanges the id/secret for a bearer token, then creates a short-lived
    // tagged + ephemeral key so node key expiry is off by default.
    expect(cloudLogin.content).toContain(
      "https://api.tailscale.com/api/v2/oauth/token",
    );
    expect(cloudLogin.content).toContain("grant_type=client_credentials");
    expect(cloudLogin.content).toContain(
      "https://api.tailscale.com/api/v2/tailnet/-/keys",
    );
    expect(cloudLogin.content).toContain('"tags":["tag:dev"]');
    expect(cloudLogin.content).toContain(
      'sudo tailscale up --hostname=test-project --auth-key="$TS_AUTHKEY"',
    );
    // Still falls back to interactive login when the OAuth client is absent.
    expect(cloudLogin.content).toContain(
      "sudo tailscale up --hostname=test-project\n",
    );
  });

  it("generates wrangler.template.jsonc and setup scripts when Cloudflare and Doppler are selected", async () => {
    const context = {
      name: "test-project",
      capabilities: ["cloudflare-wrangler", "doppler"],
      configuration: {},
    };

    const files = await generateAllFiles(context);

    const wranglerTemplate = files.find(
      (f) => f.filePath === "wrangler.template.jsonc",
    );
    expect(wranglerTemplate).toBeDefined();
    expect(wranglerTemplate.content).toContain('"name": "test-project"');
    // Check that compatibility_date is set to today's date
    const today = new Date().toISOString().split("T")[0];
    expect(wranglerTemplate.content).toContain(
      `"compatibility_date": "${today}"`,
    );
    expect(wranglerTemplate.content).not.toContain('"assets"');
    expect(wranglerTemplate.content).toContain('"env"');
    expect(wranglerTemplate.content).toContain('"production"');
    expect(wranglerTemplate.content).toContain('"preview"');

    const setupScript = files.find(
      (f) => f.filePath === "scripts/setup-wrangler-config.sh",
    );
    expect(setupScript).toBeDefined();

    const cloudLogin = files.find(
      (f) => f.filePath === "scripts/cloud_login.sh",
    );
    expect(cloudLogin).toBeDefined();
    expect(cloudLogin.content).toContain("doppler login");
    // Doppler scaling memo: default projectStrategy is 'common' — cloud
    // login/setup targets the shared project, not a per-repo one.
    expect(cloudLogin.content).toContain(
      "doppler setup --no-interactive --project common",
    );
    expect(cloudLogin.content).not.toContain(
      "doppler setup --no-interactive --project test-project",
    );
    expect(cloudLogin.content).toContain("./scripts/setup-wrangler-config.sh");
    // Login is verified afterwards and failure prints actionable guidance
    // (instead of silently finishing without Doppler auth).
    expect(cloudLogin.content).toContain("Doppler login successful");
    expect(cloudLogin.content).toContain("export DOPPLER_TOKEN=dp.st.<token>");
    expect(cloudLogin.content).toContain("Already logged in to Doppler");

    const wranglerJsonc = files.find((f) => f.filePath === "wrangler.jsonc");
    expect(wranglerJsonc).toBeUndefined(); // Should not generate wrangler.jsonc directly

    const gitignore = files.find((f) => f.filePath === ".gitignore");
    expect(gitignore).toBeDefined();
    expect(gitignore.content).toContain(".wrangler");
    expect(gitignore.content).toContain("wrangler.jsonc");
  });

  it("injects setup script into CircleCI config when CircleCI, Cloudflare, and Doppler are selected", async () => {
    const context = {
      name: "test-project",
      capabilities: ["cloudflare-wrangler", "doppler", "circleci"],
      configuration: {
        circleci: { deployTarget: "cloudflare" },
      },
    };

    const files = await generateAllFiles(context);

    const circleCiConfig = files.find(
      (f) => f.filePath === ".circleci/config.yml",
    );
    expect(circleCiConfig).toBeDefined();
    expect(circleCiConfig.content).toContain(
      "./scripts/setup-wrangler-config.sh",
    );
    expect(circleCiConfig.content).toContain("install_doppler:");
    expect(circleCiConfig.content).toContain("install_doppler");
    expect(circleCiConfig.content).not.toContain(
      "doppler: conpago/doppler@1.3.5",
    );
    expect(circleCiConfig.content).not.toContain("doppler/install");
  });

  it("generates wrangler.jsonc with assets when Cloudflare and SvelteKit are selected", async () => {
    const context = {
      name: "test-project",
      capabilities: ["cloudflare-wrangler", "sveltekit"],
      configuration: {},
    };

    const files = await generateAllFiles(context);

    const wranglerJsonc = files.find((f) => f.filePath === "wrangler.jsonc");
    expect(wranglerJsonc).toBeDefined();
    expect(wranglerJsonc.content).toContain('"assets"');
    expect(wranglerJsonc.content).toContain(".svelte-kit/cloudflare");
  });

  it("includes python ignore patterns in .gitignore when python capability is selected", async () => {
    const context = {
      name: "python-project",
      capabilities: ["devcontainer-python", "cloudflare-wrangler"],
      configuration: {},
    };

    const files = await generateAllFiles(context);

    const gitignore = files.find((f) => f.filePath === ".gitignore");
    expect(gitignore).toBeDefined();
    expect(gitignore.content).toContain("__pycache__");
    expect(gitignore.content).toContain(".venv");
    expect(gitignore.content).toContain("*.egg-info/");
    expect(gitignore.content).toContain(".wrangler");
    expect(gitignore.content).not.toContain("wrangler.jsonc");
  });

  it("generates Cargo.toml, src/lib.rs and sets up wrangler.jsonc build configuration when workerType is rust", async () => {
    const context = {
      name: "rust-worker-project",
      capabilities: ["cloudflare-wrangler", "devcontainer-rust"],
      configuration: {
        "cloudflare-wrangler": { workerType: "rust" },
      },
    };

    const files = await generateAllFiles(context);

    const cargoToml = files.find((f) => f.filePath === "worker/Cargo.toml");
    expect(cargoToml).toBeDefined();
    expect(cargoToml.content).toContain('name = "rust-worker-project"');
    expect(cargoToml.content).toContain(
      'worker = { version = "0.8.5", features = ["d1"] }',
    );

    const libraryRs = files.find((f) => f.filePath === "worker/src/lib.rs");
    expect(libraryRs).toBeDefined();
    expect(libraryRs.content).toContain("pub async fn main");

    const wranglerJsonc = files.find((f) => f.filePath === "wrangler.jsonc");
    expect(wranglerJsonc).toBeDefined();
    expect(wranglerJsonc.content).toContain('"main": "build/worker/index.js"');
    expect(wranglerJsonc.content).toContain('"build"');
    expect(wranglerJsonc.content).toContain(
      '"command": "cargo install -q worker-build && worker-build --release"',
    );

    const gitignore = files.find((f) => f.filePath === ".gitignore");
    expect(gitignore).toBeDefined();
    expect(gitignore.content).toContain("/target");
    // The lockfile is tracked, not ignored: `cargo build --locked` (the
    // generated build step) fails when Cargo.lock is absent.
    expect(gitignore.content).not.toContain("Cargo.lock");

    // A rust project's primary language also gets a root binary crate, so the
    // generated pipeline's `cargo build --locked` has a package to build.
    const rootCargoToml = files.find((f) => f.filePath === "Cargo.toml");
    expect(rootCargoToml).toBeDefined();
    expect(rootCargoToml.content).toContain('name = "rust-worker-project"');
    expect(files.find((f) => f.filePath === "src/main.rs")).toBeDefined();
  });
});
