# kyuto-prod

Kyuto production API for the BlueDesk release desk. The process listens on `PORT` (default `3000`) and answers `GET /` with a service descriptor and `GET /health` with `{ ok, service, status, startedAt, time }`.

## THIS IS A DEMO FIXTURE

**THIS IS A DEMO FIXTURE.** Owned by the BlueDesk team for authorized testing only.

`package.json` pins two packages to releases from the September 2025 npm compromise:

- `chalk@5.6.1` (MAL-2025-46969)
- `debug@4.4.2` (MAL-2025-46974)

**Never `npm install` while `chalk` and `debug` are at those versions.** Do not generate a lockfile from those pins, and do not start the server against them.

PatchMan will open pin PRs here to move those dependencies off the compromised releases.

Probe may scan this repository only with an explicit consent phrase from the owner.
