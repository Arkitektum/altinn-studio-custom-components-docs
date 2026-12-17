module.exports = {
    testEnvironment: "jsdom",
    verbose: true,
    // babel-jest reads babel.config.js, which webpack uses too. It is given as a path because jest's default, and the
    // string "babel-jest", resolve from jest-config's folder to its nested babel-jest and Babel 7, which cannot run
    // the project's Babel 8 presets.
    transform: {
        "\\.[jt]sx?$": require.resolve("babel-jest")
    },
    // webpack resolves these through loaders, so jest needs stand-ins. Stylesheets contribute nothing to behaviour,
    // and an imported SVG is only ever used as an <img src>, so a string stands in for it.
    moduleNameMapper: {
        "\\.css$": "<rootDir>/test/styleMock.js",
        "\\.svg$": "<rootDir>/test/assetMock.js"
    },
    testMatch: ["<rootDir>/src/**/*.test.ts"]
};
