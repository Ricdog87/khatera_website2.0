/**
 * Zentrale Daten der Website. Alles, was Khatera selbst ändern möchte
 * (Pakete, Telefonnummer, Regionen), steht hier an einer Stelle.
 * Offene Punkte: CONTENT-TODO.md
 */

export const company = {
  // Markenname seit 3.12.: Khatera Gross Home Staging. „KG“ wird nicht mehr verwendet (Verwechslung mit Kommanditgesellschaft).
  name: 'Khatera Gross Home Staging',
  shortName: 'Khatera Gross Home Staging',
  owner: 'Khatera Gross',
  street: 'Im Biengarten 21',
  zip: '65232',
  // Anschrift nur für Impressum und Datenschutz (Pflichtangabe). In Texten heißt es Rhein-Main-Gebiet, nicht Taunusstein.
  city: 'Taunusstein',
  region: 'Rhein-Main-Gebiet · Musterwohnungen bundesweit',
  phone: '+49 151 547 205 35',
  phoneHref: 'tel:+4915154720535',
  whatsappHref: 'https://wa.me/4915154720535',
  email: 'kg@khatera-gross.de',
  vatId: 'DE 403881224',
  // TODO Kundin: echtes LinkedIn- und Instagram-Profil eintragen
  linkedin: '',
  instagram: '',
  url: 'https://khatera-gross.de',
  // TODO: Direkten Bewertungslink aus dem Google-Unternehmensprofil eintragen (Profil > Rezensionen anfordern).
  // Bis dahin führt der Link auf die Google-Suche nach dem Profil.
  googleReviewUrl: 'https://www.google.com/maps/search/?api=1&query=Khatera+Gross+Home+Staging',
} as const;

export const indexable = import.meta.env.PUBLIC_INDEXABLE === 'true';
export const web3formsKey: string = import.meta.env.PUBLIC_WEB3FORMS_KEY ?? '';

// Reihenfolge abgestimmt im Meeting 21.10.: Home Staging an zweiter Stelle, dann Musterwohnungen, Fix & Flip, Leistungen
export const navigation = [
  { label: 'Startseite', href: '/' },
  { label: 'Home Staging', href: '/home-staging' },
  { label: 'Musterwohnungen', href: '/musterwohnungen' },
  { label: 'Fix & Flip', href: '/fix-and-flip' },
  { label: 'Leistungen', href: '/leistungen' },
  { label: 'Projekte', href: '/projekte' },
  { label: 'Über mich', href: '/ueber-mich' },
  { label: 'Ratgeber', href: '/ratgeber' },
];

/** Kennzahlen. Jahre ab 2023 (fest in der Immobilienbranche, laut Text von Khatera vom 19.11.2026). */
export const facts = [
  { value: '3', unit: '+', label: 'Jahre in der Immobilienbranche' },
  { value: '50', unit: '+', label: 'Kunden im Rhein-Main-Gebiet' },
  { value: '250', unit: '+', label: 'Kolleginnen und Kollegen im Netzwerk der Staging Community' },
];

export type Paket = {
  id: 'beratung' | 'teil' | 'komplett';
  name: string;
  claim: string;
  fuer: string;
  leistungen: string[];
  /** Umfang inkl. Möbelmiete. Bewusst ohne Preise: Angebote entstehen individuell im Gespräch. */
  umfang: string;
  highlight?: boolean;
};

// Keine Preise auf der Website (Abstimmung mit Khatera, 02.11.): jedes Angebot entsteht individuell im Gespräch.
export const pakete: Paket[] = [
  {
    id: 'beratung',
    name: 'Staging-Beratung',
    claim: 'Ihr Zuhause, bereit für den Verkauf.',
    fuer: 'Für bewohnte Immobilien',
    umfang: '2 Stunden vor Ort',
    leistungen: [
      'Begehung Raum für Raum mit klarer Prioritätenliste',
      'Konkrete To-dos: entrümpeln, umstellen, neutralisieren',
      'Einkaufsliste für Deko und Textilien, passend zu Ihrem Budget',
      'Tipps für die Fotos im Exposé',
    ],
  },
  {
    id: 'teil',
    name: 'Teil-Staging',
    claim: 'Die wichtigsten Räume, perfekt in Szene gesetzt.',
    fuer: 'Für leere Wohnungen bis ca. 80 m²',
    umfang: 'Wohnen, Essen, Schlafen · Möbelmiete 12 Wochen inklusive',
    leistungen: [
      'Konzept passend zur Käufergruppe Ihrer Immobilie',
      'Möbel, Textilien, Leuchten, Kunst und Deko für bis zu 3 Räume',
      'Anlieferung, Aufbau und Styling an einem Tag',
      'Abbau und Abholung nach dem Notartermin',
    ],
  },
  {
    id: 'komplett',
    name: 'Komplett-Staging',
    claim: 'Ein stimmiges Gesamtbild für Ihre Immobilie.',
    fuer: 'Für Häuser, große Wohnungen und Premiumobjekte',
    umfang: 'Alle Wohnräume, Flur und Bad · Möbelmiete 12 Wochen inklusive',
    highlight: true,
    leistungen: [
      'Vermarktungsanalyse mit Makler oder Eigentümer',
      'Individuelles Einrichtungskonzept für jeden Raum',
      'Hochwertige Möbel, Teppiche, Kunst und Lichtkonzept',
      'Aufbau, Styling und Begleitung des Fototermins',
      'Abbau innerhalb von zwei Wochen nach dem Notartermin',
    ],
  },
];

/** Steht einmal unter allen drei Leistungen (Briefing 3.12.) */
export const angebotHinweis = 'Ihr Angebot erhalten Sie innerhalb von 48 Stunden nach dem Erstgespräch, persönlich und transparent.';
export const partnerHinweis = {
  titel: 'Partner-Vorteil',
  text: 'Vermarkten Sie Ihre Immobilie über einen meiner Partnermakler, kann dieser bis zu 50 % der Home-Staging-Kosten übernehmen. Fragen Sie mich gern, welche Makler dazugehören.',
};
/** Referenz, nur dezent: Kurz erklärt (Startseite), Seite Für Makler, Footer */
export const kooperation = 'Evernest Wiesbaden';

export const extras = [
  { name: 'Moodboard & Einrichtungsplan', text: 'Farbwelt, Materialien und Möblierungsplan, schon vor Fertigstellung der Immobilie.' },
  { name: 'Immobilienfotografie', text: 'Profi-Fotos direkt nach dem Styling, durch meine Partnerfotografen.' },
  { name: 'Verlängerung der Möbelmiete', text: 'Fair nach Wochen abgerechnet, ohne Kündigungsfrist.' },
  { name: 'Handwerker-Koordination', text: 'Maler, Reinigung, kleine Reparaturen aus meinem Netzwerk.' },
];

export type Ort = {
  slug: string;
  name: string;
  /** Titel-Form, z. B. "im Rheingau" oder "in Wiesbaden" */
  praep: string;
  title: string;
  description: string;
  intro: string;
  markt: string[];
  lagen: string[];
  anfahrt: string;
};

export const orte: Ort[] = [
  {
    slug: 'wiesbaden',
    name: 'Wiesbaden',
    praep: 'in Wiesbaden',
    title: 'Home Staging Wiesbaden',
    description:
      'Home Staging in Wiesbaden: Altbau, Villa oder Neubauwohnung professionell inszeniert. Schneller verkaufen, besser verhandeln.',
    intro:
      'Wiesbaden verkauft sich über Atmosphäre. Hohe Decken, Stuck, Erker und Parkett im Dichterviertel oder am Nerotal, klare Linien in den Neubauquartieren. Ich sorge dafür, dass Käufer genau das fühlen, sobald sie die Tür öffnen.',
    markt: [
      'In Wiesbaden treffen anspruchsvolle Käufer auf ein großes Angebot an hochwertigen Bestandsimmobilien. Wer hier verkauft, konkurriert nicht über den Preis, sondern über den ersten Eindruck im Exposé.',
      'Gerade leerstehende Altbauwohnungen wirken auf Fotos schnell kühl und schwer lesbar. Mit gezielter Möblierung werden Raumproportionen, Lichtführung und Grundriss sofort verständlich.',
    ],
    lagen: ['Dichterviertel', 'Nerotal', 'Sonnenberg', 'Biebrich', 'Rheingauviertel', 'Bierstadt', 'Dotzheim', 'Nordost'],
    anfahrt: 'Wiesbaden gehört zu meinem Kerngebiet. Ein Vor-Ort-Termin ist meist innerhalb weniger Tage möglich.',
  },
  {
    slug: 'rheingau',
    name: 'Rheingau',
    praep: 'im Rheingau',
    title: 'Home Staging im Rheingau',
    description:
      'Home Staging im Rheingau: von Eltville bis Rüdesheim. Landhaus, Winzerhaus oder Wohnung mit Rheinblick verkaufsstark inszeniert. Jetzt Paket anfragen.',
    intro:
      'Rheinblick, Weinberge, Fachwerk und großzügige Landhäuser. Im Rheingau kaufen Menschen ein Lebensgefühl. Home Staging übersetzt dieses Gefühl in Räume, in denen man sich das eigene Leben sofort vorstellen kann.',
    markt: [
      'Viele Käufer im Rheingau kommen aus Wiesbaden, Mainz oder Frankfurt und suchen Ruhe mit Stil. Leere oder stark persönlich eingerichtete Häuser verschenken genau dieses Potenzial.',
      'Ich inszeniere regional stimmig: natürliche Materialien, warme Töne, ein ruhiges Farbkonzept, das Ausblick und Architektur in den Mittelpunkt stellt.',
    ],
    lagen: ['Eltville', 'Oestrich-Winkel', 'Geisenheim', 'Rüdesheim', 'Kiedrich', 'Walluf', 'Lorch'],
    anfahrt: 'Im Rheingau bin ich regelmäßig vor Ort. Kurze Wege, schnelle Termine.',
  },
  {
    slug: 'taunusstein',
    name: 'Taunusstein',
    praep: 'in Taunusstein',
    title: 'Home Staging Taunusstein',
    description:
      'Home Staging in Taunusstein und im Rheingau-Taunus-Kreis. Einfamilienhaus oder Wohnung verkaufsfertig inszeniert, persönlich und vor Ort.',
    intro:
      'In Taunusstein bin ich regelmäßig im Einsatz. Ich kenne die Häuser, die Straßen und die Käufer, die hier suchen: Familien und Pendler, die Grün und Platz wollen und trotzdem schnell in Wiesbaden oder Frankfurt sind.',
    markt: [
      'Das typische Objekt hier ist das Einfamilien- oder Reihenhaus aus den 70ern bis 2000ern. Oft bewohnt, oft voller Erinnerungen. Für Käufer zählt aber, ob sie sich ihre eigene Familie darin vorstellen können.',
      'Mit einer Staging-Beratung oder einem Teil-Staging holen wir mit überschaubarem Budget das Maximum aus Wohnzimmer, Küche und Garten heraus.',
    ],
    lagen: ['Hahn', 'Wehen', 'Bleidenstadt', 'Neuhof', 'Orlen', 'Seitzenhahn', 'Bad Schwalbach', 'Idstein', 'Hohenstein'],
    anfahrt: 'Der Rheingau-Taunus-Kreis gehört zu meinem Kerngebiet. Ein Vor-Ort-Termin ist meist innerhalb weniger Tage möglich.',
  },
  {
    slug: 'mainz',
    name: 'Mainz',
    praep: 'in Mainz',
    title: 'Home Staging Mainz',
    description:
      'Home Staging in Mainz: Altbau in der Neustadt, Neubau am Zollhafen oder Haus in Gonsenheim. Professionell inszeniert für schnelleren Verkauf.',
    intro:
      'Mainz ist jung, gefragt und schnell. Studierende, junge Familien und Kapitalanleger schauen sich Wohnungen oft zuerst online an. Wer im Exposé nicht überzeugt, bekommt keinen Besichtigungstermin.',
    markt: [
      'Bei Eigentumswohnungen in Mainz entscheidet die Wirkung der Fotos über die Zahl der Anfragen. Ein leerer Raum zeigt keine Größe, ein gut gestellter Raum zeigt Möglichkeiten.',
      'Für Bauträger und Kapitalanleger richte ich zusätzlich Musterwohnungen ein, die Grundrisse schon während des Vertriebs erlebbar machen.',
    ],
    lagen: ['Neustadt', 'Altstadt', 'Gonsenheim', 'Zollhafen', 'Bretzenheim', 'Finthen', 'Hechtsheim', 'Mainz-Kastel'],
    anfahrt: 'Über die Schiersteiner Brücke bin ich in rund 30 Minuten in Mainz.',
  },
  {
    slug: 'frankfurt',
    name: 'Frankfurt',
    praep: 'in Frankfurt',
    title: 'Home Staging Frankfurt am Main',
    description:
      'Home Staging in Frankfurt am Main und im Vordertaunus: für Makler, Bauträger und Eigentümer, die schneller und zum besseren Preis verkaufen wollen.',
    intro:
      'In Frankfurt ist die Konkurrenz am Immobilienmarkt groß und die Käufer sind es gewohnt, hochwertige Präsentationen zu sehen. Ein leeres Penthouse oder eine kahle Altbauwohnung fällt hier sofort ab.',
    markt: [
      'Gerade im gehobenen Segment im Westend, Nordend oder Sachsenhausen erwarten Käufer ein Gesamtbild. Home Staging zeigt, wie sich Architektur und Lebensstil verbinden.',
      'Für Makler in Frankfurt und im Vordertaunus arbeite ich auf Wunsch als feste Partnerin mit kurzen Abstimmungswegen und klaren Preisen.',
    ],
    lagen: ['Westend', 'Nordend', 'Sachsenhausen', 'Bornheim', 'Europaviertel', 'Bockenheim', 'Riedberg', 'Höchst'],
    anfahrt: 'Frankfurt erreiche ich über die A66 schnell, für Termine in der Innenstadt plane ich direkt mit Ihnen.',
  },
  {
    slug: 'darmstadt',
    name: 'Darmstadt',
    praep: 'in Darmstadt',
    title: 'Home Staging Darmstadt',
    description:
      'Home Staging in Darmstadt: Altbau in Bessungen, Wohnung im Martinsviertel oder Neubau in der Lincoln-Siedlung verkaufsstark inszeniert.',
    intro:
      'Darmstadt ist Wissenschaftsstadt und Pendlerstadt zugleich. Hier kaufen Fachkräfte, Familien und Kapitalanleger, die genau rechnen und sich trotzdem verlieben wollen. Home Staging zeigt beides: klare Grundrisse und echtes Wohngefühl.',
    markt: [
      'Zwischen Jugendstil auf der Mathildenhöhe, Gründerzeit in Bessungen und neuen Quartieren auf ehemaligen Konversionsflächen ist das Angebot in Darmstadt sehr unterschiedlich. Wer im Exposé nicht sofort überzeugt, verschwindet zwischen vergleichbaren Objekten.',
      'Gerade Neubau- und Bestandswohnungen für Pendler und junge Familien profitieren von einer Einrichtung, die Homeoffice, Kinderzimmer und Stauraum sichtbar macht.',
    ],
    lagen: ['Bessungen', 'Martinsviertel', 'Johannesviertel', 'Paulusviertel', 'Mathildenhöhe', 'Lincoln-Siedlung', 'Eberstadt', 'Arheilgen'],
    anfahrt: 'Darmstadt erreiche ich über die A3 und A5, Termine plane ich gebündelt und verlässlich.',
  },
  {
    slug: 'offenbach',
    name: 'Offenbach',
    praep: 'in Offenbach',
    title: 'Home Staging Offenbach am Main',
    description:
      'Home Staging in Offenbach am Main: Neubau am Hafen, Altbau im Westend oder Haus in Bürgel professionell inszeniert. Schneller verkaufen, besser verhandeln.',
    intro:
      'Offenbach hat sich verändert: Neue Quartiere am Main, gefragte Altbauten und eine junge Käuferschaft, die oft aus Frankfurt herüberschaut. Wer hier verkauft, konkurriert mit Neubauprojekten und braucht starke Bilder.',
    markt: [
      'Viele Interessenten in Offenbach vergleichen direkt mit Frankfurt. Eine inszenierte Wohnung zeigt, dass man hier nicht nur günstiger, sondern auch schöner wohnen kann.',
      'Für Bauträger am Hafen und in den neuen Quartieren richte ich Musterwohnungen ein, für Eigentümer im Bestand gibt es die passenden Pakete.',
    ],
    lagen: ['Hafen', 'Westend', 'Nordend', 'Bürgel', 'Bieber', 'Rumpenheim', 'Tempelsee', 'Buchhügel'],
    anfahrt: 'Offenbach erreiche ich über die A66 und A3. Bei mehreren Objekten plane ich die Termine gebündelt.',
  },
  {
    slug: 'bad-homburg',
    name: 'Bad Homburg',
    praep: 'in Bad Homburg',
    title: 'Home Staging Bad Homburg & Hochtaunus',
    description:
      'Home Staging in Bad Homburg, Oberursel, Kronberg und Königstein: Villen, Häuser und Wohnungen im Hochtaunus hochwertig inszeniert. Jetzt Paket anfragen.',
    intro:
      'Kurstadt, Villen, Taunusblick. In Bad Homburg und im Vordertaunus kaufen Menschen mit hohen Ansprüchen. Sie erwarten nicht nur eine gute Lage, sondern eine Präsentation, die zum Niveau der Immobilie passt.',
    markt: [
      'Im gehobenen Segment entscheidet der Gesamteindruck. Leere Räume in einer großzügigen Villa wirken schnell kühl und schwer einschätzbar, eine stimmige Inszenierung macht Proportionen, Licht und Ausblick erlebbar.',
      'Ich arbeite mit hochwertigen Möbeln, Kunst und Lichtkonzept und stimme mich eng mit Ihrem Makler ab, damit Fototermin und Besichtigungen perfekt vorbereitet sind.',
    ],
    lagen: ['Bad Homburg', 'Gonzenheim', 'Kirdorf', 'Dornholzhausen', 'Oberursel', 'Kronberg', 'Königstein', 'Friedrichsdorf'],
    anfahrt: 'Der Hochtaunus gehört fest zu meinem Einsatzgebiet. Termine vor Ort sind kurzfristig möglich.',
  },
];
