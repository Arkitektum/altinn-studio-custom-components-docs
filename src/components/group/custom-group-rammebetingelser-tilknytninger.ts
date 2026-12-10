import type { ComponentExample, ComponentMarkup } from "../../types.ts";

const markup = {
    id: "custom-group-rammebetingelser-tilknytninger",
    type: "Custom",
    tagName: "custom-group-rammebetingelser-tilknytninger",
    hideIfEmpty: false,
    hideTitle: false,
    dataModelBindings: {
        data: "customGroup.rammebetingelserTilknytninger"
    }
} satisfies ComponentMarkup;

const defaultResourceBindings = {
    title: "resource.rammebetingelser.tilknytning.title",
    emptyFieldText: "resource.emptyFieldText.default",
    adkomst: {
        title: "resource.rammebetingelser.adkomst.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    adkomstErNyEllerEndretAdkomst: {
        title: "resource.rammebetingelser.adkomst.erNyEllerEndretAdkomst.title",
        trueText: "resource.trueText.default",
        falseText: "resource.falseText.default"
    },
    adkomstVegtype: {
        title: "resource.rammebetingelser.adkomst.vegtype.title"
    },
    adkomstErTillatelseGitt: {
        title: "resource.rammebetingelser.adkomst.erTillatelseGitt.title",
        trueText: "resource.trueText.default",
        falseText: "resource.falseText.default",
        defaultText: "resource.emptyFieldText.default"
    },
    avloep: {
        title: "resource.avloep.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    avloepHarTinglystErklaering: {
        title: "resource.rammebetingelser.avloep.harTinglystErklaering.title",
        trueText: "resource.trueText.default",
        falseText: "resource.falseText.default"
    },
    avloepKrysserAvloepAnnensGrunn: {
        title: "resource.rammebetingelser.avloep.krysserAvloepAnnensGrunn.title",
        trueText: "resource.trueText.default",
        falseText: "resource.falseText.default"
    },
    avloepTilknytningstype: {
        title: "resource.tilknytning.title"
    },
    avloepSkalInstallereVannklosett: {
        title: "resource.rammebetingelser.avloep.skalInstallereVannklosett.title",
        trueText: "resource.trueText.default",
        falseText: "resource.falseText.default"
    },
    avloepHarUtslippstillatelse: {
        title: "resource.rammebetingelser.avloep.harUtslippstillatelse.title",
        trueText: "resource.trueText.default",
        falseText: "resource.falseText.default"
    },
    overvann: {
        title: "resource.overvann.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    overvannLedesOvervannTilTerreng: {
        title: "resource.rammebetingelser.overvann.ledesOvervannTilTerreng.title",
        trueText: "resource.trueText.default",
        falseText: "resource.falseText.default"
    },
    overvannLedesOvervannTilAvloepssystem: {
        title: "resource.rammebetingelser.overvann.ledesOvervannTilAvloepssystem.title",
        trueText: "resource.trueText.default",
        falseText: "resource.falseText.default"
    },
    vannforsyning: {
        title: "resource.vannforsyning.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    vannforsyningBeskrivelse: {
        title: "resource.beskrivelse.title"
    },
    vannforsyningHarTinglystErklaering: {
        title: "resource.rammebetingelser.vannforsyning.harTinglystErklaering.title",
        trueText: "resource.trueText.default",
        falseText: "resource.falseText.default"
    },
    vannforsyningKrysserVannforsyningAnnensGrunn: {
        title: "resource.rammebetingelser.vannforsyning.krysserVannforsyningAnnensGrunn.title",
        trueText: "resource.trueText.default",
        falseText: "resource.falseText.default"
    },
    vannforsyningTilknytningstype: {
        title: "resource.tilknytning.title"
    }
};

export default { markup, defaultResourceBindings } satisfies ComponentExample;
