# `src/data`

The example data the component examples in [`src/components`](../components/) bind to. `src/index.ts` passes the data to each component and puts the text resources on `globalThis` for the components to read, the way an Altinn app provides them.

## Contents

| Path               | What it holds                                                                                                                                                                                                                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dataModels.ts`    | Example form data, with a top-level key per component type (`customField`, `customTable`, ...) that `dataModelBindings` paths point into. Two examples bind outside these: `custom-group-dispensasjon-oversikt` to `dispensasjonOversikt` and `custom-table-part` to `tiltakshaver.kontaktperson` |
| `textResources.ts` | Example Bokmål text resources that `resourceBindings` ids point to, alongside the ones the components package ships                                                                                                                                                                               |
