# /build-fix — Error Resolution

Incrementally fix build, type, and runtime errors with minimal changes.

## Usage

`/build-fix`

## Process

1. **Detect Build System**

   | Indicator | Build Command |
   |-----------|---------------|
   | `package.json` with `build` script | `npm run build` or `pnpm build` |
   | `tsconfig.json` | `npx tsc --noEmit` |
   | `pyproject.toml` | `python -m py_compile` or `mypy .` |
   | `go.mod` | `go build ./...` |

2. **Parse and Group Errors**
   - Run build command, capture stderr
   - Group errors by file path
   - Sort by dependency order (imports/types before logic)
   - Count total for progress tracking

3. **Fix Loop (One at a Time)**

   For each error:
   1. Read the file with context around the error line
   2. Diagnose root cause
   3. Apply minimal fix via Edit tool
   4. Re-run build to verify
   5. Move to next error

4. **Guardrails**

   STOP and ask if:
   - A fix introduces more errors than it resolves
   - Same error persists after 3 attempts
   - Fix requires architectural changes
   - Errors stem from missing dependencies

5. **Summary**

   ```
   BUILD FIX RESULTS
   =================
   Errors fixed: X (list with file paths)
   Errors remaining: Y
   New errors introduced: Z (should be 0)
   Next steps: [if any remain]
   ```

## Rules

- Fix one error at a time for safety
- Prefer minimal diffs over refactoring
- Never change test expectations to make tests pass
- If a dependency is missing, suggest the install command but don't run it without approval
