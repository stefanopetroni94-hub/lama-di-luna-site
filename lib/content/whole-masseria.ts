import type { Locale } from "@/lib/i18n"

// A piece of a paragraph: plain text, or text with a link. `path` has no language and no leading slash,
// e.g. "experiences/estate-walk", so the page builds /{lang}/{path}.
export type TextPart = string | { text: string; path: string }

export type WholeMasseriaRoom = {
  slug: string // same slug as lib/content/rooms.ts, links to /{lang}/rooms/{slug}
  name: string
  sleeps: string
  size: string
  fact: string
}

export type WholeMasseriaContent = {
  title: string // h1
  intro: string
  whoTitle: string
  whoText: string
  sleepTitle: string
  sleepText: string
  rooms: WholeMasseriaRoom[]
  sleepNote: string
  eatTitle: string
  eatText: TextPart[]
  doTitle: string
  doText: TextPart[]
  aroundTitle: string
  aroundText: TextPart[]
  enquireTitle: string
  enquireText: string
  enquireButton: string
  // Texts of the links that lead to this page from the other pages.
  linkFromRetreats: string
  linkFromRooms: string
}

export const wholeMasseria: Record<Locale, WholeMasseriaContent> = {
  en: {
    title: "A masseria near Andria, in Puglia, that you can reserve for your group alone",
    intro:
      "Lama di Luna is a masseria on an organic farm of 210 hectares near Andria, bordering the Alta Murgia National Park. Our family has been here since 1991. You can reserve it in its entirety: the eleven rooms sleep up to 27 people, and the courtyard, the pool, the library, the cinema room and the refectory are for your group alone. Our chefs and our staff, from the concierge to the reception, are there to help you.",
    whoTitle: "For families and groups of friends",
    whoText:
      "You can bring grandparents, parents and children together, or come with a group of friends, for a birthday or a reunion. All the rooms open onto the inner courtyard.",
    sleepTitle: "Where you sleep",
    sleepText: "The rooms were once the homes of the settlers, with thick stone walls, and they all have a fireplace.",
    rooms: [
      { slug: "coloni", name: "Coloni", sleeps: "Sleeps 2", size: "25 m²", fact: "Pine and olive wood beds, and a window onto the inner courtyard" },
      { slug: "murgia", name: "Murgia", sleeps: "Sleeps 2", size: "35 m²", fact: "A brass bed from the 1800s under a vaulted ceiling" },
      { slug: "family-suite", name: "Family Suite", sleeps: "Sleeps 4", size: "54 m²", fact: "Two connecting rooms, with a door straight onto the courtyard" },
      { slug: "masseria", name: "Family Suite Masseria", sleeps: "Sleeps 4", size: "50 m²", fact: "Two separate bedrooms in the oldest part of the masseria, with a private sauna" },
      { slug: "suite-deluxe-masseria", name: "Suite Deluxe Masseria", sleeps: "Sleeps 3", size: "60 m²", fact: "A mini pool in the room, a hammam in a stone cave and a panoramic terrace" },
    ],
    sleepNote: "Write to us with who is in your group, children included, and we will propose who sleeps where.",
    eatTitle: "Eating together",
    eatText: [
      "Dinner is at ",
      { text: "The Veranda", path: "restaurant" },
      ", our farm to table restaurant: under the vaulted ceiling of the old refectory, or outside on warm nights. The menu is fixed and changes every day, with what the countryside gives us. Sometimes in summer we make pizza all together in the wood-fired oven. Upon reservation, our cooks also give a ",
      { text: "fresh pasta class", path: "experiences/cooking-class" },
      ", and then you eat the orecchiette you have made.",
    ],
    doTitle: "What to do without taking the car",
    doText: [
      "Small roads run through the estate among olive groves, vineyards and almond groves. You can ",
      { text: "walk", path: "experiences/estate-walk" },
      " or rent a ",
      { text: "bicycle", path: "experiences/bicycle-ride" },
      ". In summer it is better to go early in the morning or in the late afternoon, and to spend the hottest hours at the ",
      { text: "pool", path: "experiences/infinity-pool" },
      ", which is 18 metres long and has sun loungers you can move under the olive trees. The ",
      { text: "farm tour with extra virgin olive oil tasting", path: "experiences/olive-harvest" },
      " is best in the morning. In the evening there are the ",
      { text: "cinema room", path: "experiences/cinema-room" },
      " and the ",
      { text: "family library", path: "experiences/library" },
      ", open day and night.",
    ],
    aroundTitle: "Around the masseria",
    aroundText: [
      "Lama di Luna is in northern Puglia, 20 minutes by car from Castel del Monte. The Alta Murgia National Park begins at the border of the estate, and you can go in on foot or on gentle ",
      { text: "horses", path: "experiences/horse-riding" },
      ", booking in advance with the riding stables nearby. Children can come too.",
    ],
    enquireTitle: "Reserve the whole masseria",
    enquireText: "To have the entire masseria, tell us your dates, how many you are and the kind of gathering you have in mind.",
    enquireButton: "Request availability",
    linkFromRetreats: "Reserve the whole masseria",
    linkFromRooms: "Reserve all the rooms, with the whole masseria",
  },
  it: {
    title: "Una masseria vicino ad Andria, in Puglia, che puoi riservare solo per il tuo gruppo",
    intro:
      "Lama di Luna è una masseria in un'azienda agricola biologica di 210 ettari vicino ad Andria, al confine con il Parco Nazionale dell'Alta Murgia. La nostra famiglia è qui dal 1991. Puoi riservarla per intero: le undici camere accolgono fino a 27 persone, e la corte interna, la piscina, la biblioteca, la sala cinema e il refettorio sono solo per il tuo gruppo. A tua disposizione ci sono i nostri cuochi e il nostro staff, dal concierge alla reception.",
    whoTitle: "Per famiglie e gruppi di amici",
    whoText:
      "Si possono riunire nonni, genitori e bambini, oppure si può venire con un gruppo di amici, per un compleanno o per ritrovarsi dopo tanto tempo. Tutte le camere si affacciano sulla corte interna.",
    sleepTitle: "Dove si dorme",
    sleepText: "Le camere erano un tempo le case dei coloni, con spessi muri di pietra, e tutte hanno il camino.",
    rooms: [
      { slug: "coloni", name: "Coloni", sleeps: "Per 2", size: "25 m²", fact: "Letti in pino e legno d'ulivo, e una finestra sulla corte interna" },
      { slug: "murgia", name: "Murgia", sleeps: "Per 2", size: "35 m²", fact: "Un letto in ottone dell'Ottocento sotto un soffitto a volta" },
      { slug: "family-suite", name: "Family Suite", sleeps: "Per 4", size: "54 m²", fact: "Due camere comunicanti, con una porta che dà direttamente sulla corte" },
      { slug: "masseria", name: "Family Suite Masseria", sleeps: "Per 4", size: "50 m²", fact: "Due camere da letto separate nella parte più antica della masseria, con una sauna privata" },
      { slug: "suite-deluxe-masseria", name: "Suite Deluxe Masseria", sleeps: "Per 3", size: "60 m²", fact: "Una mini piscina in camera, un bagno turco in una grotta di pietra e una terrazza panoramica" },
    ],
    sleepNote: "Scrivici da chi è composto il gruppo, bambini compresi, e ti proponiamo noi chi dorme dove.",
    eatTitle: "Mangiare insieme",
    eatText: [
      "Si cena alla ",
      { text: "Veranda", path: "restaurant" },
      ", il nostro ristorante farm to table: sotto la volta dell'antico refettorio, o all'aperto nelle sere calde. Il menù è fisso e cambia ogni giorno, con quello che ci dà la campagna. A volte, d'estate, si fa la pizza tutti insieme con il forno a legna. Su prenotazione le nostre cuoche tengono anche un ",
      { text: "corso di pasta fresca", path: "experiences/cooking-class" },
      ", e poi si mangiano le orecchiette fatte insieme.",
    ],
    doTitle: "Cosa fare senza prendere la macchina",
    doText: [
      "Nella tenuta ci sono stradine che vanno tra uliveti, vigneti e mandorleti. Si può ",
      { text: "camminare", path: "experiences/estate-walk" },
      " o noleggiare una ",
      { text: "bicicletta", path: "experiences/bicycle-ride" },
      ". D'estate è meglio andare la mattina presto o nel tardo pomeriggio, e passare le ore più calde in ",
      { text: "piscina", path: "experiences/infinity-pool" },
      ", che è lunga 18 metri e ha lettini che si possono spostare all'ombra degli ulivi. Il ",
      { text: "tour dell'azienda con degustazione dell'olio extravergine", path: "experiences/olive-harvest" },
      " è meglio farlo la mattina. La sera ci sono la ",
      { text: "sala cinema", path: "experiences/cinema-room" },
      " e la ",
      { text: "biblioteca di famiglia", path: "experiences/library" },
      ", aperta giorno e notte.",
    ],
    aroundTitle: "Attorno alla masseria",
    aroundText: [
      "Lama di Luna è nel nord della Puglia, a 20 minuti di macchina da Castel del Monte. Il Parco Nazionale dell'Alta Murgia comincia al confine della tenuta, e ci si può andare a piedi oppure con ",
      { text: "cavalli mansueti", path: "experiences/horse-riding" },
      ", prenotando in anticipo nei maneggi qui attorno. Possono venire anche i bambini.",
    ],
    enquireTitle: "Riserva l'intera masseria",
    enquireText: "Per avere la masseria in esclusiva, indicaci le date, quante persone siete e che tipo di incontro hai in mente.",
    enquireButton: "Richiedi la disponibilità",
    linkFromRetreats: "Riserva l'intera masseria",
    linkFromRooms: "Riserva tutte le camere, con l'intera masseria",
  },
  fr: {
    title: "Une masseria près d'Andria, dans les Pouilles, à réserver en entier pour votre groupe",
    intro:
      "Lama di Luna est une masseria au milieu d'une ferme biologique de 210 hectares près d'Andria, en bordure du Parc national de l'Alta Murgia. Notre famille y est depuis 1991. Vous pouvez la réserver dans son intégralité : les onze chambres accueillent jusqu'à 27 personnes, et la cour intérieure, la piscine, la bibliothèque, la salle de cinéma et le réfectoire sont réservés à votre groupe. Nos cuisiniers et notre équipe, de la conciergerie à la réception, sont à votre disposition.",
    whoTitle: "Pour les familles et les groupes d'amis",
    whoText:
      "Vous pouvez réunir grands-parents, parents et enfants, ou venir entre amis, pour un anniversaire ou des retrouvailles. Toutes les chambres donnent sur la cour intérieure.",
    sleepTitle: "Où dormir",
    sleepText: "Les chambres étaient autrefois les logis des colons, avec d'épais murs de pierre, et elles ont toutes une cheminée.",
    rooms: [
      { slug: "coloni", name: "Coloni", sleeps: "Pour 2", size: "25 m²", fact: "Des lits en pin et en bois d'olivier, et une fenêtre sur la cour intérieure" },
      { slug: "murgia", name: "Murgia", sleeps: "Pour 2", size: "35 m²", fact: "Un lit en laiton du XIXe siècle sous un plafond voûté" },
      { slug: "family-suite", name: "Family Suite", sleeps: "Pour 4", size: "54 m²", fact: "Deux chambres communicantes, avec une porte qui donne directement sur la cour" },
      { slug: "masseria", name: "Family Suite Masseria", sleeps: "Pour 4", size: "50 m²", fact: "Deux chambres séparées dans la partie la plus ancienne de la masseria, avec un sauna privé" },
      { slug: "suite-deluxe-masseria", name: "Suite Deluxe Masseria", sleeps: "Pour 3", size: "60 m²", fact: "Une mini piscine dans la chambre, un hammam dans une grotte de pierre et une terrasse panoramique" },
    ],
    sleepNote: "Écrivez-nous qui compose votre groupe, enfants compris, et nous vous proposerons une répartition des chambres.",
    eatTitle: "Manger ensemble",
    eatText: [
      "Le dîner est servi à ",
      { text: "La Véranda", path: "restaurant" },
      ", notre restaurant : sous la voûte de l'ancien réfectoire, ou dehors les soirs d'été. Le menu est unique et change chaque jour, avec ce que nous donne la campagne. Parfois, l'été, nous faisons la pizza tous ensemble, au feu de bois. Sur réservation, nos cuisinières donnent aussi un ",
      { text: "cours de pâtes fraîches", path: "experiences/cooking-class" },
      ", et vous mangez ensuite les orecchiette que vous avez faites.",
    ],
    doTitle: "Que faire sans prendre la voiture",
    doText: [
      "De petits chemins traversent le domaine entre oliveraies, vignes et amanderaies. Vous pouvez ",
      { text: "marcher", path: "experiences/estate-walk" },
      " ou louer un ",
      { text: "vélo", path: "experiences/bicycle-ride" },
      ". L'été, mieux vaut partir tôt le matin ou en fin d'après-midi, et passer les heures les plus chaudes à la ",
      { text: "piscine", path: "experiences/infinity-pool" },
      ", longue de 18 mètres, avec des transats que l'on peut déplacer à l'ombre des oliviers. La ",
      { text: "visite de la ferme avec dégustation d'huile d'olive extra vierge", path: "experiences/olive-harvest" },
      " se fait de préférence le matin. Le soir, il y a la ",
      { text: "salle de cinéma", path: "experiences/cinema-room" },
      " et la ",
      { text: "bibliothèque de famille", path: "experiences/library" },
      ", ouverte jour et nuit.",
    ],
    aroundTitle: "Autour de la masseria",
    aroundText: [
      "Lama di Luna se trouve dans le nord des Pouilles, à 20 minutes en voiture de Castel del Monte. Le Parc national de l'Alta Murgia commence à la limite du domaine. Vous pouvez y aller à pied, ou sur des ",
      { text: "chevaux dociles", path: "experiences/horse-riding" },
      ", en réservant à l'avance dans les centres équestres des environs. Les enfants peuvent venir aussi.",
    ],
    enquireTitle: "Réservez toute la masseria",
    enquireText: "Pour avoir la masseria entière, indiquez-nous vos dates, le nombre de personnes et le type de rencontre que vous imaginez.",
    enquireButton: "Demander les disponibilités",
    linkFromRetreats: "Réservez toute la masseria",
    linkFromRooms: "Réservez toutes les chambres, avec la masseria entière",
  },
  de: {
    title: "Eine Masseria bei Andria in Apulien, die Sie ganz für Ihre Gruppe reservieren können",
    intro:
      "Lama di Luna ist eine Masseria auf einem biologischen Hof von 210 Hektar bei Andria, am Rand des Nationalparks Alta Murgia. Unsere Familie ist seit 1991 hier. Sie können die Masseria komplett reservieren: Die elf Zimmer bieten Platz für bis zu 27 Personen, und der Innenhof, der Pool, die Bibliothek, der Kinoraum und das Refektorium sind nur für Ihre Gruppe da. Unsere Köche und unser Team, vom Concierge bis zur Rezeption, stehen Ihnen zur Verfügung.",
    whoTitle: "Für Familien und Freundesgruppen",
    whoText:
      "Hier können Großeltern, Eltern und Kinder zusammenkommen, oder Sie reisen mit Freunden an, zu einem Geburtstag oder einem Wiedersehen. Alle Zimmer öffnen sich zum Innenhof.",
    sleepTitle: "Wo Sie schlafen",
    sleepText: "Die Zimmer waren früher die Wohnungen der Siedler, mit dicken Steinmauern, und alle haben einen Kamin.",
    rooms: [
      { slug: "coloni", name: "Coloni", sleeps: "Für 2 Personen", size: "25 m²", fact: "Betten aus Pinie und Olivenholz und ein Fenster zum Innenhof" },
      { slug: "murgia", name: "Murgia", sleeps: "Für 2 Personen", size: "35 m²", fact: "Ein Messingbett aus dem 19. Jahrhundert unter einer Gewölbedecke" },
      { slug: "family-suite", name: "Family Suite", sleeps: "Für 4 Personen", size: "54 m²", fact: "Zwei verbundene Zimmer, mit einer Tür direkt zum Innenhof" },
      { slug: "masseria", name: "Family Suite Masseria", sleeps: "Für 4 Personen", size: "50 m²", fact: "Zwei getrennte Schlafzimmer im ältesten Teil der Masseria, mit privater Sauna" },
      { slug: "suite-deluxe-masseria", name: "Suite Deluxe Masseria", sleeps: "Für 3 Personen", size: "60 m²", fact: "Ein Minipool im Zimmer, ein Hammam in einer Steingrotte und eine Panoramaterrasse" },
    ],
    sleepNote: "Schreiben Sie uns, wer zu Ihrer Gruppe gehört, auch die Kinder, und wir schlagen Ihnen vor, wer wo schläft.",
    eatTitle: "Gemeinsam essen",
    eatText: [
      "Zu Abend essen Sie in unserem Restaurant ",
      { text: "Die Veranda", path: "restaurant" },
      ": unter dem Gewölbe des alten Refektoriums oder an warmen Abenden draußen. Das Menü ist fest und wechselt jeden Tag, je nachdem, was uns das Land gibt. Manchmal backen wir im Sommer alle zusammen Pizza im Holzofen. Nach Reservierung geben unsere Köchinnen auch einen ",
      { text: "Kochkurs für frische Pasta", path: "experiences/cooking-class" },
      ", und danach essen Sie die Orecchiette, die Sie gemacht haben.",
    ],
    doTitle: "Was Sie ohne Auto unternehmen können",
    doText: [
      "Kleine Wege führen über das Gut, zwischen Olivenhainen, Weinbergen und Mandelhainen. Sie können ",
      { text: "spazieren gehen", path: "experiences/estate-walk" },
      " oder ein ",
      { text: "Fahrrad", path: "experiences/bicycle-ride" },
      " leihen. Im Sommer ist es besser, früh morgens oder am späten Nachmittag loszugehen und die heißesten Stunden am ",
      { text: "Pool", path: "experiences/infinity-pool" },
      " zu verbringen. Er ist 18 Meter lang und hat Liegen, die Sie in den Schatten der Olivenbäume stellen können. Die ",
      { text: "Führung über den Hof mit Verkostung von nativem Olivenöl extra", path: "experiences/olive-harvest" },
      " machen Sie am besten am Vormittag. Am Abend gibt es den ",
      { text: "Kinoraum", path: "experiences/cinema-room" },
      " und die ",
      { text: "Familienbibliothek", path: "experiences/library" },
      ", die Tag und Nacht geöffnet ist.",
    ],
    aroundTitle: "Rund um die Masseria",
    aroundText: [
      "Lama di Luna liegt im Norden Apuliens, 20 Autominuten von Castel del Monte entfernt. Der Nationalpark Alta Murgia beginnt an der Grenze des Gutes. Sie können ihn zu Fuß entdecken oder auf ",
      { text: "sanften Pferden", path: "experiences/horse-riding" },
      ", wenn Sie im Voraus bei den Reitställen der Umgebung buchen. Auch Kinder können mitkommen.",
    ],
    enquireTitle: "Die ganze Masseria reservieren",
    enquireText: "Wenn Sie die ganze Masseria reservieren möchten, nennen Sie uns Ihre Reisedaten, die Zahl der Personen und die Art des Treffens, das Sie planen.",
    enquireButton: "Verfügbarkeit anfragen",
    linkFromRetreats: "Die ganze Masseria reservieren",
    linkFromRooms: "Alle Zimmer mit der ganzen Masseria reservieren",
  },
}
