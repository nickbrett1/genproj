# Memo: every generated devcontainer warns about oh-my-zsh insecure completion directories

Status: fix in working tree. Author: goose. Date: 2026-12-06.

## Defect

Every newly generated devcontainer prints this on shell start:

```
[oh-my-zsh] Insecure completion-dependent directories detected:
drwxrwxrwx 1 node node 0 ... /home/node/.oh-my-zsh/cache/completions
```

oh-my-zsh's `lib/compfix.zsh` refuses to load completions from any directory in
`fpath` that the group or others can write, and prints the warning on **every**
shell start until the mode is fixed.

## Root cause (measured, not guessed)

`oh-my-zsh.sh:67` does `mkdir -p "$ZSH_CACHE_DIR/completions"`. `mkdir` applies
the process umask, and the devcontainer images run with **umask 002**
(group-writable, for the shared workspace). The cache directory itself comes
from the image (`755`, built with umask 022) but `completions/` does not exist
in the image, so it is created at first shell start as `0777 & ~002` = **775** —
group-writable, which is exactly what `compaudit` rejects.

Reproduced in the genproj devcontainer:

```
$ mv ~/.oh-my-zsh/cache/completions /tmp/c
$ (umask 0002; zsh -i -c exit)
$ stat -c '%a' ~/.oh-my-zsh/cache/completions
775
$ chmod 755 ~/.oh-my-zsh/cache/completions   # no warning on the next shell
```

A shell started with umask 000 (seen once on this container, 17:57) produces
`777` and a `.zcompdump` of `666` — same failure, louder.

## Fix

Three layers, all idempotent, so both new images and already-running containers
heal:

1. **Dockerfile (all five `devcontainer-*-dockerfile.template`)** — right after
   the oh-my-zsh install, before anything can start a shell:

   ```
   && mkdir -p "$HOME/.oh-my-zsh/cache/completions" \
   && chmod 755 "$HOME/.oh-my-zsh/cache" "$HOME/.oh-my-zsh/cache/completions" \
   ```

   oh-my-zsh's `[[ -d ... ]] || mkdir` then reuses the 755 directory instead of
   creating a loose one.

2. **`devcontainer-zshrc-full.template`** — immediately before
   `source $ZSH/oh-my-zsh.sh`: `mkdir -p` the same path and `chmod go-w` it.
   Self-heals containers built from an older image (and the umask-000 case).

3. **`devcontainer-post-create-setup.sh`** — next to the existing
   "Creating Oh My Zsh custom directories" block, same mkdir + `chmod 755`.
   Runs once per container creation, before the first interactive shell.

Deliberately **not** used: `ZSH_DISABLE_COMPFIX=true`. It hides the check
instead of fixing the permissions, and it is a global opt-out of the guard that
exists to stop a writable directory from injecting completions.

## Tests

`tests/generator/file-generator.test.js` pins the full Dockerfile text for the
java/python/node templates, so those literals gained the same two lines (plus
the explanatory comment above the `RUN`) and
`src/generator/templates.generated.js` was rebuilt.

## Dogfood

`/workspaces/genproj/.devcontainer/{Dockerfile,.zshrc,post-create-setup.sh}`
carried the same defect and got the same three edits.
