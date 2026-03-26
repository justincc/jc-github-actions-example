# jc-example-github

A minimal TypeScript + pnpm project demonstrating a basic GitHub Actions CI workflow.

## Project structure

- **`src/index.ts`** — A few small utility functions (`add`, `capitalize`, `isPalindrome`)
- **`tests/index.test.ts`** — Unit tests using Vitest
- **`.github/workflows/ci.yml`** — The CI workflow

## Scripts

```bash
pnpm run lint    # Type-check with tsc --noEmit
pnpm run build   # Compile TypeScript to dist/
pnpm run test    # Run tests with Vitest
```

## CI workflow

The workflow in `.github/workflows/ci.yml` runs on every push and pull request to `main`. It performs these steps:

1. **Checkout** — clones the repo using `actions/checkout@v4`
2. **Install pnpm** — sets up pnpm using `pnpm/action-setup@v4`
3. **Setup Node.js** — configures Node 22 with pnpm dependency caching via `actions/setup-node@v4`
4. **Install dependencies** — runs `pnpm install`
5. **Lint** — type-checks the code (`pnpm run lint`)
6. **Build** — compiles TypeScript (`pnpm run build`)
7. **Test** — runs the test suite (`pnpm run test`)
