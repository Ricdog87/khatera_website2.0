# Offene Punkte für Khatera

Alles hier ist auf der Website schon als sinnvoller Platzhalter gefüllt. Bitte bestätigen oder korrigieren. Die meisten Werte stehen zentral in `src/config/site.ts`.

## Bitte bestätigen (Angebot & Versprechen)

| Punkt | Aktuell auf der Website | Wo |
|---|---|---|
| Preise | Werden auf der Website **nicht** genannt (Abstimmung 02.11.). Überall steht „individuelles Angebot nach Erstgespräch“. | `site.ts` → `pakete` → `hinweis` |
| Leistungsumfang je Paket | je 4 bis 5 Punkte | `site.ts` → `pakete` |
| Antwortzeit | Rückmeldung in 24 Stunden, persönliches Angebot in 48 Stunden | Startseite, Kontakt, Ablauf |
| Aufbau | „meist an einem Tag“ | Startseite, Ablauf |
| Abbau | „innerhalb von zwei Wochen nach Notartermin“ | Pakete, FAQ |
| Anfahrt | „im Rhein-Main-Gebiet inklusive“ | Pakete, FAQ |
| Verlängerung | wochenweise, ohne Kündigungsfrist | FAQ |
| Makler-Partnermodell | feste Partnerkonditionen, priorisierte Termine, Abrechnung über Makler oder Eigentümer | `/makler-bautraeger` |
| Extras | Moodboard & Einrichtungsplan, Fotografie über Partner, Handwerker-Koordination (kein virtuelles Staging) | `site.ts` → `extras` |
| WhatsApp | Button auf dem Handy mit der Mobilnummer. Falls kein WhatsApp Business genutzt wird: entfernen | `MobileBar.astro` |
| Kennzahlen | 3+ Jahre in der Immobilienbranche (seit 2023, laut neuem Über-mich-Text; vorher „5+ Jahre Home Staging“), 50+ Kunden, Netzwerk 250+ | `site.ts` → `facts` |

## Aus dem Meeting vom 21.10. (umgesetzt, bitte prüfen)

- Farben: helles Grau, dezentes Oliv, Anthrazit aus der Geschäftsausstattung. Kein Blau, kein Beige mehr.
- Pakete untereinander, klappen beim Überfahren auf (Handy: antippen).
- Menü: Startseite, Home Staging, Musterwohnungen, Fix & Flip, Pakete, Projekte, Über mich, Ratgeber. „Für Makler“ im Footer und auf den Leistungsseiten.
- Neue Seiten: `/home-staging`, `/musterwohnungen`, `/fix-and-flip`. Texte bitte freigeben.
- Partner-Hinweis „bis zu 50 % Kostenübernahme“ dezent in Teil- und Komplett-Staging, im FAQ und auf der Makler-Seite. **Bitte Formulierung und Bedingungen bestätigen.**
- Bewertungs-Link „Auf Google bewerten“ im Footer, auf Über mich und Projekte. **Direkten Link aus dem Google-Unternehmensprofil liefern** (`site.ts` → `googleReviewUrl`).
- Neue Profi-Fotos aus dem Drive-Ordner „Bilder - Webseite“ (Serie Juni 2026, Loft September 2025). Fotos mit blauen Kissen/Stühlen entfernt.
- Datenschutz mit Hosting-Angaben für IONOS (Live) bzw. Vercel (Demo).
- Offen: Partner-Login/Dashboard für Makler (Konzept separat).

## Seit dem 27.10. ergänzt (bitte prüfen)

- Einsatzgebiet: gesamtes Rhein-Main-Gebiet, Musterwohnungen bundesweit (FAQ, Regionen, Musterwohnungen-Seite, strukturierte Daten).
- Drei neue Stadtseiten: Darmstadt, Offenbach, Bad Homburg & Hochtaunus. Texte bitte freigeben.
- „Kurz erklärt“-Blöcke auf Startseite, Leistungs-, Paket- und Stadtseiten.
- Vier neue Ratgeber-Artikel: „Lohnt sich Home Staging?“, „Leere Wohnung verkaufen“, „Musterwohnung einrichten“, „Fix & Flip“. Bitte freigeben.
- Bei Musterwohnungen steht „mit meinem Team vor Ort“. Bitte bestätigen, dass das so stimmt.

## Bitte liefern

- [ ] **Vorher/Nachher-Fotos** von 3 bis 5 Projekten (stärkstes Verkaufsargument, fehlt aktuell komplett)
- [ ] Zu jedem Projekt: Ort, Wohnfläche, Paket, Ergebnis (z. B. „nach 3 Wochen reserviert“)
- [ ] 3 bis 5 Kundenstimmen mit Name und Rolle (Eigentümerin, Makler …) oder Freigabe für Google-Bewertungen
- [ ] Gütesiegel der Staging Community als Grafik (Premium-Mitglied)
- [ ] LinkedIn- und Instagram-Link
- [ ] **Porträt in Originalauflösung**: Das aktuelle Business-Porträt lag nur mit 241 × 249 Pixeln vor und wurde per KI auf 964 × 996 hochgerechnet (Real-ESRGAN, Gesicht mit GFPGAN). Die Originaldatei vom Fotografen ersetzt das 1:1 und ist noch schärfer.
- [ ] Freigabe der vier übernommenen und der vier neuen Ratgeber-Artikel

## Technik (Ricardo)

- [ ] Web3Forms-Key für `kg@khatera-gross.de` anlegen und in Vercel als `PUBLIC_WEB3FORMS_KEY` setzen. Ohne Key öffnet das Formular das E-Mail-Programm mit der fertigen Anfrage.
- [ ] Go-live nach `UEBERGABE.md`, Abschnitt 3
- [ ] Impressum und Datenschutz juristisch prüfen lassen (Entwurf: IONOS- bzw. Vercel-Hosting, Web3Forms, keine Cookies, keine Tracking-Tools)

## Herkunft der Inhalte

- Texte, Kontaktdaten, Impressumsangaben und Mitgliedschaft: alte Website khatera-gross.de (Rohtexte in `content/live-site-texte.md`)
- Fotos: Profi-Fotos aus dem Drive-Ordner „Bilder - Webseite“ (MKG, Juni 2026 und September 2025) sowie eigene Projektfotos von der alten Website. Profi-Fotos mit Khatera: Fotograf „MKG“ (Nikon D850, Januar 2025), Einliegerwohnung: iPhone, Juli 2024. Porträt: von Ricardo geliefert, KI-hochskaliert (siehe oben).
- Logo: Illustrator-Originale (`brand-originale/`), Farben der Geschäftsausstattung: Anthrazit #1E1E1D, Sand #BBB494, Creme #FFFDF0.
- Nicht übernommen: Stockfotos und Platzhalter des Framer-Templates (englische Lorem-Texte, fremde Porträts, Produktbilder).

## Aus dem Termin vom 02.11. (umgesetzt, bitte prüfen)

- Header zeigt nur noch das KG-Monogramm, der volle Name steht im Footer, Impressum und in den Suchmaschinen-Daten.
- Alle Preise entfernt: Pakete, FAQ, Stadtseiten, Ratgeber, strukturierte Daten, `llms.txt`. Stattdessen „persönliches Angebot nach Erstgespräch“.
- Mehrerlös-Rechner entfernt.
- Virtuelles Staging komplett entfernt (Extras, FAQ, Musterwohnungen, Fix & Flip, Stadtseiten, Ratgeber).
- Footer-Logo kleiner.
- Google-Bewertung als auffälliger Button: Startseite oben, Footer, Handy-Menü, Über mich, Projekte.
- Neues Projekt „Haus mit Wendeltreppe“ (Fotos Oktober 2025) auf `/projekte`.
- **Vorher/Nachher-Schieberegler auf `/fix-and-flip` ist eingebaut, aber noch ausgeblendet.** Er erscheint automatisch, sobald echte Bildpaare in `src/assets/images/vorher-nachher/` liegen, benannt `name-vorher.jpg` und `name-nachher.jpg`, gleiche Perspektive. **Bitte 2 bis 3 Paare liefern.**
- Vorschläge für Schrift und Logo liegen als Ansichtsseite bereit. Entscheidung offen.

## Aus dem Termin vom 11.11. (umgesetzt, bitte prüfen)

- Die Website heißt jetzt **KG Homestaging**: Logo, Seitentitel, Texte, Google-Daten, `llms.txt`. Der frühere Firmenname ist vollständig entfernt, auch aus den Daten für Google. Impressum: „KG Homestaging, Inhaberin: Khatera Gross“.
- Neues Logo „KG | HOMESTAGING“ aus den Original-Buchstaben der bisherigen Wortmarke: einzeilig im Header, gestapelt im Footer und im Vorschaubild für WhatsApp/LinkedIn.
- Vorher/Nachher-Regler „Leer / Eingerichtet“ auf der Startseite und auf Fix & Flip mit dem Schlafzimmer aus Bodenheim. **Der leere Zustand ist digital nachgestellt und in der Bildunterschrift so gekennzeichnet.** Ein echtes Foto des leeren Raums kann jederzeit nachgereicht werden (siehe `src/assets/images/vorher-nachher/LIESMICH.md`).
- Neues Projekt „Wohnung in Bodenheim“ mit 6 Fotos auf `/projekte`. Bitte Ort und Text freigeben.
- Über mich: „im Rhein-Main-Gebiet“ statt „in Taunusstein“, „Meine Leidenschaft gilt Immobilien sowie Design und Raumgestaltung“, dazu IHK-Zertifikat und Ausbildung bei der DGHR (auch auf der Startseite und in den Daten für Google). **Bitte genaue Bezeichnung des IHK-Zertifikats bestätigen.**
- Offen: Die E-Mail-Adresse und die Domain lauten weiter auf `khatera-gross.de`.

## Aus der Übergabe am 11.11., 11:35 Uhr

Umgesetzt:
- Früherer Firmenname vollständig entfernt (auch aus den Google-Daten und `llms.txt`).
- Taunusstein steht nur noch im Impressum und in der Datenschutzerklärung (Pflichtangabe) sowie als Einsatzort (Stadtseite, Regionenliste). Aus Profil, Kurzfakten, Kontaktseite, Footer und Google-Daten ist es entfernt, dort steht Rhein-Main-Gebiet.
- Footer-Logo jetzt im Sand-Ton der Visitenkarte. Vorher war es abgedunkelt und wirkte khaki.
- Redaktionsplan für automatische Ratgeber-Beiträge: `RATGEBER-PLAN.md`.

Wartet auf Khatera:
| Was | Wofür | Bis |
|---|---|---|
| Neuer Text „Über mich“ | Seite Über mich, Startseite | Do, 12.11. |
| Favoritenordner: je 5 Bilder Website und Bodenheim | Startseite, Projekte | Do, 12.11. |
| Natürlicheres Profilbild in Originalauflösung | Über mich, Startseite, Kontakt. Aktuell hochskaliertes Bild, im Verlauf liegen noch die Studiofotos mit weißem Blazer und weißer Bluse | Do, 12.11. |
| IONOS-Rechnung | Tarif prüfen, DNS-Zugang für Go-live | Do, 12.11. |
| Entscheidung Domain (`khatera-gross.de` oder `kg-homestaging.de`) | Go-live, Werbematerial für den 17.11. | vor Druck |
| Abschließende Durchsicht der gesamten Website | Freigabe | nach Go-live-Stand |

## Stand 19.11. (umgesetzt, bitte prüfen)

- **Farben:** Oliv ist komplett ersetzt durch die Farbwelt der Präsentation: Espresso (dunkle Flächen, Footer), Cognac-Braun (Buttons, Akzente, Farbfläche) und helles Cognac (Akzente auf dunkel), dazu warmes Creme als Hintergrund. Favicon und Vorschaubild sind neu erzeugt.
- **Leitsatz aus der Präsentation** als Cognac-Fläche auf der Startseite: „Käufer entscheiden mit dem Bauch und begründen mit dem Kopf.“
- **Über mich:** Neuer Text von Khatera im Wortlaut. Der kurze Einstieg darüber nennt nur noch Gründerin, Region, IHK und DGHR. Auf der Startseite steht eine gekürzte Fassung desselben Textes.
- **Kennzahl:** „5+ Jahre Erfahrung im Home Staging“ passte nicht zum neuen Text (Start 2022/2023) und lautet jetzt „3+ Jahre in der Immobilienbranche“. **Bitte bestätigen oder korrigieren.**
- **Startbild:** MKG_0322 (Pflanze im Korb, Wohnbereich unscharf dahinter). Das bisherige Startbild bleibt im Projekt „Haus mit Fernblick“.
- **Fix & Flip:** Kopfbild MKG_0052 (Wohn-Essbereich mit offener Küche), darunter die Küche aus Bodenheim (MKG_0352). Bodenheim ist auf der Projektseite jetzt als „Fix & Flip, Komplett-Staging“ geführt und hat die Küche als zusätzliches Bild.
- **Porträt:** Hochauflösende Fassung aus dem Drive-Ordner „Poträt“ ersetzt das hochskalierte Bild.
- **Offen:** Die drei Originalfotos aus der Präsentation (Kernsanierung, fertig saniert, gestaged) für einen echten Vorher/Nachher-Regler auf Fix & Flip.

## Briefing vom 3.12. (umgesetzt am 7.12.)

- **Name:** überall „Khatera Gross Home Staging“ statt „KG Homestaging“ (Verwechslungsgefahr mit Kommanditgesellschaft). Seitentitel, Texte, Bildunterschriften, Copyright, Google-Daten, `llms.txt`.
- **Logo:** Wortmarke „KHATERA GROSS | HOME STAGING“ aus den Original-Buchstaben, Strich etwas kräftiger, im Header größer. Auf hellem Grund Espresso, auf Fotos Creme. Monogramm komplett entfernt (Header, Footer, Hintergrundmuster). Favicon und App-Icon: schlichtes K in Espresso.
- **Farben:** nur noch Espresso, Creme, Leinen und Cognac. Karamell und Zusatz-Beige entfernt, kursive Akzente in Espresso, Linien in Espresso 15 %, Zitat-Block in Espresso, Gold nur für die Google-Sterne. KG-Muster hinter den Leistungen entfernt.
- **Navigation:** „Pakete“ heißt jetzt „Leistungen“. Neue Adresse `/leistungen`, `/home-staging-kosten` leitet per 301 weiter. Footer-Spalte „Studio“ heißt „Khatera Gross Home Staging“.
- **Evernest Wiesbaden** dezent als Kooperation: Kurz-erklärt-Kasten, Seite Für Makler (eigener Block), Footer.
- **Startseite:** neuer Hero-Text, ruhige Vertrauensleiste ohne Sternchen, neuer Text „Warum Home Staging“, Zielgruppen-Texte, Über-mich-Abschnitt „Ich richte ein – für Ihre Käufer, nicht für mich.“
- **Leistungen:** neue Claims, Teil-Staging jetzt mit 12 Wochen Möbelmiete, Angebots-Hinweis und Partner-Vorteil nur noch einmal unter allen drei Leistungen.
- **Ablauf, Über mich, Für Makler, FAQ, Footer, Abschluss-CTA:** Texte aus dem Briefing übernommen. Neuer Kundenschutz-Block für Makler, Button „Partnergespräch vereinbaren“.
- **„Bühne“** steht nur noch im Ratgeber-Artikel „Was ist Home Staging?“ (Herkunft des Begriffs aus dem Theater).

Hinweis: Im Briefing waren zwei Stellen beim Kopieren verstümmelt (FAQ „Wer bezahlt das Home Staging?“ und Abschluss-CTA). Ich habe sie sinngemäß ergänzt: „Vermarkten Sie über einen meiner Partnermakler, kann dieser bis zu 50 % der Home-Staging-Kosten übernehmen.“ und „Ihre Immobilie verdient den besten ersten Eindruck. Schicken Sie mir Grundriss und ein paar Fotos.“ **Bitte kurz bestätigen.**

