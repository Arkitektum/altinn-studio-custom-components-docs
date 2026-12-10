import type { ComponentExample, ComponentExampleOptions, ComponentMarkup } from "../../types.ts";

const markup = {
    id: "custom-gjennomfoeringsplan",
    type: "Custom",
    tagName: "custom-gjennomfoeringsplan",
    dataModelBindings: {
        versjon: "customLayout.gjennomfoeringsplan.versjon",
        gjennomfoeringsplan: "customLayout.gjennomfoeringsplan.gjennomfoeringsplan",
        metadata: "customLayout.gjennomfoeringsplan.metadata",
        kommunensSaksnummer: "customLayout.gjennomfoeringsplan.kommunensSaksnummer",
        eiendomByggested: "customLayout.gjennomfoeringsplan.eiendomByggested",
        ansvarligSoeker: "customLayout.gjennomfoeringsplan.ansvarligSoeker",
        ansvarligSoekerTiltaksklasse: "customLayout.gjennomfoeringsplan.ansvarligSoekerTiltaksklasse"
    }
} satisfies ComponentMarkup;

const defaultResourceBindings = {
    gjennomfoeringsplan: {
        title: "resource.gjennomfoeringsplan.title",
        description: "resource.gjennomfoeringsplan.description"
    },
    planenGjelder: {
        title: "resource.planenGjelder.title"
    },
    ansvarsfordeling: {
        title: "resource.ansvarsfordeling.title"
    },
    versjon: {
        title: "resource.gjennomfoeringsplannummer.title"
    },
    kommunensSaksnummer: {
        title: "resource.kommunensSaksnummer.title"
    },
    metadataProsjektnavn: {
        title: "resource.prosjekt.title"
    },
    metadataFtbId: {
        title: "resource.ftId.title"
    },
    tiltaksklasse: {
        title: "resource.tiltaksklasse.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    ansvarsomraade: {
        title: "resource.beskrivelseAvAnsvarsomraadet.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    ansvarligSoeker: {
        title: "resource.soeker.title"
    },
    ansvarligSoekerNavn: {
        title: "resource.navn.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    ansvarligSoekerOrganisasjonsnummer: {
        title: "resource.organisasjonsnummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    ansvarligSoekerTelefonnummer: {
        title: "resource.telefonnummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    ansvarligSoekerEpost: {
        title: "resource.epostadresse.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    foretak: {
        title: "resource.ansvarligForetak.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    planlagteSamsvarKontrollErklaeringer: {
        title: "resource.planlagteSamsvarKontrollErklaeringer.title",
        emptyFieldText: "resource.planlagteSamsvarKontrollErklaeringer.emptyFieldText.default",
        emptyFieldTextAvsluttet: "resource.emptyFieldText.default"
    },
    ansvarsomraadeStatus: {
        title: "resource.ansvarsomraadeStatus.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    samsvarKontrollPlanlagtVedRammetillatelse: {
        title: "resource.rammesoeknad.title"
    },
    samsvarKontrollPlanlagtVedIgangsettingstillatelse: {
        title: "resource.samsvarKontrollPlanlagtVedIgangsettingstillatelse.title"
    },
    samsvarKontrollPlanlagtVedMidlertidigBrukstillatelse: {
        title: "resource.samsvarKontrollPlanlagtVedMidlertidigBrukstillatelse.title"
    },
    samsvarKontrollPlanlagtVedFerdigattest: {
        title: "resource.samsvarKontrollPlanlagtVedFerdigattest.title"
    }
};

const options = {
    pageOrientation: "landscape"
} satisfies ComponentExampleOptions;

export default { markup, defaultResourceBindings, options } satisfies ComponentExample;
