export type Perk = { icon: "star" | "cup" | "clock" | "olive"; title: string; body: string }
export type Faq = { q: string; a: string }
export type Trust = { name: string; note?: string }

export type BookContent = {
  eyebrow: string
  title: string
  intro: string
  checkIn: string
  checkOut: string
  guests: string
  guestsValue: string
  addDate: string
  searchCta: string
  perksEyebrow: string
  perksTitle: string
  perksIntro: string
  perks: Perk[]
  roomsLabel: string
  widgetPill: string
  widgetTitle: string
  widgetBody: string
  widgetNote: string
  faqEyebrow: string
  faqTitle: string
  faqs: Faq[]
  trust: Trust[]
}

export const book: Record<"en" | "it" | "fr" | "de", BookContent> = {
  en: {
    eyebrow: "Best-rate direct booking",
    title: "Reserve your stay",
    intro:
      "Book directly with us — you'll always get the best available rate, plus the small things only the masseria can give you on arrival.",
    checkIn: "Check-in",
    checkOut: "Check-out",
    guests: "Guests",
    guestsValue: "2 adults",
    addDate: "Add date",
    searchCta: "Check availability",
    perksEyebrow: "Why book direct",
    perksTitle: "Four small things you only get from us",
    perksIntro: "None of these are available when you book through Booking.com, Expedia or any other OTA.",
    perks: [
      { icon: "star", title: "Best-rate guarantee", body: "If you find a lower price elsewhere within 24 hours of booking, we'll match it." },
      { icon: "cup", title: "Welcome aperitivo", body: "Wine from the estate & small plates in the courtyard on arrival." },
      { icon: "clock", title: "Late checkout", body: "Until 13:00 whenever the next day's bookings allow — we'll confirm at breakfast." },
      { icon: "olive", title: "Olive oil tasting", body: "A 20-minute tasting of the year's extra-virgin pressings, on the first evening." },
    ],
    roomsLabel: "Available Rooms",
    widgetPill: "Engine placeholder",
    widgetTitle: "Little Hotelier booking widget loads here",
    widgetBody:
      "Once the Little Hotelier account is provisioned, this block is replaced by the embedded widget — or this whole section redirects to book.lamadiluna.com on submit. Either flow ends on /booking/thank-you on this domain so the Google Ads + GA4 conversion fires.",
    widgetNote: "Dev hand-off notes are in the HTML <head> comment.",
    faqEyebrow: "Before you book",
    faqTitle: "Honest answers",
    faqs: [
      { q: "What is your cancellation policy?", a: "You can cancel free of charge until 300 days before arrival. After that we keep 30% of the total, 50% in the last 14 days, and the full amount in the last 2 days. You find the same terms in the booking page before you confirm." },
      { q: "Is breakfast included?", a: "Yes — a slow breakfast in the old refectory: almond pastries from the village, fresh ricotta from a neighbouring farm, jams from the estate, eggs from the courtyard hens, our own olive oil on warm bread. Served from 8:30 to 10:00." },
      { q: "Are children welcome?", a: "Yes, children of any age are welcome. The Family Suite and Masseria Family Suite have the most space for families, and a cot is free: ask us for it when you book. We don't have a kids' programme but the courtyard, the olive grove and the resident farm animals tend to do the work." },
      { q: "Do you have a pool?", a: "Yes — an outdoor pool, set into the olive grove behind the masseria. Open mid-May to late-September. Sun loungers, shade, and the only Wi-Fi-free zone on the property." },
      { q: "Is dinner available?", a: "Yes, every evening, by booking. Typical Murgian and Pugliese recipes, simply made with what the estate has given that day. Tell us when you book and we'll keep a table for you." },
      { q: "How do I reach the masseria from Bari airport?", a: "A rented car is easiest (about 50 minutes). Private transfer can be arranged — write to us in advance with your flight number and we'll quote. There's no public-transport route that runs to the masseria." },
      { q: "Do you have Wi-Fi?", a: "Yes, everywhere except the pool. Connection is fast enough for video calls." },
    ],
    trust: [
      { name: "National Geographic" },
      { name: "Stanley Tucci", note: "Searching for Italy" },
      { name: "Lonely Planet" },
      { name: "AIAB · ICEA", note: "Certified organic" },
      { name: "Tripadvisor", note: "Travellers' Choice" },
    ],
  },
  it: {
    eyebrow: "Prenotazione diretta al miglior prezzo",
    title: "Prenota il tuo soggiorno",
    intro:
      "Prenota direttamente con noi — avrai sempre la migliore tariffa disponibile, più le piccole attenzioni che solo la masseria può offrirti all'arrivo.",
    checkIn: "Check-in",
    checkOut: "Check-out",
    guests: "Ospiti",
    guestsValue: "2 adulti",
    addDate: "Aggiungi data",
    searchCta: "Verifica disponibilità",
    perksEyebrow: "Perché prenotare diretto",
    perksTitle: "Quattro piccole cose che ottieni solo da noi",
    perksIntro: "Nessuna di queste è disponibile prenotando tramite Booking.com, Expedia o qualsiasi altra OTA.",
    perks: [
      { icon: "star", title: "Miglior tariffa garantita", body: "Se trovi un prezzo più basso altrove entro 24 ore dalla prenotazione, lo pareggiamo." },
      { icon: "cup", title: "Aperitivo di benvenuto", body: "Vino della masseria e piccoli assaggi nel cortile all'arrivo." },
      { icon: "clock", title: "Check-out posticipato", body: "Fino alle 13:00 quando le prenotazioni del giorno seguente lo permettono — confermiamo a colazione." },
      { icon: "olive", title: "Degustazione di olio", body: "Una degustazione di 20 minuti degli extravergini dell'anno, la prima sera." },
    ],
    roomsLabel: "Camere Disponibili",
    widgetPill: "Segnaposto motore",
    widgetTitle: "Il widget di prenotazione Little Hotelier si carica qui",
    widgetBody:
      "Una volta attivato l'account Little Hotelier, questo blocco viene sostituito dal widget incorporato — oppure l'intera sezione reindirizza a book.lamadiluna.com all'invio. Entrambi i flussi terminano su /booking/thank-you su questo dominio così da attivare la conversione Google Ads + GA4.",
    widgetNote: "Le note per gli sviluppatori sono nel commento HTML <head>.",
    faqEyebrow: "Prima di prenotare",
    faqTitle: "Risposte sincere",
    faqs: [
      { q: "Qual è la vostra politica di cancellazione?", a: "Puoi cancellare gratuitamente fino a 300 giorni prima dell'arrivo. Dopo tratteniamo il 30% del totale, il 50% negli ultimi 14 giorni e l'intero importo negli ultimi 2 giorni. Trovi le stesse condizioni nella pagina di prenotazione, prima di confermare." },
      { q: "La colazione è inclusa?", a: "Sì — una colazione lenta nell'antico refettorio: dolcetti alle mandorle del paese, ricotta fresca di una fattoria vicina, marmellate della masseria, uova delle galline del cortile, il nostro olio d'oliva sul pane caldo. Servita dalle 8:30 alle 10:00." },
      { q: "I bambini sono benvenuti?", a: "Sì, i bambini sono benvenuti a ogni età. La Family Suite e la Masseria Family Suite sono le più spaziose per le famiglie, e la culla è gratuita: chiedicela quando prenoti. Non abbiamo un programma per bambini ma il cortile, l'uliveto e gli animali della fattoria tendono a fare il lavoro." },
      { q: "Avete una piscina?", a: "Sì — una piscina esterna, incastonata nell'uliveto dietro la masseria. Aperta da metà maggio a fine settembre. Lettini, ombra, e l'unica zona senza Wi-Fi della proprietà." },
      { q: "È disponibile la cena?", a: "Sì, tutte le sere, su prenotazione. Ricette tipiche murgiane e pugliesi, fatte semplicemente con ciò che la masseria ha dato quel giorno. Diccelo quando prenoti e ti teniamo un tavolo." },
      { q: "Come raggiungo la masseria dall'aeroporto di Bari?", a: "Un'auto a noleggio è la soluzione più facile (circa 50 minuti). Si può organizzare un transfer privato — scrivici in anticipo con il numero del volo e faremo un preventivo. Non c'è un collegamento con i mezzi pubblici fino alla masseria." },
      { q: "Avete il Wi-Fi?", a: "Sì, ovunque tranne che in piscina. La connessione è abbastanza veloce per le videochiamate." },
    ],
    trust: [
      { name: "National Geographic" },
      { name: "Stanley Tucci", note: "Searching for Italy" },
      { name: "Lonely Planet" },
      { name: "AIAB · ICEA", note: "Certificato biologico" },
      { name: "Tripadvisor", note: "Travellers' Choice" },
    ],
  },
  fr: {
    eyebrow: "Réservation directe au meilleur prix",
    title: "Réservez votre séjour",
    intro:
      "Réservez directement chez nous : vous aurez toujours le meilleur tarif disponible, et les petites attentions que seule la masseria peut vous offrir à votre arrivée.",
    checkIn: "Arrivée",
    checkOut: "Départ",
    guests: "Personnes",
    guestsValue: "2 adultes",
    addDate: "Ajouter une date",
    searchCta: "Vérifier la disponibilité",
    perksEyebrow: "Pourquoi réserver en direct",
    perksTitle: "Quatre petites choses que vous n'aurez que chez nous",
    perksIntro: "Aucune n'est disponible si vous réservez via Booking.com, Expedia ou toute autre OTA.",
    perks: [
      { icon: "star", title: "Meilleur tarif garanti", body: "Si vous trouvez un prix plus bas ailleurs dans les 24 heures suivant la réservation, nous l'alignons." },
      { icon: "cup", title: "Apéritif de bienvenue", body: "Vin du domaine et petites assiettes dans la cour à votre arrivée." },
      { icon: "clock", title: "Départ tardif", body: "Jusqu'à 13 h lorsque les réservations du lendemain le permettent, nous vous le confirmons au petit déjeuner." },
      { icon: "olive", title: "Dégustation d'huile d'olive", body: "Une dégustation de 20 minutes des huiles extra vierges de l'année, le premier soir." },
    ],
    roomsLabel: "Chambres disponibles",
    widgetPill: "Emplacement du moteur",
    widgetTitle: "Le module de réservation Little Hotelier se charge ici",
    widgetBody:
      "Une fois le compte Little Hotelier activé, ce bloc est remplacé par le module intégré, ou toute la section redirige vers book.lamadiluna.com à l'envoi. Les deux parcours se terminent sur /booking/thank-you sur ce domaine afin de déclencher la conversion Google Ads + GA4.",
    widgetNote: "Les notes pour les développeurs sont dans le commentaire HTML <head>.",
    faqEyebrow: "Avant de réserver",
    faqTitle: "Des réponses sincères",
    faqs: [
      { q: "Quelles sont vos conditions d'annulation ?", a: "L'annulation est gratuite jusqu'à 300 jours avant l'arrivée. Ensuite, nous retenons 30 % du total, 50 % dans les 14 derniers jours et la totalité dans les 2 derniers jours. Vous retrouvez les mêmes conditions sur la page de réservation, avant de confirmer." },
      { q: "Le petit déjeuner est-il inclus ?", a: "Oui : un petit déjeuner tranquille dans l'ancien réfectoire, avec des pâtisseries aux amandes du village, de la ricotta fraîche d'une ferme voisine, des confitures du domaine, les œufs des poules de la cour et notre huile d'olive sur du pain chaud. Servi de 8 h 30 à 10 h." },
      { q: "Les enfants sont-ils les bienvenus ?", a: "Oui, les enfants de tout âge sont les bienvenus. La Family Suite et la Masseria Family Suite sont les plus spacieuses pour les familles, et le lit bébé est gratuit : demandez-le-nous lors de la réservation. Nous n'avons pas de programme pour enfants, mais la cour, l'oliveraie et les animaux de la ferme s'en chargent très bien." },
      { q: "Avez-vous une piscine ?", a: "Oui : une piscine extérieure, nichée dans l'oliveraie derrière la masseria. Ouverte de mi-mai à fin septembre. Transats, ombre, et la seule zone sans Wi-Fi du domaine." },
      { q: "Peut-on dîner sur place ?", a: "Oui, tous les soirs, sur réservation. Des recettes typiques de la Murgia et des Pouilles, préparées simplement avec ce que le domaine a donné ce jour-là. Dites-le-nous lors de la réservation et nous vous gardons une table." },
      { q: "Comment rejoindre la masseria depuis l'aéroport de Bari ?", a: "Une voiture de location est la solution la plus simple (environ 50 minutes). Un transfert privé peut être organisé : écrivez-nous à l'avance avec votre numéro de vol et nous vous ferons un devis. Aucun transport public ne dessert la masseria." },
      { q: "Avez-vous le Wi-Fi ?", a: "Oui, partout sauf à la piscine. La connexion est assez rapide pour les appels vidéo." },
    ],
    trust: [
      { name: "National Geographic" },
      { name: "Stanley Tucci", note: "Searching for Italy" },
      { name: "Lonely Planet" },
      { name: "AIAB · ICEA", note: "Certifié bio" },
      { name: "Tripadvisor", note: "Travellers' Choice" },
    ],
  },
  de: {
    eyebrow: "Direkt buchen zum besten Preis",
    title: "Reservieren Sie Ihren Aufenthalt",
    intro:
      "Buchen Sie direkt bei uns: Sie erhalten immer den besten verfügbaren Preis und dazu die kleinen Aufmerksamkeiten, die nur die Masseria Ihnen bei der Ankunft bieten kann.",
    checkIn: "Anreise",
    checkOut: "Abreise",
    guests: "Gäste",
    guestsValue: "2 Erwachsene",
    addDate: "Datum wählen",
    searchCta: "Verfügbarkeit prüfen",
    perksEyebrow: "Warum direkt buchen",
    perksTitle: "Vier kleine Dinge, die Sie nur bei uns bekommen",
    perksIntro: "Keines davon erhalten Sie, wenn Sie über Booking.com, Expedia oder ein anderes Buchungsportal buchen.",
    perks: [
      { icon: "star", title: "Bestpreisgarantie", body: "Finden Sie innerhalb von 24 Stunden nach der Buchung einen günstigeren Preis, passen wir unseren an." },
      { icon: "cup", title: "Begrüßungsaperitif", body: "Wein vom Gut und kleine Häppchen im Innenhof bei Ihrer Ankunft." },
      { icon: "clock", title: "Später Check-out", body: "Bis 13:00 Uhr, wann immer es die Buchungen des nächsten Tages erlauben. Wir bestätigen es beim Frühstück." },
      { icon: "olive", title: "Olivenölverkostung", body: "Eine 20-minütige Verkostung der nativen Öle extra des Jahres, am ersten Abend." },
    ],
    roomsLabel: "Verfügbare Zimmer",
    widgetPill: "Platzhalter Buchungssystem",
    widgetTitle: "Hier wird das Buchungsmodul von Little Hotelier geladen",
    widgetBody:
      "Sobald das Little Hotelier Konto eingerichtet ist, wird dieser Block durch das eingebettete Modul ersetzt, oder der gesamte Bereich leitet beim Absenden zu book.lamadiluna.com weiter. Beide Wege enden auf /booking/thank-you auf dieser Domain, damit die Conversion von Google Ads und GA4 ausgelöst wird.",
    widgetNote: "Hinweise für Entwickler stehen im HTML Kommentar im <head>.",
    faqEyebrow: "Bevor Sie buchen",
    faqTitle: "Ehrliche Antworten",
    faqs: [
      { q: "Wie sind Ihre Stornierungsbedingungen?", a: "Bis 300 Tage vor der Anreise stornieren Sie kostenlos. Danach behalten wir 30 % des Gesamtbetrags ein, in den letzten 14 Tagen 50 % und in den letzten 2 Tagen den vollen Betrag. Dieselben Bedingungen finden Sie auf der Buchungsseite, bevor Sie bestätigen." },
      { q: "Ist das Frühstück inbegriffen?", a: "Ja: ein gemütliches Frühstück im alten Refektorium mit Mandelgebäck aus dem Dorf, frischem Ricotta von einem Nachbarhof, Marmeladen vom Gut, Eiern von den Hühnern aus dem Hof und unserem eigenen Olivenöl auf warmem Brot. Serviert von 8:30 bis 10:00 Uhr." },
      { q: "Sind Kinder willkommen?", a: "Ja, Kinder jeden Alters sind willkommen. Die Family Suite und die Family Suite Masseria bieten Familien am meisten Platz, und ein Kinderbett ist kostenlos: Fragen Sie uns bei der Buchung danach. Ein Kinderprogramm haben wir nicht, aber der Innenhof, der Olivenhain und die Tiere des Hofes übernehmen das meist von selbst." },
      { q: "Gibt es einen Pool?", a: "Ja: einen Außenpool im Olivenhain hinter der Masseria. Geöffnet von Mitte Mai bis Ende September. Sonnenliegen, Schatten und die einzige WLAN-freie Zone auf dem Gelände." },
      { q: "Gibt es ein Abendessen?", a: "Ja, jeden Abend, mit Reservierung. Typische Rezepte aus der Murgia und aus Apulien, schlicht zubereitet mit dem, was das Gut an diesem Tag hervorgebracht hat. Sagen Sie es uns bei der Buchung, und wir halten Ihnen einen Tisch frei." },
      { q: "Wie erreiche ich die Masseria vom Flughafen Bari?", a: "Am einfachsten mit einem Mietwagen (etwa 50 Minuten). Ein privater Transfer lässt sich organisieren: Schreiben Sie uns vorab Ihre Flugnummer, und wir erstellen Ihnen ein Angebot. Öffentliche Verkehrsmittel fahren nicht bis zur Masseria." },
      { q: "Gibt es WLAN?", a: "Ja, überall außer am Pool. Die Verbindung ist schnell genug für Videoanrufe." },
    ],
    trust: [
      { name: "National Geographic" },
      { name: "Stanley Tucci", note: "Searching for Italy" },
      { name: "Lonely Planet" },
      { name: "AIAB · ICEA", note: "Zertifiziert biologisch" },
      { name: "Tripadvisor", note: "Travellers' Choice" },
    ],
  },
}
