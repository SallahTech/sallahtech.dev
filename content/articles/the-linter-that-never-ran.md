---
title: The linter that never ran
date: 2026-12-14
summary: >-
  We had ESLint, a config and a pre-commit hook. None of it had ever checked a
  single one of our 6,378 TypeScript files. Here is how I found out, and how I
  switched it on without blocking the whole team.
tags:
  - typescript
  - eslint
  - code-quality
draft: false
---
We had a linter. We had a config file. We had a pre-commit hook that ran it on every commit.

It had never checked a single one of our 6,378 TypeScript files.

## How I found out

By accident. I ran ESLint by hand on one file and got this back:

```
The keyword 'interface' is reserved
```

That error means ESLint is reading TypeScript as if it were plain JavaScript. So I went looking at what it was actually doing, and found three problems stacked on top of each other:

1. **The config it loaded had no TypeScript parser.** Any `.ts` or `.tsx` file it touched, it couldn't read.
1. **A second, stricter config sat right next to it and was never loaded.** Even if it had been, it ignored every file.
1. **The lint script and the commit hook only looked at `.js` files.** So the first two problems never showed up. ESLint ran on every commit, found nothing to check, and passed.

Every commit went through a green check that meant nothing. Everyone on the team, me included, assumed the code was being linted.

That's worse than having no linter. With no linter you know you're on your own. With a silent one, you stop looking.

## The first real run

Once ESLint could actually read TypeScript, I ran it across the whole codebase:

- **1,818 errors**
- **10,584 warnings**

Turning all of that on as-is would have blocked every commit on the team until someone fixed twelve thousand problems. Nobody was going to do that, so the likely outcome was someone switching it off again within a week.

## Measure before you decide

So I didn't decide anything yet. I grouped the results by rule and looked at what each rule was actually catching.

Most of the volume came from rules with a long backlog behind them: `any` types, unused variables and imports, leftover `console.log` calls, missing hook dependencies. Real issues, but none of them break the app today, and fixing them is a gradual cleanup, not a release blocker.

A small set of rules only ever fire on code that is definitely wrong:

- unreachable code
- a JSX component that isn't defined
- duplicate `case` clauses in a `switch`
- branches that can never run

That gave me the split:

- **Backlog rules became warnings.** You see them in your editor. They never block a commit.
- **Definite-bug rules stayed errors.** They block the commit, and they run on every staged file.

A simplified version of the idea:

```js
rules: {
  // Definite bugs: block the commit
  "no-unreachable": "error",
  "no-duplicate-case": "error",
  "react/jsx-no-undef": "error",

  // Backlog: visible, never blocking
  "@typescript-eslint/no-explicit-any": "warn",
  "@typescript-eslint/no-unused-vars": "warn",
  "no-console": "warn",
  "react-hooks/exhaustive-deps": "warn",
}
```

## 17 errors, all real

With that split, 1,818 errors became **17**. I went through every one. None were noise.

One of them was a live crash. A component imported `Typograph` instead of `Typography`. That page had been broken in production for almost three months.

The type checker had reported it too. But it was buried under hundreds of old type errors that nobody reads anymore, so it may as well not have.

All 17 were fixed the same afternoon. Every commit is now checked in a few seconds, and the warnings shrink a little every time someone touches a file.

## What I took from it

- **Check that your tools actually run.** A passing check is only worth something if it can fail. Break something on purpose and see if it notices.
- **A gate people switch off protects nothing.** Make the blocking set small enough that the team keeps it on.
- **Errors should mean bugs.** If the blocking list is mostly style, people learn to ignore it, and then they ignore the one that matters.

When did you last check that your linter actually runs?
