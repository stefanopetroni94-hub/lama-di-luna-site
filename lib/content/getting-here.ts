import type { Locale } from "@/lib/i18n"

// A piece of a paragraph: plain text, or text with a link. `path` has no language and no leading slash.
export type TextPart = string | { text: string; path: string }

// RECHECK before going live (16 Feb 2027): the "no further than Andria Sud" sentence in trainText, in 4 languages.
// Trains may run through Andria again from February 2027: https://www.ferrotramviaria.it/web/guest/orari-e-percorsi
// The directions from the motorway are not here: the page takes them from lib/content/contact.ts.
export type GettingHereContent = {
  title: string // h1
  shortName: string // last crumb of the breadcrumb
  intro: string
  planeTitle: string
  planeText: string
  trainTitle: string
  trainText: string
  carTitle: string
  carText: string
  directionsTitle: string
  transferTitle: string
  transferText: string
  sleepTitle: string
  sleepText: TextPart[]
  towns: string[]
  sleepNote: TextPart[]
  questionsTitle: string
  questions: { q: string; a: string }[]
  closeTitle: string
  closeText: string
  closeCta: string
  closeMore: TextPart[]
  // Texts of the links that lead to this page from the other pages.
  linkFromContact: string
  linkFromGroups: string // from /whole-masseria and /retreats
}

export const gettingHere: Record<Locale, GettingHereContent> = {
  en: {
    title: "Getting to Lama di Luna, near Andria in Puglia",
    shortName: "Getting here",
    intro:
      "The masseria, our old farmhouse, is out in the country, in the municipality of Andria in northern Puglia, bordering the Alta Murgia National Park. Bari airport is about 50 minutes away by car.",
    planeTitle: "By plane",
    planeText:
      "The nearest airport is Bari, about 50 minutes away by car. It has direct flights from the UK, Ireland, Germany, Austria, Switzerland, the Netherlands, France and Scandinavia, many of them only in the warm months. From New York (Newark), United flew direct to Bari in summer 2026 and has the flight in its schedule for summer 2027: please check with the airline before you make plans. From Australia and Canada you change planes in Europe or in Italy. Brindisi airport is 2 hours and 10 minutes away by car.",
    trainTitle: "By train",
    trainText:
      "The main line station is Barletta, about half an hour from the masseria by car. Italo trains run there from Rome in about three and a half hours. From Bari airport you can also take the Ferrotramviaria line to Andria Sud, which takes about an hour, and from there it is about 25 minutes by car. For now the trains go no further than Andria Sud because of works on the line, so check the times with the railway before you travel. Either way, you need a car or a transfer for the last stretch.",
    carTitle: "By car",
    carText:
      "A rented car is the easiest way to reach us. You park for free at the masseria, and we have charging points for electric cars. If you visit the old centres of Andria, Trani or Barletta, park outside and walk in: they have restricted traffic zones controlled by cameras.",
    directionsTitle: "Directions from the motorway",
    transferTitle: "Private transfer",
    transferText:
      "If you prefer not to drive, we can arrange a private transfer from any airport or station. Write to us in advance with your arrival time and how many of you there are.",
    sleepTitle: "Where your guests sleep",
    sleepText: [
      "The masseria has eleven rooms for up to 27 people, and you can ",
      { text: "reserve the whole masseria", path: "whole-masseria" },
      " for your group. At a wedding here there can be up to 150 guests at dinner, so not everyone can stay at the masseria. The others stay in the towns nearby:",
    ],
    towns: [
      "Canosa di Puglia, about 20 minutes by car. There are hotels in the town.",
      "Minervino Murge, about 20 minutes by car.",
      "Andria, about 25 minutes by car. It has hotels too.",
      "Trani, on the sea, about 35 minutes by car.",
    ],
    sleepNote: [
      "There are also farm stays in the countryside between the masseria and ",
      { text: "Castel del Monte", path: "castel-del-monte" },
      ", which is 20 minutes away by car. Write to us with your dates and the number of guests.",
    ],
    questionsTitle: "Questions about the journey",
    questions: [
      {
        q: "What is the nearest airport to Lama di Luna?",
        a: "Bari, about 50 minutes away by car. Brindisi airport is 2 hours and 10 minutes away.",
      },
      {
        q: "Do I need a car?",
        a: "The masseria is out in the country, so the last stretch is always by road. A rented car is the easiest way. If you prefer not to drive, we can arrange a private transfer.",
      },
      {
        q: "Can you send a driver to the airport or the station?",
        a: "Yes, on request we can arrange a private transfer from any airport or station. Please write to us in advance.",
      },
      {
        q: "Can all my guests sleep at the masseria?",
        a: "Up to 27 people can, in eleven rooms. If there are more of you, the others stay in the towns nearby, between 20 and 35 minutes away by car.",
      },
      {
        q: "How far is the sea?",
        a: "About half an hour by car. Trani, on the Adriatic, is about 35 minutes away.",
      },
    ],
    closeTitle: "Ask us about your journey",
    closeText: "Tell us your dates, where you are coming from and how many of you there are.",
    closeCta: "Contact us",
    closeMore: [
      "Coming with a group? Read about ",
      { text: "retreats", path: "retreats" },
      " or ",
      { text: "the whole masseria", path: "whole-masseria" },
      ".",
    ],
    linkFromContact: "Getting here by plane, train or car",
    linkFromGroups: "Getting here and where your guests sleep",
  },
  it: {
    title: "Come arrivare a Lama di Luna, vicino ad Andria, in Puglia",
    shortName: "Come arrivare",
    intro:
      "La masseria, la nostra antica casa colonica, è in campagna, nel comune di Andria, nel nord della Puglia, al confine con il Parco Nazionale dell'Alta Murgia. L'aeroporto di Bari è a circa 50 minuti di macchina.",
    planeTitle: "In aereo",
    planeText:
      "L'aeroporto più vicino è quello di Bari, a circa 50 minuti di macchina. Ci sono voli diretti dal Regno Unito, dall'Irlanda, dalla Germania, dall'Austria, dalla Svizzera, dai Paesi Bassi, dalla Francia e dalla Scandinavia, molti solo nei mesi caldi. Da New York (Newark) c'è stato un volo diretto della United per Bari nell'estate 2026, ed è in programma anche per l'estate 2027: verifica con la compagnia prima di organizzare il viaggio. Dall'Australia e dal Canada si cambia aereo in Europa o in Italia. L'aeroporto di Brindisi è a 2 ore e 10 minuti di macchina.",
    trainTitle: "In treno",
    trainText:
      "Per i treni a lunga percorrenza la stazione è Barletta, a circa mezz'ora di macchina dalla masseria. Da Roma ci arrivi con Italo in circa tre ore e mezza. Dall'aeroporto di Bari puoi prendere anche il treno della Ferrotramviaria fino ad Andria Sud: ci mette circa un'ora, e da lì sono circa 25 minuti di macchina. Per ora i treni non vanno oltre Andria Sud, perché ci sono lavori sulla linea, quindi prima di partire controlla gli orari sul sito della ferrovia. In ogni caso, per l'ultimo tratto serve una macchina o un transfer.",
    carTitle: "In macchina",
    carText:
      "Un'auto a noleggio è il modo più facile per raggiungerci. In masseria il parcheggio è gratuito e abbiamo punti di ricarica per le auto elettriche. Se visiti i centri storici di Andria, Trani o Barletta, parcheggia fuori ed entra a piedi: hanno zone a traffico limitato controllate dalle telecamere.",
    directionsTitle: "Indicazioni dall'autostrada",
    transferTitle: "Transfer privato",
    transferText:
      "Se preferisci non guidare, possiamo organizzare un transfer privato da qualsiasi aeroporto o stazione. Scrivici in anticipo a che ora arrivi e in quanti siete.",
    sleepTitle: "Dove dormono i tuoi ospiti",
    sleepText: [
      "La masseria ha undici camere, per un massimo di 27 persone, e puoi ",
      { text: "riservarla tutta", path: "whole-masseria" },
      " per il tuo gruppo. A un matrimonio da noi si può essere fino a 150 a cena, quindi non tutti dormono qui. Gli altri stanno nei paesi e nelle città vicine:",
    ],
    towns: [
      "Canosa di Puglia, a circa 20 minuti di macchina. In città ci sono alberghi.",
      "Minervino Murge, a circa 20 minuti di macchina.",
      "Andria, a circa 25 minuti di macchina. Anche lì ci sono alberghi.",
      "Trani, sul mare, a circa 35 minuti di macchina.",
    ],
    sleepNote: [
      "Ci sono anche agriturismi in campagna, tra la masseria e ",
      { text: "Castel del Monte", path: "castel-del-monte" },
      ", che è a 20 minuti di macchina. Scrivici le date e il numero degli ospiti.",
    ],
    questionsTitle: "Domande sul viaggio",
    questions: [
      {
        q: "Qual è l'aeroporto più vicino a Lama di Luna?",
        a: "Bari, a circa 50 minuti di macchina. L'aeroporto di Brindisi è a 2 ore e 10 minuti.",
      },
      {
        q: "Serve la macchina?",
        a: "La masseria è in campagna, quindi l'ultimo tratto si fa sempre su strada. Un'auto a noleggio è il modo più facile. Se preferisci non guidare, possiamo organizzare un transfer privato.",
      },
      {
        q: "Potete mandare un autista in aeroporto o in stazione?",
        a: "Sì, su richiesta possiamo organizzare un transfer privato da qualsiasi aeroporto o stazione. Scrivici in anticipo.",
      },
      {
        q: "Tutti i miei ospiti possono dormire in masseria?",
        a: "Fino a 27 persone sì, in undici camere. Se siete di più, gli altri stanno nei paesi e nelle città vicine, tra i 20 e i 35 minuti di macchina.",
      },
      {
        q: "Quanto dista il mare?",
        a: "Circa mezz'ora di macchina. Trani, sull'Adriatico, è a circa 35 minuti.",
      },
    ],
    closeTitle: "Hai domande sul viaggio?",
    closeText: "Scrivici le date, da dove parti e in quanti siete.",
    closeCta: "Contattaci",
    closeMore: [
      "Vieni con un gruppo? Guarda le pagine sui ",
      { text: "ritiri", path: "retreats" },
      " e sull'",
      { text: "intera masseria", path: "whole-masseria" },
      ".",
    ],
    linkFromContact: "Come arrivare in aereo, in treno o in macchina",
    linkFromGroups: "Come arrivare e dove dormono i tuoi ospiti",
  },
  fr: {
    title: "Venir à Lama di Luna, près d'Andria, dans les Pouilles",
    shortName: "Comment venir",
    intro:
      "La masseria, notre ancienne ferme, est en pleine campagne, sur la commune d'Andria, dans le nord des Pouilles, en bordure du Parc national de l'Alta Murgia. L'aéroport de Bari est à environ 50 minutes en voiture.",
    planeTitle: "En avion",
    planeText:
      "L'aéroport le plus proche est celui de Bari, à environ 50 minutes en voiture. Des vols directs y arrivent de France, de Suisse, d'Allemagne, d'Autriche, des Pays-Bas, du Royaume-Uni, d'Irlande et de Scandinavie, dont beaucoup seulement à la belle saison. Depuis New York (Newark), United a assuré un vol direct pour Bari à l'été 2026 et l'a inscrit à son programme pour l'été 2027 : vérifiez auprès de la compagnie avant de vous organiser. Depuis l'Australie et le Canada, vous changez d'avion en Europe ou en Italie. L'aéroport de Brindisi est à 2 h 10 en voiture.",
    trainTitle: "En train",
    trainText:
      "Pour les trains grandes lignes, la gare est celle de Barletta, à environ une demi-heure de la masseria en voiture. Depuis Rome, les trains Italo y arrivent en trois heures et demie environ. Depuis l'aéroport de Bari, vous pouvez aussi prendre le train de la Ferrotramviaria jusqu'à Andria Sud : comptez environ une heure, puis environ 25 minutes en voiture. Pour l'instant, les trains ne vont pas au-delà d'Andria Sud en raison de travaux sur la ligne : vérifiez les horaires auprès de la compagnie ferroviaire avant de partir. Dans tous les cas, il faut une voiture ou un transfert pour la dernière partie du trajet.",
    carTitle: "En voiture",
    carText:
      "Une voiture de location est le moyen le plus simple de nous rejoindre. Le parking de la masseria est gratuit et nous avons des bornes de recharge pour les voitures électriques. Si vous visitez les centres anciens d'Andria, de Trani ou de Barletta, garez-vous à l'extérieur et entrez à pied : la circulation y est limitée et contrôlée par des caméras.",
    directionsTitle: "Itinéraire depuis l'autoroute",
    transferTitle: "Transfert privé",
    transferText:
      "Si vous préférez ne pas conduire, nous pouvons organiser un transfert privé depuis n'importe quel aéroport ou gare. Écrivez-nous à l'avance en indiquant votre heure d'arrivée et le nombre de personnes.",
    sleepTitle: "Où dorment vos invités",
    sleepText: [
      "La masseria compte onze chambres pour 27 personnes maximum, et vous pouvez ",
      { text: "la réserver tout entière", path: "whole-masseria" },
      " pour votre groupe. Lors d'un mariage ici, il peut y avoir jusqu'à 150 invités au dîner : tous ne dorment donc pas chez nous. Les autres logent dans les villes voisines :",
    ],
    towns: [
      "Canosa di Puglia, à environ 20 minutes en voiture. Il y a des hôtels en ville.",
      "Minervino Murge, à environ 20 minutes en voiture.",
      "Andria, à environ 25 minutes en voiture. Il y a aussi des hôtels.",
      "Trani, au bord de la mer, à environ 35 minutes en voiture.",
    ],
    sleepNote: [
      "Il y a aussi des agritourismes dans la campagne, entre la masseria et ",
      { text: "Castel del Monte", path: "castel-del-monte" },
      ", qui est à 20 minutes en voiture. Écrivez-nous en indiquant vos dates et le nombre d'invités.",
    ],
    questionsTitle: "Questions sur le voyage",
    questions: [
      {
        q: "Quel est l'aéroport le plus proche de Lama di Luna ?",
        a: "Bari, à environ 50 minutes en voiture. L'aéroport de Brindisi est à 2 h 10.",
      },
      {
        q: "Faut-il une voiture ?",
        a: "La masseria est en pleine campagne, la dernière partie du trajet se fait donc toujours par la route. Une voiture de location est le moyen le plus simple. Si vous préférez ne pas conduire, nous pouvons organiser un transfert privé.",
      },
      {
        q: "Pouvez-vous envoyer un chauffeur à l'aéroport ou à la gare ?",
        a: "Oui, sur demande, nous pouvons organiser un transfert privé depuis n'importe quel aéroport ou gare. Écrivez-nous à l'avance.",
      },
      {
        q: "Tous mes invités peuvent-ils dormir à la masseria ?",
        a: "Jusqu'à 27 personnes, oui, dans onze chambres. Si vous êtes plus nombreux, les autres logent dans les villes voisines, à une distance de 20 à 35 minutes en voiture.",
      },
      {
        q: "À quelle distance est la mer ?",
        a: "À une demi-heure environ en voiture. Trani, sur l'Adriatique, est à environ 35 minutes.",
      },
    ],
    closeTitle: "Une question sur votre voyage ?",
    closeText: "Indiquez-nous vos dates, d'où vous partez et combien vous serez.",
    closeCta: "Contactez-nous",
    closeMore: [
      "Vous venez en groupe ? Consultez nos pages sur les ",
      { text: "retraites", path: "retreats" },
      " et sur la ",
      { text: "réservation de toute la masseria", path: "whole-masseria" },
      ".",
    ],
    linkFromContact: "Venir en avion, en train ou en voiture",
    linkFromGroups: "Comment venir et où dorment vos invités",
  },
  de: {
    title: "Anreise nach Lama di Luna bei Andria in Apulien",
    shortName: "Anreise",
    intro:
      "Die Masseria, unser altes Gutshaus, liegt auf dem Land, in der Gemeinde Andria im Norden Apuliens, am Rand des Nationalparks Alta Murgia. Vom Flughafen Bari sind es etwa 50 Minuten mit dem Auto.",
    planeTitle: "Mit dem Flugzeug",
    planeText:
      "Der nächste Flughafen ist Bari, etwa 50 Autominuten entfernt. Direktflüge gibt es aus Deutschland, Österreich, der Schweiz, den Niederlanden, Frankreich, Großbritannien, Irland und Skandinavien, viele davon nur in den warmen Monaten. Ab New York (Newark) flog United im Sommer 2026 direkt nach Bari und hat den Flug auch für den Sommer 2027 im Flugplan: Bitte fragen Sie bei der Fluggesellschaft nach, bevor Sie Ihre Reise planen. Aus Australien und Kanada steigen Sie in Europa oder in Italien um. Der Flughafen Brindisi ist 2 Stunden und 10 Minuten mit dem Auto entfernt.",
    trainTitle: "Mit dem Zug",
    trainText:
      "Fernzüge halten in Barletta, etwa eine halbe Autostunde von der Masseria entfernt. Aus Rom fahren Züge von Italo in etwa dreieinhalb Stunden dorthin. Vom Flughafen Bari können Sie auch die Bahn der Ferrotramviaria nach Andria Sud nehmen. Die Fahrt dauert etwa eine Stunde, danach sind es noch etwa 25 Minuten mit dem Auto. Wegen Bauarbeiten fahren die Züge zurzeit nicht weiter als bis Andria Sud. Bitte prüfen Sie vor der Reise den aktuellen Fahrplan bei der Bahngesellschaft. In beiden Fällen brauchen Sie für das letzte Stück ein Auto oder einen Transfer.",
    carTitle: "Mit dem Auto",
    carText:
      "Mit dem Mietwagen erreichen Sie uns am einfachsten. Sie parken kostenlos an der Masseria, und für Elektroautos haben wir Ladestationen. Wenn Sie die Altstädte von Andria, Trani oder Barletta besuchen, parken Sie außerhalb und gehen Sie zu Fuß weiter: Die Zufahrt ist dort beschränkt und wird mit Kameras überwacht.",
    directionsTitle: "Wegbeschreibung ab der Autobahn",
    transferTitle: "Privater Transfer",
    transferText:
      "Wenn Sie lieber nicht selbst fahren, können wir einen privaten Transfer von jedem Flughafen oder Bahnhof organisieren. Schreiben Sie uns vorab, wann Sie ankommen und mit wie vielen Personen Sie reisen.",
    sleepTitle: "Wo Ihre Gäste schlafen",
    sleepText: [
      "Die Masseria hat elf Zimmer für bis zu 27 Personen, und Sie können sie für Ihre Gruppe ",
      { text: "komplett reservieren", path: "whole-masseria" },
      ". Bei einer Hochzeit können hier bis zu 150 Gäste zu Abend essen, deshalb schlafen nicht alle bei uns. Die anderen übernachten in den Orten der Umgebung:",
    ],
    towns: [
      "Canosa di Puglia, etwa 20 Autominuten entfernt. In der Stadt gibt es Hotels.",
      "Minervino Murge, etwa 20 Autominuten entfernt.",
      "Andria, etwa 25 Autominuten entfernt. Auch dort gibt es Hotels.",
      "Trani, am Meer, etwa 35 Autominuten entfernt.",
    ],
    sleepNote: [
      "Auch auf dem Land zwischen der Masseria und ",
      { text: "Castel del Monte", path: "castel-del-monte" },
      " gibt es Agriturismi. Bis zum Kastell sind es 20 Autominuten. Schreiben Sie uns Ihre Reisedaten und die Zahl der Gäste.",
    ],
    questionsTitle: "Fragen zur Anreise",
    questions: [
      {
        q: "Welcher Flughafen liegt Lama di Luna am nächsten?",
        a: "Bari, etwa 50 Autominuten entfernt. Der Flughafen Brindisi ist 2 Stunden und 10 Minuten entfernt.",
      },
      {
        q: "Brauche ich ein Auto?",
        a: "Die Masseria liegt auf dem Land, das letzte Stück legen Sie also immer auf der Straße zurück. Am einfachsten ist ein Mietwagen. Wenn Sie lieber nicht selbst fahren, können wir einen privaten Transfer organisieren.",
      },
      {
        q: "Können Sie einen Fahrer zum Flughafen oder Bahnhof schicken?",
        a: "Ja, auf Anfrage können wir einen privaten Transfer von jedem Flughafen oder Bahnhof organisieren. Bitte schreiben Sie uns vorab.",
      },
      {
        q: "Können alle meine Gäste in der Masseria schlafen?",
        a: "Bis zu 27 Personen können hier schlafen, in elf Zimmern. Wenn Ihre Gruppe größer ist, übernachten die anderen in den Orten der Umgebung, 20 bis 35 Autominuten entfernt.",
      },
      {
        q: "Wie weit ist es bis zum Meer?",
        a: "Etwa eine halbe Stunde mit dem Auto. Trani an der Adria ist etwa 35 Minuten entfernt.",
      },
    ],
    closeTitle: "Haben Sie Fragen zur Anreise?",
    closeText: "Schreiben Sie uns Ihre Reisedaten, von wo Sie anreisen und mit wie vielen Personen Sie kommen.",
    closeCta: "Kontakt",
    closeMore: [
      "Sie kommen mit einer Gruppe? Lesen Sie mehr über ",
      { text: "Retreats", path: "retreats" },
      " oder ",
      { text: "die ganze Masseria", path: "whole-masseria" },
      ".",
    ],
    linkFromContact: "Anreise mit Flugzeug, Zug oder Auto",
    linkFromGroups: "Anreise und wo Ihre Gäste schlafen",
  },
}
