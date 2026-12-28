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
        "You can practise indoors, in the ",
        { text: "yoga room", path: "experiences/yoga" },
        " from the 1700s with a heated floor, or outdoors, on the grass around the infinity pool, looking out over the plain of monumental olive trees of Andria. We provide mats and all the equipment free of charge. If you do not have a teacher, you can ask for yoga lessons with us: a lesson lasts an hour and a half.",
      ],
    },
    sleep: {
      title: "Where your group sleeps",
      text: [
        "The eleven rooms sleep up to 27 people. They were once the homes of the settlers, they all open onto the inner courtyard and they all have a fireplace. There are five types. The ",
        { text: "Coloni", path: "rooms/coloni" },
        " and ",
        { text: "Murgia", path: "rooms/murgia" },
        " rooms sleep two. The ",
        { text: "Suite Deluxe Masseria", path: "rooms/suite-deluxe-masseria" },
        " sleeps three, with a mini pool in the room and a hammam in a stone cave. The ",
        { text: "Family Suite", path: "rooms/family-suite" },
        ", with two connecting rooms, and the ",
        { text: "Family Suite Masseria", path: "rooms/masseria" },
        ", with two separate bedrooms and a private sauna, sleep four each, with one shared bathroom.",
      ],
    },
    eat: {
      title: "What you eat",
      text: [
        "Dinner is at eight, all together, at ",
        { text: "The Veranda", path: "restaurant" },
        ": under the vaulted ceiling of the old refectory, or outside on warm nights. The menu is fixed and changes every day, depending on what our farm and the other farms in the area have to give. We cook vegetarian and vegan food on request. Upon reservation, your group can take a ",
        { text: "fresh pasta class", path: "experiences/cooking-class" },
        " with our cooks: you make orecchiette and then eat them together.",
      ],
    },
    between: {
      title: "Between one practice and the next",
      text: [
        "You can ",
        { text: "walk", path: "experiences/estate-walk" },
        " on the estate or in the Alta Murgia National Park, which begins at our border. In summer the best time to walk is early in the morning or at sunset. The ",
        { text: "pool", path: "experiences/infinity-pool" },
        " is 18 metres long and open from 9 am to 7 pm. A massage therapist can come on request for relaxing or energising ",
        { text: "massages", path: "experiences/massages" },
        ", to be booked in advance. You can also take the ",
        { text: "farm tour", path: "experiences/olive-harvest" },
        ", which ends with an extra virgin olive oil tasting. The ",
        { text: "library", path: "experiences/library" },
        ", with over 3,000 books, is open day and night. If you reserve the whole masseria for your company, the library and the refectory are for your group alone.",
      ],
    },
    getting: {
      title: "Getting here",
      text: [
        "Bari airport is about 50 minutes away by car, Andria about 25, ",
        { text: "Castel del Monte", path: "castel-del-monte" },
        " 20 and the sea about half an hour. On request, we can arrange a private transfer for your group from any airport or station: ask us in advance. If you prefer to drive, a rented car is the easiest way to reach us, and we have charging points for electric cars.",
      ],
    },
    before: {
      title: "Before you write",
      text: [
        "Tell us your dates or the period you have in mind, how many of you there are and what type of retreat it is. Tell us also who is sharing a room, so we can suggest who sleeps where, any diets, and whether you have a teacher or are looking for one. If you do not know everything yet, write to us with what you know. Within 24 hours we tell you what is free and make you a proposal.",
      ],
    },
    linkFromYoga: "Host a yoga retreat with your group",
    linkFromWhole: "Yoga, wellness and company retreats",
    alt: {
      partner: "Partner yoga in the stone hall of the masseria, in Puglia",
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
        " interna, che è del Settecento e ha il pavimento riscaldato, oppure sul prato attorno alla piscina a sfioro, che si affaccia sulla pianura di olivi monumentali di Andria. I tappetini e tutta l'attrezzatura li mettiamo a disposizione noi, gratuitamente. Se non hai un insegnante, puoi chiedere a noi le lezioni di yoga: ognuna dura un'ora e mezza.",
      ],
    },
    sleep: {
      title: "Dove dorme il tuo gruppo",
      text: [
        "Le undici camere accolgono fino a 27 persone. Erano le case dei coloni, si affacciano tutte sulla corte interna e hanno tutte il camino. Ci sono cinque tipi. ",
        { text: "Coloni", path: "rooms/coloni" },
        " e ",
        { text: "Murgia", path: "rooms/murgia" },
        " sono per due persone. La ",
        { text: "Suite Deluxe Masseria", path: "rooms/suite-deluxe-masseria" },
        " è per tre, con una mini piscina in camera e un bagno turco in una grotta di pietra. La ",
        { text: "Family Suite", path: "rooms/family-suite" },
        ", con due camere comunicanti, e la ",
        { text: "Family Suite Masseria", path: "rooms/masseria" },
        ", con due camere da letto separate e una sauna privata, sono per quattro persone ciascuna, con un bagno in comune.",
      ],
    },
    eat: {
      title: "Cosa si mangia",
      text: [
        "Si cena tutti insieme alle otto alla ",
        { text: "Veranda", path: "restaurant" },
        ": sotto la volta dell'antico refettorio, o all'aperto nelle sere calde. Il menù è fisso e cambia ogni giorno, in base a quello che danno la nostra azienda e le altre aziende agricole della zona. Su richiesta cuciniamo vegetariano e vegano. Su prenotazione le nostre cuoche tengono un ",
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
        " è lunga 18 metri ed è aperta dalle 9 alle 19. Su richiesta può venire un massaggiatore, e i ",
        { text: "massaggi", path: "experiences/massages" },
        " vanno prenotati in anticipo. Si può fare anche il ",
        { text: "tour dell'azienda", path: "experiences/olive-harvest" },
        ", che finisce con una degustazione di olio extravergine. La ",
        { text: "biblioteca", path: "experiences/library" },
        ", con oltre 3.000 libri, è aperta giorno e notte. Se riservi l'intera masseria per la tua azienda, la biblioteca e il refettorio sono solo per voi.",
      ],
    },
    getting: {
      title: "Come si arriva",
      text: [
        "L'aeroporto di Bari è a circa 50 minuti di macchina, Andria a circa 25, ",
        { text: "Castel del Monte", path: "castel-del-monte" },
        " a 20 e il mare a circa mezz'ora. Su richiesta possiamo organizzare un transfer privato per il tuo gruppo da qualsiasi aeroporto o stazione: chiedicelo in anticipo. Se preferisci guidare, il modo più facile per arrivare è un'auto a noleggio, e abbiamo punti di ricarica per le auto elettriche.",
      ],
    },
    before: {
      title: "Prima di scriverci",
      text: [
        "Dicci le date o il periodo che hai in mente, quante persone siete e che tipo di ritiro è. Dicci anche chi divide la camera con chi, così ti proponiamo chi dorme dove, se qualcuno ha esigenze alimentari particolari e se hai già un insegnante o ne cerchi uno. Se non sai ancora tutto, scrivici quello che sai. Entro 24 ore ti diciamo cosa è libero e ti facciamo una proposta.",
      ],
    },
    linkFromYoga: "Organizza un ritiro yoga con il tuo gruppo",
    linkFromWhole: "Ritiri di yoga, di benessere e aziendali",
    alt: {
      partner: "Yoga in coppia nella sala di pietra della masseria, in Puglia",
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
        "Les onze chambres accueillent jusqu'à 27 personnes. Autrefois logis des colons, elles donnent toutes sur la cour intérieure et ont toutes une cheminée. Il y a cinq types. ",
        { text: "Coloni", path: "rooms/coloni" },
        " et ",
        { text: "Murgia", path: "rooms/murgia" },
        " sont pour deux personnes. La ",
        { text: "Suite Deluxe Masseria", path: "rooms/suite-deluxe-masseria" },
        " est pour trois, avec une mini-piscine dans la chambre et un hammam dans une grotte de pierre. La ",
        { text: "Family Suite", path: "rooms/family-suite" },
        ", avec deux chambres communicantes, et la ",
        { text: "Family Suite Masseria", path: "rooms/masseria" },
        ", avec deux chambres séparées et un sauna privé, sont pour quatre personnes chacune, avec une salle de bain commune.",
      ],
    },
    eat: {
      title: "Ce que vous mangez",
      text: [
        "À vingt heures, on dîne tous ensemble à ",
        { text: "La Véranda", path: "restaurant" },
        " : sous la voûte de l'ancien réfectoire, ou dehors quand les soirées sont chaudes. Le menu est unique et change chaque jour, selon ce que donnent notre ferme et les autres fermes de la région. Nous cuisinons végétarien et végan sur demande. Sur réservation, nos cuisinières donnent un ",
        { text: "cours de pâtes fraîches", path: "experiences/cooking-class" },
        ", et vous mangez ensuite les orecchiette que vous avez faites.",
      ],
    },
    between: {
      title: "Entre deux séances",
      text: [
        "Vous pouvez ",
        { text: "marcher", path: "experiences/estate-walk" },
        " dans le domaine ou dans le Parc national de l'Alta Murgia, qui commence à la limite de nos terres : l'été, mieux vaut y aller tôt le matin ou au coucher du soleil. La ",
        { text: "piscine", path: "experiences/infinity-pool" },
        ", longue de 18 mètres, est ouverte de 9 h à 19 h. Un masseur peut venir sur demande, et les ",
        { text: "massages", path: "experiences/massages" },
        " se réservent à l'avance. Vous pouvez aussi faire la ",
        { text: "visite de la ferme", path: "experiences/olive-harvest" },
        ", qui se termine par une dégustation d'huile d'olive extra vierge. La ",
        { text: "bibliothèque", path: "experiences/library" },
        ", avec plus de 3 000 livres, est ouverte jour et nuit. Si vous réservez toute la masseria pour votre entreprise, la bibliothèque et le réfectoire sont réservés à votre groupe.",
      ],
    },
    getting: {
      title: "Comment venir",
      text: [
        "L'aéroport de Bari est à environ 50 minutes en voiture, Andria à environ 25, ",
        { text: "Castel del Monte", path: "castel-del-monte" },
        " à 20 et la mer à une demi-heure environ. Sur demande, nous pouvons organiser un transfert privé pour votre groupe depuis tous les aéroports et toutes les gares : demandez-le-nous à l'avance. Si vous préférez conduire, une voiture de location est le moyen le plus simple de nous rejoindre, et nous avons des bornes de recharge pour les voitures électriques.",
      ],
    },
    before: {
      title: "Avant de nous écrire",
      text: [
        "Indiquez-nous vos dates ou la période souhaitée, le nombre de personnes et le type de retraite. Dites-nous aussi qui partage une chambre avec qui, pour que nous vous proposions une répartition des chambres, les éventuels régimes alimentaires, et si vous avez déjà un professeur ou si vous en cherchez un. Si tout n'est pas encore décidé, écrivez-nous ce que vous savez déjà. Sous 24 heures, nous vous disons ce qui est libre et nous vous faisons une proposition.",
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
        " aus dem 18. Jahrhundert mit Fußbodenheizung oder draußen auf dem Rasen rund um den Infinity Pool, mit Blick auf die Ebene von Andria und ihre monumentalen Olivenbäume. Matten und die gesamte Ausrüstung stellen wir kostenlos zur Verfügung. Wenn Sie keine Yogalehrerin und keinen Yogalehrer haben, können Sie bei uns Yogaunterricht anfragen. Eine Einheit dauert eineinhalb Stunden.",
      ],
    },
    sleep: {
      title: "Wo Ihre Gruppe schläft",
      text: [
        "Die elf Zimmer bieten Platz für bis zu 27 Personen. Früher waren sie die Wohnungen der Siedler. Alle liegen am Innenhof und haben einen Kamin. Es gibt fünf Typen. ",
        { text: "Coloni", path: "rooms/coloni" },
        " und ",
        { text: "Murgia", path: "rooms/murgia" },
        " sind für zwei Personen. Die ",
        { text: "Suite Deluxe Masseria", path: "rooms/suite-deluxe-masseria" },
        " ist für drei, mit einem Minipool im Zimmer und einem Hammam in einer Steingrotte. Die ",
        { text: "Family Suite", path: "rooms/family-suite" },
        " hat zwei miteinander verbundene Zimmer, die ",
        { text: "Family Suite Masseria", path: "rooms/masseria" },
        " zwei getrennte Schlafzimmer und eine private Sauna. Beide bieten Platz für je vier Personen und haben ein gemeinsames Bad.",
      ],
    },
    eat: {
      title: "Was Sie essen",
      text: [
        "Um acht Uhr gibt es Abendessen für alle zusammen in unserem Restaurant ",
        { text: "Die Veranda", path: "restaurant" },
        ", unter dem Gewölbe des alten Refektoriums oder an warmen Abenden draußen. Es gibt ein festes Menü, das jeden Tag wechselt, mit dem, was auf unserem Land wächst, und mit Produkten von Höfen aus der Gegend. Auf Anfrage kochen wir vegetarisch und vegan. Nach Reservierung geben unsere Köchinnen einen ",
        { text: "Kochkurs für frische Pasta", path: "experiences/cooking-class" },
        ", und danach essen Sie Ihre selbst gemachten Orecchiette.",
      ],
    },
    between: {
      title: "Zwischen den Übungszeiten",
      text: [
        "Sie können auf dem Gut ",
        { text: "spazieren gehen", path: "experiences/estate-walk" },
        " oder im Nationalpark Alta Murgia, der direkt an unser Land grenzt. Im Sommer gehen Sie am besten frühmorgens oder bei Sonnenuntergang. Der ",
        { text: "Pool", path: "experiences/infinity-pool" },
        " ist 18 Meter lang und von 9 bis 19 Uhr geöffnet. Auf Anfrage kommt ein Masseur. ",
        { text: "Massagen", path: "experiences/massages" },
        " buchen Sie bitte im Voraus. Sie können auch die ",
        { text: "Führung über den Hof", path: "experiences/olive-harvest" },
        " mitmachen, die mit einer Verkostung von nativem Olivenöl extra endet. Die ",
        { text: "Bibliothek", path: "experiences/library" },
        " mit über 3.000 Büchern ist Tag und Nacht geöffnet. Wenn Sie die ganze Masseria für Ihre Firma reservieren, sind Bibliothek und Refektorium nur für Ihre Gruppe da.",
      ],
    },
    getting: {
      title: "Anreise",
      text: [
        "Der Flughafen Bari ist etwa 50 Autominuten entfernt, nach Andria sind es etwa 25 Minuten, nach ",
        { text: "Castel del Monte", path: "castel-del-monte" },
        " 20 und ans Meer etwa eine halbe Stunde. Wenn Ihre Gruppe lieber nicht selbst fährt, können wir einen privaten Transfer von jedem Flughafen oder Bahnhof organisieren: bitte fragen Sie vorab bei uns an. Wenn Sie lieber selbst fahren, erreichen Sie uns mit dem Mietwagen am einfachsten, und für Elektroautos haben wir Ladestationen.",
      ],
    },
    before: {
      title: "Bevor Sie uns schreiben",
      text: [
        "Damit wir Ihnen gut antworten können, brauchen wir ein paar Angaben: Ihren Termin oder den gewünschten Zeitraum, die Zahl der Personen, die Art des Retreats und wer sich mit wem ein Zimmer teilt. Sagen Sie uns auch, ob jemand eine bestimmte Ernährung braucht und ob Sie schon eine Yogalehrerin oder einen Yogalehrer haben oder noch suchen. Wenn noch nicht alles feststeht, schreiben Sie uns einfach, was Sie schon wissen. Innerhalb von 24 Stunden sagen wir Ihnen, was frei ist, und machen Ihnen einen Vorschlag.",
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
