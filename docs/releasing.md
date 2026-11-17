# Releases

Releases are prepared manually from Conventional Commits on `main`.

- Review commits since the last release: `feat:` calls for a minor release,
  `fix:` a patch release, and `feat!:` or a `BREAKING CHANGE:` footer a major release.
- Update the version in `package.json` and `package-lock.json`, and add the
  release section to `CHANGELOG.md`. Preserve the existing changelog history.
- Run `npm test`, `npm run build`, and `npm run test:e2e` before committing
  the release preparation as `chore: release vX.Y.Z`.
- After release approval, create the annotated `vX.Y.Z` tag, push `main` and
  the tag together, and publish the GitHub release with its notes and compare link.

Pushing ordinary commits does not create a release PR, tag, or GitHub release.
`CHANGELOG.md` remains tracked and excluded from the generated site.
