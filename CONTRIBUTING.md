# Contributing to Vakil AI

Start with the [offline demo](README.md#try-the-routing-demo-in-under-a-minute). Use a supported Node.js 24 release. Run `npm run check:offline` before changing code.

## Small first contributions

- Add a fictional test in `checks/examples.test.mjs` for a punctuation or language variation. Explain which branch should handle it and why.
- Check that a model failure is clearly distinguishable from a live answer. Report the visible result without pasting a private conversation.
- Improve setup instructions by trying them on a fresh clone. Include the operating system and Node version in your report.

## Pull request checklist

1. Use a topic branch. Describe the user-visible problem and the smallest example that reproduces it.
2. Add a regression test. Keep examples fictional and deterministic. No API keys in tests.
3. Run the offline checks. For changes to the app, also run the following from the project root.

```bash
npm ci
npm run lint
npx tsc --noEmit
npm test -- --ci --runInBand
npm run build
```

4. Include results and list skipped checks. For UI changes attach a screenshot with synthetic data.
5. Flag any change to provider calls, logging, data retention or fallback behavior. Request review before merging.

## Reporting problems

Use [issues](https://github.com/lakshya2508/Vakil_AI/issues) for ordinary bugs. Include steps, expected result, actual result and the commit under test. Never attach case files, credentials or identifying facts. For potential exposure of private data, avoid public reproduction details. Use GitHub's private vulnerability reporting option if enabled, or request a private contact channel from the maintainer.
