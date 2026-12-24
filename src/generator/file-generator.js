import { templateFiles } from "./templates.generated.js";
import { capabilityTemplates } from "./capability-templates.js";
const devcontainerJavaDockerfile =
  templateFiles["devcontainer-java-dockerfile.template"];
const devcontainerJavaJson = templateFiles["devcontainer-java-json.template"];
const devcontainerNodeDockerfile =
  templateFiles["devcontainer-node-dockerfile.template"];
const devcontainerNodeJson = templateFiles["devcontainer-node-json.template"];
const devcontainerP10kZshFull =
  templateFiles["devcontainer-p10k-zsh-full.template"];
const devcontainerP10kZsh = templateFiles["devcontainer-p10k-zsh.template"];
const devcontainerPostCreateSetupSh =
  templateFiles["devcontainer-post-create-setup-sh.template"];
const devcontainerPostStartSetupSh =
  templateFiles["devcontainer-post-start-setup-sh.template"];
const devcontainerPythonDockerfile =
  templateFiles["devcontainer-python-dockerfile.template"];
const devcontainerPythonJson =
  templateFiles["devcontainer-python-json.template"];
const devcontainerRustDockerfile =
  templateFiles["devcontainer-rust-dockerfile.template"];
const devcontainerRustJson = templateFiles["devcontainer-rust-json.template"];
const devcontainerShellDockerfile =
  templateFiles["devcontainer-shell-dockerfile.template"];
const devcontainerShellJson = templateFiles["devcontainer-shell-json.template"];
const devcontainerZshrcFull = templateFiles["devcontainer-zshrc-full.template"];
const devcontainerZshrcGooseWt =
  templateFiles["devcontainer-zshrc-goose-wt.template"];
const devcontainerZshrc = templateFiles["devcontainer-zshrc.template"];
const devcontainerTmuxConf = templateFiles["devcontainer-tmux-conf.template"];
const dopplerYaml = templateFiles["doppler-yaml.template"];
const playwrightConfig = templateFiles["playwright-config.template"];
const playwrightE2eSmoke = templateFiles["playwright-e2e-smoke.template"];
const playwrightE2eFixtures = templateFiles["playwright-e2e-fixtures.template"];
const lighthouseCiConfig = templateFiles["lighthouse-ci-config.template"];
const circleCiConfig = templateFiles["circleci-config.template"];
const buildkitePipeline = templateFiles["buildkite-pipeline.template"];
const buildkiteReadme = templateFiles["buildkite-readme.template"];
const githubReleaseNotes = templateFiles["github-release-notes.template"];
const githubReleaseReadme = templateFiles["github-release-readme.template"];
const githubReleaseArtifacts =
  templateFiles["github-release-artifacts.template"];
const githubReleaseSmokeLaunch =
  templateFiles["github-release-smoke-launch.template"];
const githubReleaseBuildPayload =
  templateFiles["scripts-build-payload.sh.template"];
const dockerfileTemplate = templateFiles["dockerfile.template"];
const dockerfileShellTemplate = templateFiles["dockerfile-shell.template"];
const dockerignoreTemplate = templateFiles["dockerignore.template"];
const dockerComposeTemplate = templateFiles["docker-compose.template"];
const deployReadmeTemplate = templateFiles["deploy-readme.template"];
const deployReadmeBatchTemplate = templateFiles["deploy-readme-batch.template"];
const homepageServicesTemplate = templateFiles["homepage-services.template"];
const envExampleTemplate = templateFiles["env-example.template"];
const sonarProjectProperties = templateFiles[".sonarcloud.properties.template"];
const mcpConfigJson = templateFiles["mcp-config-json.template"];
const mcpSseProxyJs = templateFiles["mcp-sse-proxy-js.template"];
const mcpStreamableHttpProxyJs =
  templateFiles["mcp-streamable-http-proxy-js.template"];
const packageJsonTemplate = templateFiles["package-json.template"];
const wranglerJsonc = templateFiles["wrangler.jsonc.template"];
const wranglerTemplateJsonc = templateFiles["wrangler.template.jsonc.template"];
const scriptsFetchLaunchSh = templateFiles["scripts-fetch-launch.sh.template"];
const fetchLaunchReadme = templateFiles["fetch-launch-readme.template"];
const scriptsCloudLoginSh = templateFiles["scripts-cloud-login.sh.template"];
const scriptsRunWranglerDevelopmentSh =
  templateFiles["scripts-run-wrangler-dev-sh.template"];
const scriptsSetupWranglerConfigSh =
  templateFiles["scripts-setup-wrangler-config.sh.template"];
const scriptsSyncDopplerSecretsSh =
  templateFiles["scripts-sync-doppler-secrets-sh.template"];
const scriptsAgentDevSh = templateFiles["scripts-agent-dev.sh.template"];
const scriptsDeployGateSh = templateFiles["scripts-deploy-gate.sh.template"];
const scriptInstallGitleaksSh =
  templateFiles["scripts-install-gitleaks.sh.template"];
const scriptsSetupGitHooksSh =
  templateFiles["scripts-setup-git-hooks.sh.template"];
const githooksPreCommit = templateFiles["githooks-pre-commit.template"];
const gitleaksToml = templateFiles["gitleaks-toml.template"];
const gitleaksIgnore = templateFiles["gitleaksignore.template"];
const eslintConfigJs = templateFiles["eslint-config-js.template"];
const gitignoreTemplate = templateFiles["gitignore.template"];
const dependabotConfig = templateFiles["dependabot.yml.template"];
const dependabotAutoMerge = templateFiles["dependabot-auto-merge.yml.template"];
const vscodeTasksJson = templateFiles["vscode-tasks-json.template"];
const vscodeSettingsJson = templateFiles["vscode-settings-json.template"];
const cloudflareWorkerIndexJs =
  templateFiles["cloudflare-worker-index-js.template"];
const svelteAppHtml = templateFiles["svelte-app-html.template"];
const svelteFaviconSvg = templateFiles["svelte-favicon-svg.template"];
const sveltePageSvelte = templateFiles["svelte-page-svelte.template"];
const svelteConfigJs = templateFiles["svelte-config-js.template"];
const svelteViteConfigJs = templateFiles["svelte-vite-config-js.template"];
const svelteIndexHtml = templateFiles["svelte-index-html.template"];
const svelteMainJs = templateFiles["svelte-main-js.template"];
const svelteAppSvelte = templateFiles["svelte-app-svelte.template"];
const svelteFrontendConfigJs =
  templateFiles["svelte-frontend-config-js.template"];
const svelteFrontendViteConfigJs =
  templateFiles["svelte-frontend-vite-config-js.template"];
const sveltePackageJson = templateFiles["svelte-package-json.template"];
const uiCheckMjs = templateFiles["ui-check-mjs.template"];
const docsifyIndex = templateFiles["docsify-index.template"];
const docsifyReadme = templateFiles["docsify-readme.template"];
const devcontainerServeDocumentsCjs =
  templateFiles["devcontainer-serve-docs-cjs.template"];
const scriptsFindBoardSh = templateFiles["scripts-find-board-sh.template"];
const devcontainerPostCreateMicropythonSh =
  templateFiles["devcontainer-post-create-micropython-sh.template"];
const pydanticAgentMainPy = templateFiles["pydantic-agent-main-py.template"];
const pydanticAgentModelPy = templateFiles["pydantic-agent-model-py.template"];
const pydanticAgentContractPy =
  templateFiles["pydantic-agent-contract-py.template"];
const pydanticAgentCardPy = templateFiles["pydantic-agent-card-py.template"];
const pydanticAgentRegisterPy =
  templateFiles["pydantic-agent-register-py.template"];
const pydanticAgentHeadersPy =
  templateFiles["pydantic-agent-headers-py.template"];
const pydanticAgentInstructionsMd =
  templateFiles["pydantic-agent-instructions-md.template"];
const pydanticAgentEnvExample =
  templateFiles["pydantic-agent-env-example.template"];
const pydanticAgentReadme = templateFiles["pydantic-agent-readme.template"];
const pydanticAgentTestsPy = templateFiles["pydantic-agent-tests-py.template"];
const pydanticAgentRoostPy = templateFiles["pydantic-agent-roost-py.template"];
const pydanticAgentRoostTestsPy =
  templateFiles["pydantic-agent-roost-tests-py.template"];
const pydanticAgentProbePy = templateFiles["pydantic-agent-probe-py.template"];
const pydanticAgentProbeTestsPy =
  templateFiles["pydantic-agent-probe-tests-py.template"];
const pydanticAgentHistoryPy =
  templateFiles["pydantic-agent-history-py.template"];
const pydanticAgentHistoryTestsPy =
  templateFiles["pydantic-agent-history-tests-py.template"];
const pydanticAgentTestsConftestPy =
  templateFiles["pydantic-agent-tests-conftest-py.template"];

// webapp/src/lib/utils/file-generator.js

import { capabilities } from "../catalog/index.js";
import {
  getCapabilityTemplateData,
  applyDefaults,
  resolveProjectLanguage,
  cargoPackageName,
  primaryDevcontainerCapabilityId,
  devcontainerUser,
  CONTAINER_VENV_DIR_NAME,
  containerVenvBinPath,
  resolveDopplerTarget,
  toPythonPackageName,
  toDistributionName,
  getGooseMcpConfig,
  assertNoGooseEnvVarReferences,
  isMicropython,
  ruffCheckCommand,
  resolveMicropythonChip,
  resolveSvelteDirectory,
  resolveSvelteOutputDirectory,
  hasFrontend,
  frontendCapabilityId,
  capabilityProvides,
  canonicalCapabilityOrder,
  servingHarnessSpec,
  resolveDeclaredHealthPath,
  resolveAgentListenPort,
} from "./capability-template-utils.js";
import {
  validateAgentPorts,
  validateDockerNetworks,
  validateDockerRuntimeFiles,
  validateDockerUser,
  validateShellLanguage,
  validateFetchLaunch,
  validatePrimaryLanguage,
  validatePydanticAgent,
  validateReleaseTargets,
  validateRequiredAny,
} from "./project-validation.js";

/**
 * The directory prefix (`web/`) that Svelte-owned files are emitted under, or
 * `""` when the app owns the repository root (the node-primary case). Derived
 * from {@link resolveSvelteDirectory} so the scaffold path, the Dockerfile copy
 * and the CI build all agree on one location.
 * @param {Object} context - Generation context
 * @returns {string} A trailing-slash prefix, or ""
 */
function sveltePrefix(context) {
  const directory = resolveSvelteDirectory(context);
  return directory ? `${directory}/` : "";
}

export const TAILSCALE_LOGIN_SCRIPT = (projectName) => `# Tailscale login
if command -v tailscale &> /dev/null; then
  if ! pgrep -x tailscaled > /dev/null; then
    echo "INFO: Starting Tailscale daemon..."
    sudo tailscaled --state=/var/lib/tailscale/tailscaled.state > /dev/null 2>&1 &
    sleep 2
  fi
  if ! sudo tailscale status &> /dev/null; then
    echo "INFO: Logging into Tailscale..."
    # Mint a short-lived tagged+ephemeral key with the tailnet OAuth client
    # (TS_OAUTH_CLIENT_ID / TS_OAUTH_CLIENT_SECRET live in Doppler common/dev),
    # so devcontainers join as tag:dev with key expiry already off.
    TS_OAUTH_CLIENT_ID="\${TS_OAUTH_CLIENT_ID:-$(doppler secrets get TS_OAUTH_CLIENT_ID --plain -p common -c dev 2>/dev/null || true)}"
    TS_OAUTH_CLIENT_SECRET="\${TS_OAUTH_CLIENT_SECRET:-$(doppler secrets get TS_OAUTH_CLIENT_SECRET --plain -p common -c dev 2>/dev/null || true)}"
    TS_AUTHKEY=""
    if [ -n "$TS_OAUTH_CLIENT_ID" ] && [ -n "$TS_OAUTH_CLIENT_SECRET" ]; then
      # OAuth clients cannot use basic auth on the REST API (404); exchange the
      # id/secret for a short-lived bearer token first (form-encoded).
      TS_TOKEN=$(curl -sS -m 20 -X POST https://api.tailscale.com/api/v2/oauth/token \\
        -d "client_id=$TS_OAUTH_CLIENT_ID" \\
        -d "client_secret=$TS_OAUTH_CLIENT_SECRET" \\
        -d "grant_type=client_credentials" \\
        | python3 -c 'import sys,json;print(json.load(sys.stdin).get("access_token",""))' 2>/dev/null || true)
      if [ -n "$TS_TOKEN" ]; then
        TS_AUTHKEY=$(curl -sS -m 20 -X POST https://api.tailscale.com/api/v2/tailnet/-/keys \\
          -H "Authorization: Bearer $TS_TOKEN" -H 'Content-Type: application/json' \\
          -d '{"capabilities":{"devices":{"create":{"reusable":false,"ephemeral":true,"preauthorized":true,"tags":["tag:dev"]}}}}' \\
          | python3 -c 'import sys,json;print(json.load(sys.stdin).get("key",""))' 2>/dev/null || true)
      fi
    fi
    if [ -n "$TS_AUTHKEY" ]; then
      echo "INFO: tailscale login with OAuth-minted key (tag:dev, ephemeral)"
      sudo tailscale up --hostname=${projectName} --auth-key="$TS_AUTHKEY"
    else
      echo "WARN: no OAuth key (TS_OAUTH_CLIENT_* in Doppler common/dev) - interactive login"
      sudo tailscale up --hostname=${projectName}
    fi
  else
    echo "✅ Already logged in to Tailscale."
  fi
fi`;

// 2.2: health endpoint emitted for docker-container SvelteKit projects.
// Returns 200 {"status":"ok"} (a JSON object, which Homepage's customapi widget
// requires - and whose `status` field the generated widget mapping reads) so the
// container HEALTHCHECK and Homepage widget work without any additional tooling.
export const HEALTH_ROUTE_SOURCE = `// Health check endpoint used by the container HEALTHCHECK and Homepage widget.
// The body is JSON, not a bare "ok": Homepage's \`customapi\` widget parses it
// as JSON, so a plain-text reply makes the dashboard tile error.
export function GET() {
  return new Response(JSON.stringify({ status: "ok" }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}
`;

export const AGY_DEV_ALIAS = `# A robust function to run Antigravity with Doppler, ensuring no stale SonarQube containers exist.
# Secrets are loaded from the 'common' project first, then the current project's secrets layer on
# top (project-specific secrets take precedence over common ones).
agy-dev() {
  # Only check for Docker containers if Docker is installed
  if command -v docker &> /dev/null; then
    # Define the name of the container to check for
    local container_name="sonarqube-mcp-server"

    # Find the container ID using Docker's filter. The -q flag means "quiet" (ID only).
    local container_id=$(docker ps -a -q --filter "name=\${container_name}")

    # Check if the container_id variable is not empty
    if [ -n "$container_id" ]; then
      echo "Found stale container '\${container_name}' ($container_id). Removing it..."
      # Force remove the container. The -f flag stops it if it's running.
      docker rm -f "$container_id"
    fi
  fi

  echo "Starting Antigravity with Doppler (common + {{dopplerProject}})..."
  # Load common secrets first, then layer project-specific secrets on top.
  # --forward-signals ensures SIGINT/SIGTERM are correctly passed through to agy.
  doppler run --project common --config dev -- doppler run --forward-signals --project {{dopplerProject}} --config dev -- agy "$@"
}`;

export const GIT_SAFE_DIR_SCRIPT = `
echo "INFO: Configuring git safe directory..."
git config --global --add safe.directory /workspaces/{{projectName}}`;

export const GIT_GITHUB_AUTH_SETUP_SCRIPT = `
echo "INFO: Configuring GitHub auth over SSH (no PAT)..."
# genproj-ssh-auth: the host's ~/.ssh is bind-mounted at $HOME/.ssh-host — NOT at
# $HOME/.ssh — so the container's own ~/.ssh stays container-owned and plain
# ssh, git, scp and VS Code all work with no -i and no core.sshCommand.
# Host files keep the host uid (macOS 501), which OpenSSH running as the
# container uid refuses, so we copy them in with container ownership. We never
# mutate the mount. Idempotent: a re-run re-syncs and never duplicates or
# clobbers the existing rewrite. Preferred: a forwarded SSH agent needs no keys
# on disk at all.

HOST_SSH="$HOME/.ssh-host"
KEY_COPIED=""
if [ -n "\${SSH_AUTH_SOCK:-}" ] && command -v ssh-add &> /dev/null && ssh-add -l >/dev/null 2>&1; then
    echo "INFO: GitHub auth via forwarded SSH agent (\${SSH_AUTH_SOCK}) — no keys copied."
else
    mkdir -p "$HOME/.ssh" && chmod 700 "$HOME/.ssh"
    for KEY in "$HOST_SSH"/id_*; do
        [ -f "$KEY" ] || continue
        BASE="$(basename "$KEY")"
        cp -f "$KEY" "$HOME/.ssh/$BASE"
        case "$BASE" in
            *.pub) chmod 644 "$HOME/.ssh/$BASE" ;;
            *)     chmod 600 "$HOME/.ssh/$BASE"; KEY_COPIED="$KEY_COPIED $BASE" ;;
        esac
    done
    if [ -f "$HOST_SSH/known_hosts" ]; then
        cp -f "$HOST_SSH/known_hosts" "$HOME/.ssh/known_hosts"
        chmod 644 "$HOME/.ssh/known_hosts"
    fi
    if [ -n "$KEY_COPIED" ]; then
        echo "INFO: Copied host SSH keys into $HOME/.ssh:$KEY_COPIED"
    else
        echo "WARN: No host SSH keys found at $HOST_SSH."
    fi
fi

# Older setups pointed git at a copied key via core.sshCommand; the keys now
# live in ~/.ssh, where ssh finds them by default. Drop the stale override.
if git config --global --get core.sshCommand >/dev/null 2>&1; then
    git config --global --unset core.sshCommand
    echo "INFO: Removed legacy core.sshCommand (keys now live in ~/.ssh)."
fi

# --- 3. Idempotent SSH insteadOf rewrite for github.com ---------------------
if git config --global --get-regexp '^url\\.git@github\\.com:.*\\.insteadof' >/dev/null 2>&1; then
    echo "INFO: GitHub SSH rewrite already configured; leaving in place."
elif ssh -o BatchMode=yes -o StrictHostKeyChecking=accept-new -o ConnectTimeout=8 -T git@github.com 2>&1 | grep -qi "successfully authenticated"; then
    git config --global url."git@github.com:".insteadOf "https://github.com/"
    echo "INFO: GitHub remotes now use SSH (git@github.com:)."
else
    echo "WARN: No working SSH key/agent found for github.com."
    echo "      Add an SSH public key at https://github.com/settings/keys,"
    echo "      load it on the host (ssh-add --apple-use-keychain), and"
    echo "      rebuild/re-run this setup. HTTPS push/pull will use the"
    echo "      default credential helper until then."
fi
`;

export const GOOSE_ALIAS = `# A robust function to run goose with Doppler, ensuring all secrets are available.
# Secrets are loaded from the 'common' project first, then the 'goose' project's secrets layer on
# top (project-specific secrets take precedence over common ones).
# Overrides the bare \`goose\` binary (which can't work standalone: it needs Doppler secrets).
goose() {
  echo "Starting goose with Doppler (common + goose)..."
  # Doppler auth pre-flight: fail with actionable guidance instead of the cryptic
  # "Doppler Error: you must provide a token" that 'doppler run' emits when the
  # container has no Doppler auth (fresh devcontainer / codespace).
  if ! command -v doppler &> /dev/null; then
    echo "❌ Doppler CLI not found - goose needs Doppler secrets to start."
    echo "   Finish the devcontainer post-create setup (it installs the CLI), then try again."
    return 127
  fi
  if ! doppler whoami &> /dev/null 2>&1; then
    echo "❌ Not authenticated with Doppler - goose needs Doppler secrets to start."
    echo "   Run: bash scripts/cloud_login.sh   (interactive browser login)"
    echo "   Or set a service token:  export DOPPLER_TOKEN=dp.st.<token>"
    return 1
  fi
  # Load common secrets first, then layer goose project secrets on top.
  # Uses 'prd' config for the goose project to pick up LITELLM endpoint env vars.
  # --forward-signals ensures SIGINT/SIGTERM are correctly passed through to goose.
  # Routes through _wt_ensure so goose runs in this shell's feature worktree.
  _wt_ensure doppler run --project common --config dev -- doppler run --forward-signals --project goose --config prd -- goose "$@"
}`;

/**
 * Doppler setup block for .devcontainer/post-create-setup.sh
 *
 * - ensures ~/.doppler perms and the CLI is on PATH (round-5 fallback install)
 * - genproj-doppler-context-pin (memo Gi8CN7XqpH6CxFAc2YUJsK): Doppler's
 *   precedence is env > doppler.yaml > ~/.doppler. Ambient
 *   DOPPLER_PROJECT/DOPPLER_CONFIG/DOPPLER_ENVIRONMENT from the session that
 *   launches the devcontainer (e.g. an agent runtime) leak in and silently
 *   redirect every `doppler` command at the wrong project. Pin this repo's
 *   doppler.yaml context in ~/.bashrc + ~/.zshrc so EVERY shell — including
 *   agent-spawned ones that never re-run post-create — resolves the right
 *   project. Must run AFTER the repo .zshrc copy in the template, otherwise
 *   the cp clobbers the appended block.
 * - verifies the resolved project loudly at setup time (never silent).
 */
export function generateDopplerSetupScript(context = {}) {
  // Doppler scaling memo (memos/doppler-scaling): repos default to the
  // shared `common` project (no new project created); projectStrategy: 'new'
  // opts into a dedicated per-app project. The context pin must match the
  // repo's doppler.yaml, so it follows the resolved target.
  const { project: projectName, config } = resolveDopplerTarget(context);

  const rcBlock = `# genproj-doppler-context-pin: this repo's doppler.yaml context wins over ambient env
export DOPPLER_PROJECT=${projectName}
export DOPPLER_CONFIG=${config}
unset DOPPLER_ENVIRONMENT 2>/dev/null || true
`;

  return `echo "INFO: Ensuring doppler directory permissions..."
mkdir -p "$USER_HOME_DIR/.doppler"
sudo chown -R "$CURRENT_USER:$CURRENT_USER" "$USER_HOME_DIR/.doppler"
# Round-5 (memo genproj-fixes-round5): guarantee the CLI is on PATH. The
# Dockerfile installs it for fresh projects, but a regenerated project whose
# Dockerfile was preserved (round-3 idempotent overwrite) needs the fallback.
# (A devcontainer feature was tried first but ghcr.io/devcontainers-contrib
# features are no longer reliably pullable — 'denied'.)
if ! command -v doppler &> /dev/null; then
    echo "INFO: Installing Doppler CLI (fallback)..."
    (curl -Ls --tlsv1.2 --proto "=https" --retry 3 https://cli.doppler.com/install.sh || wget -t 3 -qO- https://cli.doppler.com/install.sh) | sudo sh
fi
# genproj-doppler-context-pin (memo Gi8CN7XqpH6CxFAc2YUJsK): ambient
# DOPPLER_PROJECT/DOPPLER_CONFIG/DOPPLER_ENVIRONMENT from the launching session
# override doppler.yaml (env > yaml) and silently point every 'doppler' command
# at the wrong project. Pin the repo context in ~/.bashrc + ~/.zshrc so new
# shells (including agent-spawned ones) inherit it. The marker keeps the
# append idempotent across post-create re-runs.
DOPPLER_RC_MARKER='# genproj-doppler-context-pin'
if ! grep -qF "$DOPPLER_RC_MARKER" "$HOME/.bashrc" 2>/dev/null; then
    cat >> "$HOME/.bashrc" <<'EOF'
${rcBlock}
EOF
    echo "INFO: Pinned doppler context (${projectName}/${config}) in ~/.bashrc"
fi
if ! grep -qF "$DOPPLER_RC_MARKER" "$HOME/.zshrc" 2>/dev/null; then
    cat >> "$HOME/.zshrc" <<'EOF'
${rcBlock}
EOF
    echo "INFO: Pinned doppler context (${projectName}/${config}) in ~/.zshrc"
fi
# Apply to this shell too, then verify resolution is never silently wrong.
export DOPPLER_PROJECT=${projectName}
export DOPPLER_CONFIG=${config}
unset DOPPLER_ENVIRONMENT 2>/dev/null || true
if command -v doppler &> /dev/null && doppler whoami &> /dev/null 2>&1; then
    RESOLVED_PROJECT="$(doppler run -- printenv DOPPLER_PROJECT 2>/dev/null | tail -n 1)"
    if [ -n "$RESOLVED_PROJECT" ] && [ "$RESOLVED_PROJECT" != "${projectName}" ]; then
        echo "WARNING: 'doppler run' resolves project '$RESOLVED_PROJECT', but doppler.yaml"
        echo "         declares '${projectName}'. An ambient DOPPLER_* export is overriding"
        echo "         the repo context. Run: unset DOPPLER_PROJECT DOPPLER_CONFIG DOPPLER_ENVIRONMENT"
        echo "         then 'doppler setup --no-interactive --project ${projectName} --config ${config}'."
    elif [ -z "$RESOLVED_PROJECT" ]; then
        echo "WARNING: could not resolve the doppler project via 'doppler run'. If"
        echo "         'doppler projects get ${projectName}' 404s, create it and run"
        echo "         'doppler setup --no-interactive --project ${projectName} --config ${config}'."
    else
        echo "INFO: doppler context verified: ${projectName}/${config}"
    fi
fi
`;
}

/**
 * Generates the goose setup script for post-create-setup.sh.
 *
 * Migration (memo goose-mcp-groups-migration §2/§4/§5 + handoff-goose-devcontainer-genproj):
 * generated devcontainers NO LONGER bind-mount the host ~/.config/goose (see
 * getDevcontainerJsonExtras). Instead genproj WRITES an **extensions-only**
 * `$HOME/.config/goose/config.yaml` when none exists: a single auth-off
 * `mcphub-dev` streamable_http extension (MCPHub `dev` group) plus only the
 * genuinely-local/remote non-hub exceptions (xcode-native, svelte). No
 * `provider:` block is emitted — the provider resolves from the Doppler env at
 * runtime (GOOSE_ALIAS runs goose under `doppler run`). Recipes are still
 * bootstrapped (recipes/ dir is additive).
 *
 * An existing config.yaml is MERGED into, never replaced: each managed
 * extension that is missing is inserted under the existing top-level
 * `extensions:` key, and the user's own entries and top-level settings are
 * left byte-for-byte alone. A config that exists *without* an `extensions:`
 * section — exactly what goose writes for itself
 * (`GOOSE_TELEMETRY_ENABLED: true`) the first time it runs — gets the managed
 * section added, so the project's extensions are installed even when goose
 * beat this script to the file. The only case genproj refuses to touch is an
 * `extensions:` section laid out with an indent other than 2 spaces (or an
 * inline `extensions: {...}`), where inserting a 2-space block would produce
 * invalid YAML: there it prints the block for the user to merge by hand.
 * See the comment on the write for why the merge (rather than write-if-absent)
 * is not hypothetical.
 *
 * @returns {string} The setup script content
 */
export function generateGooseSetupScript(context = {}) {
  const gooseMcp = getGooseMcpConfig(context);
  const fragments = [
    { key: "mcphub-dev", block: gooseMcp.mcphubDevGooseConfig },
    // sonarqube is kept as an exception (doppler-wrapped stdio): the MCPHub
    // `dev` group does NOT carry sonarqube, so a sonarcloud project must still
    // get its own extension or the tool would be silently lost.
    { key: "sonarqube", block: gooseMcp.sonarQubeGooseConfig },
    { key: "xcode-native", block: gooseMcp.xcodeNativeGooseConfig },
    { key: "svelte", block: gooseMcp.svelteGooseConfig },
  ].filter((f) => f.block);

  // Regression guard (genproj-goose-env-refs): goose does not expand
  // ${VAR}/$VAR in stdio extension env maps — the literal text would be used
  // as the token (→ MCP 401). Fail generation loudly rather than shipping a
  // broken config. Only the YAML blocks are scanned; the shell scaffolding
  // below legitimately uses $HOME/${key} etc.
  for (const f of fragments) {
    assertNoGooseEnvVarReferences(f.block, f.key);
  }

  // Full extensions-only config body (indented under top-level `extensions:`).
  // mcphub-dev is the default project toolset; exceptions keep their own key.
  const extensionBody = fragments
    .map((f) => f.block)
    .join("\n")
    .replace(/^\n/, "");
  const configYaml = `extensions:
${extensionBody}\n`;

  // The heredocs are quoted (`'GOOSECFGEOF'`) so nothing is shell-expanded; the
  // whole config is produced here in JS so the YAML is flush-left and byte-exact.
  // Provider intentionally omitted (Doppler env).
  //
  // This is NOT "write-if-absent" any more. goose creates a default
  // `~/.config/goose/config.yaml` (telemetry only) the first time it runs, and
  // in a generated container that can happen before this script reaches here:
  // post-create is long, the container is usable the moment it is up, and a
  // person running `goose` in a terminal while it finishes wins the race. The
  // old `if [ -f "$CONFIG" ]; then keep` then skipped the project config
  // forever — measured on a2a-goose, 2026-09-20: `goose` ran at 02:08:07, the
  // 30-byte telemetry config was born at 02:08:16, this block ran after the
  // git-auth step (~02:08:30) and found it, so the container had no
  // `mcphub-dev` and no way to get one. So, in order:
  //   - absent                         -> write the whole extensions-only config;
  //   - exists, every managed key there-> already ours, leave it (idempotent);
  //   - exists, no `extensions:`       -> goose's own default; append the section;
  //   - exists with `extensions:`      -> MERGE: insert only the missing keys
  //                                       directly under it, byte-for-byte
  //                                       preserving the user's own entries;
  //   - `extensions:` odd (inline, or an indent other than 2 spaces) -> print
  //                                       the block; do not risk invalid YAML.
  // Inserting into a section is safe because every managed fragment is a
  // self-contained `  <key>:\n    ...` chunk with no keys in common with a
  // normal config; nothing existing is ever rewritten or removed.
  const managedKeys = fragments.map((f) => f.key).join(" ");
  const gooseConfigWrite = `
CONFIG="$HOME/.config/goose/config.yaml"
mkdir -p "$HOME/.config/goose"

# The managed fragments, written once into a scratch file. The merge below
# picks the subset the config is missing. A fragment starts at '  <key>:' —
# exactly two spaces, the child indent under a top-level \`extensions:\`.
MANAGED_BODY="$(mktemp)"
cat > "$MANAGED_BODY" <<'GOOSECFGBODYEOF'
${extensionBody}
GOOSECFGBODYEOF

if [ ! -f "$CONFIG" ]; then
    echo "INFO: No goose config found - writing project goose config (extensions only; provider resolves from Doppler env at runtime)."
    cat > "$CONFIG" <<'GOOSECFGEOF'
${configYaml}GOOSECFGEOF
    echo "INFO: Wrote project goose config (MCPHub dev group + local/remote exceptions)."
else
    MISSING=""
    for KEY in ${managedKeys}; do
        grep -q "^[[:space:]]*$KEY:" "$CONFIG" || MISSING="$MISSING $KEY"
    done

    MISSING_BODY="$(mktemp)"
    awk -v missing=" $MISSING " '
        /^  [A-Za-z0-9_-]+:[[:space:]]*$/ {
            k = $0
            sub(/^ +/, "", k)
            sub(/:.*/, "", k)
            keep = (index(missing, " " k " ") > 0)
        }
        keep { print }
    ' "$MANAGED_BODY" > "$MISSING_BODY"

    if [ -z "$MISSING" ] || [ ! -s "$MISSING_BODY" ]; then
        echo "INFO: Project goose extensions already present in $CONFIG - leaving it untouched."
    elif grep -q '^extensions:' "$CONFIG" && ! grep -q '^extensions:[[:space:]]*$' "$CONFIG"; then
        echo "WARN: $CONFIG declares 'extensions:' inline; genproj will not merge into that form."
        echo "WARN: add the entry below by hand:"
        sed 's/^/WARN:   /' "$MISSING_BODY"
    elif ! grep -q '^extensions:[[:space:]]*$' "$CONFIG"; then
        echo "INFO: $CONFIG exists without an extensions section (goose's own default) - adding the project extensions."
        # Nothing to merge with, so a fresh section is safe and idempotent:
        # the next run finds every managed key already present and stops here.
        printf '\\n' >> "$CONFIG"
        {
            printf 'extensions:\\n'
            cat "$MISSING_BODY"
        } >> "$CONFIG"
        echo "INFO: Added project goose extensions to $CONFIG."
    else
        # Merge under the existing top-level extensions: key. The indentation
        # of its first child tells us whether a 2-space block can be spliced in.
        # No child (empty/EOF) or 0 spaces (null section) are fine — our block
        # becomes the section's content; 4+ spaces would need re-indenting, so
        # that (and only that) is left to the user.
        CHILD_INDENT="$(awk '
            /^extensions:[[:space:]]*$/ { found = 1; next }
            found && (/^[[:space:]]*$/ || /^[[:space:]]*#/) { next }
            found { match($0, /^ */); print RLENGTH; exit }
        ' "$CONFIG")"
        if [ -n "$CHILD_INDENT" ] && [ "$CHILD_INDENT" != "2" ]; then
            echo "WARN: $CONFIG has an extensions: section indented by $CHILD_INDENT spaces (not 2)."
            echo "WARN: add the entry below by hand so the YAML stays valid:"
            sed 's/^/WARN:   /' "$MISSING_BODY"
        else
            MERGED="$(mktemp)"
            awk -v body="$MISSING_BODY" '
                /^extensions:[[:space:]]*$/ && !done {
                    print
                    while ((getline line < body) > 0) print line
                    close(body)
                    done = 1
                    next
                }
                { print }
            ' "$CONFIG" > "$MERGED"
            cat "$MERGED" > "$CONFIG"
            rm -f "$MERGED"
            echo "INFO: Merged project goose extensions into the existing extensions: section of $CONFIG (added:$MISSING)."
        fi
    fi
    rm -f "$MISSING_BODY"
fi
rm -f "$MANAGED_BODY"
`;

  return `
echo "INFO: Setting up goose configuration and MCP servers..."
${gooseConfigWrite}
echo "INFO: Ensuring goose recipes are available (spec-first development process)..."
RECIPES_DIR="$HOME/.config/goose/recipes"
if [ -d "$RECIPES_DIR/.git" ]; then
    (cd "$RECIPES_DIR" && git pull --ff-only --quiet) \
        || echo "WARN: Could not update goose-recipes (offline or conflict); keeping existing copy."
else
    mkdir -p "$HOME/.config/goose"
    git clone --quiet https://github.com/nickbrett1/goose-recipes.git "$RECIPES_DIR" \
        || echo "WARN: Could not clone goose-recipes; recipes will be unavailable."
fi

echo "INFO: goose configuration complete."
`;
}

export const AGY_SETUP_SCRIPT = String.raw`
echo "INFO: Installing Antigravity CLI and Specify CLI..."
# Node NEVER comes from apt here, even as a last resort. Debian's nodejs ships
# its own corepack at /usr/share/nodejs/corepack; once that is on PATH, the
# devcontainers "node" feature's "corepack enable" resolves *that* copy instead
# of the nvm-bundled one and dies with
#   EACCES: permission denied, symlink '../share/nodejs/corepack/dist/pnpm.js' -> '/usr/bin/pnpm'
# which fails the image build. If npm is missing, the devcontainer is simply not
# getting the Specify CLI - say so and carry on instead of poisoning the image.
if ! command -v npm &> /dev/null; then
    echo "WARN: npm not found; skipping the Specify CLI install. Add Node through the devcontainer 'node' feature instead of apt - Debian's nodejs ships an old corepack that breaks the node feature install." >&2
else
    sudo npm install -g @specifyapp/cli
fi
curl -fsSL https://antigravity.google/cli/install.sh | bash
echo "INFO: Antigravity CLI and Specify CLI installation complete."

echo "INFO: Initializing Antigravity CLI global settings..."
mkdir -p "$USER_HOME_DIR/.agy"
printf '{\n  "selectedAuthType": "oauth-personal",\n  "general": {\n    "sessionRetention": {\n      "enabled": true,\n      "maxAge": "30d",\n      "warningAcknowledged": true\n    }\n  },\n  "ide": {\n    "hasSeenNudge": true,\n    "enabled": true\n  }\n}\n' > "$USER_HOME_DIR/.agy/settings.json"
sudo chown -R "$CURRENT_USER:$CURRENT_USER" "$USER_HOME_DIR/.agy"`;

export const PYTHON_SETUP_SCRIPT = `
# Setup python virtual environment and install dependencies.
#
# The venv lives under the container user's $HOME (${CONTAINER_VENV_DIR_NAME}),
# NOT under the workspace. The workspace is bind-mounted to the developer's
# host, so a venv created there would be shared with the host: 'pip install -e'
# rewrites the venv's __editable__.*.pth / direct_url.json to the container
# path and can repoint the venv's own python, silently breaking a host service
# that runs the same interpreter (EX_CONFIG (78) after a container build). $HOME is
# not bind-mounted, so host and container venvs can never collide.
#
# postCreate runs with the workspace as CWD, but cd explicitly so the editable
# install (which needs pyproject.toml/requirements.txt) also works when invoked
# from elsewhere (e.g. a manual re-run after the container restarted in $HOME).
VENV_DIR="$HOME/${CONTAINER_VENV_DIR_NAME}"
cd "/workspaces/{{projectName}}" 2>/dev/null || true

if [ ! -d "$VENV_DIR" ]; then
    echo "INFO: Creating Python virtual environment ($VENV_DIR)..."
    python3 -m venv "$VENV_DIR"
fi

if [ -f "requirements.txt" ]; then
    echo "INFO: Installing dependencies from requirements.txt..."
    "$VENV_DIR/bin/pip" install -r requirements.txt
elif [ -f "pyproject.toml" ]; then
    echo "INFO: Installing dependencies from pyproject.toml (dev extras)..."
    "$VENV_DIR/bin/pip" install -e ".[dev]"
fi

# genproj-python-venv-path: expose the venv bin on PATH for shells that do NOT
# inherit devcontainer.json remoteEnv (VS Code terminals get PATH from
# remoteEnv; ssh / 'bash -lc' / tmux panes started outside VS Code do not).
# The hook resolves $HOME at shell start, matching the venv above. The marker
# comment keeps this idempotent across post-create re-runs.
VENV_RC_MARKER='# genproj-python-venv-path'
if ! grep -qF "$VENV_RC_MARKER" "$HOME/.bashrc" 2>/dev/null; then
    cat >> "$HOME/.bashrc" <<'EOF'
# genproj-python-venv-path: prefer the container venv (outside the shared workspace)
if [ -d "$HOME/${CONTAINER_VENV_DIR_NAME}/bin" ]; then
    export PATH="$HOME/${CONTAINER_VENV_DIR_NAME}/bin:$PATH"
fi
EOF
    echo "INFO: Added venv PATH hook to ~/.bashrc"
fi
if ! grep -qF "$VENV_RC_MARKER" "$HOME/.zshrc" 2>/dev/null; then
    cat >> "$HOME/.zshrc" <<'EOF'
# genproj-python-venv-path: prefer the container venv (outside the shared workspace)
if [ -d "$HOME/${CONTAINER_VENV_DIR_NAME}/bin" ]; then
    export PATH="$HOME/${CONTAINER_VENV_DIR_NAME}/bin:$PATH"
fi
EOF
    echo "INFO: Added venv PATH hook to ~/.zshrc"
fi
`;

export const NODE_SETUP_SCRIPT = `
# Setup node dependencies and expose node_modules/.bin on PATH
# (memo: genproj node devcontainer .venv PATH — same class of bug as python
# .venv). postCreate runs with the workspace as CWD, but cd explicitly so
# this also works when invoked from elsewhere.
cd "/workspaces/{{projectName}}" 2>/dev/null || true

if [ -f "package.json" ]; then
    # genproj-npm-pin: activate the npm pinned in package.json. npm 10 bundled
    # with Node <24 crashes installing vitest-4 projects ('edgesOut'), and
    # packageManager/corepack alone does NOT switch npm (corepack only shims
    # yarn/pnpm) - so install the pinned version globally, mirroring CI.
    PINNED_NPM="$(node -p "try{require('./package.json').packageManager}catch(e){''}" 2>/dev/null || true)"
    if [ -n "$PINNED_NPM" ]; then
        VERSION="\${PINNED_NPM#npm@}"
        CURRENT="$(npm --version 2>/dev/null || echo '')"
        if [ "$VERSION" != "$CURRENT" ]; then
            echo "INFO: Activating pinned \${PINNED_NPM} (image npm: \${CURRENT:-unknown})..."
            (npm install -g "npm@\${VERSION}" 2>/dev/null || sudo npm install -g "npm@\${VERSION}") || echo "WARN: Could not activate pinned npm \${VERSION}; continuing with $(npm --version 2>/dev/null)"
        fi
    fi
    echo "INFO: Installing dependencies with npm install..."
    npm install
fi

# genproj-node-bin-path: expose node_modules/.bin on PATH for shells that do
# NOT inherit devcontainer.json remoteEnv (VS Code terminals get PATH from
# remoteEnv; ssh / 'bash -lc' / tmux panes started outside VS Code do not).
# The marker comment keeps this idempotent across post-create re-runs.
NODE_BIN_MARKER='# genproj-node-bin-path'
if ! grep -qF "$NODE_BIN_MARKER" "$HOME/.bashrc" 2>/dev/null; then
    cat >> "$HOME/.bashrc" <<'EOF'
# genproj-node-bin-path: prefer project node_modules/.bin
if [ -d "/workspaces/{{projectName}}/node_modules/.bin" ]; then
    export PATH="/workspaces/{{projectName}}/node_modules/.bin:$PATH"
fi
EOF
    echo "INFO: Added node_modules/.bin PATH hook to ~/.bashrc"
fi
if ! grep -qF "$NODE_BIN_MARKER" "$HOME/.zshrc" 2>/dev/null; then
    cat >> "$HOME/.zshrc" <<'EOF'
# genproj-node-bin-path: prefer project node_modules/.bin
if [ -d "/workspaces/{{projectName}}/node_modules/.bin" ]; then
    export PATH="/workspaces/{{projectName}}/node_modules/.bin:$PATH"
fi
EOF
    echo "INFO: Added node_modules/.bin PATH hook to ~/.zshrc"
fi
`;

export const DOPPLER_LOGIN_SCRIPT = `
# Doppler login/setup
if command -v doppler &> /dev/null; then
  if doppler whoami &> /dev/null 2>&1; then
    echo "✅ Already logged in to Doppler."
  else
    echo "INFO: Logging into Doppler (browser flow)..."
    echo "      If a browser does not open, copy the URL and auth code printed above into"
    echo "      your browser to complete the login, then return here."
    if doppler login --no-check-version --yes; then
      echo "✅ Doppler login successful."
      if doppler setup --no-interactive --project {{dopplerProject}} --config dev; then
        echo "✅ Doppler project {{dopplerProject}}/dev configured."
      else
        echo "WARN: doppler setup failed for {{dopplerProject}}/dev - the project may not"
        echo "      exist yet. Create it at https://dashboard.doppler.com, then run:"
        echo "      doppler setup --no-interactive --project {{dopplerProject}} --config dev"
      fi
    else
      echo "❌ Doppler login did not complete. Re-run this script (or 'doppler login'),"
      echo "   or authenticate with a service token:  export DOPPLER_TOKEN=dp.st.<token>"
    fi
  fi
else
  echo "⚠️  Doppler CLI not found. Skipping Doppler login - run 'goose' after the"
  echo "    devcontainer post-create setup finishes, or install the CLI manually."
fi`;

export const WRANGLER_LOGIN_SCRIPT = String.raw`
echo
# Cloudflare Wrangler login
# Check if wrangler is installed
if ! command -v wrangler &> /dev/null; then
  echo "Wrangler CLI not found. Installing globally with npm..."
  npm install -g wrangler
fi

# 1. Check if already logged in via Doppler API Token (Highly recommended for multi-container)
if doppler run --project {{dopplerProject}} --config dev -- env | grep -q "CLOUDFLARE_API_TOKEN"; then
  echo "✅ Found CLOUDFLARE_API_TOKEN in Doppler. Using token for authentication."
  # Verify connectivity
  if ! doppler run --project {{dopplerProject}} --config dev -- npx wrangler whoami 2>&1 | grep -q "You are not authenticated"; then
    echo "✅ Successfully authenticated via Doppler token. Skipping interactive login."
    exit 0
  else
    echo "⚠️ CLOUDFLARE_API_TOKEN found in Doppler but 'wrangler whoami' failed. Proceeding to interactive login..."
  fi
fi

# 2. Check if already logged in via OAuth session
if ! npx wrangler whoami 2>&1 | grep -q "You are not authenticated"; then
  echo "✅ Already logged in via OAuth session."
  exit 0
fi

WRANGLER_CALLBACK_PORT=${"${WRANGLER_CALLBACK_PORT:-8976}"}

# 3. Check for port conflicts inside the container
if ss -tuln | grep -q ":8976 "; then
  CONFLICT_PID=$(lsof -t -i:8976)
  echo "❌ Error: the wrangler OAuth callback port is already in use inside this container (PID: $CONFLICT_PID)."
  echo "   If this is a stale 'socat' process, you can kill it with: kill $CONFLICT_PID"
  exit 1
fi

# If we are using a non-standard port, we need to bridge the gap from 8976
if [ "$WRANGLER_CALLBACK_PORT" != "8976" ]; then
  echo "INFO: Using non-standard OAuth callback port. Bridging from the default..."
  socat TCP-LISTEN:8976,fork,reuseaddr TCP:localhost:$WRANGLER_CALLBACK_PORT &
  SOCAT_PID=$!
  trap "kill $SOCAT_PID 2>/dev/null || true" EXIT
fi

# NOTE: do not print the callback host:port here. VS Code's terminal-output port
# scanner matches a host:port literal and forwards it, binding the host side on
# every interface. The port is declared in the devcontainer's forwardPorts
# instead, so it is forwarded (loopback-only) without a terminal literal - see
# README "Port forwarding".
echo "📢 Cloudflare OAuth opens a browser and redirects the login back into this container."
echo "   The callback port is declared in .devcontainer/devcontainer.json (forwardPorts),"
echo "   so VS Code forwards it automatically; no manual Ports-tab entry is needed."
echo

script -q -c "npx wrangler login --browser=false --callback-host=0.0.0.0 --callback-port=${"$WRANGLER_CALLBACK_PORT"} | stdbuf -oL sed 's/0\\.0\\.0\\.0/localhost/g'" /dev/null`;

export const SETUP_WRANGLER_SCRIPT = `
echo
# Setup Wrangler configuration with environment variables
echo "Setting up Wrangler configuration..."
doppler run --project {{dopplerProject}} --config dev -- ./scripts/setup-wrangler-config.sh dev`;

export const DOPPLER_INSTALL_SCRIPT = String.raw`curl -sLf --retry 3 --tlsv1.2 --proto "=https" 'https://packages.doppler.com/public/cli/gpg.DE2A7741A397C129.key' | gpg --dearmor -o /usr/share/keyrings/doppler-archive-keyring.gpg \
    && echo "deb [signed-by=/usr/share/keyrings/doppler-archive-keyring.gpg] https://packages.doppler.com/public/cli/deb/debian any-version main" | tee /etc/apt/sources.list.d/doppler-cli.list`;

// uv + spec-kit travel together. `spec-kit` is a Python program, and uv is the
// only thing that installs it (uv fetches its own CPython 3.11 and keeps it out
// of PATH). Nothing else in the devcontainer consumes uv, so both fragments are
// injected iff `spec-kit` is selected — see `uvInstallation` / `specKitInstallation`.
//
// These are two injection points and cannot be merged into one placeholder:
// uv itself is installed as root on the apt RUN, while `uv tool install` runs
// later as the non-root user inside the goose/tooling RUN.
export const UV_INSTALL_FRAGMENT = ` \\\n    && curl -LsSf https://astral.sh/uv/install.sh | env CARGO_HOME=/usr/local UV_INSTALL_DIR=/usr/local/bin sh`;
export const SPEC_KIT_INSTALL_FRAGMENT = `&& uv tool install --python 3.11 git+https://github.com/github/spec-kit.git \\\n    `;

/**
 * The two Dockerfile injection points owned by `spec-kit`, resolved together.
 *
 * Deliberately a helper: the caller is a large function already at its
 * cognitive-complexity ceiling, and two more ternaries in it trip the rule.
 * Both values are empty when the capability is not selected — uv has no other
 * consumer in the devcontainer.
 */
export function specKitInstallationFragments(capabilities) {
  return capabilities.includes("spec-kit")
    ? {
        uvInstallation: UV_INSTALL_FRAGMENT,
        specKitInstallation: SPEC_KIT_INSTALL_FRAGMENT,
      }
    : { uvInstallation: "", specKitInstallation: "" };
}

/**
 * Whether the generated devcontainer carries goose at all.
 *
 * `doppler` is the predicate rather than `coding-agents`, because the only
 * supported way to run goose in a generated devcontainer is the {@link
 * GOOSE_ALIAS} wrapper, which runs it under `doppler run`: goose takes its
 * provider from the `LITELLM_*` env of the `goose` Doppler project, and a bare
 * binary dies with `error: No provider configured` (spec 012). Every capability
 * that wants goose resolves doppler along with it — `coding-agents` and
 * `container-agent` declare it outright, `xcode-development` inherits it
 * through `coding-agents`, and `circleci` declares it for its MCP tokens — so
 * this one lookup means "goose can actually run here", with no capability list
 * to go stale as the catalog grows.
 *
 * @param {string[]} capabilities Resolved capability IDs.
 * @returns {boolean} True when goose is installed, wrapped and configured.
 */
export function hasGoose(capabilities) {
  return capabilities.includes("doppler");
}

/**
 * The Dockerfile fragment owned by goose: install the release binary as a
 * standalone RUN, injected iff {@link hasGoose}.
 *
 * Deliberately a whole `RUN` rather than a mid-chain fragment: it has no
 * natural successor in the devcontainer RUN (it ended that instruction), and a
 * fragment spliced into a `\`-continued chain cannot be empty without leaving
 * the chain dangling.
 *
 * Do NOT rebuild the download URL from `/releases/latest` alone: a release can
 * be published before (or without) its CLI tarballs - v1.62.0 shipped only
 * `goose-acp-*` assets, so `.../download/v1.62.0/goose-<arch>-unknown-linux-gnu.tar.bz2`
 * 404'd and failed the whole image build. Probe the newest tag, then fall back
 * to the movable `stable` tag, which always points at a release with the CLI.
 */
export const GOOSE_INSTALL_FRAGMENT = `RUN GOOSE_ARCH="$(uname -m | sed 's/arm64/aarch64/')" \\
    && GOOSE_ASSET="goose-\${GOOSE_ARCH}-unknown-linux-gnu.tar.bz2" \\
    && GOOSE_TAG="$(curl -fsSL --retry 3 --retry-all-errors --retry-delay 3 https://api.github.com/repos/aaif-goose/goose/releases/latest | sed -n 's/.*"tag_name": "\\([^"]*\\)".*/\\1/p' || true)" \\
    && if [ -z "$GOOSE_TAG" ]; then echo "WARN: could not resolve latest goose tag; using 'stable'"; fi \\
    && rm -f /tmp/goose.tar.bz2 \\
    && for TAG in \${GOOSE_TAG:-} stable; do echo "Trying goose \${TAG} (\${GOOSE_ARCH})..."; if curl -fsSL --retry 2 --retry-all-errors --retry-delay 2 -o /tmp/goose.tar.bz2 "https://github.com/aaif-goose/goose/releases/download/\${TAG}/\${GOOSE_ASSET}"; then GOOSE_TAG="$TAG"; break; fi; echo "WARN: \${TAG} has no \${GOOSE_ASSET}; trying the next tag"; done \\
    && [ -s /tmp/goose.tar.bz2 ] || { echo "ERROR: no goose release provides \${GOOSE_ASSET}"; exit 1; } \\
    && echo "Installing goose \${GOOSE_TAG} (\${GOOSE_ARCH})..." \\
    && mkdir -p /tmp/goose-extract \\
    && tar -xjf /tmp/goose.tar.bz2 -C /tmp/goose-extract \\
    && install -m 0755 /tmp/goose-extract/goose "$HOME/.local/bin/goose" \\
    && GOOSE_MIN_VERSION=1.53 \\
    && GOOSE_INSTALLED_VERSION="$("$HOME/.local/bin/goose" --version 2>/dev/null | grep -oE '[0-9]+\\.[0-9]+(\\.[0-9]+)?' | head -n1)" \\
    && echo "Installed goose \${GOOSE_INSTALLED_VERSION:-unknown} (minimum \${GOOSE_MIN_VERSION})" \\
    && if [ -z "$GOOSE_INSTALLED_VERSION" ] || [ "$(printf '%s\\n%s\\n' "$GOOSE_MIN_VERSION" "$GOOSE_INSTALLED_VERSION" | sort -V | head -n1)" != "$GOOSE_MIN_VERSION" ]; then echo "ERROR: goose \${GOOSE_INSTALLED_VERSION:-unknown} is older than \${GOOSE_MIN_VERSION}, the first release with in-turn auto-compaction. Auto-compaction needs goose >= \${GOOSE_MIN_VERSION} AND GOOSE_STATE_MACHINE=1; fix the goose source release before building." >&2; exit 1; fi \\
    && "$HOME/.local/bin/goose" --version \\
    && rm -rf /tmp/goose.tar.bz2 /tmp/goose-extract`;

/**
 * The `{{gooseInstall}}` value for the devcontainer Dockerfiles: the goose
 * install RUN when goose is present, an empty line otherwise.
 *
 * A helper rather than an inline ternary because the callers are large
 * functions already at their cognitive-complexity ceilings (same reason
 * {@link specKitInstallationFragments} exists).
 *
 * @param {string[]} capabilities Resolved capability IDs.
 * @returns {string} The Dockerfile fragment, or "".
 */
export function gooseInstallFragment(capabilities) {
  return hasGoose(capabilities) ? GOOSE_INSTALL_FRAGMENT : "";
}

/**
 * The devcontainer.json `containerEnv` entries goose owns, injected iff
 * {@link hasGoose}.
 *
 * `GOOSE_STATE_MACHINE=1` enables goose's state machine, which is what makes
 * goose auto-compact *during* a turn rather than only between turns. Two halves
 * are needed and neither alone is enough: a goose at or above the floor the
 * install fragment enforces ({@link GOOSE_INSTALL_FRAGMENT}, 1.53) and this
 * flag. The flag on an older binary is inert; the new binary without the flag
 * never compacts mid-turn.
 *
 * It lives in `containerEnv` rather than the Dockerfile or `.zshrc` so *every*
 * process in the container sees it — the interactive `goose()` wrapper
 * ({@link GOOSE_ALIAS}) and the a2a-goose agent's own goose child, which
 * `post-start-setup.sh` starts and which inherits the container environment.
 *
 * @param {string[]} capabilities Resolved capability IDs.
 * @returns {Record<string, string>} The env entries, or {} when goose is absent.
 */
export function gooseContainerEnv(capabilities) {
  return hasGoose(capabilities) ? { GOOSE_STATE_MACHINE: "1" } : {};
}

/**
 * Merge {@link gooseContainerEnv} into a parsed devcontainer.json.
 *
 * Shared by the generator ({@link generateAndMergeDevcontainerJson}) and the
 * preview renderer so what the UI shows and what the generator writes cannot
 * drift. Existing `containerEnv` keys are preserved — an operator who pinned
 * `GOOSE_STATE_MACHINE: "0"` keeps it.
 *
 * @param {Object} devcontainerJson Parsed devcontainer.json (mutated in place).
 * @param {string[]} capabilities Resolved capability IDs.
 * @returns {Object} The same object, for chaining.
 */
export function applyGooseContainerEnv(devcontainerJson, capabilities) {
  const gooseEnv = gooseContainerEnv(capabilities);
  if (Object.keys(gooseEnv).length === 0) return devcontainerJson;
  devcontainerJson.containerEnv = {
    ...(devcontainerJson.containerEnv || {}),
    ...gooseEnv,
  };
  return devcontainerJson;
}

/**
 * The `{{gooseUpdate}}` block for `.devcontainer/post-start-setup.sh`, injected
 * iff {@link hasGoose}.
 *
 * Without the capability gate this ran in every devcontainer and printed
 * `WARN: goose not found, skipping update` on every start of a repo that has no
 * goose — a warning about a command the repo never offered.
 */
export const GOOSE_UPDATE_SCRIPT = `
echo "INFO: Checking goose version..."
if command -v goose >/dev/null 2>&1; then
    goose update || echo "WARN: goose update failed, keeping current version"
fi
`;

/**
 * The goose worktree zshrc block (`.devcontainer/.zshrc` tail), appended iff
 * {@link hasGoose}: `goose` runs in this shell's feature worktree, plus the
 * `wt audit` / `wt remove` helpers for the worktrees it creates.
 *
 * It lives in its own template because it is conditionally appended rather
 * than substituted into a placeholder, and it must stay *after* the
 * `{{gooseAlias}}` definition it depends on. With no goose there are no goose
 * sessions, so there is nothing to bind a worktree to.
 *
 * @param {TemplateEngine} templateEngine Initialised engine.
 * @param {string[]} capabilities Resolved capability IDs.
 * @returns {string} The block, or "".
 */
export function gooseWorktreeZshrc(templateEngine, capabilities) {
  return hasGoose(capabilities)
    ? templateEngine.generateFile("devcontainer-zshrc-goose-wt", {})
    : "";
}

/**
 * The `runArgs` grant owned by `micropython`, selected by `deviceAccess`.
 *
 * There is deliberately no pinned-`--device` branch: Docker never expands a
 * glob in `--device` (F8), and a concrete path makes the container refuse to
 * start when the board is absent (T4a). `cgroup-rule` is the bench-verified
 * default (T3/T5); `privileged` is the escape hatch and is broader on every
 * axis. See the capability spec, section 5.
 */
export function micropythonRunArgs(config = {}) {
  switch (config.deviceAccess) {
    case "privileged":
      return ["--privileged"];
    case "cgroup-rule":
    default:
      // 'c *:* rmw' is the only major-agnostic spelling: OrbStack assigns a
      // dynamic major (236 on the bench, NOT the classic 188), and the grammar
      // takes a single integer or '*' -- never a range or list (F10). The
      // cgroup rule alone does not create the node, so the host /dev is bound
      // over the container's.
      return ["--device-cgroup-rule=c *:* rmw", "--volume=/dev:/dev"];
  }
}

/**
 * The Dockerfile fragment owned by `micropython`: add the container user to the
 * `dialout` group, because the forwarded node is root:dialout 0660 (F5).
 * Visibility is not access -- without this every open() is EPERM.
 *
 * A helper rather than an inline ternary so the callers stay under their
 * cognitive-complexity ceilings.
 */
export function micropythonInstallationFragment(capabilities, context) {
  if (!capabilities.includes("micropython")) return "";
  const user = resolveProjectLanguage(context) === "node" ? "node" : "vscode";
  return ` \\\n    && groupadd -f dialout \\\n    && usermod -aG dialout ${user}`;
}

const templateImports = {
  "devcontainer-java-dockerfile": devcontainerJavaDockerfile,
  "devcontainer-java-json": devcontainerJavaJson,
  "devcontainer-node-dockerfile": devcontainerNodeDockerfile,
  "devcontainer-node-json": devcontainerNodeJson,
  "devcontainer-p10k-zsh-full": devcontainerP10kZshFull,
  "devcontainer-p10k-zsh": devcontainerP10kZsh,
  "devcontainer-post-create-setup-sh": devcontainerPostCreateSetupSh,
  "devcontainer-post-start-setup-sh": devcontainerPostStartSetupSh,
  "devcontainer-python-dockerfile": devcontainerPythonDockerfile,
  "devcontainer-python-json": devcontainerPythonJson,
  "devcontainer-rust-dockerfile": devcontainerRustDockerfile,
  "devcontainer-rust-json": devcontainerRustJson,
  "devcontainer-shell-dockerfile": devcontainerShellDockerfile,
  "devcontainer-shell-json": devcontainerShellJson,
  "devcontainer-zshrc-full": devcontainerZshrcFull,
  "devcontainer-zshrc-goose-wt": devcontainerZshrcGooseWt,
  "devcontainer-zshrc": devcontainerZshrc,
  "devcontainer-tmux-conf": devcontainerTmuxConf,
  "playwright-config": playwrightConfig,
  "playwright-e2e-smoke": playwrightE2eSmoke,
  "playwright-e2e-fixtures": playwrightE2eFixtures,
  "lighthouse-ci-config": lighthouseCiConfig,
  "circleci-config": circleCiConfig,
  "buildkite-pipeline": buildkitePipeline,
  "buildkite-readme": buildkiteReadme,
  "github-release-notes": githubReleaseNotes,
  "github-release-readme": githubReleaseReadme,
  "github-release-artifacts": githubReleaseArtifacts,
  "github-release-smoke-launch": githubReleaseSmokeLaunch,
  "github-release-build-payload": githubReleaseBuildPayload,
  dockerfile: dockerfileTemplate,
  "dockerfile-shell": dockerfileShellTemplate,
  dockerignore: dockerignoreTemplate,
  "docker-compose": dockerComposeTemplate,
  "deploy-readme": deployReadmeTemplate,
  "deploy-readme-batch": deployReadmeBatchTemplate,
  "homepage-services": homepageServicesTemplate,
  "env-example": envExampleTemplate,
  ".sonarcloud.properties": sonarProjectProperties,
  "eslint-config-js": eslintConfigJs,
  "doppler-yaml": dopplerYaml,
  "mcp-config-json": mcpConfigJson,
  "mcp-sse-proxy-js": mcpSseProxyJs,
  "mcp-streamable-http-proxy-js": mcpStreamableHttpProxyJs,
  "package-json": packageJsonTemplate,
  "wrangler-jsonc": wranglerJsonc,
  "wrangler-template-jsonc": wranglerTemplateJsonc,
  "scripts-cloud-login-sh": scriptsCloudLoginSh,
  "scripts-fetch-launch-sh": scriptsFetchLaunchSh,
  "fetch-launch-readme": fetchLaunchReadme,
  "scripts-run-wrangler-dev-sh": scriptsRunWranglerDevelopmentSh,
  "scripts-setup-wrangler-config-sh": scriptsSetupWranglerConfigSh,
  "scripts-sync-doppler-secrets-sh": scriptsSyncDopplerSecretsSh,
  "scripts-agent-dev-sh": scriptsAgentDevSh,
  "scripts-deploy-gate-sh": scriptsDeployGateSh,
  "scripts-install-gitleaks-sh": scriptInstallGitleaksSh,
  "scripts-setup-git-hooks-sh": scriptsSetupGitHooksSh,
  "githooks-pre-commit": githooksPreCommit,
  "gitleaks-toml": gitleaksToml,
  gitleaksignore: gitleaksIgnore,

  gitignore: gitignoreTemplate,
  "dependabot-config": dependabotConfig,
  "dependabot-auto-merge": dependabotAutoMerge,
  "vscode-tasks-json": vscodeTasksJson,
  "vscode-settings-json": vscodeSettingsJson,
  "cloudflare-worker-index-js": cloudflareWorkerIndexJs,
  "svelte-app-html": svelteAppHtml,
  "svelte-favicon-svg": svelteFaviconSvg,
  "svelte-page-svelte": sveltePageSvelte,
  "svelte-config-js": svelteConfigJs,
  "svelte-vite-config-js": svelteViteConfigJs,
  "svelte-index-html": svelteIndexHtml,
  "svelte-main-js": svelteMainJs,
  "svelte-app-svelte": svelteAppSvelte,
  "svelte-frontend-config-js": svelteFrontendConfigJs,
  "svelte-frontend-vite-config-js": svelteFrontendViteConfigJs,
  "svelte-package-json": sveltePackageJson,
  "ui-check-mjs": uiCheckMjs,
  "docsify-index": docsifyIndex,
  "docsify-readme": docsifyReadme,
  "devcontainer-serve-docs-cjs": devcontainerServeDocumentsCjs,
  "scripts-find-board-sh": scriptsFindBoardSh,
  "devcontainer-post-create-micropython-sh":
    devcontainerPostCreateMicropythonSh,
  "pydantic-agent-main-py": pydanticAgentMainPy,
  "pydantic-agent-model-py": pydanticAgentModelPy,
  "pydantic-agent-contract-py": pydanticAgentContractPy,
  "pydantic-agent-card-py": pydanticAgentCardPy,
  "pydantic-agent-register-py": pydanticAgentRegisterPy,
  "pydantic-agent-headers-py": pydanticAgentHeadersPy,
  "pydantic-agent-instructions-md": pydanticAgentInstructionsMd,
  "pydantic-agent-env-example": pydanticAgentEnvExample,
  "pydantic-agent-readme": pydanticAgentReadme,
  "pydantic-agent-tests-py": pydanticAgentTestsPy,
  "pydantic-agent-roost-py": pydanticAgentRoostPy,
  "pydantic-agent-probe-py": pydanticAgentProbePy,
  "pydantic-agent-probe-tests-py": pydanticAgentProbeTestsPy,
  "pydantic-agent-roost-tests-py": pydanticAgentRoostTestsPy,
  "pydantic-agent-history-py": pydanticAgentHistoryPy,
  "pydantic-agent-history-tests-py": pydanticAgentHistoryTestsPy,
  "pydantic-agent-tests-conftest-py": pydanticAgentTestsConftestPy,
};

export class TemplateEngine {
  constructor() {
    this.templates = new Map();
    this.initialized = false;
  }

  async initialize() {
    if (this.initialized) {
      return true;
    }
    try {
      // Load raw template strings
      for (const [templateId, templateString] of Object.entries(
        templateImports,
      )) {
        this.templates.set(templateId, templateString);
      }

      this.initialized = true;
      return true;
    } catch (error) {
      console.error("Failed to initialize TemplateEngine:", error);
      return false;
    }
  }

  getTemplate(name) {
    const template = this.templates.get(name);
    return template || null;
  }

  compileTemplate(templateString, data) {
    let content = templateString;
    const regex = /{{([^{}]+)}}/g;

    content = content.replaceAll(regex, (match, key) => {
      const trimmedKey = key.trim();
      if (Object.hasOwn(data, trimmedKey)) {
        // eslint-disable-next-line security/detect-object-injection
        return data[trimmedKey];
      }

      const keys = trimmedKey.split(".");
      let value = data;
      for (const k of keys) {
        if (value && typeof value === "object" && Object.hasOwn(value, k)) {
          // eslint-disable-next-line security/detect-object-injection
          value = value[k];
        } else {
          return match;
        }
      }
      return value;
    });

    return content;
  }

  generateFile(templateId, data) {
    const template = this.getTemplate(templateId);
    if (!template) {
      throw new Error(`Template not found: ${templateId}`);
    }
    return this.compileTemplate(template, data);
  }

  generateFiles(fileRequests) {
    const results = [];
    for (const [index, request] of fileRequests.entries()) {
      try {
        // If content is already pre-generated, use it directly
        // This is for merged devcontainer files
        const content =
          request.content ??
          this.generateFile(request.templateId, { ...request.data, index });
        results.push({ ...request, success: true, content });
      } catch (error) {
        results.push({ ...request, success: false, error: error.message });
      }
    }
    return results;
  }
}

function collectSingleTemplateFile(
  templateEngine,
  context,
  capabilityId,
  capability,
  template,
) {
  // A template may opt out of a project entirely (e.g. the payload assembler is
  // seeded only where there is something to assemble). `when` is opt-in: a
  // descriptor without it is emitted exactly as before.
  if (typeof template.when === "function" && !template.when(context)) {
    return;
  }
  try {
    const extraData = getCapabilityTemplateData(capabilityId, {
      capabilities: context.capabilities,
      configuration: context.configuration,
      projectName: context.projectName || context.name || "my-project",
      registryNamespace: context.registryNamespace,
    });

    // Special handling for SvelteKit config adapter. The adapter follows the
    // primary language: a node-primary project's SvelteKit app IS the server
    // (adapter-node), while any other primary language builds STATIC assets
    // (adapter-static) that the language's own server serves. Cloudflare wins
    // where it applies (it conflicts with docker-container).
    let adapterPackage = "@sveltejs/adapter-auto";
    // Arguments passed to `adapter(...)`. Empty for every adapter that has
    // sensible defaults; adapter-static is told where to write explicitly so
    // the path it emits and the path the Dockerfile/harness/serving README
    // document are the same string rather than two defaults that happen to
    // agree.
    let adapterOptions = "";
    let adapterComment =
      "// adapter-auto only supports some environments, see https://kit.svelte.dev/docs/adapter-auto for a list.\n" +
      "    // If your environment is not supported or you settled on a specific environment, switch out the adapter.\n" +
      "    // See https://kit.svelte.dev/docs/adapters for more information about adapters.";

    if (
      capabilityId === "sveltekit" &&
      context.capabilities.includes("cloudflare-wrangler")
    ) {
      adapterPackage = "@sveltejs/adapter-cloudflare";
      adapterComment =
        "// adapter-cloudflare is configured for Wrangler deployment\n" +
        "    // See https://kit.svelte.dev/docs/adapter-cloudflare for more information.";
    } else if (
      capabilityId === "sveltekit" &&
      resolveProjectLanguage(context) !== "node"
    ) {
      adapterPackage = "@sveltejs/adapter-static";
      // The single source of the output directory: the Dockerfile COPY, the
      // serving harness and web/README.md all read the same resolver.
      const outputDirectory = resolveSvelteOutputDirectory(context);
      adapterOptions = `{ pages: "${outputDirectory}", assets: "${outputDirectory}" }`;
      adapterComment =
        `// adapter-static: the SvelteKit app builds to static assets that the\n` +
        `    // ${resolveProjectLanguage(context)} server serves. It is not a Node server.\n` +
        "    // See https://kit.svelte.dev/docs/adapter-static for more information.";
    } else if (
      capabilityId === "sveltekit" &&
      context.capabilities.includes("docker-container")
    ) {
      adapterPackage = "@sveltejs/adapter-node";
      adapterComment =
        "// adapter-node outputs a standalone Node server (build/index.js) for the Docker container\n" +
        "    // See https://kit.svelte.dev/docs/adapter-node for more information.";
    }

    // eslint-disable-next-line security/detect-object-injection
    const capabilityConfig = context.configuration?.[capabilityId] || {};

    const content = templateEngine.generateFile(template.templateId, {
      ...context,
      ...extraData,
      projectName: context.projectName || context.name || "my-project",
      capabilityConfig,
      capability,
      adapterPackage,
      adapterOptions,
      adapterComment,
    });
    // A frontend app in a non-node project lives in its own directory (see
    // resolveSvelteDirectory), so its files are emitted under that prefix
    // rather than the repository root. A node project is unaffected ("").
    // Keyed off the `frontend` contribution type, not the sveltekit id.
    const isFrontendCapability = capabilityProvides(capability, "frontend");
    const filePath = isFrontendCapability
      ? `${sveltePrefix(context)}${template.filePath}`
      : template.filePath;
    return {
      filePath,
      content: /\.ya?ml$/i.test(filePath)
        ? normalizeYamlBlankLines(content)
        : content,
    };
  } catch (error) {
    console.warn(
      `⚠️ Failed to process template ${template.templateId}:`,
      error,
    );
    return;
  }
}

// Helper to collect files for non-dev-container capabilities
export function collectNonDevelopmentContainerFiles(
  templateEngine,
  context,
  otherCapabilities,
) {
  const collected = [];

  for (const capabilityId of canonicalCapabilityOrder(otherCapabilities)) {
    const capability = capabilities.find((c) => c.id === capabilityId);
    // `capability.templates` is only present when a caller injects it (tests);
    // the real catalog keeps template wiring in `capability-templates.js`.
    const templates =
      capability?.templates ?? capabilityTemplates[capabilityId];
    if (capability && templates) {
      for (const template of templates) {
        const file = collectSingleTemplateFile(
          templateEngine,
          context,
          capabilityId,
          capability,
          template,
        );
        if (file) {
          collected.push(file);
        }
      }
    }
  }

  // Explicit last-wins precedence: when two capabilities emit the same path
  // (svelte base → sveltekit override), the later capability in the canonical
  // order owns the file's contents. A `Map` keeps the first-seen position but
  // stores the last-seen value, so the output order stays stable.
  return [...new Map(collected.map((file) => [file.filePath, file])).values()];
}

function addExtensionsFromContainerJson(allExtensions, json) {
  if (json.customizations?.vscode?.extensions) {
    for (const extension of json.customizations.vscode.extensions) {
      allExtensions.add(extension);
    }
  }
}

function addExtensionsFromCapabilities(allExtensions, capabilityIds) {
  for (const capabilityId of capabilityIds) {
    const capability = capabilities.find((c) => c.id === capabilityId);
    if (capability && capability.vscodeExtensions) {
      for (const extension of capability.vscodeExtensions)
        allExtensions.add(extension);
    }
  }
}

/**
 * Computes the devcontainer.json mounts + forwardPorts from the SELECTED
 * capabilities only (memo §2.9 / audit §4.5): the tailscale state volume is
 * always kept (dev-network bootstrap, do-not-regress), wrangler/doppler/gemini
 * volumes only when those capabilities are selected, and the kitchen-sink
 * forwardPorts are dropped (docsify adds its own below).
 * @param {Object} context - Generation context
 * @returns {{devcontainerUser: string, containerVenvBinPath: string, devcontainerMounts: string, devcontainerForwardPorts: string}} Template data
 */
export function getDevcontainerJsonExtras(context) {
  // The mount home follows the user the rendered devcontainer actually runs
  // as -- the same value the base devcontainer-*-json.template emits as
  // remoteUser/username via {{devcontainerUser}} -- NOT the bare presence of
  // the devcontainer-node capability. A python image that also selects
  // devcontainer-node (for its node feature) runs as `vscode`, so its mounts
  // must target /home/vscode; keying off isNode put them under /home/node and
  // the running user never read them.
  const user = devcontainerUser(context);
  const home = `/home/${user}`;
  const projectName = context.projectName || context.name || "my-project";

  const mounts = [
    `source=${projectName}-tailscale-state,target=/var/lib/tailscale,type=volume`,
  ];
  if (context.capabilities.includes("cloudflare-wrangler")) {
    mounts.push(
      `source=${projectName}-wrangler-config,target=${home}/.wrangler,type=volume`,
    );
  }
  if (context.capabilities.includes("doppler")) {
    // Round-5 (memo genproj-fixes-round5): bind the host ~/.doppler into the
    // container so `doppler setup`/auth survives rebuilds and the host's
    // Doppler login is shared (mirrors the ${localEnv:HOME}/.config/goose
    // bind-mount). Previously a named volume — the CLI auth never persisted.
    mounts.push(
      `source=\${localEnv:HOME}/.doppler,target=${home}/.doppler,type=bind`,
    );
  }
  if (context.capabilities.includes("coding-agents")) {
    mounts.push(
      `source=gemini-cli-settings,target=${home}/.gemini,type=volume`,
    );
  }
  // genproj-ssh-auth: bind the host's ~/.ssh at ~/.ssh-host — NOT at $HOME/.ssh
  // — so the container's own ~/.ssh stays container-owned. Mounting over ~/.ssh
  // broke plain `ssh`/`git`/`scp` (host files keep uid 501, which OpenSSH as the
  // container uid refuses), shadowed the image's own ~/.ssh/authorized_keys, and
  // forced the host's ~/.ssh/config to 644. post-create copies the host keys
  // into the container-owned ~/.ssh with the right modes (or uses a forwarded
  // agent), so `ssh <host>` and `git push` work with no -i. See
  // README §The host `~/.ssh` keyring.
  mounts.push(
    `source=\${localEnv:HOME}/.ssh,target=${home}/.ssh-host,type=bind`,
  );
  // Migration (goose-mcp-groups-migration §2 / handoff-goose-devcontainer-genproj):
  // MCPHub is now the goose data plane, so the host ~/.config/goose is NO
  // LONGER bind-mounted into generated devcontainers. genproj instead WRITES
  // an extensions-only config.yaml (MCPHub `dev` group + local/remote
  // exceptions) in generateGooseSetupScript(); the provider resolves from the
  // Doppler env at runtime. No bind mount for goose here.

  // Declared forwardPorts, never terminal-scraped ones (memo "stop stale VS Code
  // port forwards"): VS Code auto-forwards ports scraped out of terminal output
  // and binds the host side on every interface; with `remote.localPortHost:
  // "localhost"` (see vscode-settings-json.template) a *declared* forward binds
  // loopback-only. The Cloudflare OAuth callback (the one genuine host->container
  // port in a generated project) is declared here instead of being printed as a
  // `localhost:8976` literal in the post-create output, which is what the output
  // scraper keyed on.
  const forwardPorts = [];
  if (context.capabilities.includes("cloudflare-wrangler")) {
    // Cloudflare's OAuth redirect is hard-coded to the host's port 8976; wrangler
    // listens for it inside the container (WRANGLER_LOGIN_SCRIPT), so it has to
    // be forwarded to reach the browser on the host.
    forwardPorts.push(8976);
  }

  return {
    devcontainerUser: user,
    // The container venv's bin dir, rooted at the container's own $HOME (see
    // CONTAINER_VENV_DIR_NAME) — never ${containerWorkspaceFolder}/.venv,
    // which is bind-mounted to the host. Python's devcontainer.json prepends
    // this to remoteEnv.PATH.
    containerVenvBinPath: containerVenvBinPath(context),
    devcontainerMounts: mounts.map((m) => `"${m}"`).join(",\n    "),
    devcontainerForwardPorts: JSON.stringify(forwardPorts),
  };
}

function processAdditionalDevelopmentContainer(
  capabilityId,
  context,
  templateEngine,
  mergedJson,
  allExtensions,
) {
  const capability = capabilities.find((c) => c.id === capabilityId);

  const capabilityConfig = applyDefaults(
    capability,
    context.configuration?.[capabilityId] || {},
  );

  const otherJsonContent = templateEngine.generateFile(
    `devcontainer-${capabilityId.split("-")[1]}-json`,
    {
      ...context,
      projectName: context.projectName || context.name || "my-project",
      capabilityConfig: capabilityConfig,
      capability: capability,
      ...getDevcontainerJsonExtras(context),
    },
  );
  const otherJson = JSON.parse(otherJsonContent);

  if (otherJson.features) {
    mergedJson.features = {
      ...mergedJson.features,
      ...otherJson.features,
    };
  }

  addExtensionsFromContainerJson(allExtensions, otherJson);
}

function generateAndMergeDevcontainerJson(
  templateEngine,
  context,
  developmentContainerCapabilities,
) {
  // The base follows the primary language, not "first selected": otherwise the
  // base JSON (remoteUser, features, remoteEnv PATH) and CI can disagree,
  // order-dependently (memo D8). A declared-but-absent devcontainer for the
  // primary language is legal and intentional - language rust with only
  // devcontainer-python selected means a rust base image and no python tooling.
  const baseDevelopmentContainerId = primaryDevcontainerCapabilityId(context);
  const baseCapability = capabilities.find(
    (c) => c.id === baseDevelopmentContainerId,
  );

  const baseCapabilityConfig = applyDefaults(
    baseCapability,
    // eslint-disable-next-line security/detect-object-injection
    context.configuration?.[baseDevelopmentContainerId] || {},
  );

  // Process devcontainer.json merging
  const baseJsonContent = templateEngine.generateFile(
    `devcontainer-${baseDevelopmentContainerId.split("-")[1]}-json`,
    {
      ...context,
      projectName: context.projectName || context.name || "my-project",
      capabilityConfig: baseCapabilityConfig,
      capability: baseCapability,
      ...getDevcontainerJsonExtras(context),
    },
  );
  let mergedDevelopmentContainerJson = JSON.parse(baseJsonContent);

  const allExtensions = new Set();
  // Always include the tmux-integrated and mermaid-preview extensions
  allExtensions.add("pcassidy75.tmux-integrated");
  allExtensions.add("vsc-mermaid.mermaid-preview");

  // 1. From base JSON
  addExtensionsFromContainerJson(allExtensions, mergedDevelopmentContainerJson);

  // 2. From all capabilities (project configuration)
  addExtensionsFromCapabilities(allExtensions, context.capabilities);

  // 3. From other devcontainer JSONs (merged ones) - the selected
  // devcontainers other than the primary-language base are toolboxes, merged
  // in for their features and extensions.
  for (const capabilityId of developmentContainerCapabilities) {
    if (capabilityId === baseDevelopmentContainerId) continue;
    processAdditionalDevelopmentContainer(
      capabilityId,
      context,
      templateEngine,
      mergedDevelopmentContainerJson,
      allExtensions,
    );
  }

  if (allExtensions.size > 0) {
    if (!mergedDevelopmentContainerJson.customizations) {
      mergedDevelopmentContainerJson.customizations = {};
    }
    if (!mergedDevelopmentContainerJson.customizations.vscode) {
      mergedDevelopmentContainerJson.customizations.vscode = {};
    }
    mergedDevelopmentContainerJson.customizations.vscode.extensions = [
      ...allExtensions,
    ];
  }

  if (context.capabilities.includes("docsify")) {
    if (!mergedDevelopmentContainerJson.forwardPorts) {
      mergedDevelopmentContainerJson.forwardPorts = [];
    }
    if (!mergedDevelopmentContainerJson.forwardPorts.includes(3000)) {
      mergedDevelopmentContainerJson.forwardPorts.unshift(3000);
    }
  }

  // container-agent: the agent must be given time to deregister on `docker
  // stop`. devcontainer.json has no `stop_grace_period` key - that is a
  // compose-only setting - the equivalent for a `docker run`-based container is
  // docker's own `--stop-timeout`, which the devcontainer CLI passes through
  // `runArgs`. A measured goose child shutdown is ~8s, so the 30s here is
  // headroom, not a timeout anyone should be waiting on.
  //
  // Appended rather than set: runArgs already carries the tailnet flags, and
  // the merge target (see mergeDevcontainerJson) unions the list, so adding
  // this to an existing devcontainer is a regeneration, not a hand-edit.
  if (context.capabilities.includes("container-agent")) {
    const runArgs = Array.isArray(mergedDevelopmentContainerJson.runArgs)
      ? [...mergedDevelopmentContainerJson.runArgs]
      : [];
    for (const arg of ["--stop-timeout", "30"]) {
      if (!runArgs.includes(arg)) runArgs.push(arg);
    }
    mergedDevelopmentContainerJson.runArgs = runArgs;
  }

  // micropython: the USB passthrough grant. The device-cgroup-rule widens
  // access but does not create the node; the /dev bind is what makes it
  // appear. Appended (and deduped) rather than set, so the tailnet flags the
  // base already carries survive.
  if (context.capabilities.includes("micropython")) {
    const micropythonCapability = capabilities.find(
      (c) => c.id === "micropython",
    );
    const micropythonConfig = applyDefaults(
      micropythonCapability,
      context.configuration?.micropython || {},
    );
    const runArgs = Array.isArray(mergedDevelopmentContainerJson.runArgs)
      ? [...mergedDevelopmentContainerJson.runArgs]
      : [];
    for (const arg of micropythonRunArgs(micropythonConfig)) {
      if (!runArgs.includes(arg)) runArgs.push(arg);
    }
    mergedDevelopmentContainerJson.runArgs = runArgs;
  }

  // goose: in-turn auto-compaction needs GOOSE_STATE_MACHINE=1 in the container
  // environment (see gooseContainerEnv). Added when the merged container env is
  // final, so it cannot be clobbered by a later template merge.
  applyGooseContainerEnv(mergedDevelopmentContainerJson, context.capabilities);

  return {
    filePath: ".devcontainer/devcontainer.json",
    content: `${JSON.stringify(mergedDevelopmentContainerJson, undefined, 2)}\n`,
  };
}

// --- Node install conflict guard -------------------------------------------
//
// A devcontainer gets Node from exactly one place. When devcontainer.json asks
// the devcontainers "node" feature for it (nvm) *and* the Dockerfile also
// apt-installs nodejs/npm, the image dies at build time: the apt package puts
// Debian's corepack at /usr/share/nodejs/corepack, the feature's `corepack
// enable` resolves that copy (Node 25+ no longer bundles corepack, so nothing
// in the nvm bin shadows it) and tries to symlink into /usr/bin, which fails
// with EACCES and aborts devcontainer-features-install.sh:
//
//   EACCES: permission denied, symlink '../share/nodejs/corepack/dist/pnpm.js'
//     -> '/usr/bin/pnpm'
//   ERROR: Feature "Node.js (via nvm), yarn and pnpm." failed to install!
//
// That is invisible until somebody builds the image, so fail at generation
// time, where the fix (drop nodejs/npm from the apt line) is obvious.
// Lazy, so the *first* `install` in the command is the split point: a
// `--no-install-recommends` flag also contains the word "install", and a
// greedy match would start reading packages from inside that flag.
const APT_INSTALL_LINE = /apt-get\b[^#\n]*?\binstall\b(.*)$/;
const APT_NODE_PACKAGES = ["nodejs", "npm", "corepack", "node-corepack"];

// Packages a Dockerfile installs via `apt-get ... install`. Comment lines are
// skipped, so documentation about why Node is *not* installed cannot trip the
// guard below.
export function aptInstalledPackages(dockerfileContent) {
  const packages = new Set();
  for (const rawLine of (dockerfileContent || "").split("\n")) {
    const line = rawLine.trim();
    if (line.startsWith("#")) continue;
    const match = line.match(APT_INSTALL_LINE);
    if (!match) continue;
    for (const token of match[1].split(/[\s\\]+/)) {
      if (/^[a-z0-9][a-z0-9+.-]*$/i.test(token)) packages.add(token);
    }
  }
  return packages;
}

export function assertNoAptNodeWithNodeFeature(
  dockerfileContent,
  devcontainerJsonContent,
) {
  let features;
  try {
    features = JSON.parse(devcontainerJsonContent)?.features ?? {};
  } catch {
    // Unparseable JSON is a different failure with a clearer owner: let the
    // generator's own validation report it rather than raising a Node-conflict
    // error for a file we could not read.
    return;
  }
  const hasNodeFeature = Object.keys(features).some((id) =>
    id.startsWith("ghcr.io/devcontainers/features/node"),
  );
  if (!hasNodeFeature) return;

  const offenders = [...aptInstalledPackages(dockerfileContent)].filter(
    (name) => APT_NODE_PACKAGES.includes(name),
  );
  if (offenders.length === 0) return;

  throw new Error(
    "Refusing to generate a devcontainer that installs Node twice: " +
      'devcontainer.json requests the devcontainers "node" feature (nvm) ' +
      `while the Dockerfile apt-installs ${offenders.join(", ")}. Debian's ` +
      "nodejs ships an old corepack at /usr/share/nodejs/corepack which the " +
      "node feature's `corepack enable` picks up, then fails with " +
      "EACCES on /usr/bin/pnpm and aborts the image build. Remove " +
      "nodejs/npm from the Dockerfile's apt-get install list and let the " +
      "node feature provide Node.",
  );
}

// A base that ships Node from apt (the shell base: no language runtime, so it
// keeps Debian's nodejs) can absorb a toolbox capability that asks for the node
// feature - devcontainer-python/rust/java all do. The feature would install a
// *second* Node on top of Debian's corepack and fail the same way, so the apt
// copy wins (it is the base image's own toolchain) and the redundant feature is
// dropped from the merge. This is the one case where a to-be-reconciled
// conflict is repaired instead of rejected.
export function dropRedundantNodeFeature(
  dockerfileContent,
  devcontainerJsonContent,
) {
  const aptNode = [...aptInstalledPackages(dockerfileContent)].filter((name) =>
    APT_NODE_PACKAGES.includes(name),
  );
  if (aptNode.length === 0) return devcontainerJsonContent;

  let parsed;
  try {
    parsed = JSON.parse(devcontainerJsonContent);
  } catch {
    return devcontainerJsonContent;
  }
  const features = parsed?.features;
  if (!features || typeof features !== "object") return devcontainerJsonContent;

  const nodeFeatureIds = Object.keys(features).filter((id) =>
    id.startsWith("ghcr.io/devcontainers/features/node"),
  );
  if (nodeFeatureIds.length === 0) return devcontainerJsonContent;

  parsed.features = Object.fromEntries(
    Object.entries(features).filter(
      ([id]) => !id.startsWith("ghcr.io/devcontainers/features/node"),
    ),
  );
  return `${JSON.stringify(parsed, undefined, 2)}\n`;
}

// Helper to generate and merge devcontainer files
export function generateMergedDevelopmentContainerFiles(
  templateEngine,
  context,
  developmentContainerCapabilities,
) {
  const files = [];

  if (developmentContainerCapabilities.length === 0) return files;

  // The Dockerfile base follows the primary language (memo D8), matching the
  // base JSON that generateAndMergeDevcontainerJson selects.
  const baseDevelopmentContainerId = primaryDevcontainerCapabilityId(context);
  const baseCapability = capabilities.find(
    (c) => c.id === baseDevelopmentContainerId,
  );

  const baseCapabilityConfig = applyDefaults(
    baseCapability,
    // eslint-disable-next-line security/detect-object-injection
    context.configuration?.[baseDevelopmentContainerId] || {},
  );

  // Process Dockerfile (the base one)
  const dockerfileContent = templateEngine.generateFile(
    `devcontainer-${baseDevelopmentContainerId.split("-")[1]}-dockerfile`,
    {
      ...context,
      capabilityConfig: baseCapabilityConfig,
      capability: baseCapability,
      // uv + spec-kit are one unit: `spec-kit` is a Python program and uv is
      // the only thing that installs it, so both exist iff the capability is
      // selected. Splitting them would leave uv orphaned in every project.
      ...specKitInstallationFragments(context.capabilities),
      micropythonInstallation: micropythonInstallationFragment(
        context.capabilities,
        context,
      ),
      dopplerInstallation: context.capabilities.includes("doppler")
        ? ` \\\n    && ${DOPPLER_INSTALL_SCRIPT} \\\n    && apt-get update && apt-get install -y doppler`
        : "",
      docsifyInstallation: context.capabilities.includes("docsify")
        ? " \\\n    && npm install -g docsify-cli"
        : "",
      // goose is installed only where it can run (spec 012) — see hasGoose.
      gooseInstall: gooseInstallFragment(context.capabilities),
      // ShellCheck is a local mirror of the CI gate, and it lands only where
      // the project opted into it (code-quality-shell) — the same rule the
      // build step follows, so a repo never has a lint tool it did not ask for.
      shellcheckInstall: context.capabilities.includes("code-quality-shell")
        ? " shellcheck"
        : "",
    },
  );

  const devcontainerJson = generateAndMergeDevcontainerJson(
    templateEngine,
    context,
    developmentContainerCapabilities,
  );
  // One source of Node per devcontainer, decided from the file that actually
  // ships: the base Dockerfile's apt Node, or the node feature - never both.
  devcontainerJson.content = dropRedundantNodeFeature(
    dockerfileContent,
    devcontainerJson.content,
  );
  assertNoAptNodeWithNodeFeature(dockerfileContent, devcontainerJson.content);

  files.push(
    devcontainerJson,
    {
      filePath: ".devcontainer/Dockerfile",
      content: dockerfileContent,
    },
    {
      filePath: ".devcontainer/.zshrc",
      content:
        templateEngine.generateFile("devcontainer-zshrc-full", {
          ...context,
          projectName: context.projectName || context.name || "my-project",
          agyDevAlias: context.capabilities.includes("doppler")
            ? AGY_DEV_ALIAS.replaceAll(
                "{{dopplerProject}}",
                () => resolveDopplerTarget(context).project,
              )
            : "",
          gooseAlias: hasGoose(context.capabilities) ? GOOSE_ALIAS : "",
        }) + gooseWorktreeZshrc(templateEngine, context.capabilities),
    },
    {
      filePath: ".devcontainer/.p10k.zsh",
      content: templateEngine.generateFile(
        "devcontainer-p10k-zsh-full",
        context,
      ),
    },
    {
      filePath: ".devcontainer/.tmux.conf",
      content: templateEngine.generateFile("devcontainer-tmux-conf", {
        ...context,
        projectName: context.projectName || context.name || "my-project",
      }),
    },
    {
      filePath: ".devcontainer/post-start-setup.sh",
      content: templateEngine.generateFile("devcontainer-post-start-setup-sh", {
        ...context,
        // The container's own agent (memo "The container's own agent") comes up
        // here, not in post-create: an agent that only exists after a rebuild is
        // missing for the whole session it was meant to serve. `agent-dev.sh
        // start` is idempotent and fails open, so the devcontainer still comes
        // up when the network (or Doppler) does not.
        containerAgentService: context.capabilities.includes("container-agent")
          ? `echo "INFO: Checking the container agent..."
if [ -x "/workspaces/${context.projectName || context.name || "my-project"}/scripts/agent-dev.sh" ]; then
    "/workspaces/${context.projectName || context.name || "my-project"}/scripts/agent-dev.sh" start || true
else
    echo "WARN: scripts/agent-dev.sh not found, skipping the container agent"
fi
`
          : "",
        // goose updates itself on start, but only where goose exists (spec 012).
        gooseUpdate: hasGoose(context.capabilities) ? GOOSE_UPDATE_SCRIPT : "",
        docsifyService: context.capabilities.includes("docsify")
          ? `\n# Start documentation server\n# Ensure symlink for specs exists in docs folder for the documentation server\nif [ ! -L /workspaces/${context.projectName || context.name || "my-project"}/docs/specs ] && [ ! -e /workspaces/${context.projectName || context.name || "my-project"}/docs/specs ]; then\n    echo "INFO: Creating specs symlink in docs folder..."\n    ln -s ../specs /workspaces/${context.projectName || context.name || "my-project"}/docs/specs\nfi\n\necho "INFO: Checking documentation server status..."\nif ! pgrep -f 'serve-docs.cjs' >/dev/null; then\n    echo "INFO: Documentation server not running. Starting custom Node server..."\n    if [ -f "/workspaces/${context.projectName || context.name || "my-project"}/.devcontainer/serve-docs.cjs" ]; then\n        sudo start-stop-daemon --start --background --oknodo --pidfile /var/run/serve-docs.pid --make-pidfile --chuid $(id -un):$(id -gn) --exec "/usr/local/bin/node" -- /workspaces/${context.projectName || context.name || "my-project"}/.devcontainer/serve-docs.cjs\n    else\n        echo "WARNING: serve-docs.cjs not found, skipping startup."\n    fi\nfi\n`
          : "",
      }),
    },
    {
      filePath: ".devcontainer/post-create-setup.sh",
      content: templateEngine.generateFile(
        "devcontainer-post-create-setup-sh",
        {
          ...context,
          // The template addresses the workspace as /workspaces/{{projectName}},
          // so the placeholder must always resolve (callers are not required to
          // pass projectName — e.g. previews and tests pass `name` or nothing).
          projectName: context.projectName || context.name || "my-project",
          // 2.9: the devcontainer setup script only contains tooling for
          // SELECTED capabilities — no kitchen-sink leftovers.
          wranglerSetup: context.capabilities.includes("cloudflare-wrangler")
            ? `echo "INFO: Ensuring wrangler directory permissions..."\nmkdir -p "$USER_HOME_DIR/.wrangler"\nsudo chown -R "$CURRENT_USER:$CURRENT_USER" "$USER_HOME_DIR/.wrangler"\n`
            : "",
          dopplerSetup: context.capabilities.includes("doppler")
            ? generateDopplerSetupScript(context)
            : "",
          geminiSetup: context.capabilities.includes("coding-agents")
            ? `echo "INFO: Ensuring gemini directory permissions..."\nmkdir -p "$USER_HOME_DIR/.gemini"\nsudo chown -R "$CURRENT_USER:$CURRENT_USER" "$USER_HOME_DIR/.gemini"\n`
            : "",
          pythonSetup: context.capabilities.some((c) =>
            c.startsWith("devcontainer-python"),
          )
            ? PYTHON_SETUP_SCRIPT.replaceAll(
                "{{projectName}}",
                () => context.projectName || context.name || "my-project",
              )
            : "",
          nodeSetup: context.capabilities.some((c) =>
            c.startsWith("devcontainer-node"),
          )
            ? NODE_SETUP_SCRIPT.replaceAll(
                "{{projectName}}",
                () => context.projectName || context.name || "my-project",
              )
            : "",
          micropythonSetup: context.capabilities.includes("micropython")
            ? `echo "INFO: Setting up MicroPython board toolchain..."
(cd /workspaces/${context.projectName || context.name || "my-project"} && bash .devcontainer/post-create-micropython.sh) || echo "WARN: MicroPython setup reported problems; the devcontainer is still usable."
`
            : "",
          gitSafeDirectory: GIT_SAFE_DIR_SCRIPT.replaceAll(
            "{{projectName}}",
            () => context.projectName || context.name || "my-project",
          ),
          gitGithubAuthSetup: context.capabilities.includes("doppler")
            ? GIT_GITHUB_AUTH_SETUP_SCRIPT
            : "",
          agySetup: context.capabilities.includes("coding-agents")
            ? AGY_SETUP_SCRIPT
            : "",
          // goose setup (recipes + project-selected MCP extensions) is written
          // iff goose exists at all: an extensions-only config for a binary
          // that is not installed (or cannot resolve a provider) is inert, and
          // sonarcloud/sveltekit/circleci contribute their MCP extension only
          // when the repo they land in actually has goose — see hasGoose.
          gooseSetup: hasGoose(context.capabilities)
            ? generateGooseSetupScript(context)
            : "",
          // The hooks are installed through `core.hooksPath`, which is what
          // makes the repository's own `.githooks/pre-commit` authoritative.
          // Deliberately NOT `|| true`: the bug this replaces reported success
          // having installed nothing, and every commit since went unscanned.
          // `setup-git-hooks.sh` itself only warns when the scanner cannot be
          // downloaded (CI still scans), but it exits non-zero if the hooks
          // are not actually wired up.
          gitHooksSetup: context.capabilities.includes("secret-scan")
            ? `echo "INFO: Installing git hooks and gitleaks..."\n(cd /workspaces/${context.projectName || context.name || "my-project"} && bash scripts/setup-git-hooks.sh) || exit 1\n`
            : context.capabilities.includes("code-quality") ||
                context.capabilities.includes("code-quality-python") ||
                context.capabilities.includes("devcontainer-node")
              ? `echo "INFO: Installing git pre-commit hooks (lint-staged)..."\n(cd /workspaces/${context.projectName || context.name || "my-project"} && npx --yes simple-git-hooks) || echo "WARN: Run 'npx simple-git-hooks' to install hooks manually."`
              : "",
          specdagSetup: context.capabilities.includes("spec-kit")
            ? `echo "INFO: Installing specdag globally..."\nnpm install -g @japorto100/specdag\n`
            : "",
          cloudLoginSetup:
            context.capabilities.includes("doppler") ||
            context.capabilities.includes("cloudflare-wrangler") ||
            context.capabilities.includes("google-cloud")
              ? `echo -e "\\nINFO: Custom container setup script finished."\necho -e "\\n⚠️  To complete cloud login, run:"\necho "    cd /workspaces/${context.projectName || context.name || "my-project"} && bash scripts/cloud_login.sh"`
              : 'echo "INFO: Custom container setup script finished."',
        },
      ),
    },
  );

  return files;
}

function _getFrameworkConfig(context) {
  const hasSvelteKit = context.capabilities.includes("sveltekit");
  const hasSvelte = hasFrontend(context);
  const hasWrangler = context.capabilities.includes("cloudflare-wrangler");
  const hasDocker = context.capabilities.includes("docker-container");
  const language = resolveProjectLanguage(context);
  // `scripts/ui-check.mjs` always lives at the repository root (it is a project
  // tool, emitted at root by generateUiCheckScript), but the manifest that
  // references it is relocated into the Svelte directory whenever the frontend
  // is (see generateAllFiles). So the reference is relative to the manifest's
  // directory, derived from the SAME predicate generateAllFiles relocates on:
  // a truthy sveltePrefix(). Duplicating that rule here would let the two
  // drift, and a relocated manifest pointing at `scripts/ui-check.mjs` resolves
  // to `web/scripts/ui-check.mjs`, which does not exist.
  const uiCheckPath = sveltePrefix(context)
    ? "../scripts/ui-check.mjs"
    : "scripts/ui-check.mjs";
  // The preview scripts below pin `--port 4173 --strictPort` rather than
  // relying on Vite's default: when 4173 is busy Vite silently increments to
  // 4174, so the README, ui-check's DEFAULT_PAGE_URL and the Playwright
  // config would all advertise an address nothing is listening on.
  // `--strictPort` turns that into a loud "Port 4173 is already in use".
  // The `npm run preview -- --port 4198` escape hatch still works: npm appends
  // after the script's own arguments, and a later --port wins.
  let scripts =
    ',\n    "test": "echo \\"Error: no test specified\\" && exit 1",\n    "build": "echo \'No build step required\'"';
  let devDependencies = "";
  let typeField = "commonjs";
  let overrides = "";

  if (hasSvelteKit) {
    typeField = "module";
    // Dependency versions mirror the FTN webapp's known-good set. In
    // particular vitest must be >=4.x to pair with vite 8 / the svelte 5
    // plugin (vitest 2.x with vite 7 broke component/route imports).
    overrides =
      ',\n  "overrides": {\n    "cookie": "^1.0.2",\n    "@sveltejs/vite-plugin-svelte": "^7.3.0",\n    "vite": "^8.2.2"\n  }';
    scripts =
      ',\n    "test": "echo \\"Error: no test specified\\" && exit 1",\n    "dev": "vite dev",\n    "build": "vite build",\n    "preview": "vite preview --host 127.0.0.1 --port 4173 --strictPort",\n    "check": "svelte-kit sync && svelte-check",\n    "check:watch": "svelte-kit sync && svelte-check --watch",\n    "check:ui": "node ' +
      uiCheckPath +
      '"';
    devDependencies +=
      '"@sveltejs/kit": "^2.70.3",\n    "@sveltejs/vite-plugin-svelte": "^7.3.0",\n    "svelte": "^5.53.8",\n    "svelte-check": "^4.1.1",\n    "typescript": "^5.7.2",\n    "vite": "^8.2.2"';

    if (hasWrangler) {
      scripts += ',\n    "deploy": "wrangler deploy"';
      devDependencies +=
        ',\n    "@sveltejs/adapter-cloudflare": "^7.2.4",\n    "wrangler": "^4.56.0"';
    } else if (language !== "node") {
      // Non-node primary: the frontend is static assets the language's server
      // serves, so the SvelteKit build uses adapter-static rather than a Node
      // server. This is what lets a rust/python/java project keep node out of
      // its runtime image.
      devDependencies += ',\n    "@sveltejs/adapter-static": "^3.0.8"';
    } else if (hasDocker) {
      devDependencies += ',\n    "@sveltejs/adapter-node": "^5.4.2"';
    } else {
      devDependencies += ',\n    "@sveltejs/adapter-auto": "^3.0.0"';
    }
  } else if (hasSvelte) {
    // Plain Svelte 5 + Vite, built to static assets. No adapter and no server:
    // the primary language's server serves the output.
    typeField = "module";
    overrides =
      ',\n  "overrides": {\n    "@sveltejs/vite-plugin-svelte": "^7.3.0",\n    "vite": "^8.2.2"\n  }';
    scripts =
      ',\n    "test": "echo \\"Error: no test specified\\" && exit 1",\n    "dev": "vite",\n    "build": "vite build",\n    "preview": "vite preview --host 127.0.0.1 --port 4173 --strictPort",\n    "check:ui": "node ' +
      uiCheckPath +
      '"';
    devDependencies +=
      '"@sveltejs/vite-plugin-svelte": "^7.3.0",\n    "svelte": "^5.53.8",\n    "vite": "^8.2.2"';
    if (hasWrangler) {
      // Plain Svelte + Wrangler is not the SvelteKit/Cloudflare path: the
      // worker entry point stays the generic one, but the deploy command and
      // dependency are added so the manifest is consistent.
      scripts += ',\n    "deploy": "wrangler deploy"';
      devDependencies += ',\n    "wrangler": "^4.56.0"';
    }
  } else if (hasWrangler) {
    scripts += ',\n    "deploy": "wrangler deploy"';
    devDependencies += '"wrangler": "^3.57.0"';
    typeField = "module";
  }

  // `ui-shadcn` installs the house design system's foundation: Tailwind v4
  // through its Vite plugin, plus the three utilities the shadcn-svelte
  // primitives import. Nothing here is a CLI call - the generator emits files,
  // it never runs `npm`/`npx`/`shadcn add` (see spec 026).
  //
  // `shadcn-svelte` itself is a dependency, not just a tool used once: the
  // install of `@nb/theme` merges in `@import "shadcn-svelte/tailwind.css";`,
  // so a project that installs the theme and lacks the package fails its next
  // build on a missing import. Found by installing the theme in a generated
  // project and building it, not by reading the registry item.
  if (context.capabilities.includes("ui-shadcn")) {
    devDependencies += `,\n    "@tailwindcss/vite": "^4.1.14",\n    "tailwindcss": "^4.1.14",\n    "clsx": "^2.1.1",\n    "tailwind-merge": "^3.3.1",\n    "tailwind-variants": "^3.1.1",\n    "shadcn-svelte": "^${SHADCN_CLI_VERSION}"`;
  }

  return { typeField, scripts, devDependencies, overrides };
}

function _addNodeDevcontainerConfig(context, config) {
  if (context.capabilities.includes("devcontainer-node")) {
    config.typeField = "module";
    if (!config.devDependencies.includes('"vitest"')) {
      config.devDependencies += config.devDependencies
        ? ',\n    "vitest": "^4.1.10"'
        : '"vitest": "^4.1.10"';
    }
    // Coverage provider is required whenever vitest is present: generated
    // projects get the same coverage gate as the FTN webapp
    // (thresholds in vite.config.js, enforced by `vitest --coverage` in CI).
    if (!config.devDependencies.includes('"@vitest/coverage-v8"')) {
      config.devDependencies += config.devDependencies
        ? ',\n    "@vitest/coverage-v8": "^4.1.11"'
        : '"@vitest/coverage-v8": "^4.1.11"';
    }
    // Replace the placeholder test script with the real vitest runner. The
    // placeholder is injected into every generated package.json up-front, so
    // we must REPLACE it here rather than append (appending produced a
    // duplicate "test" key, which broke JSON consumers).
    config.scripts = config.scripts.replace(
      ',\n    "test": "echo \\"Error: no test specified\\" && exit 1"',
      ',\n    "test": "vitest --coverage",\n    "test:once": "npx vitest run --changed"',
    );

    // SvelteKit projects ship a component smoke test (renders the home page
    // + exercises the health route) so the enforced coverage gate is
    // satisfiable on a fresh project. Component tests need a DOM environment
    // and jest-dom matchers, so pull in @testing-library/svelte (plus its
    // vite plugin), jsdom and jest-dom.
    if (context.capabilities.includes("sveltekit")) {
      const svelteTestDeps = [
        '"@testing-library/svelte": "^5.2.0"',
        '"@testing-library/jest-dom": "^6.6.0"',
        '"jsdom": "^25.0.1"',
      ];
      for (const dep of svelteTestDeps) {
        if (!config.devDependencies.includes(dep.split(":")[0])) {
          config.devDependencies += config.devDependencies
            ? ",\n    " + dep
            : dep;
        }
      }
    }
  }
}

/**
 * Playwright's manifest entries. There is no per-capability hook for
 * package.json, so this mirrors the devcontainer-node vitest block: append to
 * the fragments, guarded so a second pass cannot duplicate a JSON key.
 *
 * Only for a project that has BOTH `playwright` and a frontend — the same
 * condition the template entries are keyed under (see capability-templates.js).
 * `test` is already vitest's, so the e2e run gets its own `test:e2e` key rather
 * than replacing anything.
 * @param {Object} context - Generation context
 * @param {Object} config - Manifest fragments from _getFrameworkConfig
 */
function _addPlaywrightConfig(context, config) {
  if (
    !context.capabilities.includes("playwright") ||
    !hasFrontend(context) ||
    config.devDependencies.includes("@playwright/test")
  ) {
    return;
  }
  config.devDependencies += config.devDependencies
    ? ',\n    "@playwright/test": "^1.56.0"'
    : '"@playwright/test": "^1.56.0"';
  if (!config.scripts.includes('"test:e2e"')) {
    config.scripts += ',\n    "test:e2e": "playwright test"';
  }
}

const CODE_QUALITY_DEV_DEPS = [
  '"@eslint/js": "^10.0.1"',
  '"eslint": "^10.8.0"',
  '"eslint-config-prettier": "^10.1.8"',
  '"eslint-plugin-sonarjs": "^4.2.0"',
  '"eslint-plugin-security": "^4.0.1"',
  '"globals": "^17.0.0"',
  '"prettier": "^3.9.6"',
  '"lint-staged": "^16.4.0"',
];

function _addCodeQualityConfig(context, config) {
  if (!context.capabilities.includes("code-quality")) {
    return;
  }
  const missing = CODE_QUALITY_DEV_DEPS.filter(
    (dep) => !config.devDependencies.includes(dep.split(":")[0]),
  );
  if (missing.length > 0) {
    config.devDependencies +=
      (config.devDependencies ? ",\n    " : "") + missing.join(",\n    ");
  }
  if (!config.scripts.includes('"lint"')) {
    config.scripts += ',\n    "lint": "prettier --check . && eslint ."';
  }
}

/**
 * The git-hook tooling (`simple-git-hooks` + `lint-staged`) arrives only with
 * the `code-quality` capability, so the entries that reference it must not be
 * emitted otherwise: a `prepare` script pointing at an uninstalled binary makes
 * `npm install` fail outright, which took a generated project's CI down before
 * anything else could run.
 * @param {Object} context - Generation context
 * @returns {string} JSON fragment with a trailing comma, or empty
 */
export function buildGitHooksBlock(context) {
  if (!context.capabilities.includes("code-quality")) {
    return "";
  }
  const simpleGitHooks = context.capabilities.includes("secret-scan")
    ? ""
    : '  "simple-git-hooks": {\n' +
      '    "pre-commit": "npx lint-staged"\n' +
      "  },\n";
  return (
    simpleGitHooks +
    '  "lint-staged": {\n' +
    '    "**/*.{js,ts,svelte,json,css,html,md}": "prettier --write --ignore-unknown",\n' +
    '    "**/*.{js,ts,svelte}": "eslint --fix"\n' +
    "  },\n"
  );
}

/**
 * Builds the `scripts` body. `config.scripts` is a fragment that *starts* with a
 * comma, because the template used to hardcode `prepare` as the first entry;
 * now the first entry depends on whether the hook tooling is present, so the
 * separator is decided here.
 * @param {Object} context - Generation context
 * @param {string} scriptsFragment - Comma-led scripts fragment
 * @returns {string} JSON body for the scripts object
 */
export function buildScriptsBlock(context, scriptsFragment) {
  if (
    context.capabilities.includes("code-quality") &&
    !context.capabilities.includes("secret-scan")
  ) {
    return `"prepare": "simple-git-hooks"${scriptsFragment}`;
  }
  return scriptsFragment.replace(/^\s*,\s*/, "");
}

export function generatePackageJson(templateEngine, context) {
  const config = _getFrameworkConfig(context);
  _addNodeDevcontainerConfig(context, config);
  _addCodeQualityConfig(context, config);
  _addPlaywrightConfig(context, config);

  if (
    context.capabilities.includes("devcontainer-node") ||
    context.capabilities.includes("cloudflare-wrangler")
  ) {
    const content = templateEngine.generateFile("package-json", {
      ...context,
      scriptsBlock: buildScriptsBlock(context, config.scripts),
      hooksBlock: buildGitHooksBlock(context),
      devDependencies: config.devDependencies,
      dependencies: "",
      typeField: config.typeField,
      overrides: config.overrides,
      // Pin a working npm for projects that depend on vitest 4 (injected by
      // devcontainer-node). npm 10's arborist crashes on a fresh install of
      // those projects ('Cannot read properties of null reading edgesOut'),
      // so lock to npm 11 and enforce it via engine-strict (see .npmrc).
      // NOTE: packageManager alone does NOT switch a user's npm (corepack
      // only shims yarn/pnpm) - the devcontainer/CI must ALSO install it.
      npmPins: context.capabilities.includes("devcontainer-node")
        ? `  "packageManager": "npm@11.19.1",\n  "engines": {\n    "npm": ">=11 <12"\n  },\n`
        : "",
      projectName: context.projectName || context.name || "my-project",
    });
    return {
      filePath: "package.json",
      content,
    };
  }
}

/**
 * Generates a project .npmrc enforcing the pinned npm version for Node
 * projects that run a fresh install in a devcontainer (devcontainer-node).
 * Combined with the packageManager/engines pin this prevents the npm 10
 * arborist 'edgesOut' crash on vitest-4 projects. Returns null for projects
 * that don't need it.
 */
export function generateNpmrcFile(context) {
  if (!context.capabilities.includes("devcontainer-node")) {
    return null;
  }
  return {
    filePath: ".npmrc",
    // engine-strict makes npm refuse to install under a mismatched npm
    // (e.g. the npm 10 bundled with Node 22), failing fast with a clear
    // EBADENGINE instead of silently crashing mid-resolution.
    content: "engine-strict=true\n",
  };
}

/**
 * Generates the Python project scaffold for a devcontainer-python project:
 * a standard src-layout pyproject.toml plus minimal src/<pkg>/ and tests/
 * skeletons (memo §2.3). Returns an array of file objects; an empty array when
 * no Python devcontainer is selected.
 *
 * For a MicroPython target the deliverable is firmware, not a host package, so
 * delegation goes to {@link generateMicropythonFirmwareFiles}: the firmware
 * layout (root + `lib/`) and a pyproject whose ruff config covers it. See that
 * function for why.
 *
 * Fixes over the previous scaffold:
 * - real description (no "Generated by Project Generation Tool").
 * - pytest/ruff move to `[project.optional-dependencies] dev` (dev extras,
 *   not runtime deps) -> `pip install -e ".[dev]"` works in CI + devcontainer.
 * - `[tool.setuptools.packages.find] where = ["src"]` (src layout).
 * - standard `testpaths = ["tests"]` with `test_*.py` (no nonstandard
 *   `python_files = "*.test.py"`).
 * - scaffolds src/<pkg>/__init__.py + __main__.py and tests/test_smoke.py so
 *   `python -m <pkg>`, ruff and pytest all work with zero hand edits.
 */
export function generatePyProjectToml(context) {
  const hasPython = context.capabilities.some((c) =>
    c.startsWith("devcontainer-python"),
  );
  if (!hasPython) return [];

  // MicroPython firmware lives at the root and in lib/, and the language is the
  // board's, not the container's. A src-layout host package is the wrong shape
  // on every axis here, so it gets its own scaffold rather than a mutated one.
  if (isMicropython(context)) {
    return generateMicropythonFirmwareFiles(context);
  }

  const hasDagster = context.capabilities.includes("dagster");
  const projectName = context.projectName || context.name || "my-project";
  const distName = toDistributionName(projectName);
  const pkgName = toPythonPackageName(projectName);
  const description = (
    context.description || `A ${projectName} project generated with genproj`
  ).replace(/"/g, '\\"');

  // Round-2 fix 2: `pythonDependencies` (docker-container config) are the
  // app's runtime deps — the generator can't guess them, so they are
  // config-driven like aptPackages/envVars. Emitted into [project]
  // dependencies; dev tools (pytest, ruff) stay in the dev extra.
  const pythonDependencies = Array.isArray(
    context.configuration?.["docker-container"]?.pythonDependencies,
  )
    ? context.configuration["docker-container"].pythonDependencies
    : [];

  const deps = [...pythonDependencies];
  if (hasDagster) {
    deps.push("dagster", "dagster-webserver");
  }
  // The A2A agent is a Python service in this same image: `agent/` is served by
  // uvicorn on the official A2A SDK (`a2a-sdk`) server, and runs a Pydantic AI
  // agent. `a2a-sdk[http-server]` pins the exact SDK version the LiteLLM
  // gateway's A2A *client* uses (1.1.0) and pulls the Starlette/sse-starlette
  // (plus httpx) transport; matching the client version is the point - a newer
  // server SDK re-introduces the client/server skew this scaffold exists to
  // remove. `pydantic-ai` (the full metapackage) carries the `mcp` and `openai`
  // extras the generated agent imports. Declared here so the container's
  // `pip install .` installs them.
  const hasPydanticAgent = context.capabilities.includes("pydantic-agent");
  if (hasPydanticAgent) {
    deps.push(
      "pydantic-ai>=2.40",
      // `[http-server]` is the Starlette/sse-starlette transport; `[sqlite]` is
      // SQLAlchemy + aiosqlite for the persistent `DatabaseTaskStore` that makes
      // the transcript (and therefore history) durable across restarts. One
      // pin, so the client and server SDK versions cannot skew.
      "a2a-sdk[http-server,sqlite]==1.1.0",
      "uvicorn>=0.30",
      // The roost fleet client (agent/roost.py) speaks roost protocol v1 over a
      // long-lived outbound WebSocket. Declared explicitly rather than relying
      // on it transitively. `>=14` is the first version whose client takes the
      // `additional_headers` kwarg the client uses.
      "websockets>=14",
    );
  }
  const dependencies =
    deps.length > 0
      ? "[\n" +
        deps.map((d) => `    "${String(d).replace(/"/g, '\\"')}"`).join(",\n") +
        "\n]"
      : "[]";

  // `agent/` is the code the image runs. When a pydantic-agent is generated it
  // must be linted too, or the most protocol-sensitive module in the repo (the
  // roost client) sits in the one directory `ruff check src tests` never sees.
  // `agent` is also first-party for import sorting, since it lives beside
  // `src/` rather than under it.
  const ruffSrc = hasPydanticAgent
    ? '["src", "tests", "agent"]'
    : '["src", "tests"]';
  const ruffIsort = hasPydanticAgent
    ? `\n[tool.ruff.lint.isort]\nknown-first-party = ["agent", "${pkgName}"]\n`
    : "";

  // The pydantic-agent's runnable code lives in the top-level `agent/` package
  // (the image runs `uvicorn agent.main:app`), not under src/. Listing it
  // explicitly means `pip install -e .` / `python -m build` packages the code
  // that actually runs, AND makes `agent` importable in the test suite without a
  // sys.path shim (which ruff's E402 would otherwise flag). A project without the
  // capability keeps the plain src-layout finder.
  const setuptoolsPackages = hasPydanticAgent
    ? `[tool.setuptools]
# BOTH packages ship: the generated ${pkgName} stub under src/, and agent/ - the
# code the image runs. Packaging agent also makes it importable in tests, so the
# suite needs no sys.path shim.
packages = ["${pkgName}", "agent"]

[tool.setuptools.package-dir]
${pkgName} = "src/${pkgName}"
agent = "agent"`
    : `[tool.setuptools.packages.find]
where = ["src"]`;

  const pyproject = `[project]
name = "${distName}"
version = "0.1.0"
description = "${description}"
readme = "README.md"
requires-python = ">=3.11"
dependencies = ${dependencies}

[project.optional-dependencies]
dev = [
    "pytest>=8.0",
    "ruff>=0.4"
]

[build-system]
requires = ["setuptools>=61.0"]
build-backend = "setuptools.build_meta"

${setuptoolsPackages}

[tool.pytest.ini_options]
testpaths = ["tests"]

[tool.ruff]
src = ${ruffSrc}
# Pin the language level. Without it ruff infers target-version from
# requires-python, and target-gated rules (e.g. UP017 "use datetime.UTC") then
# switch on or off depending on how the config resolved.
target-version = "py311"

[tool.ruff.lint]
# Pin the enforced rule set. Without an explicit select the enabled set is
# whatever ruff's built-in default is for the resolved target version, which
# also drifts between ruff releases - so the same source could pass locally
# and fail in CI (or vice versa). Written down here so \`ruff check src tests\`
# is deterministic and local lint agrees with CI. Update \`select\` (or add
# \`ignore\`) deliberately when you want a different rule set.
select = ["E4", "E7", "E9", "F", "B", "I", "UP"]
${ruffIsort}`;

  const initPy = `"""${projectName} package."""

__version__ = "0.1.0"
`;

  const mainPy = `"""Default module entry point (python -m ${pkgName}).

Override the container command via the genproj docker-container "command"
configuration option (or "entrypoint") when your application needs a custom
entry point.
"""

import sys


def main() -> int:
    print(f"{__package__} is installed and importable.", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
`;

  const smokeTest = `"""Smoke test: the src-layout package installs and imports cleanly."""


def test_package_imports():
    import ${pkgName}

    assert ${pkgName}.__version__
`;

  // Round-3 fix (memo genproj-fixes-round3): when docker-container is
  // configured with a custom `command` or `entrypoint`, the app provides its
  // own entry point — do NOT emit the scaffold `__main__.py`. Regenerating a
  // project whose app had taken over `__main__.py` previously clobbered the
  // real entrypoint with this placeholder (silent breakage: `python -m <pkg>`
  // printed "installed and importable" and exited, killing the MCP stdio
  // server behind mcpo). Fresh projects without a custom command/entrypoint
  // keep the placeholder.
  const dockerConfig = context.configuration?.["docker-container"] || {};
  const hasCustomEntrypoint =
    (Array.isArray(dockerConfig.command) && dockerConfig.command.length > 0) ||
    (Array.isArray(dockerConfig.entrypoint) &&
      dockerConfig.entrypoint.length > 0);

  // A non-node frontend project gets the serving harness in `__main__.py`
  // instead of the "installed and importable" placeholder (see
  // servingHarnessSpec). A custom entry point still wins: the app owns its
  // entry point, so no scaffold (placeholder or harness) is emitted.
  const harness = servingHarnessSpec(context);

  // When an `http:/...` healthcheck is declared and no harness already answers
  // it, the generated Dockerfile's default CMD selects the streamable-http
  // transport (see capability-template-utils.js): the bare image must serve
  // HTTP for the smoke step, while a local `python -m <pkg>` still speaks stdio.
  // The scaffold therefore gains a stdio|streamable-http switch, defaulting to
  // stdio. A custom entry point wins, so no scaffold is emitted and the app
  // owns its own `__main__.py`.
  const healthPath = resolveDeclaredHealthPath(dockerConfig);
  const servesHttpByDefault =
    !hasCustomEntrypoint && !harness && healthPath !== "";
  const entryPoint = hasCustomEntrypoint
    ? null
    : harness
      ? buildPythonServingHarness(harness)
      : servesHttpByDefault
        ? buildPythonTransportEntrypoint({
            pkgName,
            port:
              dockerConfig.exposePort ??
              resolveAgentListenPort(context) ??
              3000,
            healthPath,
          })
        : mainPy;

  return [
    { filePath: "pyproject.toml", content: pyproject },
    { filePath: `src/${pkgName}/__init__.py`, content: initPy },
    ...(hasCustomEntrypoint
      ? []
      : [{ filePath: `src/${pkgName}/__main__.py`, content: entryPoint }]),
    { filePath: "tests/test_smoke.py", content: smokeTest },
  ];
}

/**
 * The Python `__main__.py` for a project that declares an `http:/...`
 * healthcheck but has no serving harness and no custom entry point (see
 * `generatePyProjectToml`).
 *
 * It exists to make the Dockerfile's default CMD valid. That CMD selects
 * `--transport streamable-http` so the bare image serves its declared
 * healthcheck (the smoke step runs the image with no command override); a local
 * client still runs `python -m <pkg>` with no arguments, which is stdio. The
 * HTTP branch is a minimal standard-library server answering the health path
 * (`{"status": "ok"}`), so the generated project keeps zero runtime
 * dependencies and the container comes up and passes its own HEALTHCHECK. The
 * wire protocol and business endpoints are the developer's to add.
 *
 * @param {{pkgName: string, port: number, healthPath: string}} spec
 * @returns {string} The `__main__.py` source
 */
export function buildPythonTransportEntrypoint({ pkgName, port, healthPath }) {
  return `"""Entry point for ${pkgName} (python -m ${pkgName}).

Transport selection: \`stdio\` (the default, so a local client can spawn the
module and inherit its own filesystem) or \`streamable-http\` (so the container
image serves HTTP and answers the \`http:/...\` healthcheck its Dockerfile
declares). The generated Dockerfile selects the HTTP transport by default; a
local client runs the module with no arguments and gets stdio.
"""

import argparse
import os
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

DEFAULT_PORT = int(os.environ.get("PORT", ${port}))
HEALTH_PATH = "${healthPath}"


class _HealthHandler(BaseHTTPRequestHandler):
    """Answer GET HEALTH_PATH with \`{"status": "ok"}\`; 404 everything else."""

    def do_GET(self):
        if self.path.split("?", 1)[0] == HEALTH_PATH:
            body = b'{"status": "ok"}'
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        self.send_error(404)

    def log_message(self, fmt, *args):
        """Keep the default one-line-per-request stderr logging quiet."""


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        prog="${pkgName}",
        description="${pkgName} entry point (stdio by default).",
    )
    parser.add_argument(
        "--transport",
        choices=["stdio", "streamable-http"],
        default="stdio",
        help="Transport to serve on (default: stdio).",
    )
    parser.add_argument(
        "--host",
        default="0.0.0.0",
        help="Bind address for streamable-http (default: 0.0.0.0).",
    )
    parser.add_argument(
        "--port",
        type=int,
        default=DEFAULT_PORT,
        help=f"Port for streamable-http (default: {DEFAULT_PORT}).",
    )
    return parser


def serve_http(host: str, port: int) -> None:
    server = ThreadingHTTPServer((host, port), _HealthHandler)
    print(f"serving http://{host}:{port}{HEALTH_PATH}", flush=True)
    server.serve_forever()


def main() -> int:
    args = build_parser().parse_args()
    if args.transport == "streamable-http":
        serve_http(args.host, args.port)
        return 0
    print(f"{__package__} is installed and importable.", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
`;
}

/**
 * The Python half of the serving harness (see `servingHarnessSpec`).
 *
 * It is the smallest server that honours the container contract the generated
 * Dockerfile declares - binds the exposed port, answers the healthcheck, serves
 * the built frontend, 404s everything else - and it uses the **standard
 * library only** (`http.server`). That keeps the generated project's runtime
 * dependencies at zero and means there is nothing to resolve at build time.
 * The wire protocol and business endpoints are the developer's to add.
 *
 * @param {{port: number, staticDirectory: string, healthPath: string}} harness
 * @returns {string} The `__main__.py` source
 */
export function buildPythonServingHarness(harness) {
  return `"""Serving harness (generated by genproj).

Binds 0.0.0.0:${harness.port}, answers GET ${harness.healthPath} with 200 and a
JSON body ({"status": "ok"}), and serves the built frontend from
${harness.staticDirectory}. This is the *harness* genproj guarantees: the
container comes up, serves the UI, and passes its own HEALTHCHECK. The wire
protocol and business endpoints are yours.

READ THIS BEFORE ADDING AN APP. The image runs \`python -m <pkg>\`, which is
THIS module. If you add a web app beside it (app.py / api.py / server.py, with a
module-level \`app\` or a \`create_app()\` factory), this harness does not import
it - the container keeps serving only the frontend and the health path, and
every real route answers 404 while the healthcheck stays green. To serve your
app instead, either replace this module, or set \`docker-container.command\` in
the generation configuration to your server

    "command": ["uvicorn", "<pkg>.app:app", "--host", "0.0.0.0", "--port", "${harness.port}"]

(genproj then stops emitting this file, so regeneration cannot clobber it).
As a backstop this module refuses to start when it can see such an app module,
rather than masquerading as a server that answers 404.

Standard library only, so the generated project keeps zero runtime
dependencies.
"""

import importlib
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

DEFAULT_PORT = ${harness.port}
HEALTH_PATH = "${harness.healthPath}"
# JSON, not a bare "ok": Homepage's \`customapi\` widget parses the health body
# as JSON, so a plain-text reply makes the dashboard tile error.
HEALTH_BODY = b'{"status": "ok"}'
STATIC_DIR = Path("${harness.staticDirectory}")


class Handler(SimpleHTTPRequestHandler):
    """Serve STATIC_DIR, with the health path answered by hand."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(STATIC_DIR), **kwargs)

    def do_GET(self):
        if self.path.split("?", 1)[0] == HEALTH_PATH:
            body = HEALTH_BODY
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()

    def log_message(self, fmt, *args):
        """Keep the default one-line-per-request stderr logging quiet."""


APP_MODULE_NAMES = ("app", "api", "server")


def find_app_module() -> str | None:
    """Name of a sibling web-app module this harness does not serve, if any.

    Detection is by file presence, not import: an app module that itself fails
    to import must not be mistaken for "no app" (that is the silent 404 this
    guard exists to prevent). \`app\`, \`api\` and \`server\` are the conventional
    names; a custom one is invisible here, which is why the module docstring
    states the rule as well as enforcing the common case.
    """
    package = __package__
    if not package:
        return None
    here = Path(__file__).resolve().parent
    for name in APP_MODULE_NAMES:
        if not here.joinpath(f"{name}.py").exists():
            continue
        try:
            module = importlib.import_module(f"{package}.{name}")
        except Exception as exc:  # noqa: BLE001 - report the app's own failure
            raise SystemExit(
                f"found {package}.{name} but importing it failed: {exc}"
            ) from exc
        if getattr(module, "app", None) is not None or callable(
            getattr(module, "create_app", None)
        ):
            return name
    return None


def main() -> int:
    app_module = find_app_module()
    if app_module is not None:
        raise SystemExit(
            f"{__package__}.{app_module} defines a web app, but the image runs "
            f"this generated static harness, which serves only the frontend "
            f"and {HEALTH_PATH}. Refusing to start with every real route "
            f"answering 404. Serve the app instead: set docker-container.command "
            f'to ["uvicorn", "{__package__}.{app_module}:app", "--host", '
            f'"0.0.0.0", "--port", "{DEFAULT_PORT}"], or replace this module.'
        )
    port = int(os.environ.get("PORT", DEFAULT_PORT))
    server = ThreadingHTTPServer(("0.0.0.0", port), Handler)
    print(f"serving {STATIC_DIR} on http://0.0.0.0:{port}", flush=True)
    server.serve_forever()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
`;
}

/**
 * Generates the MicroPython firmware scaffold: a root-level entry point and
 * config, a `lib/` for importable modules, and a pyproject.toml shaped for
 * linting firmware rather than for building a host package.
 *
 * Why the layout is root + `lib/`: the on-device importer resolves modules
 * from the filesystem root and from `lib/` (which is on the board's
 * `sys.path`). Nothing is ever imported from `src/`, so the src-layout
 * scaffold the host-package path emits would leave 100% of the firmware
 * unlinted while `ruff check src tests` reported green on an empty tree.
 *
 * Why `pip install -e ".[dev]"` still works: the devcontainer's post-create
 * hook uses that command to install the lint tooling (ruff ships in the dev
 * extra). The project has no packages to install — `[tool.setuptools]` is
 * pinned to `packages = []` — so the editable install succeeds and installs
 * only the tools, without pretending the firmware is an installable package.
 *
 * Why the lint target is `py37`: the board runs MicroPython 1.19.1, roughly
 * CPython 3.4, but ruff's lowest `target-version` is `py37`. `py37` is the
 * floor, not a match — it rejects 3.8+ syntax but still accepts 3.5–3.7
 * constructs the board may not parse. The README's "Linting firmware" section
 * states that residual gap rather than hiding it behind a value that looks
 * right.
 *
 * @param {Object} context - Generation context
 * @returns {Object[]} File objects for the firmware scaffold
 */
export function generateMicropythonFirmwareFiles(context) {
  const projectName = context.projectName || context.name || "my-project";
  const distName = toDistributionName(projectName);
  const description = (
    context.description || `A ${projectName} project generated with genproj`
  ).replace(/"/g, '\\"');
  const board = context.configuration?.micropython?.board || "other";
  const chip = resolveMicropythonChip(context);

  const pyproject = `[project]
name = "${distName}"
version = "0.1.0"
description = "${description}"
readme = "README.md"
dependencies = []

[project.optional-dependencies]
dev = [
    "ruff>=0.4"
]

[build-system]
requires = ["setuptools>=61.0"]
build-backend = "setuptools.build_meta"

# This is firmware, not a host package: MicroPython resolves modules from the
# filesystem root and lib/. The setuptools config exists only so the
# devcontainer's \`pip install -e ".[dev]"\` installs the lint tooling; it
# deliberately packages nothing.
[tool.setuptools]
packages = []

[tool.ruff]
# ruff lints the whole repository (run \`ruff check .\`), so firmware at the
# root (main.py, config.py) and in lib/ is covered. \`src\` is only ruff's
# first-party import resolver, not the set of files it checks.
src = [".", "lib"]

# The board runs MicroPython 1.19.1 (roughly CPython 3.4). py37 is ruff's
# lowest supported target, so it is the floor, NOT a match: it rejects 3.8+
# syntax (walrus, positional-only params, match) but still accepts 3.5-3.7
# constructs (f-strings, async/await, variable annotations) that this board
# may not parse. See the README section "Linting firmware".
target-version = "py37"
`;

  const mainPy = `"""Firmware entry point.

MicroPython runs this file on boot. Imports resolve from the filesystem root
and from lib/, so reusable modules live in lib/ and are imported by their
module name (see lib/example.py).
"""

import config
from example import describe_board


def main():
    print(describe_board(config.BOARD))


if __name__ == "__main__":
    main()
`;

  const configPy = `"""Board configuration.

Keep tunables here rather than hard-coding them across modules.
"""

# Board this firmware targets (see the README for how it is driven).
BOARD = "${board}"

# RP2 silicon variant this build is for (rp2040 | rp2350 | unknown). Selected
# with the BOARD but on a separate axis: the MicroPython .uf2 is chosen by
# chip, and one product can ship with more than one variant (a Galactic
# Unicorn has been sold as both an RP2040 and a Pico 2 W / RP2350 carrier).
# Confirm it from the board's own banner, never from the USB PID.
CHIP = "${chip}"
`;

  const libExample = `"""Example firmware module.

Anything importable from firmware lives in lib/, which is on the board's
import path. Keep hardware access (machine, neopixel, ...) inside functions so
the module stays importable for linting and host-side tests.
"""


def describe_board(board):
    return "board: " + board
`;

  return [
    { filePath: "pyproject.toml", content: pyproject },
    { filePath: "main.py", content: mainPy },
    { filePath: "config.py", content: configPy },
    { filePath: "lib/example.py", content: libExample },
  ];
}

/**
 * Generates the root README.md (memo §2.5). Language-aware quickstart: pip
 * install -e ".[dev]" + pytest/ruff for Python, npm install + dev for Node.
 * Points to deploy/README.md when docker-container is selected.
 * @param {Object} context - Generation context
 * @returns {Object} README file object
 */
/**
 * Whether `capabilityId` depends on `dependencyId` directly or transitively.
 * @param {string} capabilityId
 * @param {string} dependencyId
 * @param {Set<string>} [seen]
 * @returns {boolean}
 */
function dependsOnCapability(capabilityId, dependencyId, seen = new Set()) {
  if (seen.has(capabilityId)) return false;
  seen.add(capabilityId);
  const capability = capabilities.find((c) => c.id === capabilityId);
  for (const dependency of capability?.dependencies ?? []) {
    if (dependency === dependencyId) return true;
    if (dependsOnCapability(dependency, dependencyId, seen)) return true;
  }
  return false;
}

export function generateReadmeFile(context) {
  const projectName = context.projectName || context.name || "my-project";
  const description =
    context.description || `A ${projectName} project generated with genproj`;
  const hasDocker = context.capabilities.includes("docker-container");
  const language = resolveProjectLanguage(context);
  // D3: Ruff runs in CI only when a CI capability was actually selected. The
  // rendered capability copy says so only then, so the README never promises a
  // pipeline the repo does not have.
  const hasCiCapability = context.capabilities.some((id) =>
    ["circleci", "buildkite"].includes(id),
  );

  // A capability that a selected superset both *provides the same contribution
  // as* and *depends on* is implied by that superset, so it is not listed as a
  // separate choice (SvelteKit provides `frontend` and depends on `svelte`, so a
  // SvelteKit project does not read as two frameworks). Narrow by design: it
  // only suppresses a dependency that is itself a contribution of the dependent.
  const listedCapabilities = (context.capabilities || []).filter((id) => {
    const provided = new Set(
      (capabilities.find((c) => c.id === id)?.provides ?? []).map(
        (entry) => entry.type,
      ),
    );
    if (provided.size === 0) return true;
    const subsumed = context.capabilities.some((otherId) => {
      if (otherId === id) return false;
      const shares = (
        capabilities.find((c) => c.id === otherId)?.provides ?? []
      ).some((entry) => provided.has(entry.type));
      return shares && dependsOnCapability(otherId, id);
    });
    return !subsumed;
  });

  const capabilitiesSection =
    listedCapabilities.length > 0
      ? `## Capabilities

This project includes the following capabilities:

${listedCapabilities
  .map((id) => {
    const cap = capabilities.find((c) => c.id === id);
    if (!cap) return `- ${id}`;
    const ciNote =
      id === "code-quality-python" && hasCiCapability
        ? " The generated CI pipeline also runs `ruff check`."
        : "";
    return `- **${cap.name}**: ${cap.description}${ciNote}`;
  })
  .join("\n")}
`
      : "";

  const pythonQuickstart = `## Setup

1. Clone the repository
2. Create a virtualenv and install the package with dev extras:

   \`\`\`bash
   python3 -m venv .venv
   . .venv/bin/activate
   pip install -e ".[dev]"
   \`\`\`

3. Run the checks:

   \`\`\`bash
   ${ruffCheckCommand(context)}
   pytest -v
   \`\`\`
`;

  // A MicroPython project's source runs on the board, not the host: there is
  // no installable package to `pip install`, and no host interpreter that can
  // import hardware modules, so the host-package quickstart would be wrong on
  // every line. Name the firmware commands instead.
  const micropythonQuickstart = `## Setup

1. Clone the repository and open it in the devcontainer — the MicroPython
   toolchain lives inside it (there is no host-side install to keep in sync).
2. Run the linter over the firmware:

   \`\`\`bash
   ruff check .
   \`\`\`

Firmware runs on the board, not on the host, so there is no host test step —
see "MicroPython board" for flashing and running it.
`;

  const rustQuickstart = `## Setup

1. Clone the repository
2. Build and run the checks:

   \`\`\`bash
   cargo build
   cargo test
   \`\`\`
`;

  // genproj generates a Java devcontainer and no build system, so there is no
  // build or test command to name here - say that rather than the node
  // quickstart, which would be wrong in every line.
  const javaQuickstart = `## Setup

1. Clone the repository
2. Add your build system (\`pom.xml\` or \`build.gradle\`) and its build/test
   commands - genproj generates a Java devcontainer, not a build system.
`;

  const nodeQuickstart = `## Setup

1. Clone the repository
2. Install dependencies:

   \`\`\`bash
   npm install
   \`\`\`

3. Run the dev server:

   \`\`\`bash
   npm run dev
   \`\`\`
`;

  const quickstarts = {
    python: pythonQuickstart,
    rust: rustQuickstart,
    java: javaQuickstart,
  };
  const quickstart = isMicropython(context)
    ? micropythonQuickstart
    : Object.hasOwn(quickstarts, language)
      ? // eslint-disable-next-line security/detect-object-injection
        quickstarts[language]
      : nodeQuickstart;

  // Name the CI provider that actually publishes the image. Buildkite wins
  // when both are selected, mirroring the deploy runbook, so a
  // buildkite-selected README never points at a CircleCI pipeline. With no CI
  // capability the image is built by hand, and the runbook says so.
  const ciProviderLabel = context.capabilities.includes("buildkite")
    ? "Buildkite"
    : context.capabilities.includes("circleci")
      ? "CircleCI"
      : "docker buildx";
  const deploySection = hasDocker
    ? `## Deployment

See \`deploy/README.md\` for the deployment runbook (${ciProviderLabel} -> GHCR ->
Watchtower -> Docker host). Deploy with:

\`\`\`bash
docker compose up -d
\`\`\`
`
    : "";

  // Round-5 (memo genproj-fixes-round5): document the one-time doppler setup
  // (the CLI is installed in the devcontainer; first use must link it).
  // Round-7 (memo Gi8CN7XqpH6CxFAc2YUJsK): document env>yaml precedence and
  // manual provisioning so a wrong-project resolution is never a mystery.
  // Doppler scaling memo (memos/doppler-scaling): repos default to the shared
  // `common` project; projectStrategy: 'new' opts into a dedicated project.
  const dopplerSection = context.capabilities.includes("doppler")
    ? (() => {
        const { project: dopplerProject, strategy } =
          resolveDopplerTarget(context);
        const provisioning =
          strategy === "new"
            ? `This project uses Doppler for secrets in its own \`${dopplerProject}\` project.
First use (links the project and \`dev\` config):

\`\`\`bash
doppler setup --project ${dopplerProject} --config dev
\`\`\`

If the project does not exist in your Doppler workplace yet, create it first:

\`\`\`bash
doppler projects create ${dopplerProject}
doppler configs create dev --project ${dopplerProject}
\`\`\``
            : `This project uses Doppler for secrets from the shared \`common\` project
(config \`dev\`) — no per-repo Doppler project is created. First use (links
the shared project and \`dev\` config):

\`\`\`bash
doppler setup --project common --config dev
\`\`\`

If your repo needs app-specific secrets that shouldn't live in the shared
\`common\` project, regenerate it with the doppler capability set to
\`projectStrategy: "new"\` to get a dedicated project.`;
        return `## Doppler

${provisioning}

The Doppler CLI is installed in the devcontainer — it must be on PATH for the
VS Code extension and \`doppler run\` to work. Auth is persisted via the host
\`~/.doppler\` bind-mount.

### Env-var precedence (read this if \`doppler run\` hits the wrong project)

Doppler resolves its target as **environment variables > \`doppler.yaml\` >
\`~/.doppler\` scoped config**. If your shell — or the session that launched
the devcontainer (e.g. an agent runtime) — exports \`DOPPLER_PROJECT\` /
\`DOPPLER_CONFIG\` / \`DOPPLER_ENVIRONMENT\`, those silently override this
repo's \`doppler.yaml\` and every \`doppler\` command targets the wrong
project. The devcontainer's post-create setup pins this repo's context
(\`${dopplerProject}\`/\`dev\`) in \`~/.bashrc\` and \`~/.zshrc\` and warns at
setup if resolution still mismatches. To force the correct context manually:

\`\`\`bash
unset DOPPLER_PROJECT DOPPLER_CONFIG DOPPLER_ENVIRONMENT
doppler setup --no-interactive --project ${dopplerProject} --config dev
\`\`\`
`;
      })()
    : "";

  // container-agent: the project's own agent is a thing the reader has to be
  // able to operate (start/stop/status) and to know the name of, because that
  // name is how the hub and every peer address it. The name is derived, so the
  // README states it rather than making the reader re-derive it.
  const containerAgentSection = context.capabilities.includes("container-agent")
    ? (() => {
        const agentName = `${projectName}-dev`;
        return `## The container's agent

This devcontainer brings up its own \`a2a-goose\` agent, registered in the hub as
\`${agentName}\` - one agent per repo, so a restart reclaims the same entry
instead of adding a second one. Turns are billed through the LiteLLM proxy
configured in Doppler (\`LITELLM_BASE_URL\`).

\`\`\`bash
scripts/agent-dev.sh start    # write secrets + config, fetch the launcher, run it
scripts/agent-dev.sh status   # running or not, the card URL, the log tail
scripts/agent-dev.sh stop     # SIGTERM, wait for a clean deregister, confirm gone
\`\`\`

\`start\` runs from the devcontainer's post-start hook, so the agent is normally
already up when you arrive. It fails open: with no network on a first start it
prints why it did not start and leaves the project usable. Secrets come from
Doppler into \`~/.config/a2a-goose/env\` (mode 0600) and never into the image or
\`containerEnv\`.
`;
      })()
    : "";

  // micropython: the board workflow carries three facts a reader cannot
  // rediscover cheaply -- the exact MicroPython build for the board, that
  // access is exclusive, and that the device grant is deliberately broad. The
  // grant's breadth is security-relevant, so the README states it plainly
  // rather than letting it be discovered by accident (capability spec §3e/§5).
  const micropythonSection = context.capabilities.includes("micropython")
    ? (() => {
        const micropythonConfig = context.configuration?.micropython || {};
        const board = micropythonConfig.board || "other";
        const chip = resolveMicropythonChip(context);
        // Product and chip are separate axes: the product names the hardware,
        // the chip selects the .uf2, and one product can ship with more than
        // one RP2 variant. The board line is therefore a name with no chip
        // baked in, and the chip line is derived from the `chip` axis (or the
        // Pico products' definitional chip), never from the product label.
        const boardNotes = {
          "pico-w": "This repo targets the **Raspberry Pi Pico W**.",
          "pico-2-w": "This repo targets the **Raspberry Pi Pico 2 W**.",
          "galactic-unicorn":
            "This repo targets the **Pimoroni Galactic Unicorn**. Its firmware lives at https://github.com/pimoroni/unicorn. The Galactic Unicorn has shipped with both RP2040 and RP2350 silicon, so this product name does **not** decide the chip - that is recorded separately below.",
          other: "This repo targets a MicroPython board.",
        };
        const chipNotes = {
          rp2040:
            "**Chip / build:** **RP2040** - install the **Pico W / RP2040** MicroPython build (`RPI_PICO_W`). A Pico 2 W (RP2350) build will not run on it.",
          rp2350:
            "**Chip / build:** **RP2350** - install the **Pico 2 W / RP2350** MicroPython build. A Pico W (RP2040) build will not run on it.",
          unknown:
            "**Chip / build:** not recorded for this repo - read it from the board before choosing a `.uf2` (below). The RP2040 and RP2350 builds are **not interchangeable**.",
        };
        return `## MicroPython board

${boardNotes[board] || boardNotes.other}

${chipNotes[chip] || chipNotes.unknown}

### Read the chip from the board, not the cable

The RP2 variant is the one thing here that must not be guessed. It is **not**
in the product name, it is **not** implied by the USB PID - \`2e8a:0005\`
identifies the MicroPython CDC firmware class and says nothing about whether
the silicon is RP2040 or RP2350. Ask the board:

\`\`\`bash
mpremote connect "$(scripts/find-board.sh)" exec 'import os; print(os.uname().machine)'
# e.g. "Raspberry Pi Pico W with RP2040"
\`\`\`

If that line and the \`chip\` in this repo's generator configuration disagree,
believe the board. Choosing the wrong \`.uf2\` fails at flash time with no
warning that the product name was ever the cause.

The toolchain lives **inside the devcontainer** — there is no host-side install
to keep in sync. OrbStack forwards the board's CDC-ACM REPL into the Linux VM
**automatically**, so you do **not** need \`orb usb attach\` for this device. A
container, however, only sees the node when the device is granted explicitly,
which this devcontainer does.

The board keeps its macOS node name inside the container
(\`/dev/tty.usbmodem<serial>\`), which **changes with the USB port**, so never
hard-code it. Resolve it at runtime:

\`\`\`bash
mpremote connect "$(scripts/find-board.sh)" exec 'print(1+1)'   # smoke test -> 2
\`\`\`

\`scripts/find-board.sh\` enumerates candidate ports and **probes** each one (a
MicroPython REPL answers immediately) rather than guessing from a count; more
than one \`tty.usbmodem\` node can be present.

### Access is exclusive

While the container holds the port, host tools such as Thonny (or a host-side
\`mpremote\`) cannot open it, and vice versa. Close Thonny before probing from
the container. The port is released when the container stops.

### The device grant is deliberately broad

This devcontainer grants the whole character-device cgroup class
(\`--device-cgroup-rule=c *:* rmw\`) and binds the host \`/dev\` in
(\`--volume=/dev:/dev\`). That is **not** scoped to the serial port: the
container can open any host character device. Scoping it is not expressible —
OrbStack assigns the node a *dynamic* character major, and the rule grammar
accepts only a single major or \`*\`, never a range or list — so a guessed
major fails with a silent \`EPERM\` on a node that looks perfectly present. It
is still strictly narrower than \`--privileged\`; set \`deviceAccess:
"privileged"\` only if the cgroup-rule mechanism stops working on a future
OrbStack. To pin a single node by hand (and accept that the devcontainer only
opens while the board is attached), replace the two runArgs with
\`--device=/dev/tty.usbmodem<serial>\`.
`;
      })()
    : "";

  // micropython: ruff's target-version cannot reach the board's language, so
  // the README states the residual gap instead of letting a green lint read as
  // a guarantee the board can parse the code. Firmware lives at the root and
  // in lib/, so the lint command covers the whole repository.
  const micropythonLintingSection = context.capabilities.includes("micropython")
    ? `## Linting firmware

Firmware is linted with \`${ruffCheckCommand(context)}\`, which covers the
repository root (\`main.py\`, \`config.py\`) and \`lib/\`.

Ruff cannot be told to target the board's MicroPython version. This board runs
**MicroPython 1.19.1**, whose language is roughly **CPython 3.4**, but ruff's
lowest \`target-version\` is **py37** — that is what \`pyproject.toml\` sets. The
lint is therefore a **floor, not a guarantee**:

- ruff **does** reject syntax newer than py37 — the walrus operator (\`:=\`),
  positional-only \`/\` parameters, and \`match\` statements.
- ruff **does not** reject 3.5–3.7 constructs the board may not parse —
  f-strings, \`async\`/\`await\`, variable annotations, and numeric underscores.

Keep firmware inside MicroPython's supported subset: a green ruff run alone
does not prove the board will parse the code.
`
    : "";

  // secret-scan: the one thing a reader must know BEFORE the first finding is
  // that a finding means rotate. A scanner added to a repo whose key is live is
  // a monitor on an open door, so this section is deliberately blunt.
  const secretScanSection = context.capabilities.includes("secret-scan")
    ? `## Secret scanning

Every commit is scanned for credentials by \`gitleaks\`, and CI scans the
**full history**. The local hook is convenience; CI is the gate you cannot skip
with \`git commit --no-verify\`.

\`\`\`bash
scripts/setup-git-hooks.sh   # installs gitleaks and sets core.hooksPath
\`\`\`

If a commit is blocked, **rotate the credential first** — a finding means it may
already be exposed. Then remove it from the staged changes and commit again.

Only for a verified false positive, add its fingerprint to \`.gitleaksignore\`,
which is a committed and reviewable diff. Never bypass the hook with
\`--no-verify\`: it leaves no record and the next commit is unscanned too.

This is detection, not storage (Doppler holds secrets) and not rotation (that is
a human step). Allowlist edits in \`.gitleaks.toml\` are reviewable changes on
purpose.
`
    : "";

  // check:ui is emitted for EVERY frontend, independent of playwright: the
  // script ships with sveltekit/svelte alone, so gating its documentation on
  // playwright left a sveltekit-only project with the script and no way to
  // learn what it talks to. The default target is the preview server;
  // UI_BASE_URL is the dev-server escape hatch.
  const uiCheckSection = hasFrontend(context)
    ? (() => {
        const frontendDir = sveltePrefix(context) || ".";
        const cd = sveltePrefix(context) ? `cd ${frontendDir}\n` : "";
        return `## Checking the UI (\`npm run check:ui\`)

\`npm run check:ui\` runs \`scripts/ui-check.mjs\` against a server you start
yourself. It fetches the page and asserts on the returned HTML (tier 1), then —
if a shared Chrome DevTools endpoint answers — loads the page in a real browser
and reports console errors, uncaught exceptions, failed requests, element
visibility and horizontal overflow (tier 2). The output always names the tier
that actually ran.

The default target is the **preview server**, which serves the built app on
\`127.0.0.1:4173\` — build first, then preview in one terminal and check in
another:

\`\`\`sh
${cd}npm run build
npm run preview      # leave it running
npm run check:ui     # in another terminal
\`\`\`

\`UI_BASE_URL\` points the check at a different origin, e.g. a dev server:
\`UI_BASE_URL=http://127.0.0.1:5173 npm run check:ui\` (vite dev's default port).
`;
      })()
    : "";

  // playwright: the e2e config deliberately has no `webServer` block (it would
  // be wrong for a non-node primary language), so the README has to say how to
  // start the server by hand and which browser tier a run used. Dev uses the
  // shared Chrome over CDP when it answers; CI downloads chromium itself.
  const playwrightSection =
    context.capabilities.includes("playwright") && hasFrontend(context)
      ? (() => {
          const frontendDir = sveltePrefix(context) || ".";
          const cd = sveltePrefix(context) ? `cd ${frontendDir}\n` : "";
          return `## End-to-end tests (Playwright)

The e2e suite lives in \`${sveltePrefix(context)}tests/e2e/\` and runs against
a server you start yourself — the config has **no \`webServer\` block**, because
this project's server is not necessarily Node:

\`\`\`sh
${cd}npm run preview     # serves the built app on 127.0.0.1:4173
npm run test:e2e      # Playwright, in another terminal
\`\`\`

Point \`UI_BASE_URL\` at a different origin if your server listens elsewhere.

The fixtures are hybrid. The shared browser lives on the Mac host, and these
tests run inside the devcontainer, so the container reaches it at
\`0.250.250.254:9222\` (OrbStack's fixed host alias). If that browser answers, the
suite drives it and leaves it running; set \`PLAYWRIGHT_CDP_URL\` to override the
address. Otherwise the suite falls back to a bundled Chromium. Note that
\`127.0.0.1:9222\` is the browser on the Mac itself — correct only when the suite
is run directly on the Mac, not inside the container. Each run prints which tier
it used — a pass on the fallback is not a pass against the shared browser. CI
installs the bundled Chromium, so a CI run is always the fallback tier.
`;
        })()
      : "";

  // The serving harness is the container's entry point, and adding an app
  // beside it does NOT wire it in. Say so here, where a backend developer
  // looks first, not only in the harness docstring they meet after a 404.
  const harness = servingHarnessSpec(context);
  const servingSection = harness
    ? `## Serving your application

The container runs \`python -m <pkg>\`, i.e. the generated harness
\`src/<pkg>/__main__.py\`. It serves the built frontend and the health path and
answers **404 for everything else**. That is correct for the fresh scaffold: it
has no application yet.

Adding an app module (\`app.py\` / \`api.py\` / \`server.py\`) does **not** change
the entry point. If you do that, the page keeps working, every \`/api\` route
answers 404, and the healthcheck stays green — a container that looks healthy
and serves no application. The generated harness refuses to start when it can
see such a module, so the mistake fails CI instead of shipping. To serve the
app, declare it (regeneration then keeps your entry point, rather than
overwriting it):

\`\`\`json
"docker-container": {
  "command": ["uvicorn", "<pkg>.app:app", "--host", "0.0.0.0", "--port", "${harness.port}"]
}
\`\`\`

Paths worth asserting in CI belong in \`docker-container.smokePaths\` (the smoke
step already checks that the image becomes healthy and that \`/\` answers).
`
    : "";

  const content = `# ${projectName}

${description}

${capabilitiesSection}
${quickstart}
${servingSection}
${secretScanSection}
${dopplerSection}
${deploySection}
${containerAgentSection}
${micropythonSection}
${micropythonLintingSection}
${uiCheckSection}
${playwrightSection}
## Generated by genproj

This project was generated using the genproj tool.
`;

  return {
    filePath: "README.md",
    // Empty optional sections (doppler/deploy) leave 2+ blank lines behind;
    // collapse to a single blank line so prettier --check passes.
    content: content
      .replace(/\n{3,}/g, "\n\n")
      .replace(/^\n+/, "")
      .replace(/\n+$/, "\n"),
  };
}

function pushWranglerFiles(
  templateEngine,
  context,
  files,
  projectName,
  compatibilityDate,
) {
  const hasDoppler = context.capabilities.includes("doppler");
  const hasSvelteKit = context.capabilities.includes("sveltekit");
  // Doppler scaling memo: the doppler project is `common` by default.
  const dopplerProject = resolveDopplerTarget(context).project;
  const wranglerConfig = context.configuration?.["cloudflare-wrangler"] || {};
  const isRustWorker = wranglerConfig.workerType === "rust";

  let mainEntryPoint = "src/index.js";
  if (hasSvelteKit) {
    mainEntryPoint = ".svelte-kit/cloudflare/_worker.js";
  } else if (isRustWorker) {
    mainEntryPoint = "build/worker/index.js";
  }

  const assetsConfig = hasSvelteKit
    ? ',\n\t"assets": {\n\t\t"binding": "ASSETS",\n\t\t"directory": ".svelte-kit/cloudflare"\n\t}'
    : "";

  const buildConfig = isRustWorker
    ? ',\n\t"build": {\n\t\t"command": "cargo install -q worker-build && worker-build --release"\n\t}'
    : "";

  files.push({
    filePath: "scripts/run-wrangler-dev.sh",
    content: templateEngine.generateFile("scripts-run-wrangler-dev-sh", {
      ...context,
      projectName,
      dopplerProject,
    }),
  });

  if (hasDoppler) {
    files.push(
      {
        filePath: "wrangler.template.jsonc",
        content: templateEngine.generateFile("wrangler-template-jsonc", {
          ...context,
          projectName,
          compatibilityDate,
          mainEntryPoint,
          assetsConfig,
          buildConfig,
        }),
      },
      {
        filePath: "scripts/setup-wrangler-config.sh",
        content: templateEngine.generateFile(
          "scripts-setup-wrangler-config-sh",
          context,
        ),
      },
    );
  } else {
    files.push({
      filePath: "wrangler.jsonc",
      content: templateEngine.generateFile("wrangler-jsonc", {
        ...context,
        projectName,
        compatibilityDate,
        mainEntryPoint,
        assetsConfig,
        buildConfig,
      }),
    });
  }
}

export function generateCloudLoginFiles(templateEngine, context) {
  const files = [];
  const hasWrangler = context.capabilities.includes("cloudflare-wrangler");
  const hasDoppler = context.capabilities.includes("doppler");
  const hasGoogleCloud = context.capabilities.includes("google-cloud");
  const hasDevcontainer = context.capabilities.some((c) =>
    c.startsWith("devcontainer-"),
  );

  if (!hasWrangler && !hasDoppler && !hasGoogleCloud && !hasDevcontainer)
    return files;

  const projectName = context.projectName || context.name || "my-project";
  const compatibilityDate = new Date().toISOString().split("T")[0];

  // Doppler scaling memo (memos/doppler-scaling): the doppler project a
  // repo points at is `common` by default (projectStrategy: 'new' opts into
  // a dedicated project). All doppler CLI references in the login/setup
  // scripts must use the RESOLVED project, not the repo name.
  const dopplerProject = resolveDopplerTarget(context).project;

  // cloud_login.sh
  const dopplerLogin = hasDoppler
    ? DOPPLER_LOGIN_SCRIPT.replaceAll(
        "{{dopplerProject}}",
        () => dopplerProject,
      )
    : "";

  const wranglerLogin = hasWrangler
    ? WRANGLER_LOGIN_SCRIPT.replaceAll(
        "{{dopplerProject}}",
        () => dopplerProject,
      )
    : "";

  const setupWrangler =
    hasDoppler && hasWrangler
      ? SETUP_WRANGLER_SCRIPT.replaceAll(
          "{{dopplerProject}}",
          () => dopplerProject,
        )
      : "";

  const googleCloudLogin = hasGoogleCloud
    ? `gcloud auth login && gcloud config set project ${projectName}`
    : "";

  const tailscaleLogin = hasDevcontainer
    ? TAILSCALE_LOGIN_SCRIPT(projectName)
    : "";

  files.push({
    filePath: "scripts/cloud_login.sh",
    content: templateEngine.generateFile("scripts-cloud-login-sh", {
      ...context,
      tailscaleLogin,
      dopplerLogin,
      wranglerLogin,
      setupWrangler,
      googleCloudLogin,
    }),
  });

  if (hasWrangler) {
    pushWranglerFiles(
      templateEngine,
      context,
      files,
      projectName,
      compatibilityDate,
    );
  }

  if (hasWrangler && hasDoppler) {
    files.push({
      filePath: "scripts/sync-doppler-secrets.sh",
      content: templateEngine.generateFile("scripts-sync-doppler-secrets-sh", {
        ...context,
        projectName,
        dopplerProject,
      }),
    });
  }

  return files;
}

export function generateGitignoreFile(templateEngine, context) {
  const hasDoppler = context.capabilities.includes("doppler");
  const hasWrangler = context.capabilities.includes("cloudflare-wrangler");
  const hasPython = context.capabilities.some((c) =>
    c.startsWith("devcontainer-python"),
  );
  const hasJava = context.capabilities.some((c) =>
    c.startsWith("devcontainer-java"),
  );
  const hasDagster = context.capabilities.includes("dagster");

  let wranglerIgnore = "";
  if (hasWrangler) {
    wranglerIgnore = "\n# Cloudflare Wrangler\n.wrangler";
    if (hasDoppler) {
      wranglerIgnore += "\nwrangler.jsonc";
    }
  }

  let pythonIgnore = hasPython
    ? "\n# Python\n__pycache__/\n*.py[cod]\n*$py.class\n.venv\nvenv/\n*.manifest\n*.egg-info/"
    : "";

  if (hasDagster) {
    pythonIgnore += "\n\n# Dagster\n.tmp_dagster*";
  }
  const javaIgnore = hasJava
    ? "\n# Java\n*.class\n*.log\n*.ctxt\n.mtj.tmp/\n*.jar\n*.war\n*.nar\n*.ear\n*.zip\n*.tar.gz\n*.rar\ntarget/"
    : "";

  const wranglerConfig = context.configuration?.["cloudflare-wrangler"] || {};
  const isRustWorker = hasWrangler && wranglerConfig.workerType === "rust";
  const hasRust =
    context.capabilities.some((c) => c.startsWith("devcontainer-rust")) ||
    isRustWorker;
  // The lockfile is deliberately NOT ignored: the generated pipeline builds
  // with `cargo build --locked`, which fails outright when Cargo.lock is
  // missing, so a repo that ignored it could never pass its own build.
  const rustIgnore = hasRust
    ? "\n# Rust\ntarget/\n**/target/\n.rustc_info.json\n**/.rustc_info.json"
    : "";

  return {
    filePath: ".gitignore",
    content: templateEngine.generateFile("gitignore", {
      ...context,
      wranglerIgnore,
      pythonIgnore,
      javaIgnore,
      rustIgnore,
    }),
  };
}

/**
 * `scripts/ui-check.mjs`: a deterministic text verdict for a running dev
 * server, so checking a page does not need a screenshot plus a vision model.
 * Emitted from the project-level file list (not `capabilityTemplates`) so it
 * always lands at the repository root — a capability template for a `frontend`
 * capability would move it under the Svelte directory (`web/`) in a non-node
 * project, and this is a project tool rather than a frontend asset.
 * @param {TemplateEngine} templateEngine Initialised engine.
 * @returns {{filePath: string, content: string}} Generated file.
 */
export function generateUiCheckScript(templateEngine) {
  return {
    filePath: "scripts/ui-check.mjs",
    content: templateEngine.generateFile("ui-check-mjs", {}),
  };
}

export function generatePrettierIgnoreFile() {
  // Generated infra files are machine output (or build templates) and are
  // excluded from `prettier --check` so a generated project's lint step
  // passes. `.agents/` holds MCP config + proxy scripts; the wrangler
  // template JSONC is consumed by a setup script, not hand-edited.
  return {
    filePath: ".prettierignore",
    content: `# Generated infra files (machine output) excluded from prettier --check.
.agents/
coverage/
wrangler.template.jsonc
`,
  };
}

export function generateVscodeSettingsFile(templateEngine, context) {
  const hasPython =
    Array.isArray(context.capabilities) &&
    context.capabilities.some((c) => c.startsWith("devcontainer-python"));

  const content = templateEngine.generateFile("vscode-settings-json", {
    ...context,
    projectName: context.projectName || context.name || "my-project",
    // `python.defaultInterpreterPath` points at the container venv under the
    // container's $HOME — NOT ${workspaceFolder}/.venv, which is bind-mounted
    // to the host (see CONTAINER_VENV_DIR_NAME).
    containerVenvBinPath: containerVenvBinPath(context),
  });

  let settings;
  try {
    settings = JSON.parse(content);
    if (!hasPython) {
      delete settings["python.defaultInterpreterPath"];
    }
    return {
      filePath: ".vscode/settings.json",
      content: `${JSON.stringify(settings, undefined, 2)}\n`,
    };
  } catch {
    // Fallback for tests that mock template engine to return non-JSON
    return {
      filePath: ".vscode/settings.json",
      content,
    };
  }
}

export function generateVscodeExtensionsFile() {
  const content = `${JSON.stringify(
    {
      recommendations: [
        "pcassidy75.tmux-integrated",
        "vsc-mermaid.mermaid-preview",
      ],
    },
    undefined,
    2,
  )}\n`;
  return {
    filePath: ".vscode/extensions.json",
    content,
  };
}

export function generateAgentRulesFiles() {
  const gitGuidelines = `# Git, Code Review, and Deployment Rules

- **Commit Changes**: You may run \`git commit\` to package your work. Use clear, descriptive commit messages and keep commits atomic (logical groups of related changes).
- **Push Changes**: You may run \`git push\` to push commits to the remote. Follow the repository's branch workflow (a \`fix/\`/\`feature/\` branch + PR, or pushing directly where that is the convention).
- **Checks are your safety net**: This repo runs CI/code checks, so prefer to run the relevant local checks/tests before pushing; CI validates the rest.
- **No Deployments**: Never run \`wrangler deploy\`, \`npm run deploy\`, or any other deployment command to push code to the production/default environment.
`;

  const testingGuidelines = `# Testing Guidelines

## Run Focused Tests on Changed Files Only

When running tests, always scope them to the files that have actually changed rather than running the full test suite. This keeps feedback fast and avoids noise from unrelated tests.

### How to identify changed files

Use \`git\` to find what has changed relative to the working directory:

\`\`\`bash
# Unstaged + staged changes (everything modified vs HEAD)
git diff --name-only HEAD
\`\`\`

Then map each changed source file to its corresponding test file:

| Source file      | Test file             |
| ---------------- | --------------------- |
| \`src/browser.ts\` | \`src/browser.test.ts\` |
| \`src/index.ts\`   | \`src/index.test.ts\`   |

### Running focused tests with Vitest

Pass the test file(s) directly to Vitest to limit the run:

\`\`\`bash
# Single test file
npx vitest run src/browser.test.ts

# Multiple test files
npx vitest run src/browser.test.ts src/index.test.ts

# With coverage for the specific files only
npx vitest run --coverage src/browser.test.ts
\`\`\`

### Full suite

Only run the full suite (\`npm test\`) when:

- You have changed shared utilities used by many tests, or
- You are doing a final pre-commit validation of a large change set.
`;

  return [
    { filePath: ".agents/.rules/git_guidelines.md", content: gitGuidelines },
    {
      filePath: ".agents/.rules/testing_guidelines.md",
      content: testingGuidelines,
    },
  ];
}

export function generateCargoToml(context) {
  const hasWrangler = context.capabilities.includes("cloudflare-wrangler");
  const wranglerConfig = context.configuration?.["cloudflare-wrangler"] || {};
  const isRustWorker = hasWrangler && wranglerConfig.workerType === "rust";

  if (!isRustWorker) return;

  const projectName = context.projectName || context.name || "my-project";
  const content = `[package]
name = "${projectName}"
version = "0.1.0"
edition = "2021"

[lib]
crate-type = ["cdylib", "rlib"]

[dependencies]
worker = { version = "0.8.5", features = ["d1"] }
serde = { version = "1.0", features = ["derive"] }
serde_json = "1.0"

[profile.release]
opt-level = "s"
lto = true
`;

  return {
    filePath: "worker/Cargo.toml",
    content,
  };
}

/**
 * The minimal cargo package a generated Rust project builds and releases.
 *
 * Every other language genproj generates ships a buildable hello-world: node a
 * `package.json` plus `vite.config.js`, python a `pyproject.toml` with a
 * `__main__` and a smoke test. Rust shipped only a devcontainer, so the
 * generated pipeline's `cargo build --locked` - and the docker-container build
 * stage's `COPY Cargo.toml` - failed on the first push with
 * "could not find `Cargo.toml` in ... or any parent directory": a project that
 * looks generated and cannot build. This is the Rust half of that parity.
 *
 * The binary cargo produces is named by {@link cargoPackageName}, the same name
 * the build step copies to `build/<target>/bin/` and the Dockerfile copies onto
 * PATH, so the manifest and both consumers agree.
 *
 * `Cargo.lock` is emitted with the manifest because the pipeline builds with
 * `--locked`, for which a missing lockfile is a hard error rather than a
 * resolution - the two are one artifact, and `.gitignore` deliberately does not
 * ignore the lockfile for that reason.
 *
 * @param {Object} context - Generation context (capabilities, configuration)
 * @returns {Object[]} Cargo.toml, Cargo.lock and src/main.rs, or [] for a
 *   project whose primary language is not rust
 */
export function generateRustCrateFiles(context) {
  if (resolveProjectLanguage(context) !== "rust") return [];

  const packageName = cargoPackageName(
    context.projectName || context.name || "my-project",
  );
  const harness = servingHarnessSpec(context);

  return [
    {
      filePath: "Cargo.toml",
      content: `[package]
name = "${packageName}"
version = "0.1.0"
edition = "2021"
`,
    },
    {
      // A lockfile for a dependency-free package: nothing to resolve, so it
      // never needs updating and `--locked` always accepts it.
      filePath: "Cargo.lock",
      content: `# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 3

[[package]]
name = "${packageName}"
version = "0.1.0"
`,
    },
    {
      filePath: "src/main.rs",
      content: harness
        ? buildRustServingHarness(harness)
        : `fn main() {
    println!("${packageName} is running.");
}
`,
    },
  ];
}

/**
 * The Rust half of the serving harness (see `servingHarnessSpec`).
 *
 * It is the smallest server that honours the container contract the generated
 * Dockerfile declares - binds the exposed port, answers the healthcheck, serves
 * the built frontend, 404s everything else - and it uses the **standard
 * library only**. That is deliberate:
 *
 *   - The generated crate is dependency-free, so its `Cargo.lock` is a
 *     dependency-free lock that `cargo build --locked` (the generated build
 *     step) always accepts. A web framework (axum + tokio, or even bare hyper)
 *     would add a transitive graph the generator cannot emit a matching
 *     `Cargo.lock` for - the committed lock would be stale and every `--locked`
 *     build would fail before it ran.
 *   - `cargo fetch` / `cargo build --release` in the Docker build stage keep
 *     working with no network-resolved crates.
 *
 * The tradeoff is a hand-rolled HTTP/1.1 reply loop instead of a framework.
 * It is a harness, not an application: the wire protocol and business
 * endpoints are the developer's to add, at which point they can bring in
 * whatever framework they like.
 *
 * @param {{port: number, staticDirectory: string, healthPath: string}} harness
 * @returns {string} The `src/main.rs` source
 */
export function buildRustServingHarness(harness) {
  return `//! Minimal serving harness (generated by genproj).
//!
//! Binds \`0.0.0.0:${harness.port}\`, answers \`GET ${harness.healthPath}\` with
//! \`200\` and a JSON body, and serves the built frontend from
//! \`${harness.staticDirectory}\`. This is the *harness* genproj guarantees: the
//! container comes up, serves the UI, and passes its own HEALTHCHECK. The wire
//! protocol and business endpoints are yours - replace this file with your
//! application.
//!
//! Deliberately dependency-free (standard library only), so the generated
//! crate's \`Cargo.lock\` stays valid for \`cargo build --locked\`.

use std::env;
use std::fs;
use std::io::{BufRead, BufReader, Write};
use std::net::{TcpListener, TcpStream};
use std::path::{Path, PathBuf};
use std::thread;

const DEFAULT_PORT: u16 = ${harness.port};
const HEALTH_PATH: &str = "${harness.healthPath}";
// JSON, not a bare "ok": Homepage's \`customapi\` widget parses the health body
// as JSON, so a plain-text reply makes the dashboard tile error.
const HEALTH_BODY: &str = r#"{"status": "ok"}"#;
const STATIC_DIR: &str = "${harness.staticDirectory}";

fn main() {
    let port: u16 = env::var("PORT")
        .ok()
        .and_then(|value| value.parse().ok())
        .unwrap_or(DEFAULT_PORT);
    let listener = match TcpListener::bind(("0.0.0.0", port)) {
        Ok(listener) => listener,
        Err(error) => {
            eprintln!("failed to bind 0.0.0.0:{port}: {error}");
            std::process::exit(1);
        }
    };
    println!("serving {STATIC_DIR} on http://0.0.0.0:{port}");
    for stream in listener.incoming() {
        match stream {
            Ok(stream) => {
                thread::spawn(move || {
                    if let Err(error) = handle(stream) {
                        eprintln!("request failed: {error}");
                    }
                });
            }
            Err(error) => eprintln!("accept failed: {error}"),
        }
    }
}

fn handle(mut stream: TcpStream) -> std::io::Result<()> {
    let mut reader = BufReader::new(stream.try_clone()?);
    let mut request_line = String::new();
    if reader.read_line(&mut request_line)? == 0 {
        return Ok(());
    }
    // Drain the remaining headers so the client finishes writing.
    let mut line = String::new();
    loop {
        line.clear();
        if reader.read_line(&mut line)? == 0 || line == "\\r\\n" || line == "\\n" {
            break;
        }
    }

    let mut parts = request_line.split_whitespace();
    let method = parts.next().unwrap_or("");
    let target = parts.next().unwrap_or("/");
    let path = target.split('?').next().unwrap_or("/");

    if method != "GET" && method != "HEAD" {
        return respond(
            &mut stream,
            405,
            "text/plain; charset=utf-8",
            b"method not allowed",
        );
    }
    if path == HEALTH_PATH {
        return respond(
            &mut stream,
            200,
            "application/json",
            HEALTH_BODY.as_bytes(),
        );
    }
    match static_file(path) {
        Some(file) => {
            let body = fs::read(&file)?;
            respond(&mut stream, 200, content_type(&file), &body)
        }
        None => respond(&mut stream, 404, "text/plain; charset=utf-8", b"not found"),
    }
}

/// Resolve a request path to a file under STATIC_DIR, refusing traversal.
fn static_file(path: &str) -> Option<PathBuf> {
    let relative = path.trim_start_matches('/');
    let relative = if relative.is_empty() {
        "index.html"
    } else {
        relative
    };
    let root = Path::new(STATIC_DIR).canonicalize().ok()?;
    let mut candidate = root.join(relative);
    if candidate.is_dir() {
        candidate = candidate.join("index.html");
    }
    let resolved = candidate.canonicalize().ok()?;
    if resolved.starts_with(&root) && resolved.is_file() {
        Some(resolved)
    } else {
        None
    }
}

fn content_type(path: &Path) -> &'static str {
    match path.extension().and_then(|extension| extension.to_str()) {
        Some("html") => "text/html; charset=utf-8",
        Some("js") | Some("mjs") => "text/javascript; charset=utf-8",
        Some("css") => "text/css; charset=utf-8",
        Some("json") => "application/json",
        Some("svg") => "image/svg+xml",
        Some("png") => "image/png",
        Some("jpg") | Some("jpeg") => "image/jpeg",
        Some("gif") => "image/gif",
        Some("ico") => "image/x-icon",
        Some("woff2") => "font/woff2",
        Some("txt") => "text/plain; charset=utf-8",
        _ => "application/octet-stream",
    }
}

fn respond(
    stream: &mut TcpStream,
    status: u16,
    content_type: &str,
    body: &[u8],
) -> std::io::Result<()> {
    let reason = match status {
        200 => "OK",
        404 => "Not Found",
        405 => "Method Not Allowed",
        _ => "OK",
    };
    let head = format!(
        "HTTP/1.1 {status} {reason}\\r\\n\\
         Content-Type: {content_type}\\r\\n\\
         Content-Length: {}\\r\\n\\
         Connection: close\\r\\n\\r\\n",
        body.len()
    );
    stream.write_all(head.as_bytes())?;
    stream.write_all(body)?;
    stream.flush()
}
`;
}

export function generateRustWorkerLibrary(context) {
  const hasWrangler = context.capabilities.includes("cloudflare-wrangler");
  const wranglerConfig = context.configuration?.["cloudflare-wrangler"] || {};
  const isRustWorker = hasWrangler && wranglerConfig.workerType === "rust";

  if (!isRustWorker) return;

  const content = `use worker::*;

#[event(fetch)]
pub async fn main(req: Request, env: Env, ctx: Context) -> Result<Response> {
    Response::ok("Hello, World!")
}
`;

  return {
    filePath: "worker/src/lib.rs",
    content,
  };
}

/**
 * Collapses runs of blank lines in generated YAML to a single blank line and
 * strips leading/trailing blank lines, matching what `prettier --check`
 * expects (prettier treats 2+ consecutive blank lines in YAML as a style
 * error). The CircleCI template composes sections via blank-line separators,
 * so empty optional sections can otherwise leave 2-3 blank lines behind.
 * @param {string} content - Raw generated YAML content
 * @returns {string} Normalized YAML content
 */
export function normalizeYamlBlankLines(content) {
  return content
    .replace(/\n{3,}/g, "\n\n")
    .replace(/^\n+/, "")
    .replace(/\n+$/, "\n");
}

/**
 * The pinned `shadcn-svelte` CLI version, the one the registry's own contract
 * test executes (`scripts/cli-contract.js` in `ui-registry`). Pinned, not
 * `@latest`: the flags the documented install command depends on
 * (`--overwrite` answering the CSS-variable confirm) and the registry shapes
 * this capability emits were verified against this exact version, and `@latest`
 * would make a generated project's install depend on the day it ran.
 */
export const SHADCN_CLI_VERSION = "1.8.1";

/**
 * Retained as a name for "there is no registry URL here", used only in prose.
 * The `components.json` `registries` block that once carried it is gone: that
 * block is shadcn/ui (React) syntax, and `shadcn-svelte` reads its base from
 * `COMPONENTS_REGISTRY_URL` instead. An `.invalid` TLD (RFC 2606) can never
 * resolve, so prose that names it stays honest.
 */
export const NB_REGISTRY_PLACEHOLDER_URL = "https://registry.invalid";

/**
 * The `ui-shadcn` capability, looked up once. The two values below are derived
 * from it rather than restated: they were copies of catalog data, and a copy of
 * a value that only a human keeps in step is wrong eventually - this one was
 * moved by hand three times in a single day.
 */
const uiShadcnCatalogEntry = capabilities.find((c) => c.id === "ui-shadcn");
const uiShadcnConfig = uiShadcnCatalogEntry.configurationSchema.properties;

/**
 * The `@nb/theme` version `ui-shadcn` pins when the configuration does not
 * name one - the catalog's `themeVersion` default, not a second copy of it, so
 * a version bump is a catalog edit and nothing else. The prose that used to sit
 * here is now where it belongs, on that default's description; the shape it
 * describes survives as the reason the floor is a version and not a branch:
 * v1.2.0 is the first version published as a theme item of the only shape
 * `shadcn-svelte` installs (`cssVars.theme` plus `css`, which the CLI merges
 * into the consumer's own stylesheet). Older versions carried `files[].target`;
 * the CLI resolves that against the basename of the tailwind CSS file used as a
 * directory, so `add theme` created `<cwd>/app.css/src/nb-theme.css` and left
 * `src/app.css` untouched. Registry items are immutable, so a correction only
 * ever arrives as a new version - pin the one whose shape the CLI supports.
 */
export const NB_THEME_DEFAULT_VERSION = uiShadcnConfig.themeVersion.default;

/**
 * The blocks `ui-shadcn` may install - the catalog's `blocks` enum, in the
 * catalog's order, which is the registry's catalogue order. Derived, because
 * the list already existed twice (the multi-select's enum and this whitelist)
 * and the second copy could only drift: a block added to the registry and the
 * catalog but not here became a silently dropped request.
 *
 * Whitelisted rather than free text: a typo in a block name must not become a
 * silent no-op in a generated project's instructions. Frozen because it is the
 * catalog's own array, not a copy - a caller that pushed to it would edit the
 * catalog for every later consumer in the process.
 */
export const NB_BLOCKS = Object.freeze(uiShadcnConfig.blocks.items.enum);

/**
 * The block install instructions appended to a generated project's styling
 * rules. Blocks are opt-in, so a project that requested none gets no section
 * at all rather than an empty heading telling it to install nothing.
 *
 * Every command carries the same pinned base as the theme: the version segment
 * of `COMPONENTS_REGISTRY_URL` is what makes a block install reproducible, and
 * blocks live at the same version as the theme, so one base serves both.
 * `baseFn` is a thunk because the base is either a literal (configured at
 * generation time) or a Doppler lookup that must stay shell-quoted.
 */
const capitalise = (word) => word.charAt(0).toUpperCase() + word.slice(1);

/** "eleven" is worth the twelve words: a count written as a numeral reads as a version. */
function countWord(count) {
  const words = [
    "zero",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
    "ten",
    "eleven",
    "twelve",
  ];
  return words[count] ?? String(count);
}

/**
 * How to *find* a block, as opposed to how to install one this project already
 * chose. Phase 3b's second half: "browse and select work; an agent installs a
 * block rather than writing one".
 *
 * The browse surface is the registry's own version index, which is not an
 * invention for this purpose -- it is the document `shadcn-svelte` fetches
 * before anything else, and it carries `title` and `description` for every
 * item because the published items do. One `curl` therefore answers "what
 * exists and what is each one for", on the exact base this project is pinned
 * to, with no MCP server and no second API to keep in step.
 *
 * What this deliberately does not say is "there is a shadcn MCP server here".
 * `shadcn-svelte@1.8.1` ships no MCP server and no `registry list` command
 * (verified against the published CLI: `registry` has one subcommand, `build`),
 * so pointing an agent at one would be the same class of mistake as a
 * `registries` block in `components.json`: config that reads as working.
 */
function renderBrowseSection(baseFn, version) {
  const base = baseFn();
  return `
## Finding a block

The registry's own version index is the catalogue, and it is the same document
the CLI fetches before it installs anything. Every item carries a \`title\` and a
\`description\` that says what it is for, so one request answers "what exists"
and "which one is this page":

\`\`\`bash
curl -s "${base}/index.json" | python3 -c 'import json,sys
for item in json.load(sys.stdin): print(item["name"], "--", item.get("description", ""))'
\`\`\`

- **Read the index before writing markup.** ${capitalise(countWord(NB_BLOCKS.length))} named layouts already exist;
  the registry renders the same catalogue with live examples at its root (the
  gallery), which is the faster read when you are choosing by eye rather than
  scripting.
- **Select by name, install with the pinned base.** Any name in that index
  installs the same way the blocks above do:

  \`\`\`bash
  COMPONENTS_REGISTRY_URL="${base}" npx shadcn-svelte@${SHADCN_CLI_VERSION} add <name> --yes --overwrite
  \`\`\`

- **If the block is not there, say so and build it.** A near-miss block
  installed to avoid writing a layout is how a design system becomes a tax: the
  page ends up shaped like something it is not, and the next agent copies it.
  \`${version}\` is this project's pin; a block published after it needs a
  deliberate version bump, not a different base URL.
`;
}

function renderBlocksSection(blocks, unknownBlocks, baseFn) {
  if (blocks.length === 0 && unknownBlocks.length === 0) return "";

  const base = baseFn();
  const quoted = (names) => names.map((name) => "`" + name + "`").join(", ");
  const installs = blocks
    .map(
      (name) =>
        '  COMPONENTS_REGISTRY_URL="' +
        base +
        '"' +
        " npx shadcn-svelte@" +
        SHADCN_CLI_VERSION +
        " add " +
        name +
        " --yes --overwrite",
    )
    .join("\n");

  const lines = [];
  if (blocks.length > 0) {
    const count = blocks.length === 1 ? "one block" : blocks.length + " blocks";
    lines.push(
      "- **Blocks are opt-in and pinned like the theme.** This project requested " +
        count +
        ": " +
        quoted(blocks) +
        ". Install them after the theme, with the same base:",
      "",
      "  ```bash",
      installs,
      "  ```",
      "",
      "  A block installs to `$lib/components/nb/<Name>.svelte`; the target is",
      "  relative to the components alias, so it is `nb/AppShell.svelte` in the",
      "  item and never `src/lib/components/nb/AppShell.svelte`.",
      "",
    );
  }
  if (unknownBlocks.length > 0) {
    const single = unknownBlocks.length === 1;
    const heading = single
      ? "One requested block does not exist"
      : unknownBlocks.length + " requested blocks do not exist";
    lines.push(
      "- **" +
        heading +
        " and " +
        (single ? "was" : "were") +
        " dropped:** " +
        quoted(unknownBlocks) +
        ". The registry publishes " +
        countWord(NB_BLOCKS.length) +
        " blocks - " +
        quoted(NB_BLOCKS) +
        " - and installing one that does not exist fails at the end of a scaffold instead of at the start, so nothing was emitted for " +
        (single ? "it" : "them") +
        ".",
      "",
    );
  }

  return "\n## Blocks\n\n" + lines.join("\n");
}

/**
 * The `ui-shadcn` capability's files: Tailwind's entry stylesheet, a
 * `components.json` wired to the house `@nb` registry, the `cn()` helper the
 * shadcn-svelte primitives import, and the agent-facing styling rules.
 *
 * What is deliberately absent is the theme itself, in either form. The token
 * sheet has one authority - the versioned registry item - and copying it into
 * a template is the drift problem wearing a capability's clothes (spec 026).
 * Nor is a placeholder emitted: a `registry:theme` item's payload is `cssVars`
 * and `css`, which `shadcn add` merges into `src/app.css`, so the scaffold must
 * leave that file as the bare `@import "tailwindcss";` entry the merge expects
 * - no second stylesheet, no `@import` line naming one.
 * @param {Object} context - Generation context
 * @returns {Array<{filePath: string, content: string}>} Files to emit
 */
export function buildUiShadcnFiles(context) {
  if (!context.capabilities.includes("ui-shadcn")) {
    return [];
  }

  const prefix = sveltePrefix(context);
  const config = context.configuration?.["ui-shadcn"] || {};
  const themeVersion =
    String(config.themeVersion ?? "").trim() || NB_THEME_DEFAULT_VERSION;
  const registryUrl = String(config.registryUrl ?? "").trim();
  const registryConfigured = registryUrl.length > 0;
  const registryBase = registryUrl.replace(/\/+$/, "");
  // The base a consumer points the CLI at: a version, not "latest".
  //
  // `themeVersion` is the ONLY place this project names a version. When a
  // registry URL is configured the pin is composed from it; when it is not, the
  // pin is composed onto the Doppler value at run time. Doppler holds the
  // versionless base (`http://ryzen:3012/r`) for the same reason the catalog's
  // `registryUrl` does: a second copy of the version in an environment variable
  // is a second thing to keep in step, and nothing checked it.
  //
  // This is safe only because the CLI appends nothing to the base it is given,
  // so the composition is visible: `"$(doppler ...)/v1.11.0"` is a command
  // substitution followed by a literal, not a placeholder someone has to know
  // about.
  const registryVersionedBase = registryConfigured
    ? `${registryBase}/v${themeVersion}`
    : "";
  // Unquoted on purpose: every use site wraps the base in double quotes, so a
  // command substitution inside it is protected wherever it lands (and a plain
  // URL is merely quoted exactly as before).
  const dopplerLookup =
    "$(doppler secrets get COMPONENTS_REGISTRY_URL --project common --config dev --plain)";
  const resolvedBase = registryConfigured
    ? registryVersionedBase
    : `${dopplerLookup}/v${themeVersion}`;

  // Blocks are opt-in and validated against the published list. Unknown names
  // are dropped rather than emitted: an instruction to install a block that
  // does not exist is worse than no instruction, because it fails at the end of
  // a scaffold instead of at the start.
  const requestedBlocks = Array.isArray(config.blocks)
    ? config.blocks.map(String)
    : [];
  const blocks = requestedBlocks.filter((name) => NB_BLOCKS.includes(name));
  const unknownBlocks = requestedBlocks.filter(
    (name) => !NB_BLOCKS.includes(name),
  );

  // Deliberately NO `registries` block. That block is shadcn/ui (React) syntax:
  // `shadcn-svelte@1.8.1` implements no `registries` map, no `headers`, no
  // `{name}` template and no `params.version`, so emitting it would be dead
  // config that reads as a working pin. This CLI takes its base from
  // COMPONENTS_REGISTRY_URL, used verbatim (it does not append
  // `/styles/<style>/` to it), so the version belongs in that URL. See
  // specs/026 and the registry's README.
  const componentsJson = {
    $schema: "https://shadcn-svelte.com/schema.json",
    // A style this CLI actually knows. `new-york` is shadcn/ui (React)
    // vocabulary: shadcn-svelte warns "Unsupported style ... Using nova
    // instead" and silently substitutes, so the file said one thing and the
    // install did another. `vega` is the style the registry's contract test
    // exercises. The theme item itself is style-independent - it is `cssVars`
    // + `css` - so this value affects the primitives, not the tokens.
    style: "vega",
    tailwind: { css: "src/app.css", baseColor: "slate" },
    aliases: {
      components: "$lib/components",
      utils: "$lib/utils",
      ui: "$lib/components/ui",
      hooks: "$lib/hooks",
      lib: "$lib",
    },
    typescript: true,
  };

  // Exactly the command the registry's contract test proves, with the base
  // spelled out when one was configured and resolved from Doppler when it was
  // not. `--overwrite` is not tidiness: `add` asks a second question about
  // overwriting existing CSS variables that `--yes` does not answer, and
  // non-interactively it prints that question and exits 0 having written
  // nothing - a green exit and no theme.
  const installCommand = `COMPONENTS_REGISTRY_URL="${resolvedBase}" npx shadcn-svelte@${SHADCN_CLI_VERSION} add theme --yes --overwrite`;

  // The base the block commands carry. Same pin as the theme: blocks are
  // published at the theme's version, so one base installs both.
  const blocksBase = resolvedBase;

  // The bare Tailwind v4 entry. `shadcn add @nb/theme` merges the item's
  // `cssVars` and `css` into this file, so anything else here - an import of a
  // second stylesheet, a comment telling a human to wire one up - would be a
  // lie about where the theme lives.
  const appCss = `@import "tailwindcss";\n`;

  // Nothing in a generated SvelteKit app imports a stylesheet on its own, and
  // SvelteKit does not: `src/app.css` was emitted and referenced by nothing, so
  // the tokens (and Tailwind) were installed and invisible. Found by building a
  // generated project and reading computed styles - the CSS was all there, the
  // page was unstyled.
  const layoutSvelte = `<script>
	import "../app.css";
	let { children } = $props();
</script>

{@render children()}
`;

  // `components.json` declares \`typescript: true\`, and the CLI refuses outright
  // without a tsconfig: "Failed to find a tsconfig.json file". The SvelteKit
  // scaffold is JavaScript, so this file has to be self-contained (no `extends
  // ./.svelte-kit/tsconfig.json`, which does not exist until kit has run) and
  // must carry the `$lib` alias, which is what the CLI resolves to knowing
  // where to write a component.
  const tsconfigJson = {
    compilerOptions: {
      target: "ES2022",
      module: "ESNext",
      moduleResolution: "bundler",
      resolveJsonModule: true,
      allowJs: true,
      checkJs: true,
      strict: true,
      skipLibCheck: true,
      esModuleInterop: true,
      forceConsistentCasingInFileNames: true,
      sourceMap: true,
      baseUrl: ".",
      paths: { $lib: ["./src/lib"], "$lib/*": ["./src/lib/*"] },
    },
    include: ["src/**/*.d.ts", "src/**/*.ts", "src/**/*.js", "src/**/*.svelte"],
  };

  const utilsTs = `import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges class lists the way the shadcn-svelte components expect: conditional
 * classes via clsx, then Tailwind-aware conflict resolution via tailwind-merge.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
`;

  const stylingRules = `# Styling Rules

This project uses the house design system through the \`@nb\` shadcn registry.

- **Semantic tokens only, never a raw colour literal.** Read \`var(--bg)\`,
  \`var(--ink)\`, \`var(--accent)\`, … which \`@nb/theme\` defines in
  \`src/app.css\`. A hex value in a component is a bug.
- **Compose, do not re-implement.** Import primitives from \`$lib/components/ui\`;
  do not hand-write a button, card, input or badge.
- **Install blocks, do not invent layouts.** If a named \`@nb/blocks\` pattern
  exists for the page you are writing, \`shadcn add\` it instead of writing one.
- **Install the theme with the CLI, do not copy it.** The theme is a
  \`registry:theme\` item whose \`cssVars\` and \`css\` are merged into
  \`src/app.css\`, so there is no separate stylesheet to import. Run:

  \`\`\`bash
  ${installCommand}
  \`\`\`

  A token sheet pasted into the project is the drift this capability exists to
  stop.
- **\`src/routes/+layout.svelte\` imports \`src/app.css\`.** SvelteKit imports no
  stylesheet by itself: remove that line and the app loses every token and all
  of Tailwind at once, silently, while still building.
- **\`--overwrite\` is required, and \`--yes\` is not a substitute.** \`add\` asks a
  second question - "Updates to your src/app.css are required. Existing CSS
  variables may be overwritten. Continue?" - that \`--yes\` does not answer. Run
  non-interactively without \`--overwrite\` and the CLI prints that question and
  **exits 0 having written nothing**: a success exit and no theme. Do not "fix"
  a missing theme by copying one in; check the flag.
- **The merge pulls in \`@import "shadcn-svelte/tailwind.css";\`**, so
  \`shadcn-svelte\` must stay a dependency of this project. It comes from the
  install path, not from the item, so it is not visible in the registry.
- **The theme is pinned, not floating.** The pin is the version segment of
  \`COMPONENTS_REGISTRY_URL\` - \`${registryConfigured ? registryVersionedBase : "<registry base>/v" + themeVersion}\` -
  and registry items are immutable, so a bump is a deliberate edit with a diff,
  never \`latest\`. \`components.json\` carries no registry block on purpose: this
  CLI has no \`registries\` map, so a block there would read as a working pin and
  do nothing.
${
  registryConfigured
    ? ""
    : `- **\`ui-shadcn.registryUrl\` was empty at generation time**, so the command
  above resolves the base from Doppler (\`common\`: \`COMPONENTS_REGISTRY_URL\`,
  present in \`dev\`, \`stg\` and \`prd\`) and appends \`/v${themeVersion}\`. The
  secret is the *host* -- versionless, like \`ui-shadcn.registryUrl\` -- so the
  version is named once, here, and a version in that secret cannot drift from
  the pin in this file. Nothing here points at a guessed host.
`
}
${renderBlocksSection(blocks, unknownBlocks, () => blocksBase)}${renderBrowseSection(() => blocksBase, themeVersion)}
`;

  return [
    {
      filePath: `${prefix}components.json`,
      content: `${JSON.stringify(componentsJson, null, 2)}\n`,
    },
    { filePath: `${prefix}src/app.css`, content: appCss },
    { filePath: `${prefix}src/routes/+layout.svelte`, content: layoutSvelte },
    {
      filePath: `${prefix}tsconfig.json`,
      content: `${JSON.stringify(tsconfigJson, null, 2)}\n`,
    },
    { filePath: `${prefix}src/lib/utils.ts`, content: utilsTs },
    { filePath: ".agents/.rules/styling_guidelines.md", content: stylingRules },
  ];
}

export async function generateAllFiles(context) {
  // Fail before emitting anything: a project that silently resolves order-
  // dependently is worse than one that refuses to generate, and a build matrix
  // that cannot produce the artifacts it declares is worse than no matrix.
  validatePrimaryLanguage(context);
  validateReleaseTargets(context);
  validateFetchLaunch(context);
  validateRequiredAny(context);
  validateDockerNetworks(context);
  validateDockerRuntimeFiles(context);
  validateDockerUser(context);
  validateShellLanguage(context);
  validatePydanticAgent(context);
  validateAgentPorts(context);

  const templateEngine = new TemplateEngine();
  await templateEngine.initialize();

  const selectedDevelopmentContainers = context.capabilities.filter((c) =>
    c.startsWith("devcontainer-"),
  );
  // A shell project selects no devcontainer-* capability: there is no toolchain
  // to opt into, so the checkbox would configure nothing (spec 023). It must
  // still open in the container workflow - a generated repository the
  // devcontainer CLI refuses to open is a defect, not a configuration - so
  // `language: shell` implies the shell base. The copy is local on purpose: the
  // implicit selection must not change what the project's declared capability
  // list means anywhere else (CI steps, deploy, the capability graph).
  const devcontainerContext =
    selectedDevelopmentContainers.length === 0 &&
    resolveProjectLanguage(context) === "shell"
      ? {
          ...context,
          capabilities: [...context.capabilities, "devcontainer-shell"],
        }
      : context;

  const developmentContainerCapabilities =
    devcontainerContext.capabilities.filter((c) =>
      c.startsWith("devcontainer-"),
    );
  const otherCapabilities = context.capabilities.filter(
    (c) => !c.startsWith("devcontainer-"),
  );

  const cloudLoginFiles = generateCloudLoginFiles(templateEngine, context);

  const otherFiles = [
    generatePackageJson(templateEngine, context),
    ...generatePyProjectToml(context),
    generateCargoToml(context),
    generateRustWorkerLibrary(context),
    ...generateRustCrateFiles(context),
    generateGitignoreFile(templateEngine, context),
    generatePrettierIgnoreFile(),
    generateVscodeSettingsFile(templateEngine, context),
    generateVscodeExtensionsFile(),
    generateNpmrcFile(context),
    // Root-level UI verdict script, only when there is a frontend to check.
    hasFrontend(context) ? generateUiCheckScript(templateEngine) : null,
    // 2.5: root README (language-aware quickstart).
    generateReadmeFile(context),
  ].filter(Boolean);

  let allGeneratedFiles = [
    ...collectNonDevelopmentContainerFiles(
      templateEngine,
      context,
      otherCapabilities,
    ),
    ...generateMergedDevelopmentContainerFiles(
      templateEngine,
      devcontainerContext,
      developmentContainerCapabilities,
    ),
    ...cloudLoginFiles,
    ...otherFiles,
    ...generateAgentRulesFiles(),
    ...buildUiShadcnFiles(context),
  ];

  // Svelte-in-a-non-node-project relocates the whole frontend into its own
  // directory (see sveltePrefix). Everything node/SvelteKit-owned moves with
  // it - the manifest, .npmrc, vite config and test files - so the npm install
  // in CI and the Docker frontend stage run from one root.
  const svelte = sveltePrefix(context);
  const relocate = (file) =>
    file ? { ...file, filePath: `${svelte}${file.filePath}` } : file;
  if (svelte) {
    const relocateInPlace = (suffix) => {
      allGeneratedFiles = allGeneratedFiles.map((file) =>
        file.filePath === suffix
          ? { ...file, filePath: `${svelte}${suffix}` }
          : file,
      );
    };
    for (const suffix of ["package.json", ".npmrc", "vite.config.js"]) {
      relocateInPlace(suffix);
    }
  }

  if (context.capabilities.includes("devcontainer-node")) {
    // Filter out any template-generated vite.config.js (at the root, or under
    // the Svelte directory when the frontend was relocated).
    allGeneratedFiles = allGeneratedFiles.filter(
      (f) => f.filePath !== `${svelte}vite.config.js`,
    );
    allGeneratedFiles.push(relocate(generateViteConfigFile(context)));
  }

  // Generated SvelteKit projects ship a smoke test so the coverage gate in
  // vite.config.js is satisfiable on a fresh project (otherwise vitest fails
  // with "no test files found" and 0% coverage on every first build).
  if (
    context.capabilities.includes("devcontainer-node") &&
    context.capabilities.includes("sveltekit")
  ) {
    // The /health route is generated for docker-container SvelteKit apps whose
    // primary language is node (the Node server serves it); a non-node primary
    // uses adapter-static and the language's server owns /healthz, so no
    // +server.js is emitted there. Derive its presence from the capabilities
    // rather than scanning the file list.
    const hasHealth =
      context.capabilities.includes("docker-container") &&
      context.capabilities.includes("sveltekit") &&
      resolveProjectLanguage(context) === "node";
    allGeneratedFiles.push({
      filePath: `${svelte}src/test-setup.js`,
      content: 'import "@testing-library/jest-dom/vitest";\n',
    });
    allGeneratedFiles.push({
      filePath: `${svelte}tests/smoke.test.js`,
      content: buildSveltekitSmokeTest(hasHealth),
    });
    // src/app.html carries the iOS home-screen fix (opaque status bar, no
    // `viewport-fit=cover`, and a paint surface that renders before any
    // stylesheet loads). Pin it here: the symptom only shows on a device, so
    // without a test the fix is one innocent meta edit away from regressing.
    allGeneratedFiles.push({
      filePath: `${svelte}tests/app-html.test.js`,
      content: buildSveltekitAppHtmlTest(),
    });
  }

  if (context.capabilities.includes("sonarcloud")) {
    const sonarCloudFile = allGeneratedFiles.find(
      (f) => f.filePath === ".sonarcloud.properties",
    );
    const sonarContent = sonarCloudFile ? sonarCloudFile.content : "";
    allGeneratedFiles.push({
      filePath: "sonar-project.properties",
      content: sonarContent,
    });
  }

  // 2.2: a docker-container SvelteKit app whose primary language is node needs
  // a /health route for the container HEALTHCHECK and the Homepage widget. A
  // non-node primary uses adapter-static: a +server.js route cannot be
  // prerendered, and the language's own server owns /healthz (see the generated
  // frontend README), so none is emitted.
  if (
    context.capabilities.includes("sveltekit") &&
    context.capabilities.includes("docker-container") &&
    resolveProjectLanguage(context) === "node"
  ) {
    allGeneratedFiles.push({
      filePath: `${svelte}src/routes/health/+server.js`,
      content: HEALTH_ROUTE_SOURCE,
    });
  }

  // adapter-static needs every route prerenderable, and it has no fallback
  // page by default. A root layout that prerenders everything turns the app
  // into the static bundle the language's server serves (and keeps the build
  // from erroring on a non-prerenderable route).
  if (
    context.capabilities.includes("sveltekit") &&
    resolveProjectLanguage(context) !== "node"
  ) {
    allGeneratedFiles.push({
      filePath: `${svelte}src/routes/+layout.js`,
      content:
        "// adapter-static: every route is rendered to static assets at build\n" +
        "// time; the primary language's server serves them. See README.md.\n" +
        "export const prerender = true;\n",
    });
  }

  // A relocated frontend gets a README stating the contract: where the built
  // assets land, and that the primary language's server serves them and owns
  // /healthz. Without it the seam is invisible and the first person to wire up
  // the serving path has to reverse-engineer it from the Dockerfile.
  if (hasFrontend(context) && svelte) {
    allGeneratedFiles.push({
      filePath: `${svelte}README.md`,
      content: buildSvelteFrontendReadme(context),
    });
  }

  // Deterministic last-wins dedupe over the whole file set. Capability
  // templates are collected first (already deduped among themselves), then the
  // project-level generated files (package.json, vite.config.js, README, ...)
  // — which supersede any capability's base copy of the same path. A capability
  // that emits a file another generator also owns (svelte's base package.json /
  // vite.config.js) therefore records the base without ever clobbering the
  // authoritative producer. A `Map` keeps the first-seen position and the
  // last-seen value, so output order is stable.
  allGeneratedFiles = [
    ...new Map(allGeneratedFiles.map((file) => [file.filePath, file])).values(),
  ];

  return allGeneratedFiles;
}

/**
 * Documents the frontend sub-build seam: where the Svelte build output lands
 * and how the primary-language build consumes it. The Rust/Python/Java binary
 * decides *how* to consume it (embed with `rust-embed` / `include_dir!`, or
 * serve from disk) - genproj generates the build, not the embed mechanism.
 * @param {Object} context - Generation context
 * @returns {string} The README source
 */
export function buildSvelteFrontendReadme(context) {
  const language = resolveProjectLanguage(context);
  const directory = resolveSvelteDirectory(context);
  const outputDirectory = resolveSvelteOutputDirectory(context);
  const frontendCapability = frontendCapabilityId(context);
  const framework =
    frontendCapability === "sveltekit"
      ? "SvelteKit (adapter-static)"
      : "Svelte";
  const harness = servingHarnessSpec(context);
  const entryPointFile =
    language === "rust" ? "src/main.rs" : `src/<pkg>/__main__.py`;
  const servingParagraph = harness
    ? `genproj scaffolds a **minimal serving harness** as the \`${language}\`
entry point (\`${entryPointFile}\`): it binds \`0.0.0.0\` on the container port
(${harness.port} unless \`docker-container.exposePort\` says otherwise), serves
\`${directory}/${outputDirectory}\`, answers the declared healthcheck path with
200, and 404s everything else. That is what makes the container come up and pass
its own \`HEALTHCHECK\` - the harness half of the project.

The **domain half is yours**: the wire protocol, the business endpoints, and
anything you want the server to do beyond serving the UI. Replace the harness
(and its standard-library-only constraint) with your application whenever you
are ready - **or**, if you have put the app in its own module
(\`${language === "python" ? "src/<pkg>/app.py" : "your app module"}\`), declare
it so the image runs it:

\`\`\`json
"docker-container": {
  "command": ["uvicorn", "<pkg>.app:app", "--host", "0.0.0.0", "--port", "${harness ? harness.port : 3000}"]
}
\`\`\`

A declared \`command\` or \`entrypoint\` makes genproj stop emitting the harness, so
regeneration cannot clobber the real server. Adding an app module *without*
doing this leaves the harness in charge: the page is served, every \`/api\`
route 404s, and the healthcheck is still green. The generated harness refuses to
start when it can see an \`app.py\`/\`api.py\`/\`server.py\` beside it, so that
mistake fails CI instead of shipping quietly.`
    : `genproj does not scaffold a server for this language yet, so the
\`${language}\` app owns the entry point: implement the static file route and the
healthcheck path yourself. The built assets are already copied into the image.`;
  return `# Frontend (${framework})

This directory holds the project's Svelte app. It is a **sub-build**: the
project's primary language is \`${language}\`, and this app is built to **static
assets** that the \`${language}\` server serves. There is no adapter and no server
of its own here — a plain Vite build, or SvelteKit's \`adapter-static\`.

## Where the build output lands

\`npm run build\` writes the static assets to \`${directory}/${outputDirectory}\`.

## Who serves it

The **\`${language}\` server is the web server**. There is **no Node runtime** in
the image: the frontend is built here and its \`${directory}/${outputDirectory}\`
output is copied into the image by the Dockerfile.

${servingParagraph}

## How it is built

- **CI** builds this directory in its own \`.buildkite/pipeline.yml\` step (on a
  Node image), before the \`${language}\` build, so a broken frontend fails CI
  rather than being discovered at image-build time.
- **Docker** builds it in a \`frontend\` stage in the root \`Dockerfile\` and copies
  \`${directory}/${outputDirectory}\` into the \`${language}\` build stage and the
  runtime image.

## Working on it locally

\`\`\`sh
cd ${directory}
npm install
npm run dev
\`\`\`
`;
}

/**
 * Builds the smoke test shipped with generated SvelteKit projects. It renders
 * the home page and (when present) exercises the /health route, giving the
 * generated project real tests to satisfy the coverage gate.
 * @param {boolean} hasHealth - Whether a src/routes/health/+server.js is generated
 * @returns {string} The smoke test source
 */
export function buildSveltekitSmokeTest(hasHealth) {
  // Must be Prettier-clean on generation (double quotes, 2-space indent), since
  // the CircleCI lint step runs `prettier --check .`.
  //
  // Renders the generated home page (covers its component code so the
  // enforced coverage gate passes) and, when present, exercises the /health
  // route. Requires the jsdom environment + svelteTesting() plugin from
  // vite.config.js and the jest-dom matchers in src/test-setup.js.
  const healthImport = hasHealth
    ? 'import { GET } from "../src/routes/health/+server.js";\n'
    : "";
  const healthTest = hasHealth
    ? `
  it("health endpoint returns ok", async () => {
    const res = GET();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: "ok" });
  });`
    : "";
  return `import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/svelte";
import Page from "../src/routes/+page.svelte";
${healthImport}
describe("generated app smoke test", () => {
  it("renders the home page with the initial counter", () => {
    render(Page);
    expect(screen.getByText("Welcome to SvelteKit")).toBeInTheDocument();
    expect(screen.getByRole("button").textContent).toContain("0");
  });
  it("increments the counter on click", () => {
    render(Page);
    const btn = screen.getByRole("button");
    fireEvent.click(btn);
    expect(btn.textContent).toContain("1");
  });${healthTest}
});
`;
}

/**
 * Builds the test that pins the iOS home-screen fix in the generated
 * `src/app.html`: an opaque status bar, no `viewport-fit=cover`, and a
 * status-bar paint surface. Two *separate* orderings are pinned, because they
 * are in different elements and only one of them can be about `head`:
 *
 * - the inline `<style>` block precedes `%sveltekit.head%` in `<head>`, so the
 *   `.pwa-status-bar-surface` selector exists before any stylesheet loads;
 * - the `<div class="pwa-status-bar-surface">` is the first child of `<body>`,
 *   ahead of the app's own markup and `%sveltekit.body%`.
 *
 * It reads the document shell as text rather than rendering it: the bug is in
 * the head, and a device is the only place the symptom shows, so a plain string
 * assertion is the only test that can catch a regression here.
 * @returns {string} The app.html assertion test source
 */
export function buildSveltekitAppHtmlTest() {
  // Must be Prettier-clean on generation (double quotes, 2-space indent), since
  // the CircleCI lint step runs `prettier --check .`.
  return `import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The document shell SvelteKit serves for every route. These assertions pin the
// iOS home-screen fix that app.html documents in place: an opaque status bar,
// no \`viewport-fit=cover\`, and a paint surface that is declared before any
// stylesheet loads.
//
// The path is built from this file's directory with node:path and a *string*
// URL. Do not use \`new URL(..., import.meta.url)\`: under vitest's jsdom
// environment the global URL is jsdom's implementation, and node's
// fileURLToPath() rejects it ("The URL must be of scheme file"), which failed
// this suite on every freshly generated project.
const here = dirname(fileURLToPath(import.meta.url));
const appHtml = readFileSync(join(here, "../src/app.html"), "utf8");

// Parse the attribute instead of scanning the whole file: app.html's own
// explanatory comment names \`viewport-fit=cover\`, so a substring check would
// fail against the fix itself.
function metaContent(name) {
  const tag = appHtml
    .split("<meta")
    .map((chunk) => chunk.split(">")[0])
    .find((chunk) => chunk.includes('name="' + name + '"'));
  if (!tag) return null;
  const match = tag.match(/content="([^"]*)"/);
  return match ? match[1] : null;
}

describe("src/app.html iOS home-screen fix", () => {
  it("never asks the web view to draw under the status bar", () => {
    const viewport = metaContent("viewport");
    expect(viewport).not.toBeNull();
    expect(viewport).not.toContain("cover");
  });

  it("asks for an opaque status bar", () => {
    expect(metaContent("apple-mobile-web-app-status-bar-style")).toBe("black");
  });

  it("declares the status-bar style before %sveltekit.head%", () => {
    // A <head> ordering guarantee, and only that: the inline <style> block must
    // precede %sveltekit.head% so the selector exists before any stylesheet the
    // app injects. It says nothing about the <div>, which cannot be in <head>.
    expect(appHtml).toContain('class="pwa-status-bar-surface"');
    expect(appHtml).toContain("background-clip: text");
    const style = appHtml.indexOf("<style>");
    const head = appHtml.indexOf("%sveltekit.head%");
    expect(style).toBeGreaterThan(-1);
    expect(head).toBeGreaterThan(-1);
    expect(style).toBeLessThan(head);
  });

  it("puts the status-bar surface first in <body>", () => {
    // The real, assertable ordering for the <div>: it is the first child of
    // <body>, so it paints ahead of the app's markup and %sveltekit.body%.
    const body = appHtml.indexOf("<body");
    const bodyEnd = appHtml.indexOf(">", body);
    const div = appHtml.indexOf('<div class="pwa-status-bar-surface"');
    const slot = appHtml.indexOf("%sveltekit.body%");
    expect(body).toBeGreaterThan(-1);
    expect(div).toBeGreaterThan(bodyEnd);
    expect(appHtml.slice(bodyEnd + 1, div).trim()).toBe("");
    expect(slot).toBeGreaterThan(-1);
    expect(div).toBeLessThan(slot);
  });
});
`;
}

export function generateViteConfigFile(context) {
  const hasSvelteKit = context.capabilities.includes("sveltekit");
  const hasSvelte = hasFrontend(context) && !hasSvelteKit;
  // Tailwind arrives as a Vite plugin (v4), not a PostCSS config: the same
  // plugin is what compiles `@import "tailwindcss"` in src/app.css.
  const hasUiShadcn = context.capabilities.includes("ui-shadcn");

  // Coverage is reported (lcov feeds SonarCloud) and thresholds ARE enforced:
  // generated SvelteKit projects ship a smoke test that satisfies them (see
  // buildSveltekitSmokeTest). Branches stays at 50 because a placeholder
  // counter page inherently caps there; statements/functions/lines are gated
  // at 80. Users don't have to remember to re-enable the gate.
  const coverageConfig = `    coverage: {
      reporter: ["lcov", "text"],
      thresholds: {
        statements: 80,
        branches: 50,
        functions: 80,
        lines: 80,
      },
    },`;

  const testConfigSvelte = `  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["src/test-setup.js"],
    reporter: ["default", "junit"],
    outputFile: {
      junit: "./reports/junit.xml",
    },
${coverageConfig}
  },`;

  // `passWithNoTests` is set for the vanilla config only. A bare Node scaffold
  // generates no test files at all (unlike SvelteKit, which ships a smoke test),
  // and vitest exits 1 with "No test files found" - so a freshly generated
  // project's first CI run was red for having nothing to test yet. The SvelteKit
  // variant keeps the strict gate, because it does have a test.
  const testConfigVanilla = `  test: {
    passWithNoTests: true,
    reporter: ["default"],
${coverageConfig}
  },`;

  let content;

  if (hasSvelteKit) {
    content = `import { sveltekit } from "@sveltejs/kit/vite";
import { svelteTesting } from "@testing-library/svelte/vite";
${hasUiShadcn ? 'import tailwindcss from "@tailwindcss/vite";\n' : ""}import { defineConfig } from "vite";

export default defineConfig({
  plugins: [sveltekit(), svelteTesting()${hasUiShadcn ? ", tailwindcss()" : ""}],
${testConfigSvelte}
});
`;
  } else if (hasSvelte) {
    // Plain Svelte + Vite. No component smoke test is generated for a bare
    // Svelte app, so the test config tolerates no test files (mirrors the bare
    // Node scaffold) while keeping the coverage gate for when tests are added.
    content = `import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [svelte()],
${testConfigVanilla}
});
`;
  } else {
    content = `import { defineConfig } from "vitest/config";

export default defineConfig({
${testConfigVanilla}
});
`;
  }

  return {
    filePath: "vite.config.js",
    content,
  };
}
