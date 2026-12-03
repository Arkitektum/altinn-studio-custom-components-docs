# `src/constants`

The Norwegian display names the gallery shows in the sidebar and section headings. Read through the lookups in [`src/scripts/helpers.ts`](../scripts/helpers.ts), which fall back to the key itself when a name is missing.

## Contents

| Path                    | What it holds                                                                                          |
| ----------------------- | ------------------------------------------------------------------------------------------------------ |
| `componentNames.ts`     | Display name per component tag name                                                                    |
| `componentTypeNames.ts` | Display name per component type, keyed as in `src/components/index.ts` (for example `field` is "Felt") |
