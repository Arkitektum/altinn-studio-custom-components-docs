# `src/components`

The component examples the gallery shows, one file per custom component, in a folder per component type. Each file exports a `ComponentExample` (see `src/types.ts`): the component's `markup`, and optionally `defaultResourceBindings` and display `options`. The data and text resources the markup binds to live in [`src/data`](../data/).

## Contents

| Path                                     | What it holds                                                                               |
| ---------------------------------------- | ------------------------------------------------------------------------------------------- |
| [`typography/`](typography/)             | Heading and paragraph text examples                                                         |
| [`field/`](field/)                       | Single field examples                                                                       |
| [`list/`](list/)                         | List examples                                                                               |
| [`description-list/`](description-list/) | Description list example                                                                    |
| [`table/`](table/)                       | Table examples                                                                              |
| [`matrix/`](matrix/)                     | Matrix example                                                                              |
| [`summation/`](summation/)               | Summation examples                                                                          |
| [`group/`](group/)                       | Group examples                                                                              |
| [`grouplist/`](grouplist/)               | Group list examples                                                                         |
| [`layout/`](layout/)                     | Subform layout examples                                                                     |
| `index.ts`                               | Imports every example and exports them grouped by type, in the order the gallery shows them |
| `componentsWithoutExamples.ts`           | Components the package ships that deliberately have no example, grouped by reason           |

## Tests

- `index.test.ts`: every tag name in the utils package's `customElementTagNames` has an example or is listed in `componentsWithoutExamples.ts`.
- `dataModelBindings.test.ts`: each example binds exactly the `dataModelBindings` keys its component reads, according to the package's `dataModelBindingKeys.json`.
- `resourceBindings.test.ts`: every resource id an example names exists in `src/data/textResources.ts` or in the package's own text resources.
- `resourceBindingDefaults.test.ts`: every `resourceBindings` key an example names is one its component reads, and its `defaultResourceBindings` list exactly the component's defaults, according to the package's `resourceBindingDefaults.json`.
