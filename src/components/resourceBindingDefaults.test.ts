import { describe, expect, it } from "@jest/globals";
import componentGroups from "./index.ts";
import resourceBindingDefaults from "@arkitektum/altinn-studio-custom-components/dist/resourceBindingDefaults.json";

/**
 * Whether the resource bindings each example names are ones its component reads, and whether its `defaultResourceBindings` are the component's own defaults.
 *
 * The components package lists, for each component, every `resourceBindings` key it reads, written as a layout writes it (`title`, `navn.title`), with the text resource id it uses when the key is left out, or `null` when it uses none. `defaultResourceBindings` are meant to mirror those defaults and are shown in the gallery's markup, so a key the component does not read, a default it does not have, an old id or a missing default all teach the wrong markup. An example's own `markup.resourceBindings` may set any text, but only for keys the component reads.
 */
type Defaults = Record<string, string | null>;

const defaultsByTagName: Record<string, Defaults> = resourceBindingDefaults;

/** Every text an object of resource bindings names, keyed by its path as a layout writes it. */
function byPath(resourceBindings: unknown, prefix = ""): Record<string, string> {
    if (!resourceBindings || typeof resourceBindings !== "object") {
        return {};
    }
    const paths: Record<string, string> = {};
    for (const [key, value] of Object.entries(resourceBindings)) {
        Object.assign(paths, typeof value === "string" ? { [`${prefix}${key}`]: value } : byPath(value, `${prefix}${key}.`));
    }
    return paths;
}

/** What an example names wrong for its component, one line per finding. */
function findingsFor(tagName: string, markupBindings: unknown, defaultBindings: unknown, defaults: Defaults) {
    const inMarkup = byPath(markupBindings);
    const listed = byPath(defaultBindings);
    return [
        ...Object.keys(inMarkup)
            .filter((path) => !Object.hasOwn(defaults, path))
            .map((path) => `${tagName}: names ${path} in its markup, which the component does not read`),
        ...Object.entries(listed).flatMap(([path, id]) => {
            if (!Object.hasOwn(defaults, path)) return [`${tagName}: lists ${path}, which the component does not read`];
            if (defaults[path] === null) return [`${tagName}: lists ${path} = ${id}, which the component has no default for`];
            if (defaults[path] !== id) return [`${tagName}: lists ${path} = ${id}, the component's default is ${defaults[path]}`];
            return [];
        }),
        // An example without defaultResourceBindings writes what it shows in its markup, so only one that lists defaults is held to listing them all.
        ...(defaultBindings
            ? Object.entries(defaults)
                  .filter(([path, id]) => id !== null && !Object.hasOwn(listed, path) && !Object.hasOwn(inMarkup, path))
                  .map(([path, id]) => `${tagName}: leaves out ${path} = ${id}`)
            : [])
    ];
}

describe("the resource bindings the examples name", () => {
    it("are ones the component reads, with defaultResourceBindings listing exactly the component's defaults", () => {
        const findings = Object.values(componentGroups)
            .flatMap((group) => Object.values(group))
            .flatMap((example) =>
                findingsFor(
                    example.markup.tagName,
                    example.markup.resourceBindings,
                    example.defaultResourceBindings,
                    defaultsByTagName[example.markup.tagName] || {}
                )
            );

        expect(findings).toEqual([]);
    });
});

describe("findingsFor", () => {
    const defaults: Defaults = { title: "resource.default.title", "navn.title": "resource.navn.title", defaultText: null };

    it("accepts the component's own defaults, written flat or nested", () => {
        const listed = { title: "resource.default.title", navn: { title: "resource.navn.title" } };
        expect(findingsFor("custom-x", {}, listed, defaults)).toEqual([]);
    });

    it("accepts a default left out of defaultResourceBindings when the markup sets it", () => {
        expect(findingsFor("custom-x", { title: "resource.own.title" }, { navn: { title: "resource.navn.title" } }, defaults)).toEqual([]);
    });

    it("lets an example without defaultResourceBindings set only the texts it shows", () => {
        expect(findingsFor("custom-x", { title: "resource.own.title" }, undefined, defaults)).toEqual([]);
    });

    it("reports a key not read, a default the component lacks, an old id and a missing default", () => {
        const listed = { title: "resource.old.title", defaultText: "resource.emptyFieldText.default", unit: "resource.unit.meterSquared" };
        expect(findingsFor("custom-x", { kommentar: { title: "resource.kommentar.title" } }, listed, defaults)).toEqual([
            "custom-x: names kommentar.title in its markup, which the component does not read",
            "custom-x: lists title = resource.old.title, the component's default is resource.default.title",
            "custom-x: lists defaultText = resource.emptyFieldText.default, which the component has no default for",
            "custom-x: lists unit, which the component does not read",
            "custom-x: leaves out navn.title = resource.navn.title"
        ]);
    });
});
