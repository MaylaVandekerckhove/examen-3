// Examen TypeScript, deel 2: praktijk
// Naam:
// Datum:
//
// Hernoem dit bestand naar examen-typescript-deel2-voornaam-familienaam.ts
//
// Uitvoeren:        npx tsx examen-typescript-deel2-voornaam-familienaam.ts
// Types nakijken:   npx tsc --strict --noEmit --target es2022 examen-typescript-deel2-voornaam-familienaam.ts
//
// Wijzig de gegevens en de testblokken niet.

// ---------- Deel A: Types en data verwerken ----------

// A1: schrijf hier de types Categorie en Bestelling.
// Zolang die types ontbreken, geeft de lijst hieronder een typefout. Dat is normaal.
type Categorie = "friet" | "snack" | "drank";

type Bestelling = {
  id: number;
  klant: string;
  gerecht: string;
  categorie: Categorie;
  prijs: number;
  aantal: number;
  betaald: boolean;
  opmerking?: string;
};

// Gegevens (niet wijzigen)
const bestellingen: Bestelling[] = [
  {
    id: 1,
    klant: "Noor",
    gerecht: "Friet groot",
    categorie: "friet",
    prijs: 4.5,
    aantal: 2,
    betaald: true,
  },
  {
    id: 2,
    klant: "Sam",
    gerecht: "Bicky burger",
    categorie: "snack",
    prijs: 5,
    aantal: 1,
    betaald: false,
    opmerking: "zonder ui",
  },
  {
    id: 3,
    klant: "Noor",
    gerecht: "Cola",
    categorie: "drank",
    prijs: 2.5,
    aantal: 2,
    betaald: true,
  },
  {
    id: 4,
    klant: "Lotte",
    gerecht: "Friet klein",
    categorie: "friet",
    prijs: 3,
    aantal: 4,
    betaald: false,
  },
  {
    id: 5,
    klant: "Emir",
    gerecht: "Frikandel",
    categorie: "snack",
    prijs: 2.5,
    aantal: 3,
    betaald: true,
    opmerking: "extra mayo",
  },
  {
    id: 6,
    klant: "Sam",
    gerecht: "Water",
    categorie: "drank",
    prijs: 2,
    aantal: 1,
    betaald: true,
  },
  {
    id: 7,
    klant: "Lotte",
    gerecht: "Kaaskroket",
    categorie: "snack",
    prijs: 3,
    aantal: 2,
    betaald: true,
  },
  {
    id: 8,
    klant: "Jef",
    gerecht: "Friet groot",
    categorie: "friet",
    prijs: 4.5,
    aantal: 1,
    betaald: false,
  },
];

// A2: bedrag
function bedrag(b: Bestelling): number {
  return b.prijs * b.aantal;
}

// A3: openstaand
function openstaand(lijst: Bestelling[]): number[] {
  return lijst
    .filter((b) => !b.betaald)
    .sort((a, b) => bedrag(b) - bedrag(a))
    .map((b) => b.id);
}

// A4: omzet
function omzet(lijst: Bestelling[]): number {
  return lijst.reduce((som, b) => (b.betaald ? som + bedrag(b) : som), 0);
}

// A5: label
function label(b: Bestelling): string {
  const tekst = `#${b.id} ${b.klant}: ${b.aantal}X ${b.gerecht.toLowerCase()} (€${bedrag(b).toFixed(2)})`;
  return b.opmerking !== undefined ? `${tekst} [${b.opmerking}]` : tekst;
}

// ---------- Deel B: Unions, Record, Set en Map ----------

// B1: type Betaling en functie beschrijf
type Betaling =
  | { soort: "cash"; ontvangen: number }
  | { soort: "kaart"; laatste4: string }
  | { soort: "bon"; code: string; waarde: number };

function beschrijf(betaling: Betaling, teBetalen: number): string {
  switch (betaling.soort) {
    case "cash":
      return `cash: €${(betaling.ontvangen - teBetalen).toFixed(2)} terug`;
    case "kaart":
      return `kaart eindigend op ${betaling.laatste4}: €${teBetalen.toFixed(2)}`;
    case "bon":
      return `bon ${betaling.code}: nog €${(teBetalen - betaling.waarde).toFixed(2)} te betalen`;
  }
}

// B2: omzetPerCategorie
function omzetPerCategorie(lijst: Bestelling[]): Record<Categorie, number> {
  const resultaat: Record<Categorie, number> = { friet: 0, snack: 0, drank: 0 };
  for (const b of lijst) {
    if (b.betaald) {
      resultaat[b.categorie] += bedrag(b);
    }
  }
  return resultaat;
}

// B3: aantalKlanten en stuksPerKlant
function aantalKlanten(lijst: Bestelling[]): number {
  const klanten = new Set<string>();
  for (const b of lijst) {
    klanten.add(b.klant);
  }
  return klanten.size;
}

function stuksPerKlant(lijst: Bestelling[]): Map<string, number> {
  const perKlant = new Map<string, number>();
  for (const b of lijst) {
    perKlant.set(b.klant, (perKlant.get(b.klant) ?? 0) + b.aantal);
  }
  return perKlant;
}

// ---------- Deel C: Klassen ----------

// C1: MenuItem en Gerecht

// C2: Drank

// C3: Menukaart

// ---------- Deel D: Toelichting (schrijf je antwoorden als commentaar) ----------

// D1: AI-logboek
// Prompt 1:
// Wat ik met het antwoord deed:
//
// Prompt 2:
// Wat ik met het antwoord deed:

// D2a:
//
// D2b:

// ---------- Testblokken ----------
// Haal de commentaartekens /* en */ rond een testblok weg zodra je dat deel af hebt.

console.log("--- Deel A ---");
console.log("A2:", bedrag(bestellingen[0]), bedrag(bestellingen[4]));
console.log("A3:", openstaand(bestellingen));
console.log("A4:", omzet(bestellingen));
console.log("A5a:", label(bestellingen[0]));
console.log("A5b:", label(bestellingen[1]));

console.log("--- Deel B ---");
console.log("B1a:", beschrijf({ soort: "cash", ontvangen: 20 }, 12.5));
console.log("B1b:", beschrijf({ soort: "kaart", laatste4: "4417" }, 9));
console.log("B1c:", beschrijf({ soort: "bon", code: "KERMIS", waarde: 5 }, 12));
console.log("B2:", omzetPerCategorie(bestellingen));
console.log("B3a:", aantalKlanten(bestellingen));
const perKlant = stuksPerKlant(bestellingen);
console.log("B3b:", perKlant.get("Lotte"), perKlant.get("Sam"), perKlant.has("Mila"));

/*
console.log("--- Deel C ---");
const friet = new Gerecht("Friet groot", 4.5, ["mayo", "stoofvleessaus"]);
const cola = new Drank("Cola", 2.5, true);
const water = new Drank("Water", 2, false);
console.log("C1a:", friet.prijs(), friet.toString());
console.log("C2a:", cola.prijs(), water.prijs());
console.log("C2b:", cola.toString());
const kaart = new Menukaart();
console.log("C3a:", kaart.duurste());
kaart.voegToe(cola);
kaart.voegToe(friet);
kaart.voegToe(water);
console.log("C3b:", kaart.aantal(), kaart.totaal());
const top = kaart.duurste();
console.log("C3c:", top === undefined ? "leeg" : top.toString());
console.log("C3d:", kaart.namen());
*/

export {};
