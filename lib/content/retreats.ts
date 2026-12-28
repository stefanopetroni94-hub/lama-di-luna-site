import type { Locale } from "@/lib/i18n"
import type { TextPart } from "@/lib/content/whole-masseria"

// The sections of /{lang}/retreats that sit after Agostino's own sentences (lib/content/exclusive.ts).
// Links are TextPart: `path` has no language and no leading slash.
export type RetreatSection = { title: string; text: TextPart[] }

export type RetreatsContent = {
  practice: RetreatSection
  sleep: RetreatSection
  eat: RetreatSection
  between: RetreatSection
  getting: RetreatSection
  before: RetreatSection
  // Texts of the links that lead to this page from the yoga experience page and from /whole-masseria.
  linkFromYoga: string
  linkFromWhole: string
  // Plain descriptions of the five photos of the retreat part.
  alt: { partner: string; prayer: string; circle: string; tree: string; salad: string }
}

export const retreats: Record<Locale, RetreatsContent> = {
  en: {
    practice: {
      title: "Where you practise",
      text: [
        "You can practise in the indoor ",
        { text: "yoga room", path: "experiences/yoga" },
        ", which is from the 1700s and has a heated floor, or on the grass around the infinity pool, which looks out over the plain of monumental olive trees of Andria. We provide mats and all the equipment free of charge. If you do not have a teacher, you can ask for yoga lessons with us: a lesson lasts an hour and a half.",
      ],
    },
    sleep: {
      title: "Where your group sleeps",
      text: [
        "The eleven rooms sleep up to 27 people. They were once the homes of the settlers, they all open onto the inner courtyard and they all have a fireplace. ",
        { text: "Coloni", path: "rooms/coloni" },
        " and ",
        { text: "Murgia", path: "rooms/murgia" },
        " sleep two. The ",
        { text: "Suite Deluxe Masseria", path: "rooms/suite-deluxe-masseria" },
        " sleeps three, with a mini pool in the room and a hammam in a stone cave. The ",
        { text: "Family Suite", path: "rooms/family-suite" },
        " has two connecting rooms and the ",
        { text: "Family Suite Masseria", path: "rooms/masseria" },
        " has two separate bedrooms and a private sauna: each sleeps four. Tell us who is sharing and we will suggest who sleeps where.",
      ],
    },
    eat: {
      title: "What you eat",
      text: [
        "Dinner is at eight, all together, at ",
        { text: "The Veranda", path: "restaurant" },
        ", our restaurant, under the vaulted ceiling of the old refectory or outside on warm nights. The menu is fixed and changes every day, with what our countryside gives us and produce from the farms in the area. We cook vegetarian and vegan food on request. Upon reservation, our cooks give a ",
        { text: "fresh pasta class", path: "experiences/cooking-class" },
        ", and then you eat the orecchiette you have made.",
      ],
    },
    between: {
      title: "Between one practice and the next",
      text: [
        "You can ",
        { text: "walk", path: "experiences/estate-walk" },
        " on the estate or in the Alta Murgia National Park, which begins at our border: in summer it is best early in the morning or at sunset. The ",
        { text: "pool", path: "experiences/infinity-pool" },
        " is 18 metres long and open from 9 am to 7 pm. A massage therapist can come on request, and ",
        { text: "massages", path: "experiences/massages" },
        " should be booked in advance. You can also take the ",
        { text: "farm tour", path: "experiences/olive-harvest" },
        ", which ends with an extra virgin olive oil tasting. The ",
        { text: "library", path: "experiences/library" },
        ", with over 3,000 books, is open day and night. If you come with your company, the library and the refectory are for your group alone.",
      ],
    },
    getting: {
      title: "Getting here",
      text: [
        "The easiest airport is Bari, about 50 minutes away by car. Andria is about 25 minutes away, ",
        { text: "Castel del Monte", path: "castel-del-monte" },
        " is 20 and the sea is about half an hour. A rented car is the easiest way to reach us, and we have charging points for electric cars. If your group prefers not to drive, we can arrange a private transfer from any airport or station: ",
        { text: "write to us", path: "contact" },
        " in advance.",
      ],
    },
    before: {
      title: "Before you write",
      text: [
        "To give you a useful answer we need a few things: your dates or the period you have in mind, how many of you there are, what type of retreat it is and who is sharing a room. Tell us also about any diets, and whether you already have a teacher or are looking for one. If you do not know everything yet, write to us with what you know. We reply within 24 hours with availability and a proposal.",
      ],
    },
    linkFromYoga: "Host a yoga retreat with your group",
    linkFromWhole: "Yoga, wellness and company retreats",
    alt: {
      partner: "Partner yoga in the stone hall of the masseria, at a retreat in Puglia",
      prayer: "A woman kneeling on a yoga mat with her hands joined, under the terracotta vault",
      circle: "A meditation circle on the lawn of the masseria",
      tree: "Two men in tree pose on the lawn at sunset",
      salad: "Red cabbage salad with grilled courgettes, served at the masseria",
    },
  },
  it: {
    practice: {
      title: "Dove si pratica",
      text: [
        "Si può praticare nella ",
        { text: "sala yoga", path: "experiences/yoga" },
        " interna, che è del 1700 e ha il pavimento riscaldato, oppure sul prato attorno alla piscina a sfioro, che si affaccia sulla pianura di olivi monumentali di Andria. Tappetini e tutta l'attrezzatura li mettiamo a disposizione noi, gratuitamente. Se non hai un insegnante, puoi chiedere a noi delle lezioni di yoga: una lezione dura un'ora e mezza.",
      ],
    },
    sleep: {
      title: "Dove dorme il tuo gruppo",
      text: [
        "Le undici camere accolgono fino a 27 persone. Erano le case dei coloni, si affacciano tutte sulla corte interna e hanno tutte il camino. ",
        { text: "Coloni", path: "rooms/coloni" },
        " e ",
        { text: "Murgia", path: "rooms/murgia" },
        " sono per due persone. La ",
        { text: "Suite Deluxe Masseria", path: "rooms/suite-deluxe-masseria" },
        " è per tre, con una mini piscina in camera e un bagno turco in una grotta di pietra. La ",
        { text: "Family Suite", path: "rooms/family-suite" },
        " ha due camere comunicanti e la ",
        { text: "Family Suite Masseria", path: "rooms/masseria" },
        " due camere da letto separate e una sauna privata: tutte e due sono per quattro persone. Scrivici chi divide la camera e ti proponiamo noi chi dorme dove.",
      ],
    },
    eat: {
      title: "Cosa si mangia",
      text: [
        "Si cena tutti insieme alle otto alla ",
        { text: "Veranda", path: "restaurant" },
        ", il nostro ristorante, sotto la volta dell'antico refettorio o all'aperto nelle sere calde. Il menù è fisso e cambia ogni giorno, con quello che dà la nostra campagna e con i prodotti delle aziende agricole della zona. Su richiesta cuciniamo vegetariano e vegano. Su prenotazione le nostre cuoche tengono un ",
        { text: "corso di pasta fresca", path: "experiences/cooking-class" },
        ", e poi si mangiano le orecchiette fatte insieme.",
      ],
    },
    between: {
      title: "Tra una pratica e l'altra",
      text: [
        "Si può ",
        { text: "camminare", path: "experiences/estate-walk" },
        " nella tenuta o nel Parco Nazionale dell'Alta Murgia, che comincia al nostro confine: d'estate è meglio la mattina presto o al tramonto. La ",
        { text: "piscina", path: "experiences/infinity-pool" },
        " è lunga 18 metri ed è aperta dalle 9 alle 19. Su richiesta viene un massaggiatore, e i ",
        { text: "massaggi", path: "experiences/massages" },
        " vanno prenotati in anticipo. Si può fare anche il ",
        { text: "tour dell'azienda", path: "experiences/olive-harvest" },
        ", che finisce con una degustazione di olio extravergine. La ",
        { text: "biblioteca", path: "experiences/library" },
        ", con oltre 3.000 libri, è aperta giorno e notte. Se vieni con la tua azienda, la biblioteca e il refettorio sono solo per voi.",
      ],
    },
    getting: {
      title: "Come si arriva",
      text: [
        "L'aeroporto più comodo è quello di Bari, a circa 50 minuti di macchina. Andria è a circa 25 minuti, ",
        { text: "Castel del Monte", path: "castel-del-monte" },
        " a 20 e il mare a circa mezz'ora. Il modo più facile per arrivare è un'auto a noleggio, e abbiamo anche punti di ricarica per le auto elettriche. Se il gruppo preferisce non guidare, possiamo organizzare un transfer privato da qualsiasi aeroporto o stazione: ",
        { text: "scrivici", path: "contact" },
        " in anticipo.",
      ],
    },
    before: {
      title: "Prima di scriverci",
      text: [
        "Per risponderti bene ci servono poche cose: le date o il periodo, quante persone siete, che tipo di ritiro è e chi divide la camera con chi. Dicci anche se qualcuno segue una dieta e se hai già un insegnante o ne cerchi uno. Se non sai ancora tutto, scrivici quello che sai. Rispondiamo entro 24 ore con la disponibilità e una proposta.",
      ],
    },
    linkFromYoga: "Organizza un ritiro yoga con il tuo gruppo",
    linkFromWhole: "Ritiri di yoga, di benessere e aziendali",
    alt: {
      partner: "Yoga in coppia nella sala di pietra della masseria, durante un ritiro in Puglia",
      prayer: "Una donna in ginocchio su un tappetino, con le mani giunte, sotto la volta di terracotta",
      circle: "Meditazione in cerchio sul prato della masseria",
      tree: "Due uomini nella posizione dell'albero sul prato, al tramonto",
      salad: "Insalata di cavolo rosso con zucchine grigliate, servita in masseria",
    },
  },
  fr: {
    practice: {
      title: "Où pratiquer",
      text: [
        "Vous pouvez pratiquer à l'intérieur, dans la ",
        { text: "salle de yoga", path: "experiences/yoga" },
        " du XVIIIe siècle, au sol chauffant, ou sur l'herbe autour de la piscine à débordement, qui donne sur la plaine d'oliviers monumentaux d'Andria. Nous mettons gratuitement à votre disposition les tapis et tout le matériel. Si vous n'avez pas de professeur, vous pouvez nous demander des cours de yoga : un cours dure une heure et demie.",
      ],
    },
    sleep: {
      title: "Où dort votre groupe",
      text: [
        "Les onze chambres accueillent jusqu'à 27 personnes. C'étaient autrefois les logis des colons ; elles donnent toutes sur la cour intérieure et ont toutes une cheminée. ",
        { text: "Coloni", path: "rooms/coloni" },
        " et ",
        { text: "Murgia", path: "rooms/murgia" },
        " sont pour deux personnes. La ",
        { text: "Suite Deluxe Masseria", path: "rooms/suite-deluxe-masseria" },
        " est pour trois, avec une mini-piscine dans la chambre et un hammam dans une grotte de pierre. La ",
        { text: "Family Suite", path: "rooms/family-suite" },
        " a deux chambres communicantes, et la ",
        { text: "Family Suite Masseria", path: "rooms/masseria" },
        " deux chambres séparées et un sauna privé : chacune est pour quatre personnes. Dites-nous qui partage sa chambre et nous vous proposerons une répartition.",
      ],
    },
    eat: {
      title: "Ce que vous mangez",
      text: [
        "On dîne tous ensemble à vingt heures à ",
        { text: "La Véranda", path: "restaurant" },
        ", notre restaurant, sous la voûte de l'ancien réfectoire ou dehors quand les soirées sont chaudes. Le menu est unique et change chaque jour, avec ce que donne notre campagne et les produits des fermes de la région. Nous cuisinons végétarien et végan sur demande. Sur réservation, nos cuisinières donnent un ",
        { text: "cours de pâtes fraîches", path: "experiences/cooking-class" },
        ", et vous mangez ensuite les orecchiette que vous avez faites.",
      ],
    },
    between: {
      title: "Entre deux séances",
      text: [
        "Vous pouvez ",
        { text: "marcher", path: "experiences/estate-walk" },
        " dans le domaine ou dans le Parc national de l'Alta Murgia, qui commence à la limite de nos terres : l'été, de préférence tôt le matin ou au coucher du soleil. La ",
        { text: "piscine", path: "experiences/infinity-pool" },
        ", longue de 18 mètres, est ouverte de 9 h à 19 h. Un masseur vient sur demande, et les ",
        { text: "massages", path: "experiences/massages" },
        " se réservent à l'avance. Vous pouvez aussi faire la ",
        { text: "visite de la ferme", path: "experiences/olive-harvest" },
        ", qui se termine par une dégustation d'huile d'olive extra vierge. La ",
        { text: "bibliothèque", path: "experiences/library" },
        ", avec plus de 3 000 livres, est ouverte jour et nuit. Si vous venez avec votre entreprise, la bibliothèque et le réfectoire sont réservés à votre groupe.",
      ],
    },
    getting: {
      title: "Comment venir",
      text: [
        "L'aéroport le plus pratique est celui de Bari, à environ 50 minutes en voiture. Andria est à environ 25 minutes, ",
        { text: "Castel del Monte", path: "castel-del-monte" },
        " à 20 et la mer à une demi-heure environ. Une voiture de location est le moyen le plus simple de nous rejoindre, et nous avons des bornes de recharge pour les voitures électriques. Si votre groupe préfère ne pas conduire, nous pouvons organiser un transfert privé depuis n'importe quel aéroport ou gare : ",
        { text: "écrivez-nous", path: "contact" },
        " à l'avance.",
      ],
    },
    before: {
      title: "Avant de nous écrire",
      text: [
        "Pour bien vous répondre, nous avons besoin de quelques informations : vos dates ou la période souhaitée, le nombre de personnes, le type de retraite et qui partage sa chambre avec qui. Indiquez-nous aussi les régimes alimentaires, et si vous avez déjà un professeur ou si vous en cherchez un. Si tout n'est pas encore décidé, écrivez-nous ce que vous savez déjà. Nous répondons sous 24 heures avec nos disponibilités et une proposition.",
      ],
    },
    linkFromYoga: "Organiser une retraite de yoga avec votre groupe",
    linkFromWhole: "Retraites de yoga, de bien-être et d'entreprise",
    alt: {
      partner: "Yoga à deux dans la salle en pierre de la masseria, dans les Pouilles",
      prayer: "Une femme à genoux sur un tapis de yoga, les mains jointes, sous la voûte en terre cuite",
      circle: "Méditation en cercle sur la pelouse de la masseria",
      tree: "Deux hommes dans la posture de l'arbre sur la pelouse, au coucher du soleil",
      salad: "Salade de chou rouge aux courgettes grillées, servie à la masseria",
    },
  },
  de: {
    practice: {
      title: "Wo Sie üben",
      text: [
        "Sie üben drinnen im ",
        { text: "Yogaraum", path: "experiences/yoga" },
        " aus dem 18. Jahrhundert, der eine Fußbodenheizung hat, oder draußen auf dem Rasen rund um den Infinity Pool, mit Blick auf die Ebene der monumentalen Olivenbäume von Andria. Matten und die gesamte Ausrüstung stellen wir kostenlos zur Verfügung. Wenn Sie keine Lehrkraft haben, können Sie bei uns Yogastunden anfragen. Eine Yogastunde dauert eineinhalb Stunden.",
      ],
    },
    sleep: {
      title: "Wo Ihre Gruppe schläft",
      text: [
        "Die elf Zimmer bieten Platz für bis zu 27 Personen. Früher waren sie die Wohnungen der Siedler. Alle öffnen sich zum Innenhof und alle haben einen Kamin. ",
        { text: "Coloni", path: "rooms/coloni" },
        " und ",
        { text: "Murgia", path: "rooms/murgia" },
        " sind für zwei Personen. Die ",
        { text: "Suite Deluxe Masseria", path: "rooms/suite-deluxe-masseria" },
        " ist für drei, mit einem Minipool im Zimmer und einem Hammam in einer Steingrotte. Die ",
        { text: "Family Suite", path: "rooms/family-suite" },
        " hat zwei verbundene Zimmer, die ",
        { text: "Family Suite Masseria", path: "rooms/masseria" },
        " zwei getrennte Schlafzimmer und eine private Sauna. Beide sind für jeweils vier Personen. Schreiben Sie uns, wer sich ein Zimmer teilt, und wir schlagen Ihnen vor, wer wo schläft.",
      ],
    },
    eat: {
      title: "Was Sie essen",
      text: [
        "Um acht Uhr essen alle zusammen in unserem Restaurant ",
        { text: "Die Veranda", path: "restaurant" },
        " zu Abend, unter dem Gewölbe des alten Refektoriums oder an warmen Abenden draußen. Es gibt ein festes Menü, das jeden Tag wechselt, mit dem, was unser Land hergibt, und mit Produkten von Höfen aus der Gegend. Auf Anfrage kochen wir vegetarisch und vegan. Nach Reservierung geben unsere Köchinnen einen ",
        { text: "Kochkurs für frische Pasta", path: "experiences/cooking-class" },
        ", und danach essen Sie die Orecchiette, die Sie gemacht haben.",
      ],
    },
    between: {
      title: "Zwischen den Yogastunden",
      text: [
        "Sie können auf dem Gut ",
        { text: "spazieren gehen", path: "experiences/estate-walk" },
        " oder im Nationalpark Alta Murgia, der an unserer Grenze beginnt. Im Sommer gehen Sie am besten früh morgens oder bei Sonnenuntergang. Der ",
        { text: "Pool", path: "experiences/infinity-pool" },
        " ist 18 Meter lang und von 9 bis 19 Uhr geöffnet. Auf Anfrage kommt ein Masseur, ",
        { text: "Massagen", path: "experiences/massages" },
        " buchen Sie bitte im Voraus. Sie können auch die ",
        { text: "Führung über den Hof", path: "experiences/olive-harvest" },
        " mitmachen, die mit einer Verkostung von nativem Olivenöl extra endet. Die ",
        { text: "Bibliothek", path: "experiences/library" },
        " mit über 3.000 Büchern ist Tag und Nacht geöffnet. Wenn Sie mit Ihrer Firma kommen, sind Bibliothek und Refektorium nur für Ihre Gruppe da.",
      ],
    },
    getting: {
      title: "Anreise",
      text: [
        "Am praktischsten ist der Flughafen Bari, etwa 50 Autominuten entfernt. Nach Andria sind es etwa 25 Minuten, nach ",
        { text: "Castel del Monte", path: "castel-del-monte" },
        " 20 und ans Meer etwa eine halbe Stunde. Mit dem Mietwagen erreichen Sie uns am einfachsten, und für Elektroautos haben wir Ladestationen. Wenn Ihre Gruppe lieber nicht selbst fährt, organisieren wir einen privaten Transfer von jedem Flughafen oder Bahnhof. ",
        { text: "Schreiben Sie uns", path: "contact" },
        " dazu bitte vorab.",
      ],
    },
    before: {
      title: "Bevor Sie uns schreiben",
      text: [
        "Damit wir Ihnen gut antworten können, brauchen wir ein paar Angaben: Ihre Reisedaten oder den gewünschten Zeitraum, die Zahl der Personen, die Art des Retreats und wer sich mit wem ein Zimmer teilt. Schreiben Sie uns auch, ob jemand eine bestimmte Ernährung braucht und ob Sie schon eine Lehrkraft haben oder eine suchen. Wenn noch nicht alles feststeht, schreiben Sie uns einfach, was Sie schon wissen. Wir antworten innerhalb von 24 Stunden mit Verfügbarkeit und einem Vorschlag.",
      ],
    },
    linkFromYoga: "Ein Yoga-Retreat mit Ihrer Gruppe veranstalten",
    linkFromWhole: "Yoga-, Wellness- und Firmenretreats",
    alt: {
      partner: "Partneryoga im steinernen Saal der Masseria in Apulien",
      prayer: "Eine Frau kniet mit gefalteten Händen auf einer Yogamatte unter dem Terrakottagewölbe",
      circle: "Meditation im Kreis auf dem Rasen der Masseria",
      tree: "Zwei Männer in der Baumhaltung auf dem Rasen bei Sonnenuntergang",
      salad: "Rotkohlsalat mit gegrillten Zucchini, serviert in der Masseria",
    },
  },
}
