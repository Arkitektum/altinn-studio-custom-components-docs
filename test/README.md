# `test`

Jest stand-ins for files that Webpack handles through loaders. `jest.config.js` maps imports to them through `moduleNameMapper`. The tests themselves are under `src/` as `*.test.ts`.

## Contents

| Path           | What it holds                                               |
| -------------- | ----------------------------------------------------------- |
| `styleMock.js` | Stands in for `.css` imports                                |
| `assetMock.js` | Stands in for `.svg` imports, as the string `test-icon.svg` |
