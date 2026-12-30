2026-12-30 13:00: [Build] [Dependencies] Upgrade all dependencies, adopt TypeScript 6/7 side-by-side setup, and clear 43 of 45 audit vulnerabilities via pnpm overrides.
2026-12-30 12:00: [Feature] [Backend] Add Vulkan compute backend (--use-vulkan)
2026-11-16 12:12: [Build] [TypeScript] Upgrade to TypeScript 6 and use Node16 module resolution for Electron.
2026-11-16 12:08: [Fix] [Build] Remove Vite 8 config warnings and migrate esbuild options to Rolldown.
2026-11-16 12:06: [Fix] [Build] Use Vite 8-compatible function-based chunk assignment for vendor bundles.
2026-11-16 11:59: [Fix] [Dependencies] Upgrade packages, patch transitive advisories, and update the browser icon for Lucide 1.x.
2026-11-16 11:53: [Build] [Release] Add Linux clean, artifact-check, upload, and publish scripts.
2026-11-16 11:45: [Fix] [Launch] Detect `Server: ready` as an SD.Next server-ready marker.
2026-11-16 11:25: [Fix] [Git] Force branch checkout to discard local changes that block switching.
2026-11-16 10:27: [Fix] [UI] Report upgrade/test completion, verify the installed commit, and refresh version information.
2026-11-16 10:09: [Fix] [Git] Fetch configured branches from origin when no local branch exists, allowing switching to dev on shallow clones.
2026-11-16 09:58: [Build] [Packaging] Declare pnpm@11.24.0 in the root manifest to silence workspace package-manager detection warning.
2026-10-24 19:45: [Launch] Autodetect VS build tools presence and initialize environment on launch.
2026-10-24 19:25: [Fix] [Main] Return absolute paths for portable git/python executables so venv creation no longer fails with spawnSync ENOENT when the installation directory is inside the launcher working directory.
2026-08-22 00:00: [Fix] [Main] Forward update launch options so the update button starts app with upgrade/test flags, not normal launch flags.
2026-03-09 16:00: [Fix] [Main] Corrected renderer HTML path when packaged to respect app.getAppPath() (avoids ERR_FILE_NOT_FOUND on manual exe startup)
2026-03-09 16:15: [UI] Do not style bootstrap-required notice as an error; message no longer prefixed with "Error:" and renderer ignores it for red colouring.
2026-03-09 16:30: [UI] Bootstrap-required status now uses newline separator instead of pipe; renderer converts newline into <br/>s for multi-line display.
2026-03-09 16:45: [UI] Skip update check / "Checking updates..." when Git tool is unavailable; status defaults to up-to-date until Git returns.
2026-03-09 17:00: [Build] package:dir script now also zips the win-unpacked output into dist; adds `scripts/zip-dir.js` helper (named <name>-<version>.zip).
2026-03-09 17:15: [Build] Added `publish` npm script to bump patch version, build installer/dir and create a GitHub prerelease with both EXE and ZIP (requires `gh` CLI).
2026-03-10 10:00: [Feature] [Bootstrap] Honor configured installationPath when unpacking portable runtimes; binary/bootstrapping functions now parameterized and IPC/startup use config path.
2026-03-09 17:25: [Build] Make `package:exe` run `zip-dir.js` so the zip is recreated when only the exe is built (previously packaging exe removed existing zip).
