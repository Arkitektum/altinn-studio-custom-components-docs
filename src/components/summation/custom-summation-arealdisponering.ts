import type { ComponentExample, ComponentMarkup } from "../../types.ts";

const markup = {
    id: "custom-summation-arealdisponering",
    type: "Custom",
    tagName: "custom-summation-arealdisponering",
    hideTitle: false,
    hideIfEmpty: false,
    dataModelBindings: {
        data: "customSummation.arealdisponering"
    },
    resourceBindings: {
        emptyFieldText: "resource.rammebetingelser.arealdisponering.emptyFieldText",
        title: "resource.rammebetingelser.arealdisponering.title"
    }
} satisfies ComponentMarkup;

const defaultResourceBindings = {
    tomtearealet: {
        title: `resource.tomtearealet.title`
    },
    bebyggelsen: {
        title: `resource.rammebetingelser.arealdisponering.bebyggelsen.title`
    },
    arealBebyggelseEksisterende: {
        title: `resource.rammebetingelser.arealdisponering.arealBebyggelseEksisterende.title`,
        emptyFieldText: "resource.emptyFieldText.default"
    },
    arealBebyggelseNytt: {
        title: `resource.rammebetingelser.arealdisponering.arealBebyggelseNytt.title`,
        emptyFieldText: "resource.emptyFieldText.default"
    },
    arealBebyggelseSomSkalRives: {
        title: `resource.rammebetingelser.arealdisponering.arealBebyggelseSomSkalRives.title`,
        emptyFieldText: "resource.emptyFieldText.default"
    },
    arealSumByggesak: {
        title: `resource.rammebetingelser.arealdisponering.arealSumByggesak.title`,
        emptyFieldText: "resource.emptyFieldText.default"
    },
    beregnetMaksByggeareal: {
        title: `resource.rammebetingelser.arealdisponering.beregnetMaksByggeareal.title`,
        emptyFieldText: "resource.emptyFieldText.default"
    },
    parkeringsarealTerreng: {
        title: `resource.rammebetingelser.arealdisponering.parkeringsarealTerreng.title`,
        emptyFieldText: "resource.emptyFieldText.default"
    },
    tomtearealBeregnet: {
        title: `resource.rammebetingelser.arealdisponering.tomtearealBeregnet.title`,
        emptyFieldText: "resource.emptyFieldText.default"
    },
    tomtearealByggeomraade: {
        title: `resource.rammebetingelser.arealdisponering.tomtearealByggeomraade.title`,
        emptyFieldText: "resource.emptyFieldText.default"
    },
    tomtearealSomLeggesTil: {
        title: `resource.rammebetingelser.arealdisponering.tomtearealSomLeggesTil.title`,
        emptyFieldText: "resource.emptyFieldText.default"
    },
    tomtearealSomTrekkesFra: {
        title: `resource.rammebetingelser.arealdisponering.tomtearealSomTrekkesFra.title`,
        emptyFieldText: "resource.emptyFieldText.default"
    },
    title: "resource.rammebetingelser.arealdisponering.title",
    emptyFieldText: "resource.emptyFieldText.default"
};

export default { markup, defaultResourceBindings } satisfies ComponentExample;
