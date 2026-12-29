import type { Locale } from "@/lib/i18n"

// A piece of a paragraph: plain text, or text with a link. `path` has no language and no leading slash,
// e.g. "experiences/estate-walk", so the page builds /{lang}/{path}.
export type TextPart = string | { text: string; path: string }
type Paragraph = TextPart[]

export type StayContent = {
  title: string // h1
  intro: string
  roomsTitle: string
  roomsText: string // the list of rooms comes from lib/content/whole-masseria.ts, so each room has one wording
  dayTitle: string
  dayText: Paragraph[]
  eatTitle: string
  eatText: Paragraph[]
  whereTitle: string
  whereText: Paragraph[]
  familyTitle: string
  familyText: Paragraph[]
  knowTitle: string
  knowText: Paragraph[] // practical facts, sources in the client Profile, Site facts
  bookTitle: string
  bookText: string
  bookCta: string
  contactText: Paragraph
  // Texts of the links that lead to this page from the other pages.
  linkFromRooms: string
  linkFromFooter: string
}

export const stay: Record<Locale, StayContent> = {
  en: {
    title: "An organic farm stay in Puglia with a pool, near Andria",
    intro:
      "Lama di Luna is an agriturismo, a farm stay, on an organic farm near Andria in northern Puglia, bordering the Alta Murgia National Park. You sleep in the masseria, the old farmhouse, in one of eleven rooms that open onto the inner courtyard, and the pool looks over the olive trees. Our family has been here since 1991.",
    roomsTitle: "Rooms and suites in the masseria",
    roomsText:
      "The rooms were once the homes of settlers, with thick stone walls. All of them have a fireplace. Coloni and Murgia are for couples, the Family Suites are for parents travelling with children, and the Suite Deluxe Masseria has room for three.",
    dayTitle: "A day at the masseria",
    dayText: [
      [
        "The morning is the best time for the ",
        { text: "farm tour", path: "experiences/olive-harvest" },
        ", which lasts 1 hour 15 minutes and ends with an extra virgin olive oil tasting on the veranda. Small roads run through the estate among olive groves, vineyards and almond groves, and you can ",
        { text: "walk", path: "experiences/estate-walk" },
        " or rent a ",
        { text: "bicycle", path: "experiences/bicycle-ride" },
        ". They are pedal bicycles: please ask for one a few hours in advance. In summer, go early in the morning or in the late afternoon.",
      ],
      [
        "Spend the hottest hours at the ",
        { text: "pool", path: "experiences/infinity-pool" },
        ". It is 18 metres long, with salt water, open from 9 am to 7 pm and reserved for guests who sleep here. A massage therapist can come to the masseria on request, for a ",
        { text: "massage", path: "experiences/massages" },
        " that is either relaxing or energising: please book in advance. The ",
        { text: "library", path: "experiences/library" },
        " is open 24 hours a day, with over 3,000 books in Latin, German, French, English and Italian.",
      ],
    ],
    eatTitle: "Eating at the masseria",
    eatText: [
      [
        "Dinner is at ",
        { text: "The Veranda", path: "restaurant" },
        ", our farm to table restaurant: under the vaulted ceiling of the old refectory, or outside on warm nights. The menu is fixed and changes every day, built on what the estate and the local producers give us. We sit down together at eight o'clock. The restaurant is reserved for guests who stay with us, and we ask you to reserve by the afternoon. Vegetarian and vegan dishes are available on request.",
      ],
      [
        "Breakfast is served from 8:30 to 10:00 beneath the vaulted ceiling of the old refectory: homemade almond pastries, fresh ricotta from a neighbouring farm, jams made from the estate's own fruit, eggs from the courtyard hens, and our extra virgin olive oil on warm bread and tomatoes.",
      ],
    ],
    whereTitle: "Where the masseria is",
    whereText: [
      [
        "Lama di Luna is out in the countryside, in the municipality of Andria, and the Alta Murgia National Park begins at the border of the estate. By car, ",
        { text: "Castel del Monte", path: "castel-del-monte" },
        " is 20 minutes away, Andria 25, Trani 35 and Bari airport about 50. The sea is about half an hour away. The address is Contrada Lama di Luna, 76123 Andria (BT).",
      ],
    ],
    familyTitle: "With children or friends",
    familyText: [
      [
        "The ",
        { text: "Family Suite", path: "rooms/family-suite" },
        " has two connecting rooms and a door that opens straight onto the courtyard, so that the children can enjoy it. The ",
        { text: "Family Suite Masseria", path: "rooms/masseria" },
        " has two separate bedrooms. Both sleep four.",
      ],
      [
        "If you are a large family or a group of friends and you want the whole place, you can ",
        { text: "reserve the whole masseria", path: "whole-masseria" },
        ": the eleven rooms sleep up to 27 people.",
      ],
    ],
    knowTitle: "Good to know",
    knowText: [
      ["You can arrive between 4 pm and 8 pm, and on the day you leave the room is yours until 11 in the morning. The shortest stay is two nights, and breakfast is included."],
      ["Children of any age are welcome, and a cot is free: ask us for it when you book. Dogs can come too, just tell us before you arrive. You park for free here at the masseria, and you can charge an electric car."],
    ],
    bookTitle: "Book your stay",
    bookText: "Choose your dates and the number of guests to see which rooms are available.",
    bookCta: "Book",
    contactText: ["Do you have a question first? ", { text: "Write or call us", path: "contact" }, "."],
    linkFromRooms: "Staying a few nights: the farm stay",
    linkFromFooter: "Farm stay",
  },
  it: {
    title: "Un agriturismo biologico in Puglia con piscina, vicino ad Andria",
    intro:
      "Lama di Luna è un agriturismo in un'azienda agricola biologica vicino ad Andria, nel nord della Puglia, al confine con il Parco Nazionale dell'Alta Murgia. Si dorme nella masseria, l'antica casa colonica, in una delle undici camere che si affacciano sulla corte interna, e la piscina guarda gli ulivi. La nostra famiglia è qui dal 1991.",
    roomsTitle: "Camere e suite in masseria",
    roomsText:
      "Le camere erano un tempo le case dei coloni, con spessi muri di pietra, e tutte hanno il camino. Coloni e Murgia sono per le coppie, le Family Suite per i genitori che viaggiano con i bambini, e la Suite Deluxe Masseria ha posto per tre.",
    dayTitle: "Una giornata in masseria",
    dayText: [
      [
        "La mattina è il momento migliore per il ",
        { text: "tour dell'azienda", path: "experiences/olive-harvest" },
        ", che dura 1 ora e 15 minuti e finisce con una degustazione di olio extravergine d'oliva sulla veranda. Nella tenuta ci sono stradine che vanno tra uliveti, vigneti e mandorleti: puoi ",
        { text: "camminare", path: "experiences/estate-walk" },
        " o noleggiare una ",
        { text: "bicicletta", path: "experiences/bicycle-ride" },
        ". Sono biciclette a pedali: chiedila qualche ora prima. D'estate vai la mattina presto o nel tardo pomeriggio.",
      ],
      [
        "Le ore più calde le passi in ",
        { text: "piscina", path: "experiences/infinity-pool" },
        ". È lunga 18 metri, con acqua salata, aperta dalle 9 alle 19 e riservata a chi dorme qui. Su richiesta una massaggiatrice o un massaggiatore viene in masseria per un ",
        { text: "massaggio", path: "experiences/massages" },
        " rilassante o energizzante: da prenotare con anticipo. La ",
        { text: "biblioteca", path: "experiences/library" },
        " è aperta 24 ore su 24, con oltre 3.000 libri in latino, tedesco, francese, inglese e italiano.",
      ],
    ],
    eatTitle: "Mangiare in masseria",
    eatText: [
      [
        "Si cena alla ",
        { text: "Veranda", path: "restaurant" },
        ", il nostro ristorante farm to table: sotto la volta dell'antico refettorio, o all'aperto nelle sere calde. Il menù è fisso e cambia ogni giorno, costruito su quello che ci danno la tenuta e i produttori della zona. Ci si siede a tavola insieme alle otto. Il ristorante è riservato a chi dorme da noi, e ti chiediamo di prenotare entro il pomeriggio. Su richiesta ci sono piatti vegetariani e vegani.",
      ],
      [
        "La colazione è dalle 8:30 alle 10:00 sotto la volta dell'antico refettorio: dolci alle mandorle fatti in casa, ricotta fresca di una fattoria vicina, marmellate con la frutta della tenuta, uova delle galline del cortile e il nostro olio extravergine d'oliva sul pane caldo e sui pomodori.",
      ],
    ],
    whereTitle: "Dove si trova la masseria",
    whereText: [
      [
        "Lama di Luna è in campagna, nel comune di Andria, e il Parco Nazionale dell'Alta Murgia comincia al confine della tenuta. In macchina ",
        { text: "Castel del Monte", path: "castel-del-monte" },
        " è a 20 minuti, Andria a 25, Trani a 35 e l'aeroporto di Bari a circa 50. Il mare è a mezz'ora circa. L'indirizzo è Contrada Lama di Luna, 76123 Andria (BT).",
      ],
    ],
    familyTitle: "Con i bambini o con gli amici",
    familyText: [
      [
        "La ",
        { text: "Family Suite", path: "rooms/family-suite" },
        " ha due camere comunicanti e una porta che si apre direttamente sulla corte, così i bambini possono godersela. La ",
        { text: "Family Suite Masseria", path: "rooms/masseria" },
        " ha due camere da letto separate. Entrambe sono per quattro persone.",
      ],
      [
        "Se siete una famiglia numerosa o un gruppo di amici e volete tutto il posto per voi, potete ",
        { text: "riservare l'intera masseria", path: "whole-masseria" },
        ": le undici camere accolgono fino a 27 persone.",
      ],
    ],
    knowTitle: "Buono a sapersi",
    knowText: [
      ["Si arriva tra le 16 e le 20, e il giorno della partenza la camera va lasciata prima delle 11. Il soggiorno minimo è di due notti e la colazione è inclusa."],
      ["I bambini sono benvenuti a ogni età e la culla è gratuita: chiedicela quando prenoti. Possono venire anche i cani, basta dircelo prima dell'arrivo. Il parcheggio in masseria è gratuito e puoi ricaricare l'auto elettrica."],
    ],
    bookTitle: "Prenota il tuo soggiorno",
    bookText: "Scegli le date e il numero di ospiti per vedere quali camere sono disponibili.",
    bookCta: "Prenota",
    contactText: ["Hai una domanda prima di prenotare? ", { text: "Scrivici o chiamaci", path: "contact" }, "."],
    linkFromRooms: "Resti qualche notte: l'agriturismo",
    linkFromFooter: "Agriturismo",
  },
  fr: {
    title: "Un agritourisme biologique dans les Pouilles, avec piscine, près d'Andria",
    intro:
      "Lama di Luna est un agritourisme, une ferme qui accueille des hôtes, au milieu d'une exploitation biologique près d'Andria, dans le nord des Pouilles, en bordure du Parc national de l'Alta Murgia. Vous dormez dans la masseria, l'ancienne ferme, dans l'une des onze chambres qui donnent sur la cour intérieure, et la piscine regarde les oliviers. Notre famille est ici depuis 1991.",
    roomsTitle: "Chambres et suites dans la masseria",
    roomsText:
      "Les chambres étaient autrefois les logis des colons, avec d'épais murs de pierre, et elles ont toutes une cheminée. Coloni et Murgia sont pour les couples, les Family Suites pour les parents qui voyagent avec des enfants, et la Suite Deluxe Masseria accueille trois personnes.",
    dayTitle: "Une journée à la masseria",
    dayText: [
      [
        "Le matin est le meilleur moment pour la ",
        { text: "visite de la ferme", path: "experiences/olive-harvest" },
        ", qui dure 1 h 15 et se termine par une dégustation d'huile d'olive extra vierge sur la véranda. De petits chemins traversent le domaine entre oliveraies, vignes et amanderaies, et vous pouvez ",
        { text: "marcher", path: "experiences/estate-walk" },
        " ou louer un ",
        { text: "vélo", path: "experiences/bicycle-ride" },
        ". Ce sont des vélos à pédales : demandez le vôtre quelques heures à l'avance. L'été, partez tôt le matin ou en fin d'après-midi.",
      ],
      [
        "Les heures les plus chaudes, passez-les à la ",
        { text: "piscine", path: "experiences/infinity-pool" },
        ". Elle mesure 18 mètres de long, à l'eau salée, et elle est ouverte de 9 h à 19 h, réservée aux hôtes qui dorment ici. Sur demande, un masseur ou une masseuse peut venir à la masseria pour un ",
        { text: "massage", path: "experiences/massages" },
        " relaxant ou énergisant : à réserver à l'avance. La ",
        { text: "bibliothèque", path: "experiences/library" },
        " est ouverte 24 heures sur 24, avec plus de 3 000 livres en latin, allemand, français, anglais et italien.",
      ],
    ],
    eatTitle: "Manger à la masseria",
    eatText: [
      [
        "Le dîner est servi à ",
        { text: "La Véranda", path: "restaurant" },
        ", notre restaurant de la ferme à la table : sous la voûte de l'ancien réfectoire, ou dehors quand les soirées sont chaudes. Le menu est unique et change chaque jour, construit sur ce que nous donnent le domaine et les producteurs de la région. On se met à table ensemble à vingt heures. Le restaurant est réservé aux hôtes qui logent chez nous, et nous vous demandons de réserver dans l'après-midi. Des plats végétariens et végétaliens sont possibles sur demande.",
      ],
      [
        "Le petit déjeuner est servi de 8 h 30 à 10 h sous la voûte de l'ancien réfectoire : pâtisseries aux amandes faites maison, ricotta fraîche d'une ferme voisine, confitures des fruits du domaine, œufs des poules de la cour et notre huile d'olive extra vierge sur du pain chaud et des tomates.",
      ],
    ],
    whereTitle: "Où se trouve la masseria",
    whereText: [
      [
        "Lama di Luna est en pleine campagne, dans la commune d'Andria, et le Parc national de l'Alta Murgia commence à la limite du domaine. En voiture, ",
        { text: "Castel del Monte", path: "castel-del-monte" },
        " est à 20 minutes, Andria à 25, Trani à 35 et l'aéroport de Bari à environ 50. La mer est à une demi-heure environ. L'adresse est Contrada Lama di Luna, 76123 Andria (BT).",
      ],
    ],
    familyTitle: "Avec des enfants ou des amis",
    familyText: [
      [
        "La ",
        { text: "Family Suite", path: "rooms/family-suite" },
        " a deux chambres communicantes et une porte qui s'ouvre directement sur la cour, pour que les enfants en profitent. La ",
        { text: "Family Suite Masseria", path: "rooms/masseria" },
        " a deux chambres séparées. Toutes deux accueillent quatre personnes.",
      ],
      [
        "Si vous êtes une grande famille ou un groupe d'amis et que vous voulez tout le lieu pour vous, vous pouvez ",
        { text: "réserver toute la masseria", path: "whole-masseria" },
        " : les onze chambres accueillent jusqu'à 27 personnes.",
      ],
    ],
    knowTitle: "Bon à savoir",
    knowText: [
      ["Vous pouvez arriver entre 16 h et 20 h, et le jour du départ la chambre se libère avant 11 h. Le séjour est de deux nuits au minimum et le petit déjeuner est inclus."],
      ["Les enfants de tout âge sont les bienvenus et le lit bébé est gratuit : demandez-le au moment de réserver. Les chiens peuvent venir aussi, dites-le-nous avant votre arrivée. Le parking à la masseria est gratuit, et vous pouvez recharger une voiture électrique."],
    ],
    bookTitle: "Réservez votre séjour",
    bookText: "Choisissez vos dates et le nombre de personnes pour voir quelles chambres sont disponibles.",
    bookCta: "Réserver",
    contactText: ["Une question avant de réserver ? ", { text: "Écrivez-nous ou appelez-nous", path: "contact" }, "."],
    linkFromRooms: "Quelques nuits chez nous : l'agritourisme",
    linkFromFooter: "Agritourisme",
  },
  de: {
    title: "Ein Bio Agriturismo in Apulien mit Pool, bei Andria",
    intro:
      "Lama di Luna ist ein Agriturismo, ein Urlaub auf dem Bauernhof, auf einem Biohof bei Andria im Norden Apuliens, am Rand des Nationalparks Alta Murgia. Sie schlafen in der Masseria, dem alten Gutshaus, in einem von elf Zimmern, die sich zum Innenhof öffnen, und der Pool blickt über die Olivenbäume. Unsere Familie ist seit 1991 hier.",
    roomsTitle: "Zimmer und Suiten in der Masseria",
    roomsText:
      "Die Zimmer waren früher die Wohnungen der Siedler, mit dicken Steinmauern, und alle haben einen Kamin. Coloni und Murgia sind für Paare, die Family Suites für Eltern, die mit Kindern reisen, und die Suite Deluxe Masseria bietet Platz für drei.",
    dayTitle: "Ein Tag in der Masseria",
    dayText: [
      [
        "Am besten ist der Vormittag für die ",
        { text: "Führung über den Hof", path: "experiences/olive-harvest" },
        ", die 1 Stunde 15 Minuten dauert und mit einer Verkostung von nativem Olivenöl extra auf der Veranda endet. Kleine Wege führen über das Gut, zwischen Olivenhainen, Weinbergen und Mandelhainen. Sie können ",
        { text: "spazieren gehen", path: "experiences/estate-walk" },
        " oder ein ",
        { text: "Fahrrad", path: "experiences/bicycle-ride" },
        " leihen. Es sind Fahrräder ohne Motor: Bitte fragen Sie einige Stunden vorher danach. Im Sommer gehen Sie am besten früh am Morgen oder am späten Nachmittag los.",
      ],
      [
        "Die heißesten Stunden verbringen Sie am ",
        { text: "Pool", path: "experiences/infinity-pool" },
        ". Er ist 18 Meter lang, mit Salzwasser, von 9 bis 19 Uhr geöffnet und nur für Gäste, die hier übernachten. Auf Anfrage kommt ein Masseur oder eine Masseurin in die Masseria, für eine ",
        { text: "Massage", path: "experiences/massages" },
        ", entspannend oder belebend: Bitte im Voraus buchen. Die ",
        { text: "Bibliothek", path: "experiences/library" },
        " ist rund um die Uhr geöffnet, mit über 3.000 Büchern auf Latein, Deutsch, Französisch, Englisch und Italienisch.",
      ],
    ],
    eatTitle: "Essen in der Masseria",
    eatText: [
      [
        "Zu Abend essen Sie in unserem Restaurant ",
        { text: "Die Veranda", path: "restaurant" },
        ": unter dem Gewölbe des alten Refektoriums oder an warmen Abenden draußen. Das Menü ist fest und wechselt jeden Tag, aufgebaut auf dem, was uns das Gut und die Erzeuger der Region geben. Wir setzen uns um acht Uhr gemeinsam zu Tisch. Das Restaurant ist den Gästen vorbehalten, die bei uns wohnen, und wir bitten Sie, bis zum Nachmittag zu reservieren. Vegetarische und vegane Gerichte gibt es auf Anfrage.",
      ],
      [
        "Das Frühstück gibt es von 8:30 bis 10:00 Uhr unter dem Gewölbe des alten Refektoriums: hausgemachtes Mandelgebäck, frischer Ricotta von einem Nachbarhof, Marmeladen aus dem Obst des Gutes, Eier von den Hühnern des Hofes und unser natives Olivenöl extra auf warmem Brot und Tomaten.",
      ],
    ],
    whereTitle: "Wo die Masseria liegt",
    whereText: [
      [
        "Lama di Luna liegt auf dem Land, in der Gemeinde Andria, und der Nationalpark Alta Murgia beginnt an der Grenze des Gutes. Mit dem Auto sind es zum ",
        { text: "Castel del Monte", path: "castel-del-monte" },
        " 20 Minuten, nach Andria 25, nach Trani 35 und zum Flughafen Bari etwa 50. Das Meer ist etwa eine halbe Stunde entfernt. Die Adresse lautet Contrada Lama di Luna, 76123 Andria (BT).",
      ],
    ],
    familyTitle: "Mit Kindern oder Freunden",
    familyText: [
      [
        "Die ",
        { text: "Family Suite", path: "rooms/family-suite" },
        " hat zwei verbundene Zimmer und eine Tür, die direkt zum Innenhof führt, damit die Kinder ihn nutzen können. Die ",
        { text: "Family Suite Masseria", path: "rooms/masseria" },
        " hat zwei getrennte Schlafzimmer. Beide bieten Platz für vier Personen.",
      ],
      [
        "Wenn Sie eine große Familie oder eine Freundesgruppe sind und alles für sich haben möchten, können Sie ",
        { text: "die ganze Masseria reservieren", path: "whole-masseria" },
        ": Die elf Zimmer bieten Platz für bis zu 27 Personen.",
      ],
    ],
    knowTitle: "Gut zu wissen",
    knowText: [
      ["Sie können zwischen 16 und 20 Uhr anreisen, am Abreisetag geben Sie das Zimmer bitte vor 11 Uhr frei. Der Mindestaufenthalt beträgt zwei Nächte, das Frühstück ist inbegriffen."],
      ["Kinder jeden Alters sind willkommen, und ein Babybett ist kostenlos: Fragen Sie bei der Buchung danach. Auch Hunde dürfen mitkommen, sagen Sie uns nur vor der Anreise Bescheid. Sie parken kostenlos an der Masseria und können Ihr Elektroauto laden."],
    ],
    bookTitle: "Buchen Sie Ihren Aufenthalt",
    bookText: "Wählen Sie Reisedaten und Gästezahl, um zu sehen, welche Zimmer frei sind.",
    bookCta: "Buchen",
    contactText: ["Haben Sie vorab eine Frage? ", { text: "Schreiben Sie uns oder rufen Sie an", path: "contact" }, "."],
    linkFromRooms: "Einige Nächte bleiben: der Agriturismo",
    linkFromFooter: "Agriturismo",
  },
}
