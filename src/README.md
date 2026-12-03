# `src`

The source of the component gallery. Webpack bundles it from `index.ts` into `docs/`, where it renders every example of `@arkitektum/altinn-studio-custom-components` with its markup, data and text resources. See [ARCHITECTURE.md](../ARCHITECTURE.md) for the build and render flow.

## Contents

| Path                         | What it holds                                                                                                |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------ |
| [`assets/`](assets/)         | Favicon and the SVG icons used on the page                                                                   |
| [`components/`](components/) | One example per custom component, grouped by component type                                                  |
| [`constants/`](constants/)   | Display names for component types and components                                                             |
| [`data/`](data/)             | Example form data and text resources the examples bind to                                                    |
| [`fonts/`](fonts/)           | The Roboto Flex web font                                                                                     |
| [`scripts/`](scripts/)       | Rendering of the page, the sidebar and the "Prøv selv" panel                                                 |
| [`styles/`](styles/)         | The page stylesheet                                                                                          |
| `index.html`                 | Page shell, used as the Webpack HTML template                                                                |
| `index.ts`                   | Entry point: imports the components package, builds a preview for every example and renders the page on load |
| `types.ts`                   | `ComponentMarkup`, `ComponentExample` and the result types passed between the parts of the gallery           |
| `assets.d.ts`                | Module declarations so `.svg` and `.css` imports type-check                                                  |
| `globals.d.ts`               | Types for the globals the page sets (`textResources`, `defaultTextResources`, `__PRERENDERING__`)            |

Tests sit next to the code they cover as `*.test.ts` and run with Jest. `index.test.ts` covers `getResults`, and `relatedRepositories.test.ts` checks this repository's row in the related repositories table in `ARCHITECTURE.md` against `package.json`.
