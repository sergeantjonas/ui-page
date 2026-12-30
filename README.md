# ui-page

The public page of `@vyoh/ui`, at [ui.vyoh.gg](https://ui.vyoh.gg). It shows every shared
part of the projects on `vyoh.gg` in every look, light and dark, with its states, its size,
its contrast and its code. The package itself is in
[`platform`](https://github.com/sergeantjonas/platform/tree/main/packages/ui).

For own use, without support. It has no licence. The fonts in `src/web/looks/fonts` have
licences of their own, which are beside them.

## Working on it

You need pnpm and Docker. pnpm fetches the right Node itself: the version is in
`package.json`, and the Node on your machine is not used or changed.

```sh
pnpm dev                # the page on http://localhost:5173, the API behind it
pnpm verify             # the checks a change has to pass
pnpm format             # fixes formatting and what the linter can fix
pnpm platform contract  # writes contract.json, after a change to a route that others use
pnpm pictures           # takes the pictures in portfolio/ again
```

`pnpm dev` gives the server a free port, so two projects can run at once. The page
of the second one is then on the next port, which Vite prints.

`pnpm verify` stops at the first check that fails. A name runs one check alone,
such as `pnpm verify api`. The checks are:

1. `setup`: the project fits the installed version of `@vyoh/platform`, and its
   tests measure its look. When it does not fit, `pnpm platform update` writes what
   is missing.
2. `format`: formatting and lint
3. `types`: types
4. `contract`: `contract.json` fits the routes and breaks nothing for its users
5. `api`: API tests
6. `build`: build of the page and the image, with the page's size
7. `page`: page tests against that image, at phone size in WebKit and at desktop
   size in Chromium

The last one fetches both browsers the first time, about 170 MB. `pnpm pictures` needs
Chromium too, and makes `dist/web` again.

In a project that uses the contract of another one, `copies` comes after
`contract`: the other project still does what the copy says. The README of
`@vyoh/platform` says how to take one over.

## The pipeline

GitHub runs the checks of `pnpm verify` on every pull request, with the page tests
in four jobs beside each other (`pageParts` in `platform.jsonc`). After a merge it
runs them again on `main`, and uploads the image to `ghcr.io` meanwhile. The image
gets the hash of its commit once every job passed, and then goes live at
`ui.vyoh.gg`. That last job is skipped until the repo has a variable `DEPLOYS` with
the value `on`.

`pnpm platform launch` sets all of this up. It takes two runs, and says after the
first one what to do in between.

```sh
pnpm run deploy <commit>   # goes back to a commit, and holds the next merges
pnpm run deploy --release  # ends the hold with the newest commit of main
```

Going back holds the deploys, because the next merge would bring the fault back.
A merge during a hold still uploads its image, and its run then fails and says
how to release the hold.

## Where things are

| Path                  | What                                                                                        |
| --------------------- | ------------------------------------------------------------------------------------------- |
| `platform.jsonc`      | name, address and audience of the project, and in how many parts its page tests run         |
| `contract.json`       | what other projects may use, written by a command                                           |
| `src/server/`         | the server, without an API of its own                                                       |
| `src/web/parts/`      | an example of each part, which the page also shows as code                                  |
| `src/web/about/`      | what the page says about each part, and its states                                          |
| `src/web/icon*.tsx`   | the page at `/icons`, which searches all icons                                              |
| `src/web/looks/`      | the two looks that are made for this page                                                   |
| `src/web/build/`      | reads the parts, looks and sizes from the installed package                                 |
| `src/web/contrast.ts` | measures the contrast of what the browser shows                                             |
| `docs/look.md`        | what the two looks are for                                                                  |
| `portfolio/`          | what the site with all my apps shows of the shared parts                                    |
| `scripts/`            | takes the pictures for it, from the built page                                              |
| `tests/`              | tests of the server and the examples (`*.test.ts`), of the page and the image (`*.spec.ts`) |
| `.github/`            | the pipeline, which `pnpm platform update` writes                                           |
