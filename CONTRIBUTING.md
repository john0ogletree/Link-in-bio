# Contributing

## Browser only

Every repository is browser based and client-side. Plain HTML, CSS and
JavaScript, served as files:

- no `package.json`, no npm, no `node_modules`
- no build step, no bundler, no transpiler
- no server code and no API keys

A check that needs a tool chain runs outside the repository, or it becomes a
page in the repository that any browser can open.

## Commits

**Identity.** Every commit is authored and committed as:

```
john0ogletree <jo783750@gmail.com>
```

Set it per command rather than persisting it in shared Git config:

```bash
git -c user.name="john0ogletree" -c user.email="jo783750@gmail.com" commit -m "..."
```

**Message format.** A short imperative subject line, a blank line, then a body
explaining what changed and why. The message ends after the body.

**No attribution.** Commit messages must not carry attribution lines,
`Co-Authored-By:` trailers or generated-by footers.
