// src/generator/capability-templates.js
import {
  resolveAgentRegistration,
  resolveDockerWorkload,
  resolveProjectLanguage,
} from "./capability-template-utils.js";

/**
 * Generator-internal template wiring, one entry per capability.
 *
 * These `templates[]` descriptors used to live alongside the capability
 * metadata in ftn's `config/capabilities.js`. They were deliberately left out of
 * the public catalog (the UI has no use for file paths), so they travel with
 * the generator instead.
 *
 * Exported as a plain object so `file-generator.js` can keep looking templates
 * up by capability id.
 */

export const capabilityTemplates = {
  "coding-agents": [
    {
      id: "mcp-config",
      filePath: ".agents/mcp_config.json",
      templateId: "mcp-config-json",
    },
    {
      id: "mcp-sse-proxy",
      filePath: ".agents/mcp-sse-proxy.cjs",
      templateId: "mcp-sse-proxy-js",
    },
    {
      id: "mcp-streamable-http-proxy",
      filePath: ".agents/mcp-streamable-http-proxy.cjs",
      templateId: "mcp-streamable-http-proxy-js",
    },
  ],
  "container-agent": [
    {
      id: "agent-dev",
      filePath: "scripts/agent-dev.sh",
      templateId: "scripts-agent-dev-sh",
      isExecutable: true,
    },
  ],
  "editor-tools": [
    {
      id: "vscode-tasks",
      filePath: ".vscode/tasks.json",
      templateId: "vscode-tasks-json",
    },
  ],
  "devcontainer-node": [
    {
      id: "devcontainer-json",
      filePath: ".devcontainer/devcontainer.json",
      templateId: "devcontainer-node-json",
    },
    {
      id: "dockerfile",
      filePath: ".devcontainer/Dockerfile",
      templateId: "devcontainer-node-dockerfile",
    },
    {
      id: "zshrc",
      filePath: ".devcontainer/.zshrc",
      templateId: "devcontainer-zshrc-full",
    },
    {
      id: "p10k",
      filePath: ".devcontainer/.p10k.zsh",
      templateId: "devcontainer-p10k-zsh-full",
    },
    {
      id: "tmux",
      filePath: ".devcontainer/.tmux.conf",
      templateId: "devcontainer-tmux-conf",
    },
    {
      id: "setup-sh",
      filePath: ".devcontainer/post-create-setup.sh",
      templateId: "devcontainer-post-create-setup-sh",
      isExecutable: true,
    },
    {
      id: "start-sh",
      filePath: ".devcontainer/post-start-setup.sh",
      templateId: "devcontainer-post-start-setup-sh",
      isExecutable: true,
    },
  ],
  svelte: [
    // Frontend only: Svelte 5 + Vite built to static assets. No adapter, no
    // routes/, no server of any kind. The primary language's server serves the
    // output (see the generated web/README.md).
    //
    // These are the BASE files. `sveltekit` (which depends on `svelte`) emits
    // the same `svelte.config.js`, `vite.config.js` and `package.json` paths
    // and wins through the collector's deterministic last-wins precedence. The
    // index/main/App files are SvelteKit-incompatible (SvelteKit uses
    // `src/app.html` and `src/routes/+page.svelte`), so they are suppressed
    // when SvelteKit is selected rather than left as dead files.
    {
      id: "svelte-index-html",
      filePath: "index.html",
      templateId: "svelte-index-html",
      when: (context) => !context.capabilities.includes("sveltekit"),
    },
    {
      id: "svelte-main-js",
      filePath: "src/main.js",
      templateId: "svelte-main-js",
      when: (context) => !context.capabilities.includes("sveltekit"),
    },
    {
      id: "svelte-app-svelte",
      filePath: "src/App.svelte",
      templateId: "svelte-app-svelte",
      when: (context) => !context.capabilities.includes("sveltekit"),
    },
    {
      id: "svelte-frontend-config-js",
      filePath: "svelte.config.js",
      templateId: "svelte-frontend-config-js",
    },
    {
      id: "svelte-frontend-vite-config-js",
      filePath: "vite.config.js",
      templateId: "svelte-frontend-vite-config-js",
    },
    {
      id: "svelte-package-json",
      filePath: "package.json",
      templateId: "svelte-package-json",
    },
    // Playwright's e2e files live under the FRONTEND capability, not under a
    // `playwright` key. Collection relocates every template of a capability
    // providing `frontend` (see file-generator collectCapabilityFiles), so a
    // static filePath lands next to package.json for free: the repo root for a
    // node-primary project, `web/` otherwise. Keying here IS the frontend gate
    // — selecting `playwright` without a frontend emits none of these files.
    // Mirrored under `sveltekit` because a `sveltekit`-only selection does not
    // add `svelte` to context.capabilities.
    {
      id: "playwright-config",
      filePath: "playwright.config.js",
      templateId: "playwright-config",
      when: (context) => context.capabilities.includes("playwright"),
    },
    {
      id: "playwright-e2e-smoke",
      filePath: "tests/e2e/smoke.e2e.js",
      templateId: "playwright-e2e-smoke",
      when: (context) => context.capabilities.includes("playwright"),
    },
    {
      id: "playwright-e2e-fixtures",
      filePath: "tests/e2e/fixtures.js",
      templateId: "playwright-e2e-fixtures",
      when: (context) => context.capabilities.includes("playwright"),
    },
  ],
  sveltekit: [
    {
      id: "svelte-app-html",
      filePath: "src/app.html",
      templateId: "svelte-app-html",
    },
    // app.html links this icon. A linked asset that does not exist makes
    // adapter-static's prerender step fail the build (`404 /favicon.svg
    // (linked from /)`), so the scaffold must ship the file it points at.
    // SVG rather than PNG: it is an editable text template like every other
    // file here, not a binary bundled into templates.generated.js.
    {
      id: "svelte-favicon-svg",
      filePath: "static/favicon.svg",
      templateId: "svelte-favicon-svg",
    },
    {
      id: "svelte-page-svelte",
      filePath: "src/routes/+page.svelte",
      templateId: "svelte-page-svelte",
    },
    {
      id: "svelte-config-js",
      filePath: "svelte.config.js",
      templateId: "svelte-config-js",
    },
    {
      id: "svelte-vite-config-js",
      filePath: "vite.config.js",
      templateId: "svelte-vite-config-js",
    },
    // Same three e2e entries as `svelte` (see the comment there): a
    // `sveltekit`-only selection never carries `svelte` in
    // context.capabilities, so the files must be keyed here too. Duplicates
    // collapse by filePath in the collector's last-wins dedupe.
    {
      id: "playwright-config",
      filePath: "playwright.config.js",
      templateId: "playwright-config",
      when: (context) => context.capabilities.includes("playwright"),
    },
    {
      id: "playwright-e2e-smoke",
      filePath: "tests/e2e/smoke.e2e.js",
      templateId: "playwright-e2e-smoke",
      when: (context) => context.capabilities.includes("playwright"),
    },
    {
      id: "playwright-e2e-fixtures",
      filePath: "tests/e2e/fixtures.js",
      templateId: "playwright-e2e-fixtures",
      when: (context) => context.capabilities.includes("playwright"),
    },
  ],
  "devcontainer-python": [
    {
      id: "devcontainer-json",
      filePath: ".devcontainer/devcontainer.json",
      templateId: "devcontainer-python-json",
    },
    {
      id: "dockerfile",
      filePath: ".devcontainer/Dockerfile",
      templateId: "devcontainer-python-dockerfile",
    },
    {
      id: "zshrc",
      filePath: ".devcontainer/.zshrc",
      templateId: "devcontainer-zshrc-full",
    },
    {
      id: "p10k",
      filePath: ".devcontainer/.p10k.zsh",
      templateId: "devcontainer-p10k-zsh-full",
    },
    {
      id: "tmux",
      filePath: ".devcontainer/.tmux.conf",
      templateId: "devcontainer-tmux-conf",
    },
    {
      id: "setup-sh",
      filePath: ".devcontainer/post-create-setup.sh",
      templateId: "devcontainer-post-create-setup-sh",
      isExecutable: true,
    },
    {
      id: "start-sh",
      filePath: ".devcontainer/post-start-setup.sh",
      templateId: "devcontainer-post-start-setup-sh",
      isExecutable: true,
    },
    {
      id: "pyproject-toml",
      filePath: "pyproject.toml",
      templateId: "pyproject-toml",
    },
  ],
  "devcontainer-java": [
    {
      id: "devcontainer-json",
      filePath: ".devcontainer/devcontainer.json",
      templateId: "devcontainer-java-json",
    },
    {
      id: "dockerfile",
      filePath: ".devcontainer/Dockerfile",
      templateId: "devcontainer-java-dockerfile",
    },
    {
      id: "zshrc",
      filePath: ".devcontainer/.zshrc",
      templateId: "devcontainer-zshrc-full",
    },
    {
      id: "p10k",
      filePath: ".devcontainer/.p10k.zsh",
      templateId: "devcontainer-p10k-zsh-full",
    },
    {
      id: "tmux",
      filePath: ".devcontainer/.tmux.conf",
      templateId: "devcontainer-tmux-conf",
    },
    {
      id: "setup-sh",
      filePath: ".devcontainer/post-create-setup.sh",
      templateId: "devcontainer-post-create-setup-sh",
      isExecutable: true,
    },
    {
      id: "start-sh",
      filePath: ".devcontainer/post-start-setup.sh",
      templateId: "devcontainer-post-start-setup-sh",
      isExecutable: true,
    },
  ],
  "devcontainer-rust": [
    {
      id: "devcontainer-json",
      filePath: ".devcontainer/devcontainer.json",
      templateId: "devcontainer-rust-json",
    },
    {
      id: "dockerfile",
      filePath: ".devcontainer/Dockerfile",
      templateId: "devcontainer-rust-dockerfile",
    },
    {
      id: "zshrc",
      filePath: ".devcontainer/.zshrc",
      templateId: "devcontainer-zshrc-full",
    },
    {
      id: "p10k",
      filePath: ".devcontainer/.p10k.zsh",
      templateId: "devcontainer-p10k-zsh-full",
    },
    {
      id: "tmux",
      filePath: ".devcontainer/.tmux.conf",
      templateId: "devcontainer-tmux-conf",
    },
    {
      id: "setup-sh",
      filePath: ".devcontainer/post-create-setup.sh",
      templateId: "devcontainer-post-create-setup-sh",
      isExecutable: true,
    },
    {
      id: "start-sh",
      filePath: ".devcontainer/post-start-setup.sh",
      templateId: "devcontainer-post-start-setup-sh",
      isExecutable: true,
    },
  ],
  "devcontainer-shell": [
    {
      id: "devcontainer-json",
      filePath: ".devcontainer/devcontainer.json",
      templateId: "devcontainer-shell-json",
    },
    {
      id: "dockerfile",
      filePath: ".devcontainer/Dockerfile",
      templateId: "devcontainer-shell-dockerfile",
    },
    {
      id: "zshrc",
      filePath: ".devcontainer/.zshrc",
      templateId: "devcontainer-zshrc-full",
    },
    {
      id: "p10k",
      filePath: ".devcontainer/.p10k.zsh",
      templateId: "devcontainer-p10k-zsh-full",
    },
    {
      id: "tmux",
      filePath: ".devcontainer/.tmux.conf",
      templateId: "devcontainer-tmux-conf",
    },
    {
      id: "setup-sh",
      filePath: ".devcontainer/post-create-setup.sh",
      templateId: "devcontainer-post-create-setup-sh",
      isExecutable: true,
    },
    {
      id: "start-sh",
      filePath: ".devcontainer/post-start-setup.sh",
      templateId: "devcontainer-post-start-setup-sh",
      isExecutable: true,
    },
  ],
  circleci: [
    {
      id: "circleci-config",
      filePath: ".circleci/config.yml",
      templateId: "circleci-config",
    },
  ],
  buildkite: [
    {
      id: "buildkite-pipeline",
      filePath: ".buildkite/pipeline.yml",
      templateId: "buildkite-pipeline",
    },
    {
      id: "buildkite-readme",
      filePath: ".buildkite/README.md",
      templateId: "buildkite-readme",
    },
  ],
  "github-release": [
    {
      id: "github-release-notes",
      filePath: ".github/release.yml",
      templateId: "github-release-notes",
    },
    {
      id: "github-release-readme",
      filePath: "RELEASING.md",
      templateId: "github-release-readme",
    },
    {
      id: "github-release-artifacts",
      filePath: "scripts/release-artifacts.sh",
      templateId: "github-release-artifacts",
    },
    {
      id: "github-release-smoke-launch",
      filePath: "scripts/smoke-launch.sh",
      templateId: "github-release-smoke-launch",
      isExecutable: true,
    },
    {
      id: "github-release-build-payload",
      filePath: "scripts/build-payload.sh",
      templateId: "github-release-build-payload",
      isExecutable: true,
      // Seeded for the singular (non-rust) unit only: a project whose build
      // output is not a payload root has one to assemble. A rust matrix links
      // its payload directly (`build/<target>/` IS the root), so there is
      // nothing to assemble and a hook would be noise. This is the presence the
      // pipeline's unconditional call in the singular path relies on.
      when: (context) => resolveProjectLanguage(context) !== "rust",
    },
  ],
  "fetch-launch": [
    {
      id: "fetch-launch-readme",
      filePath: "LAUNCHING.md",
      templateId: "fetch-launch-readme",
    },
    {
      id: "fetch-launch-script",
      filePath: "scripts/fetch-launch.sh",
      templateId: "scripts-fetch-launch-sh",
      isExecutable: true,
    },
  ],
  doppler: [
    {
      id: "doppler-yaml",
      filePath: "doppler.yaml",
      templateId: "doppler-yaml",
    },
  ],
  // Required capability (`locked: true`): every generated repository carries a
  // local pre-commit secret scan and the configuration it reads. The hook is a
  // plain file discovered through `core.hooksPath`, not something installed
  // into `.git/hooks` by a package manager — the previous mechanism
  // (`npx simple-git-hooks`) silently installed nothing in a repo with no
  // package.json, and that is how a live key reached history.
  "secret-scan": [
    {
      id: "pre-commit-hook",
      filePath: ".githooks/pre-commit",
      templateId: "githooks-pre-commit",
      isExecutable: true,
    },
    {
      id: "gitleaks-config",
      filePath: ".gitleaks.toml",
      templateId: "gitleaks-toml",
    },
    {
      id: "gitleaks-ignore",
      filePath: ".gitleaksignore",
      templateId: "gitleaksignore",
    },
    {
      id: "install-gitleaks-script",
      filePath: "scripts/install-gitleaks.sh",
      templateId: "scripts-install-gitleaks-sh",
      isExecutable: true,
    },
    {
      id: "setup-git-hooks-script",
      filePath: "scripts/setup-git-hooks.sh",
      templateId: "scripts-setup-git-hooks-sh",
      isExecutable: true,
    },
  ],
  sonarcloud: [
    {
      id: ".sonarcloud.properties",
      filePath: ".sonarcloud.properties",
      templateId: ".sonarcloud.properties",
    },
  ],
  "code-quality": [
    {
      id: "eslint-config-js",
      filePath: "eslint.config.js",
      templateId: "eslint-config-js",
    },
  ],
  "docker-container": [
    {
      id: "dockerfile",
      filePath: "Dockerfile",
      templateId: "dockerfile",
      // `language: shell` has nothing to compile, so it gets a single-stage
      // Dockerfile instead of build+runtime stages that copy nothing.
      when: (context) => resolveProjectLanguage(context) !== "shell",
    },
    {
      id: "dockerfile-shell",
      filePath: "Dockerfile",
      templateId: "dockerfile-shell",
      when: (context) => resolveProjectLanguage(context) === "shell",
    },
    {
      id: "dockerignore",
      filePath: ".dockerignore",
      templateId: "dockerignore",
    },
    {
      id: "docker-compose",
      filePath: "docker-compose.yml",
      templateId: "docker-compose",
    },
    {
      id: "deploy-readme",
      filePath: "deploy/README.md",
      templateId: "deploy-readme",
      // `workload: batch` is not a service: its runbook describes
      // `docker run --rm`, scheduling and no Watchtower, so it gets its own
      // template rather than a service-shaped one with the wrong sections.
      when: (context) => resolveDockerWorkload(context) !== "batch",
    },
    {
      id: "deploy-readme-batch",
      filePath: "deploy/README.md",
      templateId: "deploy-readme-batch",
      when: (context) => resolveDockerWorkload(context) === "batch",
    },
    {
      id: "homepage-snippet",
      filePath: "deploy/homepage-services.yaml",
      templateId: "homepage-services",
      // Homepage is opt-out: `docker-container.homepage: false` suppresses EVERY
      // Homepage artifact, not just the compose labels. A project that opts out
      // defines its own Homepage entry by hand (services.yaml), so emitting a
      // generated snippet too would be inconsistent (and label-discovered
      // services render icon-less and out of order).
      // `workload: batch` derives homepage: false (a widget for a container
      // that never listens is noise), so the snippet must follow the labels.
      when: (context) =>
        resolveDockerWorkload(context) !== "batch" &&
        context.configuration?.["docker-container"]?.homepage !== false,
    },
    {
      id: "env-example",
      filePath: ".env.example",
      templateId: "env-example",
    },
  ],
  dependabot: [
    {
      id: "dependabot-config",
      filePath: ".github/dependabot.yml",
      templateId: "dependabot-config",
    },
    {
      id: "dependabot-auto-merge",
      filePath: ".github/workflows/dependabot-auto-merge.yml",
      templateId: "dependabot-auto-merge",
    },
  ],
  "lighthouse-ci": [
    {
      id: "lighthouse-ci-config",
      filePath: ".lighthouse.cjs",
      templateId: "lighthouse-ci-config",
    },
  ],
  micropython: [
    {
      id: "find-board",
      filePath: "scripts/find-board.sh",
      templateId: "scripts-find-board-sh",
      isExecutable: true,
    },
    {
      id: "post-create-micropython",
      filePath: ".devcontainer/post-create-micropython.sh",
      templateId: "devcontainer-post-create-micropython-sh",
      isExecutable: true,
    },
  ],
  // A working A2A agent: a Pydantic AI agent served by the official A2A SDK
  // (`a2a-sdk`, pinned to the version the LiteLLM gateway's client uses) that
  // registers itself with the LiteLLM gateway. `agent/` and `prompts/` are
  // app-owned (see genproj-overwrite.js): the generated files are a shell the
  // owner extends, and regeneration must not clobber that - especially
  // prompts/instructions.md, which is human-owned after the first generation.
  "pydantic-agent": [
    {
      id: "agent-main",
      filePath: "agent/main.py",
      templateId: "pydantic-agent-main-py",
    },
    {
      id: "agent-model",
      filePath: "agent/model.py",
      templateId: "pydantic-agent-model-py",
    },
    {
      id: "agent-contract",
      filePath: "agent/contract.py",
      templateId: "pydantic-agent-contract-py",
    },
    {
      id: "agent-card",
      filePath: "agent/card.py",
      templateId: "pydantic-agent-card-py",
    },
    {
      id: "agent-register",
      filePath: "agent/register.py",
      templateId: "pydantic-agent-register-py",
      // Emitted only when the agent actually self-registers: without a gateway
      // address there is nothing to register with, and a dead register.py is
      // code that looks wired up while dialing a host that does not exist.
      when: (context) => resolveAgentRegistration(context).enabled,
    },
    {
      id: "agent-headers",
      filePath: "agent/headers.py",
      templateId: "pydantic-agent-headers-py",
    },
    {
      id: "agent-history",
      filePath: "agent/history.py",
      templateId: "pydantic-agent-history-py",
    },
    {
      id: "agent-roost",
      filePath: "agent/roost.py",
      templateId: "pydantic-agent-roost-py",
    },
    {
      // The registration-vs-reachability probe (agent/probe.py): reads the
      // LiteLLM registry and dials every advertised card URL from wherever it
      // runs, so a registration that is green but undialable is caught before a
      // deploy rather than at the first failed invocation. Agent-agnostic, so
      // it ships in every pydantic-agent project (see agent/README.md).
      id: "agent-probe",
      filePath: "agent/probe.py",
      templateId: "pydantic-agent-probe-py",
    },
    {
      // The host-side deploy gate (scripts/deploy-gate.sh): brings the compose
      // service up and dials the freshly deployed agent with `agent.probe
      // --agent`, from the host that actually holds the deployment. It is
      // attached to pydantic-agent (the script is the agent's own probe,
      // defaulted to the agent name), but it drives `docker compose` and has
      // nothing to run against without a compose file - so it is emitted only
      // when the project ALSO has `docker-container`. That cross-capability
      // condition is the `when` below: a pydantic-agent project without a
      // deployment capability does not get a script that cannot run.
      id: "deploy-gate",
      filePath: "scripts/deploy-gate.sh",
      templateId: "scripts-deploy-gate-sh",
      isExecutable: true,
      when: (context) => context.capabilities.includes("docker-container"),
    },
    {
      id: "agent-instructions",
      filePath: "prompts/instructions.md",
      templateId: "pydantic-agent-instructions-md",
    },
    {
      id: "agent-env-example",
      filePath: "agent/.env.example",
      templateId: "pydantic-agent-env-example",
    },
    {
      id: "agent-readme",
      filePath: "agent/README.md",
      templateId: "pydantic-agent-readme",
    },
    {
      id: "agent-wire-test",
      filePath: "tests/test_a2a_wire.py",
      templateId: "pydantic-agent-tests-py",
    },
    {
      id: "agent-tests-conftest",
      filePath: "tests/conftest.py",
      templateId: "pydantic-agent-tests-conftest-py",
    },
    {
      id: "agent-roost-test",
      filePath: "tests/test_roost.py",
      templateId: "pydantic-agent-roost-tests-py",
    },
    {
      id: "agent-history-test",
      filePath: "tests/test_history.py",
      templateId: "pydantic-agent-history-tests-py",
    },
    {
      id: "agent-probe-test",
      filePath: "tests/test_probe.py",
      templateId: "pydantic-agent-probe-tests-py",
    },
  ],
};

export default capabilityTemplates;
