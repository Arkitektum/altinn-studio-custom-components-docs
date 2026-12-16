import type { ComponentExample, ComponentMarkup } from "../../types.ts";

const markup = {
    id: "custom-dispensasjon",
    type: "Custom",
    tagName: "custom-dispensasjon",
    dataModelBindings: {
        begrunnelse: "customLayout.dispensasjon.begrunnelse",
        beregningsregelGradAvUtnytting: "customLayout.dispensasjon.beregningsregelGradAvUtnytting",
        bestemmelsesoverskrift: "customLayout.dispensasjon.bestemmelsesoverskrift",
        bestemmelsestekst: "customLayout.dispensasjon.bestemmelsestekst",
        bestemmelsestype: "customLayout.dispensasjon.bestemmelsestype",
        dispensasjonsbeskrivelse: "customLayout.dispensasjon.dispensasjonsbeskrivelse",
        dispensasjonsreferanse: "customLayout.dispensasjon.dispensasjonsreferanse",
        dispensasjonstema: "customLayout.dispensasjon.dispensasjonstema",
        eiendomByggested: "customLayout.dispensasjon.eiendomByggested",
        generelleVilkaar: "customLayout.dispensasjon.generelleVilkaar",
        gradAvUtnytting: "customLayout.dispensasjon.gradAvUtnytting",
        kommunensSaksnummer: "customLayout.dispensasjon.kommunensSaksnummer",
        metadata: "customLayout.dispensasjon.metadata",
        nasjonalArealplanId: "customLayout.dispensasjon.nasjonalArealplanId",
        paragrafnummer: "customLayout.dispensasjon.paragrafnummer",
        plannavn: "customLayout.dispensasjon.plannavn",
        stedfesting: "customLayout.dispensasjon.stedfesting",
        tiltakshaver: "customLayout.dispensasjon.tiltakshaver",
        tiltakstyper: "customLayout.dispensasjon.tiltakstyper",
        varighet: "customLayout.dispensasjon.varighet"
    }
} satisfies ComponentMarkup;

const defaultResourceBindings = {
    dispensasjonssoeknadHeader: {
        title: "resource.dispensasjonssoeknad.title",
        annetTema: "resource.annet.title"
    },
    dispensasjonsreferanse: {
        title: "resource.dispensasjonsreferanse.title"
    },
    metadataFtbId: {
        title: "resource.ftId.title"
    },
    kommunensSaksnummer: {
        title: "resource.kommunensSaksnummer.title"
    },
    soeknadGjelderHeader: {
        title: "resource.soeknadGjelder.title"
    },
    eiendomByggested: {
        title: "resource.eiendomByggested.title"
    },
    adresse: {
        title: "resource.adresse.title",
        emptyFieldText: "resource.emptyFieldText.address"
    },
    eiendomsidentifikasjonGaardsnummer: {
        title: "resource.eiendom.gaardsnummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    eiendomsidentifikasjonBruksnummer: {
        title: "resource.eiendom.bruksnummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    eiendomsidentifikasjonSeksjonsnummer: {
        title: "resource.eiendom.seksjonsnummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    eiendomsidentifikasjonFestenummer: {
        title: "resource.eiendom.festenummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    bolignummer: {
        title: "resource.eiendom.bolignummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    bygningsnummer: {
        title: "resource.eiendom.bygningsnummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    tiltakstyperHeader: {
        title: "resource.tiltakByggeplaner.title"
    },
    tiltakstyperKode: {
        title: "resource.tiltakstyper.type.kode.title"
    },
    ansvarligSoeker: {
        title: "resource.ansvarligSoeker.title"
    },
    ansvarligSoekerNavn: {
        title: "resource.navn.title",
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
    ansvarligSoekerAdresse: {
        title: "resource.adresse.title"
    },
    ansvarligSoekerKontaktperson: {
        title: "resource.kontaktpersonForAnsvarligSoeker.title"
    },
    ansvarligSoekerKontaktpersonNavn: {
        title: "resource.navn.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    ansvarligSoekerKontaktpersonTelefonnummer: {
        title: "resource.telefonnummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    ansvarligSoekerKontaktpersonEpost: {
        title: "resource.epostadresse.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    ansvarligSoekerKontaktpersonAdresse: {
        title: "resource.adresse.title"
    },
    tiltakshaver: {
        title: "resource.tiltakshaver.title"
    },
    tiltakshaverNavn: {
        title: "resource.navn.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    tiltakshaverTelefonnummer: {
        title: "resource.telefonnummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    tiltakshaverEpost: {
        title: "resource.epostadresse.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    tiltakshaverAdresse: {
        title: "resource.adresse.title"
    },
    tiltakshaverKontaktperson: {
        title: "resource.kontaktpersonForTiltakshaver.title"
    },
    tiltakshaverKontaktpersonNavn: {
        title: "resource.navn.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    tiltakshaverKontaktpersonTelefonnummer: {
        title: "resource.telefonnummer.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    tiltakshaverKontaktpersonEpost: {
        title: "resource.epostadresse.title",
        emptyFieldText: "resource.emptyFieldText.default"
    },
    tiltakshaverKontaktpersonAdresse: {
        title: "resource.adresse.title"
    },
    dispensasjonsbeskrivelse: {
        title: "resource.dispensasjonsbeskrivelse.title"
    },
    beregningsregelGradAvUtnytting: {
        title: "resource.beregningsregelGradAvUtnytting.title"
    },
    gradAvUtnytting: {
        title: "resource.gradAvUtnytting.title"
    },
    dispensasjonFraHeader: {
        title: "resource.bestemmelse.title"
    },
    plannavn: {
        title: "resource.navn.title"
    },
    nasjonalArealplanIdPlanIdentifikasjon: {
        title: "resource.dispensasjonFra.nasjonalArealplanId.planidentifikasjon.title"
    },
    bestemmelsestype: {
        title: "resource.bestemmelsestype.title"
    },
    paragrafnummer: {
        title: "resource.planbestemmelse.title"
    },
    bestemmelsesoverskrift: {
        title: "resource.overskrift.title"
    },
    bestemmelsestekst: {
        title: "resource.bestemmelsestekst.title"
    },
    stedfesting: {
        title: "resource.stedfesting.title"
    },
    stedfestingPosisjonKoordinatsystem: {
        title: "resource.koordinatsystem.title"
    },
    stedfestingPosisjonKoordinater: {
        title: "resource.koordinater.title"
    },
    stedfestingVertikalnivaa: {
        title: "resource.vertikalnivaa.title"
    },
    varighet: {
        title: "resource.varighet.title"
    },
    varighetOenskesVarigDispensasjon: {
        trueText: "resource.varighet.oenskesVarigDispensasjon.trueText"
    },
    varighetOensketVarighetTil: {
        title: "resource.varighet.oensketVarighetTil.title"
    },
    begrunnelse: {
        title: "resource.begrunnelse.title"
    },
    begrunnelseHensynBakBestemmelsen: {
        title: "resource.begrunnelse.hensynBakBestemmelsen.title"
    },
    begrunnelseVurderingHensynBakBestemmelsen: {
        title: "resource.begrunnelse.vurderingHensynBakBestemmelsen.title"
    },
    begrunnelseVurderingHensynOverordnet: {
        title: "resource.begrunnelse.vurderingHensynOverordnet.title"
    },
    begrunnelseFordeler: {
        title: "resource.begrunnelse.fordeler.title"
    },
    begrunnelseUlemper: {
        title: "resource.begrunnelse.ulemper.title"
    },
    begrunnelseSamletBegrunnelse: {
        title: "resource.begrunnelse.samletBegrunnelse.title"
    },
    generelleVilkaarNorskSvenskDansk: {
        title: "resource.erklaering.title",
        trueText: "resource.generelleVilkaar.norskSvenskDansk.true.title"
    }
};

export default { markup, defaultResourceBindings } satisfies ComponentExample;
