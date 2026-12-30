# ui-page

What is unusual here. The README has the commands and the layout.

- **`portfolio/` is what Prism shows of this app,** and all of it is public after the merge. Before
  a merge that changes it, `pnpm --dir ../prism check-entry "$PWD"` passes, and Jonas looks at the
  pictures and says yes, every time.
- **The pictures in `portfolio/` come from `pnpm pictures`.** Which looks they show is in
  `scripts/made-up.ts`.
- **Node comes from pnpm.** `package.json` pins it and pnpm downloads it. Run
  everything through `pnpm`: a bare `node` is the machine's own, which may be
  older.
- **The server's TypeScript is not built.** Node runs `src/server` and
  `src/contract` as they are. So imports name the file with its `.ts`, type
  imports say `import type`, and enums and parameter properties do not work.
- **The server's code is `src/server` and `src/contract`.** Only these two reach
  the image. Code elsewhere works on a laptop, and a route that loads it with
  `import()` fails only when it is live.
- **The server has another port at every `pnpm dev`.** Ask the API through the
  address of the page, as in `http://localhost:5173/api/hello`. Vite prints that
  address, and takes the next port when another project runs.
- **The API lives under `/api`,** in every project. What is missing there gets a
  404 as JSON. Any other address gets the page, unless it looks like a file.
- **`contract.json` is written by `pnpm platform contract`,** and holds only the
  routes that say who uses them. Commit it with the change. A change that breaks
  a user fails `pnpm verify`. The README of `@vyoh/platform` says how to rename
  or remove something.
- **There is no API here,** only `/health` and the reporter of errors. `src/contract` is
  empty, and stays because the image is built with it.
- **A new part of `@vyoh/ui` stops the build** until it has two files:
  `src/web/parts/<name>.tsx` with an `Example`, which the page also shows as code, and
  `src/web/about/<name>.tsx` with its group, its sentence and its states. Put nothing in
  the first that someone would not copy.
- **A test fails** when a component of a part is in no example, and when a class of
  `ui.css` is on no real part. What is marked with `isCopy` does not count: a copy that is
  written by hand, or a state that the example shows only later.
- **All icons are only on `/icons`,** from `virtual:icons`, which `src/web/build/facts.ts`
  makes. An `import()` of `@vyoh/ui/icons` would bring them all to the first page, because
  the switch takes three from the same module. A test looks at that.
- **A look is a file,** in the package or in `src/web/looks/`, and the page finds it by
  itself. `src/web/build/facts.ts` puts each in the page as it is, turned off. Do not
  import one in `styles.css`: its values would win from every other look. The reasons for
  the two looks here are in `docs/look.md`. A new one comes last in the bar until `ORDER`
  in `facts.ts` has it.
- **The page writes no colour, font or corner of its own.** Take classes such as `bg-card`
  and `text-muted-foreground`, or the page does not follow the look.
- **Sizes and contrast are never typed.** The build weighs the parts, and
  `src/web/contrast.ts` measures in the browser of the visitor. A part with words on a
  picture says "not measured", and the test fails on it.
- **What a part of `@vyoh/ui` lacks** is a change in `github.com/sergeantjonas/platform`,
  and no repair here.
- **`public/preview.png` is made by hand,** for whoever shares a link. Make it again when
  the top of the page changes: 1200 by 630 px.
- **Dates come from `@vyoh/server/dates`,** and not from `Intl`, which writes others in
  Safari. A moment has a zone (`z.iso.datetime()`), and a day has none (`z.iso.date()`).
- **Errors in the page end in the log of the server,** as `an error in the page`. An
  error that your own code catches is only there when it calls `report()`.
- **Only `dependencies` reach the image.** What the server imports goes there.
  What the page imports goes in `devDependencies`, because Vite bundles it.
- **`.github/workflows/pipeline.yml` is written by `pnpm platform update`,** from the
  template of all projects and `pageParts` in `platform.jsonc`. The Dockerfile, the
  checks and the shared settings come from `@vyoh/platform`. A change to any of these is
  a change for all projects, in `github.com/sergeantjonas/platform`.
- **After a new version of `@vyoh/platform`, run `pnpm platform update`** and
  commit what it writes. Until then `pnpm verify` can fail at its first check.
  `@vyoh/server` and `@vyoh/ui` always get the same version.
- **Install scripts of dependencies do not run,** and a version must be a day
  old before pnpm installs it. Both are settings in `pnpm-workspace.yaml`. A new
  dependency that needs its script stops the install until it is listed there.
- **A new pnpm version changes two things** in `packageManager`: the number and
  the hash behind it.
- **Run `pnpm verify` before a commit.** Its last two checks need Docker.
