---
title: "Schema markup voor je reparatiebedrijf: service-uren tonen"
slug: schema-markup-reparatiebedrijf-service-uren
date: "2026-12-02"
excerpt: "Schema markup voor je reparatiebedrijf: zo zet je service-uren, spoedtijden en apparaat-categorieen in de code van je site, en zo test je of het klopt."
image: "/images/blog/schema-markup-reparatiebedrijf-service-uren.jpg"
authorSlug: "tim-van-der-lee"
tags: ["Lokale SEO", "Google"]
cluster: "vindbaarheid"
---

Een klant met een lekkende vaatwasser wil 2 dingen weten voordat hij belt: doe je dit apparaat, en ben je nu bereikbaar? Die informatie staat waarschijnlijk al op je site. Maar staat ze er ook zo dat een zoekmachine haar zonder twijfel kan lezen? Daar is schema markup voor. Het is een stukje code in je pagina dat in vaste termen vertelt wie je bent, wanneer je open bent en wat je repareert. Voor een reparatiebedrijf met aparte werkplaatsuren, spoedtijden en meerdere apparaat-categorieën is dat meer werk dan voor een winkel, en daarom gaat het vaak mis.

Het gaat hier om de schema markup op je eigen site: het type bedrijf, de service-uren en de categorieën. Je stadspagina's en je Google Bedrijfsprofiel komen hier niet opnieuw aan bod. Er moeten 5 onderdelen in, en in 10 minuten test je of het klopt.

## Wat schema markup wel en niet doet

Schema markup is een vertaling. Je site zegt in gewone tekst "maandag tot vrijdag van 8 tot 17 uur", en de markup zegt hetzelfde in een vorm die software zonder twijfel begrijpt. Dat helpt zoekmachines, en ook de AI-zoekmachines die steeds vaker antwoord geven op vragen als "welke reparateur in Zwolle is zaterdag open?".

Wat het niet doet: het dwingt Google niet om je openingstijden in de zoekresultaten te tonen. Google bepaalt zelf wat het laat zien, en voor lokale resultaten leunt het sterk op je Bedrijfsprofiel. Schema markup maakt je site eenduidig, zodat die 2 bronnen elkaar bevestigen in plaats van tegenspreken. Het is een fundament onder je [seo voor reparatiebedrijven](/seo), geen trucje.

### Waar de stadspagina's al in voorzien

Gebruik je stadspagina's, dan heb je daar misschien al een LocalBusiness-blok. Hoe dat per stad werkt, staat in het artikel over [stadspagina's en lokale vindbaarheid](/blog/stadspaginas-reparatiebedrijf-lokale-vindbaarheid). Hier gaat het om de markup van je bedrijf als geheel: op je homepage en je contactpagina.

## Het juiste type kiezen

Schema.org heeft een lange lijst bedrijfstypes. Voor een reparatiebedrijf is er 1 logische keuze, en 1 die je beter laat liggen:

1. **LocalBusiness**: het algemene type voor een bedrijf met een vaste plek of een vast werkgebied.
2. **ProfessionalService**: dit subtype kom je nog tegen in oudere voorbeelden, maar schema.org noemt het verouderd, omdat het verward werd met Service.

Er is geen apart type voor witgoedreparatie. Kies daarom LocalBusiness en vertel in de rest van de markup wat je precies doet. Belangrijker dan het type is dat je naam, adres en telefoonnummer letter voor letter gelijk zijn aan je Bedrijfsprofiel. Een "Str." op de site en een "Straat" in je profiel lijkt klein, maar het zijn 2 verschillende schrijfwijzen.

## Service-uren en spoeduren apart

![Service-uren en spoeduren apart](/images/blog/schema-markup-reparatiebedrijf-service-uren-2.jpg)

Hier zit de valkuil voor reparatiebedrijven. Je hebt vaak 3 soorten tijden:

- De uren dat de werkplaats of balie open is.
- De uren dat monteurs bij klanten thuis komen.
- De uren dat je spoedmeldingen aanneemt, soms ook 's avonds en in het weekend.

Zet je die allemaal in 1 openingstijd, dan klopt het voor niemand. In de markup kun je per dag aparte blokken geven. Je zet de balie-uren als gewone openingstijden en vermeldt spoed als aparte dienst. Zo leest niemand dat je zondagavond om 22:00 uur een apparaat komt ophalen, terwijl je alleen telefonisch een melding aanneemt.

### Voorbeeld van een weekindeling

Neem een reparatiebedrijf met deze tijden:

| Dag | Balie | Bij klant |
|---|---|---|
| Ma t/m vr | 8:30 tot 17:00 | 8:00 tot 18:00 |
| Zaterdag | 10:00 tot 14:00 | Alleen spoed |
| Zondag | Gesloten | Alleen spoed |

In de markup worden dat 2 blokken openingstijden voor de balie en een aparte vermelding van de spoeddienst. In gewone tekst op je pagina staat precies hetzelfde. Dat laatste moet: volgens de richtlijnen van Google hoort markup te zeggen wat ook zichtbaar op de pagina staat, anders kan Google de markup negeren.

### Feestdagen en vakanties

Ben je tussen Kerst en Oud en Nieuw dicht, of 2 weken in de zomer? Pas dan zowel de tekst als de markup tijdelijk aan. Zet een herinnering in je agenda, 1 week voor elke sluiting, want dit vergeet iedereen.

## Apparaat-categorieën in de markup

Wat je repareert, kun je opnemen als een lijst diensten. Elke dienst krijgt een naam en een korte omschrijving: "Wasmachine reparatie", "Vaatwasser reparatie", "Koelkast reparatie". Houd het bij de categorieën die je echt doet en die ook een eigen pagina of sectie op je site hebben.

Daarbij kun je per dienst het werkgebied noemen. Doe je wasmachines in 3 gemeenten maar inbouwovens alleen in je eigen stad, dan kan dat apart. Overdrijf niet: 4 tot 6 diensten is voor de meeste reparatiebedrijven genoeg.

### Wat er in een compact blok staat

```
@type: LocalBusiness
name: je bedrijfsnaam
telephone: je nummer
address: straat, postcode, plaats
openingHours: per dag
areaServed: je gemeenten
hasOfferCatalog: je 4 tot 6 diensten
```

Dit is geen kant-en-klare code, maar de checklist van wat erin moet. Je websitebouwer of je hostingpartij zet het om naar de juiste notatie.

## Testen in 10 minuten

Google adviseert om de markup te testen met de Rich Results Test. Je plakt daar het adres van je pagina in en ziet binnen een minuut of de code gelezen wordt en of er fouten in zitten.

Loop daarna deze 4 punten na:

1. Worden je naam, adres en telefoonnummer zonder fouten herkend?
2. Kloppen de openingstijden per dag met wat er zichtbaar op je pagina staat?
3. Staan je diensten erin, met de juiste namen?
4. Zijn er kritieke fouten? Die los je eerst op, waarschuwingen daarna.

Doe die test ook na elke wijziging aan je site, en minstens 1 keer per kwartaal. Een nieuwe websitebouwer of een update kan de markup ongemerkt weghalen.

## Hoe het samenwerkt met je Bedrijfsprofiel en reviews

Schema markup staat niet op zichzelf. Je Google Bedrijfsprofiel heeft zijn eigen lijst diensten, en hoe je die invult lees je in het artikel over [diensten in je bedrijfsprofiel](/blog/google-bedrijfsprofiel-services-reparatiebedrijf). Zorg dat de diensten in je markup dezelfde namen hebben als in je profiel. Dan bevestigen de 2 bronnen elkaar.

Ook je reviews tellen mee voor hoe je lokaal gevonden wordt. Een eenduidige site met kloppende tijden en een profiel met recente reviews versterken elkaar. Hoe je die reviews structureel binnenhaalt, zie je bij [review management voor reparatiebedrijven](/reviews).

## Zo begin je met je schema markup

Je hebt hier geen programmeur voor nodig. Wel een middag en een lijstje:

1. Schrijf je 3 soorten tijden op: balie, bij de klant en spoed.
2. Zet ze in gewone tekst op je contactpagina, per dag.
3. Kies LocalBusiness als type.
4. Maak een lijst van 4 tot 6 diensten met dezelfde namen als in je Bedrijfsprofiel.
5. Laat de markup plaatsen en test met de Rich Results Test.

Wil je weten of je huidige site al markup heeft, en of die klopt met je profiel? De [gratis seo scan voor reparatiebedrijven](/gratis-scan) geeft je een cijfer op 4 onderdelen, waaronder vindbaarheid en de lokale signalen op je pagina, met de belangrijkste verbeterpunten.
