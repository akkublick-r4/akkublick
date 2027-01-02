# Akkublick

**Der Blick in den Akku deines Renault 4 oder Renault 5 E-Tech.** Kostenlos, ohne Werbung, ohne Benutzerkonto.

![Akkublick auf dem Handy](vorschau.png)

**[Akkublick öffnen](https://akkublick-r4.github.io/akkublick/)** · [English below](#english)

Akkublick liest über einen kleinen OBD-Adapter die Werte aus, die das Auto selbst nicht zeigt. Ohne Adapter kannst du alles mit dem Knopf „Demo“ ausprobieren.

## Was die App zeigt

- Akkugesundheit (SOH), verfügbare Energie, Temperatur und Zellspannungen
- Reichweite mit deinem eigenen Verbrauch, auch mit Dachbox oder Anhänger
- Ladeleistung, Ladekurve und ob der Akku bereit fürs Schnellladen ist
- auf Wunsch: Reisetagebuch, Statistik, Ladeorte und „Komme ich an?“

Zusatzfunktionen sind am Anfang ausgeblendet. Du schaltest nur ein, was du brauchst.

## Was du brauchst

- ein Android-Handy oder einen Computer mit Chrome (auf dem iPhone: Browser „Bluefy“, noch nicht erprobt)
- einen OBD-Adapter mit Bluetooth LE. Erprobt: **Vgate iCar Pro 2S** und **OBDLink CX**

## So geht es

1. Auto parken und den Adapter in die OBD-Buchse stecken.
2. Zündung einschalten: Start-Taste etwa 5 Sekunden gedrückt halten.
3. Akkublick in Chrome öffnen, auf „Verbinden“ tippen und den Adapter auswählen.
4. Den Adapter **immer abziehen, bevor du das Auto verlässt**.

Während der Fahrt bitte nur von Mitfahrern bedienen lassen.

## Welche Autos

| Auto | Stand |
| --- | --- |
| Renault 4 E-Tech | erprobt |
| Renault 5 E-Tech | erprobt |
| Renault Zoe ab Ende 2019 (Phase 2) | erprobt |
| Renault Megane E-Tech | Tester gesucht, ältere Modelle geben ihre Werte vielleicht nicht heraus |
| Renault Scenic E-Tech | Tester gesucht |
| Alpine A290 | Tester gesucht |
| Renault Twingo E-Tech (neu, ab 2026) | bitte noch nicht verbinden, siehe unten |
| Nissan Micra (elektrisch) | Tester gesucht |
| Nissan Ariya | Tester gesucht |
| Nissan Pixo (elektrisch) | bitte noch nicht verbinden, siehe unten |
| Anderes Auto | selbst anlegen und ausprobieren |

### Wichtig für Twingo und Pixo

Beim neuen Twingo E-Tech kann ein Adapter, der nach dem Abstellen stecken bleibt und weiterliest, eine Störung auslösen. Ein Auto musste deshalb abgeschleppt werden. Renault kennt das Problem und hat ein Update angekündigt ([Bericht auf Französisch](https://www.automobile-propre.com/articles/panne-de-la-twingo-lors-de-notre-essai-renault-a-trouve-la-cause-et-cetait-un-peu-de-notre-faute/)). Laut Renault sind Renault 4 und 5 davon nicht betroffen. Für den Pixo gilt die Warnung vorsichtshalber auch.

Bitte verbinde diese Autos erst, wenn deine Werkstatt das Update bestätigt hat. Akkublick warnt davor und trennt bei ihnen im Stand nach 2 Minuten. Bei allen anderen Autos trennt die App, wenn 20 Minuten lang weder geladen noch gefahren wird.

## Sprachen

Deutsch, Englisch, Französisch, Spanisch, Italienisch, Niederländisch, Dänisch, Schwedisch und Norwegisch. Außer Deutsch sind alle noch nicht von Muttersprachlern geprüft. Verbesserungen sind willkommen.

## Datenschutz

- Messwerte, Fotos, Fahrten und Ladeorte bleiben auf deinem Gerät.
- Keine Cookies, keine Besucherzählung, kein eigener Server.
- Über den Adapter liest die App nur. Sie verändert nichts am Auto.
- Die Seite liegt bei GitHub Pages. GitHub speichert dabei aus Sicherheitsgründen die IP-Adresse.

Die ausführliche Fassung steht ganz unten in der App unter „Datenschutz“.

## Fehler oder Idee?

In der App ganz unten auf „Fehler melden oder Idee schicken“ tippen, eine E-Mail an akkublick@proton.me schicken oder hier bei GitHub unter „Issues“ schreiben. Bei GitHub ist alles **öffentlich**: bitte keine Kennzeichen, Standorte oder Zugangsdaten eintragen.

[Impressum](https://akkublick-r4.github.io/akkublick/#impressum)

## Danke

Akkublick baut auf der Arbeit anderer auf:

- **Messwerte aus dem Auto:** bchaintreuil, [renault-5-e-tech-obd](https://github.com/bchaintreuil/renault-5-e-tech-obd), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de). Auswahl, übersetzt und angepasst. Dieses Projekt baut auf Daten von [OBDb](https://github.com/OBDb) auf, ebenfalls CC BY-SA 4.0.
- **Messwerte der Zoe:** Carsten Schmiemann und das Projekt [Open Vehicles](https://github.com/openvehicles/Open-Vehicle-Monitoring-System-3), MIT-Lizenz, Copyright (c) 2011-2017 Open Vehicles, (c) 2022 Carsten Schmiemann. Der volle Lizenztext steht in der App unter „Danke an alle, die mithelfen“.
- **Fotos der Modelle:** Alexander Migl, Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de): [Renault 4](https://commons.wikimedia.org/wiki/File:Renault_4_E-Tech_Electric_IMG_3530.jpg), [Renault 5](https://commons.wikimedia.org/wiki/File:Renault_5_E-Tech_Electric_DSC_7279.jpg), [Twingo](https://commons.wikimedia.org/wiki/File:Renault_Twingo_E-Tech_IMG_6605.jpg), [Micra](https://commons.wikimedia.org/wiki/File:Nissan_Micra_EV_IMG_4978.jpg), [Pixo](https://commons.wikimedia.org/wiki/File:Nissan_Pixo_EV_Auto_Zuerich_2026_IMG_8798.jpg), [Megane](https://commons.wikimedia.org/wiki/File:Renault_M%C3%A9gane_E-Tech_GIMS_2024_1X7A2161.jpg), [Scenic](https://commons.wikimedia.org/wiki/File:Renault_Sc%C3%A9nic_E-Tech_DSC_8838.jpg), [A290](https://commons.wikimedia.org/wiki/File:Alpine_A290_GTS_DSC_9346.jpg), [Ariya](https://commons.wikimedia.org/wiki/File:Nissan_Ariya_IMG_8787.jpg). Freigestellt, Kennzeichen geleert, Hintergrund ersetzt, beim A290 ein Aufkleber entfernt. Die bearbeiteten Bilder, auch in `vorschau.png`, stehen unter derselben Lizenz.
- **Foto der Zoe:** [M 93, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Renault_Zoe_R110_Z.E._50_Experience_%28Facelift%29_%E2%80%93_f_22112020.jpg), [CC BY-SA 3.0 DE](https://creativecommons.org/licenses/by-sa/3.0/de/). Ebenso bearbeitet, gleiche Lizenz.
- **Landkarte:** [Natural Earth](https://www.naturalearthdata.com/), gemeinfrei.
- **Probefahrten:** alle, die Testberichte geschickt haben.

## Hinweis

Akkublick ist ein privates Hobbyprojekt und kein Produkt von Renault, Nissan oder Alpine. Die Marken- und Modellnamen gehören ihren Herstellern. Nutzung auf eigene Gefahr.

---

## English

**Akkublick shows what is going on inside the battery of your Renault 4 or Renault 5 E-Tech.** Free, no ads, no account.

It reads battery health (SOH), available energy, temperatures, cell voltages and charging power through a Bluetooth LE OBD adapter. Tested with Vgate iCar Pro 2S and OBDLink CX. It only reads and changes nothing in the car. Your data stays on your device.

1. Park the car and plug in the adapter.
2. Hold the start button for about 5 seconds to switch on the ignition.
3. Open [Akkublick](https://akkublick-r4.github.io/akkublick/) in Chrome, tap “Connect” and pick your adapter.
4. Always unplug the adapter before you leave the car.

**New Twingo E-Tech and Nissan Pixo:** please do not connect until your garage has confirmed Renault's update. An adapter left plugged in after parking can cause a fault on the Twingo.

No adapter yet? Tap “Demo”. The app speaks German, English, French, Spanish, Italian, Dutch, Danish, Swedish and Norwegian. Only the German text has been checked by a native speaker, so corrections are welcome.

Questions or ideas? Write to akkublick@proton.me.

This is a private hobby project, not a product of Renault, Nissan or Alpine. Use at your own risk and never operate the app while driving. Credits and licences are listed under [Danke](#danke).
