import type { ComponentExample, ComponentMarkup } from "../../types.ts";

const markup = {
    id: "custom-table-plan",
    type: "Custom",
    tagName: "custom-table-plan",
    hideIfEmpty: false,
    hideTitle: false,
    size: "h2",
    dataModelBindings: {
        data: "customTable.plan"
    }
} satisfies ComponentMarkup;

const defaultResourceBindings = {
    navn: {
        title: `resource.navnPaaPlan.title`,
        emptyFieldText: "resource.emptyFieldText.default"
    },
    plantype: {
        title: `resource.typePlan.title`,
        emptyFieldText: "resource.emptyFieldText.default"
    },
    title: "resource.andrePlaner.title",
    emptyFieldText: "resource.emptyFieldText.default"
};

export default { markup, defaultResourceBindings } satisfies ComponentExample;
