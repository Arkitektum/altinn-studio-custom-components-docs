import type { ComponentExample, ComponentMarkup } from "../../types.ts";

const markup = {
    id: "customTable-eiendom",
    type: "Custom",
    tagName: "custom-table-eiendom",
    size: "h3",
    hideIfEmpty: true,
    dataModelBindings: {
        data: "customTable.eiendom"
    },
    resourceBindings: {
        title: "resource.eiendomByggested.title"
    }
} satisfies ComponentMarkup;

const defaultResourceBindings = {
    adresse: {
        title: "resource.adresse.title",
        emptyFieldText: "resource.emptyFieldText.address"
    },
    eiendomsidentifikasjonGaardsnummer: {
        title: "resource.gaards-nummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    eiendomsidentifikasjonBruksnummer: {
        title: "resource.bruks-nummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    eiendomsidentifikasjonSeksjonsnummer: {
        title: "resource.seksjons-nummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    eiendomsidentifikasjonFestenummer: {
        title: "resource.feste-nummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    bolignummer: {
        title: "resource.bruksenhets-nummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    bygningsnummer: {
        title: "resource.bygnings-nummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    title: "resource.eiendomByggested.title",
    emptyFieldText: "resource.emptyFieldText.default"
};

export default { markup, defaultResourceBindings } satisfies ComponentExample;
