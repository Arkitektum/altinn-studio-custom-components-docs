import type { ComponentExample, ComponentMarkup } from "../../types.ts";

const markup = {
    id: "custom-endring-av-rolle-i-byggesaken",
    type: "Custom",
    tagName: "custom-endring-av-rolle-i-byggesaken",
    dataModelBindings: {
        endringMeldtAv: "customLayout.endringAvRolleIByggesaken.endringMeldtAv",
        gjelderFraDato: "customLayout.endringAvRolleIByggesaken.gjelderFraDato",
        kommunensSaksnummer: "customLayout.endringAvRolleIByggesaken.kommunensSaksnummer",
        rolleendringer: "customLayout.endringAvRolleIByggesaken.rolleendringer",
        soeknadGjelder: "customLayout.endringAvRolleIByggesaken.soeknadGjelder"
    }
} satisfies ComponentMarkup;

const defaultResourceBindings = {
    endringAvRolleIByggesaken: {
        title: "resource.endringAvRolleIByggesaken.title"
    },
    subheader: {
        title: "resource.etterSak10Byggesakforskriften12-6.title"
    },
    kommunensSaksnummer: {
        title: "resource.kommunensSaksnummer.title"
    },
    gjelderFraDato: {
        title: "resource.endringAvRolleIByggesaken.gjelderFraDato.title"
    },
    soeknadGjelderType: {
        title: "resource.soeknadGjelder.type.kode.kodebeskrivelse",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    soeknadGjelderBrukTiltaksformaal: {
        title: "resource.soeknadGjelder.bruk.tiltaksformaal.kode.kodebeskrivelse",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    rolleendringer: {
        title: "resource.rolleendringer.title"
    },
    rolleendringAktoertype: {
        title: "resource.rolle.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    rolleendringAktoerendring: {
        title: "resource.endring.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    rolleendringAktoerNavn: {
        title: "resource.navn.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    rolleendringAktoerOrganisasjonsnummer: {
        title: "resource.organisasjonsnummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    endringMeldtAv: {
        title: "resource.endringMeldtAv.title"
    },
    endringMeldtAvNavn: {
        title: "resource.navn.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    endringMeldtAvTelefonnummer: {
        title: "resource.telefonnummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    endringMeldtAvEpost: {
        title: "resource.epostadresse.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    endringMeldtAvAdresse: {
        title: "resource.adresse.title"
    },
    endringMeldtAvKontaktperson: {
        title: "resource.kontaktperson.title"
    },
    endringMeldtAvKontaktpersonNavn: {
        title: "resource.navn.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    endringMeldtAvKontaktpersonTelefonnummer: {
        title: "resource.telefonnummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    endringMeldtAvKontaktpersonEpost: {
        title: "resource.epostadresse.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    erklaering: {
        title: "resource.erklaering.title",
        description: "resource.endringAvRolleIByggesaken.erklaering.description"
    }
};

export default { markup, defaultResourceBindings } satisfies ComponentExample;
