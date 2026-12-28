import type { Locale } from "@/lib/i18n"

// A piece of a paragraph: plain text, or text with a link. `path` has no language and no leading slash,
// e.g. "experiences/estate-walk", so the page builds /{lang}/{path}.
export type TextPart = string | { text: string; path: string }

export type CastelDelMonteRoom = {
  slug: string // same slug as lib/content/rooms.ts, links to /{lang}/rooms/{slug}
  name: string
  sleeps: string
  size: string
  fact: string
}

export type CastelDelMonteContent = {
  title: string // h1
  intro: string
  castleTitle: string
  castleText: TextPart[]
  outsideTitle: string
  outsideText: TextPart[]
  townsTitle: string
  townsText: string
  backTitle: string
  backText: TextPart[]
  roomsTitle: string
  roomsText: string
  rooms: CastelDelMonteRoom[]
  questionsTitle: string
  questions: { q: string; a: string }[]
  bookTitle: string
  bookText: string
  bookCta: string
  // Texts of the links that lead to this page from the other pages.
  linkFromBicycle: string
  linkFromContact: string
}

export const castelDelMonte: Record<Locale, CastelDelMonteContent> = {
  en: {
    title: "A masseria in the countryside, 20 minutes by car from Castel del Monte, in Puglia",
    intro:
      "Lama di Luna is an organic farm in the municipality of Andria, in northern Puglia, bordering the Alta Murgia National Park. Our family has been here since 1991, and guests sleep in the masseria, in eleven rooms that open onto the inner courtyard. Castel del Monte is 20 minutes away by car, Andria is 25.",
    castleTitle: "Going to Castel del Monte from the masseria",
    castleText: [
      "Castel del Monte is Frederick II's octagonal castle, built in the 13th century, and it is a UNESCO site. From here you can go by car, or rent one of our ",
      { text: "bicycles", path: "experiences/bicycle-ride" },
      " and take the quiet road that leads towards the castle. In summer it is better to cycle early in the morning or in the late afternoon. Check the castle's opening times before you set off.",
    ],
    outsideTitle: "On foot, by bicycle or on horseback",
    outsideText: [
      "Small roads run through the estate among the olive groves, vineyards and almond groves, and you can follow them ",
      { text: "on foot", path: "experiences/estate-walk" },
      " or by bicycle. You can also go outside the estate and walk in the National Park. For ",
      { text: "horse riding", path: "experiences/horse-riding" },
      " there are several stables, 15 to 20 minutes away by car. Children can come too, and you always need to book in advance.",
    ],
    townsTitle: "Andria and Trani",
    townsText:
      "Andria is about 19 km away. Trani is on the Adriatic, about 35 km from the masseria. You can visit either one during the day and come back here in the evening.",
    backTitle: "Back at the masseria",
    backText: [
      "The ",
      { text: "pool", path: "experiences/infinity-pool" },
      " is 18 metres long, with salt water, and is open from 9 am to 7 pm, free of charge, only for guests who sleep here. ",
      { text: "The Veranda", path: "restaurant" },
      " is our restaurant, also reserved for our guests. The menu is fixed and changes every day, and on warm nights the tables are outside, looking over the olive groves.",
    ],
    roomsTitle: "Which room to choose",
    roomsText:
      "All the rooms have a fireplace. Coloni and Murgia are for couples, the Family Suites are for parents travelling with children.",
    rooms: [
      { slug: "coloni", name: "Coloni", sleeps: "Sleeps 2", size: "25 m²", fact: "Thick stone walls that keep it cool in summer" },
      { slug: "murgia", name: "Murgia", sleeps: "Sleeps 2", size: "35 m²", fact: "Windows facing east and a ceiling of terracotta cylinders" },
      { slug: "family-suite", name: "Family Suite", sleeps: "Sleeps 4", size: "54 m²", fact: "Two connecting rooms, and a door onto the courtyard for the children" },
      { slug: "masseria", name: "Family Suite Masseria", sleeps: "Sleeps 4", size: "50 m²", fact: "Two separate bedrooms and a private sauna" },
      { slug: "suite-deluxe-masseria", name: "Suite Deluxe Masseria", sleeps: "Sleeps 3", size: "60 m²", fact: "A panoramic terrace over the olive groves" },
    ],
    questionsTitle: "Questions about staying near Castel del Monte",
    questions: [
      {
        q: "How far is Castel del Monte from Lama di Luna?",
        a: "It takes 20 minutes by car.",
      },
      {
        q: "How far is Andria?",
        a: "About 19 km, 25 minutes by car. Our address is in Andria, but the masseria is out in the country.",
      },
      {
        q: "Can you cycle towards Castel del Monte?",
        a: "Yes, there is little traffic on the road. Our bicycles are pedal bicycles, and you ask us for them a few hours in advance.",
      },
      {
        q: "Is this the Castel del Monte in Puglia or the one in Abruzzo?",
        a: "The one in Puglia, with the octagonal castle. The masseria's address is Contrada Lama di Luna, 76123 Andria (BT).",
      },
    ],
    bookTitle: "Book a room at Lama di Luna",
    bookText: "Choose your dates and the number of guests to see which rooms are available.",
    bookCta: "Book",
    linkFromBicycle: "Staying near Castel del Monte",
    linkFromContact: "Staying at the masseria to visit Castel del Monte",
  },
  it: {
    title: "Una masseria in campagna, a 20 minuti di macchina da Castel del Monte, in Puglia",
    intro:
      "Lama di Luna è un'azienda agricola biologica nel comune di Andria, nel nord della Puglia, al confine con il Parco Nazionale dell'Alta Murgia. La nostra famiglia è qui dal 1991, e nella masseria si dorme in undici camere che si affacciano sulla corte interna. Castel del Monte è a 20 minuti di macchina, Andria a 25.",
    castleTitle: "Andare a Castel del Monte dalla masseria",
    castleText: [
      "Castel del Monte è il castello ottagonale di Federico II, costruito nel XIII secolo, ed è un sito UNESCO. Da qui puoi andarci in macchina, oppure noleggiare una delle nostre ",
      { text: "biciclette", path: "experiences/bicycle-ride" },
      " e prendere la strada poco trafficata che porta verso il castello. D'estate è meglio pedalare la mattina presto o nel tardo pomeriggio. Prima di partire controlla gli orari di apertura del castello.",
    ],
    outsideTitle: "A piedi, in bicicletta o a cavallo",
    outsideText: [
      "Nella tenuta ci sono stradine che vanno tra gli uliveti, i vigneti e i mandorleti, e si possono fare ",
      { text: "a piedi", path: "experiences/estate-walk" },
      " o in bicicletta. Si può anche uscire dalla tenuta e camminare nel Parco Nazionale. Per andare ",
      { text: "a cavallo", path: "experiences/horse-riding" },
      " ci sono diversi maneggi, a 15 o 20 minuti di macchina. Possono venire anche i bambini, e bisogna sempre prenotare in anticipo.",
    ],
    townsTitle: "Andria e Trani",
    townsText:
      "Andria è a circa 19 km. Trani è sull'Adriatico, a circa 35 km dalla masseria. Puoi visitare l'una o l'altra durante il giorno e tornare qui la sera.",
    backTitle: "Quando torni in masseria",
    backText: [
      "La ",
      { text: "piscina", path: "experiences/infinity-pool" },
      " è lunga 18 metri, con acqua salata, ed è aperta dalle 9 alle 19, gratuita, solo per chi dorme qui. ",
      { text: "La Veranda", path: "restaurant" },
      " è il nostro ristorante, anche questo riservato agli ospiti. Il menù è fisso e cambia ogni giorno, e nelle sere calde si mangia fuori, davanti agli uliveti.",
    ],
    roomsTitle: "Quale camera scegliere",
    roomsText:
      "Tutte le camere hanno il camino. Coloni e Murgia sono per le coppie, le Family Suite per chi viaggia con i bambini.",
    rooms: [
      { slug: "coloni", name: "Coloni", sleeps: "Per 2 persone", size: "25 m²", fact: "Spessi muri di pietra che la tengono fresca d'estate" },
      { slug: "murgia", name: "Murgia", sleeps: "Per 2 persone", size: "35 m²", fact: "Finestre a est e un soffitto in cilindri di terracotta" },
      { slug: "family-suite", name: "Family Suite", sleeps: "Per 4 persone", size: "54 m²", fact: "Due camere comunicanti, e una porta sulla corte per i bambini" },
      { slug: "masseria", name: "Family Suite Masseria", sleeps: "Per 4 persone", size: "50 m²", fact: "Due camere da letto separate e una sauna privata" },
      { slug: "suite-deluxe-masseria", name: "Suite Deluxe Masseria", sleeps: "Per 3 persone", size: "60 m²", fact: "Una terrazza panoramica sugli uliveti" },
    ],
    questionsTitle: "Domande su dove dormire vicino a Castel del Monte",
    questions: [
      {
        q: "Quanto dista Castel del Monte da Lama di Luna?",
        a: "Ci vogliono 20 minuti di macchina.",
      },
      {
        q: "Quanto dista Andria?",
        a: "Circa 19 km, 25 minuti di macchina. Il nostro indirizzo è ad Andria, ma la masseria è in campagna.",
      },
      {
        q: "Si può andare in bicicletta verso Castel del Monte?",
        a: "Sì, sulla strada c'è poco traffico. Le nostre biciclette sono a pedali, e basta chiedercele qualche ora prima.",
      },
      {
        q: "È il Castel del Monte in Puglia o quello in Abruzzo?",
        a: "Quello in Puglia, con il castello ottagonale. L'indirizzo della masseria è Contrada Lama di Luna, 76123 Andria (BT).",
      },
    ],
    bookTitle: "Prenota una camera a Lama di Luna",
    bookText: "Scegli le date e il numero di ospiti per vedere quali camere sono disponibili.",
    bookCta: "Prenota",
    linkFromBicycle: "Dormire vicino a Castel del Monte",
    linkFromContact: "Dormire in masseria per visitare Castel del Monte",
  },
  fr: {
    title: "Une masseria à la campagne, à 20 minutes en voiture de Castel del Monte, dans les Pouilles",
    intro:
      "Lama di Luna est une ferme biologique de la commune d'Andria, dans le nord des Pouilles, en bordure du Parc national de l'Alta Murgia. Notre famille est ici depuis 1991, et la masseria compte onze chambres qui donnent sur la cour intérieure. Castel del Monte est à 20 minutes en voiture, Andria à 25.",
    castleTitle: "Aller à Castel del Monte depuis la masseria",
    castleText: [
      "Castel del Monte est le château octogonal de Frédéric II, construit au XIIIe siècle et classé à l'UNESCO. D'ici, vous pouvez y aller en voiture, ou louer l'un de nos ",
      { text: "vélos", path: "experiences/bicycle-ride" },
      " et prendre la route peu fréquentée qui mène vers le château. L'été, mieux vaut rouler tôt le matin ou en fin d'après-midi. Vérifiez les horaires d'ouverture du château avant de partir.",
    ],
    outsideTitle: "À pied, à vélo ou à cheval",
    outsideText: [
      "De petits chemins traversent le domaine entre les oliveraies, les vignes et les amanderaies. Vous pouvez les suivre ",
      { text: "à pied", path: "experiences/estate-walk" },
      " ou à vélo. Vous pouvez aussi sortir du domaine et marcher dans le Parc national. Pour une balade ",
      { text: "à cheval", path: "experiences/horse-riding" },
      ", il y a plusieurs centres équestres, à 15 ou 20 minutes en voiture. Les enfants peuvent venir aussi, et il faut toujours réserver à l'avance.",
    ],
    townsTitle: "Andria et Trani",
    townsText:
      "Andria est à environ 19 km. Trani se trouve au bord de l'Adriatique, à environ 35 km de la masseria. Vous pouvez visiter l'une ou l'autre dans la journée et revenir ici le soir.",
    backTitle: "De retour à la masseria",
    backText: [
      "La ",
      { text: "piscine", path: "experiences/infinity-pool" },
      " mesure 18 mètres de long, à l'eau salée, et elle est ouverte de 9 h à 19 h, gratuitement, seulement pour les hôtes qui dorment ici. ",
      { text: "La Véranda", path: "restaurant" },
      " est notre restaurant, lui aussi réservé à nos hôtes. Le menu est unique et change chaque jour, et quand les soirées sont chaudes, on mange dehors, face aux oliveraies.",
    ],
    roomsTitle: "Quelle chambre choisir",
    roomsText:
      "Toutes les chambres ont une cheminée. Coloni et Murgia conviennent aux couples, les Family Suites à ceux qui voyagent avec des enfants.",
    rooms: [
      { slug: "coloni", name: "Coloni", sleeps: "Pour 2 personnes", size: "25 m²", fact: "D'épais murs de pierre qui la gardent fraîche en été" },
      { slug: "murgia", name: "Murgia", sleeps: "Pour 2 personnes", size: "35 m²", fact: "Des fenêtres à l'est et un plafond en cylindres de terre cuite" },
      { slug: "family-suite", name: "Family Suite", sleeps: "Pour 4 personnes", size: "54 m²", fact: "Deux chambres communicantes, et une porte sur la cour pour les enfants" },
      { slug: "masseria", name: "Family Suite Masseria", sleeps: "Pour 4 personnes", size: "50 m²", fact: "Deux chambres séparées et un sauna privé" },
      { slug: "suite-deluxe-masseria", name: "Suite Deluxe Masseria", sleeps: "Pour 3 personnes", size: "60 m²", fact: "Une terrasse panoramique sur les oliveraies" },
    ],
    questionsTitle: "Questions sur un séjour près de Castel del Monte",
    questions: [
      {
        q: "À quelle distance de Lama di Luna se trouve Castel del Monte ?",
        a: "Il faut 20 minutes en voiture.",
      },
      {
        q: "À quelle distance se trouve Andria ?",
        a: "À environ 19 km, soit 25 minutes en voiture. Notre adresse est à Andria, mais la masseria est à la campagne.",
      },
      {
        q: "Peut-on aller à vélo vers Castel del Monte ?",
        a: "Oui, il y a peu de circulation sur la route. Nos vélos sont sans moteur, et il suffit de nous les demander quelques heures à l'avance.",
      },
      {
        q: "S'agit-il de Castel del Monte dans les Pouilles ou dans les Abruzzes ?",
        a: "De celui des Pouilles, avec le château octogonal. L'adresse de la masseria est Contrada Lama di Luna, 76123 Andria (BT).",
      },
    ],
    bookTitle: "Réservez une chambre à Lama di Luna",
    bookText: "Choisissez vos dates et le nombre de personnes pour voir quelles chambres sont disponibles.",
    bookCta: "Réserver",
    linkFromBicycle: "Séjourner près de Castel del Monte",
    linkFromContact: "Séjourner à la masseria pour visiter Castel del Monte",
  },
  de: {
    title: "Eine Masseria auf dem Land, 20 Autominuten von Castel del Monte in Apulien",
    intro:
      "Lama di Luna ist ein Biohof in der Gemeinde Andria im Norden Apuliens, am Rand des Nationalparks Alta Murgia. Unsere Familie ist seit 1991 hier. Gäste wohnen in der Masseria, in elf Zimmern, die sich zum Innenhof öffnen. Castel del Monte ist 20 Autominuten entfernt, Andria 25.",
    castleTitle: "Von der Masseria nach Castel del Monte",
    castleText: [
      "Castel del Monte ist das achteckige Kastell Friedrichs II. Es wurde im 13. Jahrhundert gebaut und gehört zum UNESCO-Welterbe. Von hier fahren Sie mit dem Auto hin, oder Sie leihen bei uns ein ",
      { text: "Fahrrad", path: "experiences/bicycle-ride" },
      " und nehmen die wenig befahrene Straße in Richtung Kastell. Im Sommer radeln Sie am besten früh am Morgen oder am späten Nachmittag. Prüfen Sie vor der Abfahrt die Öffnungszeiten des Kastells.",
    ],
    outsideTitle: "Zu Fuß, mit dem Fahrrad oder zu Pferd",
    outsideText: [
      "Kleine Wege führen zwischen Olivenhainen, Weinbergen und Mandelhainen über das Gut. Sie können dort ",
      { text: "zu Fuß", path: "experiences/estate-walk" },
      " oder mit dem Fahrrad unterwegs sein. Sie können das Gut auch verlassen und im Nationalpark wandern. Für einen ",
      { text: "Ausritt", path: "experiences/horse-riding" },
      " gibt es mehrere Reitställe, 15 bis 20 Autominuten entfernt. Auch Kinder können mitkommen, und Sie müssen immer im Voraus buchen.",
    ],
    townsTitle: "Andria und Trani",
    townsText:
      "Andria ist etwa 19 km entfernt. Trani liegt an der Adria, etwa 35 km von der Masseria. Sie können tagsüber die eine oder die andere Stadt besuchen und abends hierher zurückkommen.",
    backTitle: "Zurück in der Masseria",
    backText: [
      "Der ",
      { text: "Pool", path: "experiences/infinity-pool" },
      " ist 18 Meter lang, mit Salzwasser, und von 9 bis 19 Uhr geöffnet, kostenlos und nur für Gäste, die hier übernachten. ",
      { text: "Die Veranda", path: "restaurant" },
      " ist unser Restaurant, ebenfalls unseren Gästen vorbehalten. Das Menü ist fest und wechselt jeden Tag, und an warmen Abenden isst man draußen, mit Blick auf die Olivenhaine.",
    ],
    roomsTitle: "Welches Zimmer für wen",
    roomsText:
      "Alle Zimmer haben einen Kamin. Coloni und Murgia passen für Paare, die Family Suites für alle, die mit Kindern reisen.",
    rooms: [
      { slug: "coloni", name: "Coloni", sleeps: "Für 2 Personen", size: "25 m²", fact: "Dicke Steinmauern, die es im Sommer kühl halten" },
      { slug: "murgia", name: "Murgia", sleeps: "Für 2 Personen", size: "35 m²", fact: "Fenster nach Osten und eine Decke aus Terrakotta-Zylindern" },
      { slug: "family-suite", name: "Family Suite", sleeps: "Für 4 Personen", size: "54 m²", fact: "Zwei verbundene Zimmer und eine Tür zum Innenhof für die Kinder" },
      { slug: "masseria", name: "Family Suite Masseria", sleeps: "Für 4 Personen", size: "50 m²", fact: "Zwei getrennte Schlafzimmer und eine private Sauna" },
      { slug: "suite-deluxe-masseria", name: "Suite Deluxe Masseria", sleeps: "Für 3 Personen", size: "60 m²", fact: "Eine Panoramaterrasse mit Blick über die Olivenhaine" },
    ],
    questionsTitle: "Fragen zum Übernachten bei Castel del Monte",
    questions: [
      {
        q: "Wie weit ist Castel del Monte von Lama di Luna entfernt?",
        a: "Mit dem Auto sind es 20 Minuten.",
      },
      {
        q: "Wie weit ist es nach Andria?",
        a: "Etwa 19 km, 25 Minuten mit dem Auto. Unsere Adresse gehört zu Andria, die Masseria liegt aber auf dem Land.",
      },
      {
        q: "Kann man mit dem Fahrrad in Richtung Castel del Monte fahren?",
        a: "Ja, auf der Straße ist wenig Verkehr. Unsere Fahrräder haben keinen Motor. Fragen Sie einfach einige Stunden vorher bei uns an.",
      },
      {
        q: "Ist das Castel del Monte in Apulien oder das in den Abruzzen gemeint?",
        a: "Das in Apulien, mit dem achteckigen Kastell. Die Adresse der Masseria ist Contrada Lama di Luna, 76123 Andria (BT).",
      },
    ],
    bookTitle: "Buchen Sie ein Zimmer in Lama di Luna",
    bookText: "Wählen Sie Ihre Reisedaten und die Zahl der Gäste und sehen Sie, welche Zimmer frei sind.",
    bookCta: "Buchen",
    linkFromBicycle: "Übernachten bei Castel del Monte",
    linkFromContact: "In der Masseria übernachten und Castel del Monte besuchen",
  },
}
