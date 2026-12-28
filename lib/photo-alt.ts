import type { Locale } from "@/lib/i18n"

// What is in a picture, said plainly, for the pictures that have no description of their own on the page.
// Written after looking at each picture (28 Dec 2026).
export const PHOTO_ALT: Record<string, Record<Locale, string>> = {
  "/kitchen-pomodori.jpg": {
    en: "A basket of cherry tomatoes still on the vine, on a stone surface",
    it: "Un cesto di pomodorini ancora sul ramo, su una superficie di pietra",
    fr: "Un panier de tomates cerises encore sur leur tige, sur une surface en pierre",
    de: "Ein Korb mit Kirschtomaten an der Rispe auf einer Steinfläche",
  },
  "/pool-sunset.jpg": {
    en: "The pool at sunset, looking out over the olive groves",
    it: "La piscina al tramonto, con vista sugli uliveti",
    fr: "La piscine au coucher du soleil, face aux oliveraies",
    de: "Der Pool bei Sonnenuntergang, mit Blick auf die Olivenhaine",
  },
  "/experiences-hikers.jpg": {
    en: "Two walkers with backpacks crossing the grass toward a large fortified building on a hill",
    it: "Due escursionisti con lo zaino camminano nell'erba verso un grande edificio fortificato su una collina",
    fr: "Deux randonneurs avec sac à dos marchent dans l'herbe vers un grand édifice fortifié sur une colline",
    de: "Zwei Wanderer mit Rucksack gehen durch das Gras auf ein großes befestigtes Gebäude auf einem Hügel zu",
  },
  "/whatsapp/20261127_144026_951361567912638.jpg": {
    en: "The long, low stone masseria on its hillside, with trees and rows of plants in front",
    it: "La lunga e bassa masseria di pietra sul suo pendio, con alberi e file di piante davanti",
    fr: "La masseria longue et basse en pierre sur sa colline, avec des arbres et des rangs de plantes devant",
    de: "Die lange, niedrige Masseria aus Stein an ihrem Hang, davor Bäume und Pflanzenreihen",
  },
  "/room-coloni.jpg": {
    en: "A side table made of logs with wildflowers in a vase, beside a bed with white linen",
    it: "Un tavolino di tronchi con fiori di campo in un vaso, accanto a un letto con lenzuola bianche",
    fr: "Une table de chevet en rondins avec des fleurs des champs dans un vase, à côté d'un lit aux draps blancs",
    de: "Ein Beistelltisch aus Baumstämmen mit Wiesenblumen in einer Vase neben einem Bett mit weißer Bettwäsche",
  },
  "/room-murgia-real.jpg": {
    en: "A suite with a stone bathtub, a double bed under a vaulted ceiling and bare stone walls",
    it: "Una suite con vasca di pietra, un letto matrimoniale sotto una volta e pareti di pietra a vista",
    fr: "Une suite avec baignoire en pierre, un lit double sous une voûte et des murs en pierre apparente",
    de: "Eine Suite mit Steinbadewanne, einem Doppelbett unter einem Gewölbe und unverputzten Steinwänden",
  },
  "/room-suite-deluxe-entrance.jpg": {
    en: "The wooden doors of the room in the limestone wall, with vines above and pots of prickly pear on both sides",
    it: "Le porte di legno della camera nel muro di pietra calcarea, con la vite sopra e vasi di fichi d'India ai lati",
    fr: "Les portes en bois de la chambre dans le mur de calcaire, avec de la vigne au-dessus et des pots de figuiers de Barbarie de chaque côté",
    de: "Die Holztüren des Zimmers in der Kalksteinwand, darüber Wein und zu beiden Seiten Töpfe mit Feigenkakteen",
  },
  "/room-suite-deluxe.jpg": {
    en: "A room with two brass beds under a barrel vaulted ceiling, bare stone walls and a terracotta floor",
    it: "Una camera con due letti di ottone sotto una volta a botte, pareti di pietra a vista e pavimento in cotto",
    fr: "Une chambre avec deux lits en laiton sous une voûte en berceau, des murs en pierre apparente et un sol en terre cuite",
    de: "Ein Zimmer mit zwei Messingbetten unter einem Tonnengewölbe, unverputzten Steinwänden und Terrakottaboden",
  },
}

PHOTO_ALT["/hero-masseria-centered.jpg"] = {
  en: "The whole masseria in Puglia from above, with its courtyard among the olive groves",
  it: "L'intera masseria in Puglia vista dall'alto, con la corte tra gli uliveti",
  fr: "Toute la masseria dans les Pouilles vue du ciel, avec sa cour au milieu des oliveraies",
  de: "Die ganze Masseria in Apulien von oben, mit dem Innenhof zwischen den Olivenhainen",
}

export const altFor = (src: string, lang: Locale) => PHOTO_ALT[src]?.[lang] ?? ""
