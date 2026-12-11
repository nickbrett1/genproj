import { describe, it, expect } from "vitest";
import { generateAllFiles } from "../../src/generator/file-generator.js";

/**
 * The `svelte` capability: a Svelte 5 + Vite frontend built to STATIC assets.
 *
 * Frontend only — no adapter, no `routes/`, no `+server.js`, no server of any
 * kind. In a non-node project it is scaffolded into its own `web/` directory and
 * the primary language's server serves the output. Selecting `sveltekit` forces
 * `svelte` on (it is a superset), and the emitter's last-wins precedence lets
 * SvelteKit override the base files.
 */

async function renderFiles(
  capabilities,
  configuration = {},
  projectName = "demo",
) {
  const files = await generateAllFiles({
    projectName,
    capabilities,
    configuration,
    registryNamespace: "OWNER",
  });
  const find = (p) => files.find((f) => f.filePath === p)?.content;
  return { find, files };
}

describe("the svelte capability scaffolds a static frontend into web/", () => {
  it("rust+svelte scaffolds into web/, never into the Rust src/", async () => {
    const { files } = await renderFiles(
      ["devcontainer-rust", "devcontainer-node", "svelte"],
      { language: "rust" },
      "roost",
    );
    const paths = files.map((f) => f.filePath);

    expect(paths).toContain("web/index.html");
    expect(paths).toContain("web/src/main.js");
    expect(paths).toContain("web/src/App.svelte");
    expect(paths).toContain("web/svelte.config.js");
    expect(paths).toContain("web/vite.config.js");
    expect(paths).toContain("web/package.json");
    expect(paths).toContain("web/README.md");
    // The Rust source tree is untouched.
    expect(paths).toContain("src/main.rs");
    expect(paths).not.toContain("src/main.js");
    expect(paths).not.toContain("index.html");
    expect(paths).not.toContain("package.json");
  });

  it("has no adapter, no routes/ and no server of any kind", async () => {
    const { find, files } = await renderFiles(
      ["devcontainer-rust", "devcontainer-node", "svelte"],
      { language: "rust" },
    );
    const paths = files.map((f) => f.filePath);
    expect(paths.some((p) => p.includes("routes/"))).toBe(false);
    expect(paths).not.toContain("web/src/routes/+page.svelte");
    expect(paths).not.toContain("web/src/app.html");
    expect(paths).not.toContain("web/src/routes/health/+server.js");

    // svelte.config.js is the vitePreprocess base, with no adapter import.
    const svelteConfig = find("web/svelte.config.js");
    expect(svelteConfig).toContain("vitePreprocess");
    expect(svelteConfig).not.toContain("adapter");
    expect(svelteConfig).not.toContain("@sveltejs/kit");

    // vite.config.js is plain Vite + the svelte plugin, not the kit plugin.
    const viteConfig = find("web/vite.config.js");
    expect(viteConfig).toContain("@sveltejs/vite-plugin-svelte");
    expect(viteConfig).not.toContain("@sveltejs/kit");
  });

  it("builds to static assets (vite build) and documents the serving harness", async () => {
    const { find } = await renderFiles(
      ["devcontainer-rust", "devcontainer-node", "svelte"],
      { language: "rust" },
    );
    const pkg = JSON.parse(find("web/package.json"));
    expect(pkg.scripts.build).toBe("vite build");
    expect(pkg.devDependencies).toHaveProperty("svelte");
    expect(pkg.devDependencies).toHaveProperty("@sveltejs/vite-plugin-svelte");
    expect(pkg.devDependencies).not.toHaveProperty("@sveltejs/kit");
    expect(pkg.devDependencies).not.toHaveProperty("@sveltejs/adapter-static");

    const readme = find("web/README.md");
    // The README names the static output and the serving harness the language
    // entry point now carries.
    expect(readme).toContain("web/dist");
    expect(readme).toContain("serving harness");
    expect(readme).toContain("no Node runtime");
  });

  it("scaffolds a dependency-free serving harness as the Rust entry point", async () => {
    const { find } = await renderFiles(
      ["devcontainer-rust", "devcontainer-node", "svelte"],
      { language: "rust" },
      "roost",
    );
    const mainRs = find("src/main.rs");

    // Bind + static + health, and nothing else: no domain logic.
    expect(mainRs).toContain("TcpListener::bind");
    expect(mainRs).toContain('"0.0.0.0"');
    expect(mainRs).toContain('const STATIC_DIR: &str = "web/dist"');
    expect(mainRs).toContain('const HEALTH_PATH: &str = "/healthz"');
    // Standard library only - no Cargo dependency is baked in.
    expect(mainRs).toContain("use std::net::{TcpListener, TcpStream}");
    expect(mainRs).not.toContain("use axum");
    expect(mainRs).not.toContain("use hyper");
    // No wire protocol, no business endpoints.
    expect(mainRs).not.toContain("POST");

    const cargoToml = find("Cargo.toml");
    expect(cargoToml).not.toContain("[dependencies]");
  });

  it("honours the declared health path and the exposed port in the Rust harness", async () => {
    const { find } = await renderFiles(
      ["devcontainer-rust", "devcontainer-node", "svelte"],
      {
        language: "rust",
        "docker-container": { healthcheck: "http:/healthz", exposePort: 8080 },
      },
      "roost",
    );
    const mainRs = find("src/main.rs");
    expect(mainRs).toContain("const DEFAULT_PORT: u16 = 8080;");
    expect(mainRs).toContain('const HEALTH_PATH: &str = "/healthz"');
  });

  it("honours an explicit svelte.directory / outputDirectory override", async () => {
    const { files } = await renderFiles(
      ["devcontainer-rust", "devcontainer-node", "svelte"],
      {
        language: "rust",
        svelte: { directory: "frontend", outputDirectory: "public" },
      },
    );
    const paths = files.map((f) => f.filePath);
    expect(paths).toContain("frontend/index.html");
    expect(paths).toContain("frontend/src/App.svelte");
  });

  it("defaults a node-primary Svelte app to the repository root", async () => {
    const { files } = await renderFiles(["devcontainer-node", "svelte"]);
    const paths = files.map((f) => f.filePath);
    expect(paths).toContain("index.html");
    expect(paths).toContain("package.json");
    expect(paths).not.toContain("web/index.html");
  });
});

/**
 * Selecting BOTH `svelte` and `sveltekit` is the shape a generated project
 * actually had (camera-viewer): `sveltekit` depends on `svelte`, so both ids
 * reach `context.capabilities` and the SvelteKit configuration must win.
 *
 * When the *subset* won instead, SvelteKit's `dist`-vs-`build` disagreement was
 * invisible to the generator but fatal in the image: the Dockerfile COPYed
 * `/app/dist` (adapter-static wrote `build/`), and even with the COPY patched
 * the serving harness would have pointed at a directory that does not exist -
 * a container that starts, passes its healthcheck and serves nothing.
 */
describe("a svelte+sveltekit selection follows SvelteKit's output directory", () => {
  const both = [
    "devcontainer-python",
    "devcontainer-node",
    "svelte",
    "sveltekit",
    "docker-container",
  ];

  it("uses SvelteKit's default `build` for the adapter, Dockerfile and harness", async () => {
    const { find } = await renderFiles(both, { language: "python" }, "cam");

    // adapter-static is told its directory explicitly, and it is the same
    // string the rest of the scaffold documents.
    expect(find("web/svelte.config.js")).toContain(
      'adapter: adapter({ pages: "build", assets: "build" }),',
    );
    expect(find("Dockerfile")).toContain(
      "COPY --from=frontend /app/build ./web/build",
    );
    expect(find("Dockerfile")).not.toContain("/app/dist");
    expect(find("src/cam/__main__.py")).toContain('Path("web/build")');
    expect(find("web/README.md")).toContain("`web/build`");
  });

  it("honours an explicit sveltekit.outputDirectory everywhere at once", async () => {
    const { find } = await renderFiles(
      both,
      { language: "python", sveltekit: { outputDirectory: "public" } },
      "cam",
    );

    // The adapter, the image and the server must move together; an override
    // that only reaches one of them is the original defect again.
    expect(find("web/svelte.config.js")).toContain(
      'adapter: adapter({ pages: "public", assets: "public" }),',
    );
    expect(find("Dockerfile")).toContain(
      "COPY --from=frontend /app/public ./web/public",
    );
    expect(find("src/cam/__main__.py")).toContain('Path("web/public")');
  });

  it("leaves adapter() argument-free for adapters with their own defaults", async () => {
    const { find } = await renderFiles(
      ["devcontainer-node", "svelte", "sveltekit"],
      {},
      "nodeapp",
    );
    expect(find("svelte.config.js")).toContain("adapter: adapter(),");
  });
});

/**
 * app.html links an icon. Under adapter-static the build prerenders `/`, and a
 * linked asset that is not in the output tree fails the build with
 * `[404] GET /favicon.png` - which is exactly how the generated camera-viewer
 * project died on `frontend_build`. The scaffold must ship what it links.
 */
describe("the SvelteKit scaffold ships the icon it links", () => {
  it("emits static/favicon.svg and links it from app.html", async () => {
    const { find, files } = await renderFiles(
      ["devcontainer-python", "devcontainer-node", "sveltekit"],
      { language: "python" },
      "cam",
    );

    expect(files.map((f) => f.filePath)).toContain("web/static/favicon.svg");
    expect(find("web/static/favicon.svg")).toContain("<svg");

    const appHtml = find("web/src/app.html");
    expect(appHtml).toContain(
      'href="%sveltekit.assets%/favicon.svg" type="image/svg+xml"',
    );
    // No link may point at an asset the scaffold does not emit.
    expect(appHtml).not.toContain("favicon.png");
  });
});
