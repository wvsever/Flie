/**
 * The customer's paper "What you still have to declare" (BC56, ADR 0122), in the customer's
 * language, not the screen's. What each region asks was read on 24 December 2026
 * (docs/open-items-2026-12-24/2-sites.md); where the texts are silent or conflict, it says so.
 */
import type { AmountField, CustomerDuty, Device } from './installer-notices-rules';
import type { SheetLanguage } from './fire-permission-text';

export interface InstalledSheetText {
  readonly title: string;
  readonly intro: string;
  readonly installer: string;
  readonly place: string;
  readonly customer: string;
  readonly devices: Readonly<Record<Device, string>>;
  readonly amounts: Readonly<Record<AmountField, string>>;
  readonly ean: string;
  readonly installedOn: string;
  readonly inServiceOn: string;
  readonly makeModel: string;
  readonly serial: string;
  readonly inspection: string;
  readonly inspector: string;
  readonly todo: string;
  readonly duties: Readonly<Record<CustomerDuty, string>>;
  readonly keep: string;
  readonly footer: string;
}

export const INSTALLED_SHEET_TEXT: Readonly<Record<SheetLanguage, InstalledSheetText>> = {
  nl: {
    title: 'Wat u zelf nog moet aangeven',
    intro:
      'Wij plaatsten bij u de installatie hieronder. Met deze gegevens vult u uw aangifte in. Een lege lijn kennen wij nog niet.',
    installer: 'Installateur',
    place: 'Adres van de installatie',
    customer: 'Klant',
    devices: {
      solar: 'Zonnepanelen',
      battery: 'Thuisbatterij',
      'heat-pump': 'Warmtepomp',
      'charging-point': 'Laadpunt',
      'oil-boiler': 'Stookolieketel',
    },
    amounts: {
      inverterVa: 'Vermogen omvormer (kVA)',
      panelsWp: 'Vermogen zonnepanelen (kWp)',
      capacityWh: 'Bruikbare capaciteit (kWh)',
      powerW: 'Vermogen (kW)',
    },
    ean: 'EAN-code van de aansluiting',
    installedOn: 'Geplaatst op',
    inServiceOn: 'In dienst sinds',
    makeModel: 'Merk en model',
    serial: 'Serienummer',
    inspection: 'Keuring (datum, verslagnummer)',
    inspector: 'Btw-nummer van het keuringsorganisme',
    todo: 'Wat u nog moet doen',
    duties: {
      abroad:
        'Deze installatie staat niet in België. Vraag aan uw netbeheerder wat u moet aangeven.',
      'no-region':
        'Wij noteerden nog niet in welk gewest deze installatie staat. Vraag ons of uw netbeheerder wat u moet aangeven.',
      'flanders-power':
        'Meld deze installatie zelf aan via Mijn Fluvius (mijn.fluvius.be). Als installateur melden wij ze ook aan Fluvius, maar dat vervangt uw eigen aanmelding niet.',
      'flanders-done':
        'Wij doen de volledige aanmelding in uw naam bij Fluvius. Als die klaar is, moet u niets meer aanmelden. Vraag ons de bevestiging.',
      'flanders-charger':
        'Meld een laadpunt vanaf 5 kVA zelf aan via Mijn Fluvius (mijn.fluvius.be).',
      'flanders-heat-pump':
        'Wij vonden geen regel die u een aanmelding vraagt. Vraag het na bij Fluvius.',
      'flanders-boiler':
        'De installateur meldt het adres aan het Vlaams Energie- en Klimaatagentschap (VEKA). Wij vonden geen aangifte die u zelf moet doen.',
      'brussels-power':
        'U en de installateur moeten Sibelga samen inlichten vóór de plaatsing (technisch reglement, art. 3.25, § 7, en art. 3.71, § 3). Is dat nog niet gebeurd, doe het dan meteen. Spreek met ons af wie het formulier indient. Het moet in elk geval ook vóór de indienststelling (art. 2.5); datzelfde artikel noemt ook dertig dagen erna.',
      'brussels-other':
        'U en de installateur moeten Sibelga samen inlichten. Het reglement noemt twee momenten: vóór de indienststelling en binnen dertig dagen erna. Vraag aan Sibelga welk moment geldt, en spreek met ons af wie het formulier indient.',
      'wallonia-charger':
        'Geef aan uw netbeheerder aan dat het laadpunt in dienst is. Dat moet ook als u het later buiten dienst stelt.',
      'wallonia-power':
        'U dient de aanvraag in bij uw netbeheerder. Tot 10 kVA bestaat er één formulier; wij vullen het deel van de installateur in en ondertekenen het.',
      'wallonia-heat-pump':
        'Een nieuw technisch reglement vraagt om een warmtepomp vanaf 4 kW te melden vóór ze in dienst gaat. Wij weten niet of het al geldt. Vraag het aan uw netbeheerder.',
      'boiler-limits':
        'Wij vonden geen aangifte die u zelf moet doen. Uw gewest beperkt wel het plaatsen van stookolieketels. Vraag het aan uw gewest.',
    },
    keep: 'Bewaar dit blad bij het keuringsverslag.',
    footer:
      'Dit blad helpt u op weg en is geen juridisch advies. Uw netbeheerder beslist wat hij nodig heeft.',
  },
  fr: {
    title: 'Ce que vous devez encore déclarer',
    intro:
      'Nous avons placé chez vous l’installation ci-dessous. Ces données servent à remplir votre déclaration. Une ligne vide ne nous est pas encore connue.',
    installer: 'Installateur',
    place: 'Adresse de l’installation',
    customer: 'Client',
    devices: {
      solar: 'Panneaux solaires',
      battery: 'Batterie domestique',
      'heat-pump': 'Pompe à chaleur',
      'charging-point': 'Point de recharge',
      'oil-boiler': 'Chaudière au mazout',
    },
    amounts: {
      inverterVa: 'Puissance de l’onduleur (kVA)',
      panelsWp: 'Puissance des panneaux (kWc)',
      capacityWh: 'Capacité utilisable (kWh)',
      powerW: 'Puissance (kW)',
    },
    ean: 'Code EAN du raccordement',
    installedOn: 'Placé le',
    inServiceOn: 'En service depuis le',
    makeModel: 'Marque et modèle',
    serial: 'Numéro de série',
    inspection: 'Contrôle (date, numéro du rapport)',
    inspector: 'Numéro de TVA de l’organisme de contrôle',
    todo: 'Ce qu’il vous reste à faire',
    duties: {
      abroad:
        'Cette installation n’est pas en Belgique. Demandez à votre gestionnaire de réseau ce que vous devez déclarer.',
      'no-region':
        'Nous n’avons pas encore noté dans quelle région se trouve cette installation. Demandez-nous, ou à votre gestionnaire de réseau, ce que vous devez déclarer.',
      'flanders-power':
        'Déclarez vous-même cette installation via Mijn Fluvius (mijn.fluvius.be). Comme installateur, nous l’annonçons aussi à Fluvius, mais cela ne remplace pas votre propre déclaration.',
      'flanders-done':
        'Nous faisons la déclaration complète en votre nom auprès de Fluvius. Quand elle est terminée, vous n’avez plus rien à déclarer. Demandez-nous la confirmation.',
      'flanders-charger':
        'Déclarez vous-même un point de recharge à partir de 5 kVA via Mijn Fluvius (mijn.fluvius.be).',
      'flanders-heat-pump':
        'Nous n’avons trouvé aucune règle qui vous demande une déclaration. Vérifiez auprès de Fluvius.',
      'flanders-boiler':
        'L’installateur communique l’adresse à l’agence flamande de l’énergie et du climat (VEKA). Nous n’avons trouvé aucune déclaration à faire par vous.',
      'brussels-power':
        'Vous et l’installateur devez informer Sibelga ensemble avant le placement (règlement technique, art. 3.25, § 7, et art. 3.71, § 3). Si ce n’est pas encore fait, faites-le tout de suite. Convenez avec nous de qui introduit le formulaire. Il faut en tout cas aussi le faire avant la mise en service (art. 2.5) ; le même article cite aussi trente jours après.',
      'brussels-other':
        'Vous et l’installateur devez informer Sibelga ensemble. Le règlement cite deux moments : avant la mise en service, et dans les trente jours qui suivent. Demandez à Sibelga lequel s’applique, et convenez avec nous de qui introduit le formulaire.',
      'wallonia-charger':
        'Déclarez à votre gestionnaire de réseau que le point de recharge est en service. Faites-le aussi si vous le mettez hors service plus tard.',
      'wallonia-power':
        'Vous introduisez la demande auprès de votre gestionnaire de réseau. Jusqu’à 10 kVA, il existe un formulaire unique ; nous remplissons et signons la partie de l’installateur.',
      'wallonia-heat-pump':
        'Un nouveau règlement technique demande d’annoncer une pompe à chaleur à partir de 4 kW avant sa mise en service. Nous ne savons pas s’il est déjà en vigueur. Demandez-le à votre gestionnaire de réseau.',
      'boiler-limits':
        'Nous n’avons trouvé aucune déclaration à faire par vous. Votre région limite toutefois le placement de chaudières au mazout. Demandez-le à votre région.',
    },
    keep: 'Conservez cette feuille avec le rapport de contrôle.',
    footer:
      'Cette feuille vous aide à démarrer et n’est pas un avis juridique. Votre gestionnaire de réseau décide de ce qu’il lui faut.',
  },
  en: {
    title: 'What you still have to declare',
    intro:
      'We placed the installation below at your address. Use these facts for your declaration. We do not know an empty line yet.',
    installer: 'Installer',
    place: 'Address of the installation',
    customer: 'Customer',
    devices: {
      solar: 'Solar panels',
      battery: 'Home battery',
      'heat-pump': 'Heat pump',
      'charging-point': 'Charging point',
      'oil-boiler': 'Oil boiler',
    },
    amounts: {
      inverterVa: 'Inverter power (kVA)',
      panelsWp: 'Panel power (kWp)',
      capacityWh: 'Usable capacity (kWh)',
      powerW: 'Power (kW)',
    },
    ean: 'EAN code of the connection',
    installedOn: 'Installed on',
    inServiceOn: 'In service since',
    makeModel: 'Make and model',
    serial: 'Serial number',
    inspection: 'Inspection (date, report number)',
    inspector: 'VAT number of the inspection body',
    todo: 'What you still have to do',
    duties: {
      abroad:
        'This installation is not in Belgium. Ask your network operator what you have to declare.',
      'no-region':
        'We have not recorded yet which region this installation is in. Ask us or your network operator what you have to declare.',
      'flanders-power':
        'Declare this installation yourself through Mijn Fluvius (mijn.fluvius.be). As the installer we also tell Fluvius, but that does not replace your own declaration.',
      'flanders-done':
        'We make the full declaration to Fluvius in your name. Once it is complete, you have nothing left to declare. Ask us for the confirmation.',
      'flanders-charger':
        'Declare a charging point from 5 kVA yourself through Mijn Fluvius (mijn.fluvius.be).',
      'flanders-heat-pump': 'We found no rule that asks you for a declaration. Check with Fluvius.',
      'flanders-boiler':
        'The installer gives the address to the Flemish Energy and Climate Agency (VEKA). We found no declaration that you have to make.',
      'brussels-power':
        'You and the installer must inform Sibelga together before the installation is placed (technical regulation, art. 3.25, § 7, and art. 3.71, § 3). If that has not happened yet, do it now. Agree with us who sends the form. It must in any case also be done before it goes into service (art. 2.5); the same article also names thirty days after.',
      'brussels-other':
        'You and the installer must inform Sibelga together. The regulation names two moments: before it goes into service, and within thirty days after. Ask Sibelga which one applies, and agree with us who sends the form.',
      'wallonia-charger':
        'Declare to your network operator that the charging point is in service. Do so again if you take it out of service later.',
      'wallonia-power':
        'You send the application to your network operator. Up to 10 kVA there is one form; we fill in and sign the installer’s part.',
      'wallonia-heat-pump':
        'A new technical regulation asks for notice of a heat pump from 4 kW before it goes into service. We do not know whether it applies yet. Ask your network operator.',
      'boiler-limits':
        'We found no declaration that you have to make. Your region does limit the placing of oil boilers. Ask your region.',
    },
    keep: 'Keep this sheet with the inspection report.',
    footer:
      'This sheet helps you on your way and is not legal advice. Your network operator decides what it needs.',
  },
};
