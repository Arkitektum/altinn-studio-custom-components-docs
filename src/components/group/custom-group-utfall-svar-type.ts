import type { ComponentExample, ComponentMarkup } from "../../types.ts";

const utfallType = "svv";

// The title depends on the utfall type, so the component has no default for it: the parent
// custom-grouplist-utfall-svar-type resolves the type into a flat `title` binding, and this example does the same.
const markup = {
    id: "custom-group-utfall-svar-type",
    type: "Custom",
    tagName: "custom-group-utfall-svar-type",
    dataModelBindings: {
        data: "customGroup.utfallSvarType"
    },
    resourceBindings: {
        title: `resource.utfallBesvarelse.utfallSvar.${utfallType?.toLowerCase()}.header`,
        emptyFieldText: "resource.emptyFieldText.default"
    }
} satisfies ComponentMarkup;

const defaultResourceBindings = {
    kommentar: {
        title: `resource.kommentar.title`
    },
    tema: {
        title: `resource.tema.title`
    },
    utfallSvarStatus: {
        title: `resource.status.title`,
        status: `resource.utfallBesvarelse.utfallSvar.status`,
        erUtfallBesvaresSenere: `resource.utfallBesvarelse.utfallSvar.erUtfallBesvaresSenere`,
        erUtfallBesvart: `resource.utfallBesvarelse.utfallSvar.erUtfallBesvart`
    },
    vedleggsliste: {
        title: `resource.vedlegg.title`
    }
};

export default { markup, defaultResourceBindings } satisfies ComponentExample;
