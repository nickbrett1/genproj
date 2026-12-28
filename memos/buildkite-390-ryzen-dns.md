# Buildkite 390 — generated_e2e failed on `ENOTFOUND ryzen`

- **Build:** 390 (main, commit `002f723`) — https://buildkite.com/nick-brett/genproj/builds/390
- **Failing step:** `:test_tube: Generated project e2e (sveltekit + ui-shadcn, computed style)`
  (`generated_e2e`, job `01a2b95c-93fc-45a6-91df-7f39ac97c449`)
- **Symptom:** `npx shadcn-svelte@1.8.1 add theme` printed
  `CLI Error: Failed to fetch registry. ... [cause]: Error: getaddrinfo ENOTFOUND ryzen`,
  then 8 assertions failed (theme not merged, bundle lacks tokens, computed styles transparent).
- **Root cause:** `COMPONENTS_REGISTRY_URL` (Doppler `common/dev`) is the Tailscale
  MagicDNS name `http://ryzen:3012/r`. The `node:22-bookworm` container created by
  the Buildkite docker plugin did not inherit the host's MagicDNS resolver, so
  `ryzen` did not resolve inside the container. The registry itself is healthy —
  from this devcontainer both `curl http://ryzen:3012/r/v1.11.0/index.json` and the
  direct tailnet IP `100.127.135.108:3012` return HTTP 200, and the verify script
  passes locally (`COMPONENTS_REGISTRY_URL=http://ryzen:3012/r`). The previous
  build on main (387) had passed with the same URL, so this is a container-DNS
  ambient failure rather than a code/registry regression.
- **Fix:** `.buildkite/pipeline.yml` — add `add-host: ["ryzen:host-gateway"]` to the
  docker plugin on the `generated_e2e` step, so the registry name resolves to the
  host running the registry without depending on MagicDNS (or hardcoding an IP).
- **Committed:** `115843a ci(buildkite): map ryzen to host-gateway in generated_e2e`
  (pushed to `main`, triggering build 391).
- **Result:** build 391 (https://buildkite.com/nick-brett/genproj/builds/391) —
  **all 5 steps passed**, including `generated_e2e`.
- **Reproduced locally:** `COMPONENTS_REGISTRY_URL=http://ryzen:3012/r node
scripts/verify-generated-ui-shadcn-e2e.mjs` passed its compiled-CSS checks
  (`GENPROJ_E2E_SKIP_RENDER=1`), confirming the registry and generator were fine
  and only container DNS resolution of `ryzen` was broken in CI.
