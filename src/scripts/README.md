# `src/scripts`

The browser code that builds the gallery page from the rendered examples. `src/index.ts` calls into these after it has built a preview for every example.

## Contents

| Path                     | What it holds                                                                                                                    |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `renderers.ts`           | Renders the results and the sidebar, and sets up sidebar search, scroll spy, mobile navigation, the theme toggle and back to top |
| `playgroundRenderers.ts` | The DOM of the "Prøv selv" panel: fields for each data value and markup flag                                                     |
| `playground.ts`          | The data side of the panel, without DOM: field kinds, changed copies of data, and which markup flags to offer                    |
| `highlight.ts`           | highlight.js set up for JSON, and re-highlighting a block after its text changes                                                 |
| `helpers.ts`             | Display name lookups for components and component types                                                                          |

Tests sit next to the code as `*.test.ts`.
